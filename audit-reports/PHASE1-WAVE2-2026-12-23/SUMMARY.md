# Phase 1 wave 2: verification of the 416 automatable open rows (23 Dec 2026)

Status words: this wave moves rows to AUDITED only (an independent read of code or registry records). Nothing is Proven or DONE.

## What was checked
- 416 rows classed "pending-automatable" on 22 Dec and still OPEN on 23 Dec, split into seven code batches and one registry batch.
- Code batches (read-only, claim text only, no earlier verdicts shown) were audited by fresh Opus sessions against exact-commit snapshots: corporate-tambola 1c2d10e0, corporate-bingo 31e2fbbd, corporate-luckydraw 449cebfe, corporate-home a3427830, corporate-console 2f3ddcf9, itservices-site a11a5ec. The moneypenny snapshot was not available.
- A separate Opus session checked 92 history rows ("audit PR13 head X round 1", "audit report ...md", records) against the registry files.
- Nine cross-repo rows (records, hosts, live state) were not audited.

## Results
| Batch | Rows | PASS | FAIL | NOT_VERIFIABLE |
|---|---|---|---|---|
| T1 tambola | 64 | 25 | 9 | 30 |
| T2 tambola | 64 | 35 | 11 | 18 |
| T3 tambola | 64 | 29 | 17 | 18 |
| T4 tambola | 64 | 12 | 27 | 25 |
| T5 tambola | 62 | 19 | 18 | 25 |
| H1 bingo, luckydraw, home | 74 | 16 | 31 | 27 |
| C1 console, itservices | 15 | 3 | 5 | 7 |
| Code audit total | 407 | 139 | 118 | 150 |
| Registry check (92 of the 150 NOT_VERIFIABLE) | 92 | 30 | 0 | 62 |

FAIL rows by repository (118): corporate-tambola 61, corporate-home 23, corporate-bingo 19, corporate-console 9, corporate-luckydraw 6.

## Tracker change in this PR (status only)
- 163 rows OPEN to AUDITED: 133 code-audit PASS rows with a real cited file and line, plus 30 registry-evidence PASS rows.
- Held OPEN: 6 code-audit PASS rows whose evidence names no file (negative searches): listed in held-pass-no-file-cited.txt. A second reader must check them.
- FAIL rows stay OPEN. NOT_VERIFIABLE rows stay OPEN.
- Master counts after this PR: OPEN 1,034, AUDITED 420, PARKED 71, DONE 2, EXCLUDED 1 (total 1,528).

## Checks run by the registry session
- Every batch returns exactly the point IDs of its packet: no duplicates, none missing, no invalid verdicts.
- Every PASS and FAIL row with a cited file points to a file and line that exist in the snapshots (244 of 257; 13 name no file, of which 6 are PASS and held).
- 28 of 30 registry PASS rows cite a real file and line; the other two cite STEPS-1000 register lines. Four registry rows were opened by hand and match.
- No e-mail, ten-digit number or key pattern in the results.

## Not verified
- The logic of each verdict was not re-judged by a second reader, only that the citations exist.
- Live behaviour, devices and payments. 105 NOT_VERIFIABLE rows need a live page, a phone, a payment, an owner decision, or code outside the snapshots (TTT, Snakes, Luck, moneypenny).
- 15 NOT_VERIFIABLE rows are empty placeholders (REG-S0186 to S0200, "spare check slot"). They have no claim; the queue already dropped them but the tracker still counts them. Owner decision pending: exclude them.
- Master has no CI checks on the audited tambola head.
- The builders' fixes for the 118 FAIL rows are on branches and are not part of this PR.
