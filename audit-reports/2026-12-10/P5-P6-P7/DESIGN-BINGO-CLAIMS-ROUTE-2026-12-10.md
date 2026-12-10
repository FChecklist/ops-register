# Design note (proposal, NOT approved, NOT built): Bingo claims route checks
Source: corporate-bingo release/1.8.6 head 5bd6134, apps/edge/src/worker.ts ~line 1894 (action "claims", POST).

## What the route checks today
- participant exists for the game; seat not blocked; check-in if the game requires it;
- tracked game only (large games store nothing per claim);
- pattern is known; idx is an integer 0 to 74; round is an integer 1 to rounds.
## What it does NOT check (the abuse path)
- that idx has been called in that round by the time of the claim (`now`);
- that the claim is for the current round or an earlier one that has been played.
Result: any seated player can open a claim hold on a number not yet called (hold-spam, false pauses).

## Proposed server check (for the owner to approve)
- Before INSERT, reject (or skip) any claim whose idx has not been called in that round at `now`. The server already derives call times from the public round (resolveControl / callRoundR), so the check can reuse that code, not a new one.
- Reject a round that has not started yet.
- Return a clear error code for the phone (not silent skip), and add tests: claim for an uncalled number is refused; claim for a called number is stored; claim for a future round is refused.
- Same change must not alter the stored claims of valid players.

## Decision needed (OWNER-NEEDED)
- Approve this design and the work to build it as its own PR (branch, two audits, CI, then deploy on owner go).
- Cap decision (300 or 500) is separate; see AUDIT-BINGO-PR26-5bd6134-2026-12-10.md.

## Update 10 Dec 2026 (owner): cap 500 and participant sizes
- Cap 500 per game: BUILT on branch fix/bingo-claims-and-cap-2026-12-10 (commit c311b78, from 5bd6134). Server MAX_HOLDS=500, phone bundle GG=500 (one token changed), CHANGELOG updated. Test claim-hold.test.ts 6 pass, claim-hold-many-1-8-6 3 pass. NOT deployed. Needs audits and CI on c311b78.
- Claim tracking limit: apps/edge/src/worker.ts CLAIM_TRACKING_MAX_CAP = 500. Claims are stored and claim holds open ONLY in games of 500 players or fewer. Games above 500 store no claims and have no claim pause; winners come from the public numbers.
- Owner sizes: Bingo and Housie up to 10,000 players (above the tracking limit, so no claim holds today). Lucky Draw independent game up to 100,000 players (a separate system; the claim route does not apply).
- Consequence: the claim-route check (reject a claim for a number not yet called) only protects games of 500 or fewer. For 10,000-player games the claim route has no effect until owner decides whether big games need claim holds.
- Suggestion: build the claim-route check for tracked games now; for big games, keep the current rule and load-test at 10,000 (Bingo, Housie) and 100,000 (Lucky Draw) before any change.
OWNER-NEEDED: (1) Should games above 500 players get claim holds (needs load testing, large risk)? (2) Approve the claim-route build for games of 500 or fewer.
