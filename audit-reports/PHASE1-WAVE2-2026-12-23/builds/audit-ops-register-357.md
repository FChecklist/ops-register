AUDIT: PASS (head 57f79272767a41c66df6bae696012ff40f141ff8)
Head audited: 57f79272767a41c66df6bae696012ff40f141ff8 (independent session)

Repository FChecklist/ops-register, pull request 357, branch audit/wave2-builds-2026-12-23, base master 8be71aef234f152521a01627d01599b7d19eb217 (merge base equals master tip; PR 371 is inside the branch). Records-only pull request. Audited 23 Dec 2026 from a fresh clone (read-only; nothing pushed, merged, commented or edited). GitHub says: OPEN, MERGEABLE, CLEAN, 59 commits, no CI checks configured on the branch.

Counts: 0 Critical, 0 Major, 3 Medium, 8 Minor.

## How it was checked

- Diff `origin/master...HEAD`: 71 files, +6,282, -0. 64 files added, 7 modified (NOW.md, README.md, audits.csv, releases.csv, tests.csv, version-history.csv, project-1526/PROGRESS-LOG-2026-12-22.csv). Zero removed lines in the whole diff.
- All four registers and the progress log parsed with Python `csv`; the old bytes of each file are an exact prefix of the new file.
- Every pull request named in the new rows and in the state note was read from GitHub (`gh pr view`, `gh search prs`), 37 CI run ids were read from the GitHub Actions API, 7 CI logs were read for counts, 25 version files were read at the merge commits, and 5 live `version.json` files were read with a plain GET.
- Every audit file named in the 55 new audits.csv rows was opened; first line and the count of findings per severity were compared with the row.

## Critical

None.

## Major

None.

## Medium

M1. NOW.md:1 (the new "CURRENT STATE POINTER (23 Dec 2026, 21:05 IST)") is out of date at this head and gives a wrong total.
- It says "Open: the Housie tick-box pull request, the five stale tambola test fixes, home PRs 30 and 31". On GitHub: corporate-tambola 85 MERGED 15:58Z, corporate-tambola 86 MERGED 16:19Z, corporate-home 30 MERGED 16:48Z, corporate-home 31 CLOSED 16:48Z (its commits are inside PR 32, MERGED 16:48Z).
- It says "audited or done 619 of 1,427 (43.4 percent)". The tracker at this head has 1,528 rows, PARKED 73, EXCLUDED 103, so in scope is 1,352 and the figure is 619 of 1,352 (45.8 percent), as the state note itself says (portfolio/STATUS-2026-12-23-LAST-12H.md:7 and :89-90). 1,427 was true only before PR 370.
- Its merged list stops at game-core 3; it leaves out bingo 41, console 37/38/39, tambola 85/86, itservices 15/18/19, townhall 39, dpdp 60, home 30/32.
- It does not point to the new state note. NOW.md is the file every session reads first.

M2. Five audit reports are said to be "not yet saved in the registry" although this same pull request adds them (audit-bingo-41.md, audit-console-39.md, audit-itservices-19.md, audit-home-32.md, audit-ops-register-371.md, all present at head and all listed in README.md and audits.csv rows 502, 505, 512, 551, 552).
- tests.csv rows 165, 168, 196, 207: `report_file` reads "not yet saved in the registry (local report pr-audits/... in the PM scratchpad)".
- portfolio/STATUS-2026-12-23-LAST-12H.md:7 "31 saved in the registry and 5 still only in the PM's local folder"; :19, :22, :24, :36 "(report not yet in the registry)"; :145 first sentence "exist only in the PM's local folder" (the second sentence of :145 then says they are saved, so the note contradicts itself).

M3. audits.csv row 550 does not match the file it cites (audit-reports/WAVE1-2026-12-24/copies-secret-scan.md).
- Item says "the eight local copies". The file's scope line (:3) and its owner option (:23) say "the three copies in the Downloads folder"; README.md:246 also says three.
- Verdict says "NOT CLEAN (hits listed in the file; values not copied)". The file gives no verdict and does not use those words; it gives counts and classes and says some items "need review", and it says no value and no file name is written there. A verdict that is not in the source must not be written as if it were.

## Minor

