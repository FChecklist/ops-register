# Wave 2 builds: fix pull requests for the 118 FAIL rows (23 Dec 2026)

One pull request per repo, built by an Opus session and audited by a different session (Fable) on the exact head. Nothing here is merged or deployed. Merging needs the owner's A on each batch. The tracker is unchanged until a pull request is merged.

Gate words: Built = PR open. Audited = independent PASS on the exact head with green CI. Live, Proven: none.

| Repo | PR | Head | CI on that head | Independent audit | Rows: FIX / ALREADY-OK / OWNER-DECISION / CANNOT |
|---|---|---|---|---|---|
| corporate-luckydraw | 33 | 5293f305907e9eaf1f92596090c7ba6a6aeef74b | typecheck and each-file pass (2,424 tests, 0 fail) | AUDIT: PASS (0 Critical, 0 Major, 1 Medium, 7 Minor) | 2 / 1 / 3 / 0 |
| corporate-console | 37 | 183e1837ec947f912460bf1404892c0da4f8ae98 | bun test 1,758 pass, 0 fail; pay proof pass | AUDIT: PASS (0 Critical, 0 Major, 0 Medium, 6 Minor) | 3 / 0 / 6 / 0 |
| corporate-home, merge of the live line (2.6.6) | 30 | 747666d7c3c635cea0e5e8f24d4bfb73211ff410 | all checks pass except the informational "outside links" check, which also fails on the base | AUDIT: PASS on the merge mechanics (0 Critical, 0 Major, 1 Medium, 6 Minor); the Medium needs an owner decision | merge only: every page, script and style is byte-identical to live; 4 files differ |
| corporate-home, fixes stacked on PR 30 (2.6.7) | 31 | 426516e48cfdf04cf575e37344ebef88a7eab525 | same | AUDIT: PASS (0 Critical, 0 Major, 2 Medium, 6 Minor) | 6 / 2 / 12 / 4 (24 rows) |
| corporate-home PR 29 | 29 | 56adbef | n/a | closed, superseded by 30 and 31 | first pass on the default branch |
| corporate-bingo | 37 | 20bf3abd8c54a8150846be04cf8149c9407cb703 | typecheck, zgame-source and each-file pass | AUDIT: PASS (0 Critical, 0 Major, 1 Medium, 7 Minor) | 4 / 2 / 12 / 1 |
| corporate-tambola (web side, 30 rows) | 83 | 9eababcd5e756ac2dea670f942119fff5394a0b5 (round 1) | typecheck and each-file pass | **AUDIT: FAIL** (0 Critical, 2 Major, 4 Medium, 5 Minor). Fix round in progress; a new head needs a new audit | 13 / 4 / 12 / 1 (round 1) |
| itservices-site (payment safeguard tests, tests only) | 15 | ce0944e8ae9fc5c27a66908e4abf265ae28e6206 | no CI in this repo; partner-laptop run: 42 new tests pass, same 4 environmental failures as master | AUDIT: PASS (0 Critical, 0 Major, 1 Medium, 6 Minor) | tests only: 5 of 5 gaps covered, 6 findings pinned (see payment-safeguard-findings.md) |
| corporate-tambola (server side, 31 rows) | 82 | 5a3f6886b429d4531d203b48244c49ad76ca7930 | typecheck and each-file pass (350 files, 5,133 tests, 0 fail) | AUDIT: PASS (0 Critical, 0 Major, 1 Medium, 6 Minor) | 2 / 0 / 21 / 8 |
| vastu-draw (mobile-only layout, owner A 23 Dec) | in progress | | | | |

Files here: `audit-<repo>-<pr>.md` (audit verdict and findings) and `builder-<repo>.csv` (row by row outcome).

