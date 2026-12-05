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

## Fix round 1 - Moneypenny 0.5.0 (audit B FAIL steps 3, 8 on 1643157)
Head now cd4d44212a04466d08cd8c19adfe6bbbbc09e0ea (PR #8, commits 9546765 + cd4d442). Version stays 0.5.0; CHANGELOG "Fix round 1" lines added.
- `src/spend.js`: new `lotCurrency()` / `ofCurrency()`. `reserve()` uses only lots whose currency equals the order currency; short = the existing answer (`nothing_spendable`, full cash due). No fallback to the other currency, no conversion. `usableCredits()` takes an optional currency; `reserve_item` takes an optional `currency` (INR/USD, else 400) and then pays only from that currency (402 `insufficient_credits` if short). Without it a price-list spend stays credit-only as before (games priced in credits; flag for BOSS if price-list spends must also be tied to a currency).
- Legacy rule: a paid lot (bought, commission) with no currency counts as INR. Design call (flag for BOSS): a bonus lot with no currency was never paid in any currency, so it stays usable for either currency within the bonus share; treating it as INR broke 9 existing bonus tests (caps, abuse, hardening) and would lock bonus away from US$ buyers.
- `src/wallet.js` balance `by_currency`: legacy paid lots under INR, currency-free bonus under `none`.
- Other paths checked: release/sweep give back into the same lot (currency unchanged); order refund writes the reinstate lot with the source lot's currency and keeps the 365-day end (CS6); purchase refund/chargeback act on the purchase lot itself; conversion (convert.js) is commission-to-cash, not a spend.
- `test/fx.test.js` hold-rate test paid an INR order from US$ credits (the very bug); it now buys INR credits.
- Tests `test/currency-spend.test.js` CS1-CS7: USD-only cannot pay INR; INR-only cannot pay USD; mixed pays only matching lots; legacy lot = INR; reserve_item with currency; refund returns INR with 365-day end; bonus currency-free. Falsified: reserve filter removed -> CS1-4 red; usableCredits filter removed -> CS5 red; legacy-as-INR removed -> CS4 red; refund currency dropped -> CS6 red; bonus made strict -> CS7 red; restored -> green.
- Partner run (C:\work\g3\bld-mnp050-r1, bundle, `bun install --frozen-lockfile`, one file at a time): all 30 test files PASS at cd4d442.

## BOSS ruling on fix round 1 (head cd4d442)
1. Bonus credits (promotional, no currency, nothing paid) may pay in either currency. Accepted: no money was paid for them, and treating them as INR would block US$ hosts from using them.
2. Game spends (`reserve_item` with no currency) are priced in credits, and 1 credit = 1 US cent in both currencies under the owner's table, so a credit-priced game spend stays currency-neutral. Accepted.
3. What must hold: a spend that names a currency (a pay link or order) uses only lots of that currency, and a refund or return keeps the original lot currency and the 365-day expiry. Auditors check exactly this.

## Fix round 2 (audit A2 FAIL M1 on cd4d442) - head be7931623f66b05b7bcea4b4dc565930b4567340
- M1 fixed: `src/gamepay.js` new `linkCurrency(l, asked)`. `linkStart` opens the order in the link's stored currency (migration 0007 column); a request currency that differs from it is refused with 400 `bad_currency` ("This pay link is in USD. Kindly pay in USD."); a legacy link (currency NULL) keeps the old behaviour (request currency, else tenant base INR). `linkInfo` (GET) uses the same rule, so the amount shown and the order opened always match.
- L1 (pay-link game partly paid from other-currency credits) left as is, per BOSS ruling.
- Test C6 (`test/currency.test.js`): US$ link started with no currency opens a US$ order for the shown amount; US$ link started with INR refused (start and GET); legacy link opens INR.
- Falsified on partner (each broken then restored, file byte-equal): F1 link currency ignored -> C5,C6 red; F2 no refusal -> C6 red; F3 legacy not base -> C5,C6 red; restored 6/6 green each time.
- Full suite on partner, one file at a time, fresh folder C:\work\g3\bld-mnp050-r2 (git bundle, `bun install --frozen-lockfile`): 30/30 files pass.
- Version stays 0.5.0; CHANGELOG "Fix round 2" line. Pushed to PR #8 branch. Not deployed, not merged, no migration run.
- Note: a stray extra clone C:\work\g3\bld-mnp050-r2-src was also made on the partner (not deleted, per rules).

## Rebase onto 0.4.8 (console PR #20, 6 Dec)
- Live 0.4.8 source put on record: commit 3fc869bf61a7 (found in C:\ct\dep-con048; 8f35057 + one release stamp, only `releases.json` 0.4.8 `releasedAt` -> 2026-12-05T19:34:52.435Z) pushed as branch `release/0.4.8-stamp`; PR #21 into claude/master-console-complete-882589 (https://github.com/FChecklist/corporate-console/pull/21), noted as matching live (Pages 5b57b907). The #19 merge bd2dcfb has the same tree as 8f35057, so 3fc869b = "merge of #19 + stamp". No default-branch history rewritten.
- PR #20 rebased onto 3fc869b. New head 14f0633ec8aa65cb70df549a294b12cc1fd9f288 (was f9a1ed4). PR base moved to `release/0.4.8-stamp` so the diff is only the currency work (24 files). Force-pushed with lease on the feature branch only.
- Conflicts and resolution:
  - CHANGELOG.md / releases.json / docs/KNOWLEDGE.md / tests/release-*.test.ts in the intermediate "0.4.8" currency commits: kept the live 0.4.8 (CON-CRON-1) side; final state written in the last commit.
  - releases.json: 0.4.9 entry (from f9a1ed4) inserted on top; 0.4.8 kept as stamped live.
  - CHANGELOG.md: "## 0.4.9" currency section inserted above "## 0.4.8"; its numbering line now says it is rebased onto live 0.4.8.
  - docs/KNOWLEDGE.md: header "for version 0.4.9"; new "2m. What 0.4.9 added" (currency) above the untouched "2l. What 0.4.8 added" (cron).
  - tests/release-0-2-2 .. 0-4-8: every `releases[N]` / `changes[N]` index +1, version lists start "0.4.9", "0.4.8"; 0.4.8 test now checks the stamped time and package.json = newest. tests/release-0-4-9: releases[1]=0.4.8, releases[2]=0.4.7, CHANGELOG order 0.4.9 < 0.4.8 < 0.4.7, KNOWLEDGE 2m.
  - seo/sitemap tests and package.json 0.4.9 taken from f9a1ed4.
- Code check: cron files (functions/cron, functions/_lib/cron-core.ts, apps/cron, tests/cron-sweep, cancel-credit, GO_LIVE_RUNBOOK) have zero diff to 3fc869b; currency files (pay-core.ts, zc-flow.js, pay-core/pay-step tests) zero diff to f9a1ed4.
- Tests on partner, new folder C:\work\g3\bld-con049-rebase (git bundle, bun install, no lockfile), one file at a time: 92 files, 1588 pass, 0 fail (cron-sweep 8/8, cancel-credit 14/14, pay-core 34/34, pay-step 17/17, release-0-2-2..0-4-9 all green).
- Falsified on partner: currency default non-IN -> INR => pay-core 3 fail; cron wrong-token 401 check disabled => cron-sweep 2 fail; both restored to green, tree clean.
- Not deployed, not merged.

## Console 0.4.9 fix round 1
- Repo FChecklist/corporate-console, PR #20, branch feat/currency-inr-usd-2026-12-06. Old head 14f0633; new head fa5ba75366da301a113ab6659ff8e1cae0b770c1. Version stays 0.4.9; CHANGELOG line added.
- M1 fixed: the pay-step currency switch reads "₹ INR" / "US$" (was "US$ USD", zc-flow.js:866); the prize "Worth up to" currency list reads "US$" for dollars (was "$ USD", zc-flow.js:562). Grep of public/ and the game pack: no other shown "USD" (pay-link.js and billing.js already "US$"). Internal codes / API fields stay "USD".
- New test CUR-UI-3 (tests/pay-step.test.ts): steps 1-6 drawn in both currencies, no visible text, option, button or label holds "USD" as a word; plus a scan of public/ pages/scripts and zc-flow.js text literals. Falsified: 0.4.9 head's zc-flow.js put back -> 1 fail; restored 18/18.
- New test PRICE-GUARD (tests/pay-core.test.ts, L2): a lower `price` plus amount/amount_minor/amountMinor/credits in the request: the start body has only order_ref/product/item/email/credits/currency, credits = the guard, no amount field; Moneypenny refuses, no frame, not paid; a normal buy sends credits 5000 (Moneypenny's figure) and works; link body likewise. Falsified: gp() forwarding request amount_minor -> 1 fail; restored 35/35.
- L1 (INR worth line shows only ₹): left as is, noted. L3 (host choice per browser session): left as is, noted.
- Tests on partner, new folder C:\work\g3\bld-con049-r1 (git bundle, bun install), one file at a time: 92 files, 1590 pass, 0 fail (cron-sweep 8, cancel-credit 14, cancel-credit-limits 7, pay-core 35, pay-step 18, wording-g 7, customer-text-guard 15, release-0-4-9 2). Tree clean except untracked bun.lock.
- Not deployed, not merged. Needs audit B re-run on fa5ba75.
