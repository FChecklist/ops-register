AUDIT: FAIL 0f410d8e649537b4a3642a33bdb1fbb37444ebdd
Head audited: 0f410d8e649537b4a3642a33bdb1fbb37444ebdd (independent session)

Repository FChecklist/corporate-tambola (Housie), pull request 88, work order WO-11, version 1.17.20. Base master cca8dd585c101ea3831c5b60cb41d36dc618ac88 (confirmed as the merge base). Audit date 24 Dec 2026. Read-only: nothing pushed, merged, commented or deployed.

Counts: Critical 0, Major 1, Medium 5, Minor 8.

One line: the prize move now reaches the winners record and the live report, but NOT the saved game log (the by-ticket record kept 365 days), although the release text says it does. That is the reason for FAIL. The ID-only default and the ID-only prize record work as described; older games keep their setting.

---

## Critical

None.

## Major

### MAJ-1. AUD-HSE-01 is only half fixed: a prize moved after the game is over never reaches the saved game log

- Where: `apps/edge/src/winners.ts:191-202` (`moveWinnerRow`) and `:219` (the call); `apps/edge/src/worker.ts:2492` (the game log route returns the SAVED log when one exists); `apps/edge/src/lifecycle.ts:420` (`saveEndLog` returns at once when a log is already saved) and `:317` (the only refresh, at report send).
- What happens: the game log is saved about 3 minutes after the game ends and once more when the report mail goes. After that it is frozen. `overridePrize` does not refresh it. The organizer's "Change winner" button sits on the prize hand-over list, which is used after the game, so this is the usual case, not a corner case.
- Proof (my own test, run on base and head, partner laptop): game ends, report mail sent, saved log shows ticket 1. Organizer moves the prize to ticket 2 (HTTP 200). Then:
  - winners record: `seat 2, src organizer` (correct)
  - live report: ticket 2, call number 8 kept (correct)
  - `GET /api/z/<id>/gamelog`: `saved: true`, prize still `ticket 1`
  - a later scheduled pass does not repair it: still ticket 1.
- Why it matters: the winners record and the saved game log now disagree for 365 days. The game log is the record the Organizer and the Host read after the participants' details are gone.
- The release text states the opposite: `CHANGELOG.md:16` ("so the report, the game log and the certificates name the right ticket") and `apps/edge/src/releases.json:95` ("the winners record, the report and the game log now show that ticket"). The builder's results CSV says the same.
- The new test does not look at the game log or the report at all; it reads the `winner` table only.
- Needed: refresh the saved log's prize lines when a prize is moved (do not rebuild the whole log after the 24-hour deletion, the join lines would be lost), add a test that moves a prize after the log is saved, and correct the two release lines if anything stays out of scope.

## Medium

### MED-1. The prize move is not one unit of work: a passing database error loses the winners row, and the retry loses the number and the time

- Where: `apps/edge/src/winners.ts:193-195` (DELETE then INSERT as two separate statements) and `:217-219` (prize rows deleted, remade, then the winners row moved; no `DB.batch`, although `lifecycle.ts:229` uses one for the same reason).
- Proof (my test, one forced failure on `INSERT INTO winner`): the call answers 503; the prize list already names ticket 2; the winners record has NO row for that prize. On base the winners row was untouched in the same test. The retry succeeds, but the new row has `idx: null, at_ms: null`, so the report shows "-" for the call number and time and the game log shows call number 0. The comment at `winners.ts:187` promises "The prize keeps the number and time it was won at".
- Also by reading: two changes at the same moment (Organizer and a Host) can interleave and leave two winners rows for one prize. `makePrizeRows` swallows its errors when called from the override (`:218`, not strict), so a failed insert leaves no prize row while the winners row still moves; after that every further change is refused with "no winner recorded yet" (`:205`).
- What I could not break: wrong ticket, duplicate, or lost winner in the normal path. Shared prize (two tickets) moved to a third; moved back; same ticket chosen twice; a ticket that did not claim (409); other prizes of the same ticket; check-in evidence of a ticket that still wins another prize: all correct. A game with no override is untouched: `moveWinnerRow` is called only from `overridePrize`, and `recordWinners` is unchanged.
- "Nobody" cannot be undone (404 "no-prize" afterwards). That was already so for the prize row; now the winners row goes too. The `override/...` note keeps the old tickets, but nothing reads those notes.

