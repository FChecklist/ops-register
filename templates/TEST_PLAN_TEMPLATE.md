# Test plan: <PROJECT NAME> (<PROJ_CODE>), version <X.Y.Z>

Copy to `docs/quality/TEST-PLAN.md`. One row per test. Also add a summary row to the registry `tests.csv` for each run (see TESTING_POLICY.md).

Run details: commit SHA (full), date, runner, machine, result counts (run / pass / fail / skip), report file path.

| Test id | Requirement id | Rule id | Kind (unit, integration, e2e, api, security, perf, mail-link) | Steps or input | Expected | Actual | Pass / Fail | Evidence (file path) | Date | Defect id |
|---|---|---|---|---|---|---|---|---|---|---|
| T-001 | REQ-<PROJ>-001 | PROD-001 | unit | | | | | | | |
| T-002 | | | | | | | | | | |

Rules for this table:
1. Expected is written before the test is run.
2. Actual is copied from the output, not from memory.
3. A FAIL must have a defect id. A defect is opened in the product's open-items list.
4. A test that was changed to pass must say what changed and why, and an auditor must judge it.
5. Honest gaps: write `NOT RUN` with the reason.
