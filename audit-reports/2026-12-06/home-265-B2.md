# Audit B round 2: corporate-home PR 19, branch home-2.6.5-open-console

- Repo: FChecklist/corporate-home, PR 19
- Head audited: 896ba8853ceec3236c37a28699a91f12a22f3560 (verified with git rev-parse HEAD on a fresh `git clone --no-checkout` into C:\ct\aud-home265-b2, core.autocrlf false)
- Base for diffs: ce27a94 (2.6.4 head). Round 1 head 056f714ee484 for the README-only diff.
- Build: `npm ci`, `node tools/build.mjs` (built 11 pages, version v2.6.5 (896ba88)).

## Steps

1. YES. version.json: `"version": "2.6.5"`; first `changes` entry is `"id": "2.6.5-01"` about the Open Console label.
2. YES. package.json:3 `"version": "2.6.5"`; package-lock.json:3 and :9 (top entry, root and packages[""]) `2.6.5`; README.md:5 `Current version: 2.6.5`; CHANGELOG.md:5 `## 2.6.5 (6 Dec 2026)`.
3. YES. docs/KNOWLEDGE.md:8 "Version **2.6.5** ... fixes the top-bar button that read "Openconsole": it now reads "Open Console" everywhere (case T32)".
4. YES. `git grep -n "Open console" -- gate.js site.css index.html` returns no matches (exit 1). The case-insensitive grep only matched correct "Open Console" and comments, so no lowercase visible text or aria-label exists.
5. YES. gate.js:22 sets non-nav text to "Open Console"; for nav.main (lines 23-30) the text is an inner span `oc-t` containing `oc-open` "Open", a real space text node, and `oc-c` "Console", so textContent is "Open Console". gate.js:40 sets aria-label "Signed in. Open Console". (Note: at 900-1279 px CSS hides `.oc-open`, so only "Console" is visible there, as step 7 requires; the DOM text stays "Open Console".)
6. YES. gate.js:22 `if (!a.closest("nav.main")) { a.textContent = "Open Console"; return; }` covers the page and bottom-bar (`.tabbar`) buttons; T32 also checks these in the browser (`others` all "Open Console").
7. YES. site.css:147 hides `.oc-open` and capitalises `.oc-c` at min-width 900 to 1159.98 px; site.css:149 does the same for 1160 to 1279.98 px; min-width rules are kept at lines 147, 148, 149, 150 and 152.
8. YES. gate.js:55 `if (j && j.signedIn === true) set(true)`; only `signedIn === true` sets the signed-in state. The fetch options (gate.js:53) are method GET, mode cors, credentials include, cache no-store, referrerPolicy no-referrer, signal. There is no `headers` option.
9. YES. gate.js?v=3 in 404.html:45, changes.html:50, contact.html:49, for-hr.html:52, games.html:70, how-it-works.html:53, index.html:162, offline.html:45, pricing.html:253, privacy.html:67, terms.html:53 (11 pages). site.css?v=11 in 404.html:14, changes.html:15, contact.html:15, for-hr.html:15, games.html:15, how-it-works.html:15, index.html:43, offline.html:14, pricing.html:199, privacy.html:15, terms.html:15 (11 pages).
10. YES. sw.js:7 `const V = "home-v19";`.
11. YES. tests/cases-v2.mjs:802 `T32` checks navText and navInner === "Open Console", aria-label === "Signed in. Open Console", and a gap of at least 2 px between `.oc-open` and `.oc-c` (`r.gap >= 2`), plus a check that the old wordings are detectable (BAD regex).
12. YES. tests/falsify.mjs:125-129 (T32 block) has 5 mutations: (a) `var t = document.createElement("span")...` replaced so the two words are flex items again (the oc-t wrapper removed); (b) the 2.6.4 bug, `o.textContent = "Open "` appended as separate items; (c) `c.textContent = "Console"` changed to `"console"`; (d) `a.textContent = "Open Console"` changed to `"Open console"` for page and bottom-bar buttons; (e) aria-label changed to "Signed in. Open console".
13. YES. tests/cases-v2.mjs:419-470 (T24): line 35 waits for text `=== "Open Console"`; line 37 asserts every Sign in button `a.t === "Open Console"`.
14. YES. `git diff --stat 056f714ee48461b56783a9cb13be35d676905cea..HEAD` gives `README.md | 2 ++`, `1 file changed, 2 insertions(+)`.
15. YES. `git diff --stat ce27a94..HEAD` lists 22 files, all Home site files (404.html, CHANGELOG.md, README.md, changes.html, contact.html, docs/KNOWLEDGE.md, for-hr.html, games.html, gate.js, how-it-works.html, index.html, offline.html, package-lock.json, package.json, pricing.html, privacy.html, site.css, sw.js, terms.html, tests/cases-v2.mjs, tests/falsify.mjs, version.json). No .env file, no other repo. The only secret-like matches in those files are documentation text and test identifiers, not credentials.
16. YES. `node tests/run.mjs --only T32`: `ok T32 ... [35 checks, 11.7s]`, `1 cases, 35 checks, 0 failed`. Required failures: 0.

## Result

All 16 steps YES.

HOME265-B2 PASS (all YES)
