# 03 SMOKE RESULTS (7 Dec 2026)

Run: 2026-12-07T03:35:19.126Z. Command: `cd smoke && node --import ./register.mjs run.mjs` (Node, no browser, no network, no DB, no live call).

**Total: 28 classes, 8906 combinations, 12796 checks, 12777 PASS, 19 FAIL.**

## Counts per product

| Product | Classes | Combinations | Checks | PASS | FAIL |
|---|---|---|---|---|---|
| Housie | 11 | 6662 | 9735 | 9732 | 3 |
| Bingo | 3 | 505 | 707 | 707 | 0 |
| Lucky Draw | 4 | 1376 | 1897 | 1897 | 0 |
| Console | 2 | 193 | 196 | 196 | 0 |
| IT Services | 1 | 8 | 10 | 10 | 0 |
| Moneypenny | 3 | 34 | 123 | 123 | 0 |
| Housie+Bingo+Lucky Draw | 1 | 111 | 111 | 111 | 0 |
| Housie+Bingo+Lucky Draw+Console | 1 | 4 | 4 | 0 | 4 |
| All | 1 | 9 | 9 | 0 | 9 |
| Housie+Console | 1 | 4 | 4 | 1 | 3 |

Per class detail: `02-PERMUTATIONS.csv`.

## FAIL list (rule, input, file:line)

| # | Class | Rule | Input | Where | Note |
|---|---|---|---|---|---|
| 1 | HS-4MODES | R39-DOC-START-2000 | {"m":{"startMode":"manual","callMode":"auto"},"cap":2001} | modes.ts:25 (comment) vs TEST-HOUSIE-RULES R39 | rules doc R39 says Start refused above 2,000; code lets it through (startOnly profile). Decide which is true |
| 2 | HS-4MODES | R39-DOC-START-2000 | {"m":{"startMode":"manual","callMode":"auto"},"cap":10000} | modes.ts:25 (comment) vs TEST-HOUSIE-RULES R39 | rules doc R39 says Start refused above 2,000; code lets it through (startOnly profile). Decide which is true |
| 3 | HS-PRIZEPLAN | R-PRIZES-SUM-BUDGET-SERVER | budget 1000, prizes add to 30 | packages/beacon/src/config.ts:cleanPlan (lines 24-42) | server stores any plan whose amounts do not add to the budget (informational plan; no money moves; the screen enforces the sum) |
| 4 | ST-FREE | R-FREE-ONLY-10 | {"name":"Housie","FREE_CAP":"100"} | C:/ct/bld-housie1179/apps/edge/src/pay.ts:91 | FREE_LAUNCH="1" (env, not in any wrangler.toml; live value unchecked) would make games up to FREE_CAP free: that is 100, not 10 |
| 5 | ST-FREE | R-FREE-ONLY-10 | {"name":"Bingo","FREE_CAP":"100"} | C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r/corporate-bingo/apps/edge/src/pay.ts:89 | FREE_LAUNCH="1" (env, not in any wrangler.toml; live value unchecked) would make games up to FREE_CAP free: that is 100, not 10 |
| 6 | ST-FREE | R-FREE-ONLY-10 | {"name":"Lucky Draw","FREE_CAP":"100"} | C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r/corporate-luckydraw/apps/edge/src/pay.ts:89 | FREE_LAUNCH="1" (env, not in any wrangler.toml; live value unchecked) would make games up to FREE_CAP free: that is 100, not 10 |
| 7 | ST-FREE | R-FREE-10-SAME-EVERYWHERE | {"priceList":5,"game":10} | C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r/corporate-console/tools/prices/price-list.json:6 | price-list.json says Lucky Draw free = 5, the game gives 10 (file is a test fixture only; no runtime read found) |
| 8 | ST-USDWORD | R-US-DOLLAR-WORD | organizer AI assistant reply: (about USD 34) | bld-housie1179/apps/edge/src/ai-go.ts:71 | organizer AI assistant reply: (about USD 34) |
| 9 | ST-USDWORD | R-US-DOLLAR-WORD | AI manual size list: / USD 34 | bld-housie1179/apps/edge/src/ai-link.ts:140 | AI manual size list: / USD 34 |
| 10 | ST-USDWORD | R-US-DOLLAR-WORD | AI manual size list | corporate-bingo/apps/edge/src/ai-link.ts:123 | AI manual size list |
| 11 | ST-USDWORD | R-US-DOLLAR-WORD | AI manual size list | corporate-luckydraw/apps/edge/src/ai-link.ts:127 | AI manual size list |
| 12 | ST-USDWORD | R-US-DOLLAR-WORD | payer-facing error when the INR rate is stale | moneypenny/src/gamepay.js:344 | payer-facing error when the INR rate is stale |
| 13 | ST-USDWORD | R-US-DOLLAR-WORD | same error | moneypenny/src/gate.js:116 | same error |
| 14 | ST-USDWORD | R-US-DOLLAR-WORD | same error | moneypenny/src/spend.js:76 | same error |
| 15 | ST-USDWORD | R-US-DOLLAR-WORD | foreign invoice prints 'USD ($)' | moneypenny/src/invoice/render.js:31 | foreign invoice prints 'USD ($)' |
| 16 | ST-USDWORD | R-US-DOLLAR-WORD | owner report money() prefix | itservices-site/functions/_report.js:5 | owner report money() prefix |
| 17 | ST-OPEN | F4-STATUSOF-UNPAID-FLAG | statusOf fall-through | C:/ct/bld-housie1179/apps/web/public/pack/zc-flow.js:253 | absent `unpaid` is read as paid when the page has no organizer key |
| 18 | ST-OPEN | R-PRIVATE-PRICE-ON-CONSOLE-PATH | console-adapter.ts / console-origin.ts | C:/ct/bld-housie1179/apps/edge/src/console-adapter.ts (no adjustFor); used only at pay.ts:600,661 | owner private price / Rs 1 payment test applies on Housie's own pay path, not on the console pay path |
| 19 | ST-OPEN | R-QUICKSETUP-OCCASIONS-3 | quick setup shows all 7 occasions | C:/ct/bld-housie1179/apps/web/public/zc.js:1694 | 1.17.9 hid four occasions in step 1 only; quick setup still lists all seven |