m1. portfolio/STATUS-2026-12-23-LAST-12H.md:47 says PRs 342 and 343 merged at "03:12Z and 03:33Z". GitHub: ops-register 342 merged 2026-12-23T03:31:08Z, 343 merged 03:33:38Z.

m2. tests.csv row 187 (tambola PR 86, partner laptop Windows: 13 pass, 2 pass, 1 pass) is written as plain "PASS" with `report_file` "unverified". The numbers come from the builder's own run and were not reproduced: audit-tambola-86.md:79 says so. The source exists, so it should be cited, and the result should say whose run it is.

m3. tests.csv rows 185, 186, 188, 189, 190: `commit_sha` is the corporate-tambola commit under test, while the cited run is a rulecheck-harness run whose own head is a different commit (run 51366157087 head d63fe9a9, 51370727700 head ff8bbd6d, 51305895369 head f8410ab1, 51329128801 head d543f500, 51358534633 head f873e3b0). Not wrong, but a reader checking the run on GitHub will see another SHA. Rows 185 and 186 do not name the harness head.

m4. portfolio/STATUS-2026-12-23-LAST-12H.md:59 gives the head of PR 357 as b5648b9a. The head is now 57f79272. A note inside the pull request cannot hold its own final head; the wording should say so.

m5. portfolio/STATUS-2026-12-23-LAST-12H.md:49 cites `registry-12h-merged-list.txt`, a file that is not in the registry.

m6. Known gaps that this pull request states but does not close (all older than the 12-hour window): version-history.csv has no row for Housie 1.17.17, Bingo 1.8.12, Lucky Draw 1.6.10, Console 0.4.18, IT Services 0.3.1 and 0.3.2, Projexa 0.3.1, although the new rows build on them (1.8.13, 1.6.11, 0.4.19, 1.17.18, 0.3.3, 0.4.0). VERSIONS.csv (unchanged) still gives Bingo live as 1.8.11; the live site answered 1.8.12 today. The note says "mismatch to fix" (:126-127).

m7. Internal details added, not personal data: audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md:97 holds a private network address (192.168.x.x; the same address is already in NOW.md on master); audit-bingo-41.md:11, :13 and audit-console-39.md:104 hold local Windows paths with the machine account name (a brand word, not a person).

m8. Line endings: audits.csv (29 CRLF, 468 LF before) and the progress log (84 CRLF, 77 LF before) were already mixed. The new rows are LF and match the last rows of each file. releases.csv, version-history.csv and tests.csv are LF throughout. No change needed in this pull request.

## Check table

