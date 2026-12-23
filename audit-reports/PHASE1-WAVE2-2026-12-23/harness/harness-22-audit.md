AUDIT: PASS
Head audited: afe9fc606f6cc190f2044932571966c3cabc0868 (independent session)

Target: FChecklist/rulecheck-harness draft PR 22, base feat/scenarios-100-2026-12-23 at bb811f860a106572b2b4a5388190a5aef4bdc765. Read-only audit, 23 Dec 2026. Nothing was pushed, merged, commented or re-run.

## What was checked

- Head confirmed with the GitHub API: afe9fc60, draft, open, 6 commits, 0 behind base, no force-push event in the PR timeline.
- Code under test in run 51358534633 is commit f873e3b0. The five later commits (to afe9fc60) add only the ten results files under results/ (compare f873e3b0...afe9fc60: 10 files added, nothing else). So p100/run.ts and the workflow at the audited head are the same files the run used.
- Tested product commit: corporate-tambola 7c936a3f7b1ff4897a856817f04fc454ccc84caa, which is still master head. pages/wrangler.toml line 28 there reads CLAIM_HOLD = "1" inside [vars] (lines 17-34).
- Real change in p100/run.ts is 22 lines removed and 94 added. GitHub shows +389 -317 only because the line endings changed from CRLF to LF.

## Answers to the five questions

1. REPORT PDF (REG-S0067, S0101, S0135, S0169): the new check is honest and not vacuous in this run.
   - (a) E-mail not entered by the Organizer: detected. Every e-mail-shaped string in the full text of both parts is compared with an allow-list of exactly the Organizer's own address, the Host address the Organizer typed in the invite, and the company's own support address (p100/run.ts:345, 348, 353).
   - (b) Device id: detected. The 100 real device ids of the simulated phones (32 hex characters each) are searched in the text (p100/run.ts:356-357).
   - (c) IP address: detected. Any dotted IPv4 in the text fails, with no allow-list (p100/run.ts:347, 355).
   - (d) Name or mobile not on the list: mobiles are detected in the printed text (p100/run.ts:346, 354) and again in the data handed to the layout (p100/run.ts:359-368). Names are detected in that data only, not in free text.
   - Can it pass on an empty extraction? No in this run. The pass condition needs the main part to exist, the prize and winner words, and every winner's name found in the main text (p100/run.ts:376). Results show main 78,043 to 99,936 bytes, people part about 30,184 bytes, 100 of 100 list names found, and 5 to 8 of 5 to 8 winner names found in every scenario.
   - Is the PDF parsed? The harness does not open a delivered file with a PDF reader. It runs the product's own layoutReport and layoutPeoplePart on the live /api/report data and searches the bytes (p100/run.ts:322-331). That is valid because apps/edge/src/pdf.ts at 7c936a3f writes plain, uncompressed text (pdf.ts:13, 37, 119), and the 100 names found prove the text is readable.
   - Organizer's e-mail: report-layout.ts lines 66, 178 and 236 print it. The check allows exactly that address as Organizer-entered (p100/run.ts:336, 348) and the PR body says so. The results files do not record that it was seen (Minor 4).
2. CLAIM PAUSE (REG-S0090, S0124, S0260, S1688): the checks measure the owner's answer and did not pass trivially.
   - CLAIM_HOLD is read from pages/wrangler.toml of the tested commit and the HOLD-CONFIG check fails unless it is "1" (p100/run.ts:45-49, 94-96). All six scenarios print CLAIM_HOLD="1".
   - Modes 1 and 2 (p100/run.ts:275-277): M1 11 pauses, M2 12, M1T1 11, M1T2 10; 100 of 100 phones paused, 100 at once; longest pause 60 s by the phones' own hold list and 60 s as seen; 0 numbers arrived during a pause. Claims were real: 221 to 322 public claims per game.
   - The "no number during a pause" counter is not blind: the same counter reads 2,900 and 3,200 in the Host-called games.
   - Modes 3 and 4 (p100/run.ts:281-283): M3 67 Host presses, 0 refused, 67 numbers; M4 70 presses, 0 refused, 70 numbers. 0 stops on any phone, 0 phones paused, numbers kept arriving on all 100 phones while a claim was being checked (2,900 and 3,200 phone-numbers), claim notice on 100 of 100 phones. The "stops" reading uses the same field that reads 10 to 12 in the auto-call games, so it is live.
   - The product test cited (apps/edge/test/claim-hold-modes-1-17-3.test.ts lines 96-104) does say host-call games work out no stop from a hold.
   - Ties: P100-M1 and P100-M1T1 print TIES FAIL with "no tie happened in this game" (shared rows empty); P100-M1T2 has early5 shared by 3 tickets, each recounted as finishing on that number, and winner rows 9/9/9/9. REG-S0060 stays PASS fairly, with the limit in Medium 3.
