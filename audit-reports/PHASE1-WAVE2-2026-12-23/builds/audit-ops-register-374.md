AUDIT: PASS (head 3f5a974c0d331eeabbedbfe1415005c818deb1e6)
Head audited: 3f5a974c0d331eeabbedbfe1415005c818deb1e6 (independent session)

Repository FChecklist/ops-register, pull request 374 (WO-01B), branch fix/registry-leftovers-2026-12-23, base master. Builder's start point 8be71aef234f152521a01627d01599b7d19eb217; master is now 8e5896cab2706b7775481eefe814f456c70a7977. Audited 24 Dec 2026. Read-only: nothing pushed, merged, commented or edited in the repository.

Findings: Critical 0, Major 0, Medium 4, Minor 8. Owner questions 3.

No personal value (address, mailbox name, phone digits, person's name) is printed in this file. Places are given as file and line or row only.

## How it was checked

- Head confirmed with `gh pr view`: 3f5a974c, OPEN, 4 commits, 20 files, +396 / -39.
- Fresh clone under scratchpad p1/audit-clones/ops-374 (autocrlf off): `head` at 3f5a974c, `base` at 8be71aef, `master` at 8e5896ca as worktrees. All three clean after the audit.
- Every script run with `python -I -X utf8`, absolute paths, from a separate notes folder (p1/audit-clones/ops-374-notes). Files read by checkout or Python subprocess, never by shell redirect of `git show`.
- My own scanner (not the builder's tool) read every text file of all three trees: 875 files on head, 872 on base, 874 on master.
- Whole tool read line by line. Every changed CSV parsed on both sides and compared cell by cell. Every changed file compared byte-wise for line endings.

## Merge state

- GitHub reports MERGEABLE, state CLEAN.
- Local test merge of the head into master 8e5896ca (`git merge-tree --write-tree`) gives a tree with no conflict (tree 85373b79).
- Master moved by 4 files since the builder's start (PRs 372, 373): README.md, two new CSV files under audit-reports/PHASE1-WAVE2-2026-12-23/, and project-1526/PHASE1-1526-TRACKER.csv.
- Only README.md is changed on both sides. It merges by itself: the merged README keeps master's rows and the three new WO-01B rows. No file conflict.
- The widened check run on the merged tree: 68 PASS, 0 FAIL. Master's new files add no contact value.

## Critical

None.

## Major

None.

## Medium

M1. The customer's name that this pull request removes from five places still stands in plain text in the tracker file of the same public repository.
   - project-1526/PHASE1-1526-TRACKER.csv:714 (head and master). The redacted sister row is project-1526/PHASE1-COMPLETENESS-REVIEW-2026-12-22.csv:714, the same row number.
   - The tracker is untouched by order, and the tool skips it by name (tools/registry-wording-check.py:109), so the check "no removed mailbox name or personal name" passes while the name is one click away.
   - Not caused by this pull request. Effect: the name is not yet gone from the current tree. See owner question Q1.

M2. One removed mailbox is still easy to rebuild, and the wider check cannot see it.
   - The 371 audit listed the cut-off form of the personal-company mailbox at checklists/REG-MDFILES.csv:164. That line is now clean. The same mailbox name written as "name@" with nothing after it remains in 26 lines of 12 files, several beside the company's name or site address. First places: MARKETING-STATUS-2026-12-02.md:9; PLAN-to-2dec-1200ist.md:19, :77, :88; automation/tick-prompt-before-2026-12-02.md:7; checklist-50.csv:53; checklists/CL-MARKETING.csv:7; checklists/MAP-from-checklist-50.csv:126; checklists/REG-MDFILES.csv:101, :117, :119, :318, :694; checklists/REG-PENDING-BY-PRODUCT.csv:104; pending.csv:10; projects/P01/COMPONENT_REGISTER.md:364; session-notes/ARCHIVED-CLOUD-SESSIONS-2026-12-06.md:78-80; state/MD-INDEX-30DAYS-2026-12-02.csv:860, :872, :1037, :1206, :1211, :1251, :1277.
   - It reads as a marketing sender mailbox with a sender code, not a private person's address, and none of these lines was on the 371 list. All of them are on master already; none is added here.
   - The tool's cut-off rule needs letters after the "@" (tool line 81), and this name is not in the hashed list, so the check passes.
   - See owner question Q2.

M3. The hashes of the removed names are not a safe way to keep them (tool lines 85-87, 112-113). Plain answer to the question asked: yes, a name can be found from its hash by guessing.
   - The list holds five values: four mailbox names and one "First Last" customer name. I matched all five to values removed in this diff.
   - A hash cannot be turned back by calculation. But the salt is written in the same file, and a person's name or a mailbox name is a short, guessable text. Anyone can hash a list of first and last names with that salt and compare. For a two-word name that is minutes to hours on an ordinary computer. The 16-character length does not protect it. It also lets anyone who suspects a name confirm it in one step.
   - Today it adds nothing new: the same values are in the git history (kept by owner answer) and the name is in the tracker (M1). It starts to matter the day those are cleaned, because the hash would stay behind as a pointer.
   - Simple fix for a later change: drop the customer-name hash (a redacted name cannot come back by itself), or keep the list in a private file outside the repository.
   - The 44 hashed "reviewed numbers" (tool lines 100-107) are not a problem: all 44 numbers are in plain text in the tree anyway (38 GitHub comment ids, 6 test numbers in test scripts and notes).

M4. The widened check is much better than before but still narrow; "passes" does not mean "no contact value". Probes with made-up values against the tool's own detector:
   - Not flagged: a mobile grouped 4+6 or 2+4+4; a mobile with a dot inside; a mobile glued to letters; a landline; a cut-off address in capital letters; an address spelled out in words; any new mailbox name without a domain; any new person's name; any personal-looking name on one of the six product domains; any address on the nine allowed placeholder domains (three of them are real public domains used as dummies).
   - Flagged correctly: any address on another domain, ten-digit mobiles, 5+5 and 3+3+4 forms, +91 and wa.me forms.
   - One foreign-format number (not +91) written twice as a typing example is on head at checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv:1072, version-history.csv:108 and checklists/REG-VERSION-HISTORY-ALL.csv:107. It does not look made up (8 different digits, not a counting run) and the tool does not see it. Already on master; not added here. See owner question Q3.
   - Names can only be found if their hash is already in the list, so the "name" check is a guard against the same five values coming back, not a name scan.

## Minor

m1. The saved "before" file lists the file and line of every leftover on 8be71aef (audit-reports/PHASE1-WAVE2-2026-12-23/wo01b/registry-wording-check-before.txt, lines 44-50). It holds no value, but with the history kept it is a map to where the old values sit in the public history. So does the pull request's own "Files changed" page, which shows the removed values in the red lines. Both follow from the owner's answer to keep history.

m2. Record rows are one commit behind and will go stale: tests.csv names commit 1bde3745 (the head commit only adds the four record rows and three evidence files; I re-ran everything on 3f5a974c); VERSIONS.csv, version-history.csv and releases.csv say "PR pending"; releases.csv rollback_id is "unverified (revert the PR commits)". Same pattern as PR 371.

m3. The builder's summary says "about 14 files" redacted. The diff has 11 redacted files (23 redacted spans). Every place named in the 371 audit and the three extra places are among them.

m4. The mirror notes add an attribution the task did not ask for: each note says "owner answer A on D-nn, decision pack". The D numbers were not checked against the decision pack (see Not verified). The rule and point text itself is exact.

m5. Six test phone numbers in test scripts and notes are let through by hash (NOW.md:216; UAT-1M-2026-12-07/runner/uat-journeys.mjs:52; audit-reports/2026-12-20/P09-A20.md:83 and P09-B19.md:46; replica-tests/scripts/explorePlay.mjs:22; replica-tests/scripts/groupH.mjs:9 and :16). Three are plainly fake (seven zeros, or all ten digits once). The three in replica-tests have three zeros each and are most likely made up; I cannot prove no real person holds them.

m6. Persona-style mailbox names on product domains (first names, not role words) stay on head as full addresses and as bare "name@" forms, for example in INVOICE-SPEC.md:40 and checklists/REG-MDFILES.csv:92. The 371 audit kept them as product mailboxes and the tool allows the whole domain. If any of them belongs to a real staff member rather than a sender persona, it is not covered.

m7. The three new evidence files use CRLF line endings; most text files in the repository use LF. Harmless.

m8. Nothing runs the tool automatically. The repository has no workflow folder and the pull request has no checks. The tool also depends on being run by hand after every later change.

## What was confirmed (by the task's check list)

(1) Privacy. Counts are from my own scanner.
   - E-mail addresses: base 2,726 occurrences, 49 distinct, 101 files; master the same; head 2,725 occurrences, 48 distinct, 100 files. One distinct address is gone (the outside person's, HANDOVER-2026-12-07.md:31).
   - Phone-like numbers (ten digits starting 6 to 9, any spacing, with or without country code): base and master 144 occurrences, 59 distinct; head 142 occurrences, 57 distinct. The two gone are the two full spaced numbers at audit-reports/2026-12-20/P09-A20.md:18.
   - NOTHING ADDED: 0 distinct addresses and 0 distinct numbers on head that are not on base or on master; no file where either count went up; on the 396 added lines there is no address except the product mailbox already on those rows (4 lines), no phone-like value, no "@" fragment except the placeholder text "name@company" in a code comment (tool line 82).
   - Every place the 371 audit listed is redacted: HANDOVER-2026-12-07.md:31; checklists/REG-MDFILES.csv:164; pending.csv:361; checklists/REG-PENDING-BY-PRODUCT.csv:197; dossier/rajatsir-startup.md:123; plans/P8-startup-coach-commercial-release-plan-2026-12-10.md:155 and :207; audit-reports/2026-12-20/P09-A20.md:23 (one mailbox name and three digit fragments); audit-reports/2026-12-10/steps/P2-infisuite-outlook-excel-100.csv:83; the customer name at pending.csv:357, checklists/REG-PENDING-BY-PRODUCT.csv:52, checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv row S0947 (line 948) and checklists/STEPS-1000-SUMMARY-2026-12-05.md:548.
   - The three extra places are redacted: audit-reports/2026-12-20/P09-A20.md:18 (two ten-digit numbers), checklists/REG-MDFILES.csv:214, project-1526/PHASE1-COMPLETENESS-REVIEW-2026-12-22.csv:714.
   - 23 redacted spans in 11 files, each replaced by "[contact removed]", "[number removed]" or "[name removed]". On every redacted line the only change is the placeholder: no other word was touched.
   - Search of the head tree for every removed value, whole and in parts: 0 hits outside the tracker for the outside address, the cut-off mailboxes, the bare webmail mailbox names, the two numbers and their fragments, and the customer's full name, first name and surname.
   - The mailbox names of the 11 addresses removed since before PR 371: none remains on head except the one in M2 and one generic role word (the greeting word used by the product mailbox).
   - What remains on head, by kind: 2,512 product-domain mailboxes (almost all one hello@ mailbox in UAT result files); 111 fixture addresses; 102 other matches, of which 58 are not addresses at all (version strings and IP addresses such as "[fixture e-mail address]" and "[fixture e-mail address]"), 43 are dummy addresses on made-up domains, and 1 is the commit-tooling address in BOSS-PROMPT.md.
   - The 142 phone-like matches left: 44 distinct plain ten-digit values (38 GitHub comment ids, 6 test numbers, see m5); the rest are dates, version strings, file names and drawing coordinates that happen to fit the pattern, plus the one typing example in M4.
   - D-30: no changed line mentions the backup workers.dev address.
   - The tracker itself holds 0 e-mail addresses and 0 phone-like numbers on head and on master; its one leftover is the name in M1.
   - Pull request text and the four commit messages: 0 addresses (other than the commit trailer), 0 phone-like numbers, none of the five removed names.

(2) The tool, tools/registry-wording-check.py (311 lines).
   - Read-only: it reads files, runs `git show`, `git grep`, `git ls-tree`, `git ls-files`, `git cat-file`, and writes nothing. It now finds its own repository root, so it runs from any folder.
   - Output: check names with PASS or FAIL, and for a failing contact check the file and line only. No code path prints a matched value. The self-test builds its made-up values from parts at run time, so the file itself holds no address or number.
   - My runs: `--self-test` exit 0, 18 of 18; head working tree 68 PASS, 0 FAIL, exit 0; head as revision the same; base 8be71aef 46 PASS, 22 FAIL, exit 1; master 8e5896ca 46 PASS, 22 FAIL, exit 1 (same lines as base); merged tree 68 PASS, 0 FAIL.
   - The 22 failures on master are the right ones: 5 contact checks and the 17 mirror rows.
   - The three saved evidence files are identical to my own outputs (after line-ending normalisation). They hold 0 addresses, 0 phone-like values, 0 "@" characters and 0 digit runs of five or more.
   - Hashes: see M3.

(3) CSV integrity. 10 changed CSV files, all parse on both sides.
   - Header, column count, row count and first-column order unchanged in every one. Rows with an odd width are the same on both sides (old, not touched).
   - Changed old rows and the only column changed: P2-infisuite-outlook-excel-100.csv 1 row (action); REG-MDFILES.csv 2 rows (what_it_is); REG-PENDING-BY-PRODUCT.csv 2 rows (what); pending.csv 2 rows (what); PHASE1-COMPLETENESS-REVIEW-2026-12-22.csv 1 row (step); the register 18 rows (the 17 mirrors and S0947).
   - Rows added: one each in VERSIONS.csv, version-history.csv, releases.csv, tests.csv, each with the right width.
   - Line endings: 0 of 17 existing files changed style. The three CRLF files stay CRLF; pending.csv keeps its mix (15 CRLF, 419 LF); no byte-order mark added; final newline unchanged everywhere. All non-CSV files keep their line counts.

(4) The 17 mirror rows in checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv (1,740 rows before and after, no id missing, no id new).
   - state/TAMBOLA-STANDARD-2026-12-02.md and the three checklist files are byte-identical on head, base and master, so the comparison is against merged text.
   - Nine rule mirrors: the step cell equals "<rule id>: <rule text>" character for character. S0442 = W3 (Tambola Standard line 108), S0447 = W8 (113), S0452 = W13 (118), S0454 = W15 (120), S0458 = F3 (155), S0461 = F6 (158), S0466 = F11 (163), S0497 = L4 (269), S0498 = L5 (270). Each rule id matches exactly one line.
   - Eight checklist mirrors: the step cell equals "<point id>: <point text>" and the expected cell equals the point's done_means_YES_when, character for character. S0603 = CL-MONEYPENNY-PAYMENTS-07, S0611 = CL-ITSERVICES-04, S0633, S0634, S0635, S0638, S0640, S0643 = CL-RULES-WORDS-01, 02, 03, 06, 08, 11. The expected cell changed in S0603 and S0638 only; the other six already matched.
   - Old text: in all 17 rows the old step text is kept word for word in what_where_why_how; for S0603 and S0638 the old expected text is kept there too. The old note text is kept in front of the new note.
   - No invented wording: outside the copied text, the only new words are the dated note ("23 Dec 2026: mirror updated to the reworded ... ; old step text: ...; old expected: ..."), see m4.
   - No other column changed in these rows. The only other changed row is S0947 (name redaction, step cell only).
   - Owner answers: F6 keeps the three-a-day limit and S0461 copies it as merged; nothing in this diff changes the winner-record line.

(5) Versions and records.
   - ops-register 0.1.10, dated 2026-12-23, in VERSIONS.csv, version-history.csv, releases.csv and the tool header. Change id CHG-REG-20261223-WO01B in releases.csv, version-history.csv and the tool header. tests.csv has the run, the count (68 checks and 18 self-test cases) and the report file.
   - Master's last ops-register version is 0.1.9 (PRs 372 and 373 added none), so 0.1.10 is free.
   - README.md has a row for each of the three new evidence files and the tool's row is updated. No new .md file. The repository has no VERSION or CHANGELOG.md file; version-history.csv is its record.

(6) Scope and secrets.
   - 20 files changed, all inside ops-register. project-1526/PHASE1-1526-TRACKER.csv is byte-identical on head and base. No product repository is involved.
   - 0 secret-like patterns on the 396 added lines.
   - Commits: 48d7e009, 2498e8ac, 1bde3745, 3f5a974c. All four end with "Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>". Each has one parent; the chain starts at 8be71aef.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| M1 contact leftovers listed by the 371 audit | FIX | CONFIRMED | Every listed place redacted; nothing else changed on those lines; 0 hits for the removed values outside the tracker |
| M1 three extra places | FIX | CONFIRMED | P09-A20.md:18, REG-MDFILES.csv:214, PHASE1-COMPLETENESS-REVIEW:714 redacted |
| M1 customer name | FIX | NEEDS OWNER | Gone from five places, still at tracker line 714 (M1, Q1) |
| M1 personal-company mailbox | FIX | NEEDS OWNER | Listed cut-off form gone; the bare "name@" form stays in 26 lines (M2, Q2) |
| M1 widen the tool and self-test | FIX | WEAK TEST | Fails on master, passes on head, self-test runs; still narrow (M4) and the name hashes are guessable (M3) |
| M2 nine rule mirrors | FIX | CONFIRMED | Character for character; old text kept in the note |
| M2 eight checklist mirrors | FIX | CONFIRMED | Step and expected character for character; old text kept in the note |
| Q1 git history | OWNER answered A | CONFIRMED | Nothing rewritten; four ordinary commits |
| Q2 three-a-day limit | OWNER answered A | CONFIRMED | S0461 copies F6 as merged |
| Q3 winner record ID only | OWNER answered A | CONFIRMED | Tambola Standard not changed by this diff |
| Version and records 0.1.10 | FIX | CONFIRMED | Rows consistent; stale wording noted in m2 |

## Owner questions (not defects)

Q1. The customer's name at project-1526/PHASE1-1526-TRACKER.csv:714 (M1).
   - A (recommended): replace it with "[name removed]" in the tracker through the tracker's own update step, then stop skipping the tracker in the tool.
   - B: leave the tracker as it is and accept that the name stays public.

Q2. The company marketing sender mailbox written as a bare "name@" in 26 lines (M2).
   - A (recommended): treat it as a role mailbox like the product senders and keep it; add a note to the tool so the choice is on record.
   - B: redact the 26 lines in a small follow-up and add the name to the tool's list.

Q3. The foreign-format phone number used as a typing example in three files (M4).
   - A (recommended): replace it with an obviously made-up number in a small follow-up.
   - B: confirm it is made up and keep it.

## Not verified

- The owner's answers themselves: taken from the task text and the 371 audit file. The owner's own message was not seen.
- The "owner answer A on D-nn" labels inside the 17 mirror notes: not compared with the decision pack.
- Whether the rule and checklist wording merged by PR 371 is itself right: that was the 371 audit; here only the copy was checked.
- Whether the persona-named product mailboxes and the six test phone numbers belong to real people.
- Force-push history of the pull request: the GitHub events call failed (network); the commit chain is linear with single parents.
- Git history: not scanned; the old values are known to remain there by owner answer.
- Binary files (images, PDF): not read by my scanner or by the tool. Several screenshots exist under evidence/ and audit-reports/.
- Scan limits: standard e-mail addresses, Indian ten-digit mobile numbers in any spacing, the removed values and their parts. Street addresses, other people's names, landlines and foreign numbers were not scanned in general.
- CI: none exists. `gh pr checks` reports no checks. The only test is the local tool run.
- The product database and product repositories: not touched and not checked. Nothing was installed, built or deployed.