| Check | Verdict | Evidence |
|---|---|---|
| 1 PRIVACY: e-mail | CONFIRMED clean | 0 real addresses added. 3 fixture addresses (.invalid, .test): audit-luckydraw-34-round1-FAIL.md:42, audit-rajatsir-28-round1.md:33, audit-rajatsir-28-round2.md:47 |
| 1 PRIVACY: 10-digit phone | CONFIRMED clean | 1 hit, audit-tambola-86.md:20: a made-up test number quoted from a test's own pattern |
| 1 PRIVACY: key, token, password | CONFIRMED clean | 1 pattern hit, audit-itservices-15.md:51: a fake test key name quoted to show the values are fake. 0 hits for GitHub, AWS, Google, Slack, JWT, private-key, bearer, URL-with-secret, UPI, PAN, GSTIN, Aadhaar patterns |
| 1 PRIVACY: personal names | CONFIRMED clean (heuristic) | Only brand and site names (Rajat Sir, Sumeet Vastu, the IT Services pages.dev host name, all already on master in 48 to 127 files). No titled name, no surname pair, no handle other than a fixture (audit-tambola-82.md:30). See m7 |
| 2 FACTS: 29 product PRs (releases.csv rows 234-262, note table) | CONFIRMED 29 of 29 | number, repository, base branch, state MERGED, merge date 23 Dec, full merge commit, head prefix all equal GitHub. corporate-home 30 is a fast-forward (merge commit equals head), as written |
| 2 FACTS: version-history.csv rows 450-468 | CONFIRMED 19 of 19 | full merge commit and full head equal GitHub; row 467 (PR 31 head 426516e4, CLOSED, inside PR 32) correct. Version read at the merge commit in 25 of 25 files |
| 2 FACTS: 28 ops-register PRs in the note | CONFIRMED 28 of 28 | all MERGED between 05:43Z and 16:46Z; 361 merge ca21ad78, 371 merge 8be71aef, 370 merge fb487f03. 342 and 343 before the window (see m1) |
| 2 FACTS: open PRs table (13 rows) | CONFIRMED 12 of 13 | states, draft flags and heads equal GitHub; only PR 357's own head differs (m4). dpdp 61 title ends "DO NOT MERGE"; rajatsir 26 head commit dated 16:22:43Z |
| 2 FACTS: audit verdict lines (36 PR audits) | CONFIRMED 36 of 36 | first line is AUDIT: PASS or AUDIT: FAIL as written; head in the top lines; Critical/Major/Medium/Minor counts equal the file (20 by script, 16 by reading the findings sections) |
| 2 FACTS: 19 row-level and read-only audit rows (532-550) | CONFIRMED 18 of 19 | counts recomputed from the cited CSVs (lanes A to D, NV-A, NV-C, dp-audit 108/12/63, rule-audit 16/64/132, aud-recheck 30/2/3, code 139/118/150, registry 30/0/62) or found in the cited file. Row 550 WRONG (M3) |
| 3 NO INVENTION: tests.csv | CONFIRMED with m2 | 37 run ids read from GitHub: all exist, conclusion as written (success/failure, attempt 2 and attempt 3 as written), head_sha equals `commit_sha` in all 32 product-repo runs. 29 count cells found in the cited file or recomputed from the cited CSV (console Windows 112 files / 1,766 pass; tambola Windows 359 / 5,183 / 11 in 5 files; harness 134 = 22+8+104 and 30+0+104; tick-box 282 / 232). 7 counts read from the CI log itself: bingo 38 files=195 pass=2668 fail=0; bingo 41 197/2676/0; luckydraw 35 2445 pass; console 37 1758 across 111 files and pay proof 52 across 6; townhall 39 1458 across 63; game-core 3 14 pass; tambola 82 350/5133/0. Unknown counts read "unverified" (13 rows) |
| 4 FORMAT: headers and field counts | CONFIRMED | releases 15 fields, version-history 8, tests 7, audits 6, progress log 9; every new row has the right count; no empty cell; no duplicate of an old row; old rows byte-identical |
| 4 FORMAT: line endings, final newline, no BOM | CONFIRMED | see m8 |
| 4 FORMAT: README file table | CONFIRMED | 64 new rows for 64 new files, each with the full path, 3 columns as the table header at README.md:6; every path named exists |
| 5 State note counts | CONFIRMED | 57 merged in 04:18Z to 16:50Z (29 + 28) equals GitHub search; 51 stale PRs closed equals the CSV and GitHub (tambola 27, bingo 10, console 6, luckydraw 4, home 4), plus home 29, home 31, ai-os 23 closed unmerged; tracker at head OPEN 733, AUDITED 617, PARKED 73, EXCLUDED 103, DONE 2 (1,528 rows); before (c660c9a5) 1,368 / 86 / 71 / 1 / 2; 619 of 1,352 = 45.8%. Rows added 29 / 19 / 50 / 55 equal the diff |
| 5 Deploy words | CONFIRMED | every new releases row `deploy_id` = NOT DEPLOYED; every new version-history row "NOT DEPLOYED (merged only)". Live read today: Housie 1.17.16, Bingo 1.8.12, Lucky Draw 1.6.10, Home 2.6.6, Console 0.4.17, none of the merged versions. No added line says a point is DONE or Proven; "Proven 0" throughout. Two deleted repositories answer Not Found; cg-journey-tmp still exists, as written |
| 6 Tracker and product repositories untouched | CONFIRMED | project-1526/PHASE1-1526-TRACKER.csv identical to master; the diff holds registry files only |

## Corrections needed

