# Console 0.4.10 builder report (6 Dec 2026)

Result: BUILT, NOT DEPLOYED. Branch release/0.4.10 (base 3b508334d4ca = live 0.4.9), commit 00153703e2e0, PR https://github.com/FChecklist/corporate-console/pull/22 (into claude/master-console-complete-882589).
Edited on main laptop C:\ct\bld-console0410; tests run on partner laptop C:\work\g3\bld-console0410 (bundle transfer, one test file at a time).

## Root cause of the stale Start
- Live HTML gives boot.js `?v=<commit>`, but boot.js imports `./games.config.js`, `./api.js` etc. at plain addresses; the custom domain serves them `max-age=14400` (checked live: /core/games.config.js, /core/boot.js, /sw.js). Plus the ES-module cache.
- public/sw.js was cache-first (stale-while-revalidate): a kept "/" or script was shown before the network.

## Fixes
1. Cache: tools/cache-bust.mjs `versionImports` adds `?v=<commit>` to every local module address inside every shipped .js (static, dynamic, the view ternary, /copy/en.json; never /sw.js, sw.js untouched). _headers: `Cache-Control: no-cache` on /, every page, /copy/*. sw.js: network-first (kept copy only offline), cache `console-shell-v2` (activate drops v1).
2. Guards: `node build.mjs` refuses without `--env live|preview|test`; new tools/deploy/deploy.mjs refuses a dist that is not env live for branch main, then runs wrangler. RELEASE_RECIPE updated. config/games.json Lucky Draw preview = corporate-luckydraw.pages.dev.
3. errors.js: `wrong-address` -> "<game> could not be opened from this copy of the console. Please reload this page and press Start again. If it still does not open, write to hello@...".
4. public/core/currency.js: `?currency=INR|USD` (also inr, US$) on entry kept for the session (cg-currency), added to the game's one-time sign-in address (&currency=); game-pack zc-flow pay step preselects `?currency=` from its own address; host can still switch; otherwise IP default. Labels "US$".
5. Version 0.4.10 (releases.json, package.json, CHANGELOG, KNOWLEDGE 2n).

## Tests
- tests/release-0-4-10.test.ts: 11 pass. Falsify (tools/falsify-run.mjs, clean copy, revert->RED): 11 of 11 mutations CAUGHT (c0410-*).
- Full suite, 87 files one at a time on partner: all fail=0. Older release tests re-indexed for the new top entry; consent-decline M1 restarted-worker case now runs offline (intended network-first change).
- Pre-existing: falsify --lint-tests reports 43 missing mutation ids in older tests (not from this change).

## Open / needs
- Games must vendor this game-pack and keep `currency` through their signin.html redirect for the pay-step preselect to reach users.
- Browsers with the old v1 worker get sw.js update on next navigation (browser bypasses HTTP cache for sw.js, max 24 h).
- Deploy: `node build.mjs --env live`, `node tools/deploy/deploy.mjs --branch main` after merge + stamp. Not done.

## Restamp (owner order)
- releases.json 0.4.10 releasedAt 2026-12-06T12:00:00Z -> 2026-12-06T03:00:00Z (06 Dec 2026, 08:30 IST). version.json and footer text are generated from it at build (istText gives "06 Dec 2026, 08:30 IST"). No test held the old time; nothing else changed.
- Diff: releases.json only. Commit ee88e7d on PR 22. Re-run one at a time on partner: release-0-4-10, release-0-2-2, sitemap-content, deploy-dist = 0 fail.
