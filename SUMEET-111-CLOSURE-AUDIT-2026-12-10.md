# Sumeet requirements closure audit, 10 Dec 2026 (PROJEXA and compliance-tracker)

Source: `platform.sumeet_requirements` in Supabase project `pcrjmlpuqsbocqfwoxod` (read-only SELECT, 10 Dec 2026). 111 rows.
Rule applied: a row counts as CLOSED only when the record itself proves it. Checks run on the row fields, not on prose. Full six-condition re-verification (R74-RULING-03) of each test file and commit was NOT run here; that is the next step.

## 1. Result
| Verdict | Count | Meaning |
|---|---|---|
| PASS_RECORD | 69 | closure_state CLOSED, test path + commit SHA + CI run id recorded, built and verified_in_db = YES, status text has no open marker |
| FAIL_NO_PROOF | 15 | marked CLOSED, but test path, commit SHA or CI run id is missing |
| FAIL_NOT_BUILT_OR_DB | 7 | marked CLOSED, but built or verified_in_db is not YES |
| FAIL_STATUS_CONFLICT | 18 | marked CLOSED, but the status text still says BLOCKED, OPEN, PARTIAL or NOT DONE |
| NOT_CLOSED | 2 | DROPPED BY OWNER 7 Dec 2026 (R-C12 Design Studio timesheets, R-C17 Email Engine). Out of commercial scope |
| Total | 111 | |

So the "109 closed" number is not a valid completion count. Only **69** pass the record check. **40** CLOSED rows must be re-opened and proven, or demoted to OPEN.

## 2. The 40 failing rows
FAIL_NO_PROOF (15): R-A1, R-A2, R-A3, R-A5, R-A7, R-93, R-94, R-96, R-97, R-98, R-99, R-100, EXC-ITEM-29, EXC-ITEM-30, EXC-ITEM-31.
FAIL_NOT_BUILT_OR_DB (7): R-50, R-91, R-B2, R-A6, R-C16, R-92, R-95.
FAIL_STATUS_CONFLICT (18): R-40, R-80, R-81, R-82, R-90, EXC-ITEM-03, 04, 06, 10, 11, 12, 17, 18, 19, 22, 23, 27, 28.

Notes from the row text:
- R-A1 and R-A2 and R-A3 and R-A5 are security or legal housekeeping (rotate a demo password, rotate a leaked PAT, repo visibility decision, GPL review). These need owner action or proof of the action, not code. Owner must confirm each one happened.
- R-93, R-94, R-96 to R-100 are the PROJEXA BOQ / scope / billing / P&L features. Their own status text says the feature is not built. They are CLOSED in name only.
- EXC-ITEM-29, 30, 31 are the META rows ("the software should do all above"). They can only close when the 28 exception checks close.
- R-B2 is the DEMO GATE (TC-01 to TC-90 each twice). Not run.
- R-C16 is the CRR institutional memory capability. Built flag is not YES.

## 3. Rows that pass the record check but still need a re-run
The 69 PASS_RECORD rows have proof fields filled in. Before they keep the CLOSED label, each one needs its named test re-run on its recorded SHA, once, in CI (not on this laptop, per the RAM protocol). That check is not done in this audit.

## 4. Proposed next actions (in order, nothing changed yet)
1. Owner decision: demote the 40 failing rows from CLOSED to OPEN in `platform.sumeet_requirements` (closure_state = 'OPEN', closure fields cleared). This is a production table write; not done without OK.
2. For each of the 18 FAIL_STATUS_CONFLICT rows: read the status text, decide whether the feature is really built. If yes, fix the status text and re-prove. If no, OPEN.
3. For each of the 7 FAIL_NOT_BUILT_OR_DB rows: build or verify in DB, then re-prove.
4. For each of the 15 FAIL_NO_PROOF rows: add the real test path, commit SHA and CI run id. Security and legal rows (R-A1, R-A2, R-A3, R-A5, R-A7) need owner confirmation of the real-world action.
5. PROJEXA BOQ / scope / billing / P&L block (R-93, R-94, R-95, R-96 to R-100, R-92): a dedicated build plan. This is the largest gap and should be its own branch series in `FChecklist/projexa`.
6. Re-run the 69 PASS_RECORD tests in CI on their recorded SHAs (one batch, not local).
7. Re-check every closed row against R74-RULING-03 (six conditions), recorded per row.

## 5. Limits of this audit
- Read-only. No DB write, no status change, no test run, no deploy.
- Based on the register row fields. Did not open each test file or re-run each CI job.
- The two dropped rows (R-C12, R-C17) are excluded from the 111 closure target; the owner dropped them on 7 Dec 2026.

## 6. Action taken 10 Dec 2026 (owner: "zero real customers, you can make any change")
- Backup created: `platform.sumeet_requirements_backup_20261210` (40 rows, copied before the change).
- The 40 failing rows set to `closure_state = 'OPEN'`, status text prefixed with the demotion reason and the prior status kept after it. Nothing deleted.
- Resulting state in `platform.sumeet_requirements`: CLOSED 69, OPEN 40, NOT_TESTABLE 2 (total 111).
- The 69 CLOSED rows are still unverified against R74-RULING-03 (no test re-run in this pass). Next step: re-run each one's named test on its recorded SHA in CI.
- Rollback: `update platform.sumeet_requirements s set closure_state=b.closure_state, status=b.status from platform.sumeet_requirements_backup_20261210 b where s.id=b.id;`
