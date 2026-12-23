AUDIT: FAIL
Head audited: 9eababcd5e756ac2dea670f942119fff5394a0b5 (independent session)

Repo FChecklist/corporate-tambola, PR 83, base master 1c2d10e0bba174620364af4c9eedef5bb4c7bb41 (master has not moved; PR is not behind). 5 commits, 32 files, +335 / -221. Judged from the diff, the builder worktree (read only) and CI. Nothing was installed, built or run locally.

Short reason for FAIL: the code in this PR is safe and every change is an improvement, but 4 of the 13 FIX rows are only partly fixed. Their tracker claims use "all / everywhere / never / anywhere", and those claims are still false at this head. The new tests are scoped narrowly enough that they pass anyway. One builder note is factually wrong. Nothing dangerous was found (no payment code, no switches, no secrets, no weakened test).

## Findings by severity

### Critical
None.

### Major

M1. REG-S0482 is marked FIX but tap targets under 44 px remain in shipped files, and the test cannot see them.
- The fix and its test only cover `min-height` / `min-width` inside `.css` files (apps/web/test/audit-web-2026-12-23.test.ts:97-106).
- Still under 44 px at head, inline in shipped pages and scripts (27 hits in 21 files for `min-(height|width)` of 24-43 px):
  - Footer links `.uf a{...min-height:36px}` and the pay pill `.ufpay a{...min-height:40px}` in the inline style of 14 shipped pages: apps/web/public/about.html:59, contact.html:63, dpa.html:57, ai-prompt.html:95, and the same block in index.html, legal.html, legal-position.html, organizer-guide.html, partner-terms.html, pricing.html, privacy.html, refund-policy.html, subprocessors.html, terms.html.
  - Language menu and buttons set from script: apps/web/public/z.js:1170 (40 px), zc.js:1308 and 1311 (40 px), big.js:59 and 62, board.js:60 and 63, cur.js:37 (36 px), v2.js:27, 28, 70, 71 (40 px).
  - Real buttons sized by fixed width/height, not min-height: apps/web/public/zc.css:27 `.zc-dot` 30 px (36 px at zc.css:216, 40 px at zc.css:256; it is a `<button>` at zc.js:1389), zc.css:193 and 216 `.zc-i` 30 / 32 px.
- The builder's note does say "Not verified: inline style sizes inside scripts", so this is disclosed, but the row outcome is still FIX. The row "Are all tap targets at least 44 px" stays NO for this site.

M2. REG-S0209 is marked FIX with a wrong statement in the note.
- Note says: "My crowd" was not found in zc.js at the base. It is there, at the exact line the first auditor cited: apps/web/public/zc.js:515 `My crowd is a different size` (present at base 1c2d10e0 and at head).
- Also left beside the strings that were changed: apps/web/public/zc.js:968 link text "Open my board" directly under the new heading "Your board (only for you)"; apps/web/public/guide.js:91 and 146 `label: "My people"` (the go-to button label, guide.js:386) while the step text in the same entry now says "Open Your people" and the block heading is "Your people".
- 82 first-person strings remain under the ratchet, so the row "never I / my" is improved, not true.

### Medium

