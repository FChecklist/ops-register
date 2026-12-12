# End-to-end workflow: <WORKFLOW NAME> (<PROJ_CODE>)

Copy into `docs/quality/` (one file per workflow). A workflow is "Proven" only when a real person or a browser test walks every step on the live site and the evidence is saved.

| Field | Value |
|---|---|
| Workflow id | E2E-001 |
| Starting point (URL or screen) | |
| Who walks it (user type) | |
| Device and browser | e.g. phone (Android), desktop (Chrome) |
| Preconditions | test account or public access; money switches state |
| Date walked | YYYY-MM-DD |
| Build or version walked | version and commit SHA |

## Steps
| Step | Action | Expected result | Actual result | Pass / Fail | Evidence (screenshot file or log path) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

## Checks on every step
- Console has no new errors.
- Network calls succeed (no 4xx or 5xx that the user should not see).
- Text is in the approved wording. Mobile and desktop both checked.
- Any rule id that the step relies on is listed (PROD-, AUTH-, PAY-, USER-, E2E-, SEC-, DATA-, NOTIF-).

## Result
Overall: PASS / FAIL / NOT RUN (say why). Defects found go to the test plan (TEST_PLAN_TEMPLATE.md) with a defect id.
