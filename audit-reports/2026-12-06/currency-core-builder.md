# Currency core (INR + US$), builder report, 6 Dec 2026

Builder: Sonnet, medium. Owner decisions of 6 Dec 2026. Nothing deployed or merged. No game repo touched. Prices, payee, seller identity, MNP_MASTER_SECRET, TEST_MODE and checklist-50.csv were not changed.
The one price list is housie common.js `TB.PACKS`: [100, 2399, 34], [250, 3499, 51], [500, 4699, 67], [750, 5899, 84], [1000, 7099, 101], [2500, 11799, 169], [5000, 17699, 253], [10000, 29499, 421]. Credits = US$ cents (3,400 credits = US$34).

## PRs

| Repo | PR | Base | Head | Version |
|---|---|---|---|---|
| corporate-console | https://github.com/FChecklist/corporate-console/pull/20 | console-cancel-credit (live 0.4.7, 7d4eb03) | f9a1ed4 | 0.4.7 -> 0.4.9 (0.4.8 = CON-CRON-1 #19; rebase onto #19 after it merges) |
| moneypenny | https://github.com/FChecklist/moneypenny/pull/8 | mnp-returned-credit-365 (live 0.4.2, 393e466) | 1643157 | 0.4.2 -> 0.5.0 |
| itservices-site | https://github.com/FChecklist/itservices-site/pull/9 | master (a3c1464) | 6aae551 | 0.2.2 -> 0.3.0 |

The console and Moneypenny PRs are based on the live branches, not on `main`/`master`: their `main` is behind what is live.

## What changed

### Console 0.4.8 (functions/_lib/pay-core.ts, packages/game-pack/zc-flow.js)
- `PRICE_TABLE` = TB.PACKS exactly. `currencyByCountry`: `request.cf.country`, else `CF-IPCountry`: IN -> INR, any other country -> USD, unknown/XX/T1 -> INR. `currencyOf`: the host's choice wins; anything other than INR/USD -> 400 `currency` (polite text), Moneypenny not called.
- `/pay/quote?currency=` asks Moneypenny's quote in that currency and answers `currency`, `currencyDefault`, `sizes` (8 sizes, exact figures, minor units).
- `/pay/pay` and `/pay/buy` send the chosen currency to Moneypenny `/v1/game_pay/start` (was hard-coded `"INR"` at pay-core.ts:262). Moneypenny's `purchase_order.currency` stores it on the order.
- Pay step: INR / US$ switch (`zf-cur-inr`, `zf-cur-usd`), remembered in sessionStorage `zf-paycur` and sent with every quote and order; figures shown in the chosen currency only; the 8 sizes listed; no GST line anywhere.
- Release bookkeeping: releases.json, package.json, CHANGELOG, docs/KNOWLEDGE.md 2l, release tests shifted, sitemap date 2026-12-06, new tests/release-0-4-8.test.ts.

### Moneypenny 0.5.0
- `USD_PACKS` (src/settings.js) = table cents; `priceMinor` uses it for USD, so a US$ amount never comes from the exchange rate, and a USD order works while fx is stale. A USD pack order is `fixed_price = 1`.
- `GET /v1/game_pay/quote` reads `currency` (INR/USD else 400 `bad_currency`).
- Credits keep the currency paid: a returned (reinstated) lot and its ledger entry carry the source lot's currency; refund answer `returned_lots[].currency`. `GET /v1/balance` adds `by_currency`. No migration (lot.currency, entry.currency already exist). One credit unit is kept (no second wallet).
- Invoice: render.js already has no GST line for any currency; unchanged.

### IT Services 0.3.0
- `/api/pay/credit-order`: USD accepted against `DEFAULT_PACKS_USD` (override env `CREDIT_PACKS_USD`); INR against the INR list as before; anything else 400 and nothing sent to Razorpay. Amount goes to Razorpay in paise/cents with the currency; pay_order keeps the currency.
- Webhook: already files `payment.currency` and forwards `credit_outbox.currency` to Moneypenny; unchanged. Signature verification unchanged.
- Receipt (`receiptOf`): US$ payment shows `USD 34` and no GST line (the site wording guard refuses the bare letters "US", so `US$` cannot be used in IT Services strings); INR receipt text byte-identical.

