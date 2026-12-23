AUDIT: PASS
Head audited: c9145e92a5455fc87a9317bb4664e8ea05ebd93d (independent session)

Repo FChecklist/vastu-draw, PR 61, base main at 34eacb0a9d9480423f098982300d9867dbd2e24e. Product P10 Vastu Draw, row V1 (mobile only). This PR implements owner decision A of 23 Dec 2026 (review item OD-13), not audit FAIL rows. Judged from the diff (25 files, 3 commits), the worktree at the exact head, and CI. Nothing was installed, built or run locally. Nothing was pushed, merged, deployed or commented.

## Findings by severity

### Critical
None.

### Major
None.

### Medium

M1. Two phone-screen style rules were lost when `laptop.css` stopped being loaded; the builder did not mention it.
- `laptop.css:10` `tr[data-obj]{cursor:pointer}` and `laptop.css:11` `#find{width:100%;margin:6px 0}` are NOT scoped to `body.laptop`. They applied on the phone screen too. Neither rule exists in `app.css` or `phone.css` (searched both).
- Effect at this head: on step 4 (Objects) the search box `#find` (`views.js:32`) is no longer full width and loses its 6 px margin. It still works and is still 44 px high (`phone.css:17`). The pointer cursor matters only with a mouse.
- This contradicts the CHANGELOG line "the phone steps are the same" (`CHANGELOG.md:11`). No test catches it (no test measures the width of `#find`).
- Fix is two lines: copy both rules into `app.css`. Cosmetic, not a function loss, so it does not fail the PR, but the owner should know before deploy.

M2. The new tap-target test does not measure every thing a finger taps (`e2e/mobile-only.spec.js:78`).
- The selector is `button, select, input, textarea, a[href], [role=button]`. The object rows `tr[data-obj]` (tapped to pick an object, `views.js:27` and `views.js:43`) are not in it. With `body.phone td{padding:10px 4px}` (`phone.css:23`) and 14 px text at line height 1.4, a row is about 40 px high by reading, which is under 44 px. Not measured in a browser by this audit (no builds allowed), so this is "likely", not "proven".
- Only HEIGHT is measured (`r.height < 43.5`, line 86). Width is not. The zoom buttons have `padding:7px 9px` (`phone.css:24`) and may be narrower than 44 px.
- Screens not opened by the test: Edit plan on (edit bar and edit panel), a selected wall, door or object, the Compare screen, the report sheet, the reader, the Sync box, the yellow and red warning bars. All of these use `button`/`select`/`input`, which get 44 px from the base rule (`app.css:6`), and the no-browser test checks there is no `min-height` under 44 px in either stylesheet, so the risk is low. It is still not "every tap target", as the test title and the builder's CSV say.
- Verdict for V2: the fix is real and the named controls are covered; the claim "every" is wider than the test.

### Minor

m1. Behaviour change the owner should know about (asked in the task): widths 761 to 999 px. Before, these widths got the laptop screen (step list on the left, room list, keyboard keys, Compare side by side). Now they get the phone screen (`views.js:76`, `phone.js:49-51`). So a tablet held upright (768 to 834 px) and a narrow laptop window now show the phone layout, and Compare shows one plan at a time there (`compare.js:100-101`). A tablet on its side (1024 px and more) shows the note "Open this page on your phone". This follows from the decision (phones only, same 1000 px line as Sumeet Vastu) and is stated in the CSV and the CHANGELOG, but it is a visible change and was not one of the words in the owner's decision. Recommend the owner is told in the approval request.

m2. Keyboard keys are gone from the shipped app. Plainly: arrows (move), Shift+arrows, R (turn), Delete and Backspace (remove), Ctrl+Z and Ctrl+Y (undo, redo) lived only in `laptop.js:25-42`, which is no longer loaded. No width has them now. Undo and Redo remain as on-screen buttons (`app.js:546`, `edit.js:203-205`). The seven skipped tests tested only these keys, so skipping them removes no coverage of anything that still ships.

m3. Stale wording left in the shipped app: `edit.js:36` still tells the user "Drag it, or use the arrow keys on a laptop." The arrow keys no longer work anywhere. Not changed by this PR; should be cut in a follow-up.

