# Audit B, home 2.6.5 (PR 19), closed YES/NO check

Repo: FChecklist/corporate-home (the repo is `corporate-home`, not `corporate-games-home`; that is the product name in version.json). PR 19, branch `home-2.6.5-open-console`, base `home-2.6.4-refund-words`.
Head checked: `056f714ee48461b56783a9cb13be35d676905cea` (verified against `gh pr view 19` and `git rev-parse HEAD` after a fresh `git clone --no-checkout` into `C:\ct\aud-home265-b`, `core.autocrlf false`, checkout of the branch).
Diff base: `ce27a94` (2.6.4 head). No deploy, no Vercel, no secrets used. Build (`node tools/build.mjs`) reports `v2.6.5 (056f714)`.

## Steps

1. YES. version.json: `"version": "2.6.5"`; changes[0] is `"id": "2.6.5-01"` about the top-bar label ("now reads Open Console, with a capital C and a clear space").
2. NO. package.json `"version": "2.6.5"` (line 3) and package-lock.json top entry and `packages[""]` both 2.6.5 are YES; CHANGELOG.md line 5 has `## 2.6.5`. README.md has NO 2.6.5 mention: its only diff is the test line `npm test # T01-T32` (version string absent).
3. YES. docs/KNOWLEDGE.md line 8 "Version **2.6.5** (6 Dec 2026 ... fixes the top-bar button that read "Openconsole"", and line 60 describes the `oc-t` fix.
4. YES. `git grep -n "Open console" -- gate.js site.css index.html` returns no lines (exit 1). A repo-wide grep for "Open console" also returns only text in version.json/CHANGELOG/docs describing the old bug, and tests/falsify.mjs and tests/cases-v2.mjs where the wording is the deliberate break or the check's own bad-pattern regex (not visible site text).
5. YES. gate.js `openConsole()` for `nav.main` builds `<span class="oc-t"><span class="oc-open">Open</span>" "<span class="oc-c">Console</span></span>` (one text node of one real space); aria-label set to `"Signed in. Open Console"`. T32 confirms navText and navInner equal "Open Console" at 1280 and 1440 px.
6. YES. gate.js line 22: `if (!a.closest("nav.main")) { a.textContent = "Open Console"; return; }`, which covers page and bottom-bar `a[data-gate]` links. (The `data-demo` "Free up to 10 people" links are excluded by design and keep their own wording.)
7. YES. site.css lines 147 and 149 (900 to 1159.98 px and 1160 to 1279.98 px) hide `.oc-open` and capitalise `.oc-c`; min-width rules at 147, 148, 149, 150 and 152 keep the button width.
8. YES. gate.js: only `j.signedIn === true` calls `set(true)`; the fetch is `method: "GET"` with no `headers` option (only mode, credentials, cache, referrerPolicy, signal).
9. YES. `gate.js?v=3` and `site.css?v=11` on all 11 pages: 404, changes, contact, for-hr, games, how-it-works, index, offline, pricing, privacy, terms (grep of every tracked .html). Also `gate.js?v=3` in the same set and `site.css?v=11` in each.
10. YES. sw.js line 7: `const V = "home-v19";`.
11. YES. tests/cases-v2.mjs line 802 defines T32; it checks `navText === "Open Console" && navInner === "Open Console"` and `gap >= 2` px between the two spans.
12. YES. tests/falsify.mjs T32 mutations (5): (a) drop the `oc-t` span, `var t = a; t.className = ""`; (b) bring back the 2.6.4 two-span trailing-space layout (`o.textContent = "Open "`); (c) top-bar `c.textContent = "console"`; (d) page/bottom-bar `"Open console"`; (e) aria-label `"Signed in. Open console"`.
13. YES. tests/cases-v2.mjs T24 (lines 453 to 455) waits for and expects `textContent === "Open Console"` and `a.t === "Open Console"`.
14. YES. `git diff --stat ce27a94..HEAD`: 22 files, all Home site files (html, gate.js, site.css, sw.js, version.json, package*.json, README, CHANGELOG, docs/KNOWLEDGE.md, tests/cases-v2.mjs, tests/falsify.mjs). No .env, no secrets file, no other repo.
15. YES. `git grep -n -i usd` (26 hits) finds no visible USD wording: pricing.html JSON-LD `"priceCurrency": "USD"` (code value), `class="usd"` spans and their CSS (code), tests (code). Visible prices use "US$" (pricing.html lines 222 to 231). The binary `og-image.png` also matched; I viewed it, and it carries no USD text. Source pages were checked; `dist/` is not committed, so the built pages were produced locally and grep covers the same source text.
16. YES (ran). `node tests/run.mjs --only T32` (after `npm ci` and `node tools/build.mjs`): `ok T32 ... [35 checks, 8.5s]`, `1 cases, 35 checks, 0 failed`, exit 0. Browser: the Playwright chromium already present in the local ms-playwright cache; no download was needed.

## Result

HOME265-B FAIL 2 (only step 2 fails: README.md does not say 2.6.5; the other 15 steps are YES).

## Side notes (not part of the 16 steps)
- og-image.png (unchanged by this PR) shows five games (Tambola, Bingo, Tic Tac Toe, Snakes and Ladders, Luck by Chance). The 2.2.1 note says Home shows three games. Pre-existing, outside this PR; flagged for the owner.
- Local RAM was about 780 MB free of 8 GB during the run; the T32 run took 8.5 s and finished cleanly.
- The clone's `tests/last-run.json` was rewritten by the test runner in `C:\ct\aud-home265-b` only; it is not part of this report.
