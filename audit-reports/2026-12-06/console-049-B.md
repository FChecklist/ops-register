# Closed audit: corporate-console 0.4.9 (B)

Repo: FChecklist/corporate-console, PR #20
Head audited: 14f0633ec8aa65cb70df549a294b12cc1fd9f288
Auditor: Haiku 5.5 (medium), closed checks, no code changed.
Base for step 7: 3fc869bf61a7 (0.4.8 release stamp).

| # | Step | Answer | Proof (file:line, quote) |
|---|------|--------|--------------------------|
| 1 | Country from CF-IPCountry or request.cf.country; IN gives INR, others USD, unknown gives INR | YES | `functions/_lib/pay-core.ts:34-38`: `const c = String((req as any).cf?.country ?? req.headers.get("cf-ipcountry") ?? "")...; if (!/^[A-Z]{2}$/.test(c) \|\| c === "XX" \|\| c === "T1") return "INR"; return c === "IN" ? "INR" : "USD";` |
| 2 | Host currency switch whose choice is stored | YES | `packages/game-pack/zc-flow.js:766`: `function paySetCur(c) { ... pay.cur = c; try { window.sessionStorage.setItem(CUR_KEY, c); } ...`. The choice is also sent with each order (`zc-flow.js:764` payAsk adds `currency: pay.cur`) and with the pay link (`pay-core.ts:329-330`). |
| 3 | Price for each of the 8 sizes from one table with INR and USD | YES | `functions/_lib/pay-core.ts:31` `PRICE_TABLE`. Sizes, INR / US$: 100 Rs 2,399 / US$34; 250 Rs 3,499 / US$51; 500 Rs 4,699 / US$67; 750 Rs 5,899 / US$84; 1000 Rs 7,099 / US$101; 2500 Rs 11,799 / US$169; 5000 Rs 17,699 / US$253; 10000 Rs 29,499 / US$421. Matches housie TB.PACKS exactly: `dep-housie1176/apps/web/public/common.js:105` (string-compared, identical, all eight rows). |
| 4 | Amount sent to Moneypenny computed server-side from the table, not from the browser request | **NO** | `functions/_lib/pay-core.ts:118` `asks(b)` reads `price?: number` from the request body; `pay-core.ts:303` `if (!a.price) return ... fail(400, ...)`; `pay-core.ts:305` `mnp.post("/v1/game_pay/start", { ...gp(a), currency: cur })` where `gp` (line ~278) sets `credits: a.price`. The browser-supplied figure is forwarded. `PRICE_TABLE`/`sizesIn` (`pay-core.ts:45`) only feed the displayed sizes in the quote response (`pay-core.ts:294` `sizes: sizesIn(cur)`). The table is not used to compute the charged amount. |
| 5 | Currency sent to Moneypenny on the order and on the pay link | YES | Order: `functions/_lib/pay-core.ts:305` `{ ...gp(a), currency: cur }` to `/v1/game_pay/start`. Pay link: `pay-core.ts:332` `mnp.post("/v1/game_pay/link", { ...gp(a), currency: lcur }, ...)`. |
| 6 | No GST line for US$; US$ display reads "US$" | YES | `packages/game-pack/zc-flow.js:234` `const fmtUsd = (minor) => ... return "US$" + ...`. No `GST` text in any `packages/` or `public/` source file. `tests/pay-step.test.ts:198` `expect(t.text()).not.toMatch(/GST/);`. Note: the switch button label is `US$ USD` (`zc-flow.js:866`), which contains the code "USD". The figures read "US$". |
| 7 | Cron sweep files unchanged from 0.4.8 | YES | `git diff 3fc869bf61a7 HEAD -- functions/cron/sweep.ts functions/_lib/cron-core.ts apps/cron/src/index.ts apps/cron/wrangler.toml tests/cron-sweep.test.ts` gives an empty diff (0 files changed). Full-repo diff for context: 24 files changed. |
| 8 | 0.4.9 at top of release list, 0.4.8 still listed, CHANGELOG 0.4.9 entry | YES | `releases.json` first entry `"version": "0.4.9"`; second entry `"version": "0.4.8"`. `CHANGELOG.md:6` `## 0.4.9 - 6 Dec 2026 (not deployed)`; `CHANGELOG.md:19` `## 0.4.8 - 6 Dec 2026 (not deployed)`. |
| 9 | Tests for IN to INR, US to USD, host switch persisting, table amounts, unsupported currency refused | YES | IN to INR: `tests/pay-core.test.ts:436`. US to USD: `tests/pay-core.test.ts:437`. Host switch persisting: `tests/pay-step.test.ts:210` `expect(t.win.sessionStorage.getItem("zf-paycur")).toBe("INR");`. Table amounts: `tests/pay-core.test.ts:448-450` (CUR-2, exact INR and USD minor units). Unsupported refused: `tests/pay-core.test.ts:444` (loop over `"EUR", "usd", "GBP", 5` expecting null) and `tests/pay-core.test.ts:469` (CUR-4, Moneypenny not asked). |

## Result

Steps passed: 8 of 9. Step 4 is NO.

Step 4 is the one blocking item. The amount charged is the browser-supplied `price` (credits) forwarded to Moneypenny, not a figure computed server-side from `PRICE_TABLE`. The table is used for display only. Fix or a documented waiver is needed before PASS.

AUDIT: FAIL 4 Head audited: 14f0633ec8aa65cb70df549a294b12cc1fd9f288
