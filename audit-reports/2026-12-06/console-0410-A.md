# Console 0.4.10: independent audit A (6 Dec 2026)
Verdict: **PASS**. 2 low findings below, neither blocks the release.
PR https://github.com/FChecklist/corporate-console/pull/22, head 00153703e2e0e997081c336ee3d155cd5bb1c35b (branch release/0.4.10). The base is 3b508334d4ca, the same commit as live 0.4.9 (live /version.json commit 3b508334d4ca, env live, deploy 303b22ce).
Where it ran: partner laptop, C:\work\g3\aud-console0410-A (git bundle clone, bun install through the proxy). Tests ran one file at a time. No other folder was touched and nothing was killed.

## 1. A browser that cached 0.4.9 gets the new modules on its next normal load: PASS
- Live headers, checked with curl today:
  - `/` answers `public, max-age=0, must-revalidate` (DYNAMIC), so the HTML is always checked again.
  - `/core/boot.js`, `/core/games.config.js` and `/sw.js` answer `max-age=14400`. The zone overrides the `/core/*` no-cache that is already in _headers, so a plain module address really does stay stale for 4 h. That confirms the builder's root cause.
- The fix does not depend on headers. I built the live dist and checked every `import`, `import()` and `fetch(` in every shipped .js file.
  - Every local module address carries `?v=<commit>`. That covers static imports, all 9 dynamic screen imports, the laptop/mobile shell ternary, `/core/*.js` in funnel.js, pay-link.js and signin.js, and `/copy/en.json`.
  - These have no `?v=`, and that is fine:
    - `/sw.js`: the worker must keep one address.
    - `/version.json` and `/sw-config.json`: both no-store.
    - API/auth fetches: dynamic.
  - The ES-module cache is keyed by URL, so a new `?v=` means a fresh module.
- sw.js: the cache name moves to `console-shell-v2`. install calls skipWaiting(). activate deletes every cache except v2 and the grant marker, then calls clients.claim(). fetch is now network-first, and the kept copy is used only when fetch throws. register() sets no updateViaCache, so the browser fetches sw.js past the HTTP cache.
- Mutations re-run by me: `c0410-js-imports-unversioned`, `c0410-sw-cache-first` and `c0410-deploy-preview-main` were all CAUGHT (each test went RED).
- Limitation, not a fail: this only affects visitors who opted in to the offline worker. A v1 worker is cache-first, so the first load after the deploy can still show the page it kept. Its update installs and takes over during that load, and the next load is fresh. Nothing on the server can avoid that first stale load.
- **Low finding L1:** `core/consent.css` and `core/footer.css` are added from JS via `new URL(..., import.meta.url)` and get no `?v=`. Under max-age=14400 they can be up to 4 h stale. This affects looks only, not Start.

## 2. Build and deploy guards: PASS
- These builds wrote no output folder and printed a clear sentence:
  - `node build.mjs --out x1` (no --env): refused.
  - `--env bogus`: refused.
- `node build.mjs --env live` gives:
  - version.json: 0.4.10, env live.
  - `ENV = "live"` and CONSOLE_ORIGIN https://console.corporatetambola.com.
  - Every game origin on *.corporatetambola.com: housie, bingo, tictactoe, snakes, luck, luckydraw. The visible games are Housie, Bingo and Lucky Draw.
- `deploy.mjs --dry-run --branch main` with a preview dist printed "dist/ is a preview build, and branch main is the live console", then REFUSED.
- The same command with a live dist gives no env complaint. It is refused only by check-dist, because 0.4.10's releasedAt (12:00Z) is not stamped yet. That is expected: stamp first, as RELEASE_RECIPE says.
- config/games.json now has the Lucky Draw preview host as corporate-luckydraw.pages.dev.
- Note: the guard holds only if wrangler is never run by hand. RELEASE_RECIPE names deploy.mjs as the only way.

## 3. Wrong-address message: PASS
The message reads: "<game> could not be opened from this copy of the console. Please reload this page and press Start again. If it still does not open, write to hello@corporatetambola.com."
- It is plain and polite, says what to do next, and carries no technical words.
- openError maps `wrong-address` to it. It reaches every place that uses openError, including create.js and createfrom.js, so the "Start from an earlier game" path gets it too.

## 4. ?currency= preselect: PASS
- Only `INR`, `USD`, `inr` and `US$` are accepted. Anything else returns null and the visitor's country decides, as before.
- People see "US$", never "USD": the zc-flow switch labels are `₹ INR` / `US$`, and currencyLabel follows the same rule.
- The host can still switch: paySetCur is unchanged.
- No amount, price or payment code changed. The pay step still asks the console (`/pay/quote`, payAsk), and the chain stays console -> Moneypenny -> IT Services -> Razorpay. The diff in packages/public only touches currency choice, imports, the error message and sw.js.
- **Low finding L2:** `startFrom` ("Start from an earlier game", api.js:168) does not call withCurrency. Only `handoff`/`startNew` pass `&currency=`. On that path the game's pay step falls back to the visitor's country, which is 0.4.9 behaviour, not a regression. Also, zc-flow's entryCur rewrites the session choice from the page address every time. If a game kept `?currency=` in its pay-page address, a reload after the host switched would preselect the link's currency again. The host can still switch. Worth adding to the next game-pack round.

## 5. Older-test edits: PASS
- The date stamp change is correct. Commit fa5ba75 dated 0.4.9 `2026-12-06T00:00Z`. The release-stamp commit 3b508334 set it to `2026-12-05T20:27:13Z`, and live /version.json says the same: 06 Dec 2026, 01:57 IST. The new expectation `2026-12-05` with the comment "20:27 UTC = 6 Dec IST" is correct.
- The other edits only re-index for the new top row (releases[0] becomes [1], and the dated-blank index 3 becomes 4).
- consent-decline M1 now runs the restarted worker offline, which is needed for network-first. It still proves that the kept copy is served.
- Cosmetic: two comments are stale. sitemap-content.test.ts:99 says "0.4.9 carries its date", and the 0.4.9 note in releases.json still says "Not deployed".

## 6. Version and tests: PASS
- The version is 0.4.10 in package.json, releases.json[0], CHANGELOG, KNOWLEDGE 2n and the built version.json.
- Tests, one file at a time on the partner laptop:

| Test file | Pass | Fail |
|---|---|---|
| release-0-4-10 | 11 | 0 |
| consent-decline-everywhere | 20 | 0 |
| release-0-4-9 | 2 | 0 |
| release-0-4-8 | 3 | 0 |
| release-0-4-0 | 4 | 0 |
| release-0-3-2 | 4 | 0 |
| release-0-3-0 | 4 | 0 |
| release-0-2-2 | 5 | 0 |
| sitemap-content | 5 | 0 |

Before deploy: merge, stamp releasedAt, then `node build.mjs --env live` and `node tools/deploy/deploy.mjs --branch main`. After the deploy, check that live /core/games.config.js says ENV live, and that a normal reload on a phone opens Start.