3. Anything not mentioned:
   - No check was deleted. Two were added (HOLD-CONFIG, NO-AUTO-HOLD). Thresholds went up, not down: CLAIM-NOTIFY from 90% to all-but-one and now run in every mode; pause tolerance from 66 s to 60 s by the hold list and 63 s as seen; CLAIM-PAUSE from 90% to all phones.
   - M3H and M4H: confirmed identical. They differed from M3 and M4 only by CLAIM_HOLD "1", which every scenario now has.
   - No live site, database, e-mail or payment: local sim server, empty database, test payment endpoint, blockedFetches 0 in all five results files.
   - No real personal data or secret found in the diff or results: only invented names, the reserved test domain, local and private addresses. No force push.
4. The 30 PASS rows: all 30 were checked against the results JSON and TXT, not only a sample. 26 CONFIRMED, 4 WEAK, 0 NOT SUPPORTED. See harness-22-rows.csv.
5. CI: run 51358534633 (workflow batch1-p100, push event, attempt 1) has 5 jobs, all success, 14 steps each all success: P100-M1, P100-M2, P100-M3, P100-M4 and the tie hunt P100-M1T1 to M1T6. No lint, type check or unit test ran; this workflow is the only check. See Medium 2.

## Critical

None.

## Major

None.

## Medium

1. p100/run.ts:354, 366, 374-376. The PDF check has no positive proof that mobiles were read. It counts list names found (100) but not list mobiles found, and the data path accepts a missing mobile as fine (`!ph ||`). If the layout stopped printing mobiles in a readable form, "0 mobiles not on the list" would still pass. Reading the product code shows mobiles print as plain digits that the pattern matches, so this run is sound, but the results do not prove it. Suggested: record and require the number of list mobiles found.
2. p100/run.ts:389 and .github/workflows/batch1-p100.yml:71. The script always exits 0, so a job is green even when checks fail. P100-M1 and the tie-hunt job are green with failed=1. "All 5 jobs green" means the scenarios ran to the end, not that the checks passed; the verdicts rest on the results files only.
3. p100/run.ts:288-291 (unchanged from PR 21). "No tie happened" is taken from the store's own rows (no row with more than one winner). The harness does not recount whether two claiming tickets finished the same prize on the same number. A tie the product failed to share would be reported as "no tie" and the hunt would move on. REG-S0060's PASS in P100-M1T2 is real, but P100-M1 and P100-M1T1 are "not decided" on the store's word only.
4. p100/run.ts:305-309 (unchanged from PR 21). In every scenario the Co-host got HTTP 403 on participants, summary and results. The check accepts any status below 500, so "the Co-host sees no player mobile numbers" is true only because the Co-host saw nothing. Rows REG-S0068, S0102, S0136 and S0170 are WEAK for the Co-host half; the Host half (100 participants, same results) is supported.

## Minor

1. p100/run.ts:346. The mobile pattern skips a number that directly follows a hex letter or a dot, or is directly followed by a dot (for example at the end of a sentence). Table cells are not affected.
2. p100/run.ts:357 with pdf.ts:46 and 62. A device id or long e-mail cut or split by the PDF line wrap would not be matched as a whole string.
3. p100/run.ts:376. The check does not require at least one winner or the people part; both were present in this run (5 to 8 winners, people part true).
4. p100/run.ts:375. The evidence does not record that the Organizer's own e-mail was seen and allowed; only the code comment (line 336) and the PR body say so.
5. p100/run.ts:344, 348-349. Company contact details (support address) are also allowed. They are not personal data of anyone in the game, but the owner's answer did not list them.
6. p100/run.ts:281. `holdSteps === 0 || numbersInHold > 0` would pass a game where no claim check was ever shown. Not the case here (141 and 159 steps with a check).
7. p100/run.ts:277. Every pause ran exactly 60 s, the limit; none ended early. Inside the owner's "60 seconds or less", but worth knowing as product behaviour.
8. No workflow ran on afe9fc60 itself (`gh pr checks` reports none); the run was on f873e3b0, which has the same code. The results commits are by the Actions bot, plain pushes after a rebase.
9. REG-S0260's evidence moved from mode 4 (old file) to modes 1 and 2 (new file). This fits the owner's answer, but the row text was not available to this audit.

## Not verified

- The tracker wording of the 30 rows (only ids, verdicts and evidence strings were available), so the mapping of each row to its check is taken from the builder's CSV.
- The owner's two answers themselves (taken from the task brief and the PR body).
- That the PDF the product actually delivers to the Organizer is byte-identical to what the harness lays out; the harness uses the product's layout functions on the product's report data, not a delivered file.
- Names not on the list appearing in free text of the PDF (only the data handed to the layout is checked for names).
- The run log itself beyond job and step conclusions; the committed TXT files are its filtered CHECK lines, cut at 400 characters.
- Why the Co-host receives 403 on all three reads (product design or fault).
- Earlier runs on the base branch and the 104 NOT_RUN rows.
