AUDIT: PASS eeadda051e39713e3d28f6cad0899b96a37618c1
Head audited: eeadda051e39713e3d28f6cad0899b96a37618c1 (independent session)

Repository FChecklist/corporate-bingo, pull request 43 (WO-14, privacy and retention, version 1.9.4). Base master 7128c2d56074040ddfe4ce820675fe2854335f53 (PR 42, 1.9.3). The PR is open, 2 commits, 49 files. Head confirmed with `gh pr view` and the API before and after the work. Nothing was pushed, merged, commented or deployed by this audit.

No Critical and no Major finding. Five Medium and eight Minor findings. Three of the Medium findings need an owner answer before anything goes live (they do not block the merge of a pull request that is not deployed).

## Critical
None.

## Major
None.

## Medium

M1. Terms 4.1 now promises a record that Bingo does not keep (legal-text accuracy). `apps/web/public/terms.html` line 34 (the file is one line), section 4.1: new row "The who-played record | 365 days | Auto-deleted".
- The text equals the owner's D-15 table (participants 24 hours; winners and who-played record 365 days; payer details and invoices as the law requires). That part is CONFIRMED.
- It is NOT true for Bingo. The code keeps no who-played record after the 24-hour deletion: `apps/edge/src/lifecycle.ts` lines 4 to 6 (every participant's name, number, seat, invite record and card link is deleted; only the organizer, host and co-host details and the winners record remain) and the builder's own new line in `docs/RETENTION.md` line 5 ("Bingo keeps no separate who-played record after the 24-hour deletion").
- The same document now reads two ways: section 3.2 says "All information about participants is auto-deleted within 24 hours after the game" and "Only the winners' results, the game logs, the Organizer and Host details and the tax invoices are kept", while 4.1 lists a who-played record at 365 days.
- Direction of the error: the Terms state MORE retention than the code does (the code deletes sooner). No person's data is kept longer than promised. The builder disclosed it as owner question Q2 and did not hide it.
- Verdict for REG-S0466: NEEDS OWNER. The owner must choose before this page goes live: keep the row as an upper limit, word it so it does not claim a record exists, or build the record.

M2. "auto-deleted" is not yet everywhere the timer is stated. The builder's claim covers pages, join screens, console note, help and mails. These customer texts still state a timer deletion with "deleted" and are not in the builder's "not changed" list:
- `apps/web/public/zc.js` line 909, console step 10 "After the game": "deleted by <time>" for names, mobile numbers, seats and invitations (the 24-hour timer).
- `apps/web/public/pack/zc-flow.js` (the new organizer screens), three lines: "All participant information is deleted within 24 hours of the game" and "All personal information of participants is deleted within 24 hours of the game" (twice). The builder says the copied shared wording is not changed, but names only the old table, not these screen lines.
- `apps/edge/src/lifecycle.ts` line 318, the report-link message: "have been deleted (that happens within 24 hours of the game ending, as promised)".
- `apps/edge/src/cancel.ts` line 196, the mail subject and first line "Your guests' personal data has been deleted" (the body now says auto-deleted).
- 365-day timer statements: `apps/web/public/trust.html` ("then deleted automatically", "deleted after 365 days"), `apps/web/public/llms.txt` and `apps/edge/src/trust-page.ts` line 44 ("kept 365 days, then deleted"), `apps/edge/src/ai-facts.ts` lines 12 to 13.
- Disclosed and left on purpose: consent text K4 (`consent.js`, `consent-text.json`), the report PDF (`report-layout.ts`, `reportgen.js`, "permanently deleted" four times).
- No erase word is in any customer text (see the table). So REG-S0442 holds for "erase"; REG-S0434 and the "auto-deleted" half of D-15 are only partly done. The new test pins seven chosen strings, so it cannot see the places above.

M3. The change of the default is wider than the builder says, and the shared test wrapper now hides it. `apps/edge/src/worker.ts` line 1560 makes a game created without `verify` an ID game.
- The CHANGELOG and the PR body say "the console already did" send the ID. Only `apps/web/public/zc.js` line 1455 (and the settings save at line 1429) and `apps/edge/src/ai-go.ts` line 119 send it. These console paths create a game WITHOUT `verify` and so change from a mobile-number game to an ID game with this PR: `apps/web/public/pack/zc-flow.js` lines 479 and 865 (the new organizer screens, `?flow=new`), `apps/web/public/zc-flow-quick.js` line 193 (Quick start), `apps/web/public/zc.js` line 1816 ("a new game that starts with the earlier roster"). The later settings saves of those screens never send `verify`.
- For a direct API client that omits the field (auditor probe, run): the stored settings hold `verify: "id"`; a join with only a name now gets 400 "Please type your ID." (it was 200 before); an ID that is not on the list waits for the organizer (403, waiting). This is the direction D-25 asks for, and it is what makes the new screens ask for the ID. It is still a changed product flow for three console paths that the PR does not name.
- `apps/edge/test/with-terms.ts` lines 41 to 46 (new): the wrapper that almost every older test calls now adds `verify: "mobile"` to every create request that has none. It is noted in the CHANGELOG but not in the PR body. Effect measured by the auditor: 60 wrapper-using test files rerun one at a time, with the wrapper 1269 pass 0 fail, with only that injected line switched off 935 pass 334 fail in 41 files. So the older suite keeps testing mobile-number games, which the new screens and an API client no longer create by default. Only two new tests (`privacy-wo14.test.ts` lines 44 to 56) run the real default. No test runs the new screens, Quick start or the earlier-roster path against an ID game.
- Games stored before the change: CONFIRMED safe by reading and by probe. The default is applied only at creation; every reader (`people.ts` line 103 `verifyOf`, `worker.ts` lines 117, 215, 2043, `gamerecord.ts` line 27) still treats a stored game without `verify` as a mobile-number game; a probe with the settings column emptied showed `verify: mobile` and a name-only join at 200.

M4. "Never asked, never kept" (D-25) is enforced only in part.
- With the live setting (`ID_ONLY` off) an ID game, which is now the default, still stores a name and a mobile number if a request sends them. Auditor probe on the head: an unlisted ID sent with a name and a number left both in the sealed waiting record. The standard join screen for an ID game shows one box (the ID) and sends neither, so only a non-standard client does this. Not new in this PR and not made worse. The "a name sent anyway is not kept" line is true only with `ID_ONLY` on, as the builder states.
- With `ID_ONLY` on, a guest still adds family members by name (`apps/edge/src/people.ts` line 316 onward; `apps/edge/test/id-only.test.ts` lines 76 to 93). Those names are kept until the 24-hour deletion. Not changed by this PR and not disclosed.
- With `ID_ONLY` on, `apps/edge/src/worker.ts` lines 1819 to 1820 still keep a name sent by the first phone that opens a card that already exists without a device (for example after the organizer frees a card for a new phone), when the stored record has no name. Read, not run.
- Nothing in the join route writes a log line, an audit row or a mail (read: `worker.ts` lines 1739 to 1891). No e-mail address is read by the join route.

M5. The location that ID-only joining still asks for is personal data. `apps/web/public/z.js` line 137 ("Your location", free text, up to 60 characters), `apps/edge/src/worker.ts` lines 1774 to 1775 (required for an unlisted ID), `apps/edge/src/idonly.ts` line 11 (`cleanPlace`: 2 to 60 characters, control and markup characters removed).
- It is a place the person types (an office or a city). It is stored sealed with the ID in the waiting record and the participant record, shown to the approver in "People asking to join" (`people.ts` line 546), and copied into a winner's prize record (`id-only.test.ts` line 74), so for a winner it stays 365 days with the winners record.
- Tied to an ID and, for a winner, to a name, it is personal data of low sensitivity. It is not a name, a mobile number or an e-mail address, so the new screen line is true, but Terms 3.1 says "A game is played with only an employee ID. No other participant details are asked for." It is not in the report. `ID_ONLY` is off live. Builder's owner question Q3; the owner should know the 365-day copy for winners when answering.

## Minor

m1. The key scoping of the new sweep is correct in the code but not pinned by the test. `apps/edge/src/worker.ts` line 2299. Mutation M2 (the `k LIKE 'wlim/%'` condition removed) and mutation M3 (`<` changed to `<=`) both pass `privacy-wo14.test.ts`. The one "unrelated/key" fixture cannot show a wrong scope and there is no key dated exactly two days back.

m2. The first run of the new sweep deletes the whole backlog of counters in one statement with no row limit, and each later run scans the `kv` table for the prefix (`worker.ts` line 2299). If the statement fails, `safe()` swallows it, nothing is logged, and it is tried again on the next run. Size of the live backlog is not known.

m3. `apps/web/public/terms.html` changed in three places, not only 4.1 and the footer: section 3.2 "deleted" became "auto-deleted" (one word). It is in scope of D-15 and the PR body names it, but the task summary said only 4.1. The vendored wording marks this sentence as the owner's own (`vendor/game-core/packages/wording/src/documents.ts` line 37), and the page now differs from that copy.

m4. `TERMS_VERSION` is unchanged although the Terms text changed (3.2 and two rows of 4.1). Disclosed. A person who agreed to this Terms version before 1.9.4 agreed to a different retention table under the same version label.

m5. The third cell of the new payer row, "Billing records are kept as the law requires.", is wording the D-15 table does not give. The builder says it is the row of the home legal document (WO-06); the same row text is in the home clone's `terms.html`. Not checked against an owner-approved source.

m6. The owner's fifth invite line in the console ("The list and all IDs are deleted within 24 hours after the game ends.") is under a comment that says "the owner's, word for word: do not reword them" (`apps/web/public/zc.js` lines 279 to 281). It now says "auto-deleted" and the two tests that pin the owner's words were changed to match (`apps/web/test/console-voice.test.ts` line 45, `apps/web/test/id-invite-pages.test.ts` line 21). In line with D-15; the owner should know one of the five lines moved.

m7. Work order WO-14 notes say "Bingo report still holds participant name and mobile per an older note: check and remove under D-25". The builder checked and did not remove; it is owner question Q4. Confirmed still present and not made worse: `apps/edge/src/report-layout.ts` lines 205 to 206 (a row per participant: seat, name, mobile, joined, late, role, invited by, on the list), line 185 (the invite tree with name and mobile), lines 100 to 101 and 115 (winners with name and mobile). The report files are not in the diff. The report mail still says the report holds "the name and mobile number of every participant" (`lifecycle.ts` line 288). Terms 3.4 still describes a mailed report within 3 hours to the Organizer and the Hosts with bounce retries; the code mails a link to the organizer about 3 minutes after the end (REG-S0426, NEEDS-OWNER-WORDS, correct).

m8. The new test file cannot be loaded on the base as written (it imports `NEW_GAME_VERIFY`, which the base does not export), so the builder's "8 fail 3 pass on the base" needs that import softened. With that one line softened in the auditor's base copy the result is exactly 8 fail 3 pass. Three assertions are source-text checks only (the z.js form slice, the `lifecycle.ts` regular expressions, the RETENTION.md row); they are named WEAK below where it matters.

## Points

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-BNG-03 | FIX | CONFIRMED | `worker.ts` line 2299 deletes only keys that begin `wlim/` and whose date part is older than two days; the counter key holds the date and only today's key is ever read (`worker.ts` lines 402 to 422), so the daily limit is not weakened; runs from `purgeOld` (the scheduled job and the first organizer request of a day); a failure is swallowed and retried. Test fails on base, passes on head; mutations M1 and M4 caught. Scope and boundary not pinned (m1). |
| REG-S0424 | FIX | CONFIRMED | New game without `verify` stores `verify: "id"`; with `ID_ONLY` on no name is asked and a name sent by an unlisted or a listed ID is not kept (run); the name box is gone from the ID-only form; stored games keep their meaning (read and probe). Gaps in M3, M4, M5. Mutations M5, M6, M7, M13 caught. `ID_ONLY` itself is not changed and is not set in any wrangler file. |
| REG-S0466 | FIX | NEEDS OWNER | The table text equals the owner's D-15 table (test passes; mutations M8, M9 caught), but the who-played row is not true for Bingo (M1). |
| REG-S0434 | FIX | WEAK TEST | The seven pinned texts say "auto-deleted" (mutations M10, M12 caught); other timer statements still say "deleted" (M2). |
| REG-S0442 | FIX | CONFIRMED | No erase word in the visible text of 42 pages and text files (auditor's own scan) or in any customer string; the hits in scripts are element ids, action codes and comments, and the buttons say "Delete". The page scan test is new and was already true on the base (mutation M11 caught). |
| REG-S0426 | NEEDS-OWNER-WORDS | CONFIRMED | No code change; 3 minutes, link, no attachment, 19 hours pinned; the Terms 3.4 draft is in the PR body and not applied. |

## What was checked, by the letters of the task

(a) See AUD-BNG-03 above. The statement cannot delete games, winners, invoices or any other key: it is one `DELETE FROM kv` with the `wlim/` prefix and touches no other table. A route name holds no "/", so the date is read from the right place (routes are the four fixed names claims, vote, over, funnel).

(b) See REG-S0424, M3, M4, M5.

(c) See M1.

(d) See M2 and REG-S0442.

(e) See m7.

(f) Release files agree at 1.9.4 dated 2026-12-24: `version.json` (also `releasedAtIST`), `package.json`, `apps/edge/package.json`, `apps/edge/src/releases.json` (top entry, commit "unverified"), `CHANGELOG.md`, `KNOWLEDGE.md`, `apps/edge/src/site-shell.gen.ts`, saved-game key `cb-game-v46` in `zsw.js` and `autoupdate.js`. All six point ids are listed. All say not deployed. Footer line: 22 of 39 pages carry a version line, all 22 are at 1.9.4, none is left at 1.9.3. Word-by-word diff of every page: the only change on 21 of them is "1.9.3," to "1.9.4," and "23" to "24"; `guide.html` also has one "deleted" to "auto-deleted"; `terms.html` has the footer, the one word in 3.2, the new who-played row and the payer row in place of the Billing row. `privacy.html` and `refund-policy.html`: footer only.

(g) No switch, price, payment code or secret is touched. `CLAIM_HOLD`, `PAY_VIA_CONSOLE`, `TEST_MODE`, `SEND_ENABLED`, `DEMO_GAME`, `RAZORPAY` appear in the diff only in CHANGELOG and KNOWLEDGE prose. No wrangler file, workflow file or billing package is in the diff. Non-test, non-doc files changed (33): `apps/edge/package.json`, `package.json`, `version.json`, `apps/edge/src/cancel.ts`, `idonly.ts`, `lifecycle.ts`, `releases.json`, `site-shell.gen.ts`, `worker.ts`; `apps/web/public/autoupdate.js`, `guide.js`, `z.js`, `zc.js`, `zsw.js`; and the 22 pages 404, about, brochure, contact, dpa, guide, helpdesk, how-it-works, index, legal-position, legal, offline, organizer-guide, partner-terms, partner, pricing, privacy, refund-policy, signin, subprocessors, terms, trust. Docs: `CHANGELOG.md`, `KNOWLEDGE.md`, `docs/RETENTION.md`, `config/SECRETS_NAMES.md` (one description line for `ID_ONLY`; names only). Tests: 9 changed, 1 new.

(h) No e-mail address and no phone number is added in any of the 49 files (occurrence counts before and after are equal in every file; the only new number-like matches are the date 2026-12-24). `terms.html`: 5 address matches before and 5 after, the same set; the same set of number-like matches.

(i) Mid-line `//`: 194 added code lines scanned and the changed test lines read. Every `//` on a changed line follows a complete statement and is prose only. None switches off code or an assertion.

(j) Run by the auditor on this laptop with bun 1.3.14, one process at a time, on fresh clones under `audit-clones` (`bingo-43` head, `bingo-43-base`, `bingo-43-mut`), started from outside the clones with absolute paths. No install: the packages were linked from an existing local folder with the versions in `bun.lock`.
- `apps/edge/test/privacy-wo14.test.ts` on the head: 11 pass, 0 fail. On the base (import softened, m8): 8 fail, 3 pass.
- Changed and related tests on the head: edge `bingo-1-8-3` 15 pass, `cancel` 29, `consent` 24, `id-only` 7, `retention` 6, `privacy` 25, `terms` 14; web `bingo-1-8-3` 4, `console-voice` 26, `id-invite-pages` 6. All 0 fail.
- Thirteen mutations on a fresh copy, each against the new test file: 11 caught (M1 sweep deletes every counter, M4 sweep removed, M5 default back to mobile, M6 name kept again, M7 name required again, M8 who-played row 24 hours, M9 old Billing row back, M10 "deleted" on the join form, M11 a page gains "erased", M12 mail says "permanently deleted", M13 name box back), 2 not caught (M2 prefix removed, M3 `<` to `<=`).
- Read from CI, not run here: run 51423591827 on the exact head, event pull_request, jobs typecheck, each-file and zgame-source all success; the each-file log ends "files=199 pass=2696 fail=0". The branch has no required-check rule (master is not protected), so all three are optional by rule; all three are green.

(k) Commit trailers: 2 of 2 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

Not found: no "I / my" in console text, no "Rs", no new tick box or Accept button, no street, city, state or pin added, no secret, no force-push sign (2 commits on top of the base), no deleted test. Assertions changed in older tests: `id-only.test.ts` drops the "Please type your name." case and checks the name is empty (intended); `cancel.test.ts` "permanently deleted on" to "auto-deleted on"; `consent.test.ts` creates with `verify: "mobile"`; the two owner-word pins (m6); the version pins.

## Not verified
- No live site, live database, real e-mail, real payment or real browser was used. The join screens were checked by source and by the server tests only.
- The full suite was not run here; the 199-file result is from CI. The auditor's with and without comparison covers the 60 wrapper-using files that showed a difference in a first pass, not all 199.
- The size of the live `wlim/` backlog and whether the first sweep finishes within the database limits (m2).
- `worker.ts` lines 1819 to 1820 (M4, third point) were read, not run.
- Whether "Billing records are kept as the law requires." is owner-approved wording (m5), and whether the owner's table means the who-played row to apply to Bingo (M1).
- The audit log's own content for join events beyond reading that the join route makes no audit call.
- The built `reportgen.js` was not rebuilt; it is not in the diff.
- The registry rows (VERSIONS.csv, releases.csv) and the database version row are not part of this pull request and were not checked.
