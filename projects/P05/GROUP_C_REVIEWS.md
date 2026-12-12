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