1. NOW.md line 1 (M1): replace the pointer with a current one, for example: "CURRENT STATE POINTER (23 Dec 2026, 22:35 IST): read portfolio/STATUS-2026-12-23-LAST-12H.md first, then audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md and project-1526/PROGRESS-LOG-2026-12-22.csv (living audit PR 357). 57 pull requests merged today on the owner's answers (29 product, 28 registry); audited or done 619 of 1,352 (45.8 percent), Proven 0, nothing deployed. Open: tambola 87, rajatsir 24, 26, 28, harness drafts 20, 21, 22, itservices drafts 16, 17, dpdp draft 61, ops-register 357 and 360."
2. tests.csv row 165 `report_file`: write `audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-bingo-41.md`.
3. tests.csv row 168 `report_file`: write `audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-console-39.md`.
4. tests.csv row 196 `report_file`: write `audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-itservices-19.md`.
5. tests.csv row 207 `report_file`: write `audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-home-32.md`.
6. portfolio/STATUS-2026-12-23-LAST-12H.md:7: write "36 pull-request audits (all 36 saved in the registry)".
7. portfolio/STATUS-2026-12-23-LAST-12H.md:19, :22, :24, :36: remove "(report not yet in the registry)"; on :24 write "PR 32 PASS".
8. portfolio/STATUS-2026-12-23-LAST-12H.md:145: write "Five audit reports (bingo 41, console 39, itservices 19, home 32, ops-register 371) were first only in the PM's local folder. They are now saved in audit-reports/PHASE1-WAVE2-2026-12-23/builds/ (...)".
9. audits.csv row 550: item "Wave 1 secret-pattern scan of the three Downloads copies"; verdict "NO PASS/FAIL VERDICT (counts and classes only; some items need review; values not copied)".
10. portfolio/STATUS-2026-12-23-LAST-12H.md:47: write "PRs 342 and 343 merged before the window (03:31Z and 03:33Z)".
11. tests.csv row 187: `result` "PASS (builder's own run, not reproduced)"; `report_file` `audit-reports/PHASE1-WAVE2-2026-12-23/builds/audit-tambola-86.md`.
12. portfolio/STATUS-2026-12-23-LAST-12H.md:59: write "b5648b9a at the time of this note (the head moves with each update)".
13. portfolio/STATUS-2026-12-23-LAST-12H.md:49: write "the merged list the assistant was given (a local file, not in the registry)".
14. Optional, tests.csv rows 185 and 186 `item`: add the harness head (d63fe9a9 and ff8bbd6d) next to the run id, as rows 189 and 190 already do.
15. Optional, later pull request (m6): add the missing version-history rows and correct the VERSIONS.csv live rows for Bingo (1.8.12) after reading the deploy records; write "unverified" where no deploy id is found.
16. Optional (m7): replace the private network address in builds/STATUS.md:97 with "the partner laptop".

Items 2 to 9 are appended rows or new files of this same pull request, so correcting them does not touch any old row.

## Not verified

- Counts in the CI logs for the runs not sampled (7 logs read; the other counts were matched to the cited audit file or CSV only).
- That each rulecheck-harness run really checked out the corporate-tambola commit written in `commit_sha` (rows 185, 186, 188, 189, 190); taken from the audit files and STATUS.md.
- The partner-laptop Windows runs and the builder and auditor local runs (rows 169, 170, 184, 187, 191 to 196, 198, 199); only the saved CSV sums and the audit files were compared.
- vastu-draw round 2 CI counts (row 202 names no run id) and the e2e run ids of rows 202 and 203.
- The full text of builds/STATUS.md (264 lines), the 47 new progress-log rows, the decision pack and the work orders: scanned for privacy, deploy words and format; facts sampled, not checked line by line.
- audits.csv row 545 ("KEEP 55, MERGE 4, DELETE 1", "files dated 23 Dec 09:40 IST"): the words KEEP, MERGE, DELETE and 55 are in the cited README, the exact triple and the time were not traced.
- The claim that each of the 51 stale pull requests had no activity since before 1 Dec 2026, and that every branch was kept.
- Live versions of IT Services, Projexa, Townhall, Vastu Draw, DPDP and Rajat Sir (the note itself writes these as unverified).
- That no database was written (stated in the note; no database was read).
- Personal names: checked by pattern and by reading the frequent capitalised word pairs, not by reading all 6,282 lines.
- Pull requests merged on 23 Dec before 09:48 IST (rulecheck-harness 11 to 18, ops-register 342 and 343) are outside the stated window and were not checked against the registers.
- No CI check exists on this branch, so there is no machine check of the head.

## Delta audit on 7fd6f93

DELTA AUDIT: PASS (head 7fd6f93eff8a82d0e14208c1ed42a9545bee68c4)
Head audited: 7fd6f93eff8a82d0e14208c1ed42a9545bee68c4 (independent session, same auditor as above, read-only)

