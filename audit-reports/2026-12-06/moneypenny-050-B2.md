# Audit: Moneypenny 0.5.0 (B2), closed checks

- Repo: FChecklist/moneypenny, PR #8
- Head audited: be7931623f66b05b7bcea4b4dc565930b4567340
- Audit copy: C:/ct/aud-mnp050-b2 (cloned from C:/ct/aud-mnp050-a3, checked out at the head above)
- Auditor: Haiku 5.5, medium. No code changed. No deploy, merge or payment.

## Layout checked first

Top level: package.json (version 0.5.0), CHANGELOG.md, README.md, RULES.md, STATE.md, OWNER-DECISIONS.md, KNOWLEDGE.md, API.md, wrangler.toml, LICENSE, plus folders contract/, docs/, migrations/, packages/, scripts/, src/, test/. Money code is in src/ (spend.js, gate.js, gamepay.js, settings.js, wallet.js, util.js).

## Step table

| # | Check | Result | Proof (file:line and short quote) |
|---|---|---|---|
| 1 | Credit purchase accepts only INR or USD | YES | src/gate.js:112-113 `const cur = b.currency ?? s.base_currency; if (cur !== 'INR' && cur !== 'USD') throw new ApiError(400, 'bad_currency', ...)`. Also src/wallet.js:136 for the payment notice, and src/settings.js:141 `must be 'INR' or 'USD'`. |
| 2 | Order spend (reserve) refuses a missing currency and uses only matching lots | YES | src/spend.js:75 `creditsFromMinor(s, cur, orderMinor); // also validates currency`; with cur undefined, src/settings.js:206 throws `bad_currency` (minorPerUsd). src/spend.js:40 `const ofCurrency = (lots, cur) => lots.filter((l) => { const c = lotCurrency(l); return c === null \|\| c === cur; });`, applied at src/spend.js:92 `const lots = ofCurrency(allLots, cur);`. |
| 3 | Legacy paid lot with no currency is INR | YES | src/spend.js:38 `export const lotCurrency = (l) => l.currency ?? (l.bucket === 'bonus' ? null : 'INR');`. Test CS4, test/currency-spend.test.js:54. |
| 4 | Short balance refused; no fallback to the other currency, no conversion | YES | Order reserve never reaches the other currency: lots are filtered at src/spend.js:92, and a shortfall becomes a cash-due answer at src/spend.js:113 `if (credits === 0) return none('nothing_spendable');`. Price-list spend with a currency returns 402: src/spend.js:175-176 `if (have < need) throw new ApiError(402, 'insufficient_credits', ...)`, with the currency passed at src/spend.js:175. No conversion anywhere on these paths. Tests CS1, CS2, CS5. |
| 5 | Refund keeps the source lot currency and the 365-day expiry | YES | src/spend.js:305 `if (expires != null) expires = Math.max(expires, endOfIstDayAfter(now, s.returned_expiry_days));`. src/spend.js:308 `const cur = (await ctx.db.first('SELECT currency FROM lot WHERE id = ?', p.lot_id))?.currency ?? null;`, written into the new lot at src/spend.js:310-311. Default 365: src/settings.js:30 `returned_expiry_days: { type: 'int', def: 365, ...}`. |
| 6 | linkStart uses the link's stored currency when the request has none; refuses a different one | YES | src/gamepay.js:347-351 `function linkCurrency(l, asked) { if (l.currency == null) return asked ?? null; if (asked != null && asked !== l.currency) throw new ApiError(400, 'bad_currency', ...); return l.currency; }`. Used at src/gamepay.js:364 `openOrder(ctx, g, acc, { currency: linkCurrency(l, b.currency ?? null), payer })`, and in linkInfo at src/gamepay.js:330. |
| 7 | Stale fx rate NOT used in any purchase or spend amount | YES | See the grep list below. Every INR amount path refuses when the state is `stale`. |
| 8 | Migration 0007 is additive only | YES | migrations/0007_paylink_currency.sql, full text: `-- BOSS ruling 6 Dec 2026: a pay link keeps the currency the host chose (INR or USD); NULL = the tenant's base currency.` then `ALTER TABLE game_pay_link ADD COLUMN currency TEXT;`. One nullable add, no drop, no rewrite. Wired in: src/migrations.gen.js:32 lists "0007_paylink_currency.sql". |
| 9 | Tests for the four cases | YES | Cross-currency spend refused: test/currency-spend.test.js:17 (CS1, USD balance cannot pay INR) and :28 (CS2, INR balance cannot pay USD). Refund same currency: test/currency-spend.test.js:80 (CS6, returned INR comes back as INR, 365-day end kept, asserts `returned_lots.every((l) => l.currency === 'INR')`), and test/currency.test.js:42 (C4). US$ link with no currency opens US$: test/currency.test.js:81-86 (C6, `go.body.order.currency === 'USD'`, amount equals the amount the payee was shown). US$ link with INR refused: test/currency.test.js:88-92 (`bad.body.error?.code === 'bad_currency'`). |
| 10 | Version 0.5.0, with CHANGELOG entries for the fix rounds | YES | package.json:3 `"version": "0.5.0"`. CHANGELOG.md:3 `## 0.5.0 - 2026-12-06`. Fix round 1 at CHANGELOG.md:11. Fix round 2 at CHANGELOG.md:14. |

