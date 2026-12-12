# P05 group C: file-cited reviews (Lucky Draw first), 12 Dec 2026

Method: fresh read-only reviewer on corporate-luckydraw head 123df21. Files read: apps/edge/src/worker.ts (route handlers, guard lines) and the guard lines in rights.ts, winners.ts, lifecycle.ts, checkin.ts, people.ts, pay.ts, partners.ts, helpdesk.ts, console-bridge/bridge.ts, admin.ts, mode.ts, price-adjust.ts, blackbox.ts, telemetry.ts. Not read line by line: cancel.ts, clone.ts, rehearsal.ts, console-adapter.ts, issueInvoice internals.

## Step 43 (permission on every write): PARTIAL (Lucky Draw)
- Covered: organizer, host, co-host and platform routes (worker.ts lines 961 to 2201), helpdesk, partners, owner, inbound-email (shared secret), lifecycle tick (cron key), guest actions (device or card id).
- Open by design (public writes): join, sign-in, pay link and checkout, Razorpay webhook (signed), console bridge (signed assertion), helpdesk approval (one-time token), blackbox, telemetry, stats/e.
- MISSING: POST /api/z/:id/claims (worker.ts line 1936). The device check only runs when checkinRequired(e) is true, and checkinRequired is hard-coded false (checkin.ts line 21). So anyone who knows a public card id can store claims in a tracked game. The code comment says only the card's own phone may act: code and comment disagree.
- Proposed fix: call deviceMatches for claims unconditionally, plus a test that a claim without the device is refused. Product change: needs its own branch, CI, two audits, and the coordinator's diff check.

## Step 74 (rate limits on every open write): PARTIAL (Lucky Draw)
- Per-network limits present: join (worker.ts 1859), google sign-in (1034), auth link (1080), auth verify (1105, 1117), paytest (pay.ts 565), pay-link checkout (pay.ts 468-470), partner enroll and signin (partners.ts 114, 160), blackbox and telemetry (daily caps).
- Global daily budget only (spend(), worker.ts 383, no per-network limit): start, auth email (per e-mail only), checkin, claims, control, leave and datareq, unbound checkout (pay.ts 501), invoice e-mail (cap 5 per invoice).
- No limit found: POST /stats/e (only when FUNNEL=1), and the console bridge.
- Proposed fixes: per-network daily cap on start, unbound checkout, control and claims (same pattern as joinOverLimit); cap or documented exception for /stats/e.

## Steps 25, 26, 34, 35, 42: not started (Bingo and Housie reviews follow the same method).

## Bingo (commit 5a7b2b5) and Housie (commit 2968f4c): route reviews, 12 Dec 2026
Method: fresh read-only reviewer, route by route, file:line cited. Not re-read: cancel.ts and clone.ts internals (reopen and clone field checks), Housie's non-main worktrees.

- Step 25 (Bingo: validation on every write): YES. Every route with a body validates its fields (for example worker.ts 677, 1155-1156, 1300, 1525, 1571-1572, 1616, 1689, 1711; rights.ts 65; pay.ts 367). Body-less routes take no input.
- Step 26 (Bingo: permission on every write): PARTIAL. Missing (pid-only writes): claims (worker.ts 1497), vote (winners.ts 35), over (lifecycle.ts 111), people guest branch (people.ts 140).
- Step 34 (Housie: validation): YES. Validation at 1398 (join), 1510-1512 (bogey), 1514, 1526, 1558, 1566.
- Step 35 (Housie: permission on every write): PARTIAL. Missing (pid-only writes): claims (1560), bogey (1514), vote (winners.ts 35), over (lifecycle.ts 117-119), people guest branch (people.ts 138-140).
- Defect D1 (High, both games): pid-only writes let anyone with a public pid post claims, votes, "over" (and Housie bogey) for that participant. Housie claims decide winners. Fix: require the device hash on these routes, as confirmPrize does (winners.ts 80-82). Needs its own branch, tests, CI, two audits.
- Defect D2 (Medium, both games): claims, vote and over have only the shared global daily budget (worker.ts 235). A script can exhaust it and block joins. Fix: per-IP cap like joinOverLimit (worker.ts 246-251).
- Steps 42 and 74 for Bingo and Housie: not closed here (rate-limit verdict is separate).