### MED-2. In an ID game the organizer's outputs lose the winner's name and do not show the ID instead

- Stored fields, exactly: `prize.pii` and `prize.orig` are now sealed as `{ phone: "", name: "", empId }` (`winners.ts:90`), and on confirm `prize.pii` is written again the same way with `confirmed_ms` (`:104-112`); `trail` is not written. On base the same row held `{ name: "Listed Person", empId: "E1" }`. Nothing else stored changes. No e-mail field is carried over.
- Report: `lifecycle.ts:441` takes `pz?.name ?? i?.name`. The prize name is now the empty string, not null, so the participant's name is never used, even while the participant record still holds it. `report-layout.ts:110` then prints "(no name)". The report has no ID column at all. My test: base report winner name "Listed Person"; head "" (the people list in the same report still shows "Listed Person" for ticket 1).
- Previous organizer screens: `apps/web/public/zc.js:1177` prints `p.name || "Participant"` and the phone; it shows neither ticket number nor ID. Every winner of an ID game now reads "Participant" there. These screens are still opened for Host key links, manual-start games and live games (`zc-mode.js`). The new screens (`pack/zc-flow.js:304,844`, `zc-flow-prizes.js:136`) do show ticket number and ID.
- A winner who came in without an ID gets an empty record: the server still accepts a mobile number in place of an ID (`worker.ts:1982`), and personal links carry no ID. For them the kept record has no ID, no name and no number; only the ticket number identifies the winner.
- The builder's DRAFT 2 says "the report shows the ID". It does not.
- The ID-only record itself follows the work-order plan (conflict note 4: "Under D-25 a winner record holds the ID only"), so this is not a wrong decision by the builder; the gap is that the outputs were not brought along and the effect is not stated in the pull request.

### MED-3. Three customer lines promise deletion within 24 hours of something that is kept 365 days for a winner; they are not in the NEEDS-OWNER-WORDS list

- `apps/web/public/z.js:230` (participant, ID game): "What is typed here is deleted within 24 hours after the game." The ID typed is kept 365 days in the prize record if the person wins.
- `apps/web/public/zc.js:545-546` and `apps/web/public/pack/zc-flow.js:484,486`: "The list and all IDs are deleted within 24 hours after the game ends."
- The ID was already kept on base, so this pull request did not create the contradiction. But WO-11 task 2 is "retention code and texts match the D-15 table", and the release now states the 365-day ID record as the design. These lines need owner words like the three items already listed.

### MED-4. The new tests are thin where it matters

Mutation run on a fresh copy (13 changes, new test file only): 9 caught, 4 not caught.
- Caught: override not moving the winners row; "nobody" not removing it; number lost; source left as "phones"; ID game prize row keeping the name; ID game confirm asking for a name; default set back to mobile; create route ignoring the default; report mail sent with an attachment.
- Not caught: (a) old winner's check-in evidence not removed; (b) new winner's check-in evidence not kept; (c) `z.js` sending name and number in an ID game; (d) `z.js` showing the name and number boxes again in an ID game. The whole `z.js` change has no test.
- `apps/edge/test/with-terms.ts:37-42`: the shared test wrapper now adds `verify: "mobile"` to every game an older test creates. So the default path a new game takes in production (ID) is exercised by one new test only; the rest of the suite runs on explicit mobile games. Not wrong, but it hides the new default from the existing tests.
- `privacy-wo11.test.ts:32-36`: the test title says "an older game stored without `verify` keeps its meaning" but the body only checks an explicit "mobile". (I checked the claim myself, see the point table: it is true.)
- `privacy-wo11.test.ts:99-104`: "no attachment" is pinned by matching the source text. The mail log (`sentReports` in `pay.ts`) records `attachments` and would prove it by behaviour; in my run it was `[]`.
- Three of the six "fails before" tests only match comments.
- The file as committed cannot load on the base at all (`NEW_GAME_VERIFY` does not exist there). With that import and its one line removed, the base result is 6 fail, 2 pass, as the builder said.
- Before this pull request no test touched the override or the confirm route; now one does each.

