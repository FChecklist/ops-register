AUDIT: FAIL 717f360bd8c68bbadc66624e409ea334fda2e008
Head audited: 717f360bd8c68bbadc66624e409ea334fda2e008 (independent session)

Repository FChecklist/corporate-bingo, pull request 44 (WO-14b, version 1.9.5), base master e5583f23ca9f36eb349cdd20b884737d3d62756a. Head and base confirmed with `gh pr view`. Two commits, no force-push event on the PR. Read-only audit: nothing pushed, merged, commented, deployed or edited in the repository. No personal value is printed in this file; fixture values are named by position only.

Short answer: the privacy change itself is real and proven (no participant name or mobile number reaches the report data, the PDF, the mail or the report page, including a copy stored before 1.9.5). The verdict is FAIL because of one honesty fault the builder did not mention: the organizer's console still promises that the report holds "every name and mobile number". One line to fix.

## Findings

### Critical
None.

### Major
MJ1. The organizer's console still promises names and mobile numbers in the report. `apps/web/public/zc.js` line 870 (not in the diff, not mentioned in the PR body, CHANGELOG or builder note): the block "The game has begun" tells the organizer "When the game ends, the complete report is e-mailed to you as a PDF: when it started, how many people at each stage, every prize and winner, who invited whom, all statistics, and every name and mobile number."
- After this PR that sentence is false. The builder removed the same promise from the report mail (`lifecycle.ts` line 289) and from the AI note (`worker.ts` line 2168) but left it on the screen every organizer sees during the game.
- Why it matters: before 1.9.5 the report was the organizer's own copy of the people list. An organizer who reads this line will expect the list in the report, and the list is auto-deleted within 24 hours. That cannot be undone.
- The same line also says the report "is e-mailed to you as a PDF"; the mail carries a link only (older fault, same line).
- No test pins this sentence, so the test run stays green with the false promise in place.
- Fix: cut "and every name and mobile number" (and say a link is e-mailed), and add an assertion for it to `report-no-rows.test.ts`.

### Medium
MD1. Three sentences still tell the organizer that the PDF is "the only copy" of the people's data, which it no longer holds.
- `apps/edge/src/lifecycle.ts` line 292 (report mail, a line this PR edited): "the participants' details are auto-deleted at ... Please open it and save the PDF before then: it is the only copy of this data once the copy held by Corporate Bingo is auto-deleted."
- `apps/edge/src/report-layout.ts` line 209 (people part of a big game, edited in this PR): "All data about the people is auto-deleted from the system by ... Keep these PDFs safe: they are the only copy."
- `apps/edge/src/report-layout.ts` line 58 (edited in this PR): "This PDF is the complete record of your game ... it is the only copy of this data that exists once the copy held by Corporate Bingo is auto-deleted." The PDF has no game log lines, and the winners record and the game log stay for 365 days, so "complete record" and "only copy" are both loose.
- Read together with MJ1 these lines lead the organizer to believe the PDF preserves the participants' details. Reword or cut.

MD2. The invite tree is still one line for every participant (by card seat). `apps/edge/src/report-layout.ts` line 183; the changed `privacy.test.ts` big-game test pins "every seat once" (1,620 lines for 1,620 people). Each line carries the seat, the role, who admitted the person and "(removed)".
- No name or number is on the line (proven below). But Terms 3.4 says the report "has no row for any individual participant" and the commit title says "no row for any participant". A line per seat is a row per participant under a seat number.
- A seat can be tied back to a person for a winner for 365 days (the prize record keeps the confirmed name and mobile number against the seat) and for everyone while the participant records exist (up to 24 hours).
- The tracker row REG-S0396 lists "the invite tree" as report content, so this is for the owner to rule on, not a plain defect: keep the tree by seat, or reduce it to counts.

