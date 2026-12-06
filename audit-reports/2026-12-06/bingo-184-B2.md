# BINGO-184-B2 audit report

Auditor: B2
Repo: FChecklist/corporate-bingo
Branch: release/1.8.4
Head sha audited: 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7
Base compared: 9c6206ad96a02aaea54aeed42d4c8ec762037084
Date: 2026-12-06

## Results

| Step | Check | Result |
|---|---|---|
| 1 | Head sha is 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7 | YES |
| 2 | apps/web/public/pack/zc-flow.js: USD option shows "US$", value stays "USD" | YES |
| 3 | INR option still shows "₹ INR" unchanged | YES |
| 4 | No user-visible "USD" text under apps/web/public (code identifiers, values, comments and analytics payloads excluded) | YES |
| 5 | apps/web/test/currency-label.test.ts exists and asserts label "US$" and value "USD" | YES |
| 6 | `bun install` then `bun test apps/web/test/currency-label.test.ts` passes | YES (1 pass, 0 fail) |
| 7 | `bun test apps/web/test/bingo-1-8-4.test.ts` passes | YES (9 pass, 0 fail) |
| 8 | Diff 9c6206ad..9d2d2414 touches only zc-flow.js and the new test, no prices or payment code | YES |

Verdict: BINGO-184-B2 PASS

## Notes

- The diff changes 2 files: zc-flow.js (3 insertions, 1 deletion: a new `curLabel` helper and its use in the currency list) and the new test file (21 insertions). No docs or version files were changed.
- Step 4 hits that are not visible text: common.js, site.js, and paykit.js pass "USD" as a code value or argument; v.js shown() builds an analytics payload passed to act(); the visible price text in TB.money uses "US$".
- The git clone over HTTPS failed once with a connection error; `gh repo clone` succeeded.
