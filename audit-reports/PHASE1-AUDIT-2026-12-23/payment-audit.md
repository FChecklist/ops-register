# Payment audit (Phase 1, code and logic only), 23 Dec 2026

Scope: the Console billing flow, Moneypenny credits (grant, deduct, balance, top-up, expiry, refund), IT Services billing (entity mapping, invoice, private boundary), and Razorpay (order, webhook verification, failure and retry, receipt).

**Not done**: no real payment, no live webhook call, no live database read or write, no secret read, no legal sign-off. Code and logic only.

Evidence: `src/code/...` = raw file from the repo at the branch named (copies in `phase1-audit/src/`). Line numbers are from those files.

Sources:
- Console: `FChecklist/corporate-console`, branch `claude/master-console-complete-882589` (default).
- Moneypenny: `FChecklist/moneypenny`, branch `master`.
- IT Services: `FChecklist/itservices-site`, branch `master`.

---

## 1. Architecture (as the code shows it)

- **Money in** is taken by Razorpay. IT Services is the payee and the single Razorpay ledger (`src/code/itservices-site/docs/CENTRAL_PAYMENT_SERVICE.md` line 3: "ONE Razorpay ledger for income tax").
- **Credits** live in Moneypenny (wallet, lots, holds, spends) (`src/code/moneypenny/src/wallet.js`, `spend.js`).
- **Console** (`corporate-console`) is the customer front. It calls Moneypenny with an HMAC-signed request (`functions/_lib/pay-core.ts` lines 110-112: HMAC SHA-256 over timestamp, nonce, method, path and body hash).
- **Moneypenny to IT Services**: a credit push. IT Services receives Razorpay money, files it, and tells Moneypenny (`src/code/itservices-site/functions/api/pay/credit-order.js`, `credit-verify.js`, `credit-outbox-run.js`).

## 2. Console billing flow

| Step | Code | Finding |
|---|---|---|
| Show billing screen | `public/screens/billing.js` (10 KB) | Exists on default branch. Plan A8 says "not started". [Verified] |
| Pay link | `public/pay-link.html`, `public/pay-link.js`, `functions/pay/[[path]].ts` | Exists. [Verified] |
| Start a pay order | `functions/_lib/pay-core.ts` line 156: "The only start allowed through is a repeat of the order Moneypenny itself still holds for this game" | Good: a repeat starts the same order, not a second charge. [Verified] |
| Notes kept | `pay-core.ts` line 190: "Payment notes are kept for ever (owner decision, 5 Dec 2026)" | Owner decision noted. Retention rule needs a legal check. OWNER DECISION NEEDED. [Verified] |
| Cleanup of old orders | `pay-core.ts` lines 196-204: delete unpaid orders older than a cutoff, except told or refunded | Guarded. [Verified] |
| Notice from Moneypenny | `pay-core.ts` lines 475-479: HMAC SHA-256 over `timestamp + "." + body` with `MNP_WEBHOOK_SECRET`, 5-minute window, constant-time compare | Good verification pattern. [Verified] |
| Accepted event | `pay-core.ts` line 482: only `game.paid` accepted; anything else returns 200 "ignored" | Other event types are ignored silently. Check owner intent. [Verified] |
| Refund table | `pay_refund` referenced in `pay-core.ts` line 204; migration `migrations/0005_pay_refund.sql` | Exists. [Verified by reference; migration not read] |
| Cancel-credit flow | `functions/_lib/cancel-credit.ts` (25 KB) | Exists. Test file `tests/cancel-credit.test.ts` (21 KB) and `tests/cancel-credit-limits.test.ts` (14 KB). Logic not walked in full. [Verified exists; logic Unverified] |
| Automated checks | `tests/pay-core.test.ts` (50 KB), `tests/pay-chain-its.test.ts`, `tests/payfix1-refusal-table.test.ts`, mutation files under `tools/mutations/` | Strong test set on paper. CI result not read. [Verified exists; CI Unverified] |

**Gap**: the console pay screen is built on the default branch but not switched on. Money switch-on needs owner yes (gate G2). OWNER DECISION NEEDED.

## 3. Moneypenny credits