### Minor
MN1. Other texts still describe the report as holding names and numbers (not changed): `docs/AI_WORK_PROMPT_ORGANIZER.md` line 337 ("The report holds every name and number: share it carefully") and line 44, `docs/AI_LINK.md` line 69, `apps/web/public/zc.js` line 673 (the hidden-names note lists "the report"), and the trailing comment at `apps/edge/src/worker.ts` line 2168.
MN2. Report mail line 289 says "every prize and who won it"; the report shows a card seat, not who.
MN3. Test gaps found by mutation (all on a copy; see section h):
- Data sent to the report page for the winners (`part=base`) is not scanned for a name or number. A mutation that put a name and a number on each winner in that data (not printed) passed every test. `privacy.test.ts` checks only the people part for `"name"` / `"phone"`.
- The stored working copy (`kv rptc/...`) is never opened in a test. A mutation that stored a name in it again (stripped on the way out) passed every test. The only guard is a source-text check that `lifecycle.ts` does not contain the word `openPii`.
- The closed-link message ("...have been auto-deleted...", `lifecycle.ts` line 319) is not pinned; changing it back to "deleted" passed every test.
- The fifth test of the new file is a source-text check only (it reads `lifecycle.ts` and `report.js` as text). The mail text itself is checked for real in `privacy.test.ts`, so the mail part is covered there.
- No test has a Host or Co-host label, so nothing shows what the label prints.
MN4. The "only these are kept for 365 days" lists in the report (`report-layout.ts` lines 63 and 150) and the mail (`lifecycle.ts` line 295) do not name the game log, which is also kept 365 days. Older text, not changed here; it bears on REG-S1460.
MN5. `apps/edge/src/releases.json` top entry has `"commit": "unverified"` (allowed by the rule "unverified, never a guess"; fill after merge).
MN6. Cosmetic, older: in the winners table the headings and cells are cut ("At c..", "Agreed..", "particip..") and the "Prize given" date is cut after the month, so the year is not visible. There is room now that two columns are gone.

Commit trailer: both commits end with `Co-Authored-By: Claude Sonnet 5.5`. Nothing to record.
Mid-line `//` comment fault (g): none. Every added or changed `.ts` / `.js` line was scanned (strings and regular expressions masked). Three changed lines carry a `//` comment, each at the very end of the line with no code or assertion after it (`worker.ts` 2168, `apps/edge/test/bingo-1-8-3.test.ts` 93, `zsw.js` cache-name line); all three comments were there before. In `people.test.ts` the builder moved an end-of-line comment onto its own line.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0396 | FIX | CONFIRMED for the report, its data, the PDF, the mail and the report page; WRONG on completeness (MJ1) | No name or number anywhere in the report (own run and mutations). The console at `zc.js` 870 still promises them. The row's own words "the time-stamped game log" are not true of the report (owner question 2). |
| REG-S1460 | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | The game log is still in the schema (`migrations/0029_game_log.sql`, `gamelog.ts`), kept 365 days, deleted with the game (`lifecycle.ts` 221). Its lines hold times and card numbers only ("... was won by card N on call M"); no name, number or address is read when it is written. Removing it needs a migration and a data deletion, so it is rightly not done here. |
| NEEDS-OWNER-WORDS (two DRAFT sentences) | not applied | CONFIRMED | Neither draft sentence is in the code. |

## What was checked, by letter