## Notes from the audits
- luckydraw 33, Medium: the REG-S1472 fix versions only the pictures named in page HTML. The manifest icons and the notification icon still have fixed addresses, so the row is not fully closed.
- console 37, Minor 2: the sign-in "not offered" line is new wording written by the builder, not an owner-approved sentence. The owner may want to approve the words.
- console 37: the older test that banned the word "agree" now bans tick boxes, "I agree" and Accept. The auditor judged this justified (the owner's own sheet of 2 Dec prescribes the sentence "By continuing, you agree to ..."), and the test is stronger overall.
- console 37: the "Coming soon" tiles were removed. The auditor judged this justified by rule C7 (later than the 29 Oct ruling).
- tambola 82, Medium: the guided-start label change (`apps/edge/src/ai-go.ts:132`) has no test of its own; the new tests cover the AI map and the front door only. A later edit could put `/demo.html` back on the guided start unnoticed.
- tambola 82: 21 rows are OWNER-DECISION with an A/B question each in `builder-tambola-TE.csv`; four ask the same "one link for everybody" question, so one answer settles all four. 8 rows are CANNOT (they belong to the web builder, other repos, or the changelog files).
- No payment code, price, seller identity, switch or secret changed in luckydraw 33, console 37 or tambola 82.

## Not verified
- Fail-before-fix was judged by reading, not by running the base.
- Nothing live or in a browser was checked.
- bingo 37, Medium: `tools/sim2/scenarios/ui/s06-lifecycle.mjs:27` still checks that Submit is disabled until a box is ticked; after this PR the button is never disabled, so that browser scenario will report FAIL when next run. sim2 is not run in CI, so CI stayed green. It is a wrong test tool, not a wrong product; fix before sim2 is used as evidence.
- tambola 83, round 1 FAIL. Major 1: REG-S0482 marked FIX but 27 inline tap sizes of 36 to 40 px remain in 21 files; the new test reads only .css files so it passes anyway. Major 2: REG-S0209 "My crowd" (zc.js:515), "Open my board" (zc.js:968) and "My people" (guide.js) were missed; the builder wrote that "My crowd" was not found at the base, which was wrong. Medium: labels "ID" and "Employee ID" remain (owner-approved wording, should be an owner question); shipped "I understand" tick boxes remain; the 44 px sweep turned display-only number balls into ovals; brochure.pdf still carries the old prizes line. The independent audit caught these; CI alone was green.
- home 30, Medium (OWNER DECISION): the merge drops from the default branch the 21 Dec "Payments are non-refundable once confirmed ..." wording (PR 27, owner-approved, never live) and keeps the live text (a paid game can be cancelled until its start and stays as Moneypenny Credits for 365 days). Two different rules, not two wordings. Customers see no change. Putting the 21 Dec wording back needs a test change too. Owner chooses: keep live (A) or re-apply 21 Dec (B).
- home 31, Medium 1: folding change note 2.6.0-03 into 2.6.0-01 removes a published id and its "where" value; disclosed, but the owner should set a lasting rule for the 10-entry /changes limit. Medium 2: "never pay or stake money" stays at index.html:141 and llms.txt:26 (REG-S1334), which is close to a plain fix under rule 48 and the new age test does not look for "stake".

## IMPORTANT: the audited branch is not always what is live (found 23 Dec 2026)
All wave-2 code audits and fixes are against each repo's default branch. Comparing with the commit live today (from each site's version.json):
| Repo | Live commit | Audited head | Relation |
|---|---|---|---|
| corporate-bingo | 2c7bb228ae14 (1.8.12) | 31e2fbbd | live is an ancestor; the audited head has 6 undeployed commits |
| corporate-luckydraw | e9f87e0b8f6c (1.6.10) | 449cebfe | live is an ancestor; the audited head has 5 undeployed commits |
| corporate-tambola (housie) | c91e05695abd (1.17.16) | 1c2d10e0 | live is an ancestor; the audited head has 17 undeployed commits |
| corporate-home | 7e873b11 (2.6.6) | a3427830 (default branch home-bar-qa, 2.6.4) | DIVERGED: live has 6 commits the default branch lacks; the default branch has 10 live lacks; 24 files differ |
Meaning: for bingo, luckydraw and tambola the audit and the fixes describe the NEXT version, not what is deployed. For home, the live line (branches `fix/home-266-on-265` and `home-2.6.5-open-console`, both from closed PRs) was never merged into the default branch. Home PR 29 therefore does not match live. Under the owner's standing A default, a builder is merging the live line into the default branch (a merge PR) and re-doing the home fixes on top as 2.6.7 (a stacked PR); PR 29 will be closed as superseded.
Also found live (not in any audited code): the 139 mark on live home pages has `lang=hi` but lacks `translate="no"` and `notranslate`.
- vastu-draw 61, round 1 PASS (0 Critical, 0 Major, 2 Medium, 9 Minor). Medium 1: two phone rules (`tr[data-obj]` cursor and `#find` width) lived in the unloaded laptop.css, so the step 4 search box is no longer full width. Medium 2: the V2 tap-target test measures height only and omits the object rows (about 40 px) and several sheets, so V2 is only partly proven. Fix round started on the same branch; a new head needs a new audit. Also noted: widths from 761 to 999 px now get the phone screen; V4 pinch zoom is an owner decision (A keep off).

## townhall-records PR 39 (OD-8 and OD-9 built, OD-7 not)
Head 63c8c667a9afa6a4049febfaac82050d38170ce2. AUDIT: PASS (0 Critical, 0 Major, 3 Medium, 5 Minor). CI: workflow `test` passed on the exact head, push run 51311513841 and pull_request run 51311849896 (1,458 pass, 0 fail; the 8 new tests pass). Version 0.4.0, not deployed.
- Medium 1 (owner decision before deploy): four of the usual reasons the builder wrote state authority or law on the signed public record (`desk-setup.js:22-23`), the heaviest being "The value is corrected to match the law", plus "The society's bye-laws say so", "The general body decided this" / "The committee decided this" and the milder "The committee asked for this change". The owner approves or edits the lists.
- Medium 2: the rules reason and the list-replacement reason are covered only by a source-text check; the schedule and one-flat reasons run through the real screen and the signed log.
- Medium 3: `apps/api/public/assets/ui-hi.json` (1,860 entries) now lacks Hindi for 29 new strings (10 screen strings and 19 usual reasons); two old Hindi entries are orphans; no test guards this.
- OD-9 is one tick box that fills and locks the registration field; it is not a consent box and the terms code is untouched, so the separate open agree-box question is not decided here.