| Function | Code | Finding |
|---|---|---|
| **Grant (purchase, top-up)** | `src/wallet.js` ~line 186: `createLot(... bucket: 'bought', source: 'purchase' ...)` | Purchase creates a "bought" lot. The top-up path verifies the payment first (`spend.js` lines 252-255 for conversions: `payment_not_verified`, `cash_exceeds_...`). [Verified] |
| **Grant (rule event)** | `wallet.js` lines 197-203, 224-286: event-driven grants with caps, a day total check (line 262), dedupe by event key (line 224 `duplicate: true`) | Duplicate events return the prior outcome. Good. [Verified] |
| **Grant (hand-given bonus)** | `wallet.js` lines 289-309: same caps; `throw ApiError 422 cap_reached`; audited (`bonus.manual`) | Good. Audit line present. [Verified] |
| **Deduct (spend)** | `spend.js` ~line 1: "reserve -> capture / release, refunds, chargeback"; `reserve`/`capture`/`release` paths | Reservation model. Holds released on failure (line 227 onward). [Verified] |
| **Balance** | `wallet.js` lines 50-78: sums remaining lots per bucket, `can_convert`, `settling`, `next_expiry` | Balance shows "next expiry". [Verified] |
| **Expiry** | `wallet.js` line 104-113: `expireLots(ctx)` selects lots with `remaining > 0` and `expires_at` in the past, then posts `kind: 'expire'` | **Expiry is written but has no caller.** A fixed-string search of `src/` finds only the definition at `wallet.js:106`. Lots never expire in code. [Verified; High] |
| **Expiry days** | `wallet.js` line 22-23: `expiryFor(s, bucket, now, override)` reads `${bucket}_expiry_days` | Configuration in settings. [Verified] |
| **Refund (order)** | `spend.js` lines 275-300: `refundOrder` returns credits to the buckets they came from, limited by what was held | Exists. [Verified] |
| **Refund (purchase)** | `spend.js` line 263-270: `refund()` allows `purchase` and `chargeback` only from the payment side key (`scope !== 'purchase'` throws) | Money-side refunds require the payment system's key. [Verified] |
| **Refund of a paid game (fully refunded)** | `wallet.js` line 133-134: a fully refunded payment "is no longer a payment anyone can earn on" | Good. [Verified] |
| **Charge-back** | `spend.js` line 204: `charged_back` table; line 198: `payment_reversed` error | Guard present. [Verified] |
| **Top-up from IT Services** | `src/code/itservices-site/functions/_mnp.js` line 34-37: a payment refunded or disputed after capture must not be sent; the outbox row goes `dead` | Good guard. [Verified] |
| **Credit push (IT Services to Moneypenny)** | `src/code/moneypenny/src/scheduled.js` line 99: `callItsCreditSweep`; `worker.js` line 13 imports it | Present on default branch. [Verified] |
| **Moneypenny cron trigger** | `src/code/moneypenny/wrangler.toml`: `crons = ["*/5 * * * *", "0 */6 * * *"]`; comment says "The live trigger set is UNVERIFIED" | Cron config in repo; live trigger not confirmed. [Verified in file; live Unverified] |
| **Money events are manual** | `src/code/moneypenny/src/scheduled.js` line 25: `NOTICE_TYPES = ['game.paid']`; comment: "money events (refunds, conversions) stay manual until reviewed" | **Refunds are not automated.** OWNER DECISION NEEDED (see section 6). [Verified] |

**Gap summary (Moneypenny)**
1. Expiry not wired (High). Credits that should expire will not. Code fix needed, then owner decision on the expiry days.
2. Refunds are manual (Medium). Needs an owner rule.
3. Live cron set unverified (Medium). Owner or live check needed (no live write done here).

## 4. IT Services billing

**Entity mapping** (order to ledger):
- `functions/api/pay/order.js` lines 3-21: a website asks for ONE Razorpay order for ONE sale. The central service tags it with `website / stream / plan`, so every rupee lands in the one ledger. Body includes `game_id`. [Verified]
- `functions/_central.js` line 44-50: `payment` row keyed by `rzp_payment_id` with `site`, `product`, `stream`, `plan`, `site_payment_ref`. Upsert keeps status `paid` once paid (no downgrade). [Verified]
- `functions/_central.js` line 68-74: refunds keyed by `rzp_refund_id`; `payment.refunded_minor` = max of recorded refunds. [Verified]

