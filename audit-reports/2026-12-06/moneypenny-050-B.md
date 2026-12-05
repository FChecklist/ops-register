# Moneypenny 0.5.0 closed audit (auditor B)

Repo: FChecklist/moneypenny | PR #8 | Head audited: 164315724a59683dbb147b45710d78109945904f (commit "0.5.0: migration list test knows 0007")
Method: fresh clone at C:\ct\aud-mnp050-b, detached checkout of the head sha. Read-only; no code changed.
Layout checked first: src/ (30 js files incl. src/invoice/), migrations/ (8 files, 0001-0007 plus 0005_game_pay.sql), test/ (node --test "test/*.test.js"; no tests/ folder exists).

## Step table

| # | Question | Answer | Proof |
|---|----------|--------|-------|
| 1 | Credit purchase accepts only INR or USD | YES | `src/gate.js:113`: `if (cur !== 'INR' && cur !== 'USD') throw new ApiError(400, 'bad_currency', 'Payment is in INR or USD only.');` Also `src/wallet.js:136` (paymentNotice) and `src/gamepay.js:150,191,317,331`. |
| 2 | Balance/ledger keyed or tagged by currency | YES | `migrations/0001_init.sql:82` `CREATE TABLE lot (... currency TEXT,`; `migrations/0001_init.sql:108` `CREATE TABLE entry (... currency TEXT,`; `src/ledger.js:37` `currency: a.currency ?? null`; `src/wallet.js:50-61` balance split by `l.currency` into `by_currency`. |
| 3 | Check blocks spending credits of one currency on an order in the other | NO | Credit lots are selected with no currency predicate: `src/spend.js:80-82` `SELECT * FROM lot WHERE tenant_id = ? AND account_id = ? AND remaining > 0 AND (expires_at IS NULL OR expires_at >= ?) AND eligible_at <= ?`; `allocate()` at `src/spend.js:13-28` only sorts by bucket/expiry, never compares currency. The only currency comparison in the spend path is `src/spend.js:197` (`known.currency !== h.currency`), which checks the cash payment, not the credits. |
| 4 | Refund/return keeps original currency and 365-day expiry | YES | Currency: `src/spend.js:295` `const cur = (await ctx.db.first('SELECT currency FROM lot WHERE id = ?', p.lot_id))?.currency ?? null;` and `src/spend.js:297-298` INSERT with `currency` for the reinstate lot. Expiry: `src/spend.js:291-292` `let expires = p.expires_at; if (expires != null) expires = Math.max(expires, endOfIstDayAfter(now, s.returned_expiry_days));` (helper `src/util.js:8`, 365 days by default). Note: a lot with no end stays no end (documented owner ruling, not a 0.5.0 change). |
| 5 | Stale fx rate NOT used to compute any purchase amount | YES | Grep of fx/rate use in purchase code, all hits: `src/gate.js:55` (USD_PACKS, no fx); `gate.js:57` minorFromCredits (INR rate, guarded by `gate.js:116` 503 rate_stale); `gate.js:85` inr_minor null when stale and unlisted; `gate.js:93-97` display-only local figure (not a purchase amount); `gate.js:115-116` stub/stale refusal; `gate.js:210-212` reprice only after stale guard; `gate.js:252-253` late repricing only when `fx_state !== 'stale'`; `spend.js:68` stale guard (INR); `wallet.js:163` stale guard unless an order lock exists; `wallet.js:164` lock snapshot (rate captured while fresh, <=2 h lock); `wallet.js:249` stale guard in sale path; `gamepay.js:342` 503 rate_stale when amount is null. `settings.js:204` USD returns fixed 100 minor per US$ (no fx). |
| 6 | Migration 0007 is additive only (no DROP) | YES | Full text of `migrations/0007_paylink_currency.sql`: line 1 is a comment `-- BOSS ruling 6 Dec 2026: a pay link keeps the currency the host chose (INR or USD); NULL = the tenant's base currency.`; line 2 is `ALTER TABLE game_pay_link ADD COLUMN currency TEXT;`. No DROP (grep for DROP: no match). |
| 7 | Call to IT Services includes the currency | YES | `src/itservices-rail.js:55`: `call('/api/pay/credit-order', { payment_ref: o.order_id, mp_order_ref: o.order_ref, credits: o.credits, amount_minor: o.amount_minor, currency: o.currency, payer_email: o.payer_email, game_id: ... })`. Response re-checked: `itservices-rail.js:58` `if (d.amount_minor !== o.amount_minor || d.currency !== o.currency)` throws. USD orders are refused before the call (`itservices-rail.js:49`, its_inr_only). |
| 8 | Test for cross-currency spend refusal AND test for refund-same-currency | NO | Refund-same-currency: YES at `test/currency.test.js:42-57` (C4), key asserts at `:51` (`returned_lots[0].currency === 'USD'`), `:52-53` (reinstate lot currency), `:56` (balance by_currency USD). Cross-currency spend refusal: NO test exists. `test/currency.test.js` holds only C1-C5 (lines 12, 23, 35, 42, 59), none reserves credits of one currency against an order in the other. Grep of test/ for mismatch/cross/different currency found nothing relevant. |
| 9 | Version 0.5.0 with CHANGELOG entry | YES | `package.json:3` `"version": "0.5.0"`; `CHANGELOG.md:3` `## 0.5.0 - 2026-12-06 (INR and US$ from one price table; not deployed)`. |

## Result

Steps 3 and 8 are NO, so the audit does not pass. Steps 1, 2, 4, 5, 6, 7, 9 are YES.

Finding for step 3 (code, not fixed here): `reserve()` in `src/spend.js` spends credits from any lot regardless of `lot.currency`, so a credit bought in US$ can pay an INR order (and the reverse). Whether this is intended (credits as one pool, with currency only tracked for refunds) is an owner/design question; if it is not intended, the fix is a currency predicate in the lot query plus a test. Step 8 follows from the same gap (no test was written for it).

Other observations (not scored): `src/wallet.js:163-164` lets an order with an existing rate lock skip the stale-rate check; the locked rate was captured while fresh, so this is not scored as a stale-rate use, but it is worth knowing. Refunds of lots without an end date stay without an end (owner ruling, documented).

AUDIT: FAIL 3,8 Head audited: 164315724a59683dbb147b45710d78109945904f
