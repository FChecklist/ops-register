# Payment tests and safeguards inventory (read-only)

Date: 2026-12-23. Method: GitHub API (file tree and file contents only). No tests were run. No secret values were read or printed. Paths are relative to each repo root. "Test" means a test file in the repo that exercises the behaviour.

## Coverage table

| Topic | itservices-site | moneypenny | corporate-console |
|---|---|---|---|
| Idempotency (duplicate requests) | Yes | Yes | Yes |
| Webhook signature verification | No | Yes | Yes |
| Retry handling | Yes | Yes | Yes |
| Duplicate-event handling | Yes | Yes | Yes |
| Refund handling | Yes | Yes | Yes |
| Credit issue | Yes | Yes | Yes |
| Credit expiry | No | Yes | No |
| Reconciliation | Yes | Yes | No |

Notes on the "No" and partial cells are in the findings below.

## Findings: itservices-site

- `functions/_central.js` (lines 84-91): checks Razorpay's webhook HMAC-SHA256 with a constant-time compare. Events that fail the check are still passed on, unverified, to the website (the website checks again). Test: **No** for a bad webhook signature. No test sends a wrong `x-razorpay-signature` to `/api/pay/webhook`.
- `functions/_central.js` (line 94): duplicate-event check reads table `event_seen` by `x-razorpay-event-id`. Nothing in the fetched code inserts into `event_seen` (table defined in `migrations/0009_abc_ledger_details.sql`). The check therefore never fires. Test: **No** for the `event_seen` path. Duplicates are still harmless because every upsert uses `ON CONFLICT` (`_central.js` lines 36-75). Test covering that: `test/paytest.test.js` around lines 172-180 (events evt1 and evt2 for one payment leave one payment row).
- `functions/_central.js` (line 109): a failed pass-on returns 502 so Razorpay retries. Test: **No**.
- `functions/_central.js` (lines 68-75): refund upsert and `refunded_minor` update. Test: **No** for the refund webhook path. Refund guards are tested in `test/credit-order.test.js` (lines 221-240, refunded or disputed payment is never pushed).
- `functions/api/pay/credit-order.js`: one Razorpay order per `payment_ref`, price-list check. Test: `test/credit-order.test.js` line 82 (same order twice), line 92 and line 104 (price list). **Yes**.
- `functions/api/pay/credit-verify.js` and `verify.js` (line 15): checkout signature check. Tests: `test/credit-order.test.js` line 134 (wrong signature), `test/paytest.test.js` line 134. **Yes**.
- `_mnp.js` (lines 17-65): push to Moneypenny once per payment id (`INSERT OR IGNORE`), back-off, dead after 10 tries, dead when refunded or disputed. Tests: `test/credit-order.test.js` lines 150-240 (push once, Moneypenny down, dead on refusal, missed webhook found by sweep, refund and dispute never pushed). **Yes**.
- `functions/api/pay/reconcile.js`: compares Razorpay with the central ledger, fills fee, tax, refunds, and sends test receipts. Tests: `test/paytest.test.js` lines 176-191 check `ok` and receipt counts only. Fee and refund fill-in are **not** asserted. Marked Yes (partial).
- Credit expiry: no code found. **No**.

## Findings: moneypenny

- `src/auth.js` (lines 22-38): signed-call check (`x-mnp-signature` HMAC over timestamp, nonce, method, path, body hash, idempotency key), 5-minute skew window, nonce stored to block replays. Tests: `test/api.test.js` lines 17-29 (replay refused as `replayed`, skew refused) and `test/audit4.test.js`. **Yes**. Moneypenny has no inbound Razorpay webhook; it receives signed calls from IT Services.
- `src/api.js` (lines 196-245): idempotency. Same key and same request replays the stored answer; same key with a different request returns 409. `pay:` keys are reserved for payment routes. Tests: `test/api.test.js` lines 78-90 (replay and conflict), `test/reserveidem.test.js`, `test/gamepay.test.js` lines 230-232, `test/payfix1-retry.test.js` lines 37-44 (a retry opens no second order). **Yes**.
- `src/outbox.js` (lines 47-106): back-off doubling, dead after 10 tries. Tests: `test/payfix5-round5.test.js` lines 67-94. **Yes**.
- `src/spend.js` (line 264 onward) and `src/api.js`: refunds of purchase, order, and chargeback. Tests: `test/refund-default-off.test.js` RF1-RF4 (refunds off by default, 403 `refunds_off`), `test/api.test.js` and `test/audit2.test.js` (chargeback and dispute paths). **Yes**.
- `src/ledger.js` and `src/api.js` (`/v1/credit_purchase`): credit issue. Tests: `test/api.test.js` lines 78-99 (credit purchase, replay, conflict, bad amounts), `test/itservices-contract.test.js` (IC23). **Yes**.
- `src/wallet.js` (lines 22-23, 104-106): bought credits end after the set days, `expireLots` sweep. Tests: `test/expiry.test.js` (six tests: 365-day end, expired credits unusable before the sweep, per-bucket end dates, commission never ends, rule end date, held credits kept), `test/returned-expiry.test.js` RX2-RX6. **Yes**.
- `src/reconcile.js` (line 6 onward): ledger chain and balance check. Tests: `test/api.test.js` line 237 (`balance_mismatches` empty), `test/payfix1-scheduled.test.js` lines 73-127 (IT sweep with reconcile key). **Yes**.