**Invoice**: IT Services does not issue invoices in these files. Invoice engine is in Moneypenny: `src/code/moneypenny/src/invoice/engine.js` (16 KB) and `src/code/moneypenny/docs/INVOICE-SPEC.md`. Receipt e-mail path: `functions/_testmail.js`, `functions/_report.js` (not read). [Verified exists; content Unverified]

**Payouts**: `functions/api/pay/payout.js` line 2-3: "This service RECORDS payouts; it never moves money by itself." A paid payout needs the Razorpay payout id or bank reference (line 15). Good. RazorpayX not connected (`CENTRAL_PAYMENT_SERVICE.md` line 50). [Verified]

**Private boundary**: `FChecklist/itservices-site` is PUBLIC. Policy: IT Services billing and admin repos PRIVATE. The repo contains:
- `functions/_central.js`, `_mnp.js`, `api/pay/*.js` (payment logic: no keys, reads env names only).
- `docs/CENTRAL_PAYMENT_SERVICE.md` names secret NAMES: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `LEDGER_KEY`. Names only; no values seen. [Verified]
- A git-ignored `.ledger-key.txt` is referenced (doc line 13). Not in the repo (git-ignored). [Verified by reference]

OWNER DECISION NEEDED: visibility (see repo-classification.csv).

## 5. Razorpay

| Area | Code | Finding |
|---|---|---|
| **Order** | `order.js` lines 11-32 (checks `razorpayReady`, then creates the order); `credit-order.js` line 8: "Safe to call twice with the same payment_ref: the same Razorpay order comes back" | Idempotent by `payment_ref`. Line 43-47 returns the prior order. [Verified] |
| **Client checkout check** | `verify.js` line 15: `hmacHex(KEY_SECRET, "order_id|payment_id") == razorpay_signature` (constant-time `same`) | Correct checkout signature check. [Verified] |
| **Verify against Razorpay** | `verify.js` line 19-22: `rzpFetch /payments/{id}`; line 23: `p.order_id`, `p.amount`, `p.currency` must match the stored order, else 409 | Good: the amount is not trusted from the browser. [Verified] |
| **Capture** | `verify.js` line 25: captures an `authorized` payment at the order amount | Good. [Verified] |
| **Webhook signature** | `_central.js` lines 80-84: `x-razorpay-signature` HMAC SHA-256 over the raw body with `RAZORPAY_WEBHOOK_SECRET`, constant-time compare. Missing or bad signature returns 400/recorded | Correct. [Verified] |
| **Webhook privacy** | `_central.js` line 42 and `CENTRAL_PAYMENT_SERVICE.md` line 42: `webhook_log` keeps ids, event, result and first 12 characters of the signature only | Good privacy. [Verified] |
| **Webhook forward** | `_central.js` line 104: forwards the raw body and the same signature to the site's own webhook | The site checks the signature itself (doc line 3). Good. [Verified] |
| **Failure** | `_central.js` line 39: `status = captured/paid`, else `failed` for `payment.failed` | Recorded. [Verified] |
| **Retry (missed webhook)** | `functions/api/pay/reconcile.js` lines 1-10: files any captured payment that a missed webhook did not file; scheduler `reconcile.yml` runs every 30 min (`FChecklist/scheduler` README) | Good safety net. Scheduler live state Unverified. [Verified in code; live Unverified] |
| **Retry (credit push)** | `credit-outbox-run.js` header: dead rows return 503 "credit_push_dead"; `?requeue=1` gives dead rows a new start; calling twice is harmless | Good. Alert is an HTTP status; no e-mail sent by the route. [Verified] |
| **Refund and dispute** | `_central.js` lines 95-96: `payment.refunded` and dispute handling forwarded; `upsertRefund` | Recorded on the ledger. Not forwarded to credits (see Moneypenny section). [Verified] |
| **Receipt to customer** | Not located in the payment routes read. | Unverified. |
| **Webhook URL at Razorpay** | `CENTRAL_PAYMENT_SERVICE.md` line 48: "Razorpay (Live) webhook URL still points to the old address" | Owner step still open per doc. [Verified in doc] |
| **Test payment** | `functions/api/pay/paytest.js`, `paytest-verify.js`; doc: a Rs 1 real payment that buys nothing | Not run here. Owner gate. |