m4. Sync wording still says "phone and laptop": `sync.js:189`, `sync.js:195`, and the privacy notice `privacy.html:10` and `privacy.html:12` ("phone-and-laptop sync"). With phones only, this is now out of step. The builder was right not to touch privacy text (legal text needs the owner). NEEDS OWNER: decide the new wording (sync is still off).

m5. Skip reasons: the two whole-file skips carry the reason in the test report (`e2e/compare-keys.spec.js:11`, `e2e/locked-keys.spec.js:11`, `test.skip(true, '...')`). The three skips in `e2e/edit-plan.spec.js:305`, `:423`, `:520` carry the reason only as a code comment on the two lines above; `test.skip('title', fn)` puts no reason in the report. All seven have a written reason; three are not visible in the test output.

m6. `build_upload.py:29-30` still lists `laptop.css` and `laptop.js` in the upload list, so a deploy would still upload two files no page loads. Harmless (about 4 KB, no secrets), and the build check in CI passes. Tidy up or leave, owner's call; noted only.

m7. The V1 note differs from Sumeet Vastu's in wording, by design. Sumeet Vastu: "Open this on a phone, or in a narrow side pane (360 to 480 px wide)." Vastu Draw: "Vastu Draw is made for phones. Open this page on your phone." (`index.html:14`). The Vastu Draw note does not tell a laptop user that a narrow window also works. Fine under "phones only"; noted.

m8. The sideways-scroll check (`e2e/mobile-only.spec.js:104`) reads `document.documentElement.scrollWidth` on each of the ten steps at 360 and 390 px. It is not repeated after the panel is resized or after About this plan opens. Content clipped inside a box with its own overflow would not show in this number. Adequate for "the page does not scroll sideways"; not a proof that nothing is cut off.

m9. The moved tests now run with a mouse at 390 x 844, not with touch (only the new V2 test sets `hasTouch` and `isMobile`). Same as before for the phone tests in this repo; noted.

## What was checked, point by point

1. V1.
   - Threshold: `app.css:92` `@media screen and (min-width:1000px)`. Sumeet Vastu `styles.css:7-8` (read with `gh api`): `.desktop-note { display: none; ... }` and `@media (min-width: 1000px) { .desktop-note { display: block; } #app { display: none; } }`. Same 1000 px line. CONFIRMED.
   - Note: `index.html:14`, with the 139 mark (`<span class="m139">१३९</span>`) and links to `privacy.html` and `terms.html`. No "I / my", no tick box, no Accept button, no rupee text. CONFIRMED.
   - Printing: the new rule is `screen` only; the print rules at `app.css:31`, `:65`, `:80` are untouched, and `.desktop-note` is `display:none` by default, and `body>*:not(#sheet)` is hidden in print anyway. CONFIRMED by reading. No print test was added.
   - `laptop.css` and `laptop.js`: not in `index.html` (lines 10 and 40 of the old file removed); both files still in the repo, unchanged. The e2e test also checks no request is made for them. CONFIRMED. See M1 for the side effect.
   - Start-up lines: `laptop.js:45-46` (`matchMedia(...).addEventListener("change", useScreen); useScreen();`) are now at `phone.js:49` and `:51`, same place in the page order (laptop.js came straight after phone.js). One line was added (`phone.js:50`): refit the drawing when a wide window becomes narrow. `laptop.js` also wrapped `Screen.build.phone` to move the step bar back after the header; with no laptop screen the bar never leaves, so nothing is lost. CONFIRMED.
   - Tests: `e2e/mobile-only.spec.js` "V1: phones only" runs the real page at 1000 and 1366 px (note visible, header, main, board, footer, tools hidden, no laptop requests, no page errors), at 360 and 999 px (app visible, note hidden, phone screen), and 1280 px made narrow (drawing has a real size). These exercise the code path, not just wording. They cannot pass at base (no `#desktopNote` there). `mobile-only.test.js` V1 checks are source-text checks; weak alone, fine beside the browser tests.

