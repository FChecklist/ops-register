AUDIT: PASS
Head audited: e5a4abe8b8fcdffb641fb59853dd9b30dff85138 (independent session)

Repo FChecklist/vastu-draw, PR 61 (open, not draft, mergeable), base main at 34eacb0a9d9480423f098982300d9867dbd2e24e (main has not moved). Round-3 audit. Round 2 audited 52dcd3af (FAIL, one Major MJ1). Judged from the full diff against base (26 files, 8 commits, +396 / -38), the round-3 diff 52dcd3af..e5a4abe8 (5 files, +40 / -9), the worktree C:\ct\build\w-vastu-fix (clean, at the exact head) and the CI job logs for the exact head. Nothing was installed, built or run locally. Nothing was pushed, merged, deployed or commented.

## Findings by severity

### Critical
None.

### Major
None. Round-2 MJ1 is fixed (see below).

### Medium
None.

### Minor

m1. The new "other pages" browser test checks that the header, the 139 mark, the first body div and one phrase are visible (`e2e/mobile-only.spec.js:181-194`). It does not compare the look of the pages with the look before 1.2.1 (no screenshot or computed-style comparison). "Exactly as before" is therefore proven by reading the CSS (below), not by the test. For privacy and terms the phrase checked is "Last updated", near the foot of the page, which is enough to show the text block is shown.

m2. Still open from rounds 1 and 2, none claimed as fixed: the tap-target test does not list the file-upload labels `label.btn` and does not open the reader, the import box or the warning bars (title says "every"); `build_upload.py:29-30` still lists `laptop.css` and `laptop.js` for upload (harmless, now stated in `CHANGELOG.md:21`); the note does not say a narrow window also works; tests at 390 x 844 use a mouse, not touch, except the V2 test.

m3. For the owner to see in the approval request, all now stated in `CHANGELOG.md:9`, `:11`, `:18`, `:22` and in the PR body ("Audit round 2"): widths 761 to 999 px now get the phone screen; the keyboard keys (arrows, Shift+arrows, R, Delete, Backspace, Ctrl+Z, Ctrl+Y) are gone at every width; the five bottom-bar buttons touch each other and the bar has 2 px gaps (`phone.css:26-30`). These are consequences of the accepted decision, not new in round 3.

m4. `e2e/astro-layer.spec.js:1` header block still says version 1.2.0 although the file changed in 1.2.1 (the comment text itself names 1.2.1). Cosmetic.

## Is the round-2 Major (MJ1) truly fixed? YES.

- The rule: `app.css:97-98` is now `@media screen and (min-width:1000px){ body.app>*:not(.desktop-note){display:none!important} ... }`. It can only match children of a body that has the class `app`.
- Only the app page has that class: `index.html:12` `<body class="app">`. The other four pages have `<body style="margin:0">` with no class: `privacy.html:4`, `terms.html:4`, `404.html:4`, `sample.html:6`. There are five HTML files at the repo root and no others.
- No script can add the class to another page: the four pages load no script at all. On the app page no script replaces the body's class list (only `classList.toggle / add / remove` of `phone`, `laptop`, `tall`, `gone`: `views.js:79-80`, `phone.js:13-14`, `:42`), so the class `app` stays and the app is still hidden at 1000 px and more.
- No other CSS uses `.app` (searched `app.css`, `phone.css`, `laptop.css`).
- Browser test that exercises the pages: `e2e/mobile-only.spec.js:181-194`, 4 pages x 3 widths (1366 x 768, 1000 x 700, 360 x 740) = 12 tests; each expects `header.pagehead`, its `.m139` mark, the first `body > div` and a phrase of the page to be visible. With the old rule the header and the div were `display:none` at 1366 and 1000 px, so 8 of the 12 must fail at 52dcd3af (judged by reading, not run). CI ran them: e2e total went from 249 to 261 passed.
- No-browser check: `mobile-only.test.js:63-72` asserts `<body class="app">` in `index.html`, that no unscoped `body>*:not(.desktop-note)` is left in `app.css` (comments stripped), that each of the four pages loads `app.css` and has no `app` class on its body. The older assertion at `mobile-only.test.js:24` was changed only to follow the new selector (`body\.app>`); it is stricter, not weaker.
- The app page still behaves as the owner accepted: `e2e/mobile-only.spec.js:15-70` (note at 1000 and 1366 px with the mark, app parts hidden, laptop files not requested; app at 360 and 999 px; a wide window made narrow) is unchanged and green.

## Do the legal pages render exactly as before at every width? YES, by reading.

Every `app.css` change in the whole PR, and whether it can match anything in `privacy.html`, `terms.html`, `404.html` or `sample.html`:
- `app.css:6` min-height 38 to 44 px on `button, .btn, select, input, textarea`: the four pages contain none of these (searched: no button, input, select, textarea, label, `.btn`).
- `app.css:59` `#syncButton`, `app.css:71` `#aboutBtn`, `:87` `label.check`, `:89` `tr[data-obj]`, `:90` `#find`, `:92` `tr[data-obj] td`: none of these ids, classes or attributes exist in the four pages.
- `app.css:96` `.desktop-note{display:none}` and the two `.desktop-note` rules inside the media block: no such element on the four pages.
- `app.css:98` the hide rule: `body.app` only.
- `phone.css` is loaded by `index.html` only; the four pages load `app.css` alone (and `sample.html` its own small style block, unchanged).
- The pages themselves: `privacy.html:24` and `terms.html:14` change the "Last updated" date and the version number only; `404.html` and `sample.html` are not in the diff. No legal wording changed.
So no changed rule reaches these pages; below and above 1000 px they are as at base.

