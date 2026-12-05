# Audit: Housie 1.17.7 fix round (B2)

Repo: FChecklist/corporate-tambola, PR #55
Head audited: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b
Folder: C:\ct\aud-housie1177-b (checked out at the head above; no code changed)
Auditor: Haiku 5.5 (medium), closed checks only

## Results

| Step | Verdict | Evidence |
|---|---|---|
| 1. Every `USD` hit in apps/web/public is code/value, never visible text | YES | See hit list below |
| 2. Prize-currency dropdown shows "US$" in zc-flow.js and zc-flow-prizes.js | YES | zc-flow.js:568 `c[0] === "USD" ? "US$" : c[1].trim() + " " + c[0]`; zc-flow-prizes.js:94 `c[0] === "USD" ? "US$" : c[1] + " " + c[0]` |
| 3. Every `PAY_VIA_CONSOLE` read in apps/edge/src goes through payViaConsoleOn | NO | Two direct raw reads, listed below |
| 4. console-adapter.ts and pay.ts call the shared reader | YES | console-adapter.ts:248 `if (!payViaConsoleOn(env) || method === "OPTIONS" ...`; pay.ts:580 `if (!payViaConsoleOn(env) || method === "OPTIONS" ...` (and pay.ts:73 `if (payViaConsoleOn(env)) throw ...`) |
| 5. `git diff --stat 9a801c6 1eee13f` shows only fix files, tests, CHANGELOG | YES | 7 files: CHANGELOG.md; apps/edge/src/console-adapter.ts; apps/edge/src/pay.ts; apps/edge/test/pay-flag-sites-1-17-7.test.ts; apps/web/public/pack/zc-flow.js; apps/web/public/zc-flow-prizes.js; apps/web/test/no-usd-label-1-17-7.test.ts |
| 6. Version 1.17.7 in package.json, releases.json and CHANGELOG top | YES | package.json `"version": "1.17.7"`; apps/edge/src/releases.json:3 `"version": "1.17.7"`; CHANGELOG.md line 5 `## 1.17.7 - 2026-12-06` |

Result: 5 of 6 steps YES. Step 3 is NO.

## Step 1 hit list (apps/web/public, `git grep -n "USD"`)

All hits are code, data keys, currency codes, comments, or request/analytics values. None renders the letters "USD" on screen. Visible labels were traced to their render path.

- common.js:103 comment. Verdict: comment.
- common.js:107 `TB.guessCurrency` returns "INR"/"USD" code. Verdict: code value.
- cur.js:2, :4 comments (the comment at :4 says never show "USD"). Verdict: comment.
- cur.js:7 validator, :20 data key list, :26, :37 CSS class names `cur-USD`/`cur-INR`. Verdict: code/class. Visible label comes from cur.js:14 `label: ... c === "INR" ? "₹ INR" : "US$"`, so the button shows "US$".
- pack/zc-flow.js:113 CURRENCIES data table. Verdict: data.
- pack/zc-flow.js:195 symbol map key. Verdict: code. Output uses the symbol "$".
- pack/zc-flow.js:568 option text "US$". Verdict: visible text is "US$" (the hit is the code branch).
- pay.js:27 comment. Verdict: comment.
- paykit.js:49 comment, :50 `PK.cur` returns code. Verdict: code value.
- paylink.js:72 query parameter `?currency=USD`. Verdict: request value, not visible.
- site.js:24 `TB.money(x.total, "USD")` argument. TB.money (common.js:102) renders "US$" for any non-INR code. Verdict: argument, visible output is "US$".
- site.js:28 button text `k === "INR" ? "₹ INR" : "US$"`. Verdict: visible text is "US$".
- site.js:90 state code. Verdict: code value.
- v.js:108 `shown()` returns "USD " into a telemetry payload (`push({k:"act", v: ...})`, used at :113-125). Verdict: analytics value, not rendered.
- v2.js:42 `x.currency === "USD" ? "US$ " : "₹"`. Verdict: visible text is "US$ ".
- zc-flow-prizes.js:9 CUR data table. Verdict: data.
- zc-flow-prizes.js:94 option text "US$". Verdict: visible text is "US$".
- zc.js:154 CUR data table; zc.js:157 cash text uses the symbol `c[1]` ("$"), never the code. Verdict: data, visible text has no "USD".

## Step 3 detail (NO)

`git grep -n "PAY_VIA_CONSOLE" -- apps/edge/src` hits that are a read outside the reader:

- apps/edge/src/console-adapter.ts:209 `const f = (env as { PAY_VIA_CONSOLE?: string }).PAY_VIA_CONSOLE; return f !== undefined && !payViaConsoleOn(...)`. The raw read of `f` is used only for the `!== undefined` test. The decision itself still calls the reader.
- apps/edge/src/console-origin.ts:10 `const freeOnly = keys && env?.PAY_VIA_CONSOLE === "0";`. This is a direct comparison, not a call to payViaConsoleOn. It is a status report, not a payment gate. Its meaning (exactly "0") is consistent with the reader's complement, so no payment path is opened by it.

Other hits, all correct under the step's wording: cancel.ts:32, console-adapter.ts:248, console-origin.ts:9, lifecycle.ts:530, pay.ts:73, pay.ts:580, worker.ts:563, worker.ts:607 all call payViaConsoleOn. pay-flag.ts:3 is the shared definition (excluded). pay.ts:40 is a type field declaration. Remaining hits are comments or string literals (console-adapter.ts:208, 244, 246; console-origin.ts:3, 5, 6, 12, 13; console-bridge/bridge.ts:315 comment; credit.ts:67; pay.ts:571, 576; releases.json:131 JSON text; worker.ts:1075 comment).

The BOSS ruling (reader treats any value but "0" as on) was not re-examined here; it is accepted as stated. The NO is about the direct raw reads above, not about that semantic.

## Step 5 detail

`git diff --stat 9a801c6 1eee13f`: 7 files changed, 72 insertions(+), 4 deletions(-). All are fix files, tests, or CHANGELOG.

## Code changes

None. No deploy, no merge.

AUDIT: FAIL 3 Head audited: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b
