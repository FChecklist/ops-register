AUDIT: PASS
Head audited: a92d5746f821497b66e51cbf5733ce6c226b336f (independent session)

Repo FChecklist/corporate-tambola, PR 83, round 2. PR head confirmed equal to the SHA given. PR base 1c2d10e0; master is now d238b3c2 (PR 82 merged), so the branch is 3 commits behind, with no file in common and GitHub state MERGEABLE / CLEAN. 8 commits, 62 files, +503 / -398. The round-1 head 9eababcd is an ancestor of this head (no history rewrite). Judged from the diff (base to head, 9eababcd to head, 5662a834 to head), the builder worktree (read only) and CI. Nothing was installed, built or run locally. Nothing was pushed, commented or changed.

Short reason for PASS: no Critical or Major finding. All 7 FIX rows are true in the code at this head, the 4 ALREADY-OK rows are unchanged from base, no assertion was removed or loosened, no payment code, price, seller, legal text, TEST_MODE, switch or secret is in the diff, and CI is green on the merge of this exact head into current master. The round-1 Major items (inline 36 to 40 px sizes, the step buttons, "My crowd", "Open my board", the guide labels) are fixed. Four Medium items remain; three of them are small remainders that the builder's notes and tests do not show, and they should be fixed or written into the tracker notes before the rows are closed.

## Findings by severity

### Critical
None.

### Major
None.

### Medium

D1. REG-S1316 (owner-decision row, partly fixed): the help guide still shows "employee ID" in the body of the entries whose titles were renamed, and the test cannot see it.
- apps/web/public/guide.js:52 (w, three d lines, label "the employee ID box"), :54 (w "with their Employee ID"), :57 (w "An employee ID may be up to 30 characters", d lines, label), :59 (w, d, label). About 11 shown occurrences in 4 entries. Titles on :51, :56, :58 say "Employee, Associate, Vendor or Member ID"; the text under them does not. guide.js is shipped and loaded on z.html and zc.html.
- The builder note says the help guide now uses the long label, and its "Left" list (approved sentence, CSV header cell, m: keys, pack/zc-flow.js:304) does not name these lines.
- apps/web/test/audit-web-2026-12-23.test.ts:89 only looks at lines that contain `{ m: [` (the first line of an entry). The w / d / g lines are on the next line, so they are never read, although the comment says "only what the guide shows is checked".
- Not harmful, but the tracker note is wrong as written. Fix the body lines and make the test read the whole entry, or add these lines to the remainder.

D2. REG-S0209 (owner-decision row, partly fixed): first-person text left on the organizer / Host screen that the note does not list.
- apps/web/public/v2.js:49 "Mail me these receipts", :53 "All my games", :106 "I want to step down". v2.js is the tools panel on zc.html (shipped, and edited in this PR for sizes). zc.js now says "All your games" for the same thing. The strings pass through the language lookup (no key was lost in lang/hi.js by this PR; checked).
- The new voice test (apps/web/test/console-voice.test.ts:58) covers 10 files and leaves v2.js out. The note's "still first person" list has "Use my credit", the payment page buttons and the sign-in button only.

D3. Renamed console labels are still named by their old words elsewhere, so instructions and buttons no longer match until the other side is updated.
- Not disclosed: apps/web/public/ai-prompt.html:59 (shipped) tells the organizer to press "Get my AI work link"; the button is now "Get your AI work link" (zc.js:1383, :1481).
- Disclosed (for the server builder): on current master apps/edge/src/ai-go.ts and ai-link.ts say "Open my board"; mails.ts and worker.ts say "Show my AI work link" and "Replace my AI link"; ai-functions.ts and people.ts say "My people"; ai-go.ts says "Yes, save my draft" and "I press Start". The pages now say "your". If this PR is deployed before the server change, an e-mail button and the AI's own instructions name buttons by words the page no longer shows. The two changes should ship together.

D4. REG-S0482 (FIX): two confirmation tick rows can still be under 44 px, and the test is blind to them.
- apps/web/public/zc.css:248 `.zc-tick` (pause confirmation, zc.js:442) and apps/web/public/big.css:69 `.bptick` (Host board pause, board.js:201): a 24 x 24 px box in a label with no min-height. The row is 44 px or more only when the sentence wraps to two or three lines (it does on a phone; on a wide Host board it can be one line, about 24 px). Compare `.zc-check`, which has min-height:44px (zc.css:78).
- The four tests look at min-height / min-width values and at `.zc-dot` / `.zc-i`; a fixed-size input in a label without min-height is not seen. My own sweep of every shipped .css, .html and .js file found no other target under 44 px (no min-* under 44 outside the display-only list, no inline button or link size under 44, no script-set size under 44).
- No browser check of the new layouts was made by the builder or by me: 10 step buttons at 44 px need 494 px, so the "Jump to" row is two lines on a phone (`.zc-jump` has flex-wrap, unchanged from base).

### Minor

