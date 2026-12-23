AUDIT: PASS (head 5a82e43669f075f85fb668fa2b3c348613e44df6)
Head audited: 5a82e43669f075f85fb668fa2b3c348613e44df6 (independent session)

Repository FChecklist/ops-register, pull request 378, branch audit/wave3c-2026-12-24, one commit on top of master b853acfa319ab9ecf75438759aabf717a422450e (merge base equals master tip). GitHub: OPEN, MERGEABLE, CLEAN. Audited 24 Dec 2026, read-only. Done under a time limit: the checks that decide the verdict were done first; what was skipped is listed at the end.

Counts: 0 Critical, 0 Major, 2 Medium, 3 Minor.

The PASS is for the records being true and safe to merge. Under the strict test asked for, 4 of the 12 tracker rows carry a caveat and should be held back or reworded first (M1). Nothing false about merges, deploys or privacy was found.

## Critical

None.

## Major

None.

## Medium

M1. Four of the 12 rows moved to AUDITED carry a caveat in the cited audit table, so STATUS.md:282 ("its audit confirms the fix with no partial, weak-test or needs-owner caveat") is not true for them. All four are CONFIRMED in the audit files; the point is the caveat beside the word.
- REG-S1339 (tracker line 1021), firm. audit-home-33.md:97 and :249: "FIX (document) | CONFIRMED | heading exact; nav label is owner question Q2". The fix is for the document only and the menu and footer label wait for an owner answer: a partial fix with a needs-owner caveat.
- AUD-BNG-03 (line 1415), firm. audit-bingo-43.md:70: "CONFIRMED ... Test fails on base, passes on head; mutations M1 and M4 caught. Scope and boundary not pinned (m1)". Minor m1 (:50) says the key scoping of the new sweep is right in the code but not pinned by the test: a weak-test caveat. AUD-CON-03 and AUD-CON-07 were held back for the same kind of reason.
- REG-S1323 (line 1005), judgement. The row is "ONE single legal document for everything". audit-home-33.md:95 and :247 say CONFIRMED (nine parts, 33 smaller parts), but the same audit's "Before a deploy" list (:235-237) and the NOW.md deploy conditions say /terms and /privacy disagree (complaint times, full-notice wording, who-played row) and /privacy stays a page. That is a deploy caveat on exactly what the row claims.
- REG-S0502 (line 356), judgement. audit-home-33.md:99 and :251: "CONFIRMED | four companies named; region claim not verified". The row also lists five sites with Bingo marked N; the audit covers the home document only, and the game sites' legal links go live only after /terms is live (:241).

M2. The new evidence text says "the independent audit PASS on the exact head confirmed the fix" on all 12 rows, but three rows are ALREADY-OK in both cited tables, not a fix: REG-S0467, REG-S0538, REG-S1368 (audit-console-42.md:79, :83, :85 "ALREADY-OK | CONFIRMED"; audit-ops-register-371.md:153 "ALREADY-OK | CONFIRMED | D-10 A keeps them as written"). Same point as M2 of the PR 377 audit; the corrected wording used there ("the code already met the row ... no fix was needed") was not used here.

## Minor

m1. tests.csv row 217 gives "CI pass; partner laptop 1814 pass, 0 fail" and row 218 gives "pass" with no CI run number for corporate-home 33; releases.csv row 272 also names no run. The checks are real (GitHub shows the main job, six break-it parts, the language job and break-it-and-see-red all pass on the pull request, the outside-links information job fail), but the row cannot be traced to a run id as the other rows can.

m2. audits.csv rows 563 and 565: the console 42 round 1 FAIL is on file from PR 377 as audit-console-42-round1-FAIL.md and is now also the first part of audit-console-42.md (the same text, first line "AUDIT: FAIL 7c779791..."). The first line of audit-console-42.md and of audit-home-33.md is therefore a FAIL line although the last round in each file is PASS. Row verdicts are right; a reader who opens only the first line is misled. README rows 277 and 278 do say "all rounds in one file".

m3. NOW.md line 1 is again replaced, not added (1 line removed), as in PRs 376 and 377.

## Check table