## Findings: corporate-console

- Bridge assertion (`packages/bridge/src/assertion.ts`, Ed25519, 60-second life): this is the sign-in token, not a payment check. Tests: `tests/bridge-assertion.test.ts` lines 24-59 (forged, changed payload, too long), `tests/bridge.test.ts` line 147 (one use only). Included for completeness.
- `functions/_lib/pay-core.ts` (lines 107-112): signed calls to Moneypenny with a fresh nonce and key. Tests: `tests/pay-core.test.ts` line 544 (C-2/C-6: fresh idempotency key per link or start).
- `functions/_lib/pay-core.ts` (lines 155-172, X-01): a game that is paid gets no new order. Tests: `tests/pay-core.test.ts` lines 270, 282, 298, 360. **Yes**.
- `functions/_lib/pay-core.ts`: Moneypenny's signed `game.paid` notice, checked and marked once. Tests: `tests/pay-core.test.ts` line 207 (bad signature and old time change nothing), `tests/smoke-pay.test.ts` line 379 (no second notice). **Yes**.
- `functions/_lib/cancel-credit.ts` (lines 3-17, 116-143): one refund per cancelled-before-start game, retry with back-off while Moneypenny is down. Tests: `tests/cancel-credit.test.ts` lines 46 (one refund), 69 (asked again, no second refund), 87 (no refund after start), 117 (Moneypenny down, retried later). **Yes**.
- `functions/_lib/cron-core.ts` and `apps/cron/src/index.ts`: scheduled sweep, rate limit, token check. Test: `tests/cron-sweep.test.ts` line 71 (CC-3, sweep twice gives one credit return) and line 151 (CC-8). **Yes**.
- Credit expiry: no expiry logic in the console. Only the displayed date (`+365 days` when Moneypenny gives none). Test: `tests/cancel-credit-limits.test.ts` line 163 checks display only. **No**.
- Reconciliation: no reconciliation code found in `functions/`, `packages/` or `apps/`. **No**.
- Webhook signature: the console does not receive Razorpay webhooks. Its check is on Moneypenny's signed notice (see above). **Yes** for the signed notice.

## Coverage table with notes

| Topic | itservices-site | moneypenny | corporate-console |
|---|---|---|---|
| Idempotency (duplicate requests) | Yes: credit-order.test.js:82, 166 | Yes: api.test.js:78-90 | Yes: pay-core.test.ts:544, cron-sweep.test.ts:71 |
| Webhook signature verification | No: code only, no bad-signature test | Yes: api.test.js:17-29 (signed calls) | Yes: pay-core.test.ts:207 (signed notice) |
| Retry handling | Yes: credit-order.test.js:175-184 | Yes: payfix5-round5.test.js:67-94 | Yes: cancel-credit.test.ts:117 |
| Duplicate-event handling | Yes: paytest.test.js:172-180 (upserts). event_seen path untested and never written | Yes: gamepay.test.js:230-232 | Yes: smoke-pay.test.ts:379 |
| Refund handling | Yes: credit-order.test.js:221-240 (refund webhook path untested) | Yes: refund-default-off.test.js | Yes: cancel-credit.test.ts:46, 69, 87 |
| Credit issue | Yes: credit-order.test.js:54-62 | Yes: api.test.js:78-99 | Yes: pay-core.test.ts:270, pay-step.test.ts:64 |
| Credit expiry | No: no code | Yes: expiry.test.js, returned-expiry.test.js | No: display only (cancel-credit-limits.test.ts:163) |
| Reconciliation | Yes, partial: paytest.test.js:176-191 | Yes: api.test.js:237, payfix1-scheduled.test.js:73-127 | No: no code |

Key gaps to fix first: (1) no test sends a bad Razorpay webhook signature to IT Services; (2) `event_seen` is read but never written, so the event-id dedupe does nothing; (3) no expiry or reconciliation in the console; (4) no test for the refund webhook event or for the fee and refund fill-in of reconcile.