N1. Wording for the owner to see before approving (all inside the partly-fixed rows, all disclosed, none locked by an approved-text test): about 90 console strings were rewritten by the builder in its own words, for example "Where to start?", "Who to contact?", "Decide later", "Choose your own", "OK, got it", "Go there", "Send a code", "What do your people type to join?". The refund help question changed from "Can I get a refund?" to "Is there a refund?" (zc.js:1344 and its lookup key at :1436; the answer text and its two exact-text tests are unchanged). The pre-filled WhatsApp help message now reads "Hello, help is needed with ..." (guide.js:383); that message is the person's own, so first person was natural there.
N2. The confirmation ticks that are an owner question (keep or remove) had their words changed in the same PR: "I understand that cancelling cannot be undone" to "Understood: cancelling cannot be undone" (zc.js:1017), and the pause tick (zc.js:2382, board.js:226). Disclosed.
N3. Unshipped older pages (console.js, play.js): the agree tick is gone, the notes speak as "you", and the request goes ahead with consent set and no tick. This matches the shipped consent design and is disclosed, but it is a consent-flow change for the owner to know. play.js and console.js are not in pages/build.mjs FILES.
N4. apps/web/public/z.js:187 still renders "Your Employee, Associate, Vendor or Member ID (employees only)" (round-1 note, unchanged). z.js:229 keeps "Get my ticket" for mobile and personal-link games (participant page, outside the console voice rule).
N5. REG-S1317, REG-S0457, REG-S1409 are still proved by static text checks of the source only (round-1 N3, unchanged); no rendered test reads the ID join button.
N6. Files outside apps/web and docs: apps/edge/test/account.test.ts (one expected string, disclosed) and three tools/sim2 scenario files (label and comment text only; not named in the PR body).
N7. No version or changelog entry in this PR: CHANGELOG.md, package.json and apps/edge/src/releases.json are untouched and still say 1.17.17 (22 Dec). By instruction this is left to the batch version step; recorded so it is not forgotten.
N8. apps/web/public/pack/gamelog.html is vendored and not shipped; the title fix is needed upstream too (disclosed). brochure.pdf (shipped) still carries the old prizes line until it is rebuilt (REG-S0307, correctly CANNOT).

## What was checked and found clean

- Test edits, base to head and 5662a834 to head: every changed assertion in an existing test is a 1-for-1 replacement of expected words or a tightening (helpdesk-pages 40 to 44 px, release-1-17-11 24 to 44 px, console-voice ratchet 89 to 1). None deleted, none loosened. On the last commit: pages.test.ts:332 `/decide later/` to `/Decide later/`, :381 the long ID label, :1881 and pay-via-console-zc-1-17-4.test.ts:145 the renamed refund question with the exact answer assertion kept. guide.test.ts is unchanged (title limit 70 kept); the one guide title was shortened (guide.js:51).
- Approved wording of 20 Nov: "Invite people with just an ID", "Enter your ID to join", the "employee ID, associate ID, vendor ID or customer ID" sentence, the start and number wording, "Open my console" and "Use my credit" have the same counts at base and head; id-invite-pages.test.ts and the approved-wording test are untouched. The rewrite of the old first-person strings is what docs/CONSOLE_VOICE.md (rule of 20 Nov) lists as "still to rewrite".
- The 12 rows with no code (REG-S1361, S1444, S1445, S1413, S0486, S0497, S0521, S0639, S1417, S1430, S0513, S0511): nothing related changed. terms.html, privacy.html, refund-policy.html, pricing.html and the other legal pages differ only in the footer link min-height inside the inline style. pages/build.mjs, pages/private-site.mjs, v.js, pay.js, paykit.js, paykit.css, payfields.js, consent.js are not in the diff.
- No TEST_MODE, switch, price, GST, seller, secret or personal data in any changed line. No new "Rs", no new tick box, no Accept button. Devanagari mark: 46 pages at base and 46 at head; no diff line touches it.
- Display-only sizes are back to base (number balls in z.css and zc.css, `.sheethead`, `.lp-facts li`, `.pk-secure`): no diff line for them.
- Round-1 N1 (line endings) and N2 (stale comments) are fixed.

## CI
Workflow "tests" (the only workflow), run 51318395646, event pull_request, head SHA a92d5746f821497b66e51cbf5733ce6c226b336f, one attempt. The job checked out the merge of this head into d238b3c2 (current master, PR 82 included). typecheck: pass (12 s). each-file: pass (13 m 24 s), log line "files=351 pass=5152 fail=0". Nothing skipped; no other check exists. Master has no branch protection, so no check is formally "required".

