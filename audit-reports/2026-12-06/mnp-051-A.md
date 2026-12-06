# Moneypenny 0.5.1 independent audit A (PR 10, mnp-currency-fix-051)

Audited head: 3571c64366c2313b5459cba4b7374a06d08efb08 (fresh clone C:\ct\aud-mnp-a051, autocrlf false). Base master a1d7392. Date 2026-12-06. No deploy, no live call, no secret.

## Verdict: PASS (two non-blocking findings, below)

## Diff read
Whole diff read: src/gamepay.js (20 lines), tests (currency-spend, gamepay, gamepay-guards), CHANGELOG, KNOWLEDGE, package.json version. Nothing else changed: no edits to spend.js, wallet.js, fx.js, settings, webhooks, ledger, response builders. Prices, fx, quote endpoint shape (paid / nothing_due / covered / by_currency untouched), ledger shapes are unchanged.

## Test suite (file by file, node --test, 30 files)
All 30 pass, 0 fail (currency-spend 11/11, gamepay 26/26, gamepay-guards 12/12, plus audit4 58, hardening 35, itservices-contract 26, invoice 26 etc.).

## (1) Currency-blindness map
Respect currency now: trySettle->reserveItem (currency: spendCur), openOrder->usableCredits(cur), gameQuote->usableCredits(cur) (and bad_currency is now checked before), linkInfo->usableCredits(cur), gameStart->trySettle(currency), settleForOrder->trySettle(order.currency), settleOpen->trySettle default (latest paid order currency, else base_currency INR). Cash reserve (spend.js:92 ofCurrency), refund/cancel reinstate (spend.js:308 copies the source lot currency; null stays INR for paid lots, bonus stays currency-free), wallet by_currency already currency-aware, expiry unchanged.
Still currency-blind by design: direct /v1/spend/reserve_item with no currency (non-game callers; bonus lots with no currency help either currency, existing CS7 rule). Residual (finding F2).

## (2) Default "latest paid order currency, else INR"
Probed P8/P9: USD game, USD order paid, price moved (game waits), price restored, settleOpen sweep: pays from the USD lot, INR lot untouched. A legitimate USD game settles. No path spends the wrong currency through the default. Caveat (not money-losing): a caller that names no currency on a first start is treated as INR, so a US$ holder must send currency=USD; this is the intended rule. If paid orders exist in two currencies for one game the latest wins; the worst case is the game stays open (never a wrong spend).

## (3) Mixed wallet, partial, exact, expired, zero (probes in C:\ct\mnp051-A-probes.test.js)
P4 USD2000 + INR2000 vs INR game 3400: unpaid, both lots untouched, no hold. P5 INR3400 exact + USD3400: paid, INR lot 0, USD lot 3400; second start with currency=USD after paid answers paid, no second charge. P6 expired INR lot: not used. P1 USD credit only + INR game, no currency named: an INR order for the full 3400 is opened, USD lot untouched. P3b recovers after a review.

## (4) Double spend / idempotency
Repeat start = same hold / already paid, no second charge (GP2, P5). Reserve+capture stay in one transaction. Mutation M10 (skip reserve idempotency) fails GF4 and S8.

## (5) Changed tests not weakened
Every old purchase for an INR game now buys INR credit (buyInr) with the same assertions on balance, holds, events. GQ2 and GL3 gained assertions: USD credit gives short_by 3400 / can_pay_now false / link still 'open', then flipped to INR and the original assertion holds. Nothing deleted. CS9-CS12 assert the correct behaviour including the untouched lot and zero holds.

## (6) Nothing else changed: confirmed (see Diff read).

## Falsification (revert/mutate, tree restored after each; "C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- git diff empty at end)
Existing suite files run per mutation (currency-spend, gamepay, gamepay-guards, holds, expiry, returned-expiry, consolewallet) plus my probes:
- M1 drop currency in trySettle reserveItem: CS9, CS11 FAIL (as required).
- M5 gameStart no currency: CS11, CS12 FAIL.
- M3 quote drops currency: CS9, GQ2 FAIL. M4 linkInfo drops currency: GL3 FAIL.
- M7 default flipped to USD: 9 fail (GP1, GP2, GG1...). M7b INR<->USD flip: 25 fail. M9 ofCurrency inverted: 52 fail. M12 null-currency paid lot treated as any: CS4 FAIL. M10 skip idempotency: GF4, S8 FAIL.
- M2 openOrder drops currency: SURVIVES the existing suite; killed by my P1, P9. (coverage gap)
- M8 spend expired lots in usableCredits: SURVIVES the existing suite; killed by my P6. (coverage gap)
- M11 settleOpen ignores latest paid order currency: SURVIVES the existing suite; killed by my P9. (coverage gap)
- M6 settleForOrder drops order.currency: equivalent mutant (the order is already paid, so the fallback gives the same currency); no test can tell.
Whole-fix revert (master gamepay.js) with the new tests: CS9, CS11 fail (M1+M5 together equal this; each individually fails them).

## Findings (neither blocks)
F1 (low, behaviour change): start with an invalid currency (for example EUR) when a game is not yet paid now returns HTTP 200 with status "review", reason bad_currency (trySettle's reserveItem rejects the currency, trySettle parks the game in review), instead of the 400 bad_currency openOrder gave. No money moves, and a retry with INR/USD pays normally (P3b). Suggest validating currency at the top of gameStart. The console only sends INR/USD, so low risk.
F2 (low, residual bypass): reserveItem returns an existing fresh hold for the same order_ref without checking currency. A hold created earlier by a direct /v1/spend/reserve_item with order_ref "game:G1" and no currency (P7) is funded by the USD lot, and a later INR start captures it, so a US$ credit pays an INR game. It needs a deliberate direct spend call with the game's hold ref; trySettle itself never leaves a hold behind. Recommend a later hardening: the repeat branch should also match the currency.
F3 (note): suite does not cover M2, M8, M11 (add P1/P6/P9 style tests in a follow-up).

MNP051-A PASS (audited head 3571c64366c2313b5459cba4b7374a06d08efb08)