### MED-5. "Nothing personal in an ID game" is true for the page, not for the server (already so on base)

- `worker.ts:1982` and `:2091`: unless the game is "only the people on the list", an ID game accepts a join that sends a mobile number and a name and no ID, gives the ticket at once, and stores both in the participant record (24 hours). Same result on base and head in my test, for a game created today.
- The join page of an ID game shows one ID box and asks for nothing else (`z.js:227,1151`), so a person using the page is not asked. A script or an old client can still send them.
- Outside this diff, but D-25 is "never asked", and owner question 4 (removing the other join modes) would not close this by itself.

## Minor

1. Release date. `CHANGELOG.md`, `releases.json`, `05-OPEN-ITEMS.md` and the change id all say 2026-12-23. They agree with each other and with the builder brief. The audit task names 2026-12-24; the commits were made at 00:21 and 00:55 IST on 24 Dec.
2. `CHANGELOG.md:11` lists AUD-HSE-02 under "fixed in code", while the outcome is NEEDS-OWNER-WORDS: the report e-mail still says "You cannot choose or change a winner or a number, and neither can the service." (`lifecycle.ts`, unchanged), which is untrue while the override exists.
3. `apps/edge/test/with-terms.ts:38` names a test file `id-default.test.ts` that does not exist (the test is in `privacy-wo11.test.ts`).
4. A prize row made before this change in an ID game keeps the name in `prize.orig` after the winner confirms (only `pii` is rewritten). Affects games in flight at deploy, up to 365 days.
5. The winner card of an ID game is the heading "Confirm your prize details" and a Confirm button with nothing between them; the winner is not shown the ID being confirmed (`z.js:465-468`). Owner wording, not a fault of logic.
6. `winners.ts:8-9` says every change is "kept with who made it and when, and the winners record and the report follow it". The report shows only "-" in the "phones" column; it does not say who moved the prize or from which ticket. The `override/<game>/...` notes are written but never read, and they are not in the 365-day delete list (`lifecycle.ts:255-261`); both were so before this pull request. DRAFT 1 ("the report shows it") overstates this.
7. `docs/flow/01-join-verify-approval.md:9` still says "`mobile` (default)". True for a stored game without the setting, no longer for a new game.
8. `releases.json` has `"commit": "unverified"` for 1.17.20 (allowed by the rule; to be filled at merge).

Commit trailer: all 3 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

---

## Answers to the points asked

(a) Prize move. See MAJ-1 and MED-1. Normal path: correct and consistent, no duplicate, no lost winner, no effect on a game without an override. Faults: saved game log not updated; no single unit of work.

(b) ID record and ID default.
- Stored fields that change: `prize.pii`, `prize.orig` (ID only), `prize.confirmed_ms` on confirm; `engagement.config.verify = "id"` for a new game that does not say. Nothing else.
- Still personal in an ID game: the participant record (24 hours) holds the name from the organizer's list, and a number and name if a client sends them (MED-5). The prize record (365 days) holds the ID only; if the game's ID is an Email ID, that ID is an e-mail address.
- A game created before this change: keeps its setting. Proved by my test: stored config without `verify` reads "mobile" in the summary and the public info, and still does after a settings change; nothing rewrites stored games. An explicit "mobile" is stored as "no setting", the same shape as an older game. Copies and rehearsals copy the source game's setting.
- A client that omits the field: the console already sends "id" (`pack/zc-flow.js:98,466`, `zc.js:1707,2022,2050`), so nothing changes there. An API client (platform key, organizer key, AI key) now gets an ID game: create answers 200 in all three cases. `verify: null` or `""` is refused with 400, as before.
- What a new game does now, plainly: it is an ID game. The page shows one ID box. In an open game with no list, a person who types an ID is put on the Organizer's waiting list and gets in after a yes (403 "Your request is with the Organizer"); on base the same call with no setting asked for a mobile number and gave the ticket at once. A client that sends a mobile number and no ID is still let in at once.
- Conflict with the mobile default: the work-order plan records it (conflict note 4) and settles it for ID only. The code follows that. The older row wording for REG-S0291 ("name, mobile, e-mail") is not followed in ID games, on purpose, and the pull request says so. Games joined by mobile keep name and number in the prize record as before.

