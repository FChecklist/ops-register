AUDIT: PASS 0d3f07fe828dd037086b338032d2b1436a32dffe
Head audited: 0d3f07fe828dd037086b338032d2b1436a32dffe (independent session)

Repo FChecklist/corporate-tambola (Housie), pull request 87 "Housie 1.17.19: no tick wording left; stronger no-tickbox guard; server reload text", branch fix/tickbox-followup-2026-12-23-housie. State OPEN, mergeable, merge state "clean". Head confirmed with the GitHub API (pulls/87 head.sha). Merge base 6b6455e23c (PR 85); master is now 327dd28ef1 (PR 86).

Method. A fresh clone of the head in a new empty folder; the whole diff read (14 files, +455 / -85); my own searches of the source; the changed and new tests, 33 mutations and the whole each-file suite run on the partner laptop (bun 1.4.4) in fresh copies under C:\work\p1-snap\aud87 (one process at a time), never in the audited clone. Nothing was pushed, merged, commented, deployed or edited in any repository. Nothing was installed on this laptop.

Counts: Critical 0, Major 0, Medium 0, Minor 9. Owner questions 2 (the builder's), plus 1 note for the owner.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
None.

### Minor
1. Guard limits that still let a confirmation through (apps/web/test/no-tickbox-confirmations.test.ts). I proved each one by a temporary change in a fresh copy; the guard stayed green (15 pass, 0 fail) on all seven:
   - G01, line 131 and 169: a type built from pieces (`i.type = "check" + "box"`) is not seen. The scan needs the whole word "checkbox".
   - G02: a single required radio button used as a confirmation is not seen (the scan knows only checkbox and switch).
   - G06: a home-made box (`<div class="tickbox" aria-checked="false">` with no role) is not seen.
   - G07: an existing listed CHOICE box given a confirming label without agree words (for example "Yes, delete the old list" on the `id="clonepeople"` box) passes. The allow-list fixes the number of boxes (15) and one marker each, not what a box is used for.
   - G03, lines 223-225 and 291-294: a NEW drawn text that repeats an allow-listed sentence (for example "Tick this for a staff-only game" in zc.js) passes. The "never drawn" proof is only "the string "emp" appears once in zc.js"; it does not follow where a new copy of the sentence is used.
   - G05, line 206: hyphen forms ("tick-box", "tick-mark") are not matched, because the pattern refuses a "-" after "tick" to skip CSS names.
   - G04, lines 359 and 387-400: the happy-dom tests wait about 60 ms after each press, so a request sent by a timer 500 ms after the sheet opens was not noticed. They record only non-GET `fetch` calls (console.js and common.js use no XMLHttpRequest and no sendBeacon; the WebSocket stub's send is not recorded, it is used only for "talk").
   These are limits of a source scan, not live faults: none of the seven shapes exists in the site today (my own search). Everything the first audit named as missed is now caught (see the mutation table).
2. The guard scans only apps/web/public. Server texts are outside it. Two live server answers still say "Please tick the box to continue." (apps/edge/src/worker.ts:1165 and 1176, the Co-host role gate; this is the builder's owner question 1) and the legacy local dev server still says "Please tick the consent box." four times (apps/server/src/index.ts:523, 535, 578, 596; docs/dev/02-FILE-MAP.md calls it LEGACY, not the deployed Worker). The builder did not mention the four legacy lines. The title "no tick wording left" is therefore true for the shipped pages and for consent.ts, not for every text in the repo.
3. apps/edge/src/consent.ts is shared by the two payment routes (apps/edge/src/pay.ts:650 and 726, kind K3). pay.ts itself is unchanged, the K3 sentence is unchanged and what is recorded is unchanged, but the refusal sentence a pay request without the notice payload receives is now the new one too. This is what the change intends (the new test covers K3) and the status and code are the same; it is listed so "payment not touched" is read correctly: the file and the consent are untouched, the refusal wording on those two routes changed with all the others.
4. apps/edge/test/consent-reload-message.test.ts:36: "what is recorded does not change" is pinned there by a source-line match, which is weak on its own. It is covered properly elsewhere: apps/edge/test/consent.test.ts reads the stored row back from the database (my mutation E05, a different stored version, failed 5 tests, 4 of them database read-backs).
5. Stale comments in a file this PR changed: apps/edge/src/consent.ts:1-2 still say "A person ticks a box that is never ticked in advance; the page keeps its button disabled until every box of that point is ticked", and line 47 "the person DID tick". No behaviour effect.
6. Documents not updated for the new sentence: docs/flow/01-join-verify-approval.md (2 places, rows R-02 and N-03), docs/flow/02-roles-console-permissions.md (6), docs/flow/04-use-case-dimensions-and-oracle.md (1), docs/flow/04-use-case-oracle.json (1) and docs/_client_messages.json (1) still give "Please tick the box to continue." as the missing-consent answer. No test reads them (only docs/flow/04-count-cases.mjs, not in CI). They were already behind (none has the older "out of date ... Sorry for the trouble." sentence either).
7. Simulation scripts outside CI still look for the old words: tools/sim2/scenarios/matrix/gen-organizer.mjs:561, 634 and 702 expect /tick the box/ for a request with `consent: { v: "old" }`. Those three already could not match before this PR (an old version gets the "out of date ... Sorry for the trouble." answer since 1.8.3); line 540 (Co-host gate) still matches. tools/sim2/crowd.ts:14 has a stale comment. Not run here.
8. Stale comments from the first audit's Minor 4 remain in files this PR touched or sits beside: pack/zc-flow.js:714, 742, 757 ("keeps btn disabled until every box is ticked", "Publish waits for the ticks"), z.js:1124, google.js:49, zc.js:1723 and 1883, helpdesk-approve.js:2. Comments only; the guard drops comments on purpose.
9. apps/edge/src/releases.json:5 `"commit": "unverified"` (the repo's own convention, same as the entries below). Branch master has no GitHub branch protection (API: "Branch not protected"), so the two checks are required by team rule only.

## The nine checks asked for

(a) The server sentence. apps/edge/src/consent.ts:41 and 51. The sentence is exactly `This page is out of date. Please reload it and try again.` (57 characters, two sentences, full stop at the end, no trailing space); the test compares it with toEqual and toBe. The diff of consent.ts is 7 lines: one new exported constant, three comment lines, and the `error:` value of the last return. Status 400, code "consent-required", the fields kind and version, the stale branch (with its own longer sentence and `stale: true`), the accept rule on line 46, and recordConsent / consentStatement / consentFromSeat / hasConsent are byte-for-byte unchanged. Mutations E01 to E05 (old sentence, status 403, another code, one character dropped, another stored version) each failed 5 to 9 tests.
   Clients that read the answer:
   - apps/web/public/site.js:207-208 (sign-in) reads only `x.code === "consent-required"` and the status; the first press of a new e-mail still opens the K2 note and clears the error. Works as before.
   - apps/web/public/z.js:228 shows a "Reload this page" button when the message contains "out of date"; the new sentence now gets that button too (the CHANGELOG says so).
   - apps/web/public/guide.js:144 matches "This page is out of date" and shows its reload card; line 145 keeps the old words as a key, still needed for the Co-host gate answer.
   - apps/web/public/google.js:49-50 never sends a sign-up without the payload ("Please press the button again."), so it does not meet this answer.
   - apps/edge/src/console-bridge/* (6 files): no use of the code, the sentence or consentMissing.
   - apps/edge/src/helpdesk.ts:293 has its own "Please tap Allow to agree." answer, unchanged.
   - The 14 callers of consentMissing (hostsetup.ts:124; pay.ts:650, 726; people.ts:267; worker.ts:1171, 1207, 1258, 1273, 1401, 1942, 1983, 2297, 2320, 2474) only return the Response or test whether there is one; none reads its text.
   No client matches the old words, so nothing breaks.

(b) The guard under mutation. See the table below: 21 of 21 "put it back" changes failed the guard, including all the forms the first audit said the old test missed (a second box on a long allowed line, unquoted type=checkbox, role switch and role checkbox, a type set through a variable, "tick the two boxes", "tick the agreement", upper and lower case agree words, Accept button). Seven deliberate evasions passed (Minor 1). The guard returned to 15 pass after every change; the fresh copy ended with a clean `git status`.

(c) Remaining "tick" wording shown to a person. My own search of every .js, .html, .ts and .json under apps/web/public (vendor excluded), apps/edge/src, apps/cron and packages (89 and 143 raw hits, each read):
   - Shipped pages: every shown text is about a listed CHOICE box (pick people, pick prizes, guests for a rehearsal, Prize given, hide names from an AI helper), the guest-kind choice buttons (zc.js:535, guide.js:222), or marking numbers on a ticket (reportgen.js, zgame.js). The rest are comments, timer names (`tick`), CSS class names and the guide's `m:` keys (server texts used only for matching).
   - zc.js:322, 347 and 390 ("Tick this for a staff-only game", "leave it unticked", "Leave the box unticked."): I traced them. HINTS, INFOTXT and INFOQA are read only by hintOf(path), iBtn(key) and openInfo(key) (zc.js:431-446), whose only callers are grp(path, ...) and bchip(path, ...) (zc.js:447, 458); nothing calls either with "emp". Never drawn: confirmed. (Builder's owner question 2.)
   - Server: worker.ts:1165 and 1176 (owner question 1); mails.ts:20, lifecycle.ts:355, ai-link.ts and ai-functions.ts speak of ticking "Prize given" or the copy-the-list choice (choices, not confirmations); apps/server legacy lines (Minor 2).
   - Is the allow-list too broad? For boxes: no. The test demands exactly 15 controls, exactly one marker inside each control's own tag or object, and each marker on exactly one control; a new box that copies an allowed marker failed 3 tests (M07). No listed box is `required` and none has `data-box` (searched). For wording: it is by sentence per file, tight enough for accidents, with the two holes in Minor 1 (G03, G07).

(d) The happy-dom console tests. They load the real console.html, common.js and console.js, replace `fetch` with a recorder and assert the recorder is empty until the confirming button, then assert the exact POST after it, so the recorder is proven to work. End game posting when the sheet opens (M14), Continue posting /start (M15) and Delete everyone posting when the sheet opens (M16) each failed the matching test. A box put back in the End game sheet also failed the behaviour test (M22). Limit: Minor 1, G04.

(e) Release files. package.json 1.17.19; apps/edge/src/releases.json top entry 1.17.19, 2026-12-23, four change lines that match the code; CHANGELOG.md has "## 1.17.19 - 2026-12-23" above 1.17.18 with the PR-standard lines; docs/KNOWLEDGE/05-OPEN-ITEMS.md has the 1.17.19 section with the two open questions; apps/edge/test/release-1-11-2.test.ts:26 and release-text-1-17-16.test.ts:17 pin 1.17.19 (both run green); apps/web/public/zsw.js:10 `CACHE = "ct-game-v55"`. The cache name is defined in that one place; no other source, test or build file names v54 or v55 (only the CHANGELOG). pages/version.mjs reads the version from releases.json. No stale "1.17.18" as a current version anywhere.

(f) Not changed (git diff master...head is empty for each): apps/edge/src/pay.ts, payfirst.ts, brand.ts, consent-text.json, worker.ts; apps/web/public/consent.js, pay.js, paykit.js, payfields.js and every .html page (legal, refund and price pages included); config/, deploy/, pages/, wrangler files. No added line names TEST_MODE, a switch, a price, the rupee sign or a refund rule (the three word hits are the CHANGELOG "Unchanged:" line, the zsw.js history comment and the K3 sentence quoted in the test allow-list). The recorded consent sentences and the Help Desk "By tapping Allow you agree" line are unchanged. See Minor 3 for the one shared effect on the pay routes.

(g) Secrets and personal data in the 455 added lines: secrets 0; e-mail addresses 1 ([fixture e-mail address], a reserved test domain, in the test fixture); phone numbers 0. One placeholder string "test-organizer-token" in the test fixture, not a secret. New on-screen text has no "I / my", no "Rs", no new use of India; the Devanagari mark is untouched.

(h) Commit trailers. All 4 commits (5b4c3a92, a2e0dfaf, 27d203d6, 0d3f07fe) end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. 0 commits with another model name. No force-push event on the PR.

(i) Tests run.
   - Partner laptop, head 0d3f07fe, each changed or new file on its own: no-tickbox-confirmations 15 pass; consent-reload-message 2 pass; consent 23 pass; email-notice-183 4 pass; release-1-11-2 15 pass; release-text-1-17-16 5 pass. 0 fail.
   - Whole each-file suite on the partner laptop: EACHFILE_RESULT
   - New tests on the old code: BASE_RESULT
   - CI on the exact head: run 51381971954, event pull_request, headSha 0d3f07fe828dd037086b338032d2b1436a32dffe, conclusion success. typecheck pass (18 s); each-file pass (13 min 50 s), log line "files=353 pass=5169 fail=0". No other check ran.

Merge with master. `git merge-tree --write-tree origin/master HEAD` gives a clean tree (exit 0). PR 86 changed tests/e2e/timetravel/10-game-integrity.test.ts, tools/load/capacity.test.ts and tools/sim/crowd.ts; this PR changes none of them (14 other files). No collision.

Other things looked for. The guard file was rewritten: the two source-pin tests for console Start and End game / Delete everyone were replaced by the three happy-dom tests (stronger); the old `id="endOk"` / `id="eaOk"` pins are covered by the control scan (M22 fails). In consent.test.ts the shared `refusal` helper now expects the new sentence, and the one Co-host gate call got its own inline assertion of the old words with the same status and code: right, because that answer comes from worker.ts, not consent.ts. In email-notice-183.test.ts only the expected sentence and the test title changed. No assertion was weakened. guide.js: the removed branch could not fire (no box has `data-box` or `required`); a tick box is skipped exactly as before. No product flow, price, seller identity or legal text changed.

## Mutation table (fresh copy C:\work\p1-snap\aud87\mut, head 0d3f07fe; each change undone before the next)

| id | temporary change | guard result |
|---|---|---|
| M01 | second box on the same long line as the allowed "Prize given" box (zc.js) | FAIL (1 test) |
| M02 | second box next to the allowed data-c="wsel" box (console.js) | FAIL (1) |
| M03 | unquoted `<input type=checkbox>` on the join page (z.js) | FAIL (1) |
| M04 | `role="switch"` in the console confirm sheet | FAIL (1) |
| M05 | type set through a variable `T = "checkbox"` (board.js) | FAIL (1) |
| M06 | `setAttribute("type", "checkbox")` (board.js) | FAIL (1) |
| M07 | new box that copies an allowed marker (data-c="sel") in the sheet | FAIL (3) |
| M08 | required box in a page (index.html) | FAIL (1) |
| M09 | box in a new script file (pack/new9.js), object form | FAIL (1) |
| M10 | help text back to "tick the two boxes and press Join" | FAIL (2) |
| M11 | "Accept" button on the join page | FAIL (1) |
| M12 | label built in code "I acknowledge the rules" | FAIL (1) |
| M13 | "Please tick the box to go on." in a page | FAIL (1) |
| M14 | End game posts as soon as the sheet opens | FAIL (1, happy-dom) |
| M15 | Continue posts /start | FAIL (1, happy-dom) |
| M16 | Delete everyone posts as soon as the sheet opens | FAIL (1, happy-dom) |
| M18 | "tick the agreement" hint back in guide.js | FAIL (2) |
| M19 | `setAttribute("role", "checkbox")` | FAIL (1) |
| M20 | `<INPUT TYPE="CHECKBOX">` in capitals | FAIL (1) |
| M21 | "UNDERSTOOD: the game ends for everyone" | FAIL (1) |
| M22 | box back in the End game sheet with "I want to end the game" | FAIL (2, scan and happy-dom) |
| G01 | type built as "check" + "box" | pass (gap) |
| G02 | lone required radio as a confirmation | pass (gap) |
| G03 | new drawn text repeating an allow-listed "never drawn" sentence | pass (gap) |
| G04 | End game posts 500 ms after the sheet opens | pass (gap) |
| G05 | "Please tick-box to confirm." | pass (gap) |
| G06 | home-made box, aria-checked, no role | pass (gap) |
| G07 | a listed CHOICE box relabelled "Yes, delete the old list" | pass (gap) |
| E01 | consent.ts: old sentence back | FAIL (9 tests in the three edge files) |
| E02 | consent.ts: status 403 | FAIL (8) |
| E03 | consent.ts: another code | FAIL (8) |
| E04 | consent.ts: final full stop dropped | FAIL (8) |
| E05 | consent.ts: another stored version | FAIL (5) |

(M17 was dropped before the run: it was a badly designed change and proved nothing.)

## Table

| point_id | builder outcome | my verdict | one-line reason |
|---|---|---|---|
| REG-S0299 console help "tick the two boxes" (audit Medium 1) | FIX | CONFIRMED | zc.js:370 reworded; exact sentence pinned; the tick-wording check fails if it returns (M10). |
| REG-S0299 guide "tick the agreement" | FIX | CONFIRMED | Dead branch removed, no behaviour change (no required box exists); M18 fails. |
| REG-S0299 guard strength (audit Medium 3) | FIX | CONFIRMED | Per-control allow-list with exact counts; 21 of 21 put-back changes fail; seven narrow evasions remain (Minor 1). |
| REG-S0299 console Start, End game, Delete everyone | FIX | CONFIRMED | Real page run in happy-dom; a send before the confirming button fails (M14, M15, M16). |
| REG-S0482 (guard only) | FIX | CONFIRMED | Any returning box fails the control count (M01 to M09). |
| REG-S0299 server "Please tick the box to continue." | FIX | CONFIRMED | Only the sentence changed; status, code, fields and record unchanged; E01 to E05 fail. |
| REG-S0299 Co-host role gate text in worker.ts | NEEDS-OWNER-WORDS | NEEDS OWNER | Separate server text, unchanged and pinned; right to ask (owner question 1). |
| REG-S0299 never-drawn "Only your employees" texts | OWNER-DECISION | NEEDS OWNER | Traced: never drawn; right to ask (owner question 2). |

## Owner questions (the builder's, not defects)
1. apps/edge/src/worker.ts:1165 and 1176: a Co-host who has not taken the role yet still gets the server answer "Please tick the box to continue." (status 400, code consent-required, kind K5). The builder drafted replacement words in the pull request and did not apply them. A: replace with owner-approved words; B: keep. In the console this answer is met by the guide card "This page needs a fresh start" (guide.js:145), so a person normally sees the card, but the sentence is still what the server sends.
2. apps/web/public/zc.js:322, 347 and 390: three texts about the old "Only your employees" box ("Tick this for a staff-only game", "leave it unticked", "Leave the box unticked."). Never drawn (confirmed). A: remove them in a later clean-up; B: reword.
Note for the owner (mine, not the builder's): apps/server/src/index.ts, the legacy local dev server, says "Please tick the consent box." four times (Minor 2). Decide with question 1 whether it matters.

## Not verified
- No real browser and no phone: the look of the reworded help line and of the Reload button for the new sentence was not seen on a screen.
- Bun version: the partner laptop has bun 1.4.4; CI uses 1.3.14. My local runs are on 1.4.4; the 1.3.14 result is CI's.
- The typecheck was not run by me; CI's typecheck pass on the exact head is relied on.
- The each-file CI log was read for its summary line and failure markers, not line by line.
- tools/sim2, tools/load-tests and tools/browser-tests scripts were read where they name the old sentence, not run.
- The builder's own six temporary breaks were not re-run as written; I ran my own 33.
- The Co-host draft words in the pull request body were not judged (owner's choice).
- The Hindi layer: lang/hi.js has no entry for the old or the new help sentence (searched); not run.
- The registry rows (ops-register) and any database version row for 1.17.19 are outside this PR and were not checked. Nothing is deployed, so no live check applies.
