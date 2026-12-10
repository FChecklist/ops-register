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