## 6. Gaps and risks (ranked)

| # | Severity | Gap | Evidence | Fix (code) | Owner decision |
|---|---|---|---|---|---|
| 1 | High | Credit expiry never runs | `wallet.js:106`, no caller in `src/` | Wire `expireLots` into a cron job with the existing `cronJob` switch | Expiry days per bucket (owner) |
| 2 | High | Razorpay refund does not reduce credits | `REFUNDS.md` line 3; `scheduled.js` line 25 | Add a refund notice path, or manual procedure | OWNER DECISION NEEDED (see below) |
| 3 | High | IT Services repo PUBLIC against policy | `repo-classification.csv` | None (visibility) | OWNER DECISION NEEDED |
| 4 | Medium | Razorpay live webhook URL still old | `CENTRAL_PAYMENT_SERVICE.md` line 48 | Owner updates the Razorpay dashboard | Owner act (payments) |
| 5 | Medium | Moneypenny live trigger set unverified | `moneypenny/wrangler.toml` comment | Live check after deploy | Owner (deploy) |
| 6 | Medium | Moneypenny PR 20 (credit sweep) status unknown | `credit-outbox-run.js` header | Check merge state | Owner or registry check |
| 7 | Medium | Payment notes kept forever | `pay-core.ts` line 190 | Legal retention check | OWNER DECISION NEEDED (legal) |
| 8 | Medium | Console pay screen built but off | `billing.js`, `pay-link.js` | Switch-on needs owner yes | OWNER DECISION NEEDED (G2) |
| 9 | Low | Non-`game.paid` notices ignored silently | `pay-core.ts` line 482 | Log or alert | Planning default A |

## 7. OWNER DECISIONS (payments and legal)

Each item: question, option A (recommended), option B. Nothing here is approved.

1. **Refund of credits already given and spent (OWNER DECISION NEEDED: payments).**
   - A: spent credits stay given after a Razorpay refund until a person acts (current doc). Unspent credits are reduced by a manual step.
   - B: automatic reversal of unspent and spent credits on a Razorpay refund (needs a new notice type and a rule for spent credits).
2. **Credit expiry days (OWNER DECISION NEEDED: payments and customer terms).**
   - A: owner sets days per bucket before the expiry job is switched on.
   - B: no expiry (credits never expire); expiry job stays off.
3. **Invoicing entity for console payments (OWNER DECISION NEEDED: payments, CA sign-off).**
   - A: IT Services invoices every console payment (matches the single ledger).
   - B: each product invoices its own sales.
4. **Switch on the console pay screen (OWNER DECISION NEEDED: money).**
   - A: after an Rs 1 real test and a US$ test, owner gives yes per product, one at a time (plan G2).
   - B: keep off until all products are ready.
5. **Visibility of billing repos (OWNER DECISION NEEDED: visibility).**
   - A: `itservices-site`, `moneypenny`, `corporate-console` PRIVATE.
   - B: keep PUBLIC after removing billing code and keys from history review.
6. **Payment notes retention (OWNER DECISION NEEDED: legal and privacy).**
   - A: keep as decided on 5 Dec 2026 pending lawyer review.
   - B: set a fixed retention period now.
7. **Razorpay webhook URL (owner act).** A: owner updates the URL to the new address. B: keep the old address (the reconcile job covers missed webhooks).
8. **Live payment test (OWNER DECISION NEEDED: money).** A: owner runs one Rs 1 test payment with the test button. B: no live test; code audit only.

## 8. Not verified in this audit
- Whether any of this runs live (no live GET of payment routes, no webhook call).
- Whether test suites pass (CI result not read).
- Receipt e-mail content and sender.
- Moneypenny chat-to-payment link (repo has no code).