(a) Own test, real code path. In a copy of the head (`audit-clones/bingo-44-mut/apps/edge/test/aud-own.test.ts`, built on the harness of `privacy.test.ts`, real Worker code and SQLite): six participants joined with names and mobile numbers, one marked organizer, three wins settled by phones, one winner confirmed a different name and number, one prize ticked given, a Host and a Co-host key with personal-name labels linked to two participants. Searched for 14 fixture names and 38 number forms (full, last ten, spaced five-five, first seven):
- Report mail (subject and body, 2,675 characters): 0 hits. No attachment. Link present.
- Data for the report page, base part: 0 hits. Keys: agg, breaks, callSeconds, cap, endMs, endReason, engagementId, firstNumberMs, fullDeleteAtMs, inviteOnly, lucky, numbersCalled, organizerEmail, people (empty), personalDeleteAtMs, prizes, rounds, scheduledMs, sentAtMs, ticketsPerPerson, timeline, wasHeld. A winner has only: seat, role, verified, callNo, atMs, confirmed, given.
- Data for the report page, people part: 0 participant hits. Keys: seat, joinedMs, late, role, invitedBy, onRoster, joined, via, admittedBy, removed. The only names present were the Host and Co-host labels (3 hits, all label fixtures).
- PDF text as drawn (every `Tj` string, 8,856 characters): 0 participant hits; the label fixtures appear twice ("admitted by Host <label>", "admitted by Co-host <label>"). Two more raw-file hits were the zero-filled fixture number matching the PDF's own offset table, not text.
- Invite tree: "[Organizer]", then "+- seat N" lines with role, "(admitted by ...)". No name, no number.
- Winners tables: Seat, At call, Time, Role, Agreed by, Prize given. Ranking: Rank, Prize, Seat, At call, How decided. No Name or Mobile column, no "details changed" line. "not yet" appears twice for three wins (one given).
- Stored copies (`rpt/`, `rptc/` opened with the key, `rptopen/`): 0 hits.
- A copy stored before 1.9.5 (two people with name and phone fields written into `rptc/.../0`): served with keys seat, joinedMs, late, role, invitedBy, onRoster, joined only; 0 hits in the data and in the PDF built from it.
- Layout fed names directly: 0 hits (the layout reads no name or phone field).
- Report page (`report.js`): passes the fetched data straight to the layout; holds no name or number handling.
- Host and Co-host labels: judged YES, a label can hold a personal name, and normally does. `worker.ts` line 1323 stores the Co-host's name as the label ("name in the label, mobile sealed", line 1332); `worker.ts` line 1266 stores the Host's label; `cleanLabel` (line 836) only strips markup characters, so any free text, digits included, can be in it. `lifecycle.ts` lines 253 to 254 copy the label into `via` and `admittedBy`, and the PDF prints it as a group heading and after "admitted by". A Co-host's label is erased with the participants' data (`cancel.ts` line 147) but stays in the saved PDF. A Host or Co-host can also hold a card. This is the builder's owner question 3 and is left to the owner; it is not counted as a finding.

(b) What the report holds, against the rule and the Terms.
- Present: statistics (section 4), the head-count timeline at ten chosen numbers with times (section 2), prizes and winners by seat with call number and time (section 3), ranking, lucky draw by seat, the invite tree by seat (section 5), deletion dates (6), the commitment (7).
- Not present: the time-stamped game log lines. Builder's statement CONFIRMED: the report has a timeline and winners' call times, not the log.
- Terms 3.4 (`terms.html`, not changed) says: mailed to the Organizer and the Hosts within 3 hours and not stored; "has the statistics, the game log, how the game was played and the winners in full"; "no row for any individual participant"; bounce retries. Against the head: the game log is not in the report; winners are by seat, not "in full"; the tree has a line per seat (MD2); the mail is a link to the organizer about 3 minutes after the end (REG-S0426, already with the owner). Owner question 2 stands.
- Terms 4.1 and 3.2 name "the game logs" among what is kept: true (365 days).
- Report mail: no longer promises names and numbers. Remaining loose promises: MD1, MN2.
- Console: MJ1.

