# Moneypenny 0.5.0 re-audit A2 (fix round 1)

Repo: FChecklist/moneypenny | PR #8 | Head audited: cd4d44212a04466d08cd8c19adfe6bbbbc09e0ea (commits 9546765 + cd4d442 on top of 1643157)
Auditor: independent (did not build). Risk class: High (money paths).
Method: GitHub unreachable from the laptop, so the head was fetched from the builder folder C:\ct\bld-mnp050-r1 into worktree C:\ct\aud-mnp050-a2 (sha verified). Bundle copied to the partner, C:\work\g3\aud-mnp050-A2\r, `bun install --frozen-lockfile` (clean), every test file run alone with `node --test`.
Rules checked: BOSS ruling on fix round 1 (currency-core-builder.md), (a)-(e) from the brief.

## Rule table

| Rule | Result | Proof |
|---|---|---|
| (a) a spend naming a currency uses only lots of that currency; legacy paid lot = INR; short = refused, no fallback/conversion | YES for `/v1/spend/reserve` and `reserve_item` with currency. NO for the pay-link start (see M1). | `src/spend.js:38` `lotCurrency` (legacy paid -> INR, bonus -> null); `:40` `ofCurrency`; `:94` `const lots = ofCurrency(allLots, cur)`; short -> `none('nothing_spendable')` full cash due (`:113`), no second pass on other lots. `reserve` cannot omit currency: `creditsFromMinor` -> `minorPerUsd` throws 400 `bad_currency` (`src/settings.js:203-206`). `reserve_item`: `:163-164` validates, `:175` `usableCredits(..., spendCur)`, `:143` filter, 402 if short. |
| (b) bonus (no currency) pays either currency | YES | `lotCurrency` returns null for bonus, `ofCurrency` keeps `c === null`; bonus share cap unchanged (`:97`). Test CS7. |
| (c) credit-priced game spends (`reserve_item` without currency) stay neutral | YES | `src/spend.js:163` `spendCur = b.currency ?? null`; `usableCredits` filters only when non-null. `gamepay.js:105` `trySettle` calls `reserveItem` without currency (credit-priced, per BOSS ruling 2). |
| (d) refund/return keeps original lot currency and 365-day expiry | YES | `src/spend.js:308` source lot currency written on the reinstate lot (`:310`) and in the answer (`:315`); expiry `Math.max(expires, endOfIstDayAfter(now, returned_expiry_days))` unchanged. Release/sweep give back into the same lot. Tests CS6, C4. |
| (e) amounts from the table, never stale fx or the browser | YES (unchanged from audit B step 5) | Fix round touches no pricing code (`git diff 1643157 cd4d442 --stat`: spend.js, wallet.js, CHANGELOG, 2 tests). USD from `USD_PACKS`; INR guarded by `rate_stale`. |
| Migration 0007 additive only | YES | Whole file: one comment + `ALTER TABLE game_pay_link ADD COLUMN currency TEXT;`. No DROP. No new migration in fix round. |
| Console 0.4.7/0.4.8 compatible | YES | `reserve` already required INR/USD before 0.5.0 (`creditsFromMinor` validation pre-dates it); new `currency` on `reserve_item`, link create and quote is optional; no field removed or renamed. Only behaviour change: an order is no longer paid from other-currency credits (intended). |
| Version + CHANGELOG | YES | `package.json:3` 0.5.0; CHANGELOG 0.5.0 entry with "Fix round 1" lines. |
| Tests for rules | YES for (a) reserve/reserve_item, (b), (d). NO test that a pay link's stored currency drives the start/order (M1). | `test/currency-spend.test.js` CS1-CS7, `test/currency.test.js` C1-C5. |

## Test runs (partner, one file at a time)
- All 30 files in `test/`: files=30 failed=0 at cd4d442.
- Falsification on `src/spend.js` (restored after each, file byte-equal to head, then 12/12 green):
  - F1 currency filter removed (`const lots = allLots;`): CS1, CS2, CS3, CS4 red (4 fail).
  - F2 refund currency dropped (`const cur = null;`): CS6 and C4 red (2 fail).

## Findings

**M1 (Medium) - a pay link's currency is not enforced when the payee starts paying.**
`src/gamepay.js:357` `linkStart`: `openOrder(ctx, g, acc, { currency: b.currency ?? null, payer })`, and `openOrder` (`:150`) falls back to `s.base_currency`. The link's stored currency `l.currency` (migration 0007, set at `:316-320`) is never read here. So a link the host made in US$ that is started without `currency` in the body opens an order in the tenant base currency (INR), after `linkInfo` (`:330`) showed the payee a US$ amount. A caller can also send the other currency in the body and override the host's choice. This is exactly "omitting currency on a pay link that is really US$" from the brief. The CHANGELOG claims only `GET` uses the link currency, so the gap is consistent with the code, but it breaks rule (a)/ruling 3 ("a pay link ... uses only ... that currency"). No test covers it. Fix: in `linkStart` use `l.currency ?? b.currency ?? base`, refuse (409/400) a body currency that differs from a non-null `l.currency`; same in `linkInfo` for `q.get('currency')`; add a test (USD link, start without currency -> USD order; start with INR -> refused).

**L1 (Low, info) - shortfall counts all currencies.** `openOrder`/`linkInfo`/`gameQuote` call `usableCredits(ctx, s, acc, g.credits)` without currency, and settlement (`trySettle`) is currency-neutral. Consistent with BOSS ruling 2 (credit-priced game spends), so not scored; noted so BOSS knows a US$ pay link can be settled partly from INR credits.

## Result
Rules (b)-(e), migration, compatibility, version: pass. Rule (a) passes for orders (`reserve`) and `reserve_item`, fails for the pay-link start path (M1, Medium). Falsification confirms the new tests bite.

AUDIT: FAIL M1 Head audited: cd4d44212a04466d08cd8c19adfe6bbbbc09e0ea
