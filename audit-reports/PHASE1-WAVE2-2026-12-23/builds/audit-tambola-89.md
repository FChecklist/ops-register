AUDIT: PASS 944c41bb82bd4a344b721d57f67767ac7d2ba167
Head audited: 944c41bb82bd4a344b721d57f67767ac7d2ba167 (independent session)

Repo FChecklist/corporate-tambola (Housie), pull request 89, work order WO-10 (copy and legal wording), version 1.17.20, branch fix/decision-housie-copy-legal-2026-12-23. State open, merge state "clean". Head confirmed with the GitHub API (last commit of pulls/89 and the check runs). Base master cca8dd585c101ea3831c5b60cb41d36dc618ac88 (PR 87 merged); merge base is the same commit. 4 commits, 43 files, +337 / -166.

Counts: Critical 0, Major 0, Medium 5, Minor 12. The builder's five owner questions are owner questions, not defects. Two more owner questions come out of this audit (Medium 1 and Medium 3).

Method. A fresh clone of the head in a new empty folder (audit-clones/tambola-89/head); the whole diff read word by word (the long one-line files with a word diff); my own searches of the source; the generator of the Trust page run in a fresh copy; tests and 28 mutations run in fresh copies (never in the audited clone, absolute paths, one process at a time). Nothing was pushed, merged, commented, deployed or edited in any repository. Nothing was installed.

How the tests were run (read this before relying on them). The partner laptop did not answer (7 tries over about 25 minutes: the connection opened and then timed out). This laptop has no node_modules and nothing may be installed, so I ran bun 1.3.14 here with `--no-install` and an auditor's preload file kept outside the clone (audit-clones/tambola-89-notes/shim.ts). It stands in for the external packages: sha256 and the byte helpers are exact (node:crypto); the two curve libraries, the phone-number library and happy-dom are stand-ins. The test files themselves were not changed. Tests that need a simulated browser (happy-dom) could not run here; for those I rely on CI.

## Findings by severity

### Critical
None.

### Major
None.

### Medium

1. Terms 2.3 lost a customer right that was not a refund promise. apps/web/public/terms.html:54 (one long line), section "2.3 Credit instead of a refund", first paragraph. Before: "Once the payment is made, it stays with the game as Moneypenny Credits (in the same currency, valid for 365 days) rather than being refunded. A paid game can be moved to any date within 365 days of payment, at no extra charge." After: only the owner's sentence. The second old sentence was a date rule (the same rule the builder kept in the server messages as "a date rule, not the refund rule"), and it is now gone from the legal document. The Terms no longer say anywhere that a paid game can be moved at no extra charge (searched: no "moved to", "change the date", "another date" in terms.html; 2.4 only covers a move after a software fault). The rule is still true in the product and still stated on the Trust page (fact 2), in the console and in the AI texts. The work order's task 1 says to replace "within 365 days of payment" with the sentence, so the builder followed the order to the letter; the pull request says "Terms 2.3 first paragraph" changed but does not say the move right left the Terms. Owner question: A put the date rule back in 2.3 in the words already used elsewhere ("A paid game can be moved to any day within 365 days of the payment, at no extra charge."); B leave it out.

2. A blunt "no refund" line is still in a customer download. apps/web/public/brochure.pdf (not changed here, linked from 14 served pages) still reads, extracted with pdftotext: "We do not give refunds. If you cancel a paid game before it starts, your payment stays as credit for your next game for 365 days. Unused credit lapses at the end of day 365." It also says "guest link" and uses "We". The builder disclosed "the PDFs still carry the old refund line" (owner question 1) but not that the line is the blunt one, which contradicts the second half of the owner's sentence (a wrong or double charge IS refunded in full). So the rows REG-S0499, P1-REFUND-8 and P1-REFUND-ONE are fixed for every text file but not for this PDF, and the new test cannot see it (it scans .html, .js, .txt and .ts only). organizer-manual.pdf has no refund line at all (it has "guest link" and "erased"). This should be closed (PDF rebuilt, or the brochure link taken off) before 1.17.20 is deployed, otherwise the site shows two refund promises.

