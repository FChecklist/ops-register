# Console 0.4.9: "could not open that game" on Start, and "Lucky Draw is slow" (RCA, 6 Dec 2026)

Status: diagnosed, NOT fixed, NOT deployed.

## Root cause
Console 0.4.9 on console.corporatetambola.com was deployed from a **preview build**, not a live build.
`build.mjs` defaults to `--env preview` (corporate-console `build.mjs:153`, `get("--env", "preview")`; origins chosen at `build.mjs:54`, `g[env]`).

Live check of https://console.corporatetambola.com/core/games.config.js:
- `export const ENV = "preview"`, `CONSOLE_ORIGIN = "https://corporate-console.pages.dev"`
- game origins: corporate-tambola.pages.dev, corporate-bingo.pages.dev, **corporate-lucky-draw.pages.dev** (this host does not exist; the real project is corporate-luckydraw.pages.dev)

### Why Start fails although handoff answers 200
Housie answers the handoff with `url = ${PUBLIC_ORIGIN}/signin.html?t=...` = `https://housie.corporatetambola.com/signin.html?...`
(corporate-tambola `apps/edge/src/console-bridge/bridge.ts:236`, origin from `console-adapter.ts:59` / `brand.ts:16`).
The console then requires the address to start with ITS configured origin:
corporate-console `public/core/api.js:125`
`if (!url.startsWith(g.origin + "/signin.html?t=")) return { ok: false, error: "wrong-address" };`
g.origin is `https://corporate-tambola.pages.dev`, so the check fails -> `wrong-address` -> `openError()` falls through to OPEN_FAILED (`public/core/errors.js:8,10`) -> toast "The system could not open that game just now".
Same check at `api.js:166` (Start from an earlier game).

### Why "Corporate Lucky Draw is slow"
The console calls https://corporate-lucky-draw.pages.dev (no such host, curl = 000) -> `unreachable` -> `couldNotReach()` "is slow, try again".

## Not the cause
- Housie 1.17.7 handoff/CORS: OPTIONS and POST on both corporate-tambola.pages.dev and housie.corporatetambola.com give 204/403 with `Access-Control-Allow-Origin: *`; bogus key -> 403 "Only the organizer..." (as designed). The 1.17.7 diff in console-adapter.ts / console-origin.ts only swaps the PAY_VIA_CONSOLE reader; the handoff route is unchanged.
- Housie origin did not change: deployment b5907db6 (1.17.6) and 861dda52 (1.17.7) both report `"origin":"https://housie.corporatetambola.com"` in /api/console/capabilities.

## Bingo 1.8.4 and Lucky Draw 1.6.4
- Bingo: capabilities origin = https://bingo.corporatetambola.com; console has corporate-bingo.pages.dev -> Start fails with the same wrong-address toast (inferred from code + live origins; not clicked, no sign-in).
- Lucky Draw: console cannot reach it at all (wrong pages.dev host) -> "slow"; Start would also fail.
- CORS preflight on Bingo and Lucky Draw handoff: 204, `Access-Control-Allow-Origin: *` (fine).

## Proposed minimal fix (no code change)
Rebuild and redeploy the SAME console 0.4.9 commit as a live build:
`node build.mjs --env live` then `wrangler pages deploy dist --project-name corporate-console`.
Check after deploy: /core/games.config.js shows `ENV = "live"` and origins housie./bingo./luckydraw.corporatetambola.com; then Start on Housie, Bingo, Lucky Draw.
Hardening (later, separate PR): make the deploy refuse a preview build for the production branch, or make build.mjs require an explicit `--env`; and fix the stale `preview` host for luckydraw in config/games.json (corporate-luckydraw.pages.dev).
Faster alternative: roll the corporate-console Pages project back to the 0.4.8 deployment, if that one was a live build (not verified here).

## Would rolling Housie back to b5907db6 fix it?
No. 1.17.6 returns the same housie.corporatetambola.com handoff address; the fault is in the console deployment.
