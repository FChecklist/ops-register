# Console 0.4.9 closed audit B2

Repo: FChecklist/corporate-console, PR #20
Head audited: fa5ba75366da301a113ab6659ff8e1cae0b770c1
Auditor: Claude Haiku 5.5 (closed checks, static evidence; no code changed; no deploy, merge or payment)

Step 4 note: the boss addendum (console-049-B-boss-addendum.md) was written against head 14f0633. `functions/_lib/pay-core.ts` has zero changed lines between 14f0633 and fa5ba75, so its analysis holds for this head. The Moneypenny side (gamepay.js:211-212) lives in another repo; I rely on the addendum's citation for that part and did not re-read it.

Test note: the test files were read, not executed. Verdicts are from code and test text at this head.

## Step table

| # | Step | Answer | One-line proof |
|---|------|--------|----------------|
| 1 | Country from request.cf.country / CF-IPCountry; IN=INR, other=USD, unknown=INR | YES | `functions/_lib/pay-core.ts:35-37`: `const c = String((req as any).cf?.country ?? req.headers.get("cf-ipcountry") ?? "").trim().toUpperCase(); if (!/^[A-Z]{2}$/.test(c) \|\| c === "XX" \|\| c === "T1") return "INR"; return c === "IN" ? "INR" : "USD";` |
| 2 | Host currency switch whose choice is stored | YES | `packages/game-pack/zc-flow.js:753` `const CUR_KEY = "zf-paycur"`; `:766` `paySetCur(c) {... window.sessionStorage.setItem(CUR_KEY, c) ...}`; switch buttons at `:866`. |
| 3 | All 8 sizes from one table matching housie TB.PACKS | YES | `functions/_lib/pay-core.ts:31` `PRICE_TABLE = [[100, 2399, 34], [250, 3499, 51], [500, 4699, 67], [750, 5899, 84], [1000, 7099, 101], [2500, 11799, 169], [5000, 17699, 253], [10000, 29499, 421]]`. Identical to housie `apps/web/public/common.js:92` (local copy at `C:/ct/_dep_housie113`). Sizes: INR 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499; US$ 34 / 51 / 67 / 84 / 101 / 169 / 253 / 421. |
| 4 | Charge decided by Moneypenny's price; forwarded `credits` only a mismatch guard | YES | `functions/_lib/pay-core.ts:279`: `const gp = (a) => ({ order_ref: a.eid, product: a.game, item: a.item, email: me.email, ...(a.price ? { credits: a.price } : {}) }); // credits = the price the screen showed: if the list moved since, Moneypenny says so instead of charging a price nobody saw`. Console never computes an amount; `:305` start and `:332` link send only `gp(a)` plus currency. Moneypenny 409 price_changed per addendum. |
| 5 | Currency sent to Moneypenny on order and pay link | YES | Order: `functions/_lib/pay-core.ts:305` `mnp.post("/v1/game_pay/start", { ...gp(a), currency: cur }, ...)`. Pay link: `:332` `mnp.post("/v1/game_pay/link", { ...gp(a), currency: lcur }, ...)`. Quote also sends it at `:288` `&currency=${cur}`. |
| 6 | No customer-visible "USD" (`git grep -w USD` on html, public, functions js) | YES | The requested pattern returned 2 hits, both code not display: `public/pay-link.js:10` (`d.currency === "USD"` comparison, prints "US$ "), `public/screens/billing.js:11` (`{ INR: "₹", USD: "US$ " }` map key). No `.js` exists under `functions/` (the functions are `.ts`); the `.ts` scan has only a comment at `functions/_lib/pay-core.ts:39`. Display strings are "US$" at `zc-flow.js:234` and `:866`. |
| 7 | No GST line for US$; display reads "US$" | YES | `packages/game-pack/zc-flow.js:234` `const fmtUsd = ... return "US$" + ...`. `git grep -i gst` over `packages/public/functions/tests` finds no GST in `zc-flow.js`. `tests/pay-step.test.ts:198` asserts `expect(t.text()).not.toMatch(/GST/)`. |
| 8 | Cron sweep files unchanged from 3fc869bf61a7 | YES (with disclosure) | `git diff 3fc869bf61a7 fa5ba75` over the code files (`functions/cron/sweep.ts`, `functions/_lib/cron-core.ts`, `tests/cron-sweep.test.ts`, `apps/cron/src/index.ts`, `apps/cron/wrangler.toml`): 0 diff lines. Disclosure: the literal full list of files containing "cron/sweep" is not empty. `CHANGELOG.md`, `releases.json`, `docs/KNOWLEDGE.md` and `tests/release-0-4-8.test.ts` changed as release bookkeeping, not sweep code. |
| 9 | Version 0.4.9 at top, 0.4.8 still listed, CHANGELOG entry | YES | 0.4.9 at top: `releases.json:3` `"version": "0.4.9"`; `CHANGELOG.md:6` `## 0.4.9 - 6 Dec 2026 (not deployed)`. 0.4.8 still listed: `releases.json:9` `"version": "0.4.8"`; `CHANGELOG.md:20` `## 0.4.8 - 6 Dec 2026 (not deployed)`. CHANGELOG 0.4.9 entry present (`CHANGELOG.md:6-19`). |
| 10 | Tests: IN→INR, US→USD, switch persists, table amounts, unsupported refused, no visible USD, forwarded-price guard | YES | IN→INR and US→USD: `tests/pay-core.test.ts:435-441` (CUR-1). Switch persists: `tests/pay-step.test.ts:202-210` (CUR-UI-2, asserts `sessionStorage "zf-paycur"` at `:210`). Table amounts: `tests/pay-core.test.ts:447-450` (CUR-2). Unsupported refused: `tests/pay-core.test.ts:469-478` (CUR-4, EUR gives 400 `currency` and Moneypenny is never called). No visible USD: `tests/pay-step.test.ts:223-232` (CUR-UI-3). Forwarded-price guard: `tests/pay-core.test.ts:498` (PRICE-GUARD). |

## Verdict

Steps 1-10: YES. All steps YES, so PASS.

Open items for the boss (not failing steps):
- Step 8 literal reading: if the boss wants the full "cron/sweep" file list to be empty, this fails on release bookkeeping. The code is unchanged.
- The prize-currency list in `zc-flow.js:120` / `:562` shows EUR, GBP, AED and SGD as options. Pay refuses all of them (anything but INR/USD gives 400). This concerns the prize list, not the pay step, so it is not a step failure.
- Tests not executed in this audit.

AUDIT: PASS Head audited: fa5ba75366da301a113ab6659ff8e1cae0b770c1