3. The owner's sentence now sits beside "Unused places are not credited", and the two read as opposite. The sentence says "A cancelled or unused amount stays with the game as credit"; the next lines, unchanged, say "Unused places are not credited." (apps/edge/src/ai-facts.ts:19, so also apps/web/public/trust.html:24 and the AI facts; apps/edge/src/ai-link.ts:166; apps/web/public/site.js:108 in the test-payment text) and "Unused places are not credited once the game has started." (apps/edge/src/worker.ts:1073, AI manifest; packages/billing/src/index.ts:125, invoice page 2, the line right after the sentence). "Unused amount" (money) and "unused places" (seats of a pack that was played) are different things, but a customer can read them as the same. The builder could not change either line (no wording given) and was right to leave them, but did not flag the clash. Owner question: A keep both and add owner-approved words that say what "unused amount" means; B drop the "Unused places" lines.

4. Weak tests: five places that carry the sentence are not pinned, and two assertions cannot fail. The code is right in all of them (read line by line), so this is a test gap, not a wording fault. Proved by mutation in a fresh copy, new test file plus the related server tests:
   - apps/web/test/wo10-copy-legal-1-17-20.test.ts:62-63. `FACTS[9].say` and the cancel function's `what` are checked with `toContain(R)`, but both texts also end with the console note (FACT9_CONSOLE, CONSOLE_PAY_NOTE), which holds the same sentence since this change. Replacing the main refund line of fact 9 by "There is no refund." (M17) or removing the sentence from the cancel function (M21) left 14 pass, 0 fail. (apps/edge/test/ai-enablement.test.ts:203 would only notice that trust.html and the fact differ.)
   - The AI manual (apps/edge/src/ai-link.ts:166) and the AI manifest (apps/edge/src/worker.ts:1073): replaced by "Refunds are never given." (M14) and "Payments are non-refundable." (M15): 14 pass and 7 pass, 0 fail.
   - The credit-lapsed mail (apps/edge/src/credit.ts:191): sentence removed (M16): 14 pass and 29 pass, 0 fail.
   - A new blunt line ADDED beside the sentence ("Payments are non-refundable." in organizer-guide.html, M19): 14 pass. The "no old refund wording" test is a fixed list of seven old phrases; it has no general guard against "no refund", "non-refundable" or "not refunded".
   - The console's cancel question with other words while the constant is untouched (M20): the new file stays green; apps/web/test/pages.test.ts:1724 pins that box with `toBe`, but it needs the simulated browser, so I could not see it fail here.
   So "REG-S1357 FIX, proof: wo10 test (phrasebook lines: help, AI texts, mails)" is true for the help line, the cancel and credit-made mails and fact 9's console half only.

5. REG-S0444 is marked FIX but is only partly done. The tracker row asks that the blunt words (blocked, rejected, "you must", invalid, penalty and so on) are absent. Two lines were softened. My scan of the served scripts still finds shown text with those words: apps/web/public/play.js:415 "Your ticket is blocked after 2 Not valid claims.", apps/web/public/console.js:526 (the pill "Blocked") and :784 ("· blocked" in the list), apps/web/public/v2.js:90 "a rejected claim is held back". (guide.js uses "blocked" only as a code, never shown: agreed. worker.ts:1071 "there is no penalty" is a denial.) The new test pins only the two rewritten lines. The row should stay open or go with owner question 3 (the wording pass), not be closed as fixed.

### Minor