2. Skips and the move to 390 x 844. Seven skipped: two in `compare-keys`, two in `locked-keys`, three in `edit-plan`. None deleted. All seven test keys that exist only in `laptop.js`. The tap half of one skipped test is kept as a new phone test (`e2e/edit-plan.spec.js:540`). Moved to 390 x 844: `edit-plan`, `round-1-1-1`, `round24-windows` (three places), `round26`, `round27`, `round28`, `round29`, `ten-steps`, and the Playwright default (`playwright.config.js:9`). Astro's third size went from 1366 x 768 to 999 x 700. No assertion was weakened in the moved tests except `ten-steps.spec.js:15`, which now looks for `#stepPick` instead of `#steps` (correct: the step bar is hidden on the phone screen). No fixture or golden value changed, and the golden-master test passes at the new size. Coverage of what still ships is not weakened. Lost: any browser test of the laptop screen, which no longer ships.

3. V2. CSS changes found for every control the builder lists (`app.css:6`, `:59`, `:71`, `:87`; `phone.css:8`, `:14`, `:17`, `:20`, `:21`). The measuring test loops `go(0)` to `go(9)` (all ten steps), then the panel handle in its three sizes, then About this plan, at 360 x 740 and 390 x 844 with touch on; and checks `scrollWidth <= viewport width` on each of the ten steps, so 360 px has no sideways page scroll in CI. Limits: see M2 and m8.

4. V4. R5 text in `governance/UX-STANDARD-2026-12-23.md:13`: "Finger first. Tap targets are large enough for a finger. No hover-only actions. Works at 360 px wide." It says nothing about zoom. `index.html:5` (`user-scalable=no`) is unchanged. Leaving it and asking the owner is right: turning page zoom on would change how the drawing's own two-finger zoom behaves, which is a flow change. OWNER-DECISION is the correct outcome.

5. Scope. Not changed: `app.js`, `engine.js`, `edit.js`, `import.js`, `compare.js`, `about.js`, `astro.js`, `compass.js`, `sync.js`, `sync-relay/`, `e2e/fixtures/`, `build_upload.py`, `DEPLOYS.md`. `version.json` keeps `drawFormat` 2 and `database` 0. `privacy.html:24` and `terms.html:14`: the "Last updated" date and version stamp only. Version is 1.2.1 in `VERSION`, `version.json`, `index.html:15`, `CHANGELOG.md:9`; CI's version check passes. `DEPLOYS.md` has no 1.2.1 row: not deployed. No payment code, prices, secrets, TEST_MODE or personal data touched. Three ordinary commits, no force-push seen. Patch bump is right for the size of the change, though m1 and m2 are user-visible removals.

6. CI on the exact head c9145e9 (read from the run records and job logs):
   - `test` (push, run 51307826411): success. `test` (pull_request, run 51307955510): success, 175 tests, 175 pass, 0 fail, 0 skipped; the five new V1 and R5 tests are numbers 77 to 81.
   - `e2e` (push, run 51307826427): success. `e2e` (pull_request, run 51307955703): success, 247 passed, 7 skipped; then the two repeat steps, 5 passed and 10 passed.
   - Four checks, all green. Branch `main` has no branch protection, so no check is formally "required"; these two workflows are all that exist. No check was skipped or disabled.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| V1 | FIX | CONFIRMED | Note at 1000 px and more, same line as Sumeet Vastu; app hidden; print untouched; laptop files kept, not loaded; real browser tests. Side effects: M1 (two lost style rules), m1 (761 to 999 px now phone screen), m2 (keyboard keys gone). |
| V2 | FIX | WEAK TEST | Named controls are 44 px and measured on all ten steps and About at 360 and 390 px; but height only, object rows and several screens not measured (M2). |
| V4 | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | R5 does not mention zoom; `user-scalable=no` left alone; options A and B are fairly put. |

## Not verified

- Nothing was run locally (no install, no build, no browser). All behaviour claims rest on reading the code and on the CI results for the exact head.
- The real height of an object row (`tr[data-obj]`) and the real width of the zoom buttons and of `#find` on a phone: read from CSS, not measured.
- That the new tests fail at base 34eacb0: judged by reading (the note, the 44 px values and `mobile-only` files do not exist at base), not by running.
- Which individual e2e tests were the 7 skipped: the CI reporter prints counts only; the count matches the 7 skips in the diff.
- Look and feel on a real phone or tablet, in either direction. The builder says the same.
- Printing a report after this change: no print test exists; judged from the CSS only.
- The live site and any deploy: none was made and none was checked.
- The first `gh pr view` call timed out once; the second returned head c9145e92... and base 34eacb0a..., matching the task.
