# Console 0.4.10 independent audit B (6 Dec 2026)

Result: PASS (12 of 12 steps YES).
Repo: FChecklist/corporate-console, PR 22 (branch release/0.4.10), head 00153703e2e0e997081c336ee3d155cd5bb1c35b.
Method: fresh `gh repo clone` into C:\Users\Dell\AppData\Local\Temp\claude\aud-console0410-B, `gh pr checkout 22` (detached). Build and deploy checks run in that clone only. Nothing was deployed and nothing sent to Cloudflare or GitHub.
Note: the first GitHub API call failed on the network. The clone and PR reads succeeded on the first attempt, and the later push retry is recorded below.

## Steps

1. PR head starts with 00153703e2e0: YES (full sha 00153703e2e0e997081c336ee3d155cd5bb1c35b).
2. Version files say 0.4.10: YES (package.json "version": "0.4.10"; releases.json top entry 0.4.10).
3. `node build.mjs` with no --env: YES. Exit 1, message "Say which build this is: node build.mjs --env live ... There is no default", and no dist/ created.
4. `node build.mjs --env live`: YES. Exit 0. All 80 local module specifiers in dist/**/*.js carry `?v=00153703e2e0` (the 12-char commit). Zero local specifiers without `?v=`. Sample: `import { GAMES } from "./games.config.js?v=00153703e2e0"`.
5. dist/core/games.config.js after the live build: YES. `ENV = "live"`. housie.corporatetambola.com, bingo.corporatetambola.com, luckydraw.corporatetambola.com (all six games are *.corporatetambola.com).
6. _headers sets no-cache for HTML: YES. All 7 shipped HTML pages (/, /index.html, /signin.html, /signin, /pay-link.html, /pay-link, /changes.html, /changes, /404.html, /games/, /games/index.html, /owner-funnel/, /owner-funnel/index.html) have an explicit `Cache-Control: no-cache`.
7. Service worker network-first with new cache name v2 that deletes old caches: YES. public/sw.js fetches first and uses the cache only in the catch (offline). CACHE = "console-shell-v2". activate() deletes every cache key except CACHE and GRANT.
8. tools/deploy/deploy.mjs refuses a non-live build for branch main: YES. Preview dist with default branch main: "dist/ is a preview build, and branch main is the live console ... REFUSED", exit 1. envProblems(live, main) returns [] (env rule does not block live). Caveat, not a failure of this step: a live dry-run on main is currently refused by the freshness check, "the release time is in the future compared with the build", because releases.json releasedAt is 2026-12-06T12:00:00Z and the audit clock read 02:29 UTC. Deploy will be possible only after that time, or once the stamp is refreshed by the release procedure.
9. config/games.json uses corporate-luckydraw.pages.dev for Lucky Draw preview: YES (`"preview": "https://corporate-luckydraw.pages.dev"`).
10. errors.js has its own "wrong-address" message: YES. `wrongAddress(name)` in public/core/errors.js, mapped in `openError` for `r.error === "wrong-address"`.
11. "USD" never shown to users in the pay step (only "US$"): YES. The pay-step selector (zc-flow.js) labels are "₹ INR" and "US$". fmtUsd and moneyText emit "US$". currencyLabel emits "US$". "USD" appears only in code logic, comparisons, and the ?currency= parser.
12. New release test file (tests/release-0-4-10.test.ts) with the repo's runner: YES. `bun install` then `bun test --isolate tests/release-0-4-10.test.ts`: 11 pass, 0 fail, 69 expect() calls.

## Verdict

CONSOLE-0410-B PASS
