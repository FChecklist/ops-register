# Reconciliation: FChecklist/ops-register counts (read-only)

Checked 2026-12-23. master = commit 1685fee20a902ab0ceaffa3af580b23f67c324e0.
Method: files fetched with `gh api repos/FChecklist/ops-register/contents/PATH?ref=...` and base64-decoded. CSVs parsed with Python `csv` module (quoted commas handled). Nothing was changed in the repo.

Note: `git show origin/master:...` in the local clone C:\ct\ops-register-1526 returned a truncated file (30 rows plus a line reading "... more files changed"). Its output was not used for any count.

## 1. project-1526/PHASE1-1526-TRACKER.csv (master)
- Source: `project-1526/PHASE1-1526-TRACKER.csv`, branch master.
- Header: point_id, source, product, step, status, executor, wave, park_reason, done_when, evidence (10 columns; every row has 10).
- Data rows: **1528**.
- Status counts: **OPEN 1368, PARKED 71, AUDITED 86, DONE 2, EXCLUDED 1** (total 1528).
- Mismatch: `project-1526/README.md` (21 Dec) says 1,528 points, OPEN 1,455, PARKED 71, DONE 1, EXCLUDED 1. Status values now include AUDITED, which the README does not list.

## 2. project-1526/QUEUE-683-2026-12-23.csv (master)
- Source: `project-1526/QUEUE-683-2026-12-23.csv`, branch master.
- Data rows: **668** (no blank records; all rows have 10 columns; point_id values unique).
- queue_no runs 1 to 683 but 15 numbers are missing (31 to 45 are absent). The file name says 683 and the last row is 683, so 668 is not the full queue.
- queue_status: **queued 668**.
- Rows with queue_status starting `invalid-placeholder`: **0**.

## 3. Where the 100 DPDP steps are defined
- Branch `plan/dpdp-100-steps-2026-12-22`: `project-1526/DPDP-100/DPDP-100-STEPS.csv` (plus `DPDP-100-SUMMARY.txt`). Found via `git/trees/...?recursive=1`.
- Step count: **100** (DPDP-001 to DPDP-100, all unique, all status OPEN).
- Lanes: **CODE 44, TEST 32, OWNER 24** (matches the summary file).
- Not on master: master has no `project-1526/DPDP-100/` path.
- Also on master, for context: `checklists/CL-DPDP.csv` has **15** data rows (different structure: point_no, point, done_means_YES_when...). It is not the 100-step plan.

## 4. Tracker rows whose text cites DPDP (case-insensitive, any column)
Count: **16**.
- Mentioned in passing (other products): REG-S0417, REG-S0632, REG-S0869, REG-S1011, REG-S1216, REG-S1397.
- Audit fixes for veridian-dpdp: AUD-DPD-01, AUD-DPD-02, AUD-DPD-03, AUD-DPD-04, AUD-DPD-05, AUD-DPD-06 (all OPEN).
- Other: P1-UNPUSHED (OPEN; mentions dpdp-pay commits), P1-SUPA-CONFIRM (EXCLUDED), P1-OPS-STALE (OPEN), P1-DPDP-P7 (OPEN).
- None of the 16 rows points to the DPDP-100 plan IDs.
