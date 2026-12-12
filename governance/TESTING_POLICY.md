# Testing policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

## 1. Test layers
| Layer | What it proves | Typical tools (per stack; adapt) |
|---|---|---|
| Static and unit | Lint, types, single functions and components | linter, `tsc`, unit runner |
| Integration and API | Endpoints, auth middleware, webhooks, database reads and writes | API runner, test database or replica |
| End-to-end and UI | A real user journey in a browser, desktop and phone sizes, console errors | browser test runner |
| Regression, performance, security | Old features still work, load, invalid or hostile input | regression suite, load test on a replica, input fuzzing |

## 2. What counts as a pass
1. The test ran on the exact commit being released. Record the real SHA, never a placeholder.
2. The count is written: how many ran, passed, failed, skipped.
3. The output is saved (path in `report_file`).
4. No assertion was weakened to get a pass. Each changed assertion is judged by an auditor.

## 3. Test record
Every test run gets a row in `tests.csv` with: `item`, `kind`, `count`, `date`, `commit_sha`, `result` (PASS or FAIL with detail), `report_file`. The blank template is [../templates/TEST_PLAN_TEMPLATE.md](../templates/TEST_PLAN_TEMPLATE.md).

## 4. Plants (proof that a test can fail)
A test that guards a rule must be shown to fail when the rule is broken. Example from the owner's rules: the 139 mark test must fail on a page with Latin or other-script text (a "plant"). Record the plant result in the test row.

## 5. Secret and personal-data scan before a PR
Before a PR is opened, scan the diff for:
- key-like strings (long random strings after words such as key, token, secret, password)
- `.env` content and private keys
- personal data (birth details, bank numbers, phone numbers, personal e-mail addresses in public files)
Record the scan command, the date and the result. If the scan finds a hit, remove it and treat it under [SECURITY_POLICY.md](SECURITY_POLICY.md).

## 6. Honesty about what was not run
If a suite could not be run (for example RAM limit on the laptop), write `NOT RUN` with the reason. Do not copy a count from an old note and call it a fresh pass.

## 7. Test evidence for "Proven"
"Proven" needs a real journey walked on live with evidence. A GET check alone is "Live", not "Proven". See [MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md), section 4.