1. The Trust page and three AI texts now say the same sentence twice in one paragraph, joined by words that no longer fit. Because MONEYPENNY_CREDIT_LINE is now the same sentence, fact 9 (apps/edge/src/ai-facts.ts:19, apps/web/public/trust.html:24) reads "[sentence] Once the start time has passed ... Unused places are not credited. With console payments the Organizer pays there, and: [the same sentence]"; the cancel function (ai-functions.ts:50), the AI manual (ai-link.ts:166) and the manifest (worker.ts:1073-1074) end with "... and instead: [the same sentence]". "Instead" of itself.
2. Wording that is the builder's own (the common brief says not to invent wording; D-12 gives no words). Meaning kept in each case; listed for owner sign-off: zc.js:367 "or when only invited people should play" (was "when you must be sure that only invited people play"); zc.js:1268 "Your browser did not open the new tab." (was "blocked"); ai-functions.ts:50 the joining words "Before the start time a paid game can be cancelled:"; zc.js:1007 "You can see your credit in Your account.".
3. zc.js:1007, the note under a cancelled game when no credit record is on the page: before "If you had paid, your payment stays as credit for your next game. You can see it in Your account."; now the sentence plus "You can see your credit in Your account." The "If you had paid" is gone, so the organizer of a cancelled game that was never paid is told to look at a credit that does not exist.
4. Facts no longer stated where the old sentences were, because the fixed sentence does not carry them: who holds the credit ("The organizer keeps the credit in their account" on index.html:155, brochure.html:89, site.js:108; "The credit belongs to your organizer account" on pay.js:80; "The credit stays in the organizer's account" in the AI manifest), "in the same currency" (index.html), "Unused credit lapses at the end of day 365" and "before it starts" (everywhere). They remain only in Terms 2.3, second paragraph, which itself still says "stays with the Organizer as Moneypenny Credits" against "stays with the game" one paragraph above (the builder's owner question 2).
5. Refund-rule lines in other words that were left and not listed by the builder: apps/edge/src/ai-functions.ts:51 "Never promise a refund: a cancelled paid game becomes credit for the next game." (an instruction to the AI, against the sentence's "refunded in full" for a wrong or double charge); apps/web/public/partner.html:99 and partner-terms.html:71 "the payment stays with the buyer as credit (for the next game)". "On every page" is therefore true for the pages that stated the rule in the old sentences, not for every line about credit. The recorded K3 sentence ("no refund except as the Terms say") stays by owner answer A.
6. "One constant" is true for the server code (console-words.ts REFUND_LINE; credit.ts NO_REFUND_LINE and MONEYPENNY_CREDIT_LINE point at it). The pages and scripts cannot import it and hold ten literal copies (zc.js:75, pack/zc-flow.js:267, pay.js:80, site.js:108, index.html, organizer-guide.html, brochure.html, terms.html, trust.html twice) and packages/billing/src/index.ts:124 holds an eleventh. All are pinned to the exact characters by the new test (mutations M02 to M07, M13, M18 failed it), so they cannot drift unnoticed.
7. apps/web/public/guide.js:145 still lists "Please tick the box to continue" as a server text to match; since this change no server answer says it (consent.ts since 1.17.19, the Co-host gate since this PR), so the key is dead, and the new Co-host sentence has no guide card of its own (it is shown as it is; it is plain enough). tools/sim2/scenarios/matrix/gen-organizer.mjs:540 still expects /tick the box/ from the Co-host gate and would now fail (not in CI). docs/flow/* and docs/_client_messages.json still give the old sentence (already behind before this PR).
8. apps/web/public/zc.js:1419, the "payment switch unknown" state (audit E5): the pattern that drops Housie's own credit sentences (`stays as credit|credit for your next game`) no longer matches the refund line, so that line is now shown in the unknown state too. That is correct now (the sentence is the same with the switch on or off) but it is a behaviour change the pull request does not mention, and the comment above it is stale.
9. apps/web/test/create-simple-1-17-9.test.ts: the whole file went from CRLF to LF line ends (61 lines of white-space change); the real change is one test title. Not mentioned.
10. Date. CHANGELOG, releases.json and 05-OPEN-ITEMS say 2026-12-23. The four commits were made on 24 Dec 2026 between 00:29 and 01:19 India time (23 Dec, 18:59 to 19:49 UTC); the pull request was opened 23 Dec 19:09 UTC. The date matches the builder's instruction ("dated 2026-12-23"), the UTC day and the day of the owner's answers; by India time it is one day early. Right as instructed; noted so the register entry uses the same day.
11. apps/edge/src/releases.json:5 `"commit": "unverified"` (the repo's own convention). Stale comments and names that still say "no refunds": zc.js:991 and 1106, packages/billing/src/index.ts:121, credit.ts:1, cancel.ts:1, the name NO_REFUND_LINE. Not shown to anyone.
12. Version clash with PR 88 (see the section below): both are 1.17.20 with phone cache ct-game-v56; the second to merge needs a new version, cache name and top entries, not only a rebase.

Commit trailer: all 4 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. No finding.

## The ten checks asked for

(a) The refund sentence. Exact characters "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." (119 characters). Server: one constant, apps/edge/src/console-words.ts:7; used by ai-facts.ts:19, ai-functions.ts:50, ai-link.ts:166, worker.ts:1073, credit.ts:74 (NO_REFUND_LINE, so the credit-made mail credit.ts:172 and the cancel mail cancel.ts:181), credit.ts:191 (lapsed mail), console-words.ts:10 (MONEYPENNY_CREDIT_LINE, so cancel.ts:71, 78, 179, 187 with console payments). Pages and scripts: literal copies, see Minor 6. Console (zc.js): one constant REFUND on line 75, CON_CREDIT = REFUND on line 76, used for the help answer (1346), About 7 and 8 (1408, 1409, 1439, 1441), the cancel question (1018), the credit box (1122), the make-it-real box (1158), the cancelled note (1007), step 8 info (336). With console payments on or off the words are the same (creditWords returns the original or CON_CREDIT, both the sentence). Invoice page 2: packages/billing/src/index.ts:124. Trust page: twice in fact 9.
   Left over: no "no refund", "non-refundable" or "not refunded" promise in any served text file except the recorded K3 sentence (kept by owner answer) and the AI instruction in Minor 5; brochure.pdf is the exception (Medium 2). "within 365 days of payment" as a refund promise: none left. The 13 remaining "within 365 days of the payment" lines (worker.ts:328-329, cancel.ts:94 and 117, zc.js:2018, ai-go.ts:133 and 215, ai-link.ts:40, 166, 201, ai-functions.ts:36, ai-facts.ts:14 and trust.html:19) all say how far a paid game can be moved or that lapsed credit can no longer be moved. They are a date rule and agree with the sentence (the 365 days of the credit counted from the payment).
   Consent: apps/edge/src/consent-text.json, apps/web/public/consent.js and apps/edge/src/consent.ts are byte-identical to the base (same blob ids); helpdesk-accept.js ("By tapping Allow you agree") is not in the diff; no changed line holds a consent sentence and the count of "agree" in every changed file is the same before and after.

(b) Word pass. "guest link" became "game link" in 30 places: zc.js (step 6 and 7 info, the block title "Game link (the common link)", the paste-in-chat line, the two status chips), index.html:144, organizer-guide.html:111, brochure.html:69, ai-prompt.html (3), mails.ts:158 (2), ai-go.ts (4), ai-link.ts (4), ai-functions.ts (3), worker.ts:2273 (step name). Meaning kept in every one; no legal or payment sentence changed meaning; the JSON key `links.guest`, the URLs and the pay link are untouched; the tests that read these texts were updated one for one (same number of tests and of expect calls). "participant": not done (builder's owner question 3). Every other changed customer sentence that is not the refund sentence:
   - zc.js:367 and zc.js:1268 (the two softened lines): meaning kept; builder's words (Minor 2).
   - ai-functions.ts:50 joining words: meaning kept; builder's words (Minor 2).
   - zc.js:1007 cancelled note: meaning narrowed (Minor 3).
   - zc.js:1408 About step 7: now "You can cancel before the start time, or change the date instead. [sentence]". These are the words the console-payments text already used; meaning kept.
   - zc.js:1409 About step 8: "Before it, your payment stays as credit for 365 days." replaced by the sentence; meaning kept.
   - zc.js:336 step 8 info: old credit line replaced by the sentence; kept.
   - Terms 2.3 first paragraph: Medium 1.
   - credit.ts:191 lapsed mail: "Unused credit lapses at the end of day 365." replaced by the sentence; fine.
   - worker.ts:327 the Co-host sentence: see (c).
   - pack/MANIFEST.json:3 and zsw.js:10: file descriptions and a cache comment, not shown.
   Removed clauses: Minor 4.

(c) Co-host gate. worker.ts:1167 and 1178: each line is identical to the base line with only `"Please tick the box to continue."` replaced by `COHOST_ROLE_FIRST` (checked by swapping the text back and comparing the whole line). Status 400, code "consent-required", kind "K5", version, the route lists and the hasConsent test are unchanged; nothing is recorded by either line before or after. The test covers both: apps/edge/test/consent.test.ts:80 (GET people, second line) and :82 (POST /api/org/credit, first line, which runs before the second), each with `toEqual` on the whole body and the status. Mutations M08 (first line back to the old sentence), M09 (second line, another sentence) and M10 (second line, status 403 and another code) each failed the K5 test and the new file's gate test. On the base the K5 test fails ("Please tick the box to continue." received).
   The three staff-only texts. Traced on the base: HINTS, INFOTXT and INFOQA are read only by hintOf, iBtn and openInfo; their only callers are grp(path) and bchip(path) and the click handler for `data-info`, which iBtn writes; no call passes "emp" (the dynamic paths are `hs.<k>.n`, `hs.<k>.diff`, `lucky.<i>.*`, `<p>.k` and the counts). Never drawn: confirmed. The guard's allow-list lost exactly those three lines (apps/web/test/no-tickbox-confirmations.test.ts:223-225). The guard is not looser: putting a removed text back fails it (G1, G2), a new "tick the box to agree" text fails it (G3), and removing another allow-list line fails it (G4). Its 12 source-scan tests pass on the head.

(d) trust.html. I ran the generator (tools/make-trust.ts) with bun in a fresh copy of the head: it needs no external package. The files it wrote are byte-identical to the committed ones (trust.html git blob b4886cdf3b70 for both; llms.txt b253dcc836d8, unchanged from the base). The hand edit matches the generator exactly.

(e) No switch, price or secret touched. Changed lines searched for PAY_VIA_CONSOLE, CLAIM_HOLD, TEST_MODE, DEMO_GAME, SEND_ENABLED, RAZORPAY, wrangler, secret, key, token, password: every hit is unchanged context inside a long line that changed elsewhere (equal counts removed and added). Prices appear only in the new test. Not changed: pay.ts, pricing.ts, lifecycle.ts, winners.ts, console.js, consent files, any .toml or workflow. Non-test, non-doc files changed (23): apps/edge/src/ai-facts.ts, ai-functions.ts, ai-go.ts, ai-link.ts, console-words.ts, credit.ts, mails.ts, releases.json, worker.ts; apps/web/public/ai-prompt.html, brochure.html, index.html, organizer-guide.html, terms.html, trust.html, pay.js, site.js, zc.js, zsw.js, pack/MANIFEST.json, pack/zc-flow.js; package.json; packages/billing/src/index.ts. worker.ts:1167 is the gate in front of the pay routes: only its sentence changed. pay.js and site.js are payment pages: only the refund text changed.

(f) Release files. package.json 1.17.20; releases.json top entry 1.17.20 dated 2026-12-23 (1.17.19 below it); CHANGELOG top entry "1.17.20 - 2026-12-23", not deployed, cache ct-game-v56; docs/KNOWLEDGE/05-OPEN-ITEMS.md has a 1.17.20 section; zsw.js:10 ct-game-v56; pinned tests release-1-11-2.test.ts:26 and release-text-1-17-16.test.ts:17 say 1.17.20 and pass (15 and 5, run here). Date: Minor 10.

(g) No phone number or e-mail address added. For all 43 files, the multiset of e-mail addresses and of phone-like numbers (10 digits or more) was compared before and after, token by token, including the one-line terms.html: identical in every file (184 addresses and 226 numbers in total on both sides). The new test file has none.

(h) The `//` fault. Every added line of every changed .ts and .js file (229 lines) was scanned for a `//` followed by code on the same line, and every changed test line was read: none. All new comments are at the end of the line after the last statement. Assertion counts per changed test file are the same or higher (consent.test.ts 82 to 84 expect calls, pay-via-console 52 to 53; all others equal); no test was deleted. Changed assertions: pages.test.ts:1764 and 1883 went from a pattern to an exact `toContain` (stronger); pay-via-console-zc-1-17-4.test.ts:112 and 151 now refuse "Moneypenny" where they refused the plain sentence (the two sentences are now one, so the old negative could not hold).

(i) Tests. Run by me on this laptop with the preload described above:
   - apps/web/test/wo10-copy-legal-1-17-20.test.ts on the head: 14 pass, 0 fail. On the base (with the head's test file): cannot load ("Export named 'REFUND_LINE' not found").
   - apps/edge/test/consent.test.ts on the head: 19 pass; the other 4 need the simulated browser (not run). On the base with the head's file: the K5 test fails as well (18 pass).
   - apps/web/test/no-tickbox-confirmations.test.ts on the head: 12 pass; the other 3 need the simulated browser (not run).
   - Also on the head: console-words-ai-1-17-4 7 pass, credit 29, cancel 29, console-cancel-credit-1-17-4 5, billing 26, ai-link 26, ai-go 12, ai-enablement 12, release-1-11-2 15, release-text-1-17-16 5; 0 fail.
   Read from CI, run 51423173403 on the exact head (check runs carry head 944c41bb): typecheck pass; each-file pass, "files=354 pass=5183 fail=0" (PR 87 was files=353 pass=5169; the difference is the new file's 14 tests). Master has no branch protection, so the two checks are required by team rule only.
   Mutations (fresh copy, each put back afterwards, copy clean at the end): 24 on the source plus 4 on the guard.

| id | change | new file | other test |
|---|---|---|---|
| M01 | console-words.ts: "in full" to "in part" | FAIL 2 | console-words-ai FAIL 4; credit and cancel fail |
| M02 | zc.js REFUND: 365 to 360 | FAIL 1 | |
| M03 | index.html: the old sentence back | FAIL 2 | |
| M04 | terms.html 2.3: another sentence, no old phrase | FAIL 2 | |
| M05 | pay.js: second half of the sentence dropped | FAIL 1 | |
| M06 | pack/zc-flow.js: "with you" | FAIL 1 | |
| M07 | billing index.ts: 180 days | FAIL 1 | |
| M08 | worker.ts gate 1: old sentence back | FAIL 1 | consent K5 FAIL |
| M09 | worker.ts gate 2: another sentence | FAIL 1 | consent K5 FAIL |
| M10 | worker.ts gate 2: status 403, another code | FAIL 1 | consent K5 FAIL |
| M11 | mails.ts: "guest link" back | FAIL 1 | |
| M12 | zc.js: a staff-only text back | FAIL 1 | guard FAIL (G1) |
| M13 | trust.html: first copy replaced by the old sentence | FAIL 1 | |
| M14 | ai-link.ts manual: "Refunds are never given." | pass | console-words-ai pass |
| M15 | worker.ts manifest: "Payments are non-refundable." | pass | console-words-ai pass |
| M16 | credit.ts lapsed mail: sentence removed | pass | credit pass |
| M17 | ai-facts.ts fact 9: "There is no refund." | pass | console-words-ai pass |
| M18 | site.js: "No refund is given." | FAIL 1 | |
| M19 | organizer-guide.html: "Payments are non-refundable." added | pass | |
| M20 | zc.js cancel question: other words | pass | pages.test.ts:1724 (not runnable here) |
| M21 | ai-functions.ts cancel: sentence removed | pass | console-words-ai pass |
| M22 | terms.html: court seat changed | FAIL 1 | |
| M23 | pricing.ts: one price changed | FAIL 1 | |
| M24 | zc.js: "blocked the new tab" back | FAIL 1 | |
| G1 | zc.js: hint "Tick this for a staff-only game" back | | guard FAIL |
| G2 | zc.js: "Leave the box unticked." answer back | | guard FAIL |
| G3 | zc.js: new "Please tick the box to agree" text | | guard FAIL 2 |
| G4 | guard: one more allow-list line removed | | guard FAIL |

   21 of 28 caught. The 7 that passed are Medium 4.

(j) Commit trailer: correct on all 4 commits.

## PR 88 (WO-11) against this pull request

PR 88's head when I looked was a6ae5da1bd70525e4d18fa0d2c462bfc1eefe82c (22 files). A trial merge of the two heads (git merge-tree, nothing written to any branch) conflicts in five files, all version files: CHANGELOG.md, apps/edge/src/releases.json, apps/edge/test/release-text-1-17-16.test.ts, apps/web/public/zsw.js, docs/KNOWLEDGE/05-OPEN-ITEMS.md. package.json and release-1-11-2.test.ts get the same change in both. Files both touch outside the version files merge without conflict, so not the same lines: apps/edge/src/worker.ts, apps/edge/test/consent.test.ts, apps/web/public/zc.js. PR 88's added lines bring back none of the phrases this PR's new test refuses ("guest link", the seven old refund phrases, "Delhi", the old gate sentence). Both pull requests call themselves 1.17.20 with cache ct-game-v56 (Minor 12).

## Table

| point_id | builder outcome | my verdict | reason |
|---|---|---|---|
| REG-S0499 | FIX | CONFIRMED (NEEDS OWNER for the PDF) | Every text file that stated the rule says the sentence, exact; brochure.pdf still says "We do not give refunds." (Medium 2) |
| REG-S1357 | FIX | WEAK TEST | Code right; AI manual, AI manifest and half of fact 9 and of the cancel function are not pinned (Medium 4) |
| REG-S1369 | FIX | WEAK TEST | Cancel and credit-made mails pinned (credit.test.ts:117, cancel.test.ts:155); lapsed mail not pinned; Terms 2.3 second paragraph waits for the owner |
| REG-S1740 | FIX | CONFIRMED | Same sentence with the switch on and off (zc.js:75-79, console-words.ts:10); server test run here; the browser tests from CI |
| P1-REFUND-8 | FIX (Housie only) | CONFIRMED (Housie text files) | Other repos are other work orders; PDF open |
| P1-REFUND-ONE | FIX | CONFIRMED (NEEDS OWNER) | No old phrase left in text files; Terms lost the move sentence (Medium 1); PDF (Medium 2); "Unused places" clash (Medium 3) |
| REG-S0444 | FIX | WRONG (partly done) | Two lines softened; "blocked" and "rejected" still shown in play.js:415, console.js:526 and 784, v2.js:90 (Medium 5) |
| FOLLOWUP-A-COHOST-GATE | FIX | CONFIRMED | Only the sentence changed on both lines; both covered; M08 to M10 fail |
| FOLLOWUP-B-STAFF-TEXTS | FIX | CONFIRMED | Never drawn (traced); guard tighter, G1 to G4 fail |
| REG-S1000 | ALREADY-OK | CONFIRMED | No "Try it first", "up to 20 people" or "free trial" in served files; Terms and home say "Free up to 10 people"; rehearsal.ts:84 refuses with 402 (pinned by a source-line match, which is weak but true) |
| REG-S0205 | ALREADY-OK | CONFIRMED (repo) | pricing.ts holds 100 = 2,399 to 10,000 = 29,499; pricing page shows three cups, "Most chosen" on 250, "See all sizes"; M23 fails |
| REG-S1142 | ALREADY-OK (repo) | CONFIRMED (repo only) | The row is about LIVE prices; live pages and live capabilities were not read by the builder or by me |
| REG-S1335 | ALREADY-OK | CONFIRMED | Terms 8.1 keeps "links no game to betting, pooling of money or side bets" |
| REG-S1336 | ALREADY-OK | CONFIRMED | Terms 1.5: arbitration "seated in New Delhi, India" and "The courts in New Delhi, India"; no other served file names Delhi; M22 fails |
| REG-S0455 | OWNER-DECISION | CONFIRMED | Short-sentence pass not done; owner question 3 |
| REG-S1355 | OWNER-DECISION | CONFIRMED | "participant" pass not done ("game link" done); owner question 3 |
| REG-S1360 | OWNER-DECISION | CONFIRMED | Footer number untouched (number count unchanged in every file); owner question 4 |
| P1-CONTACT | OWNER-DECISION | CONFIRMED | Same; owner question 4 |
| REG-S1322 | NEEDS-OWNER-WORDS | CONFIRMED | "IDs recommended but optional" is not in the repo (searched); draft only in the pull request body |
| REG-S0494 | CANNOT | CONFIRMED | Legal links to home /terms depend on WO-06; no legal link changed here |
| REG-S0907 | CANNOT | CONFIRMED | Same |

No product-spec change is hidden inside a FIX, with one thing to note: the Terms change (Medium 1) is within the letter of the work order but removes a statement of a customer right.

## Not verified

- The 7 tests of consent.test.ts and of the guard that need the simulated browser, and all of pages.test.ts, pay-via-console-zc-1-17-4.test.ts, zc-flow-console-round4-1-17-4.test.ts, idiotproof-steps-7-10.test.ts and create-simple-1-17-9.test.ts: not run by me (no happy-dom here, partner laptop not reachable). Their result is from CI on the exact head only (totals; CI prints no per-file lines for passing files).
- My local runs used stand-ins for the phone-number library and the curve libraries. The tests I report passed without touching the stand-ins' limits as far as I could see, but a run with the real packages is the CI run, not mine.
- Nothing live: no live page, live prices, live /api/console/capabilities, live database, e-mail or payment. Not deployed.
- No real browser: how the sentence wraps or looks on the pay page, the console boxes and the Trust page was not seen.
- The prices between the two ends of the table (250 to 5,000) were compared with the repo's own price source and the tracker row, not with the owner's 3 December table itself.
- organizer-manual.pdf and brochure.pdf were read with a text extractor only; their layout was not viewed.
- PR 88 was only compared for overlap; it was not audited here, and its head may move again.
- Whether the Co-host sentence is the exact wording the owner approved: taken from the task text; the owner's own message was not seen.