(c) One button, no tick box. Confirmed by reading: the ID-game card has a heading and one Confirm button, no input, no box (`z.js:457-469`); the server ignores a name sent anyway (tested). `apps/web/test/no-tickbox-confirmations.test.ts` and its allow-list are not touched by this pull request. I could not run that file myself (see Not verified); it passed in CI on this head.

(d) Report e-mail. Link, no attachment: `lifecycle.ts:321` passes `[]`; in my run the sent mail had `attachments: []` and the text held the `report.html?e=` link. The "e-mailed as PDF" note is gone.

(e) Tests before and after. Head: 8 pass, 0 fail (run by me twice: partner laptop bun 1.4.4, and this laptop bun 1.3.14 on the fresh clone, never from inside it). Base: 6 fail, 2 pass with the one missing import taken out; as committed the file does not load on base. Mutations: see MED-4.

(f) Comment in the middle of a line. Checked every added line in `.ts` and `.js` files: none turns live code or assertions into a comment. The comment that broke `z.js` in the first head is now on its own line (`z.js:478`); the fix commit changes that one statement only (2 lines added, 1 removed); `node --check z.js` passes.

(g) Files that are not tests or docs (9): `apps/edge/src/consent.ts` (comments only), `apps/edge/src/lifecycle.ts` (comments only), `apps/edge/src/releases.json`, `apps/edge/src/winners.ts`, `apps/edge/src/worker.ts` (one import, one line in the create route), `apps/web/public/z.js`, `apps/web/public/zsw.js` (cache name), `package.json` (version), `packages/beacon/src/config.ts` (one new constant, one comment). No switch, price, payment code, TEST_MODE, seller identity, legal text, e-mail text, workflow, deploy file or secret is touched. Release files agree at 1.17.20: `package.json`, `releases.json` (top entry), `CHANGELOG.md`, `docs/KNOWLEDGE/05-OPEN-ITEMS.md`, the two pinned version tests (20 pass in my run), cache `ct-game-v56`. Point ids are listed; "Not deployed" is stated. Date: Minor 1.

(h) Added lines: 0 e-mail addresses, 0 phone numbers. Removed: 0 and 0.

(i) Trailer: correct on all 3 commits.

CI on the exact head (read from run 51418504546, head 0f410d8e): typecheck success (436 type errors, all in tests and tools, 0 in production code); each-file success (354 files, 5177 pass, 0 fail). Both checks ran; there are no others.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-HSE-01 | FIX | WRONG (incomplete) | Winners record and live report follow the move; the saved game log does not, and the release text says it does (MAJ-1). Not one unit of work (MED-1). |
| AUD-HSE-02 | NEEDS-OWNER-WORDS | NEEDS OWNER | Code note corrected; the untrue mail sentence is left for the owner, which is right under the no-invented-wording rule. CHANGELOG calls it "fixed in code" (Minor 2). |
| AUD-HSE-06 | FIX | CONFIRMED | Comments only; behaviour unchanged; test matches comment text. |
| REG-S0291 | FIX | CONFIRMED, with MED-2 and MED-3 | ID-only prize record and one-button confirm work and are tested by behaviour; record outlives the 24-hour deletion. Outputs and three promise lines not brought along. `z.js` untested. |
| REG-S0312 | FIX | WEAK TEST | True (link, no attachment, checked by behaviour in my run); the new test pins it by source text only. |
| REG-S0315 | FIX | CONFIRMED | New game without the setting is an ID game; older and explicit-mobile games unchanged (my test). Mail promise line correctly left for the owner. |
| REG-S0442 | ALREADY-OK | CONFIRMED (from CI) | `customer-strings.test.ts:73` bans the erase words and passes in CI; the only related change is a code comment. Not re-derived by me. |
| REG-S0318 | NEEDS-OWNER-WORDS | NEEDS OWNER | V2 lines unchanged; draft in the pull request only. |
| REG-S1256 | NEEDS-OWNER-WORDS | NEEDS OWNER | "about 3 minutes" unchanged; draft in the pull request only. |

