# Capacity simulation results (S-B, 11 Dec 2026): synthetic, engine-level only
Owner instruction (11 Dec): do the capacity load test without actual game testing.
What ran: tools/load/capacity-sim.ts on branch fix/capacity-sim-2026-12-11 (corporate-bingo), via GitHub Actions run on push (CI run 0dee22d, success). Not run on M1: free RAM was 0.46 GB (rule: under 1.5 GB, heavy jobs go to CI or M2). A 10,000-player local check ran for about 2 seconds before the rule was applied; the 100,000 case ran only in CI.

## Results (CI, ubuntu-latest)
| players | call log (75 calls) | settle first pattern (all players) | per player |
|---|---|---|---|
| 10,000 | 7 ms | 398 ms | 40 us |
| 100,000 | 6 ms | 2,801 ms | 28 us |
All players completed the first pattern in the synthetic game (completedFirstPattern = players), as expected for a synthetic log.

## What this does NOT show (so no capacity promise yet)
- No HTTP, no D1, no join rate, no control-file polling, no phones. The plan's pass criteria (5xx, join p95, control p95, D1 writes) are NOT tested.
- Lucky Draw (100,000) uses its own winner logic; this run used the Bingo settlement path only.
- Platform capacity needs a replica run of the HTTP stack (owner decision: RAM grant and the replica environment).

## Verdict
- Engine-level cost at 10,000 and 100,000 players is small (under 3 s for a full first-pattern settlement in CI).
- CAPACITY PROMISE: still NOT made. Requires the platform run.
