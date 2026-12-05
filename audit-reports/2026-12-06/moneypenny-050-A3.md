# Moneypenny 0.5.0 - audit A3 (re-audit of A2-M1)

- Repo FChecklist/moneypenny, PR #8. Head audited: be7931623f66b05b7bcea4b4dc565930b4567340 (previous head cd4d442, A2 FAIL M1).
- Auditor: independent (Sonnet, medium). Did not build this. Audit only: no deploy, no merge, no payment, no live migration, no Vercel.
- Source: fetched from builder folder C:\ct\bld-mnp050-r1 into worktree C:\ct\aud-mnp050-a3; partner copy via git bundle in C:\work\g3\aud-mnp050-A3\r.

## (1) Scope of the diff cd4d442..be79316
3 files only: `CHANGELOG.md` (+1 "Fix round 2" line), `src/gamepay.js` (+9/-2), `test/currency.test.js` (+27, test C6). In gamepay.js: new helper `linkCurrency(l, asked)`, used in `linkInfo` (GET) and `linkStart` (POST). Nothing else touched. PASS.

## (2) M1 closed
`linkCurrency`: stored currency NULL -> request currency (else caller falls back to tenant base); stored currency set and request differs -> 400 `bad_currency`; otherwise the stored currency.
- Link with currency + request without currency -> order in link currency: `linkStart` passes `linkCurrency(l, b.currency ?? null)` to `openOrder`. Test C6 asserts USD order. YES.
- Different request currency refused 400 bad_currency, on start and on GET. Test C6. YES.
- Legacy NULL link -> as before (INR base). Test C6 sets currency NULL, gets INR. YES.
- Order amount equals what the payee was shown: GET and start use the same rule, same pack (`packFor` on the same shortfall) and same table price; C6 asserts `order.amount_minor == shown.amount_minor`. YES.
- Other entry points: routes in `src/api.js` for links are only `GET /v1/game_pay/link` (linkInfo) and `POST /v1/game_pay/link/start` (linkStart); `createLink` creates. `linkOf` is used only by these two. The only other `openOrder` caller is `gameStart` (`POST /v1/game_pay/start`, organizer/console path, `:228`), which takes the body currency; it is not a pay-link path and needs the organizer's email+product+item. No bypass of the pay-link check found.
- L-info (not scored): the organizer's own `gameStart` on a game that also has a pay link could open an order in another currency. That is the host acting, not the payee; noted only.
- A2-L1 (shortfall counts all-currency credits) unchanged, per BOSS ruling 2.

## (3) A2 rules still hold
Diff does not touch reserve/reserve_item, bonus handling, refunds/returns, expiry, pricing tables or migrations. (a) order spends currency-matched, (b) bonus either-currency, (c) credit-priced game spends neutral, (d) refunds keep currency and 365-day expiry, (e) amounts from the table: unchanged since A2 and their tests (currency-spend, currency C1-C5, returned-expiry, expiry, fixedprice) pass. Migration 0007 = one `ALTER TABLE game_pay_link ADD COLUMN currency TEXT` (additive). No API shape change for console 0.4.7/0.4.8 (a console that sends no currency now gets the link's currency, which is the intended behaviour; legacy links unchanged). package.json version 0.5.0. PASS.

## (4) Tests on partner
Fresh folder C:\work\g3\aud-mnp050-A3, `bun install --frozen-lockfile` (bun 1.4.4), HEAD = be79316. Full suite one file at a time: 30/30 files PASS.
Falsification (test/currency.test.js):
- F1 `linkCurrency` returns `asked ?? null` (ignore stored currency): C5, C6 red (4 pass / 2 fail).
- F2 mismatch refusal removed: C6 red (5 pass / 1 fail).
- Restored after each: 6/6 green. Finally `git checkout -- src/gamepay.js`, `git status` clean, 6/6 green.

## Findings
High: none. Medium: none. Low: info note on organizer `gameStart` only (not scored).

AUDIT: PASS Head audited: be7931623f66b05b7bcea4b4dc565930b4567340
