AUDIT: FAIL 3e11a2ff138b1ca3bc07cbe25ae9847b968065fe
Head audited: 3e11a2ff138b1ca3bc07cbe25ae9847b968065fe (independent session)

Repository FChecklist/corporate-home, pull request 33, branch `fix/decision-one-legal-document-2026-12-23`, base `home-bar-qa` at 231c0519c4439de8a000ce5b761755a218b5a3e0 (merge-base equals the base tip). Head confirmed with `gh pr view` before and after the work. 6 commits, no force-push event. Nothing was pushed, merged, commented, deployed or edited by this audit.

Short reason for FAIL: the build work is sound (structure, anchors, redirects, fixed owner lines, tests, release files, CI all confirmed), but the independent read-through (REG-S1331, the main job of this audit) found sentences in parts 3 and 4 that the game code does not keep. They are copied word for word from the approved Housie 1.17.0 text, so the builder did not invent them, and the builder cannot repair them without the owner's words. They still make this page, as the ONE legal document for all three games, untrue on personal data in two places. That is Major under the brief. Merging does not deploy, so nothing is live; the owner can also choose to accept the text as is, but that is an owner decision, not an audit PASS.

How the code facts were found: by reading (not running) corporate-tambola `master` cca8dd58 (1.17.19), corporate-bingo `master` 7128c2d5 (1.9.3), corporate-luckydraw `feat/luckydraw-on-engine-2026-10-31` cfee7857 (1.7.2), corporate-console `claude/master-console-complete-882589` c6db367f. Live settings (environment switches, each game's own saved settings) were not read.

## Findings

### Critical
None.

### Major

**M1. Part 3.1 and 3.2 say only an employee ID is asked for and no mobile number is taken or kept; the code of Housie and Bingo asks for more, and all three games keep a winner's confirmed name (and mobile) for 365 days. The table row that disclosed this was dropped without a note.** `terms.html` lines of `#privacy-short`, `#privacy-kept`, `#retention-table`.
- Housie (`apps/web/public/play.js:86` and `:130`; `apps/edge/src/worker.ts:1979-1982`, `:2282`; `apps/edge/src/consent-text.json` K4): the join page has a mobile-number box and a name box; the default check is `verify ?? "mobile"`; no forced ID-only switch exists in this repo (grep for one found none). The recorded consent line itself speaks of name and mobile number, and of an e-mail ID "if this game asks".
- Bingo (`apps/edge/src/idonly.ts:1-6`, `worker.ts:1767-1775`, consent K4): with the ID-only switch on, joining needs a name ("Please type your name."), a location and an ID; with it off (the code default, "Off unless set") a mobile number is taken.
- Lucky Draw (`apps/edge/src/invite-only.ts:9-20`, `worker.ts:1787-1796`): joining is by ID only. True for joining.
- All three (`apps/edge/src/winners.ts` `confirmPrize`, table `prize.pii`; Housie `report-layout.ts:73`, `lifecycle.ts:358`; Lucky Draw `apps/web/public/z.js:92`): a winner confirms a name and, optionally or by default, a mobile number for the prize hand-over; it is kept sealed for 365 days and deleted with the game (or at once if the person leaves or asks).
- The Housie 1.17.0 table had the row "Details a winner confirms to receive a prize ... 365 days". The new table does not, and the PR body's "left out" list does not mention the removal. So the one place that told a winner their name and number stay a year is gone, while 3.2 still says all participant information goes within 24 hours.
- Fix needs the owner's words (builder must not invent): either one corrected 3.1/3.2 sentence pair and the winner-details row back in the table, or the games changed to match. This is the substance behind the builder's question Q5.

**M2. Part 3.4 and the last table row describe a game report that the code does not send that way.** `terms.html` `#privacy-after`, `#retention-table`.
- "is not stored": in all three games a working copy is stored (`kv rpt/<game>`, `rptc/...`) until the 20-hour deletion, and the Organizer gets a LINK that works for 19 hours (`lifecycle.ts` `REPORT_LINK_MS`; mail subject "open it before ..."). Lucky Draw's own merged text already says "An e-mail with a link to the game report is sent" (an approved source the builder could have used).
- "It has no row for any individual participant": the Housie and Bingo report says of itself that it gives "ALL the data held about the people in this game" (names, numbers, joins; `report-layout.ts:72` Housie, `:65` Bingo; 1,500 people per PDF part).
- "sent again after 24, 36 and 72 hours" and the row "A game report held after a bounce ... last try at 72 hours": the numbers exist only as unused constants in the vendored package (`vendor/game-core/packages/core/src/retention.ts`); the app code retries mail within 24 hours (`pay.ts:272`), and participant data is gone at 20 hours, so a report holding it cannot lawfully exist at 72 hours. The row also contradicts row 1 of the same table.
- "within 3 hours": the code starts the report about 3 minutes after the end; the promise is kept, not exceeded. Fine.

### Medium

**Md1. More than one refund statement around the fixed sentence (D-06 says one sentence).** The fixed sentence is present exactly once and exact. Beside it: the heading "2.3 Credit instead of a refund" (Bingo's merged text of 24 Dec already uses the heading "2.3 Credit" only); "An approved refund is started within 7 working days to the original payment method." (adds the condition "approved" and a time promise); "Once the start time has passed, the game has started and keeps its time." (reads as a limit on "cancelled or unused"). None says "no refund" or "non-refundable" and none flatly contradicts the fixed sentence. But `tests/refund-words.mjs` was loosened to let the heading and the two 2.4 sentences pass (lines 41-51, 83), and this is not among the builder's five owner questions. Needs the owner's yes or the Bingo form.

**Md2. Retention table: "Game settings, prizes, time and the result summary, without personal details: 365 days after the game, Auto-deleted" is not what the code does.** All three games keep the settings record for ever (`gamerecord.ts:1-6`, migration `0028_game_record.sql`: "kept with the game ID for ever", "Nothing deletes it"). No personal data is in it, so the risk is low, but the sentence is a promise the code does not keep. The row "Payer details and invoices: as the law requires" matches the code (`legal.ts`: kept for ever).

**Md3. Part 5.2 "Game pages are never tracked." and 2.1 "You can build and publish a game before paying."** Lucky Draw's own merged terms (1.7.2, "Terms 2.1 true to the code") removed both sentences; Bingo's merged terms replaced the second. This page, which now speaks for all three games, keeps both. Not traced further in code; flagged because the game repos themselves withdrew them.

**Md4. Part 5.2 against 5.3 on the same page.** 5.2 says "On the public pages, the visit counter also keeps the time spent on each page" and 5.3 says "This website uses no advertising cookies, no trackers and no visit counting." A reader on the home site cannot tell which "public pages" are counted. One clause ("on the game sites") would settle it; it needs the owner's words.

**Md5. /terms and /privacy now disagree, and /privacy still calls the game notices "the full text".** /privacy is unchanged by this PR: its table has no who-played row and no payer row, says "Deleted automatically", promises a complaint is "acknowledged within 48 hours and answered within 30 days" (terms 7.1: "reply within 7 days"), says "Each game has its own full privacy notice" and "Each game's own notice is the full text", and links to the Housie sub-processor and data-processing pages. Part 3 of /terms links to /privacy as "what is kept, and for how long". The work order asked for old privacy pages to answer 301; the builder kept /privacy as a page and asks the owner (Q1). Until Q1 is answered the two pages contradict each other.

### Minor

- Mi1. 8.5 ends "If a fault in the software stops a paid game, section 2 applies." Section 2 no longer says anything about a software fault (left out, builder's Q4). Dangling pointer.
- Mi2. 5.3 ends "You can change your answer at any time with "Cookie choices"": the sentences about the cookie question were not carried over, so "your answer" has nothing to refer to.
- Mi3. 2.2 says "No GST is charged." and, two sentences later, "GST is not applicable." Both true to the owner's line; said twice. 3.2 says "tax invoices" while 2.2 says GST is not applicable.
- Mi4. Table: "Organizer details and game settings ... Deleted" (a person deletes it, by the table's own key) next to "Game settings ... Auto-deleted"; two rows for game settings with two different endings. "The organizer" in lower case in the part 9 opening and this row, "Organizer" elsewhere.
- Mi5. "New Delhi, India" stands twice, both in 1.5 (the arbitrator's seat and the courts), word for word as Housie 1.17.0 and as tracker row REG-S1336 ("seat of arbitration and courts"). The task said "only once"; it is in one clause, on this page only, on no other page, `llms.txt` or version note (test group 2 and my own grep).
- Mi6. Page `<title>`, meta description and social card still say "Terms and conditions" and "The terms in plain words"; `llms.txt:66` still says "in short". The footer of /terms still lists the Housie privacy, sub-processor, data-processing and refund-policy pages and the label "Data and privacy" (builder's Q2).
- Mi7. Second person remains in copied text: "You can build and publish", "your console", "your device", "your answer", "You won". The rule bans we/our/us and I/my; "you" is allowed, so not a breach. Noted for the owner.
- Mi8. The indemnity was left out for want of a source without "free". Lucky Draw's merged terms already carry one: "holds IT Services and ... harmless from any claim, loss or cost". The owner can approve that instead of a new draft (builder's Q3).
- Mi9. `home-bar-qa` has no branch protection, so GitHub itself names no required check; "required" is by the repo's own convention.
- Commit trailer: all 6 commits end with `Co-Authored-By: Claude Sonnet 5.5`. Nothing to record.

## Checks asked for, one by one

(a) Refund sentence: exact, once, in part 2.3. No "no refund", "non-refundable", "not returned". Extra refund statements: see Md1.

(b) D-15 table: the four owner rows are exact (participants within 24 hours; winners' record 365 days; who-played record 365 days; payer details and invoices as the law requires); the timer word is "Auto-deleted"; "erased" does not appear. Builder's Q5, judged:
- Does the page contradict itself? Read strictly, yes: 3.2 "All information about participants is deleted within 24 hours" against two 365-day rows about participants. The next sentence ("Only the winners' results, the game logs ... are kept") softens it, but "who-played record" is not named there and no sentence says what it is.
- What the 365-day record actually holds, from the code. For people who did not win: no name, no employee ID, no mobile number, no e-mail. What stays is (1) the game log, where people appear as ticket or card numbers only (Housie `gamelog.ts:1-3`; Bingo and Lucky Draw `0029_game_log.sql`: "card numbers only (no name, no mobile number)"); (2) the audit chain rows with the personal part destroyed at 20 hours (`audit.ts:10-13`); (3) counts in the settings record. The seat, person, participant and waiting rows, with the ID hash, are deleted at 20 hours (`lifecycle.ts` `erasePersonal`). For winners: the winners' row holds seat number, prize, round and time; the check-in time; and, if the winner confirmed them, the sealed name and mobile number for the prize hand-over (M1). Lucky Draw's draw result holds seat ids only.
- So option A of Q5 ("confirm the record holds no participant name or ID") is true for non-winners and not true for winners who confirmed details. The owner should decide the 3.2 sentence with that in view.

(c) "GST is not applicable": present in 2.2. Betting clause: exact in 8.1. Court seat: Mi5.

(d) Wording rules: no we/our/us, no I/my, no "Rs" (no rupee amount on the page at all), no tick box, input or Accept button inside the page body, no "seat", "player", "erased", "secure"; "free" only in "Free up to 10 people"; "game links" used; the Devanagari mark is on the page once with `lang="hi"`, `translate="no"`, class `notranslate`, and test group 4 holds it. Header, nav and footer of `terms.html` are byte-identical to the base (0 changed lines outside `<main>`).
Sentences with no word-for-word source (261 sentences checked by script against Housie 1.17.0 at 67dd26cc, the 2.6.8 /terms and /privacy): the version line; the heading "1.3 Participants never pay"; "GST is not applicable." (owner line); the two D-15 rows "The who-played record" and "Payer details and invoices" (owner lines); "Each participant has one entry in a game." and "An ID that already has an entry is not given a second one" and "the entries of the game" (seat to entry, declared); 6.2 without "and secure" (declared); the contents list. All declared by the builder; none adds a promise. Housie `master` differs from 67dd26cc only in the credit sentences that this page does not use.

(e) Anchors: every id used from outside exists. Housie `consent.js:35` uses `#terms`, `#privacy`, `#game-rules`; Bingo `pages/build.mjs:45` uses `#terms`, `#acceptable-use`, `#privacy`, `#payments`, `#processors`; Lucky Draw uses `#terms`, `#game-rules`; console `public/_redirects` and `boot.js` use `/terms` and `/terms#privacy`; home pages use `/terms`, `/terms#terms`, `/terms#privacy`, `/terms#game-rules`, `/privacy`, `/privacy#this-website`. None broken. No id is used twice.
Redirects: 16 plain lines, `from to 301`, both spellings of 8 addresses, every target an existing id; `/terms`, `/privacy`, `/` are not redirected; no rule names another host or `/version.json` (the build refuses both). No home file exists at any redirected address, and no home page, sitemap, `llms.txt` or service-worker list points at one. `sw.js` CORE still lists `/terms` and `/privacy`.

(f) Files changed (15): `.github/workflows/ci.yml`, `CHANGELOG.md`, `README.md`, `_redirects`, `docs/KNOWLEDGE.md`, `package-lock.json`, `package.json`, `sitemap.xml`, `sw.js`, `terms.html`, `tests/cases-v2.mjs`, `tests/legal-document-2026-12-24.mjs`, `tests/lib.mjs`, `tests/refund-words.mjs`, `version.json`. No price, pricing page, payment code, switch, TEST_MODE, footer, games bar, consent script or `privacy.html` change. Existing tests: `cases-v2.mjs` only follows the cache name; `refund-words.mjs` gained two pointers and one exception for `terms.html` (Md1); no assertion deleted.

(g) Release: 2.6.9 in `version.json`, `package.json`, `package-lock.json` (two places), README, `docs/KNOWLEDGE.md`, CHANGELOG (24 Dec 2026, "NOT deployed", change id CHG-HOME-20261224-001, all 13 point ids). Cache name `home-v23` in `sw.js`, `tests/cases-v2.mjs` (two places), KNOWLEDGE and CHANGELOG; no `home-v22` left outside the changelog history. Sitemap date of /terms 2026-12-24. `version.json` commit and build time are filled by the build. Not deployed.

(h) Privacy count in the diff: 6 added occurrences of ONE e-mail address, all in `terms.html` (3 links, each as link target and as link text: refund request, participant rights, Grievance Officer). It is the site's own-domain role address, already on the base /terms page and on /contact. 0 phone numbers, 0 `tel:` links. No other address. Tests and fixtures add none.

(i) Tests. RUN by me on a fresh clone at the exact head (plain Node, started from outside the clone): `legal-document-2026-12-24.mjs` 7 of 7 groups pass; on the base tree with the new test and `lib.mjs` copied in: 4 of 7 fail (document parts, redirects, test server /terms, test server 301s), 3 pass, as the builder said. Also run, all pass: `refund-words.mjs` (7 checks), `terms-2-3-sentence.mjs` (4), `audit-fails-2026-12-23.mjs` (10 groups), `visible-games.mjs` (8), `apex-redirect.mjs` (6). READ from CI only (run 51421964474, head 3e11a2ff, event pull_request, conclusion success): typecheck, build, link check, real-browser suite, the new legal-document step, refund words, audit-fails step: success; "break it" parts 1 to 6, "break it, language system", "break it and see red": success; "outside links answer (information only)": failure, a job marked `continue-on-error: true`.
Test quality: the new test reads the page and the redirect file and drives the test server; for a static page that is the code path. Each group proves it sees a planted break. It cannot tell whether a sentence is true.

(j) Trailer: correct on 6 of 6 commits.

Builder's owner questions and whether each blocks a merge:
- Q1 (/privacy stays a page): does not block by itself; see Md5.
- Q2 (label and footer links): does not block.
- Q3 (indemnity): does not block; see Mi8.
- Q4 (software fault, test payment): does not block; see Mi1.
- Q5 (who-played record and 3.2): this is M1. It blocks an audit PASS until the owner gives the sentence, or says in writing that the text stands as is.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S1323 | FIX | CONFIRMED | nine parts in order, 33 smaller parts, pinned by test group 1 |
| REG-S0494 | FIX (home part) | CONFIRMED | document holds every listed part; game links are other work orders |
| REG-S1339 | FIX (document) | CONFIRMED | heading exactly "3. Privacy and Data"; nav and footer label unchanged (Q2) |
| REG-S0907 | FIX | CONFIRMED | all anchors used by Bingo, Housie, Lucky Draw and the console exist |
| REG-S0502 | FIX | CONFIRMED | 6.1 names the four; the "Asia-Pacific region" claim not verified |
| REG-S1324 | FIX (home part) | NEEDS OWNER | 16 rules correct; /privacy kept as a page against the row's wording (Q1) |
| REG-S0466 | FIX (home /terms) | NEEDS OWNER | D-15 rows exact; page around them not true to code (M1, M2, Md2) |
| REG-S1335 | FIX | CONFIRMED | betting clause word for word in 8.1 |
| REG-S1336 | FIX | CONFIRMED | "New Delhi, India" in 1.5 only (twice there), nowhere else |
| REG-S1330 | FIX | CONFIRMED | Acts and judgments identical to Housie 1.17.0; none added |
| REG-S0500 | FIX (home part) | CONFIRMED | "GST is not applicable." in 2.2; seller and payee lines kept |
| REG-S1329 | NEEDS-OWNER-WORDS | NEEDS OWNER | correct call; an existing Lucky Draw wording is available (Mi8) |
| REG-S1331 | CANNOT (builder) | WRONG as a closed row | read-through done here: not met, see M1, M2 and the list below |

## Read-through

Part 1
- 1.3 heading "Participants never pay": builder's heading, no source; harmless.
- 1.4 "the version of this document, a fingerprint of the notice shown and the time are stored": the games store their own consent-text version (2026-11-01 in Housie), not this page's "2026-12-24". Not verified which version the console stores.
- 1.5 "seated in New Delhi, India" and "The courts in New Delhi, India": twice, one clause (Mi5).

Part 2
- 2.1 "You can build and publish a game before paying.": withdrawn in Lucky Draw's own terms (Md3).
- 2.2 "No GST is charged." then "GST is not applicable.": said twice (Mi3).
- 2.3 heading "Credit instead of a refund": a refund statement beside the fixed sentence (Md1).
- 2.3 "Once the start time has passed, the game has started and keeps its time.": limits "cancelled or unused" without saying so (Md1).
- 2.4 "An approved refund is started within 7 working days to the original payment method.": adds "approved" and a time promise; no code does this, it is a manual step (Md1).

Part 3
- 3.1 "A game is played with only an employee ID.": not true for Housie (mobile and name by default) or Bingo (name and location) (M1).
- 3.1 "No other participant details are asked for.": same (M1).
- 3.2 "No mobile number or e-mail address is taken or kept for taking part.": Housie takes a mobile number; winners' numbers kept 365 days (M1).
- 3.2 "All information about participants is deleted within 24 hours after the game.": against the 365-day rows and winners' details (M1, Q5).
- 3.2 "the tax invoices": against "GST is not applicable" (Mi3).
- 3.4 "within 3 hours after the game and is not stored": a link is sent; a copy is stored until deletion (M2).
- 3.4 "It has no row for any individual participant.": the Housie and Bingo report lists every person (M2).
- 3.4 "sent again after 24, 36 and 72 hours": not in the app code (M2).
- 3.5 "A request is answered within 7 days.": matches `PROMISE_DAYS = 7` in all three games. True.
- 3.5 "or use the game page": a rights form exists in all three (`rights.js`). True.
- 3.6 "designed to follow ... the EU General Data Protection Regulation and the California Consumer Privacy Act": a claim no code can prove; Lucky Draw words it differently. Owner to note.

Part 4
- Row "Details a winner confirms to receive a prize" of the source: missing, not declared (M1).
- Row "Game settings, prizes, time and the result summary ... Auto-deleted": kept for ever in code (Md2).
- Row "A game report held after a bounce ... last try at 72 hours": not in code; against row 1 (M2).
- Rows "Organizer details and game settings ... Deleted" and "Game settings ... Auto-deleted": overlap (Mi4).
- "The who-played record": no sentence says what it is (Q5).

Part 5
- 5.2 "On the public pages, the visit counter also keeps" against 5.3 "no visit counting" (Md4).
- 5.2 "Game pages are never tracked.": withdrawn in Lucky Draw's own terms (Md3).
- 5.2 "A Global Privacy Control signal from the browser is respected": matches `gpcOn` and `v.js` in all three. True.
- 5.3 "You can change your answer at any time": no question is mentioned before it (Mi2).

Part 6
- 6.1 "keeps the database in its Asia-Pacific region": no location setting found in the game repos; not verified.
- 6.2 "All data is encrypted in transit and at rest.": Housie's own fact sheet says names and numbers are sealed at rest; "all data" is wider than the code shows. Owner to note.

Part 7
- 7.1 "Each message gets a reply within 7 days." against /privacy "acknowledged within 48 hours and answered within 30 days" (Md5).

Part 8
- 8.5 "If a fault in the software stops a paid game, section 2 applies.": section 2 is silent on it (Mi1).
- 8.6: indemnity sentence absent, declared (Q3, Mi8).

Part 9
- 9 opening "The organizer decides the game": lower-case "organizer" (Mi4).
- 9.1 "up to 4, so a family is the participant and at most 4 more": matches the code limit of 4 in all three. True.
- 9.1 "Each participant has one entry in a game.": seat to entry, declared; meaning kept.

## Not verified

- Whether Cloudflare Pages keeps the `#part` in the Location of a 301 from `_redirects` (the test server does; Bingo's own build already relies on the same form).
- Any live site, live database, live environment switch (Bingo `ID_ONLY`, Lucky Draw `TEST_OPEN_JOIN`, each game's saved `verify` setting), real e-mail or payment. The code facts above are from reading source, not from running the games.
- The real-browser cases, typecheck, link check and the six break-it parts: read from the CI log of the exact head, not run here.
- "outside links answer (information only)" is red; I did not compare its 17 failures with the base run.
- That the legal citations (sections, case reports) are correct in law; only that they equal the Housie 1.17.0 text.
- Who receives the game report (Hosts yes, Co-hosts no), the 30-day arbitration step, and the "7 working days" refund step: no code path traced.
- What the participant rows of the audit chain keep in their `target` column after the personal part is destroyed (expected: a card or seat number; not traced).
- The console's own consent record (which document version it stores) and the invoice text "GST is not applicable" (other repos, other work orders).
- The hidden games (Tic Tac Toe, Snakes and Ladders, Luck by Chance): not on this page, not checked.

Working notes (not part of the repo): C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\home-33-notes

---

# Round 2 audit on 5c69f536

AUDIT ROUND 2: PASS 5c69f5360cffdd81920bae00abe440b800853045
Head audited: 5c69f5360cffdd81920bae00abe440b800853045 (independent session; same auditor as round 1, did not build)

Head confirmed with `gh pr view` (state OPEN, base 231c0519c4). The round 1 head 3e11a2ff is an ancestor of the new head; 2 new commits (c4ad61ee, 5c69f536); 0 force-push events. Both new commits end with `Co-Authored-By: Claude Sonnet 5.5`. Verdict is on the whole pull request (8 commits), not only the delta.

PASS means: fit to MERGE. It does not mean fit to DEPLOY. Three Medium points below must be settled before /terms goes live; they are listed under "Before a deploy".

## Findings (round 2)

### Critical
None.

### Major
None. M1 and M2 of round 1 are closed (details below).

### Medium

**R2-Md1. "A game is played with only an employee ID." (3.1) and "participants join with an employee ID only" (3.3) are the owner's rule (D-25 answer A), not yet what every game's code does.** Housie `master` still defaults to a mobile number and a name at the join page; Bingo asks name, location and ID when its switch is on. The three flat promises about data (no other details, no mobile taken or kept, everything gone in 24 hours) are removed, and the table now tells a winner what stays, so the page no longer denies anything the code keeps. What remains is a statement of how joining works that is true for Lucky Draw today and for the other two only after the D-25 work lands. Does not block a merge. Blocks a deploy until Housie and Bingo join by ID only on live, or the owner changes the sentence.

**R2-Md2 (round 1 Md5, unchanged by design). /terms and /privacy disagree.** /privacy (not touched in this PR) says a complaint is "acknowledged within 48 hours and answered within 30 days" (terms 7.1: "reply within 7 days"); says "Each game has its own full privacy notice" and "Each game's own notice is the full text"; has no who-played row, no winner-details row and no payer row; says "Deleted automatically"; links to the Housie sub-processor and data-processing pages. /terms 3.6 links to it as "what is kept, and for how long". Plain answer: this should NOT block the merge (nothing goes live, the branch only gains the document, and the owner's pending answer A already plans the 301 in the next home batch). It MUST be fixed before a deploy; see the list below.

**R2-Md3. Part 5.2 now discloses less than the game sites do.** Round 1 flagged a contradiction between the visit-counter sentence and 5.3, and the withdrawn "Game pages are never tracked." The builder removed the whole paragraph. The untrue sentence is gone, but so is the true disclosure: the game sites' visit counter keeps country, network name, browser and device type and a scrambled address form for up to a year (Housie `visits.ts:8,32`). 5.2 now says only "Navigation data is collected to improve the games." Not a false promise; a gap in a privacy notice. Needs the owner's words (for example the old sentence with "on the game sites" added). Does not block a merge.

### Minor

- R2-Mi1. Table row "Organizer details and game settings: until 365 days after the game ... Deleted": the settings record (no personal data) is kept for ever in all three games (`gamerecord.ts`). The separate settings row was removed; this older row still says settings go.
- R2-Mi2. Heading "2.4 A failed, wrong or double payment" now has one line under it (how to write in). Nothing says what happens to a failed payment. Honest, but the heading promises more than the part holds.
- R2-Mi3. CHANGELOG 2.6.9 keeps two round 1 bullets that the new bullet contradicts: "the other Housie rows (settings, audit log, speed reports, mail log, a bounced report)" and "8.6 heading drops "and Organizer's responsibility" with its sentence". The "Fixed after the independent audit" bullet is right; the two older ones are stale.
- R2-Mi4. 3.2 still says "the tax invoices" beside "GST is not applicable".
- R2-Mi5. "New Delhi, India" twice in 1.5 (arbitrator's seat and courts), as in Housie 1.17.0; nowhere else.
- R2-Mi6. Meta description and social description still read "The terms in plain words"; the footer of /terms still lists the Housie legal pages and "Data and privacy" (owner question Q2). `llms.txt` line fixed.
- R2-Mi7. Not provable from code, copied from the source: 3.6 "designed to follow" three privacy laws; 6.1 "Asia-Pacific region"; 6.2 "All data is encrypted in transit and at rest"; 3.4 "Co-hosts do not".
- R2-Mi8. `home-bar-qa` has no branch protection; "required" checks are by the repo's convention.

## The six points asked

(1) M1: closed. 3.1 is one sentence. The three sentences are gone from the page and the test now fails if any returns (`NOT_TRUE`, with a planted-break check). The row "Details a winner confirms to receive a prize | 365 days | Auto-deleted" is back and pinned in the `D15` list. 3.1, 3.2 and the table read together without contradiction: joining by ID (3.1, 3.3); "Only the winners' results, the game logs, the Organizer and Host details and the tax invoices are kept" (3.2); table: participant data within 24 hours, winners' record, winner-confirmed details and who-played record 365 days, payer and invoices as the law requires. This matches the code read in round 1 for what is KEPT. The remaining gap is the joining sentence against Housie and Bingo code (R2-Md1) and the settings row (R2-Mi1).

(2) M2: closed. 3.4 opens with "An e-mail with a link to the game report is sent to the Organizer and the Hosts within 3 hours after the game." This is the first clause of the merged Lucky Draw 1.7.2 sentence (cfee7857), exact, cut before ", and the report is not stored". "not stored", "no row for any individual participant", the 24, 36 and 72 hour resend and the bounce row are gone and banned by the test. Indemnity in 8.6: byte-for-byte the Lucky Draw 1.7.2 sentence ("The Organizer holds IT Services and ... harmless from any claim, loss or cost ..."), checked by script against the Lucky Draw file. The word "free" appears on the page once only, in "Free up to 10 people". Heading 8.6 is again "Limit of liability and Organizer's responsibility" (Housie 1.17.0).

(3) Md1: closed. Heading is "2.3 Credit" (as merged Bingo 1.9.3). "Once the start time has passed ...", "If a payment fails or is cancelled ..." and "An approved refund is started ..." are gone. The word "refund" appears once on the page, inside the fixed sentence, which is exact and present once. "credit" appears only in the two headings, the name "Moneypenny Credits", the fixed sentence and the section 8 line (kept by owner answer A). `tests/refund-words.mjs`: the `TERMS_2_4` exception and its self-check are removed; `problems()` is the 2.6.8 line again; the only additions are two entries in `POINTERS`, and pointers match a whole sentence exactly (`POINTERS.includes(s)`), so they pass the two headings and nothing longer. No commented-out assertion, no mid-line comment that disables code, in either test file.

(4) Md2: the settings row is removed (residue R2-Mi1). Md3: "You can build and publish a game before paying." and "Game pages are never tracked." removed. Md4: contradiction removed, at the cost of R2-Md3. Minors: "No GST is charged." removed (GST line now once); 8.5 pointer to section 2 removed; 5.3 "change your answer" removed; "Organizer" capitalised everywhere (0 lower-case left in the page body); page title, Open Graph and Twitter titles now "Terms, Policies and Game Rules"; `llms.txt` no longer says "in short".

(5) Md5: see R2-Md2. Merge: not blocked. Deploy: blocked until fixed.

(6) Files changed since 3e11a2ff (5): `CHANGELOG.md`, `llms.txt`, `terms.html`, `tests/legal-document-2026-12-24.mjs`, `tests/refund-words.mjs`. Whole PR: 16 files (the 15 of round 1 plus `llms.txt`). No change to `privacy.html`, `pricing.html`, games bar, consent script, site script, `_redirects` (since round 1), `sw.js` (since round 1), any switch or TEST_MODE. `terms.html` outside `<main>` differs from the base only on lines 3, 7 and 10 (the three titles); header, nav, footer and games bar are identical to the base. E-mail and phone count: the delta re-writes one line that already carried the site's published address (2 occurrences on the changed 2.4 line, same address as before); whole PR still 6 occurrences of that one address, 0 phone numbers, 0 `tel:`; no new address. Release files unchanged at 2.6.9, 24 Dec 2026, cache `home-v23`, not deployed.

Tests. RUN by me on the new head (plain Node, from outside the clone): `legal-document-2026-12-24.mjs` 7 of 7; `refund-words.mjs` 7 checks; `terms-2-3-sentence.mjs` 4; `audit-fails-2026-12-23.mjs` 10 groups; `visible-games.mjs` 8; `apex-redirect.mjs` 6: all pass. READ from CI check runs on 5c69f536: "typecheck, build, link check, tests", "break it" parts 1 to 6, "break it, language system", "break it and see red": success; "outside links answer (information only)": failure (continue-on-error job, as on the base). Wording rules re-scanned: no we/our/us, no I/my, no "Rs", no tick box, input or button in the page body, no "seat", "erased" or "secure"; the Devanagari mark is present once and its test group passes.

## Before a deploy (not before a merge)

1. Complaint reply time: one figure on both pages (/terms says 7 days; /privacy says 48 hours and 30 days), or /privacy answers 301 to /terms#privacy as in the owner's pending answer A.
2. /privacy: remove "Each game has its own full privacy notice" and "Each game's own notice is the full text", and its links to the Housie sub-processor and data-processing pages; or the 301.
3. /privacy table: add the who-played row, the winner-details row and the payer row and use "Auto-deleted"; or the 301.
4. Joining by ID only must be true on live for Housie and Bingo (D-25), or 3.1 and 3.3 get the owner's corrected words (R2-Md1).
5. Owner's sentence for the game sites' visit counter in 5.2 (R2-Md3).
6. Owner's call on the "Organizer details and game settings ... Deleted" row (R2-Mi1).
7. The game sites' legal-link changes go live only after /terms is live (work-order rule).

## Table (round 2)

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S1323 | FIX | CONFIRMED | nine parts, 33 smaller parts, unchanged ids |
| REG-S0494 | FIX (home part) | CONFIRMED | as round 1 |
| REG-S1339 | FIX (document) | CONFIRMED | heading exact; nav label is owner question Q2 |
| REG-S0907 | FIX | CONFIRMED | all outside anchors exist |
| REG-S0502 | FIX | CONFIRMED | four companies named; region claim not verified |
| REG-S1324 | FIX (home part) | NEEDS OWNER | 16 rules correct; /privacy kept as a page (owner answer pending) |
| REG-S0466 | FIX (home /terms) | CONFIRMED | D-15 rows exact, winner-details row back, untrue rows gone; R2-Mi1 open |
| REG-S1335 | FIX | CONFIRMED | betting clause exact |
| REG-S1336 | FIX | CONFIRMED | seat in 1.5 only |
| REG-S1330 | FIX | CONFIRMED | citations as Housie 1.17.0 |
| REG-S0500 | FIX (home part) | CONFIRMED | "GST is not applicable." once |
| REG-S1329 | FIX (was NEEDS-OWNER-WORDS) | CONFIRMED | indemnity from merged Lucky Draw 1.7.2, exact, no "free" |
| REG-S1331 | read-through (auditor) | NEEDS OWNER | no false promise left that I can find; three Medium points open before deploy |

## Every sentence on the page that still has no word-for-word approved source

Checked by script: 244 sentences against Housie 1.17.0 (67dd26cc), home 2.6.8 /terms and /privacy, merged Lucky Draw 1.7.2 and merged Bingo 1.9.3 terms.
1. "Version 2026-12-24, 24 December 2026." (builder's label, Housie format)
2. Heading "1.3 Participants never pay" (builder's heading; body sentence is from 2.6.8)
3. "GST is not applicable." (owner line D-18)
4. Table row "The who-played record | 365 days | Auto-deleted" (owner line D-15; no sentence says what the record is)
5. Table row "Payer details and invoices | As the law requires" (owner line D-15)
6. Table row "Details a winner confirms to receive a prize" (Housie row with the game names in brackets cut off)
7. "An e-mail with a link to the game report is sent ... within 3 hours after the game." (Lucky Draw sentence, cut before its last clause)
8. "Each participant has one entry in a game." (Housie "one seat or entry", word rule)
9. "An ID that already has an entry is not given a second one, and a full game ..." (Housie "seat", word rule)
10. "... from the public list of numbers called and the entries of the game ..." (Housie "seats", word rule)
11. 6.2 "The companies that help work under contracts that keep the data confidential." (Housie, "and secure" cut)
12. "Organizer details and game settings | Until 365 days after the game, or until the Organizer closes the account" (2.6.8 row, capital O)
13. The contents list and the numbering "5.3" and "9.4" put before two source headings.
None of these adds a promise of its own; items 4 and 12 are the ones the owner should look at.

## Not verified (round 2)

- Everything in the round 1 "Not verified" list still stands (Cloudflare keeping the `#part` in a 301, live sites and switches, browser cases read from CI only, legal correctness of citations, the console's consent version, the audit-chain `target` column).
- The pull request body after the round 2 edit was saved but not re-read line by line; the verdict rests on the diff, the files and the tests.
- I did not re-read the game repos for round 2; code facts are those of round 1 (same commits).
