# Release checklist: <PROJECT NAME> (<PROJ_CODE>), version <X.Y.Z>

Copy into `docs/releases/<X.Y.Z>.md`. Every line must be YES with evidence, or NO with the blocker written. Follows [../../governance/DEPLOYMENT_POLICY.md](../governance/DEPLOYMENT_POLICY.md).

| # | Gate | YES / NO | Evidence (SHA, count, date, path) |
|---|---|---|---|
| 1 | Change ID written (CHG-<PROJ>-YYYYMMDD-NNN or PR number) | | |
| 2 | Version bump decided and stated (patch, minor or major) | | |
| 3 | Tests green on the exact commit; tests.csv row written | | |
| 4 | Audit A: AUDIT: PASS on the exact SHA (different session from builder) | | |
| 5 | Audit B: AUDIT: PASS on the exact SHA (second independent session) | | |
| 6 | Money switches unchanged (state recorded) | | |
| 7 | Owner yes in chat for anything on the approval list (or "not needed", with reason) | | |
| 8 | Rollback deployment id read and written down before deploy | | |
| 9 | Deploy id recorded | | |
| 10 | Live check: version file shows new version; GET checks pass | | |
| 11 | Changed page checked on live (wording, mark rules, links) | | |
| 12 | Migration version recorded (or "none") | | |
| 13 | VERSIONS.csv, version-history.csv, releases.csv rows written | | |
| 14 | Product VERSION, CHANGELOG.md (and version.json) updated in the repo | | |
| 15 | Product database version row written, and checked with a SELECT (or DB row: PENDING-OWNER) | | |
| 16 | NOW.md updated with one DONE line and one NEXT line | | |
| 17 | Checklist point updated (status word, version, date, PR) | | |

Release result: RELEASED / HELD / ROLLED BACK. Reason in one line.