The four owner questions in the pull request are owner questions, not defects. Two of the drafts say more than the code does: DRAFT 2 "the report shows the ID" (it does not) and DRAFT 1 "the report shows it" (it shows "-" only).

## Not verified

- `apps/web/test/no-tickbox-confirmations.test.ts` and every other page test: not run by me. The partner laptop stopped answering part-way through (no ping, ssh timed out) and this laptop has no `happy-dom`. Taken from CI on the exact head; the file is untouched by this pull request.
- The full suite: CI only. I ran: `privacy-wo11` (8), the two pinned release tests (20), `consent` (23), `consent-old-version-183` (7), `email-fixes-183` (6), `join-gaps` (12), `id-invite` (10), `id-invite-audit2` (10), all pass on head. `verify.test.ts` shows 2 failures on this laptop on head AND on base (the test sign-ins), so that is this machine, not the pull request; it passes in CI.
- No live site, no real browser, no deploy. The ID-game winner card in `z.js` was read, not driven.
- What happens if the new `z.js` reaches phones before the new server (the old server would answer "Please write your name" to an ID-game winner). Deploy order is outside this pull request.
- Whether the previous organizer screens (`zc.js`) are what a Host sees today on the live site; taken from `zc-mode.js` only.
- The private 21 Dec audit text for AUD-HSE-01, -02, -06 was not read; judged from the tracker rows and the code places they name.
- Harnesses outside CI that create a game without the setting (`tools/sim`, `tools/livetest`, `tests/e2e/lib`): not run. They join by number, which the server still accepts in an ID game, so they probably still work; the report and prize checks inside them may not.
- TEST-HOUSIE-4MODES steps outside this repository: not looked at.
- Local runs used an existing `node_modules` folder of another checkout through a folder link (no install); the `@noble` packages match the lock file, `libphonenumber-js` is one patch version newer. The links were removed afterwards.
- Left behind: `C:\work\p1-snap\aud88` on the partner laptop (three checkouts with folder links into `tambola-master`'s `node_modules`); could not be cleaned because the laptop went offline.

Auditor's scratch files (not in any repository): `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\a88\` (`zz-audit88.test.ts`, `zz-audit88b.test.ts`, `zz-audit88c.test.ts`, `mut.py`, `mut-results.txt`, `obs-head.log`, `obs-base.log`, `l-obsb-*.log`, `l-obsc-*.log`).


---

# Round 2 audit on 67e5b9f4

AUDIT ROUND 2: PASS 67e5b9f4d4f23cd57c7933862b5598f6cb1fbb39
Head audited: 67e5b9f4d4f23cd57c7933862b5598f6cb1fbb39 (independent session, 24 Dec 2026)

Pull request 88, now version 1.17.21, cache ct-game-v57. Base master c8a2b986d5417fa909050ad996c4f996f2e5a8ff (PR 89, 1.17.20, merged into the branch; c8a2b986 is the merge base). The round 1 head 0f410d8e is an ancestor of the new head: no force-push. Read-only: nothing pushed, merged, commented or deployed.

Counts: Critical 0, Major 0, Medium 2 (both carried from round 1 and left for the owner; neither blocks a merge), Minor 8.

One line: the round 1 Major is fixed and proved by my own probe; the move is one batch; ID-game outputs show the ticket and the ID. What remains is owner wording and one owner decision, which matter before a deploy, not before a merge.

## Critical

None.

## Major

None. MAJ-1 of round 1 is fixed (see point 1).

## Medium (carried, for the owner)

### R2-MED-A (was MED-3). Three lines promise that an ID is deleted within 24 hours; a winner's ID is kept 365 days

- Unchanged by this pull request, as agreed: `apps/web/public/z.js:230`, `apps/web/public/zc.js:545-546`, `apps/web/public/pack/zc-flow.js:484,486` (`pack/` is not in the diff; the two other files are changed elsewhere only).
- Listed in the pull request as owner question 6 with DRAFT 5.
- Merge or deploy: does NOT block a merge (the same lines and the same kept ID are on master today; merging changes nothing a participant reads). It SHOULD be settled before the deploy of 1.17.21, because 1.17.21 is the release that states the 365-day ID record as the design and makes ID the default for every new game, so more people will read a promise that is not kept for winners.

### R2-MED-B (was MED-5). An ID game still accepts a name and a mobile number sent by a non-standard client

- Unchanged by this pull request (`apps/edge/src/worker.ts` join route is not in the diff except the one create-route line). Same on master.
- Listed as owner question 5 with two options.
- Merge or deploy: blocks neither. It is not made worse: the page of an ID game asks for the ID only, the data goes with the participants within 24 hours, and the kept prize record of such a winner holds no name and no number (ticket number only). It is an owner decision for a later release.

## Minor

1. `apps/web/public/zsw.js:10`: after the merge the cache comment carries the history twice (v55 to v46, "Bump when...", then v56 to v46 again). Comment only; the cache name and the file list are correct; `node --check` passes.
2. `apps/edge/src/worker.ts:1729`: the comment on the create route still says "(WO-11, 1.17.20)". Every other code note was moved to 1.17.21 by the merge commit.
3. `docs/KNOWLEDGE/05-OPEN-ITEMS.md` lists four open items for 1.17.21; the pull request has six owner questions (5 and 6, the two Mediums above, are not in the file).
4. Test gaps left (3 of 18 of my changes not caught by the new file): the older console prize list in `zc.js` (no page test, the builder says so; I ran its own code with stubs, result below), the rewrite of the first copy and change list on an ID-game confirm, and the lucky-draw lines of the saved log.
5. Wording left as it was: the report prints the ID under the column heading "Name" and "(no name)" for a winner with no ID (`report-layout.ts:109-110`, unchanged); the note under the older console prize list still says "each winner confirms their name and mobile number" for every game (`zc.js:1183`); the ID-game winner card is still a heading and a button (DRAFT 6, owner question 6).
6. Each move rewrites the saved log's whole prize list from its own read of the winners record. Two moves of two DIFFERENT prizes in the same instant could in theory save a list that misses the other move; I could not make it happen in the test database (both lines were right). The change note is keyed by the millisecond, so moves in the same millisecond keep one note. "Nobody" still cannot be undone.
7. `privacy-wo11.test.ts:2` says each test fails on 1.17.19. On master (c8a2b986) with the one missing import taken out: 11 fail, 4 pass (my run). The builder did not run the 8 new tests against the base; I did.
8. `releases.json` 1.17.21 has `"commit": "unverified"` (allowed; to be filled at merge).

## The seven points asked

(1) MAJ-1, fixed. My round 1 probe again, through the real scheduled pass (game ends, report mail sent, log saved naming ticket 1, then the organizer moves the prize to ticket 2):
- winners record: `seat 2, idx 7, at_ms kept, src organizer`
- `GET /api/z/<id>/gamelog`: `saved: true`, ticket 2, call number 8, time kept
- live report: ticket 2, call number 8; the log inside the report: ticket 2
- only the `prizes` key of the saved log changed; the join lines were kept (2 before, 2 after)
- a later pass leaves it right
- after the 24-hour deletion: a move to another ticket is refused (409, the claims are gone), "nobody" works and the saved log keeps its join lines.
Code: `winners.ts` `moveStatements` (reads the saved log, replaces `prizes` and `lucky` from `gamelog.ts` `prizeLinesOf`, the same function the full build uses).

(2) MED-1, fixed. One `DB.batch` (`winners.ts`, end of `overridePrize`). I forced a failure on each of five statements in turn (winners insert, winners delete, prize insert, note insert, saved-log update): every time the call answered 503 and prize rows, winners row, note count and saved log were unchanged; the retry answered 200 with `idx 7` and the time kept and the saved log right. Three moves of one prize at once: one winners row, one prize row. Ten in a row: one row. Shared prize, non-claimant (409), "nobody": correct. A prize with no winners row to copy from takes the number the new ticket claimed at and its call time. With the batch replaced by one-by-one writes the builder's test fails (my change R1), so the test does check it. The all-or-nothing behaviour of a real D1 batch is the platform's; the test database stand-in (`apps/edge/test/d1-sqlite.ts`) was changed to behave the same way, and the whole suite passes with it in CI.

(3) MED-2, fixed. ID game, listed person wins: the report winner is `seat 1, name "E1", phone null` (was an empty name); after a move it is `seat 2, "E2"`; "Listed Person" appears nowhere in the report's prize part. Older console list, its own code run with stubs: ID game with ID "Ticket 7 · E1"; ID game without ID "Ticket 7"; hidden-names mode "Ticket 7"; mobile game unchanged ("Asha · number"). An ID-game confirm now also rewrites the first copy and clears the change list (`orig` = ID only, `trail` null in my run, with a name and number sent anyway).

(4) MED-3 and MED-5: unchanged by this pull request, listed as owner questions 6 and 5 with drafts or options. Neither blocks a merge. MED-3 should be answered before the deploy; MED-5 blocks neither. See the two Mediums above.

(5) MED-4 and the Minors of round 1.
- Tests: the new file has 15 tests, all pass on the head (my run). My 18 changes: 15 caught (not one batch; saved log not refreshed; winners row not moved; old rows not deleted; number lost; both check-in evidence cases; report column; prize row keeping the name; confirm asking a name; default back to mobile; mail with an attachment; `z.js` sending name and number; `z.js` showing the boxes; an older game read as ID). 3 not caught: Minor 4.
- The older-game case is now tested for real; "no attachment" is now checked on the sent mail (`attachments: []`), not on source text; the `z.js` winner card is tested by running its own code.
- The shared wrapper still sends "mobile" for older tests, by design and stated.
- Round 1 Minors: 1 (date) now 2026-12-24 everywhere; 2 (CHANGELOG wording on AUD-HSE-02) fixed; 3 (wrong file name in a comment) fixed; 4 (first copy kept the name) fixed; 5 (empty winner card) left for the owner, DRAFT 6; 6 (header overstated the note) fixed, the header now says the note is not shown anywhere yet, and DRAFT 1 no longer promises it; 7 (docs/flow default) fixed; 8 ("commit": "unverified") stays until merge.

(6) The merge of master. `CHANGELOG.md`: 1.17.21 (2026-12-24) above 1.17.20 (2026-12-23, WO-10). `releases.json`: 1.17.21 on top, 1.17.20 next. `package.json` 1.17.21. `05-OPEN-ITEMS.md`: the 1.17.20 section then the 1.17.21 section. Both pinned version tests say 1.17.21 and pass (15 and 5 tests, my run). Cache `ct-game-v57`. The diff of the pull request against master touches 22 files, exactly the files the pull request's own commits touch; no file that only master changed differs from master. In the files only this pull request touches, the merge commit changed nothing but the version and date labels in comments (1.17.20 to 1.17.21, 2026-12-23 to 2026-12-24). Conflict leftovers: Minor 1 and Minor 2 only.

(7) Hygiene. No switch, price, payment code, claim hold, TEST_MODE, workflow, deploy file or secret in the diff (`TEST_MODE` and `PAY_VIA_CONSOLE` appear only in CHANGELOG prose and the `zsw.js` history comment). Files that are not tests or docs (11): `consent.ts` and most of `lifecycle.ts` (comments), `lifecycle.ts` `baseData` (ID in the report), `gamelog.ts` (the prize lines moved into one shared function, same output), `winners.ts`, `worker.ts` (one import, one line), `releases.json`, `z.js`, `zc.js` (one row), `zsw.js`, `package.json`, `config.ts`. Added lines: 0 e-mail addresses, 0 phone numbers. Every added `.ts` and `.js` line checked for a comment in the middle of a line: none disables code or an assertion (the two earlier slips are fixed; `node --check` passes on `z.js`, `zc.js`, `zsw.js`). Trailer `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>` on all 6 commits. CI on the exact head (run 51470456585, head 67e5b9f4): typecheck success (443 type errors, all in tests and tools, 0 in production code); each-file success (355 files, 5198 pass, 0 fail).

## Point table (whole pull request at 67e5b9f4)

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-HSE-01 | FIX | CONFIRMED | Winners record, saved game log, live report all follow a move, also after the game; one batch; tested by behaviour. |
| AUD-HSE-02 | NEEDS-OWNER-WORDS | NEEDS OWNER | Code note right; mail sentence unchanged, DRAFT 1. |
| AUD-HSE-06 | FIX | CONFIRMED | Comments only. |
| REG-S0291 | FIX | CONFIRMED | ID-only prize record (current copy, first copy, change list); one-button confirm; report and both consoles show ticket and ID. |
| REG-S0312 | FIX | CONFIRMED | Link, no attachment, checked on the sent mail. |
| REG-S0315 | FIX | CONFIRMED | New game without the setting is an ID game; an older game stored without it stays mobile (now tested). |
| REG-S0442 | ALREADY-OK | CONFIRMED (from CI) | Guard test passes in CI; not re-derived. |
| REG-S0318 | NEEDS-OWNER-WORDS | NEEDS OWNER | Unchanged; DRAFT 3. |
| REG-S1256 | NEEDS-OWNER-WORDS | NEEDS OWNER | Unchanged; DRAFT 4. |

## Not verified (round 2)

- Run by me on this laptop (bun 1.3.14, fresh checkout under `audit-clones\tambola-88`, never from inside it, one file at a time): `privacy-wo11` (15 pass), my probe (9 tests), the 18 changes, `release-1-11-2` (15), `release-text-1-17-16` (5), `consent-old-version-183` (7), `email-fixes-183` (6), `join-gaps` (12), `id-invite` (10), `id-invite-audit2` (10), `param-journey` (2). Everything else is read from CI.
- `consent.test.ts`, `apps/web/test/no-tickbox-confirmations.test.ts` and every page test need `happy-dom`, which this laptop does not have: CI only. `apps/web/test` is not touched by this pull request.
- The partner laptop was not used. The folder `C:\work\p1-snap\aud88` from round 1 is still on it.
- No live site, no real browser, no deploy. `zc.js` and `z.js` were exercised by running their own functions with stubs, not in a page.
- A real D1 batch rolling back, and two truly simultaneous requests on D1: taken from the platform's rule and the stand-in, not measured.
- The order of deploy (new `z.js` before the new server) and the TEST-HOUSIE-4MODES steps outside this repository: as in round 1.
- Local runs used another checkout's `node_modules` through a folder link (no install); the links were removed afterwards.

Auditor's round 2 scratch files: `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\a88\` (`zz-audit88r2.test.ts`, `r2-probe.log`, `mut2.py`, `mut2-results.txt`, `zc-check.cjs`, `r2.diff`, `r2-body.md`).