Severity reading (my judgment, owner to confirm): R39 doc drift = doc only. Prize-sum on server = low (no money moves). FREE_LAUNCH/FREE_CAP 100 = latent, live value unchecked. "USD" wording = owner rule breach in organizer AI replies and payer errors; whether invoices (`invoice/render.js:31`, IT Services `_report.js:5`) are exempt is an owner question. F4, private price on console path, quick-setup 7 occasions = known open gaps, asserted so they stay visible.

## Falsifiability proof
The money suite was pointed (env `MNP_DIR`) at a scratch worktree of Moneypenny 0.5.0 (commit a1d7392). It gave 20 FAIL: a US$ credit paid an INR game, an INR credit paid a US$ game, credit reuse crossed currencies (the F1 bug). The same suite passes on 0.5.2. So the harness can see the bug it guards against.

## Source heads used (read only, scratch clones outside product repos)
Housie master 649ec9b (1.17.10, C:/ct/bld-housie1179); console 9e6bc18 (0.4.15); Bingo 9d2d241 (1.8.4); Lucky Draw a893c64 (1.6.5); Home 896ba88 (2.6.5); Moneypenny master 8aa213b (0.5.2); IT Services master 0cdbe05. Real pure functions imported: Housie price/validateCfg/settleAll/claimhold/modes/visitor-currency/prize-planner; Bingo config/game; Lucky Draw checkDrawSettings/winnersFor/rules; Console pay-core/cancel-credit; Moneypenny in-memory ledger; IT Services price lists parsed from credit-order.js.

## Pruned or substituted (stated reasons)
- Housie `paylink.ts packFor`: re-implemented in the test (import drags the D1 type chain). Same table as TB.PACKS.
- Housie `full2` as a reward house: skipped (internal key, not owner-selectable).
- Claim hold: tested on a fake in-memory DB, not real D1.
- Impossible combinations dropped: manual start above 1,000 people; pause above 2,000 people; 3 tickets (hidden in 1.17.10 but valid on server, tested as valid); free game above 10 people; US$ credit on INR game and the reverse (asserted refused, not as a path); refund with no payment.
- Removed because doc and code disagree on what is current: R-DEMO-LABEL (doc R10 "DEMO GAME on every screen" vs zc.js:132). Needs the real UI.

## Harness bugs fixed during build (mine, not product bugs)
Loader for .ts/.json and @noble redirect; fake clock fields in LD-REG; Moneypenny lowercases source_ref (my SQL used mixed case).

## Not covered (needs real UI, network or money)
- Real UI rendering of hidden options, the DEMO GAME label, quick-setup screens, phones, claim pause on real phones.
- Live US$ through Razorpay (Moneypenny 0.5.2 live US$ unproven until a real payment; AI must not pay).
- Live value of FREE_LAUNCH and other Worker env vars; CSP headers; Housie bot-check nonce; Lucky Draw signed-in handoff.
- Player drivers for Bingo and Lucky Draw (replica R33/R34/R44-R47 blocked).
- Home 2.6.5 pages and Console UI; IT Services request handlers (only price lists read); invoice rate text and symbol display.
- Bingo and Lucky Draw hidden-option lists were not enumerated in code.
- Real D1, real clocks, concurrency and double-click races.