| Check | Verdict | Evidence |
|---|---|---|
| Tracker: exactly 12 rows, status and evidence only | CONFIRMED | lines 327, 356, 388, 1005, 1012, 1021, 1050, 1390, 1391, 1393, 1397, 1415; the 12 ids named in the task; every other cell identical; 1,528 rows; header unchanged; 1,529 CRLF line ends both sides |
| Work orders carrying each row are merged | CONFIRMED | WO-07 (console 42 MERGED) for AUD-CON-01, 02, 04, 08; WO-07 and WO-01 (ops-register 371 MERGED) for REG-S0467, REG-S0538, REG-S1368; WO-06 (home 33 MERGED) for REG-S0502, REG-S1323, REG-S1330, REG-S1339; WO-14 (bingo 43 MERGED) for AUD-BNG-03 |
| Per-row verdicts, clean | 8 of 12 | AUD-CON-01 (round 1 "Side effect MED-1", cleared in round 3: audit-console-42.md:258 "now CONFIRMED without the Medium caveats"), AUD-CON-02, AUD-CON-04, AUD-CON-08: FIX, CONFIRMED, mutations caught. REG-S0467, REG-S0538, REG-S1368: ALREADY-OK, CONFIRMED in both files (wording, M2). REG-S1330: FIX, CONFIRMED, "citations as Housie 1.17.0; none added" |
| Per-row verdicts, with a caveat | 4 of 12 | REG-S1339, AUD-BNG-03 (firm); REG-S1323, REG-S0502 (judgement). See M1 |
| Merge SHAs in the evidence and the registers | CONFIRMED | console 42: MERGED 2026-12-23T20:16:28Z, merge 92132bd1f8964d59..., head a223cbd468af.... home 33: MERGED 20:25:31Z, merge e7465dd0c5874de3..., head 5c69f5360cff.... bingo 43: MERGED 20:35:00Z, merge e5583f23ca9f36eb..., head eeadda051e39.... ops-register 371 merge 8be71aef23; ops-register 377 MERGED 19:44:50Z, merge b853acfa31. Bases as written. All three merged heads are the heads of the last PASS round |
| CI runs | CONFIRMED | 51424027285 (console): success, pull_request, attempt 1, head a223cbd4. 51423591827 (bingo): success, pull_request, attempt 1, head eeadda05. home 33 checks read from `gh pr checks` (m1) |
| Not merged, and not said to be | CONFIRMED | luckydraw 37 OPEN (head has moved to 351d3697; the audit row is for 11330b71), console 41 OPEN (head moved to d356a52c; audit row for 3e53be6f), tambola 88 OPEN (head moved to e9f887b0; audit row for 0f410d8e), tambola 89 OPEN. NOW.md:1 lists all four under "Open"; STATUS.md:283 and the progress row say PASS and being finished, FAIL round 1, under audit. No releases, version-history or tests row for any of them |
| audits.csv verdicts, first lines and counts | CONFIRMED where read | home 33 round 1 FAIL on 3e11a2ff (2 Major M1, M2; 5 Medium Md1 to Md5); round 2 section on 5c69f536, Major none. console 42 round 2 on 0346496f "Major 1 (new)", "Medium 0 open"; round 3 on a223cbd4 "Major 0, Medium 0 open", MED-3 an owner-accepted gap. bingo 43 AUDIT: PASS, 5 Medium (M1 to M5), 8 Minor (m1 to m8). luckydraw 37 AUDIT: PASS, "Medium 2, Minor 5". tambola 88 AUDIT: FAIL, "Major 1, Medium 5, Minor 8", MAJ-1 as written. console 41 AUDIT: PASS, "Medium 2, Minor 11" |
| Numbers | CONFIRMED | tracker at head: OPEN 671, AUDITED 679, PARKED 73, EXCLUDED 103, DONE 2; in scope 1,352; 681 of 1,352 = 50.4 percent; the same in NOW.md:1, STATUS.md:282 and progress-log row 212 |
| Deploy conditions in NOW.md | CONFIRMED | home: audit-home-33.md "Before a deploy" items 1 to 5 (complaint times, full-notice wording, who-played row, ID-only only after D-25 is live, owner sentence for 5.2). Bingo: audit-bingo-43.md M1 (Terms 4.1 promises a record Bingo does not keep). Moneypenny: the Medium of audit-moneypenny-23.md (live tenant names). IT Services pages together: recorded on 23 Dec. Nothing is said to be deployed, live or Proven; every new releases row NOT DEPLOYED |
| Registers | CONFIRMED | releases.csv 270 to 273, version-history.csv 476 to 479, tests.csv 216 to 219, audits.csv 562 to 570, progress log 211 to 212; each begins with the exact master bytes; no old row changed or removed; headers and field counts right; new rows LF; final newline kept |
| README | CONFIRMED | 6 new rows for the 6 new files |
| Privacy | CONFIRMED clean | added lines: e-mail addresses 0 (fixtures 0), 10-digit numbers 0, keys or tokens 0, password or token assignments 0; 1 loopback address; the only long digit runs are 11-digit CI run ids; 4 local paths with the machine account name; name-like pairs are product, model, law and place names only |

## Corrections needed