## Tests (partner, C:\work\g3\bld-cur-<repo>, one file at a time)
- Moneypenny: new `test/currency.test.js` C1-C4 (each size both currencies; USD from table with stale fx; EUR refused; balance by_currency + refund keeps USD). All 29 test files PASS one by one (node --test).
- IT Services: new `test/currency.test.js` (5). All other files PASS on the partner except credit-order and site-rules, which need python for build.py (partner has none); those two were run on the laptop: 25/25 and 24/24 PASS.
- Console: CUR-1..4 in tests/pay-core.test.ts (IN->INR, US->USD, unknown->INR, cf.country first, switch wins, table figures, Buy now carries currency, EUR refused without calling Moneypenny), CUR-UI-1..2 in tests/pay-step.test.ts (US$ figures and 8 sizes, no GST; switch persists in sessionStorage and Buy now sends INR), tests/release-0-4-8.test.ts. `bun install` (no lockfile in the repo, so not --frozen-lockfile; proxy 127.0.0.1:3128). All 84 test files PASS one by one.

## Falsify proof (break -> red -> restore -> green)
- Moneypenny: USD_PACKS 3400 -> 3401: C1, C2 red. Reinstate lot currency -> null: C4 red. EUR mapped to USD in buyCredits: C3 red. Restored: 4/4 green, git status clean.
- IT Services: DEFAULT_PACKS_USD 3400 -> 3500: test 1 red. Currency gate removed + USD list for any non-INR: test 3 red (gate alone is backed up by the price list). GST suffix on USD: receipt test red. Restored: 5/5 green.
- Console: country -> always INR: CUR-1, CUR-3 red. start currency hard-coded INR again: CUR-3 red. Table 34 -> 35: CUR-2, CUR-3 red. currencyOf accepts anything: CUR-1, CUR-4 red. sessionStorage write removed: CUR-UI-2 red. Restored: all green.

## Blockers / open
1. Order of release: IT Services 0.3.0 and Moneypenny 0.5.0 must be live before console 0.4.8, or a US$ order is refused upstream (IT Services 0.2.2 refuses non-INR).
2. The payee pay link (`/pay/link`, `/pay/<token>`) still takes Moneypenny's base currency (INR); the host's choice is not carried into a shared link. Small follow-up (pass `currency` to `/v1/game_pay/link`, Moneypenny to store it on the game).
3. Razorpay international is ON per the owner; no live US$ payment has been made, so card acceptance is unproven until the first real one.
4. The IT Services US$ receipt says `USD 34` not `US$34` because of the site wording guard; change the guard if the owner wants `US$` there.
5. Webhook signature proof (CURRENCY-CHAIN-CHECK RCA) is still pending the next real Razorpay event.

## What each GAME must change next (bingo, housie, luckydraw; not done here)
- Pay button: open the console pay step with a currency hint, e.g. `https://console.corporatetambola.com/...&currency=INR|USD`, from the game's own guess (housie `TB.guessCurrency` uses the time zone; the console then uses IP when no hint is given). The console's `?currency=` on `/pay/quote` already accepts it; the pack screen only needs to pass it through.
- Price display: show INR and US$ from TB.PACKS (bingo and luckydraw /pricing show INR only today; housie already shows both). No GST line next to a US$ price.
- No change to the games' own pay routes (they stay 410 -> console).

## BOSS rulings applied (6 Dec 2026, before audits)
1. IT Services receipt reads `US$34`. The wording guard (test/site-rules.test.js `wordingHits`) allows the exact token `US$` (capitals + dollar) and still refuses whole-word "us" in any case, `us$` and `Us$`; new test. Falsified: no allowance -> 3 red; case-insensitive allowance -> 1 red; restored green. Head 6aae551.
2. Console renumbered to 0.4.9 (version files, CHANGELOG, KNOWLEDGE 2l, release tests, tests/release-0-4-9.test.ts). PR #20 says it must be rebased onto #19 after #19 merges. Head f9a1ed4. All 85 test files green on the partner.
3. Shared pay link now carries the host's currency (done, not a follow-up): console `/pay/link` sends `currency` (400 for anything else, CUR-5); Moneypenny stores it on `game_pay_link` (migration 0007_paylink_currency.sql) and `GET /v1/game_pay/link` uses it (C5). Both falsified (drop the field -> red). Moneypenny head 1643157, all 29 files green on the partner. Blocker 2 above is closed; blocker 4 is closed.