## Table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| REG-S1420 | CANNOT | CONFIRMED | Needs a stored team and look setting on the server; today the participant picks the look (z.js:317). |
| REG-S0203 | FIX | CONFIRMED | pack/gamelog.html:6 title has the name; test scans every page title. Not shipped; needed upstream (N8). |
| REG-S0206 | ALREADY-OK | CONFIRMED | Build hides the site (private-site.mjs, build.mjs); files unchanged from base. |
| REG-S0209 | OWNER-DECISION | CONFIRMED | Real owner question for the payment and sign-in labels; rewrite done and tested in 10 files; v2.js remainder not listed (D2); stale old labels elsewhere (D3). |
| REG-S0299 | OWNER-DECISION | CONFIRMED | Agree boxes gone (unshipped files); the kept confirmation ticks are a fair owner question; their words changed (N2). |
| REG-S0307 | CANNOT | CONFIRMED | brochure.html:62 has the line; brochure.pdf is a binary built with a browser and still has the old line. |
| REG-S1316 | OWNER-DECISION | WEAK TEST | Owner question is real; console, list reader and prize sheet renamed; guide body lines still say "employee ID" and the test skips them (D1). |
| REG-S1361 | OWNER-DECISION | CONFIRMED | Approved line locked by test; unchanged. |
| REG-S1386 | ALREADY-OK | CONFIRMED | Same build-time privacy; unchanged. |
| REG-S1409 | FIX | CONFIRMED | guide.js:117 says 4 to 40; test reads the length from apps/edge/src/worker.ts:330 (same on master). |
| REG-S1444 | OWNER-DECISION | CONFIRMED | Join-flow and server change; no code touched. |
| REG-S1445 | OWNER-DECISION | CONFIRMED | Privacy wording; no code touched. |
| REG-S1413 | OWNER-DECISION | CONFIRMED | Conflicts with approved 20 Nov wording, which is intact. |
| REG-S0449 | OWNER-DECISION | CONFIRMED | Labels, hints and messages renamed and checked by rendered tests; "Enter your ID" (approved) rightly left for the owner. |
| REG-S0453 | FIX | CONFIRMED | index.html:114 has the exact line; test fails at base. |
| REG-S0457 | FIX | CONFIRMED | z.html:9 link goes to the console address the home page uses; static check. |
| REG-S0469 | FIX | CONFIRMED | zc.js:1000, :1016, :1018 say "your game"; rendered checks in pages.test.ts. |
| REG-S0482 | FIX | CONFIRMED | 14 footer pages, 6 scripts, step and help buttons, stylesheets at 44 px; my sweep found only two tick rows that can fall under 44 px (D4); no browser check. |
| REG-S0486 | OWNER-DECISION | CONFIRMED | No /changes page here; releases.json off limits; untouched. |
| REG-S0490 | ALREADY-OK | CONFIRMED | Source meta replaced at build; unchanged. |
| REG-S0497 | OWNER-DECISION | CONFIRMED | Legal clause; terms text untouched. |
| REG-S0501 | ALREADY-OK | CONFIRMED | Section 7.1 has the grievance-officer line; terms text untouched. Mailbox not compared. |
| REG-S0521 | OWNER-DECISION | CONFIRMED | New consent notice and server retention; v.js untouched. |
| REG-S0639 | OWNER-DECISION | CONFIRMED | Legal text; untouched. |
| REG-S0642 | OWNER-DECISION | CONFIRMED | Same as REG-S0299; consent.js proof sentences untouched. |
| REG-S1317 | FIX | WEAK TEST | z.js:229 "Ask to join the game" for ID games, flow unchanged; test matches source text only (N5). |
| REG-S1417 | OWNER-DECISION | CONFIRMED | Planner wording untouched (only the sheet header label changed, for REG-S1316). |
| REG-S1430 | OWNER-DECISION | CONFIRMED | Screen redesign; untouched. |
| REG-S0513 | OWNER-DECISION | CONFIRMED | Legal text; untouched. |
| REG-S0511 | OWNER-DECISION | CONFIRMED | Private site, no language addresses; untouched. |

Totals: FIX 7 = 6 CONFIRMED, 1 WEAK TEST. ALREADY-OK 4 of 4 confirmed. OWNER-DECISION 17 = 16 CONFIRMED, 1 WEAK TEST (all 17 are real owner questions). CANNOT 2 of 2 confirmed. Findings: Critical 0, Major 0, Medium 4, Minor 8.

## Suggested follow-up (small, can be one more commit or tracker notes)
1. guide.js:52, :54, :57, :59: use the long ID label in the body lines; make the test read whole entries.
2. Add v2.js to the voice test, or list its three strings as a named remainder.
3. ai-prompt.html:59: "Get your AI work link". Ship the server label changes together with this PR.
4. `.zc-tick` and `.bptick`: min-height:44px; one test line for them.

## Not verified
- No test was run locally (RAM rule). "Fails before, passes after" is judged by reading base and head against each assertion; CI proves "passes after" only.
- No browser or visual check of any layout after the 44 px changes (D4 is from reading the CSS).
- The built output (pages/public) was not produced; shipped / not shipped is read from pages/build.mjs FILES.
- Whether the new wording in N1 is what the owner wants.
- Whether pack/gamelog.html matches the console repo's copy.
- The redacted mailbox in the REG-S0501 claim.
- Server-side rows and other repos named in the rows.
- Padding-only buttons with no explicit size (their height depends on font and padding; not measurable without a browser).
