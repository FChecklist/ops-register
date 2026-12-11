# Load-test plan: capacity for 10,000 players (Bingo, Housie) and 100,000 (Lucky Draw) (11 Dec 2026, S-B)
Status: PLAN ONLY. No test has run. No capacity promise may be made until every pass criterion below is met on a replica.

## What the owner asked for
- Bingo and Housie: up to 10,000 players per game.
- Lucky Draw (independent product): up to 100,000 players.

## What is already known (from code and audits)
- Claims are stored and claim holds open only for games at or below 500 players (CLAIM_TRACKING_MAX_CAP = 500). Above 500 there is no claim storage, no claim hold and no claim check. So the 10,000-player path does not exercise claims at all today.
- Each phone reads the public control file and derives call times from drand rounds; cost on the server is mostly reads of the control file and the join path.
- Lucky Draw has its own winner logic (luckyWinners) and no claim route.

## Replica (not live)
- Use a copy of the repo at the tagged head (Bingo 72e6c9d or later; Housie 1.17.12 b4f6d09; Lucky Draw as deployed) on a local or preview environment. Never run against live D1 or live Pages.
- Heavy: the machine rule applies. Ask S-A through C:\ct\_coord\ram-lock.txt before any run, and run on M2 when free. CI workflows may run the simulation instead.

## Scenarios
1. Bingo 10,000: join 10,000 seats (join rate as the live limit allows), then one full game of calls and claims-free play. Measure: join p95 latency, control-file read p95 and size, error rate, D1 rows written per minute.
2. Housie 10,000: same as 1, plus the Housie claim path off (above 500 players, as designed).
3. Lucky Draw 100,000: join 100,000, draw winners, measure the winner computation time and the result payload size.
4. Concurrency: 1,000 phones polling the control file every 3 seconds for 10 minutes while a game runs.

## Pass criteria (all required before any promise)
- Zero 5xx responses in scenarios 1-4.
- Join p95 under 2 seconds; control-file p95 under 1 second.
- D1 write budget not exceeded (the DAILY_WRITE_BUDGET guard does not trip).
- Lucky Draw winner computation under 60 seconds for 100,000.
- Results reproducible: two runs give the same winners.

## Not covered by this plan (owner decisions)
- Whether games above 500 players should get claim holds (would need its own load test).
- Free-plan limits: the repo says the account is on the paid Workers plan (owner, 2026-10-27); the plan itself is not re-checked here.

## Owner-needed
- Approve running scenario 1-4 on a replica (uses RAM and time).
- Whether the 10,000 promise needs the claim path for those games.