(c) Older tests changed on purpose.
- `privacy.test.ts`: expectations that named participants now assert absence; "deleted" became the stricter "auto-deleted"; the literal organizer address became `m.to`, which the unchanged line above pins to the same value. The winners test now asserts absence of the confirmed and joined-with details and counts "not yet" exactly (wins minus one). One new test (old stored copy). Big-game test: no "Person N", "seat 1620", "1620 people", exactly one "+- seat 777". `expect(` count 12 removed, 17 added. Nothing switched off.
- `people.test.ts`: the same three checks (admitted by, removed, a guest's guest indented under the guest) now find lines by seat; one absence check added. 3 removed, 4 added.
- `report-logo.test.ts`: the test that foreign numbers print in full is reversed to "print nowhere" (the purpose changed with the rule). 2 and 2.
- Both `bingo-1-8-3.test.ts`: only the pinned version, cache name and its file list moved.
- No `.skip`, `.todo`, `.only` or commented-out assertion added.

(d) `reportgen.js`. Rebuilt here with bun 1.3.14 from the committed head source (`bun build apps/edge/src/report-browser.ts --target browser --format iife --minify`): byte-identical to the committed file (19,171 bytes, same SHA-256). The master file differs from a rebuild of master's source (same size 21,014, different hash), which matches the builder's note about minifier names. No `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `import(`, `eval`, `localStorage` or `document.` before or after; one URL before and after (the site's own address). E-mail addresses: 1 before, 1 after, same value.
Strings removed: the "(no name)" filler and the number formatter; "6. Everyone, with name and mobile number" and its note; "5. Who invited whom, and 6. Everyone"; column heads Name, Mobile, Joined, Late, List; "details changed after the game"; "You have been given ALL the data held about the people in this game"; "including the names and mobile numbers of everyone who took part"; "You have all of it in this report"; "or upload your own list again afterwards from this report"; "and only your own game's report is ever built from them"; "Names and mobile numbers are those the winner confirmed ..."; every "permanently deleted" / "deleted" timer phrase; "7. When your data is deleted"; "8. The commitment to your data"; "Deleted by"; "come in the following e-mails".
Strings added: the "auto-deleted" forms of the same sentences; "6. When your data is auto-deleted"; "7. The commitment to your data"; "Auto-deleted by"; "so the invite tree comes in the following PDFs".

(e) No switch, price, payment code, schema migration or data deletion added. `CLAIM_HOLD`, `PAY_VIA_CONSOLE`, `ID_ONLY`, `TEST_MODE`, `SEND_ENABLED` appear only in the CHANGELOG "Not changed" line. No file under `migrations/`, no `DROP`, `ALTER`, `CREATE TABLE` or new `DELETE` in the diff. Two SQL reads were narrowed (no `pii` column read).
Non-test, non-doc files changed (33): `apps/edge/src/lifecycle.ts`, `apps/edge/src/report-layout.ts`, `apps/edge/src/worker.ts` (one string), `apps/edge/src/releases.json`, `apps/edge/src/site-shell.gen.ts`, `apps/edge/package.json`, `package.json`, `version.json`, `apps/web/public/report.js`, `apps/web/public/reportgen.js`, `apps/web/public/zsw.js`, `apps/web/public/autoupdate.js`, and 22 pages (404, about, brochure, contact, dpa, guide, helpdesk, how-it-works, index, legal-position, legal, offline, organizer-guide, partner-terms, partner, pricing, privacy, refund-policy, signin, subprocessors, terms, trust). Docs: `CHANGELOG.md`, `KNOWLEDGE.md`. Tests: 6 files (1 new).

(f) Release files. 1.9.5 in `version.json` (date 2026-12-24), `package.json`, `apps/edge/package.json`, `releases.json` top entry (2026-12-24, points REG-S0396 and REG-S1460 named, entry below is 1.9.4), `CHANGELOG.md` (heading "1.9.5 (24 Dec 2026)", "Not deployed", both point ids), `KNOWLEDGE.md` ("not deployed", both ids), `site-shell.gen.ts`, `cb-game-v47` in `zsw.js` and `autoupdate.js` (the saved-file list gains `report.js` and `reportgen.js` in the web pin test). Footer: on each of the 22 pages and in `site-shell.gen.ts` exactly one line changed, and that line differs from master by the single token "1.9.4" to "1.9.5" (checked by replacing the token on master's line and comparing whole lines). `terms.html`, `privacy.html`, `legal.html`, `dpa.html`, `refund-policy.html`, `partner-terms.html`, `legal-position.html`, `subprocessors.html`: nothing else changed. All 22 pages that carry a version line read 1.9.5; no page under `apps/web/public` still reads 1.9.4.

(h) Tests run here (bun 1.3.14, one file at a time, started from outside the clone with absolute paths; dependency folders linked from an existing local folder at the lock-file versions and unlinked afterwards; no install; the partner laptop was not used). Because the runs start outside the clone the repository's test preload is not loaded here; CI loads it.
- Head: `report-no-rows` 5 pass 0 fail; `privacy` 26/0; `people` 43/0; `report-logo` 4/0; edge `bingo-1-8-3` 15/0; web `bingo-1-8-3` 4/0.
- Base e5583f2 with the new file copied in: 0 pass 5 fail. Builder's claim CONFIRMED.
- Read from CI, not run here: run 51472275276 (pull_request, head 717f360) `typecheck` pass, `each-file` pass (files=200 pass=2702 fail=0), `zgame-source` pass. No other check exists on the PR.
- Mutations on a copy (18), each run against the four report test files:
  - Caught (13): tree prints the name (new 3 fail, privacy 2, people 1); prize table Name column back (new 2); lucky-draw number column back (new 2, report-logo 1); lucky-draw name column back (new 2); ranking name column back (new 2); people part lists names (new 1); "details changed" line back (new 2); "Everyone" heading back (new 1, privacy 1); old stored copy not stripped (privacy 1); mail promises names again (new 1, privacy 1); one timer says "permanently deleted" (new 1); report page says "deleted" (new 1).
  - Not caught (3, see MN3): winner name and number in the base data sent to the page; name stored again in the working copy; closed-link message back to "deleted".
  - Void (3): three first attempts put the value in the 5-character seat cell, where the layout cuts it off; redone as full columns above.

(i) Added values, counts only. Non-test files: 0 e-mail addresses added, 0 phone numbers added (1 formatter sample removed from `report-layout.ts`; `reportgen.js` 1 address before and after). Test files: 1 e-mail address added (reserved `.test` domain) and 1 removed; 7 obviously made-up number strings added, 4 removed.

## Owner questions (the builder's; not counted as defects)
1. REG-S1460: keep the game log (it holds no personal data) or remove it with a migration. Analysis confirmed.
2. Terms 3.4 names "the game log" and "the winners in full"; the report has neither. Add the log lines to the report or reword 3.4.
3. Host and Co-host labels: confirmed they carry a personal name into the report data and the PDF (see a). Keep, or print "Host 1" / "Co-host 2".
Also for the owner: MD2 (a tree line per seat), and whether the 365-day prize record with the winner's confirmed name and mobile number fits "the winner record holds the ID only" (unchanged here, disclosed by the builder).

## Not verified
- Nothing live: no deployed site, live database, real e-mail or real browser. The report page was not opened in a browser; the PDF was read as text only (its streams are not compressed, so the text search is complete for what is drawn).
- The full suite was not run here; only the six files named in (h). The rest is from CI on the exact head.
- A big game (more than 1,500 people) was not run in the own test; it is covered by the changed `privacy.test.ts` big-game test (run here, pass) and by the new file's people-part test.
- A device holding the older saved `reportgen.js` after deployment: read only. The new data has no name or phone field, so the older layout would print "(no name)" rows, not names; the cache name moves to `cb-game-v47`.
- Whether the label of a real Host or Co-host on the live system holds a full name or a number: not looked at (no live data read).
- Registry rows and the database version row are not part of this PR and were not checked.

---

# Round 2 audit on 306d8f20

AUDIT ROUND 2: PASS 306d8f206e6991c74b117eb4cc225655813e2bb2
Head audited: 306d8f206e6991c74b117eb4cc225655813e2bb2 (independent session, same auditor as round 1)

Verdict on the whole pull request (base e5583f23ca, three commits). Head confirmed on GitHub. The new commit sits on top of 717f360b (no force-push event on the PR). Read-only: nothing pushed, merged, commented, deployed or edited in the repository. No personal value is printed here.

## Findings, round 2

### Critical
None.

### Major
None. MJ1 is fixed (see 1).

### Medium
None open. MD1 is fixed (see 2). MD2 is closed by the owner ruling A as told to the auditor by the coordinator: the ruling itself was not seen by the auditor, only its statement in the PR body and CHANGELOG.

### Minor
R2-1. `apps/edge/src/report-layout.ts` line 209 (people part of a big game), new sentence: "All data about the people is auto-deleted from the system by ... and is not in these PDFs." It overstates. The names and mobile numbers are not in these PDFs, but the card seats, roles, who invited whom, who admitted whom and "(removed)" are, and the report's own section 6 counts "seats, invite links" among the participants' data. Better: "Participants' names and mobile numbers are not in these PDFs."
R2-2. `apps/edge/src/report-layout.ts` line 58, new sentence: "This PDF holds ... the invite tree by card seat." In a big game the first PDF (summary) carries this box but not the tree; the tree is in the following parts, as that same PDF says in section 5. Small inaccuracy for games over 1,500 people only.
R2-3. The mail wording "every prize and the card that won it" (`lifecycle.ts` line 289) is not pinned by a test: changing it back to "who won it" passed both test files (mutation R11).
R2-4. "Complete report" stays in the mail (`lifecycle.ts` 289) and the console (`zc.js` 910) although the game log lines are not in the report. Tied to owner question 2 (Terms 3.4); not a new fault.
R2-5. Carried over, unchanged and disclosed: round 1 MN4 (the "only these are kept for 365 days" lists do not name the game log; older text) and MN5 (`releases.json` commit "unverified", to fill after merge).
R2-6. The sixth test of `report-no-rows.test.ts` is a source-text scan of eleven files. That is the right tool for a wording promise, and it bites (see 1), but it only knows the phrases in its list.

## What was checked

(1) MJ1 fixed. `apps/web/public/zc.js` line 870 now reads: "When the game ends, a link to the report is e-mailed to you: when it started, how many people at each stage, every prize and the winning card, who invited whom (by card) and all statistics." True to the code. Line 673 now says "the report link".
- The sixth test bites. Mutations on a copy of the new head, each run against `report-no-rows.test.ts` and `privacy.test.ts`: console promises names and numbers again (caught, new file 1 fail); console says "e-mailed to you as a PDF" again (caught); report box says "the only copy" (caught); people part says "the only copy" (caught); mail says "the only copy" (caught); `docs/AI_WORK_PROMPT_ORGANIZER.md` says the report holds every name and number (caught); `docs/AI_LINK.md` says "key to every name and number" (caught); AI hint says it "holds guest data" (caught). 8 of 8.
- Own search of the new head (`apps/web/public`, `apps/edge/src`, `packages`, `docs`, `tools`, `README.md`, `KNOWLEDGE.md`; the rebuilt `reportgen.js` checked separately): no remaining text says the report holds names, mobile numbers, "every name", a list of participants, or is "the only copy" / "the complete record". The remaining hits are true statements about deletion (`report-layout.ts` 149, `worker.ts` 2180 comment) or unrelated (error reports, secrets list, the PDF upload of a people list).

(2) MD1 fixed; each new sentence against the code.
- Report box, line 58: "holds the statistics, the prizes, the winners by card seat and the invite tree by card seat" true for a one-file report (R2-2 for a big game). "It has no participant's name or mobile number" true (own run below). "it cannot be made again after the link closes" true: `reportApi` refuses every request once the link time has passed, whatever the key (`lifecycle.ts` line 319), and the working copies are deleted soon after.
- People part, line 209: "cannot be made again after the link closes" true; "is not in these PDFs" overstated (R2-1).
- Mail, line 292: "save the PDF before then: the report cannot be made after that" true.
- AI hint (`ai-functions.ts` line 52): "the link closes then and the report cannot be made after that" true (19 hours).

(3) MD2. The tree code is unchanged in the delta. The ruling is stated in the PR body ("MD2, owner ruling A") and in the CHANGELOG. `terms.html` is not in the delta; across the whole PR it differs from master by the one version token only.

(4) Other fixes.
- `worker.ts` 2168: only the trailing comment changed (the code on the line is identical).
- Docs: `AI_LINK.md` line 69 and `AI_WORK_PROMPT_ORGANIZER.md` lines 44 and 337 no longer say the report holds every name and number; line 337 now says it has no participant's name or mobile number.
- Tables: only column widths changed (winners 6/9/10/14/11/18, ranking "How decided" 64). In the PDF built here the headings read in full ("At call", "Agreed by"), "participant" is no longer cut, and the tie note prints whole. No column added.
- `reportgen.js`: rebuilt here with bun 1.3.14 from the committed source; byte-identical to the committed file. Against the round 1 file the only strings that changed are the two "Sent to you" sentences (2 removed, 2 added). No network call of any kind before or after; one URL (the site's own); one e-mail address before and after, same value.
- `privacy.test.ts` additions (10 lines, nothing removed): the winners' data sent to the page is scanned and its keys pinned to seat, role, verified, callNo, atMs, confirmed, given; the stored working copy is opened and scanned; the closed-link message is pinned. All three round 1 gaps now bite: winner name and number in the page data (caught, privacy 1 fail), name stored again in the working copy (caught), closed-link message back to "deleted" (caught).
- Own end-to-end check rerun on the new head (six named participants, a winner who confirmed other details, Host and Co-host labels): 0 participant names or numbers in the mail, the page data, the people data, the drawn PDF text, the stored copies and an old-format stored copy.

(5) Nothing else changed. Files since 717f360b (12): `CHANGELOG.md`, `apps/edge/src/ai-functions.ts`, `apps/edge/src/lifecycle.ts`, `apps/edge/src/releases.json`, `apps/edge/src/report-layout.ts`, `apps/edge/src/worker.ts`, `apps/edge/test/privacy.test.ts`, `apps/edge/test/report-no-rows.test.ts`, `apps/web/public/reportgen.js`, `apps/web/public/zc.js`, `docs/AI_LINK.md`, `docs/AI_WORK_PROMPT_ORGANIZER.md`. 37 lines added, 16 removed.
- No switch, price, payment code, schema, migration or data-deletion change. Version stays 1.9.5; version files, footers and `cb-game-v47` untouched in the delta. `zc.js` changed after the cache name was set in the first commits of this same unreleased version, so no further bump is needed.
- E-mail addresses added: 0. Phone numbers added: 0.
- Mid-line `//` comments: none that disables code or an assertion. One changed line has a comment, at the end of the line (`worker.ts` 2168).
- Trailer: `Co-Authored-By: Claude Sonnet 5.5` on the new commit (3 of 3 commits).

Tests run here (bun 1.3.14, one file at a time, from outside the clone, dependency folders linked and unlinked as in round 1): `report-no-rows` 6 pass 0 fail; `privacy` 26/0; `people` 43/0; `report-logo` 4/0; edge `bingo-1-8-3` 15/0; web `bingo-1-8-3` 4/0. New test file on base e5583f2: 0 pass 6 fail. Read from CI, not run here: run 51478009778 on the exact head (pull_request): typecheck pass, each-file pass (files=200 pass=2703 fail=0), zgame-source pass.

## Host and Co-host labels: the auditor's judgement
Not a privacy problem that should block this change; a small residual point the owner has accepted with answer A.
- The label is typed by the organizer for a member of the organizer's own team, and the report goes only to that organizer. Nobody learns a name they did not already hold. Host details are kept 365 days in any case.
- No mobile number comes with it, and the label is not printed against that person's own card seat; it appears as a group heading and after "admitted by".
- What remains: a Co-host's label is erased from the system with the guests' data within 24 hours but stays in a PDF the organizer saved; a Host or Co-host may also be playing with a card; the label is free text, so an organizer could type a full name or a number into it; and the organizer can pass the link on. With that in mind the sentence "It has no participant's name or mobile number" is true of participants as guests, and loose only where a team member also plays.
- If the owner ever wants zero names in the PDF, "Host 1" / "Co-host 2" is a small change.

## Point table, whole pull request

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0396 | FIX | CONFIRMED | No participant name or number in the report data, the PDF, the mail, the report page or an older stored copy; no shipped text, AI text or doc still promises them; tests fail on base and bite under mutation. |
| REG-S1460 | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | Unchanged since round 1: the game log holds times and card numbers only; removal needs a migration. |
| NEEDS-OWNER-WORDS | not applied | CONFIRMED | Draft sentences are in the PR body only. |

Owner questions still open (not defects): keep or remove the game log; add the game log lines to the report or reword Terms 3.4 ("the game log", "the winners in full"); whether the 365-day prize record with the winner's confirmed name and mobile number fits "the winner record holds the ID only".

## Not verified, round 2
- Nothing live: no deployed site, live database, real e-mail or real browser; the console line was read in source, not seen on screen; the PDF was read as text.
- The owner's ruling A on MD2 and answer A on the labels were not seen first-hand.
- The full suite was not run here; only the six files above. The rest is from CI on the exact head.
- Registry rows and the database version row are outside this PR.

---

# DELTA AUDIT on 48a28e03

DELTA AUDIT: PASS 48a28e033c459febb14753a9a6b826004f8c8b71
Head audited: 48a28e033c459febb14753a9a6b826004f8c8b71 (independent session, same auditor as rounds 1 and 2)

Scope: only the change from 306d8f20 (round 2 PASS) to the new head. Head confirmed on GitHub; base is now master d41f7931f000efb7f7a5204655b0edc325e5bdf4 (PR 45, 1.9.5). One new commit, a merge with parents 306d8f2 and d41f793; no force-push event (the only PR event is a title rename). Read-only.

Findings: Critical 0, Major 0, Medium 0, Minor 0. One correction to the request, not a fault: `reportgen.js` is NOT identical to master's and must not be. It is identical to the file audited in round 2 (same blob as 306d8f20), and a rebuild here from the new head's source is byte-identical to it. Master still carries the older file with the names-and-numbers strings.

(1) The delta minus the merge.
- 45 files differ between 306d8f20 and the head. 6 are exactly master's copies (PR 45 only). The other 39 were looked at word by word.
- The PR's own change against the new master is the same as the audited change against the old base, apart from the version label, for: `lifecycle.ts`, `report-layout.ts`, `worker.ts`, `ai-functions.ts`, `report.js`, `privacy.test.ts`, `report-no-rows.test.ts`, `people.test.ts`, `report-logo.test.ts`, `docs/AI_WORK_PROMPT_ORGANIZER.md`, `docs/AI_LINK.md` (changed lines compared with 1.9.5 / 1.9.6 normalised: identical for all eleven).
- Word-level changes since 306d8f20 in those files: "1.9.5" to "1.9.6" only (three comments in `lifecycle.ts`, one in `report-layout.ts`, one test title in `privacy.test.ts`, the header comment of `report-no-rows.test.ts`, one doc note).
- `zc.js`: every difference from 306d8f20 is PR 45's (US$ and Diwali lines). Against the new master the PR changes exactly the same two lines as audited (the hidden-names note and "The game has begun" note), character for character.
- Footer: 22 pages and `site-shell.gen.ts`, one line each, differing from master by the single token "1.9.5" to "1.9.6". `terms.html` and the other legal pages: nothing else.
- Version files: `version.json`, `package.json`, `apps/edge/package.json` at 1.9.6, date 2026-12-24. Saved-game key `cb-game-v48` in `zsw.js` and `autoupdate.js` together; both `bingo-1-8-3` tests pin 1.9.6 and v48 (strict pins kept, none loosened).
- The PR's file list against master is the same 46 files as in round 2.

(2) Release entries, in order.
- `releases.json`: 1.9.6 (this batch) on top, then 1.9.5 (PR 45), then 1.9.4; no line of master's file removed.
- `CHANGELOG.md`: headings 1.9.6, 1.9.5, 1.9.4 in that order; no line of master's file removed.
- `KNOWLEDGE.md`: "Version 1.9.6 ... Before it: 1.9.5 ... Before it: 1.9.4"; the only words removed from master's text are the bold "1.9.5" lead-in, which became "Before it: 1.9.5".
- PR 45's files (US pages, AI manual, `brochure.pdf` and the rest of its 40 files) are byte-identical to master wherever PR 44 does not itself change the file; in the shared files only the lines listed in (1) differ.

(3) Nothing else.
- No switch, price, payment code, schema, migration or data-deletion change in the delta.
- E-mail addresses added: 0. Phone numbers added: 0 (the number-like matches are dates).
- Mid-line `//` comments: none that disables code or an assertion (one end-of-line comment on the cache-name line, as before).
- Trailer on the merge commit: `Co-Authored-By: Claude Sonnet 5.5` (4 of 4 commits).

Tests run here on the new head (bun 1.3.14, one file at a time, from outside the clone, dependency folders linked and unlinked): `report-no-rows` 6 pass 0 fail; `privacy` 26/0; edge `bingo-1-8-3` 15/0; web `bingo-1-8-3` 4/0. Read from CI, not run here: run 51481241459 on the exact head (pull_request): typecheck, each-file, zgame-source pass.

Not verified in this delta check: nothing live; mutations and the end-to-end own check were not repeated (the report code is unchanged apart from version labels in comments); PR 45's own content was not audited here, only that PR 44 leaves it untouched. The round 2 Minor notes (R2-1 to R2-6) still stand unchanged.
