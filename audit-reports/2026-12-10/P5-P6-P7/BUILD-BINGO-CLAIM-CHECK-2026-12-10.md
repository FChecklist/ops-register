# Build record: Bingo claim check at the door (1.8.7), 10 Dec 2026
Branch: FChecklist/corporate-bingo fix/bingo-claims-and-cap-2026-12-10. Head 7826cc4c475623e6153d0c130591f031db62a92f (commits: c311b78 cap 500; 7826cc4 claim check). NOT deployed.

## What was built
- apps/edge/src/claim-check.ts: judgeClaims(): rebuilds the public call log from drand rounds for the rounds claimed; keeps only claims that match exactly (checkClaims, same rule as settlement). Returns null if any drand round is missing.
- apps/edge/src/lifecycle.ts: claimSchedule() (same call clock as the phones); drandRandomness() (fetchRound with signature verification; cached in the kv table as drand/<round>).
- apps/edge/src/worker.ts claims route: shape check, then judgeClaims. Only judged-good claims are stored, so only they can open a claim hold. Refused batch (HTTP 503, "kept on your phone and will be sent again") if drand is unavailable. Response reports rejected count.
- Late joiners: countFromOf(seat.jr) (the join round recorded on the seat), the same rule as settlement (game.ts settleAll / checkClaims).

## Tests
- apps/edge/test/claim-check-1-8-7.test.ts: 4 pass (honest claim accepted; claim judged before its number is called refused; forged index refused; missing randomness refused).
- apps/edge/test/claim-hold.test.ts: 6 pass. These post claims that are not real completions, so they use a test-only seam (setClaimCheckForTests). The seam is never set in production code.
- apps/edge/test/claim-hold-many-1-8-6.test.ts: 3 pass.

## Not verified yet
- Full typecheck and CI on 7826cc4 (CI runs on GitHub; local RAM too low).
- Live drand fetch from the Worker (network behaviour, timeouts, mirrors).
- Phone resend behaviour on 503 (audit A item 5).
- Load: worst-case drand fetches on a cold cache. Cache writes go to the kv table.

## Scope and limits
- Applies only to games at or below CLAIM_TRACKING_MAX_CAP (500 players). Games above 500 store no claims (unchanged). The 10,000 (Bingo, Housie) and 100,000 (Lucky Draw) sizes are NOT covered by this check and are NOT verified.
- Cap per game: 500 (commit c311b78; zgame.js one token changed).

## Deploy
Not deployed. Needs: both audits PASS on 7826cc4, CI green on 7826cc4, zsw.js cache bump check, owner go-ahead, rollback id (live 1.8.5 deploy 71da1007 / rollback 1ef0bca5; confirm before deploy).