## Step 7 grep: stale-rate hits and why none are amounts from a stale rate

Grep: `inr_paise_per_usd`, `fx_state`, `stale`, `rate_inr`, `rate_cpu`, `credits_per_usd` under src/.

- src/settings.js:83-94: state is computed. Stale is set on an impossible rate (settings.js:92) and when no rate exists in a deployed service (settings.js:94). Nothing is priced here.
- src/gate.js:85 `inr_minor: s.fx_state === 'stale' && packPrice(s, credits) == null ? null : ...`: stale gives no INR price unless the pack has a fixed price.
- src/gate.js:90: stale gives `inr_paise_per_usd: null` in the quote.
- src/gate.js:95: display currency skipped when INR is stale.
- src/gate.js:116: buyCredits refuses stale INR (`rate_stale`) unless the pack price is fixed.
- src/gate.js:210: requeueDeadLetter refuses stale INR for a non-fixed order.
- src/gate.js:212: re-quote runs only for non-fixed orders, after the stale refusal above.
- src/gate.js:252: late INR repricing requires `s.fx_state !== 'stale'`.
- src/spend.js:76: reserve refuses stale INR (`rate_stale`).
- src/gamepay.js:342: link start refuses a null INR amount (`rate_stale`).
- src/convert.js:36: conversion refuses stale.
- src/ledger.js:35: entries store `s.inr_paise_per_usd` as a record of the rate. This is a stored record, not an amount.
- USD path: src/gate.js:55 uses the fixed USD_PACKS table. src/settings.js:204 returns 100 cents per US$ with no rate. No fx.

## Observations (not failing any step)

1. A price-list spend (`reserve_item`) with no currency named can draw on both INR and USD lots. src/spend.js:143 filters only when `currency != null`. This is by design per the 0.5.0 changelog, and it is not an order spend. Worth an owner look.
2. Currency-free bonus lots may pay either currency (src/spend.js:40, `c === null`). This is the owner ruling in the code comment at src/spend.js:34-37.
3. `fx_state === 'fallback'` (a rate older than the fresh window but inside max age, src/fx.js:102) still prices INR. It is not `stale`, so step 7 stays YES on the defined terms. The owner may want to know that a day-old rate prices live INR orders.
4. src/settings.js:94: when no rate exists and not in a deployed service, INR is priced from the hand-typed default (`inr_paise_per_usd`, src/settings.js:14, default 7000). Not a stale state, but a fixed guess.

## Tests run

`node --test test/currency.test.js test/currency-spend.test.js` on the audit copy: 13 tests, 13 pass, 0 fail (CS1 to CS7, C1 to C6).

## Verdict

All ten steps YES. PASS.

AUDIT: PASS Head audited: be7931623f66b05b7bcea4b4dc565930b4567340