D1. REG-S1316 / REG-S0449 ("ID label everywhere", "never ID alone"): fixed in z.js and zc-flow-tambola.js only.
- "ID" alone still on the ID join page: apps/web/public/z.js:185 ("Enter your ID to join", label "Enter your ID"), z.js:222 ("Type your ID"), z.js:1147 ("Please type your ID."). "Enter your ID" is owner-approved 20 Nov wording locked by apps/web/test/id-invite-pages.test.ts:93-98, so this remainder is an owner conflict that should have been listed as an owner question, not folded into FIX.
- "Employee ID" as a label still in shipped files outside the two edited ones: apps/web/public/zc.js:456 (`verOptions`, the organizer's choice labels "Employee ID", "Employee ID and mobile number", "Employee ID or mobile number"), zc.js:332, 346, 348, 370, 394-398, 428, 528-531; idlist.js:37, 80, 82; zc-flow-prizes.js:135, 142; guide.js:51-59, 121, 130. The new test looks only at z.js and zc-flow-tambola.js.
- Awkward result of the rename: apps/web/public/z.js:187 now renders "Your Employee, Associate, Vendor or Member ID (employees only)" with the hints "This game is for employees only." / "Not an employee? Leave this empty."

D2. REG-S0299 / REG-S0642 ("no tick boxes anywhere"): the two files changed (console.js, play.js) are not shipped (not in pages/build.mjs:10 FILES and not served by the worker), so the live site is unchanged by this fix.
- Tick boxes that hold a button back still exist in shipped files: apps/web/public/zc.js:1017 `cancelagree` ("I understand that cancelling cannot be undone", gates Submit, asserted by apps/web/test/pages.test.ts:1145), zc.js:442 `zcsuretick`, board.js:201 `bp-tick`. Whether an "I understand" confirmation tick counts under the owner's no-tick-box rule needs the owner; the new test only catches a tick box whose words contain "agree" (audit-web-2026-12-23.test.ts:26-31).
- apps/web/public/play.js:50 and 132 still show the sentences "I agree to join. My name..." and "I agree that my name and number..." as plain text, now with nothing to tick. The console.js comment at 1028 says "no I agree line"; play.js keeps it. First-person agree wording without an action is neither the old box nor the approved "By continuing, you agree to the Terms" notice.
- Note for the owner: on these two older pages the request now sends `consent: true` with no tick. This matches the shipped consent.js design (going ahead is the agreement), but it is a consent-flow change on pages that take a name and mobile number.

D3. The 44 px sweep also changed display-only number balls, which are not tap targets, and changes their shape with no visual check.
- apps/web/public/z.css:330 `.zlastn{min-width:44px;height:34px;border-radius:17px}` and z.css:340 `.zlastrow .zlastn{width:34px;height:34px;min-width:44px}` (min-width beats width): the "last numbers" balls on the participant game screen go from 34 x 34 circles to 44 x 34 ovals. Same at z.css:240 (`.zlast span` 44 x 42), apps/web/public/zc.css:235-236 (`.zc-ball` 44 x 34, `.zc-ball.last` 44 x 42).
- Also changed although not tap targets (harmless): landing.css:71 `.lp-facts li`, app.css:311 `.sheethead`.

D4. REG-S0307: apps/web/public/brochure.pdf is shipped (pages/build.mjs:10) and was not regenerated, so the PDF still carries the old line "You give the prizes." The builder disclosed this. The row is true for brochure.html only.

### Minor

N1. apps/web/test/release-1-17-11.test.ts: the whole file was rewritten from CRLF to LF line endings (109 of 109 lines differ; 2 lines differ in content). Not mentioned by the builder. No assertion lost; it inflates the diff and can cause needless conflicts.
N2. apps/web/public/landing.css:113: the comment still says "tap target at least 24px" after the value became 44 px. apps/web/public/z.css:263 comment still says "40 px tap target". apps/web/public/partner.css:77: `min-height:44px;line-height:40px` (mixed).
N3. REG-S1317, REG-S0457, REG-S1409 and the zc-flow-tambola part of REG-S1316 are proved by static text checks of the source (for example audit-web-2026-12-23.test.ts:113 matches the ternary's source text, not the rendered button). No test renders an ID game join page and reads the button.
N4. apps/web/public/pack/gamelog.html is vendored from the console repo and is not shipped (pages/build.mjs:23); the title fix makes the row true in source only and will be lost on the next pack sync unless made upstream (builder disclosed).
N5. No version or changelog entry in this PR. This is by instruction (batch version-bump step), recorded here so it is not forgotten.

## Special-attention answers

(1) 13 FIX rows: see the table. 7 confirmed, 2 confirmed with a static-only test, 4 partly fixed (M1, M2, D1, D2).

(2) The 24 px to 44 px test change is a tightening, not a weakening: apps/web/test/release-1-17-11.test.ts test (d) now requires `.lp-more` `min-height:44px` (was 24px), and landing.css:113 was raised to match. It agrees with owner rule R5 (tap targets at least 44 px). Every other changed assertion in existing tests (all 1-for-1 replacements, none deleted, none loosened):
- apps/web/test/helpdesk-pages.test.ts:113-114: `.hdl` and `.rbrand,.rhome` min-height 40px to 44px (tightening).
- apps/web/test/console-voice.test.ts:53: ratchet BASELINE_ZC 89 to 82 (tightening); one new test added at 43-48.
- apps/web/test/id-waiting-words.test.ts:58: "Wrong ID? Type it again" to "Wrong Employee, Associate, Vendor or Member ID? Type it again" (wording follows the fix).
- apps/web/test/idiotproof-player-pages.test.ts:63: "Wrong number or Employee ID?" to the long ID name.
- apps/web/test/player-look.test.ts:19 and player-matrix.test.ts:48: "your employee ID" / "type your ID." to the long ID name.
- apps/web/test/pages.test.ts:415, 421 ("My board" to "Your board"), 1142, 1149 ("No, keep my game" to "No, keep your game"), 1163 ("Move my game" to "Move your game"), 1255, 1277, 1407, 1423 (wait-for text "My people" to "Your people").
- apps/web/test/idiotproof-steps-5-6.test.ts:38 and wp04-not-joined.test.ts (openList helper): wait-for text "My people" to "Your people".

(3) The 12 OWNER-DECISION rows are real owner questions (conflict with later owner-approved wording locked by tests, legal text, a flow or screen redesign, or a file that is off limits); none is a plain fix in disguise. The 4 ALREADY-OK rows are true at the base: pages/private-site.mjs, pages/build.mjs and apps/web/public/terms.html are not in this diff, so base and head are identical for them.

(4) PR 82 (head 5a3f6886) touches only apps/edge/src/ai-functions.ts, ai-go.ts, ai-link.ts, lifecycle.ts and two apps/edge/test files. PR 83 touches only apps/web/public, apps/web/test and docs/CONSOLE_VOICE.md. No file in common, so no shared lines. PR 83 changed none of CHANGELOG.md, version.json, package.json, KNOWLEDGE.md, apps/edge/src/releases.json, and nothing under apps/edge. No payment code changed (paykit.css got one min-height only; pay.js, paykit.js, payfields.js untouched). No TEST_MODE, money or claim-hold switch, price, seller identity, legal page, secret or personal data in the diff. The only link-target change is z.html:9 to the same console address the home page already uses (index.html:63).

(5) Devanagari 139 mark: 46 pages carry it at base and 46 at head; no diff line touches `mark139` or the numeral; apps/edge/src/mark139.ts and apps/edge/test/mark139.test.ts are untouched; app.css changed only `.rfoot a` and `.sheethead`. India-only wording: no address, city or state text added or changed. No-tick-box rule: no tick box or Accept button was added; two were removed (in unshipped files); see D2 for the ones that remain. No new "Rs" and no new first-person console text.

## CI
Workflow "tests" (the only workflow, .github/workflows/tests.yml), run 51302695177, event pull_request, head SHA 9eababcd5e756ac2dea670f942119fff5394a0b5: typecheck pass (20 s), each-file pass (14 m 57 s). Nothing skipped, nothing else exists to run. Master has no branch protection, so no check is formally "required".

## Table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| REG-S1420 | CANNOT | CONFIRMED | Team name and organizer-chosen look need a stored setting; packages/beacon/src/config.ts has no such field; server side. |
| REG-S0203 | FIX | CONFIRMED | pack/gamelog.html:6 title now has the name; test scans every page title and fails at base. Page is not shipped; fix needed upstream too (N4). |
| REG-S0206 | ALREADY-OK | CONFIRMED | Built site: noindex meta, robots Disallow, sitemap removed, X-Robots-Tag (pages/private-site.mjs:17-29, pages/build.mjs:41); files unchanged from base. |
| REG-S0209 | FIX | WRONG | "My crowd" is at zc.js:515 (note says not found); "Open my board" zc.js:968 and guide.js:91,146 "My people" label left; 82 remain (M2). |
| REG-S0299 | FIX | NEEDS OWNER | roleOk and play.js consent ticks removed and tested, but only in unshipped files; shipped "I understand" ticks remain (zc.js:442,1017, board.js:201); play.js keeps "I agree" text (D2). |
| REG-S0307 | FIX | CONFIRMED | brochure.html:62 has the exact line; test fails at base. brochure.pdf (shipped) still old (D4). |
| REG-S1316 | FIX | WEAK TEST | zc-flow-tambola.js:150-151 label fixed; static check only; "Employee ID" labels remain in zc.js:456 and other shipped files (D1). |
| REG-S1361 | OWNER-DECISION | CONFIRMED | "Invite people with just an ID" is owner-approved and locked by id-invite-pages.test.ts:16; real conflict. |
| REG-S1386 | ALREADY-OK | CONFIRMED | Same build-time privacy as REG-S0206; unchanged from base. |
| REG-S1409 | FIX | CONFIRMED | guide.js:117 says 4 to 40; test reads the length from apps/edge/src/worker.ts:330 and fails at base. |
| REG-S1444 | OWNER-DECISION | CONFIRMED | Changing the default verify mode is a join-flow and server change. |
| REG-S1445 | OWNER-DECISION | CONFIRMED | The approved sentence would be untrue while winners records are kept 365 days; privacy wording. |
| REG-S1413 | OWNER-DECISION | CONFIRMED | Claim wording is first person and conflicts with the 20 Nov approved wording locked in console-voice.test.ts:40. |
| REG-S0449 | FIX | WRONG | z.js labels, hints and messages renamed and exercised by 4 rendered tests, but "ID" alone remains at z.js:185, 222, 1147 (owner-approved "Enter your ID": should be an owner question) (D1). |
| REG-S0453 | FIX | CONFIRMED | index.html:114 has the exact line; test fails at base. |
| REG-S0457 | FIX | CONFIRMED | z.html:9 link goes to the console address used by the home page; static href test fails at base; no script rewrites #mkown. |
| REG-S0469 | FIX | CONFIRMED | zc.js:1000, 1016, 1018 say "your game"; rendered checks in pages.test.ts:1142, 1149, 1163 plus the voice test. |
| REG-S0482 | FIX | WRONG | 51 CSS lines raised to 44 px, but 27 inline sizes of 36-40 px remain in 21 shipped files and `.zc-dot` / `.zc-i` buttons are 30-40 px; test covers .css min-* only (M1); display balls changed shape (D3). |
| REG-S0486 | OWNER-DECISION | CONFIRMED | Version line is added at build (pages/build.mjs:47-48); no /changes page exists here; releases.json is off limits for this PR. |
| REG-S0490 | ALREADY-OK | CONFIRMED | Source "index, follow" meta is replaced at build (pages/private-site.mjs:21-24); unchanged from base. |
| REG-S0497 | OWNER-DECISION | CONFIRMED | terms.html:54 arbitration seat is a legal clause; legal text is off limits. |
| REG-S0501 | ALREADY-OK | CONFIRMED | terms.html:54 section 7.1 reads "Grievance Officer: Rajat Agarwal. E-mail hello@corporatetambola.com with the subject Grievance."; file unchanged. Redacted mailbox in the claim not comparable. |
| REG-S0521 | OWNER-DECISION | CONFIRMED | Needs a new OK-tap notice and a change to the documented GPC design (v.js:3); retention is server side. |
| REG-S0639 | OWNER-DECISION | CONFIRMED | "one seat or entry" is in terms.html:54 section 9.1; legal text. |
| REG-S0642 | FIX | NEEDS OWNER | Same as REG-S0299; consent.js K1-K6 sentences rightly left alone (hashed proof text). |
| REG-S1317 | FIX | WEAK TEST | z.js:229 button is "Ask to join the game" for ID games; flow unchanged; test matches source text only, no rendered check. |
| REG-S1417 | OWNER-DECISION | CONFIRMED | Planner wording "cash, a voucher or a gift" (zc-flow-prizes.js:12) shipped as approved; 1-5 times needs the engine. |
| REG-S1430 | OWNER-DECISION | CONFIRMED | One-line strip is a redesign of the participant screen. |
| REG-S0513 | OWNER-DECISION | CONFIRMED | Same legal text as REG-S0639. |
| REG-S0511 | OWNER-DECISION | CONFIRMED | Site is noindex and has no per-language addresses; hreflang here contradicts the private-site rule. |

Totals: FIX 13 = 7 CONFIRMED, 2 WEAK TEST, 3 WRONG (partly fixed), 2 NEEDS OWNER (one count each for S0299 and S0642; S0449 counted under WRONG). ALREADY-OK 4 of 4 confirmed. OWNER-DECISION 12 of 12 confirmed. CANNOT 1 of 1 confirmed.

## What would turn this into a PASS
Either finish the four rows (inline sizes and fixed-size buttons to 44 px with the test widened to .js and .html; "My crowd", "Open my board" and the guide labels; the remaining "Employee ID" labels), or re-label REG-S0209, REG-S0449, REG-S0482 (and REG-S1316 if "everywhere" is the bar) as partly fixed with the remainder listed, send the "Enter your ID" and "I understand" tick-box questions to the owner, correct the "My crowd" note, and revert the non-tap-target ball sizes in D3.

## Not verified
- No test was run locally (RAM rule). "Fails before, passes after" is judged by reading the base and head sources against each assertion; CI proves "passes after" only.
- No browser or visual check of any layout after the 44 px changes (D3 is from reading the CSS).
- The built output (pages/public) was not produced; shipped/not-shipped is read from pages/build.mjs.
- Whether pack/gamelog.html matches the console repo's packages/game-pack copy.
- The redacted mailbox in the REG-S0501 claim.
- Other repos named in the rows (home, console, bingo, lucky draw).
- PR 82's content beyond its file list (one later `gh pr diff 82` call timed out; the file list was read successfully in the first call).
- Force-push history of the branch (the 5 commits listed by GitHub match the local worktree head).
