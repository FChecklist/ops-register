# Console 0.4.9 - audit A2 (re-audit after fix round 1)

- Auditor: independent auditor (Sonnet, medium). Did not build this change.
- Repo FChecklist/corporate-console, PR #20. Previous head 14f0633 (A: FAIL A-M1, switch read "US$ USD"). Head audited: fa5ba75366da301a113ab6659ff8e1cae0b770c1.
- Local worktree C:\ct\aud-con049-a2 (fetched from GitHub). Partner: new folder C:\work\g3\aud-con049-A2 (git bundle of fa5ba75, bun install via proxy, C:\dev\tools\bun\bun.exe).

## (1) Diff 14f0633..fa5ba75 - PASS
4 files: CHANGELOG.md (+1 line), packages/game-pack/zc-flow.js (2 label lines), tests/pay-core.test.ts (+PRICE-GUARD), tests/pay-step.test.ts (+CUR-UI-3).
zc-flow.js changes are display only: line 562 prize-currency option text ("US$" for USD, option value still "USD"); line 866 switch label "US$ USD" -> "US$" (code `c` still "USD", id zf-cur-usd, onclick paySetCur("USD")). No money logic, no functions/ change.

## (2) No "USD" shown; internal code still USD - PASS
- Whole-word grep of non-test source for USD: only codes/types/comparisons (pay-core.ts Cur type, currencyByCountry, zc-flow CURRENCIES code, moneyText/worthText comparisons, paySetCur guard, billing.js/pay-link.js keys). Customer text uses "US$".
- Value to Moneypenny stays "USD": pay-core.ts currencyOf accepts only "INR"/"USD"; test CUR-3 asserts `/v1/game_pay/start` body.currency === "USD" (passes). Browser switch still calls paySetCur("USD").

## (3) New tests, falsified on partner (each broken, run, restored byte-equal)
| # | Mutation | Test | Result |
|---|---|---|---|
| F1 | switch label back to "US$ USD" | CUR-UI-3 | FAIL (caught) |
| F2 | prize list back to "$ USD" | CUR-UI-3 | FAIL (caught) |
| F3 | billing.js shows "US$ USD " | CUR-UI-3 | FAIL (caught) |
| F4 | gp() forwards amount_minor only | PRICE-GUARD | pass - no-op: asks() already drops unknown fields (a second guard layer) |
| F4b | asks() keeps amount_minor AND gp() forwards it | PRICE-GUARD | FAIL (caught) |
| F5 | gp() also sends amount = price | PRICE-GUARD | FAIL (caught) |
| F6 | gp() sends fixed credits: 1 | PRICE-GUARD | FAIL (caught) |
After each: git status shows only untracked bun.lock; HEAD fa5ba75.

## (4) Cron / cancel-credit unchanged vs 3fc869bf61a7 - PASS
`git diff 3fc869bf61a7 fa5ba75` over apps/cron, functions/cron, functions/_lib/cron-core.ts, functions/_lib/cancel-credit.ts, tests/cron-sweep, tests/cancel-credit*, tools/mutations: empty.

## (5) Full suite on partner, one file at a time - PASS
92 test files, 92 pass, 0 fail; 1590 tests pass, 0 fail.

## Findings
None new. L1/L3 left as is per the builder note (accepted at audit A).

Not deployed, not merged, no secrets, no payments, no Vercel.

AUDIT: PASS Head audited: fa5ba75366da301a113ab6659ff8e1cae0b770c1