1. Tracker (M1), strict test: set back to OPEN with the master evidence text
   - line 1021 REG-S1339 and line 1415 AUD-BNG-03 (firm);
   - line 1005 REG-S1323 and line 356 REG-S0502 (judgement; hold until /privacy agrees with /terms or answers 301, and until the region claim is checked).
   With all four held: OPEN 675, AUDITED 675, audited or done 677 of 1,352 (50.1 percent), "8 rows". With only the two firm ones held: OPEN 673, AUDITED 677, 679 of 1,352 (50.2 percent), "10 rows". Change NOW.md:1, STATUS.md:282 (move the held ids to the "Held back on purpose" list with the reason), progress-log row 212 and the pull request title and body to match.
2. Tracker evidence wording (M2), lines 327 (REG-S0467), 388 (REG-S0538), 1050 (REG-S1368): "Owner answer A on the decision pack (23 Dec 2026): the code already met the row and the independent audits PASS on the exact heads confirmed it (no fix was needed); the work orders are merged: corporate-console PR 42 merge 92132bd1f8, audit .../audit-console-42.md; ops-register PR 371 merge 8be71aef23, audit .../audit-ops-register-371.md; not deployed".
3. tests.csv row 218 `kind` and releases.csv row 272 `tests` (m1): add the CI run number for head 5c69f536, or write "run id unverified".
4. Optional (m2): add one line at the top of audit-console-42.md and audit-home-33.md: "Final verdict: PASS on <head> (round 3 / round 2 below); the first section is round 1."

## Not verified (time limit)

- Minor counts of console 42 rounds 2 and 3 (6 and 7) and of home 33 rounds 1 and 2 (9 and 8); the Medium list of home 33 round 2 (3) was matched through the deploy list, not counted.
- Counts in CI logs: Bingo 43 "199 files, 2696 pass" and the partner-laptop "1814 pass" were not read from a log.
- Versions 0.5.3, 2.6.9 and 1.9.4 at the merge commits (taken from the pull request titles and the audit files only).
- The body of the six new audit reports beyond first lines, counts, finding headings, the per-row tables and the privacy scan.
- Whether a work order outside the csv file carries one of the 12 rows.
- The environment note in STATUS.md:285 and the builder states.
- rajatsir-site 24, 26, 28 and rulecheck-harness 20, 21, 22 as open (not re-read).
- Nothing live; no database; no CI exists on this branch.

## DELTA AUDIT on c524d24d

DELTA AUDIT: PASS (head c524d24da79003d0ab04350ca8d68fb0d883b4d3)
Head audited: c524d24da79003d0ab04350ca8d68fb0d883b4d3 (independent session, same auditor as above, read-only)

Scope: only the change from 5a82e436 to c524d24d. GitHub confirms the head; OPEN, CLEAN. One new commit whose only parent is 5a82e436; master is still b853acfa and is the merge base.

Findings: 0 Critical, 0 Major, 0 Medium, 0 Minor in the delta.

Checks
1. The delta touches 4 files only: NOW.md (1 line), builds/STATUS.md (1 line), the tracker (7 lines) and the progress log (1 line, the row this pull request added). Nothing else changed since 5a82e436: the six audit reports, README.md and the four registers are untouched.
2. Tracker against master: exactly 8 rows differ, in `status` and `evidence` only: lines 327 (REG-S0467), 388 (REG-S0538), 1012 (REG-S1330), 1050 (REG-S1368), 1390 (AUD-CON-01), 1391 (AUD-CON-02), 1393 (AUD-CON-04), 1397 (AUD-CON-08). REG-S0502, REG-S1323, REG-S1339 and AUD-BNG-03 are identical to master again (M1 closed for all four). 1,528 rows; 1,529 CRLF line ends.
3. M2 closed: REG-S0467, REG-S0538 and REG-S1368 now begin "the code already met the row and the independent audits PASS on the exact heads confirmed it". The five FIX rows keep "confirmed the fix".
4. Numbers: tracker at head OPEN 675, AUDITED 675, PARKED 73, EXCLUDED 103, DONE 2; 677 of 1,352 = 50.1 percent. The same in NOW.md:1, STATUS.md:282 ("8 rows", with "deploy" added to the caveat list), progress-log row 212 ("tracker 8 rows AUDITED") and the pull request title ("tracker 8 rows"). No "671", "679", "681 of 1,352" or "50.4" is left in NOW.md, STATUS.md or the progress log.
5. Registers against master: no old row changed or removed; field counts right (releases 270 to 273, version-history 476 to 479, tests 216 to 219, audits 562 to 570, progress log 211 to 212).
6. Privacy in the added lines of the delta: e-mail addresses 0, 10-digit numbers 0, keys 0.
7. The earlier PASS stands. Minors m1 to m3 stay as recorded (not claimed as fixed).

Not verified in the delta
- The pull request body was not re-read (title only). The list of held-back ids in STATUS.md:282 was read only as far as the row count and the first ids. Nothing live.
