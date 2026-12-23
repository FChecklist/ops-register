AUDIT: FAIL
Head audited: 52dcd3afdd15692cf268a3421ed9f6c2882f96dc (independent session)

Repo FChecklist/vastu-draw, PR 61 (open, not draft, mergeable), base main at 34eacb0a9d9480423f098982300d9867dbd2e24e. Round-2 audit. Round 1 audited c9145e9 (PASS, Medium M1 and M2). Judged from the full diff (26 files, 6 commits, +364 / -29), the worktree C:\ct\build\w-vastu-fix (clean, at the exact head), and the CI job logs for the exact head. Nothing was installed, built or run locally. Nothing was pushed, merged, deployed or commented.

## Findings by severity

### Critical
None.

### Major

MJ1. The privacy notice, the terms page, the 404 page and the sample page become blank at 1000 px wide and more.
- `app.css:96-97`: `@media screen and (min-width:1000px){ body>*:not(.desktop-note){display:none!important} ... }`. The rule is not limited to the app page.
- `privacy.html:3`, `terms.html:3`, `404.html:3` and `sample.html:3` all load `app.css`. Their body holds only `<header class="pagehead">` and one `<div>` (line 4 of each file). Neither has the class `desktop-note`, and none of the four pages contains a `#desktopNote` (searched: 0 matches in each). So on a laptop or a tablet on its side every direct child of the body is hidden and the page is empty: no text, no note, no link back.
- The note on the app page itself links to these two pages (`index.html:14`, "Privacy · Terms"). A laptop user who follows either link gets a blank page.
- This is a change to how legal text is shown (the privacy notice, including the grievance contact, cannot be read on a laptop screen). It is not part of the owner's decision (hide the APP and show a note), and it contradicts the CHANGELOG line "Privacy and terms pages: the version stamp only" (`CHANGELOG.md:23`).
- No test catches it: the only test that opens `privacy.html` runs at 360 x 800 (`e2e/about-plan.spec.js:11`, `:83-84`); `e2e/mobile-only.spec.js` opens only `/index.html` at 1000 and 1366 px.
- Sumeet Vastu, the model for this rule, hides `#app` only, not every child of the body.
- Present since the first commit of the PR (7fbbdcb); round 1 did not find it.
- Fix (small): limit the rule to the app page (for example a class on the body of `index.html`, or list the app's own parts), and add a browser test that opens `privacy.html` and `terms.html` at 1366 px and expects the text to be visible.
- Evidence level: read from the CSS and the four HTML files. No other `!important` rule or inline style restores `display` on these pages (`app.css` has `!important` only in the print rules at lines 31, 65, 80). Not run in a browser by this audit.

### Medium
None new. Round-1 M1 and M2 are fixed (see below).

### Minor

m1. The tap-target test still does not list every tap target. Not in the selector (`e2e/mobile-only.spec.js:80`): the file-upload labels `label.btn` (`app.js:417`, `import.js:47`, `photos.js:64`), which get 44 px high from the base `.btn` rule and are wide by their text. Not opened: the reader, the import box, the yellow and red warning bars, the Suggested and After stages with a selection. Low risk (all use `button`, `select`, `input` or `.btn`, and the no-browser test bans any `min-height` under 44 px), but the title says "every".

m2. `mobile-only.test.js:59` ("no text in the loaded scripts tells the user to use arrow keys") strips only `/* */` comments, and is a source-text check. It is backed by a real browser check (`e2e/edit-plan.spec.js:540-551`), so fine.

m3. Still open from round 1, not claimed as fixed: `build_upload.py:29-30` still lists `laptop.css` and `laptop.js` for upload (harmless); the note does not say a narrow window also works; tests at 390 x 844 use a mouse, not touch, except the V2 test.

m4. Behaviour changes the owner should see in the approval request (stated in the CHANGELOG, `CHANGELOG.md:11`): widths 761 to 999 px now get the phone screen; the keyboard keys (arrows, R, Delete, Ctrl+Z, Ctrl+Y) are gone at every width; on a phone the bottom bar has 2 px gaps and the five zoom and undo buttons touch each other (`phone.css:26-30`).

m5. `e2e/mobile-only.spec.js` and `mobile-only.test.js` have no newline at the end of the file. Cosmetic.

## Were M1 and M2 truly fixed?

M1: YES.
- `app.css:89` `tr[data-obj]{cursor:pointer}` and `app.css:90` `#find{width:100%;margin:6px 0}`, the same two rules as `laptop.css:10-11`.
- Browser test that exercises the page, not the wording: `e2e/mobile-only.spec.js:158-170` reads the computed margin of `#find` (6 px top and bottom), compares its width with the inside width of the panel, and reads the computed cursor of the first object row, at 360 x 740. Cannot pass at c9145e9 (margin was 0, cursor was auto). Source-text check too: `mobile-only.test.js:52-57`.
- The builder's correction of round 1 is right: `#find` was already full width through `app.css:16` (`aside input:not([type=checkbox])...{width:100%}`); only the margin and the pointer were lost.

M2: YES.
- Width is now measured: `e2e/mobile-only.spec.js:88` `if (r.height < 43.5 || r.width < 43.5)`.
- Object rows are in the selector (`[data-obj]`, line 80) and the test asserts it really saw some (`:112`, count greater than 0). The CSS that makes a row 44 px: `app.css:92` `tr[data-obj] td{height:44px}`.
- Screens now opened: all ten steps, three panel sizes, Edit plan on at steps 2 to 4, a wall, a door and an object selected, About this plan, Compare, the report sheet, the Sync box, at 360 x 740 and 390 x 844 with touch on.
- CSS that makes the narrow controls 44 px wide: `phone.css:30` `#zoomers button{padding:7px 4px;min-width:44px}`, `phone.css:24` (Privacy and Terms links `min-width:44px`). To fit at 360 px: `phone.css:26-28` (bar gap 2 px, wraps if needed, less side padding on Back and Next). A new test checks the bottom bar stays on one line at 360 px (`e2e/mobile-only.spec.js:171-176`), and each step is checked for no sideways page scroll.
- Assertions were not loosened to make this pass: the 43.5 px limit is the same as in round 1, the selector only grew.

## Other round-2 claims

- Corner hint: `edit.js:36-37` now "Drag it to move it."; browser test `e2e/edit-plan.spec.js:540-551` selects a corner by a tap and checks the panel text and that "arrow keys" is absent. CONFIRMED.
- Skip reasons in titles: `e2e/edit-plan.spec.js:305`, `:423`, `:520` now carry "[skipped since 1.2.1: laptop keys, laptop.js is not loaded ...]" in the title. The two whole-file skips keep the reason in `test.skip(true, '...')`. Seven skipped, none deleted; the bodies of the skipped tests are unchanged. CONFIRMED.
- Round-2 commits (c9145e9..52dcd3a) touch 8 files only: `CHANGELOG.md`, `README.md`, `app.css`, `e2e/edit-plan.spec.js`, `e2e/mobile-only.spec.js`, `edit.js`, `mobile-only.test.js`, `phone.css`. c9145e9 is still in the history: no force-push.

## Whole-PR checks (afresh)

- Mobile-only as the owner accepted: note at 1000 px and more on the app page, with the 139 mark in Devanagari and its test; `laptop.css` and `laptop.js` not loaded, kept in the repo; phone screen below 1000 px; print rules untouched (the new rule is `screen` only). Correct for `index.html`; wrong for the other four pages (MJ1).
- Tests not weakened or deleted: moved tests changed only their viewport (1366 x 700 or the 1280 x 720 default to 390 x 844; Astro 1366 x 768 to 999 x 700). One assertion changed, correctly: `e2e/ten-steps.spec.js:15` `#steps` to `#stepPick`. No fixture or golden value changed.
- No payment code, price, seller identity, TEST_MODE or switch change. `version.json` keeps `drawFormat` 2 and `database` 0. `sync.js`, `sync-relay/`, `app.js`, `engine.js`, `build_upload.py`, `DEPLOYS.md` not touched. No secrets or new personal data in the diff.
- Legal text: `privacy.html:24` and `terms.html:14` change the "Last updated" date and version stamp only; wording unchanged. But see MJ1 for how the pages are shown.
- Wording rules: no "I / my", no "Rs", no tick box or Accept button, in the note or the new hint.
- Version stamps: 1.2.1 in `VERSION`, `version.json`, `index.html:15`, `privacy.html:24`, `terms.html:14`, `CHANGELOG.md:9` (change CHG-VDRW-20261223-001, "Not deployed"). `DEPLOYS.md` has no 1.2.1 row. Patch bump is acceptable.
- In-code comments and header blocks are present on the new and changed code. README updated.

## CI on the exact head 52dcd3a

| check | event | run | head | result |
|---|---|---|---|---|
| test | push | 51317840430 | 52dcd3a | success |
| test | pull_request | 51317851510 | 52dcd3a | success: 177 tests, 177 pass, 0 fail, 0 skipped (M1 test is number 82, arrow-keys test 83) |
| e2e | push | 51317840414 | 52dcd3a | success |
| e2e | pull_request | 51317851619 | 52dcd3a | success: 249 passed, 7 skipped; repeat steps 5 passed and 10 passed |

Four checks, all green, all on the exact head. `main` has no branch protection, so nothing is formally "required"; `test.yml` and `e2e.yml` are the only workflows. Nothing was skipped or disabled apart from the 7 laptop-key tests. Green CI does not cover MJ1 (no test opens the other pages at a laptop width).

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| V1 phones only | FIX | WRONG (in part) | Correct on `index.html`, with real browser tests; but the hide rule in `app.css:97` also blanks `privacy.html`, `terms.html`, `404.html` and `sample.html` at 1000 px and more (MJ1). |
| V2 tap targets 44 x 44 px | FIX | CONFIRMED | Width and height measured on all ten steps and six more screens at 360 and 390 px; rows counted. Small gaps in m1. |
| M1 lost phone rules | FIX | CONFIRMED | Both rules in `app.css:89-90`; computed-style browser test. |
| M2 width, rows, screens | FIX | CONFIRMED | See above. |
| Corner text `edit.js:36` | FIX | CONFIRMED | New text and a browser test on the real panel. |
| Skip reasons in titles | FIX | CONFIRMED | Three titles carry the reason; seven skipped, none deleted. |
| Sync "phone and laptop" wording | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | `sync.js:189`, `:195`, `privacy.html:10`, `:12`; privacy text is legal text and sync is off. Right to leave it. |
| V4 pinch zoom (`user-scalable=no`, `index.html:5`) | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | R5 says nothing about zoom; changing it would alter the drawing's two-finger zoom. Unchanged in the diff. |

## Not verified

- Nothing was run locally (no install, no build, no browser). MJ1 is from reading the CSS and the HTML, which is unambiguous, but it was not seen in a browser.
- That the new tests fail at base or at c9145e9: judged by reading, not by running.
- Which seven e2e tests were skipped: the CI log gives the count; it matches the seven skips in the diff.
- Look and feel on a real phone or tablet; the bottom bar with a phone's own fonts (CI checks Linux fonts only).
- Printing a report: no print test; judged from the CSS.
- How the host serves `/privacy` and `/terms` (the same files, by the links in the pages); the live site and any deploy were not checked. Nothing is deployed.
- The registry rows (ops-register) and the database version row for 1.2.1: outside this PR, not checked.
