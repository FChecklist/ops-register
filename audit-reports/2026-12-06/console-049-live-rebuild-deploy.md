# Console 0.4.9 rebuilt as live build and deployed (6 Dec 2026)

Result: LIVE. Deploy 303b22ce (Cloudflare Pages corporate-console, branch main). Rollback 3c14a70d (the preview-built 0.4.9); also 5b57b907 (0.4.8).
No code change: 0.4.9 rebuilt as live build.

## Source
- Fresh clone C:\ct\dep-con049-live of FChecklist/corporate-console, branch release/0.4.9-stamp, commit 3b508334d4ca (matches live /version.json commit and dossier record).
- Proof the old live was a preview build of this commit: live core/games.config.js and core/api.js byte-identical (sha256) to `node build.mjs --env preview` output from this clone.

## Diff live vs preview build
Files differing: core/games.config.js, _headers (CSP connect-src origins), index.html, changes.html, games/index.html (robots meta, canonical/og/ld+json URLs, game links), gamesbar.js (console URLs), llms.txt, robots.txt, sitemap.xml, version.json (env, builtAt). Every difference is env-dependent (pages.dev -> corporatetambola.com hosts, noindex -> index). No other file differs.

## Live checks after deploy
- /core/games.config.js: ENV "live", CONSOLE_ORIGIN https://console.corporatetambola.com, origins housie./bingo./luckydraw.corporatetambola.com.
- /version.json: 0.4.9, env live, commit 3b508334d4ca. Home 200.
- housie/bingo/luckydraw: home 200, /api/console/capabilities 200 (0.35-0.72 s, no slowness), handoff OPTIONS 204.
- Not done: signed-in Start click (needs owner sign-in).

## Follow-up
Hardening per RCA: make build.mjs require explicit --env / refuse preview on production; fix stale luckydraw preview host in config/games.json.