Scope: only the change from 57f79272 to 7fd6f93e. GitHub confirms the head, state OPEN, MERGEABLE, CLEAN. Two commits on the first-parent line: d9c6711b (merge of origin/master 8e5896ca, which brings PR 372 and PR 373) and 7fd6f93e (corrections). master 8e5896ca is the merge base, so nothing from master is pending. The pull request against master is still 71 files, +6,282, -0.

Findings: 0 Critical, 0 Major, 0 Medium, 1 Minor.

Minor
- d1. NOW.md:1 says "Merged on the owner's answer A since 21:30 IST on 23 Dec" and then lists corporate-game-core 3 (merged 15:21Z = 20:51 IST), corporate-bingo 40 and corporate-luckydraw 35 (15:34Z = 21:04 IST) and corporate-tambola 85 (15:58Z = 21:28 IST). All four are merged, but before 21:30 IST. Correction: write "since 20:50 IST on 23 Dec", or drop those four from that list.

Checks
1. Corrections applied as written: 1 (NOW.md:1 replaced; wording differs from my example but covers every point of M1), 2 to 5 (tests.csv rows 165, 168, 196, 207 now cite audit-bingo-41.md, audit-console-39.md, audit-itservices-19.md, audit-home-32.md), 6, 7, 8 (state note :7, :19, :22, :24, :36, :145), 9 (audits.csv row 550: "three Downloads copies", "NO PASS/FAIL VERDICT (counts and classes only; some items need review; values not copied)"), 10 (:47 "03:31Z and 03:33Z"), 11 (tests.csv row 187: "PASS (builder's own run; not reproduced)", report audit-tambola-86.md), 12 (:59), 13 (:49), 16 (builds/STATUS.md:97, address removed). Items 14 and 15 left as optional later work, as stated. The files changed by the corrections commit and not equal to master are exactly NOW.md, README.md (still differs from master only by this pull request's own 64 rows), builds/STATUS.md, audits.csv, the state note and tests.csv; no other line of this pull request changed.
2. NOW.md:1 against GitHub and the tracker. Tracker at head (identical to master): 1,528 rows, OPEN 713, AUDITED 637, PARKED 73, EXCLUDED 103, DONE 2; in scope 1,352; 639 of 1,352 = 47.3 percent: CONFIRMED. Named as merged and MERGED on GitHub: corporate-tambola 85, 86, 87 (87 at 17:12Z); corporate-bingo 40, 41; corporate-luckydraw 35, 36 (36 at 17:12Z); corporate-console 39; corporate-home 30 and 32 (31 CLOSED, inside 32); corporate-game-core 3; itservices-site 18, 19; moneypenny 23 (17:14Z); ops-register 371, 372 (17:10Z), 373 (17:08Z). Named as open and OPEN on GitHub: itservices-site 20, ops-register 374, corporate-console 40, rajatsir-site 24, 26, 28, rulecheck-harness 20, 21, 22. See d1 for the "since 21:30 IST" wording.
3. Old rows and master files: releases.csv, version-history.csv, tests.csv, audits.csv and the progress log each still begin with the exact bytes of the master file (233, 449, 158, 497 and 161 rows) and add 29, 19, 50, 55 and 47 rows, all with the right number of fields. `git diff master..head` has no removed line in any file. The tracker file is identical to master. The only rows rewritten are rows this pull request itself added (tests 165, 168, 187, 196, 207; audits 550).
4. Privacy in the delta's added lines: e-mail addresses 0, 10-digit numbers 0, private network addresses 0. Whole pull request against master now: private network addresses 0 (was 1), real e-mail addresses 0, fixture addresses 3 and one made-up test number, unchanged from the first audit.
5. The earlier PASS stands. M1, M2 and M3 are closed; m1, m2, m4, m5 and the address part of m7 are closed; m3, m6 and m8 remain as recorded (optional or pre-existing).

Not verified in the delta
- The four builders named as stopped (WO-07, WO-10, WO-11, WO-12) and the "audit to resume / audits to run" states in NOW.md:1: no GitHub record to check them against.
- The content of the files that arrive from master with PRs 372 and 373 (out of scope by instruction).
- "No live database changed" and "nothing deployed" after 22:20 IST: live version files were not re-read for this delta.
