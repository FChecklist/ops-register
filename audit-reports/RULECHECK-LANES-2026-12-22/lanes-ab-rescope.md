# Lanes A and B: re-scope against corporate-tambola master (read-only, 23 Dec 2026)

## Why
Lanes A and B audited corporate-tambola at commit 1270c5f. Master is now 1c2d10e0: 15 commits ahead, 25 files changed. The tracker rule is one PASS on the exact head, so a verdict on 1270c5f does not carry to master without checking. This file sizes that check. It does not change any tracker status.

## Method
- Changed files come from the GitHub compare of 1270c5f to 1c2d10e0 (list in section "Changed files").
- Each audited row (199 in lane A, 91 in lane B, from audit-reports/RULECHECK-LANES-2026-12-22/audited-lane-A.csv and -B.csv) was matched by the file names in its evidence and notes.
- Classes:
  - RE-AUDIT: the row cites at least one changed file. Must be re-audited on master.
  - CARRY CANDIDATE: the row cites files, all unchanged. Probably still valid, but it is a candidate only. Dependencies not cited in the evidence could have changed.
  - NO FILE CITED: the evidence names no file. Needs a manual check.
- Row-level detail: lanes-ab-rescope.csv (290 rows, point_id and class only).

## Counts
| Lane | Rows | RE-AUDIT | CARRY CANDIDATE | NO FILE CITED |
|---|---|---|---|---|
| A (corporate-tambola) | 199 | 69 | 97 | 33 |
| B (corporate-tambola) | 91 | 11 | 17 | 63 |
| Total | 290 | 80 | 114 | 96 |

Audit verdicts before the re-scope: lane A 197 CONFIRMED and 2 UNSURE; lane B 77 CONFIRMED, 6 REJECTED, 8 UNSURE.

## What this means for the tracker
- No row changes status from this file. A row becomes AUDITED only after a PASS on the master head.
- The 80 RE-AUDIT rows must be audited on master head 1c2d10e0 (or its later head).
- The 114 carry candidates need a quick check that their cited code and their dependencies did not change.
- The 96 rows with no cited file need a manual look before any decision.

## Changed files (1270c5f to 1c2d10e0)
modified CHANGELOG.md; added apps/edge/src/ampm.ts; modified apps/edge/src/cancel.ts, credit.ts, mails.ts, modes.ts, prospect-links.ts, releases.json, rights.ts, worker.ts; added apps/edge/test/ampm-lowercase.test.ts, pay-time-format.test.ts; modified apps/edge/test/release-1-11-2.test.ts, release-text-1-17-16.test.ts; modified apps/web/public/big.js, board.js, common.js, console.js, pack/gamelog.js, pay.js, report.js, z.js, zc-flow-tambola.js, zc.js; modified package.json.

## Not verified
- Whether each carry candidate depends on an uncited file. Only cited files were compared.
- The CI state of master 1c2d10e0. The check-run call timed out again today.
- Whether the 15 new commits are the fix for the red CI on 1270c5f.

## Owner question
Re-audit scope on master 1c2d10e0:
- A (recommended): audit the 80 RE-AUDIT rows now, then check the 114 carry candidates and the 96 no-file rows in a second pass.
- B: audit all 290 rows on master now.
