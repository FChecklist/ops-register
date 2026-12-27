# Lucky Draw (luckydraw.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT s11-12, STATE-GAMES s6, COMPARE-GAMES fix list D, STATE-CLOUDFLARE), repo FChecklist/corporate-luckydraw (CHANGELOG.md, docs/KNOWLEDGE.md, docs/REPO-KNOWLEDGE.md, docs/DEPLOYS.md, apps/edge/src/releases.json, version.json, package.json, pages/wrangler.toml, .github/workflows/ci.yml, git log and tag), marketing-ledger boss notes (file names only), memory notes. Live state NOT re-checked now; "live" = ops-register record of 2 Dec 2026. Words: Built / Audited / Live / Proven (nothing here is Proven).

## 1. Identity
- What it is: an online lucky draw for company events. The organizer lists the people by employee ID, shares one game link, people enter their ID on a phone, and at the draw time the software picks the winners (1 to 1000) from a public randomness beacon (drand). Nobody can know the result before the draw: same entries plus same beacon value always give the same winners, so anyone can check it. Players never pay; the organizer pays through the console (not built live yet). Private from search (robots Disallow, noindex, no sitemap by design).
- Who it is for: HR and People teams in companies (India-first wording, rupee prices); players are employees, family, vendors (a closed, invite-only group).
- Address: https://luckydraw.corporatetambola.com (also corporate-luckydraw.pages.dev).
- Repo: FChecklist/corporate-luckydraw (GitHub says public). IMPORTANT: there is NO `main` and NO `master` branch. The default branch is `feat/luckydraw-on-engine-2026-10-31`; all PRs merge into it (latest merge 9ac226b = PR15). STATE-GAMES wrongly implies a main branch exists. Tag: `luckydraw-1-2026-11-01` (commit 15dd94b, the first deploy). Local clones: C:\ct\luckydraw-ro (older, read-only copy), fresh full clone for this dossier at C:\ct\docs1\corporate-luckydraw (default branch = 1.5.6).
- Cloudflare: Pages project `corporate-luckydraw` (domains corporate-luckydraw.pages.dev, luckydraw.corporatetambola.com). D1 database `corporate-luckydraw` (binding DB, id aa913d0a-24e2-4bd2-a9bd-27e7186a24bd, created 1 Nov 2026, its own database, never Bingo's; an id is not a secret) and the central analytics D1 `site-analytics` (binding ANALYTICS, id 056cf051-6cf9-4e9e-b8f8-bc5fdfd3c817). Smart Placement on. No KV found. compatibility_flags nodejs_compat (billing uses node:crypto).
- Settings written in pages/wrangler.toml (none are secrets): DAILY_WRITE_BUDGET, JOIN_PER_IP_MINUTE "600", JOIN_PER_IP_DAY "20000", ONLY_12S "1", AI_LINK_MAIL_AT_SIGNUP "0", PAY_HOP_URL (the IT Services pay frame), CONSOLE_PUBKEYS (the console's PUBLIC key line, k1:...), PAY_VIA_CONSOLE "0", OWNER_EMAIL, COMPANY_JSON. Other variables (PUBLIC_ORIGIN, mail sender and similar) are set in the Cloudflare dashboard: UNCHECKED here.
- Secrets (names only; the values live in Cloudflare Pages secrets, never in the repo): the same family as Housie, for example RESEND_API_KEY, RAZORPAY_* and CF_EMAIL_TOKEN for mail and legacy checkout, CRON_KEY (the scheduled tick), RUNNER_KEY (the owner's test runner), the central-ledger and ANALYTICS key. The exact list is in the repo's config/SECRETS_NAMES.md: UNCHECKED here. Flag names that must stay OFF: DEMO_GAME (not set), TEST_OPEN_JOIN (never set; the health check fails if it is).
- Owner-facing name: "Corporate Lucky Draw". Sister names must read "Corporate Housie (Tambola)" (ruling X5).

## 2. Now
| Item | Value |
|---|---|
| Live version | 1.5.6 (VERSIONS.csv, releases.csv, NOW.md, 2 Dec) |
| Released | 2 Dec 2026 |
| Git commit | PR15 merge 9ac226b (head 6042aad). 1.5.5 = PR14 merge 681d54d. 1.5.4 = PR12 merge 8163fa4 + PR13 merge 16c2464. |
| Live deploy id | aba9eb1f (1.5.6) |
| Rollback id | 9e527f20 (1.5.5). Earlier: 1.5.5 rolled back to f8272f42-0900-4fce-b3e3-c13560870713 (1.5.4); 1.5.4's own rollback was c505c281-5980-496a-993d-8ce592ec78fc (1.5.3). |
| Branch that deploys | `feat/luckydraw-on-engine-2026-10-31` (the default branch), deployed by hand with wrangler (Pages production label `main`). Nothing deploys by itself. |
| Switches | CONSOLE_PUBKEYS set + PAY_VIA_CONSOLE "0" = the "free path only" state (go_live.free_only true): the console can sign a person in, start a game and open it here; a draw for up to 10 people publishes without money; nothing is redirected. DEMO_GAME not set. Payment through the console is OFF until the owner says yes. |
| Honest state | Built + Audited (two PASS each release) + Live; NOT Proven: no signed-in console walk (create, publish, join, draw) has ever been done on live, and no real payment ever. A new visitor cannot yet use Lucky Draw end to end until that journey is proven (pending row "lucky draw not usable by a new visitor"). Live /version.json read earlier on 2 Dec at 09:30-11:30 IST said 1.5.5; the bar release 1.5.6 followed (see section 9, contradictions). |

## 3. Version history
Every version in apps/edge/src/releases.json (14 releases). Date = release date written in the file. "Commit" is the merge or code commit; "Live deploy id" is filled only where an ops-register record names it (older deploy ids before 28 Nov are not recorded: only the first deploy c1a442dc of 1 Nov 2026 (commit 15dd94b, TEST mode) is named in docs/DEPLOYS.md).

| Version | Date | What changed (plain) | Commit / PR | Live deploy id |
|---|---|---|---|---|
| 1.6.0 | 2026-12-03 | Corporate Games standard wording, no 100,000, footer to console, price table unchanged with cups 100/250/500 + See all sizes + US$ outside India, sizes to 10,000 (6 rounds, r6 2x PASS) | PR16 54d993d, merge d747ee4 | c28ac2bf (rollback aba9eb1f) |
| 1.5.6 | 2026-12-02 | The games strip at the top of every page sends Bingo and Tambola through the console; Lucky Draw is no longer 'coming soon' | 9ac226b (PR15 merge; head 6042aad) | aba9eb1f (rb 9e527f20) |
| 1.5.5 | 2026-12-02 | Tighter limits on helper and console keys; a console tab keeps its sign-in to itself | 681d54d (PR14 merge; head 83cda9f) | 9e527f20 (rb f8272f42) |
| 1.5.4 | 2026-12-01 | Free path from the console in code: console sign-in and hand-off can be switched on without payment (not deployed) | 8163fa4 (PR12) + 16c2464 (PR13 settings, aa03a15) | f8272f42-0900-4fce-b3e3-c13560870713 |
| 1.5.3 | 2026-11-22 | The live code of 5 Nov 2026 is merged into the owner-rules v1.1 branch, so deploying this branch no longer drops live fixes | 6bd8fae (PR9 merge; code 7b9226a on branch p1/owner-rules-v1-1, PR3) | c505c281-5980-496a-993d-8ce592ec78fc (rb 11928906-8d1f-4c55-8d03-3f5e40739fc9) |
| 1.5.2 | 2026-11-22 | Wrong-ID guesses are limited for IPv6 too, a name is never shown to someone who only typed an ID, and a draw being made cannot be voided by closing the account | d4d9072 (branch p1/owner-rules-v1-1, PR3) |  |
| 1.5.1 | 2026-11-22 | Entries stay frozen on every path, a stuck payment notice can be repeated, and organizer screens speak to you | 9024db8 (branch p1/owner-rules-v1-1, PR3) |  |
| 1.5.0 | 2026-11-20 | A fair draw you can check, by invitation only, one true privacy line, and a payment notice that can be repeated safely | 00f7ec4 (branch p1/owner-rules-v1-1, PR3) |  |
| 1.4.0 | 2026-10-30 | The Corporate Games look: new website, one logo, six-item menu | not recorded (30 Oct 1.4.0 stamp; no commit found in git log) |  |
| 1.3.2 | 2026-10-27 | A game waiting for payment never blocks a new game | bd66d3c |  |
| 1.3.1 | 2026-10-27 | Bigger daily write guard | 47115ce |  |
| 1.3.0 | 2026-10-27 | Same hardening as Corporate Tambola 1.3.3: joining, permissions, messages, simpler console | 04515b0 |  |
| 1.2.0 | 2026-10-22 | One-door sign-in and e-mail-first console | 5a7b2b5 |  |
| 1.1.0 | 2026-10-14 | Colourful cards, Help Desk, guided errors | 8b23cfe |  |
| 1.0.0 | 2026-10-12 | Corporate Lucky Draw goes live | 741602b |  |

Notes on the table:
- 1.0.0 to 1.3.2 (12 Oct to 27 Oct): the first build on its own Cloudflare stack (Pages, D1), colourful cards, Help Desk, one-door sign-in, hardening shared with Housie 1.3.3. These were built on the older engine line.
- The first Cloudflare deploy of the new engine line was 1 Nov 2026 (deploy c1a442dc, commit 15dd94b, tag luckydraw-1-2026-11-01, TEST mode). Production then ran commit d040396f69f0 (5 Nov 2026) for weeks, which is NOT any numbered release in the file (it predates the version stamps). Version 1.5.3 was the merge that brought that live code and the owner-rules v1.1 branch together so a deploy would not drop live fixes.
- 1.5.0, 1.5.1, 1.5.2 were built on branch `p1/owner-rules-v1-1` (PR #3, merged 28 Nov) and were never deployed on their own; they went live together as 1.5.3 on 28 Nov 2026 (15:33 IST, commit 6bd8faeb6ed2, deploy c505c281).
- The 1.4.0 release of 30 Oct (Corporate Games look) is the only use of that number here (Bingo used 1.4.0 twice, Lucky Draw did not). Its commit was not found in git log: unchecked.
- 1.5.3 CHANGELOG heading says "(live)" only after a later docs PR #11 (1 Dec, commit 604880e); before that the file said "not deployed".
- Docs-only PRs that did not change the number: PR7 (versioning, 27 Nov, b214c82), PR10 (KNOWLEDGE section "Draw settings, claim and result", merged f8d516d, 29 Nov), PR11 (mark 1.5.3 live, 984db86, 1 Dec). CHANGELOG has an "Unreleased (29 Nov, docs only)" entry for PR10.
- Total versions counted: 14 (also recorded as 14 rows in C:\ct\ops-register\version-history-part1.csv, item luckydraw.corporatetambola.com).

## 4. How it works
- Public pages (apps/web/public, 33 html): index, how-it-works, pricing, about, contact, guide, organizer-guide, partner, partner-terms, brochure, terms, privacy, refund-policy, dpa, subprocessors, legal, legal-position, trust, signin, offline, 404; game screens z.html (player), zc.html (organizer setup), report.html, pay.html, paylink.html, paytest.html, ai-link.html, helpdesk*, owner-versions, owner-visits. The legal pages are complete and on this site's own address (best of the three games per STATE-GAMES). The old separate Legal, Privacy, Data processing, Refund pages forward to the single Terms document.
- Server: Cloudflare Pages Functions + D1 (apps/edge): worker.ts router; draw.ts (settings, claim, result; entries frozen at draw time or at the press of Start); lifecycle.ts (retention, erase personal data); people.ts; invite-only.ts (refuses "anyone with the link"); console-adapter.ts and the folder apps/edge/src/console-bridge/ (copied byte for byte from the console repo; do NOT edit it here; fix in the console repo and copy again; MANIFEST.json holds the hashes); price-adjust.ts (owner's private price for one game). The draw engine is in vendor/game-core/packages/luckydraw (ranking by SHA-256 of the string "CB1-LUCKY|game|ref|beacon|ID"; lowest ranks win). 32 database files in apps/edge/migrations (last 0033_draw_freeze.sql; the older docs/DEPLOYS.md says 30 files and last 0031: stale).
- Flow: the organizer signs in at the CONSOLE (e-mail + 6-digit code) -> hand-off -> setup in zc.js (ID list, winners, prizes, auto or manual) -> publish (a free try up to 10 people; bigger sizes need payment through the console, which is OFF) -> one game link -> players type their ID (listed ID gets a seat at once; unlisted waits for the organizer) -> at the draw time the list closes and winners come from the beacon round of that moment -> winners claim -> report. Manual start: the organizer or a Host presses Start; the winners come from a beacon round published after the press (3 to 6 seconds). While the list is closed and winners are not yet made, delete, un-bind, cancel and close-account are refused (409 draw-frozen).
- The draw tick: the every-minute Worker `apps/cron` is NOT deployed (no Workers token). The scheduled tick `/api/lifecycle/tick` is called every 5 minutes by GitHub Actions and by Supabase pg_cron, so an automatic draw can start up to about 5 minutes after the published time (up to about 20 if both callers miss). No screen may promise minute precision; the pages say "about" the published time.
- Rules the code keeps (owner rules of 20 Nov): closed group and ID only; payment only through the console (signed notice at /api/console/paid, one use, 60 seconds); a fair draw; organizer screens speak to "you"; one true privacy line (player details deleted within 24 h, 20 h in code; winners and the team's details 365 days). A typed ID is "matched to your list, not proven"; wrong IDs are limited per network (IPv4 address or IPv6 /64) but a right ID is never counted or limited. "Is this you?" answers only known true/false, never a name.
- Integrations: console (sign-in, hand-off, billing list, results key, capabilities, live, payable/paid routes; payment OFF); IT Services/Razorpay (legacy own checkout stays in code; PAY_HOP_URL); central payment ledger code `LDR`; Resend / Cloudflare Email; Moneypenny Credits and Chat: none; API Hub: no manifest for Lucky Draw (hub has manifests for tambola, bingo, tictactoe, snakes, luck).
- Roles: Organizer, Host, Co-host, Help Desk, player. Host and Co-host keys through the console are not wired (`mintKey` refuses them); console capabilities show `idInvite:true`, startOptions auto/manual.
- Shared games bar: apps/web/public/gamesbar.js is the canonical Corporate Games bar v5 (see dossier games-bar-and-hidden-games.md). Its checksum is pinned in brand-site.test.ts.

## 5. How to build, test, deploy, roll back
- Clone: `gh repo clone FChecklist/corporate-luckydraw` then check out `feat/luckydraw-on-engine-2026-10-31` (it is the default). Use a short path. One heavy command at a time. `bun install --frozen-lockfile` (CI uses bun 1.4.4 and node 22).
- Typecheck: `bun run typecheck`. Tests: see section 6.
- Build + deploy (BOSS only, Gate D, after two independent AUDIT: PASS on the exact head): clean worktree at the audited commit, `bun install`, `bun run pages:build` (= `bun run pages/build.mjs`; writes pages/public, version.json, adds ?v=<commit> to local scripts and styles), then from `pages/`: `npx wrangler@3 pages deploy public --project-name corporate-luckydraw --branch main --commit-dirty=true` (the repo script `bun run pages:deploy` does the same but with `bunx`, which fails with MODULE_NOT_FOUND on this laptop: use npx). Database changes first (numbered files in apps/edge/migrations, after a backup) if any are new; run 0033_draw_freeze.sql BEFORE a deploy that needs it (already run live). Credentials are the user environment variables CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID (never print them).
- Before deploying write down the current live deployment id (`node tools/list-deploys.mjs` or the dashboard). Check `git merge-base --is-ancestor <live commit> HEAD` (docs/KNOWLEDGE.md rule): do not deploy a branch that does not contain what is live.
- After deploy: `curl https://luckydraw.corporatetambola.com/version.json` shows the new version, the commit and `dirty:false`; `/api/status/health` (go_live free_only, no problems); `/api/console/capabilities`; `/api/mode` (TEST or LIVE payments).
- Roll back: Cloudflare dashboard, Workers and Pages, corporate-luckydraw, Deployments, choose the recorded id, roll back. Database changes are NOT rolled back by this. Current rollback target 9e527f20.
- Version bump touches together: version.json, package.json, apps/edge/src/releases.json, CHANGELOG.md, docs/KNOWLEDGE.md and the footer of every page (23 footer strings were changed in 1.5.6); a test (version-stamp.test.ts) checks they agree.
- Go-live for MONEY (not done, owner's yes needed): set CONSOLE_PUBKEYS AND PAY_VIA_CONSOLE=1 together; set EMP_LEGACY_BEFORE_MS in people.ts to the deploy instant; never set TEST_OPEN_JOIN. A half switch is reported by the health check.
- Gotchas: (1) never edit console-bridge/; (2) the pre-1.5.3 live code has to stay an ancestor of the branch; (3) apps/web/tools/make_site.py needs the owner's brand-kit folder, so pages were merged by hand and are held by tests; (4) never add a limit on right IDs; never write "verified" or "100% secure"; (5) Windows short paths.

## 6. Tests
- Repo scripts: `bun test packages apps tools/control-worker` (whole suite, one process, about 3 minutes), `node tools/run-each-file.mjs --jobs 4` (every test file as its own process; this is what CI runs, because mock.module leaks between files). Bigger simulation: `DRAW_SIM_N=20000 bun test apps/edge/test/draw-rules-sim.test.ts`. Version check: `bun test apps/web/test/version-stamp.test.ts`.
- CI: `.github/workflows/ci.yml`, two jobs named `typecheck` and `each-file` (on pull requests and on pushes to the default branch). Nothing in CI deploys. (Housie and Lucky Draw have CI files; Bingo has none.)
- Counts at last runs (releases.csv): 1.5.4 "CI pass"; 1.5.5 "CI green"; 1.5.6 "10 test files 89 pass 0 fail; plant check fails on a broken link". About 185 test files by name in the tree.
- Tests that pin wording and rules: console-voice / you-voice.test.ts, privacy-line.test.ts, invite-only.test.ts, draw-fairness.test.ts, draw-rules-sim.test.ts, console-paid.test.ts, console-contract.test.ts (14 of 40 contract fixtures run here; the other 26 need the console's fake game), guess-limit.test.ts, join-global.test.ts, migrations.test.ts, gamesbar.test.ts (pins the exact bar link list), brand-site.test.ts (pins the bar checksum). Rule in the repo: every fix has a test shown to fail when the fix is broken.
- Gaps: the browser journey (real console sign-in to a real draw) has never been run; no real payment test.

## 7. Audit history
| PR / release | Head | Verdict | Date | Where |
|---|---|---|---|---|
| versioning PRs (all 4 game repos, incl. Lucky Draw PR7) | not recorded here | PASS | 27 Nov | audits.csv row "ttt, snakes, luckydraw, luck versioning" |
| PR8 (footer version + KNOWLEDGE) | afec4b3 | PASS but conflicting, no CI; closed, replaced by PR10 | 28 Nov | marketing-ledger boss/AUDIT-luckydraw-pr8-2026-11-28.md |
| PR9 (1.5.3 reconcile onto live line) | 37b7518 (round 1), e86d2c9 (round 2) | FAIL, then PASS | 28 Nov | boss/AUDIT-luckydraw-pr9-2026-11-28.md |
| PR10 (docs for 1.5.3) | b0fbeab | PASS (headless session on the partner laptop) | 29 Nov | audits.csv |
| PR12 + PR13 (1.5.4 console free path + settings) | not recorded | PASS (A security and money) + PASS (B journey and deploy) | 1 Dec | audits.csv; PR comments |
| PR14 (1.5.5 helper and console key limits) | not recorded | PASS + PASS (the helper key was found too powerful by an independent audit first) | 2 Dec | PR comments |
| PR15 (1.5.6 bar) | 6042aad | PASS (A code and tests) + PASS (B visitor journey) | 2 Dec | PR15 comments |
Earlier (22 Nov) the owner-rules branch (1.5.0 to 1.5.2) was fixed after two independent audits of commits 42ae412 and 9024db8 (1 High, 3 Medium and several Low findings: the IPv6 wrong-ID bypass, a Start pressed early could still be undone, a half-done payment notice blocked repeats, names shown before joining). Deploy record for 1.5.3: marketing-ledger boss/DEPLOY-luckydraw-1.5.3-2026-11-28.md.

## 8. Owner rulings that apply
- 20 Nov owner rules v1.1 (closed group, ID only; payment only through the console; fair draw; "you" voice for organizers; one true privacy line) are built into the code and tests (see section 4).
- 1 Dec: all games ONLY through console.corporatetambola.com ("P6"); 2 Dec: free offer worded only as "Free up to 10 people" (ruling X6); no "100,000 people" claim; focus on a close group; the Festive-offer 50% banner must go or be backed by a real price; sister game named "Corporate Housie (Tambola)" (X5); only Housie, Bingo and Lucky Draw offered, the other three hidden, no "Coming soon".
- BOSS rulings X1 to X7: no we/our/us (three owner-approved sentences excepted), "auto-deleted" not "erased", "invite" allowed, rupee sign for India (never "Rs"), "participants".
- Prices: three cups Small 2,872 / Medium 4,872 / Large 7,882 (owner, 23 Nov); the live price list is still the old 8-pack list: owner call pending (G3). Payment only via Moneypenny Credits, payee IT Services by Rajat Agarwal, through Razorpay; PAY switches stay OFF until the owner says yes. No agree boxes, gentle wording. Retention v1.2: participants 24 h, winners and chain 365 d, report hold at most 96 h.
- 1 Dec: Housie max 3 tickets (does not apply here). Fairness wording per product must be true in the code (Lucky Draw uses the beacon line only where it is true).

## 9. Known faults and pending work
- Journey not Proven: free draw through the console (create, publish, join, draw) has not been walked on live; owner test asked (pending "lucky draw console proof"). A new visitor cannot use Lucky Draw end to end until then.
- A5 / pending "luckydraw one-game keys": a key tied to one game still works account-wide; port Housie's `scopedKeyMayCall` check. Bridge-level faults inherited from the console copy (role-invite mail uncapped, host e-mail rows not erased with the game, null credentials case; listed in pending "bridge-level faults").
- COMPARE-GAMES fix list D (D1 to D10), planned as release 1.6.0 (checklist-50 row 8, "In build B2"): consent.js terms link points to home /terms (404), remove "100,000" in terms and trust, rename free-demo wording to "Free up to 10 people", delete the "Festive offer: 50% off" banner, "Employee, Associate, Vendor or Member ID" instead of "ID", remove hidden games from the bar and footer lists, replace "engagement" and "You must check yours" words, footer needs time + IST + a /changes page (it is missing), 40 px buttons and no reduced-motion block, long sentences on /partner, "Colour" to "Color" for US spelling (note: this site is India-first, so the spelling call is the owner's: G8).
- Owner calls waiting: G1 (we), G2 (erased vs deleted), G3 (price list and Festive banner), G5 (grievance mailbox hello@ or grievance@), G7 (participant vs player), G8 (spelling).
- Not fixed on purpose: a typed ID is matched, not proven; a flood of 500 wrong IDs on one game makes people with a wrong ID wait 10 minutes; the signed assertion does not cover item and orderRef (console bridge, fix belongs in the console repo); `to=pay` and `to=free` in the hand-off are read but ignored; the game's own index.html start form still exists (answers 302 to home once payment goes live); the console's own paid-notice "in_progress forever" bug is worked around here (sweepStaleMarking drops a marking row older than 60 s).
- Four old PRs still open: #1 (runner), #4 (docs), #5 (notify-me button, would be 1.6.0), #6 ("Mark 139"); #8 closed. Stale: do not merge without a rebase and a fresh audit.
- Not yet built/deployed on this product: Moneypenny Chat and Credits, API Hub manifest, a deployed cron Worker, a sitemap (intended: private site).
- Contradictions between records:
  1. STATE-GAMES and COMPARE-GAMES (read about 10:30-11:30 IST on 2 Dec) say live is 1.5.5; VERSIONS.csv, NOW.md and releases.csv (later on 2 Dec) say 1.5.6. Both are right at different times.
  2. docs/REPO-KNOWLEDGE.md says "Current version 1.5.5" (written before the bar release): stale.
  3. docs/DEPLOYS.md "Deploys by commit" table lists only the 1 Nov deploy (15dd94b / c1a442dc, mode TEST) and says 30 migrations ending 0031: both stale (32 files, last 0033; live deploys went on much later).
  4. CHANGELOG headings for 1.5.4 still say "(not deployed)" and 1.5.0 to 1.5.2 say "not deployed"; releases.csv and VERSIONS.csv record 1.5.4 as deployed (deploy f8272f42). The "Free path only (1.5.4, not deployed)" heading in KNOWLEDGE.md is also stale.
  5. STATE-GAMES implies a `main` branch; the default is `feat/luckydraw-on-engine-2026-10-31`.
  6. ops-register products.csv and websites.csv still point at the old local read-only copy C:\ct\luckydraw-ro instead of the GitHub repo and its default branch.

## 10. Where to find more
Repo (FChecklist/corporate-luckydraw): CHANGELOG.md, docs/KNOWLEDGE.md (read first), docs/REPO-KNOWLEDGE.md, docs/STATE.md, docs/DEPLOYS.md, docs/CONTRACT_V1.md and docs/PAY_STEP.md (the console contract), docs/ROLES_AND_CONSOLE_SPEC*.md (1 to 6), docs/PRIVACY_AND_LIFECYCLE.md, docs/RETENTION.md, docs/TEST_AND_LIVE_MODE.md, docs/GO_LIVE_CHECKLIST.md, docs/WINNERS_AND_AUDIT.md, docs/ERROR_FIX_PLAYBOOK.md, docs/PARITY_MAP.md, docs/history/, version.json, apps/edge/src/releases.json, KNOWLEDGE-MAP.md. ops-register: STATE-GAMES s6, COMPARE-GAMES fix list D and G, releases.csv, audits.csv, pending.csv, checklist-50.csv row 8, STATE-CLOUDFLARE. marketing-ledger boss: AUDIT-luckydraw-pr8/pr9-2026-11-28.md, DEPLOY-luckydraw-1.5.3-2026-11-28.md; plans/VERSION-MAP.md. Memory notes: games-console-only-gate-2026-12-01, game-rules-owner-decisions-2026-10-31, pricing-three-cups-2026-11-23, fairness-wording-all-products-2026-10-29, payments-only-itservices-razorpay-2026-10-29, suite-rules-v1-2-invite-retention-2026-11-23, wording-tone-rule-flowery-2026-11-01, gentle-words-no-agree-rule-2026-11-23.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; run GATE 0; read NOW.md, this file, STATE-GAMES s6 and COMPARE-GAMES fix list D.
2. Before starting, check whether builder B2 already has a Lucky Draw 1.6.0 PR (`gh pr list --repo FChecklist/corporate-luckydraw`); do not duplicate. Remember the default branch is `feat/luckydraw-on-engine-2026-10-31`.
3. `curl https://luckydraw.corporatetambola.com/version.json` (expect 1.5.6, dirty false), `/api/status/health` (free_only), `/api/console/capabilities`.
4. Fresh clone, read docs/KNOWLEDGE.md and the CHANGELOG top; run tests with `node tools/run-each-file.mjs --jobs 4` (or one file at a time on this low-RAM laptop).
5. Version bump in all places, PR with a "not verified" list, two independent audits, BOSS deploys with the rollback id written first (current rollback 9e527f20); never switch payment (PAY_VIA_CONSOLE=1) or DEMO_GAME without the owner's yes.

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Lucky Draw: when its pay switch to the console is built, the same sentence and the console credit return apply.
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## 1.6.1 LIVE 5 Dec 2026
- Pages deployment b65516a7 (rollback c28ac2bf = 1.6.0 54d993d). /version.json 1.6.1 commit 89bc424 dirty false; health ok (free_only, pay_via_console false), mode LIVE.
- What: Completed / Please recheck marks on every organizer/host question (owner order 5 Dec); Co-host gate wording; mobile 'undefined' fixed.
- Audits: A-E FAIL with 5 fix rounds; F PASS + G PASS on 89bc424. Merged PR17 (1cca4cd) into feat/luckydraw-on-engine-2026-10-31.
- Open (Low): Co-host message says the page opens once accepted, but the page has no accept step (G L1); marks lost on refresh; no marks on step 6; screen-reader names for choice groups.

## 1.6.2 LIVE 5 Dec 2026
- Pages deployment d0f41ee9 (rollback b65516a7 = 1.6.1 89bc424). /version.json 1.6.2 commit cb2101d dirty false; /api/payments/status viaConsole true.
- What: every game paid only through the console (PAY_VIA_CONSOLE=1 from pages/wrangler.toml); own checkout removed; cancel -> Moneypenny Credits 365 days sentence.
- Audits: luckydraw-162-A2 PASS + B2 PASS on cb2101d. PR #18.

## 5 Dec 2026 (RECORDER): 1.6.3 BUILT, NOT LIVE
- Branch luckydraw-1.6.3-lows, local head b08c56e (from cb2101d). Credit route fail-closed, exact "1" flag helper, 0-test files fixed, we/us guard test. Builder report audit-reports/2026-12-05/luckydraw-163-builder.md. PR pending (GitHub unreachable). Not audited, not deployed.
- 1.6.2 audit trail: A FAIL (M1) on c308a5b, A2 PASS + B2 PASS on cb2101d; late audit B on c308a5b FAIL, superseded.

## 1.6.3 LIVE 6 Dec 2026
- Pages deployment 1e4268ed (rollback d0f41ee9 = 1.6.2 cb2101d). /version.json 1.6.3 commit b08c56e5aa04 dirty false; viaConsole true; own-order routes and pay-with-credit 410; /pay -> console; no checkout.razorpay.com; refund sentence on / and /terms; /zc 200; no whole-word we/our/us on served pages.
- Audits: luckydraw-163-A PASS + luckydraw-163-B PASS (+ BOSS addendum) on b08c56e. PR #19.
- Low LD163-A-L1: a mistyped PAY_VIA_CONSOLE value means nothing is payable (fail closed, by design).
- OnePlus screenshots taken (evidence/2026-12-06/luckydraw-163-home.png, -pay.png) but the phone had no internet (ping: network unreachable), so they likely show an offline page.
- Next: 1.6.4 rewrite the tools/legal fragments without we/our/us (owner approved 6 Dec).

## 1.6.4 LIVE 6 Dec 2026
- Pages deployment 20b078e1 (rollback 1e4268ed = 1.6.3 b08c56e). /version.json 1.6.4 commit 2001d33d28fd dirty false; viaConsole true; own-order routes and pay-with-credit 410; /pay -> console; no checkout.razorpay.com; refund sentence on / and /terms; /terms New Delhi only in the dispute clause; /zc 200; no whole-word we/our/us on served pages (only 'US privacy laws', the country).
- Audits: luckydraw-164-A2 PASS + luckydraw-164-B PASS on 2001d33. PR #20.
- Follow-ups for 1.6.5: (1) tools/legal/refund-policy.frag.html says "There is no refund after payment", which conflicts with the served Moneypenny Credits refund wording; align the draft to the served terms. (2) vendor/game-core/.../wording/src/documents.ts:60 has a copy of the dispute clause; check it is consistent.
- OnePlus had no internet (ping: Network is unreachable), so no new screenshots; Lucky Draw 1.6.3 shots and the Housie 1.17.6 pay retake still pending.

## 1.6.5 LIVE 6 Dec 2026
- Pages deployment fb244556 (rollback 20b078e1 = 1.6.4 2001d33). /version.json 1.6.5 commit a893c6469047 dirty false; viaConsole true; POST /api/checkout and /api/payments/verify 410; /pay 302 to console with ?currency; /zc 200; /api/whoami 403; OPTIONS /api/console/handoff from the console origin 204; no visible "USD" on /, /pricing, /terms, /pay, /partner, /helpdesk, /privacy, /legal, /trust, /signin; consent.js served with 2026-12-06.
- What: prices in rupees or US$ by country (8 pairs equal Housie TB.PACKS), console links carry currency, refund as Moneypenny Credits 365 days in the same currency, consent 2026-12-06 accepted alongside 2026-11-01 and recorded as the browser sent it.
- Audits: ld-165-A6 PASS + ld-165-B6 PASS on a893c64 (A..A5 / B..B5 failed or were superseded on earlier heads). PR #21.
- Open: (1) the built CSP on /, /pricing, /terms, /partner still lists https://checkout.razorpay.com and https://api.razorpay.com (pages/build.mjs base CSP; unchanged since 1.6.4; no page there opens Razorpay), while the 1.6.5 CHANGELOG says no Razorpay host in any CSP; only /zc and /signin are clean. (2) apps/web/public/partner-terms.html:51 says "does not give refunds" (B6 note, not changed).

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Lucky Draw 1.6.5. Deploy fb244556 created 2026-12-06 03:14:30 UTC = 08:44:30 IST (live /version.json builtAt 03:14:13Z; this product's version.json has no release-time field); PR #21 merged 03:18:03Z (merge 41eb27dedd48 on default branch feat/luckydraw-on-engine-2026-10-31). Rollback 20b078e1 = 1.6.4 (5 Dec 19:51:51Z = 6 Dec 01:21:51 IST).
- Exact times: 1.6.3 1e4268ed 5 Dec 19:18:35Z = 6 Dec 00:48:35 IST; 1.6.2 d0f41ee9 16:24:21Z = 21:54:21 IST; 1.6.0 c28ac2bf 3 Dec 10:09:55Z = 15:39:55 IST. Lucky Draw D1 corporate-luckydraw has only a generic kv table; no key matching version or release.

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: Lucky Draw 1.6.6, commit 7a37b0395374 (PR #22, merge a302c17b, built on the 1.6.5 base a893c64), 7 Dec 2026. Deploy 5200e4d7-5865-4c66-8afc-df946e80d326. ROLLBACK fb244556-156c-491f-9046-ebb4306de83c (1.6.5). Live /version.json read 7 Dec 13:06 UTC: 1.6.6 7a37b0395374 (MATCH).
- MEANING OF 1.6.6 (read this): the live 1.6.6 is a UAT BUG-FIX release on 1.6.5: cur.js and cups.js now ship (they answered 404, so the INR/US$ switch never ran), US$ in AI replies, country A1 gives INR, retention table fits 360 px. It is NOT the old OWNER-HELD 1.6.6 plan (Razorpay hosts out of the generated CSP; partner-terms line 51 refund wording). That held content is unbuilt; gate G8 and UAT U07 stay OPEN; no 1.6.6 branch existed so the number was reused. The repo CHANGELOG says this plainly.
- Audits: A PASS + B PASS on 7a37b03 (round 1 on 89d8cf8: A FAIL, page footers still said 1.6.5, fixed in 72bf035; then the CSS move, re-audited). 1.6.5 (a893c64, 6 Dec 08:44 IST, deploy fb244556, rollback 20b078e1): A6 PASS + B6 PASS after five A fail rounds and two B fail rounds (audits.csv).
- Status words: Built YES, Audited YES, Live YES, Proven NO.
- Open faults: held 1.6.6 plan (Razorpay hosts still in the built CSP on home/pricing/terms; partner-terms.html:51 wording); partner page payee wording (decision d); repo test suite 5 failures in the UAT run (console-page CSP tests, brochure source, Trust page/llms.txt, AI-link mail); organizer, host and co-host seats can be drawn (known gap); price-list.json sample says free 5, game gives 10.

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: Lucky Draw 1.6.6, commit 7a37b0395374, deploy 5200e4d7-5865-4c66-8afc-df946e80d326, rollback fb244556-156c-491f-9046-ebb4306de83c (1.6.5). Unchanged; drift check MATCH. The live 1.6.6 is the UAT bug-fix release, NOT the held 1.6.6 plan (gate G8 and UAT U07 stay open).
- Repo docs fixed by corporate-luckydraw PR #23 (docs only): CHANGELOG live-status lines for 1.6.6 and 1.6.5, docs/KNOWLEDGE.md live line. PR state: OPEN; repo CI 'each-file' is already red on the default branch (a302c17) before this PR, so not merged. releases.csv gained a BACKFILL row for 1.6.5 (deploy fb244556, rollback 20b078e1). Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.

## 28 Dec 2026 records note: X-01 and live stamp
- X-01: corporate-luckydraw PR 32 (merge 449cebfe), audit and release rows are in audits.csv and releases.csv.
- Live 1.7.8 version.json stamp 7b3d44e2 is newer than the recorded deploy commit cb0c86a; its deploy and rollback ids are unverified.
