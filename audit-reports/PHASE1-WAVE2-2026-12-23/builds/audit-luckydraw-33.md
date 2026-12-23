AUDIT: PASS
Head audited: 5293f305907e9eaf1f92596090c7ba6a6aeef74b (independent session)

Repo FChecklist/corporate-luckydraw, PR 33, base feat/luckydraw-on-engine-2026-10-31 at 449cebf (ancestor of head, 3 commits on top: b94a43c, b093be2, 5293f30; 33 files, +98 -52). PR head confirmed with `gh pr view` and equals the local worktree HEAD (clean). No install or build was run; judged from the diff, the files, and CI.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. pages/cache-bust.mjs:9 and builder note for REG-S1472: the fix versions only pictures named in a double-quoted `<link href>` or `<img src>` inside HTML pages. Icons named in `apps/web/public/manifest.webmanifest`, and `/icon-192.png` used by `apps/web/public/pwa.js:19` and `apps/web/public/zsw.js` (notification icon, and the service worker's saved copy served first and refreshed in the background) still have fixed addresses. The PR body lists this under Not verified, but the builder's CSV note says the registry row "should say the gap is closed". The registry row should say: closed for icons and pictures named in pages; still open for the manifest icons and the notification icon. Not a code defect in this PR.

### Minor
1. apps/web/public/guide.js:107: the help entry "Choose the prize and who gets it ... Press Change winner again" stays. Its trigger text was produced only by `overridePrize`, which no route reaches now, so it can no longer be shown; it is stale customer-help text that contradicts the new rule and should be removed in a later change.
2. Dead code left on purpose ("for parity"): apps/edge/src/winners.ts:132-134 (canOverride branch), winners.ts:165-181 (`overridePrize`), "override" still in HOST_ACTIONS at apps/edge/src/worker.ts:845. Harmless; the route at worker.ts:2191 returns before any of it.
3. apps/edge/test/join-gaps.test.ts:88-104: the new test calls /override with the Organizer key (twice) and with no key, and /prizes with the Organizer key only. No Host, Co-host or AI key is tried. The route is unconditional (worker.ts:2191) and `listPrizes` is passed a literal `false` (worker.ts:2188), so the risk is low, but the "for everyone" in the test name is proven by reading the code, not by the test.
4. The old test "the organizer has the final say ..." (same file) was replaced, not kept: its assertions (200 on override, 409 non-claimant, 404 nothing left, 1 kv record) are gone. This is the intended reversal of behaviour, stated in the PR, and matches `organizerFinalSay: false` for luckydraw in vendor/game-core/packages/manifest/src/games.ts:20. Recorded so the owner sees that a server capability (unused by any Lucky Draw screen: no reference in zc.js or z.js) was removed.
5. REG-S0573 registry wording: PR 5 (e1b1fc8, "Notify me when this game begins") is still OPEN and not in this branch, so "Built, OFF" is true only of PR 5, not of the branch or the live site. Separately, the older news "Notify me" button in apps/web/public/pwa.js:25-35 IS shown on non-game pages whenever the browser permission is undecided. The builder flagged this; the owner should decide whether that button stays.
6. apps/edge/src/releases.json:5 `"commit": "unverified"`: same convention as the 1.6.10 entry (line 15); to be filled at deploy.
7. The base branch has no branch protection (GitHub API: "Branch not protected"), so no check is formally "required". Both CI jobs did run and pass on the exact head.

## Checks made for things the builder did not mention
- Payment code, prices, packs (common.js TB.PACKS), seller identity line, legal and privacy pages: only the footer version string changed on each page (1.6.10 / 13 Dec to 1.6.11 / 23 Dec); the seller and GST sentences are byte-identical apart from that.
- TEST_MODE, TEST_OPEN_JOIN, PAY_VIA_CONSOLE, wrangler.toml, CSP, _headers rules: not touched.
- Secrets, personal data: none added.
- Wording rules on added lines: no "I / my", no "Rs", no tick box or Accept button, no new use of India, Devanagari mark and its test not touched. New customer-facing sentence: "Winners are decided by the software, from the draw. Nobody can change them after the draw." (worker.ts:2191).
- Version: 1.6.11 / 2026-12-23 in version.json, package.json, releases.json, CHANGELOG.md, docs/KNOWLEDGE.md, site-shell.gen.ts and the footers of 22 pages; remaining "1.6.10" strings are history (CHANGELOG, KNOWLEDGE, releases.json, a code comment at worker.ts:416, write-caps-d2.test.ts). zsw.js cache name moved v38 to v39 with a stated reason (offline.html changed).
- Force-push: the three commits sit linearly on 449cebf; no sign of rewritten history.
- Existing tests: only join-gaps.test.ts (one test replaced, see Minor 4) and cache-versioning.test.ts (additions only) changed. No other assertion was weakened or deleted.

## CI (exact head)
Run 51297578791, event pull_request, headSha 5293f305907e9eaf1f92596090c7ba6a6aeef74b, conclusion success.
- typecheck: pass (14 s)
- each-file: pass (1 m 33 s): "182 files, 2424 pass, 0 fail, 0 file(s) failed"; includes `ok apps/edge/test/join-gaps.test.ts (12 pass, 0 fail)` and `ok apps/web/test/cache-versioning.test.ts (3 pass, 0 fail)`.
No other checks exist for this repo; nothing was skipped. No deploy job.

## Point table
| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S1300 | FIX | CONFIRMED | worker.ts:2191 answers 403 `no-override` before any auth or DB work; worker.ts:2188 passes `false` so /prizes never adds canOverride/claimants; `overridePrize` import removed. Test drives the real route and checks the prize row and the kv log are unchanged; at base the same assertions would fail (canOverride was true, override returned 200). Matches manifest `organizerFinalSay: false`. Host/AI keys not tried (Minor 3). |
| REG-S1472 | FIX | CONFIRMED | cache-bust.mjs adds an IMG pattern stamped with ?v=<commit> (drops the old v=3); every local picture reference in apps/web/public/*.html is a double-quoted `<link href>` or `<img src>`, so all are covered. Test builds the site and checks the built pages with an independent, looser checker (either quote style), plus a self-check of the checker; it would fail at base on `?v=3` and `/favicon.svg`. Manifest and script-named icons remain unversioned (Medium 1). |
| REG-S0573 | ALREADY-OK | CONFIRMED | e1b1fc8 is not an ancestor of 449cebf, PR 5 is OPEN, no push-optin file in the branch; pwa.js "Notify me" is the news-notice button from c5fccbe (aria-label "about news"). Reason is right; registry wording and the news button need the owner's eye (Minor 5). |
| REG-S1464 | OWNER-DECISION | CONFIRMED | common.js:93 largest pack is 10,000; engine limit is 100,000 (manifest caps.auto) but a 100,000 pack needs a new price; draw.ts:220 mails only winners whose ID contains "@", organizer gets the full list (draw.ts:223). Price and a new personal-data field are owner matters, not a plain fix. |
| REG-S1318 | OWNER-DECISION | CONFIRMED | invite-only.ts:1-5 records the owner rule of 20 Nov 2026 (ID only; unlisted IDs wait for the organizer); zc.js:231 shows the waiting list with Approve / Decline. Asking name and location would break that rule, so it is a product decision. |
| REG-S1341 | OWNER-DECISION | CONFIRMED | draw.ts:25 NO_PERSONAL_LINE, zc.js:10 and z.js:14 carry the 20 Nov 2026 owner wording (24 hours and 365 days on screen). Changing an on-screen privacy line is legal text; correctly left for the owner. |

## Not verified
- Live behaviour: nothing is deployed; the live site still runs its current version.
- Fail-before at base: not run (no installs, low RAM). Judged by reading the base code against the new assertions.
- The built output (pages/public) was not built or read locally; reliance is on the CI run of cache-versioning.test.ts.
- The full CI log was sampled (the two changed test files and the summary line), not read line by line.
- Whether the installed-app icon or notification icon actually goes stale after an art change (Medium 1) was not measured.
- ops-register rows (VERSIONS.csv, releases.csv, tests.csv), the app_versions database row, and the registry wording corrections for REG-S0573 / REG-S1472: outside this PR, not checked.
- Whether the owner has already answered the three OWNER-DECISION questions.