## Whole-PR checks (afresh)

- Mobile-only as the owner accepted (decision A, 23 Dec 2026): on the app page the note with the Devanagari 139 mark at 1000 px and more, the phone screen below; `laptop.css` and `laptop.js` kept in the repo, not loaded (`index.html:10`, no `laptop.js` script tag); the screen start moved to `phone.js:45-51`; `views.js:74-76` uses the phone screen when no laptop screen exists. Print rules untouched (the rule is `screen` only).
- Tests not weakened or deleted: no file deleted. Existing browser tests changed only their viewport (1366 x 700 to 390 x 844; Astro 1366 x 768 to 999 x 700; default 1280 x 720 to 390 x 844 in `playwright.config.js:9`). One assertion follows the layout: `e2e/ten-steps.spec.js:15` `#steps` to `#stepPick`. Seven laptop-key tests are skipped with the reason beside them (`compare-keys`, `locked-keys` whole file; three in `edit-plan.spec.js:305`, `:423`, `:520`), bodies unchanged; the tap part of one is kept as a new test (`edit-plan.spec.js:540-550`). No fixture or golden value changed. Round 3 changed no existing test body, only added tests and one stricter regex.
- No payment code, price, seller identity, TEST_MODE or switch change. `version.json` keeps `drawFormat` 2 and `database` 0. `sync.js`, `sync-relay/`, `app.js`, `engine.js`, `build_upload.py`, `DEPLOYS.md` are not in the diff. No secrets and no new personal data in the diff.
- Wording rules: no "I / my", no "Rs", no tick box or Accept button in the note or the new hint; India is not used other than as a place (terms text unchanged).
- Version stamps: 1.2.1 in `VERSION`, `version.json`, `index.html:15`, `privacy.html:24`, `terms.html:14`, `CHANGELOG.md` (1.2.1 section, change CHG-VDRW-20261223-001, "Not deployed"). `DEPLOYS.md` has no 1.2.1 row, which is right for an undeployed build. A patch bump is acceptable.
- Round-3 scope: `CHANGELOG.md`, `app.css`, `e2e/mobile-only.spec.js`, `index.html`, `mobile-only.test.js` only. Both test files now end with a newline (checked the last bytes). 52dcd3af and c9145e9 are still in the history: no force-push.
- Comments and header blocks are present on the new and changed code; README has the 1.2.1 section.
- The PR body carries an "Audit round 2" section with the new head, the fix, the test and the three behaviour notes (761 to 999 px, removed keys, touching buttons).

## CI on the exact head e5a4abe8

| check | event | run | head | result |
|---|---|---|---|---|
| test | push | 51321315886 | e5a4abe8 | success |
| test | pull_request | 51321325019 | e5a4abe8 | success: 178 tests, 178 pass, 0 fail, 0 skipped (the new scope check is number 84) |
| e2e | push | 51321315821 | e5a4abe8 | success |
| e2e | pull_request | 51321325017 | e5a4abe8 | success: 261 passed, 7 skipped; repeat steps 5 passed and 10 passed |

Four checks, all green, all on the exact head. `main` has no branch protection, so nothing is formally "required"; `test.yml` and `e2e.yml` are the only workflows. Nothing skipped or disabled apart from the 7 laptop-key tests.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| MJ1 hide rule blanked the other pages | FIX | CONFIRMED | Rule scoped to `body.app` (`app.css:98`), class only on `index.html:12`; 12 browser tests on the four pages at three widths plus a no-browser scope check. |
| V1 phones only | FIX | CONFIRMED | Correct on the app page, with real browser tests; the other pages are no longer touched. |
| V2 tap targets 44 x 44 px | FIX | CONFIRMED | Unchanged since round 2; width and height measured on ten steps and six more screens. Gaps in m2. |
| M1 lost phone rules | FIX | CONFIRMED | `app.css:89-90`; computed-style browser test. |
| M2 width, rows, screens | FIX | CONFIRMED | As round 2. |
| Corner text `edit.js:36-37` | FIX | CONFIRMED | New text and a browser test on the real panel. |
| Skip reasons in titles | FIX | CONFIRMED | Seven skipped, none deleted. |
| Final newline in the two test files | FIX | CONFIRMED | Both end with a newline. |
| CHANGELOG and PR body state 761 to 999 px, removed keys, touching buttons | FIX | CONFIRMED | `CHANGELOG.md:9`, `:11`, `:18`, `:22`; PR body "Audit round 2". |
| Sync "phone and laptop" wording | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | Privacy text is legal text and sync is off; right to leave it. |
| V4 pinch zoom (`user-scalable=no`, `index.html:5`) | OWNER-DECISION | CONFIRMED (NEEDS OWNER) | Unchanged in the diff. |

## Not verified

- Nothing was run locally (no install, no build, no browser). That the legal pages look exactly as before is from reading every changed CSS rule against the four pages; it was not compared by screenshot.
- That the 8 new tests at 1366 and 1000 px fail at 52dcd3af: judged by reading, not by running.
- The names of the 12 new browser tests in the CI log (the reporter prints counts only); the count 249 to 261 matches.
- Look and feel on a real phone or tablet; the bottom bar with a phone's own fonts.
- Printing a report: no print test; judged from the CSS.
- How the host serves `/privacy` and `/terms`; the live site was not opened. Nothing is deployed.
- The registry rows (ops-register) and the database version row for 1.2.1: outside this PR, not checked.