## corporate-console PR 38 (OD-2) and veridian-dpdp PR 60 (OD-10)
- console 38, head ac87f4e30a14e0cc5ffca9f55da4caf54835c728: AUDIT: PASS. CI: bun test 1,766 pass, 0 fail; pay proof green. Medium 1: nobody ran the five new mutation files (the CI mutation step was skipped on this head); judged by reading only. Medium 2: the "game site they came from" half is unproven: the console's own pages send `Referrer-Policy: no-referrer` and no evidence shows the game sites send `?from=<game>`; the link half (`#/create/<id>`) works on its own. Minor: an arriving `?from=<game>` stays in the address bar, so a reload after sign-out ticks it again. No payment code touched; no assertion weakened; version 0.5.0, not deployed.
- dpdp 60, head 1b2bb8d4b3274fd70b2e308d4ab09e0f7aceba71: AUDIT: PASS. CI: dpdp-app and dpdp-app-e2e both green (run 51312146893). Built: "Where it is kept", "Who looks after it?", "Where the original is kept" (dropdown of the old placeholder's words plus "Other (write it)", stored text unchanged). Held for owner decision: why you hold it; who else receives it; nominee relationship; why withdraw it; how deleted. Medium 1: only 3 of 7 fields built although the owner accepted A for all seven (the held-back reasons are sound). Medium 2: version clash: this PR sets 0.3.0; open PR 55 is titled 0.3.2 and PR 59 0.4.0; whichever merges second renumbers. The builder force-pushed its own new branch once before the PR existed; no force-push after.

## rajatsir-site PR 28 (OD-12), two audit rounds
- Round 1, head f6d95af: PASS with 3 Medium: a long note typed before a topic is picked was silently cut off (up to 39 characters); a test pinned a home-page sentence that open PR 26 deletes; version clash with PRs 26 and 27. The builder fixed the first two on the same branch.
- Round 2, head e57e033c85c6e62b6437ea3ba4b5db815352190f: PASS (0 Critical, 0 Major, 3 Medium, 7 Minor). Every order of use of the note and topic holds, arithmetic exact against the 200-character limit; the send stops before topic and note are joined. Medium 1 (new): open PR 24 adds a tick box ("I confirm I am 18 or older") to `CallBooking.tsx` and `tests/topics.test.ts:129` requires that the form has none; PR 24 also edits the same form lines, so a textual conflict is likely (not tried); merge order needed. Medium 2: the fix dropped three exact bold-label checks as well as the pinned sentence and replaced them with a loose lower-case word check, so "no assertion was weakened" is not fully right; the exact four-topic list is still pinned. Medium 3: the version lines (PRs 24, 26, 27, 28) clash; owner sets the merge order.
- Tests: the repo has no CI. The PM ran `bun test test tests` at head e57e033c in the builder's worktree: 223 pass, 0 fail, 14 files (same machine as the builder, different executor). The partner-laptop install and run had produced no output when this was written.

## corporate-tambola PR 84 (UI test kit, tools/sim2 only)
Head 3e474e4c1885f4d0ae093f2f37eeaf565ef96216. AUDIT: PASS (0 Critical, 0 Major, 1 Medium, 6 Minor). CI: typecheck and each-file pass (run 51311613044); repo CI does not run the tools/sim2 scenarios. Only six files under tools/sim2 changed; no `t.check(` line deleted or edited. A returning tick box would still be ticked, record a failed "no tick box" check and log `!! TICK BOX FOUND`.
- Result of the UI scenario run on master 1c2d10e0 (harness run 51305895369, from the harness branch with the pages build step): 14 of 21 ok, 4 FAIL, 3 ERROR (it was 0 of 21 before). The audit confirmed the counts and the builder's reading for S18-01, S18-05 (hidden winners box, scenarios out of date), S18-02, S25-01 (new wording) and S21-05 (a late claim is now refused and nothing is sent). S21-06 (grey Claim button times out) is plausible but not proven; it needs a rerun with the full error text.
- Correction to an earlier note: S21-03 is NOT a missing rule. The phone page shows it as "Press it before the next number is called" (`z.js:893`); the scenario fails on wording only. Two small product items remain: `RULE` at `z.js:313` is defined and never used, and `z.js:885` and `z.js:893` hard-code "before the next number" and bypass `claimBy()` (`z.js:37`), so a game with a longer claim time would show the wrong rule (from reading, not a run).
- Medium: files the PR did not touch still wait for a consent tick box and will keep failing: `s01-auth.mjs:75-77` and `:96-97`, `s03-team.mjs:224-225`, `family-smoke.mjs:31`, `look-smoke.mjs:30`, `pdf-shots.mjs:49`. None is in the 21-scenario batch; a follow-up is needed.
- Owner question (Minor): the product still has non-consent tick boxes: `#ckokn` and `#ckokm` at check-in and `#zcsuretick` in the "Are you sure?" dialog. Does the no-tick-box rule cover them?

## The 14 UX decisions (owner A, 23 Dec 2026) and where each stands
| Decision | Product | Repo and PR | State |
|---|---|---|---|
| OD-1 Quick start (traditional game) | Housie, Bingo, Lucky Draw | bingo PR 38 (head d1dd7f9 after a one-file CI fix, CI running); luckydraw PR 34 (head 6e7fd142, CI green); tambola: waits for web PR 83 to merge | bingo: built, CI running; luckydraw: round-1 audit FAIL (1 Major, 1 Medium), fixed, round-2 audit running |
| OD-2 Prefill the game radio | Console | corporate-console PR 38 (head ac87f4e3) | built; CI green (1,766 tests); AUDIT: PASS (0 Critical, 0 Major, 2 Medium, 6 Minor) |
| OD-3 Prefill date and time | Housie, Bingo | bingo PR 38; tambola: waits for PR 83 | bingo: built, CI running |
| OD-4 Budget planner in Bingo | Bingo | corporate-bingo PR 38 | built, CI running; Bingo still opens the old screens by default, so the new Quick start and planner show only with ?flow=new; owner decides who sees them |
| OD-5 Prize dropdown per winner | Lucky Draw | corporate-luckydraw PR 34 (head 6e7fd142) | built; CI green (184 files, 2439 pass); round-1 audit FAIL fixed; round-2 independent audit (Fable): PASS (0 Critical, 0 Major, 0 Medium, 10 Minor); owner still records the OD-1 budget answer (A: one-answer Quick start) |
| OD-6 Prefill e-mail from sign-in | Housie, Bingo, Lucky Draw | bingo PR 38 and luckydraw PR 34 built; tambola waits for PR 83 | built; luckydraw round-2 audit running |
| OD-7 Four product cards | Townhall | townhall-records PR 39 (not built) | NOT BUILT: Voter list and Attendance need their own event kinds and in-app prices (website: $19 each against $39 for a Meeting). Owner gives the prices (A) or they start as a Meeting (B) |
| OD-8 Reason dropdowns | Townhall | townhall-records PR 39 | built; AUDIT: PASS (head 63c8c667); the usual-reason lists need owner approval before deploy |
| OD-9 "Not yet registered" tick box | Townhall | townhall-records PR 39 | built; AUDIT: PASS (head 63c8c667) |
| OD-10 DPDP dropdowns | DPDP | veridian-dpdp PR 60 (head 1b2bb8d4) | 3 of 7 fields built; CI green; AUDIT: PASS (0 Critical, 0 Major, 2 Medium, 8 Minor); 5 fields held for owner decision |
| OD-11 Projexa master-list dropdowns | Projexa | projexa PR 527 (head 3046e6bd) | built as option A; Test job 8,214 of 8,215 pass (1 timeout in a file this PR does not touch), rerun pending; owner decides per-company list table |
| OD-12 Topic dropdown | Rajat Sir | rajatsir-site PR 28 (head e57e033c) | built; no CI on the repo; AUDIT round 2: PASS (0 Critical, 0 Major, 3 Medium, 7 Minor); suite run by the PM at that head: 223 pass, 0 fail |
| OD-13 Vastu Draw hidden at laptop width (A as recommended by the PM: hide, as Sumeet Vastu) | Vastu Draw | vastu-draw PR 61 (head e5a4abe8) | audit round 1 PASS (2 Medium); round 2 FAIL (1 Major: legal pages blank on laptop widths); fixed; round 3 PASS (0 Major, 0 Medium, 4 Minor); CI green (178 unit, 261 browser) |
| OD-14 Sumeet Vastu confirm ticks stay empty | Sumeet Vastu | none | accepted by the owner (A): recorded as an allowed exception to R4 (they are the person's own check of the drawing); no build |

## Update 23 Dec 2026, 17:00 IST
- Clock correction: the plan file in PR 360 was first timed from a UTC reading ("11:10"). The real time was 16:37 IST. It is re-based; 13 h 45 m remained at 16:45.
- tambola PR 83 (head 5662a834): CI each-file FAIL on three test files that still expect the old wording (guide.test.ts, pages.test.ts, pay-via-console-zc-1-17-4.test.ts); builder is fixing and will push. The previous head 9eababcd was green. 17 owner decisions are listed in the builder CSV.
- luckydraw PR 34 round 1 (head d5d3d045): independent audit FAIL: 1 Major (the console erase left the sealed organizer e-mail behind), 1 Medium (undeclared use of the kept address), 6 Minor. File: audit-luckydraw-34-round1-FAIL.md (addresses redacted).
- Snapshots fetched for the rows that were NOT_VERIFIABLE for a missing repo: corporate-tic-tac-toe 4ee955cb, corporate-snakes-and-ladders 0f824e5d, corporate-luck-by-chance 4fb7af39, moneypenny 3d83c556, moneypenny-chat eadca041. Two independent auditors are re-checking 18 rows (9 missing-repo rows, 9 git-history rows).
- Devices: partner laptop (192.168.50.2) reachable, running the Tic Tac Toe and Snakes test suites with bun. OnePlus reachable over ssh but cannot reach github.com, so no work on it yet.

## Update 23 Dec 2026, 16:53 IST
- luckydraw PR 34 round 2 on head 6e7fd142: independent audit PASS (file audit-luckydraw-34-round2.md). Ready for the owner's merge answer; pinned merge on that head only.
- Owner order 17:10 IST: no more work on Tic Tac Toe, Snakes and Ladders, Luck by Chance (the games are Housie, Bingo, Lucky Draw). Their test runs on the partner laptop were stopped. Rows REG-S1109, S1111, S1114 recorded as "owner stopped work on this game". The 32 tracker rows that mention those games are listed for the owner's decision; none are excluded yet.
- Re-check of the 18 not-verifiable rows (rerun-nv/): missing-repo rows 1 PASS, 3 FAIL, 5 NOT_VERIFIABLE; git-history rows 3 PASS, 1 FAIL, 5 NOT_VERIFIABLE. Tracker mapping follows the citation check; no tracker status changed by this commit.
- OnePlus (Termux, 7.4 GB): first job done. Tick-box inventory of the Housie, Bingo and Lucky Draw web files: rerun-nv/tickbox-inventory-oneplus-2026-12-23.csv (282 hits, 232 in product code).
- vastu-draw PR 61 fix round pushed (head 52dcd3af, CI green, 4 checks); independent round-2 audit running.

## Update 23 Dec 2026, 17:00 IST
- MERGED with owner A: corporate-luckydraw PR 34 (OD-1, OD-5, OD-6; version 1.7.0) into feat/luckydraw-on-engine-2026-10-31, pinned to the audited head 6e7fd1428edbe3f62c819c9e5578e51b3ce79d33 (merge commit ebf151a0). Round-2 independent audit PASS, CI green (184 files, 2,439 pass). Not deployed. Owner A also recorded for the OD-1 budget question: Lucky Draw keeps one answer in its Quick start.
- MERGED with owner A: ops-register PR 361 (removes the two deleted scrap repos from the registry; merge commit ca21ad7).
- tambola PR 83: new head a92d5746 (CI green: typecheck and each-file). The three failing test files were wording and one guide title over 70 characters, not regressions; no assertion removed. Round-2 independent audit started.
- vastu-draw PR 61: round 2 FAIL (1 Major: the hide rule blanks privacy, terms, 404 and sample pages at 1000 px and wider). Builder fixing; round 3 audit follows.

## Update 23 Dec 2026, 17:12 IST
- tambola PR 83 (head a92d5746): round-2 independent audit PASS (0 Critical, 0 Major, 4 Medium, 8 Minor); CI green (351 files, 5,152 pass). The Mediums: help-guide body still says "employee ID" (REG-S1316), some organizer-screen labels not renamed (REG-S0209), one AI-prompt page string, pause tick boxes can be under 44 px on wide screens (REG-S0482). About 90 console strings were reworded by the builder; the owner should see them before approving. File: audit-tambola-83-round2.md. 17 rows remain owner decisions.
- vastu-draw PR 61: round 2 FAIL then round 3 PASS on head e5a4abe8 (files audit-vastu-draw-61-round2-FAIL.md, audit-vastu-draw-61-round3.md). For the owner: 761 to 999 px now gets the phone screen; laptop keyboard keys are gone; bottom-bar buttons touch.
- bingo PR 38 (head d1dd7f97): CI green; independent audit started. projexa PR 527: required Test job failed on an unrelated 10-second timeout; rerun still running.
- Scenario lane started: a builder is extending the harness to 100 fake players for the 134 decided-A rows (draft PR on rulecheck-harness, run on GitHub Actions).

## Update 23 Dec 2026, 17:20 IST
- MERGED with owner A (each pinned to its audited head, none deployed): corporate-tambola PR 83 (head a92d5746, merge 3a66f2ec1f); vastu-draw PR 61 (head e5a4abe8, merge b42edea042); ops-register PR 362 (nine rows only about the three dropped games set to EXCLUDED, merge cbe194c6d5).
- corporate-tambola PR 84 (UI test kit): could not merge, it now conflicts with PR 83 in tools/sim2/scenarios/ui/kit.mjs. A builder is merging master into its branch; the new head needs a new audit.
- bingo PR 38 (head d1dd7f97): independent audit PASS (0 Critical, 0 Major, 2 Medium, 10 Minor); CI green (195 files, 2,668 pass). Mediums: the "Only you see this box" budget sentence is not true (players see the prize lines); OD-3 (three days ahead at 4 pm) reaches only the new screens. File: audit-bingo-38.md. The owner decides who sees the new screens (Bingo still opens the old ones by default).
- Tracker PR 363 proposes 10 rows AUDITED from merged tambola 83 (REG-S0482 kept OPEN).
- projexa PR 527: Test job still flaky on AttendanceSheetClient (also failed on main); second rerun running.

## Update 23 Dec 2026, 19:14 IST
- Work was paused by a usage limit and resumed at 19:10 IST. Real time left to 05:30 IST on 24 Dec: about 10 hours.
- 100-player run on GitHub Actions (rulecheck-harness draft PR 21, head bb811f86, run 51329128801, against corporate-tambola master d238b3c2): 134 decided-A rows, 22 PASS, 8 FAIL, 104 NOT_RUN. File: harness-100-players-verdicts.csv. These verdicts are the builder's own report and have no independent audit yet; no tracker row is changed from them.
- The 8 FAIL rows are two product findings. (1) The report PDF lists every player's name and full mobile number and shows winners' full mobile numbers (REG-S0067, S0101, S0135, S0169). (2) With default settings the claim pause never happens in host-call modes because CLAIM_HOLD is off; with it on, all phones pause and each pause ends within 60 seconds (REG-S0090, S0124, S0260, S1688).
- Started under the owner's standing default A (branch and pull request only, nothing merged or deployed): an Opus builder for the two findings on corporate-tambola (CLAIM_HOLD is a release switch, so the builder must not flip its default without an owner decision); Fable audit round 2 of corporate-tambola PR 84 on the merge-commit head a3e0b364; Fable audit of projexa PR 527 on head 3046e6bd.
- corporate-tambola PR 84: master merged into its branch (new head a3e0b364, mergeable; builder reports typecheck and each-file green). The only conflict was one comment line in kit.mjs. Not merged: it needs the new audit and the owner's answer.
- projexa PR 527 (OD-11 dropdowns, version 0.4.0): builder reports CI green on head 3046e6bd after two reruns of failed jobs (the AttendanceSheetClient file also fails on main). Not browser-tested. Not merged.
- Partner laptop, Windows: corporate-console tests/gamesbar.test.ts at commit e2af242b gave 5 pass, 0 fail. Not yet mapped to REG-S1489 and REG-S1484; the rows' claims and the audited commit need checking first.
- bingo PR 38 (head d1dd7f97) audit PASS and tracker PR 363 (head 65b6093a, mergeable) still wait for the owner's merge answer.

## Update 23 Dec 2026, 19:17 IST
- corporate-tambola PR 84 (UI test kit, no tick boxes): round-2 independent audit PASS on the merge-commit head a3e0b364 (0 Critical, 0 Major, 1 Medium carried over from round 1, 7 Minor). CI on that head: typecheck and each-file green. One new Minor: the Chrome scenario run was done on the old head and has not been rerun on the merged head. File: audit-tambola-84-round2.md. Not merged; waits for the owner's merge answer.

## Update 23 Dec 2026, 19:20 IST
- The two 100-player findings were re-checked by a builder against current corporate-tambola master 3a66f2ec1f (nine commits since the harness head touched none of the files involved). Result: 0 code fixes, 1 ALREADY-OK, 7 OWNER-DECISION. No pull request, no commit. File: builder-tambola-report-fix.csv.
- Finding 1, report PDF (REG-S0067, S0101, S0135, S0169): true, but deliberate. The PDF is the Organizer's complete copy of the game data before the 24-hour deletion, and the privacy text (sections 6 to 8) says so. Masking would mean rewriting legal text. Owner question: A keep the report as the Organizer's data copy and reword the rows (recommended) / B mask mobiles to the last 4 digits and drop non-winner names, rewriting the privacy text.
- Finding 2, claim pause: REG-S0260 ALREADY-OK (the deploy config pages/wrangler.toml line 28 already sets CLAIM_HOLD to 1; the harness turned it off in its own simulation; live dashboard value not checked). REG-S0090, S0124, S1688: in host-call modes 3 and 4 the product deliberately holds no claims because the Host presses Next (pinned by a test, claim-hold-modes-1-17-3.test.ts lines 96 to 104). Owner question: A keep host-called games without an automatic hold and reword the rows (recommended) / B add a hold that blocks the Host's Next for up to 60 seconds, needing code and test changes and changing every live host-called game once deployed.
- The harness H-run "pause" PASS in modes 3 and 4 contradicts that test; likely it saw the "claim being checked" notice, not a real hold. Not confirmed.

## Update 23 Dec 2026, 19:20 IST
- projexa PR 527 (OD-11 dropdowns, version 0.4.0): independent audit PASS on head 3046e6bd (0 Critical, 0 Major, 5 Medium, 8 Minor). Mediums: vendor Edit sends spaces-only or untrimmed text from "+ Add new..."; "+ Add new..." does not stop a repeat that differs only by case or spacing; "Not set" on vendor Edit may leave the old value if the backend reads a missing field as no change (backend not read); public/version.json already says 0.4.0 although the change is not deployed (the real time must be set at deploy); no test for vendor Edit and none clicks "+ Add new...". File: audit-projexa-527.md. Not merged; the owner also decides OD-11 (A keep the derived list now and add a per-company list table later / B keep the derived list for good).
- Partner laptop, Windows, every corporate-console test file one by one at commit e2af242b: 112 files, 1,766 pass, 0 fail (file: console-windows-run-2026-12-23.csv). The earlier first attempt was lost to a filter mistake and was rerun. No Windows-only path failure showed up. REG-S1489 and REG-S1484 stay OPEN: the rows' own wording (4 path bugs, 17 failing scenarios on 1 Nov) has not been matched to this commit by an independent audit.

## Update 23 Dec 2026, 19:25 IST
- Owner decision pack built (analyst, not independently audited): 617 open rows that an earlier pass kept for the owner. Result: 290 rows in 30 questions D-01 to D-30 (each with two options, A recommended), 47 rows in 8 owner actions, 278 rows that need no owner (past records 109, settled rule checks 56, builder fixes and checks 38, audit fixes in docs and CI 35, standing process rules 18, free game tests with demo links 16, currency and payee sentence fixes 6), 2 unclear (REG-S1221, REG-S1132). Files: ../decision-pack/decision-pack-2026-12-23.md and .csv.
- The standing default A may be applied without asking on six questions only: D-01, D-17, D-22, D-23, D-26, D-30. The rest touch money, legal text, wording, secrets, live data, deploys or e-mail and need the owner's explicit answer. The biggest: D-01 retire the old Housie 1.9.0 test list (73 rows), D-02 let builders fix the 21 Dec audit findings in money and legal code with payments off (48 rows), D-03 Moneypenny chat build (12), D-04 switch payments on (11), D-05 free-tier wording (11).
- To check before acting on the 278: the six currency and payee sentence rows touch seller identity and legal wording, so I treat them as owner-approved wording only if the sentence is already approved; nothing in the tracker has been changed from this pack.

## Update 23 Dec 2026, 19:39 IST
- Read-only audit of 183 of the 278 no-owner rows from the decision pack (three independent Opus auditors against the 23 Dec snapshots): 108 PASS, 12 FAIL, 63 NOT_VERIFIABLE. Tracker PR 364 moves the 99 PASS rows with a confirmed citation to AUDITED (status only; the other 9 PASS rows wait for a confirmed citation). With PR 363 as well, audited or done would be 571 of 1,432 (39.9%); Proven stays 0.
- The 12 FAIL rows are listed in the PR: two IT Services rows where version-history.csv and releases.csv disagree about deploys (REG-S0710, REG-S0852); five rows still saying two audits when the owner decided one PASS on 22 Dec (REG-S0623, S0624, S1173, S1180, S1181); one superseded scope note (REG-S1397); home page rows on an older snapshot (REG-S0652, S1500); a missing go-live checklist file (REG-S1381); REG-S1403 needs a read.
- Not yet routed: 95 rows of builder fixes and checks, audit fixes in docs and CI, free-game tests and payee sentences; the 2 unclear rows.

## Update 23 Dec 2026, 20:00 IST
- MERGED on the owner's answer A (each pinned to its audited head, none deployed): corporate-tambola PR 84 (head a3e0b364, merge 7c936a3f7b); corporate-bingo PR 38 (head d1dd7f97, merge 62e154db44); projexa PR 527 (head 3046e6bd, merge 91388aa6be); ops-register PR 363 (head 65b6093a, merge e8293d83a2); ops-register PR 364 (merge 7f6fcfcb3d). PR 364 conflicted with PR 363 after the first merged, so master was merged into its branch and the same 99 rows were re-applied (checked: exactly those 99 rows differ from master, only status and evidence); its merged head is 3b8f3ee7, not the 91afc3dc the owner saw.
- Tracker on master now: OPEN 861, AUDITED 569, PARKED 71, EXCLUDED 25, DONE 2; in scope 1,432; audited or done 571 (39.9%). Proven 0.
- Owner answer A applied in tracker PR 365 (head a8055b7b, not merged): five superseded two-audit rows to EXCLUDED, the report PDF rows (REG-S0067, S0101, S0135, S0169) and host-mode claim-pause rows (REG-S0090, S0124, S1688) reworded and kept OPEN. After it: OPEN 856, EXCLUDED 30, in scope 1,427, audited or done 571 (40.0%).
- Owner answer A also recorded for projexa OD-11 (keep the list built from saved values now; a per-company list table is a later separate pull request).
- Owner order 23 Dec evening: use Anthropic cloud, GitHub Actions, the partner laptop, the OnePlus and this laptop in parallel to finish by 05:30 IST on 24 Dec.

## Update 23 Dec 2026, 20:08 IST
- Owner order (23 Dec evening): use cloud, GitHub Actions, the partner laptop, the OnePlus and this laptop in parallel. A new cloud session cannot be started while the owner is connected over Remote Control; the cloud lane stays the running DPDP-100 session. The docs and CI fixes go to a local builder instead.
- Re-check of the 35 docs-and-CI audit-fix rows on current default branches (file aud-recheck-2026-12-23.csv): 30 STILL-TRUE, 2 FIXED (AUD-PRJ-01, AUD-PRJ-02), 3 NOT_VERIFIABLE (AUD-HSE-07, AUD-BNG-05, AUD-DPD-06). Five STILL-TRUE fixes need the owner (payment switch, consent text or live deploys): AUD-BNG-02, AUD-LKD-06, AUD-TWN-07, AUD-TWN-10 and the live-site checks of AUD-CTK-01.
- Running in parallel now: this laptop: four independent auditors on the 212 rule-check rows (fresh snapshots of corporate-tambola 7c936a3f, corporate-bingo 62e154db, corporate-luckydraw ebf151a0, corporate-console e2af242b, corporate-home a3427830); a docs and CI builder for corporate-bingo (AUD-BNG-01, 04, 06) and corporate-game-core (AUD-GCR-01, 04); GitHub Actions: the harness re-run with the owner A wording on the current corporate-tambola master; partner laptop: every corporate-tambola test file under Windows; OnePlus: a read-only wording scan of the snapshots (1,108 raw candidate hits for Rs, tick boxes, erased, we/our/us, I/my; a candidate list only, not verdicts).
- Tracker PR 365 (owner A answers) is open, not merged.

## Update 23 Dec 2026, 20:13 IST
- MERGED on the owner's A, pinned to its head: ops-register PR 365 (head a8055b7b, merge cca9eb73bc). Five two-audit rows (REG-S0623, S0624, S1173, S1180, S1181) are now EXCLUDED as superseded by the owner's 22 Dec one-PASS decision; the report PDF rows (REG-S0067, S0101, S0135, S0169) and the host-mode claim-pause rows (REG-S0090, S0124, S1688) carry the owner-A wording and stay OPEN until the harness check and an independent audit match.
- Tracker on master: OPEN 856, AUDITED 569, PARKED 71, EXCLUDED 30, DONE 2; in scope 1,427; audited or done 571 (40.0%). Proven 0.
- Audit batch D of the 212 rule-check rows is back (45 rows: 5 PASS, 8 FAIL, 32 NOT_VERIFIABLE); batches A, B and C are still running. Nothing is mapped to the tracker until all four are in and the citations are checked.

## Update 23 Dec 2026, 20:18 IST
- Rule-check audit of 212 rows (four independent Opus auditors, fresh clones of the merged default branches): 16 PASS, 64 FAIL, 132 NOT_VERIFIABLE. Tracker PR 366 (head a8731f4a, not merged) moves 17 rows to AUDITED: 15 PASS rows with a confirmed citation and 2 finding-style rows whose defect is gone (REG-S1243, REG-S1472). After it: audited or done 588 of 1,427 (41.2%); Proven 0. File: ../decision-pack/rule-audit-results-2026-12-23.csv on the PR 366 branch.
- Real findings in the FAIL rows: tick boxes still in the Housie console (REG-S0299, console.js:632-633); a Bingo route that lets the Organizer or Host change a prize winner (REG-S0388, worker.ts:2179); the extra 365-day Bingo game log is still in the schema (REG-S1460); EMP_CLEAN_FROM_MS is 0 not 2099 in Bingo (REG-S1452). Most other FAIL rows are October and November rules that later owner decisions changed.
- Harness re-run with the owner-A wording (run 51358534633, draft PR 22, head afe9fc60): 30 PASS, 0 FAIL, 104 NOT_RUN by the builder; a Fable audit of the changed checks is running. No tracker row is changed from it yet.
- Open question to the owner: does the no-tick-box rule cover the confirmation boxes (A yes, a builder replaces them; B keep them as the only exception).

## Update 23 Dec 2026, 20:21 IST
- corporate-bingo PR 39 (docs and CI: AUD-BNG-01 live-status line, AUD-BNG-04 comments pack x 45, AUD-BNG-06 push trigger): independent audit PASS on head 7bd76701 (0 Critical, 0 Major, 0 Medium, 3 Minor); CI typecheck, each-file and zgame-source green. File: audit-bingo-39.md. Not merged; waits for the owner's merge answer. After it merges, rows AUD-BNG-01, AUD-BNG-04, AUD-BNG-06 can move to AUDITED in a tracker PR.
- corporate-game-core PR 3 (AUD-GCR-01, AUD-GCR-04): head bf4e4b8b; the new Lucky Draw test passes (14 tests) but the new CI job is red on an old Luck by Chance test (tests/luck-owner/luck-owner.test.ts:169); waiting on the owner's choice (limit the workflow to the kept games, or fix the dropped game's test).

## Update 23 Dec 2026, 20:24 IST
- Independent audit of the 100-player harness (rulecheck-harness PR 22, head afe9fc60): PASS (0 Major, 4 Medium, 9 Minor); of the 30 PASS rows, 26 CONFIRMED and 4 WEAK (REG-S0068, S0102, S0136, S0170: the Co-host got HTTP 403 on every read, so "sees no player mobiles" proves nothing). The eight rows changed for owner answer A are all CONFIRMED. Tracker PR 367 (head e1db7074, not merged) moves the 26 to AUDITED: audited or done 597 of 1,427 (41.8%); with PR 366 as well 614 (43.0%). Proven 0.
- Medium findings are in the harness itself: no proof that mobiles were read in the PDF check, the script always exits 0 so green jobs do not mean passed checks, and "no tie" rests on the store's own rows.

## Update 23 Dec 2026, 20:27 IST
- MERGED on the owner's A for all questions (each pinned to its audited head, none deployed): ops-register PR 366 (head a8731f4a, merge 3fb3eb56b4; 17 rows AUDITED from the rule-check audit) and corporate-bingo PR 39 (head 7bd76701, merge c1f4584882; docs and CI fixes AUD-BNG-01, 04, 06).
- Tracker PR 368 (head f3e5ee39, not merged) moves AUD-BNG-01, 04, 06 to AUDITED. Tracker PR 367 (26 rows from the audited 100-player run) is open and not merged.
- Owner A answers acted on: (1) game-core PR 3: a builder limits its new workflow to the tests of the kept games (Lucky Draw, Housie, Bingo, shared core) and leaves out the Luck by Chance, Tic Tac Toe and Snakes and Ladders tests; a new head needs a new audit. (2) Tick boxes: two builders (Housie console; Bingo and Lucky Draw) replace the confirmation boxes with plain statements or one Continue button; the payment consent (K3) and any legal text are left alone and reported as owner decisions. Both produce pull requests, audited before the owner decides.
- Tracker on master after PR 366: OPEN 839, AUDITED 586, PARKED 71, EXCLUDED 30, DONE 2; in scope 1,427; audited or done 588 (41.2%). Proven 0.

## Update 23 Dec 2026, 20:33 IST
- corporate-game-core PR 3 (AUD-GCR-01 version docs, AUD-GCR-04 CI and a Lucky Draw test; follow-up commit limits the workflow to the kept games on owner answer A): independent audit PASS on head 5a31baa6 (0 Critical, 0 Major, 1 Medium, 11 Minor); CI test job green (14 tests). The Medium (truncated PR description) was fixed by rewriting the description, which does not change the head. CI proves Lucky Draw only: the repo has no Housie, Bingo or shared-core test files. File: audit-gamecore-3.md. Not merged; waits for the owner's merge answer.

## Update 23 Dec 2026, 20:34 IST
- Partner laptop, Windows, every corporate-tambola test file one by one at master 7c936a3f (after PRs 82, 83, 84): 359 files, 5,183 pass, 11 fail in 5 files (file: tambola-windows-run-2026-12-23.csv). The Linux CI on the same code passes (each-file, 351 files, 5,152 pass at PR 83). The 11 failures: apps/web/test/pages.test.ts (4: no element .zc-dot[data-open=5] and similar), apps/web/test/private-site.test.ts (2: build and noindex on z.html), tests/e2e/timetravel/10-game-integrity.test.ts (2), tests/e2e/timetravel/12-crowd-sim.test.ts (2), tools/load/capacity.test.ts (1). Not yet judged: they may be Windows path or line-ending differences, or timing on a slow machine with little free RAM. No tracker row changed from this run.
