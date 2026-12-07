# Home (home.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT section 12, STATE-GAMES, COMPARE-GAMES, STATE-CLOUDFLARE), the repo FChecklist/corporate-home (CHANGELOG.md, docs/KNOWLEDGE.md, KNOWLEDGE-MAP.md, version.json, package.json, git log, gh PR list), memory notes. Live state was NOT re-checked for this note; everything "live" below is what ops-register recorded on 2 Dec 2026 (STATE-GAMES, read about 09:30 IST). Words used: Built / Audited / Live / Proven (Proven = a real user journey walked live; nothing here is Proven).

## 1. Identity
- What it is: the public shop window for the Corporate games. It is the ONLY games site that search engines may index. It shows three games (Corporate Housie (Tambola), Corporate Bingo, Corporate Lucky Draw), who they are for, how it works, an HR page, prices, privacy and contact. It has no sign-in and takes no payment. Every "start / try / log in" button goes to the console.
- Who it is for: HR teams and managers of companies; also employees, family, customers, vendors who are invited by the company (owner focus 2 Dec: close group, invite only, corporate teams).
- Address: https://home.corporatetambola.com. The plain addresses corporatetambola.com and www.corporatetambola.com send visitors here with a permanent redirect (308), done by a Pages Function (functions/_middleware.js). games.corporatetambola.com also redirects to home (301, project corporate-games).
- Repo: FChecklist/corporate-home (public on GitHub: private=false per gh api 2 Dec; the ops-register treats the game repos as "described private but public", owner decision open). Default branch is `home-bar-qa` (NOT main). There is no `main` branch on the remote. Released code = `home-bar-qa`.
- Local clones: fresh full clone for this dossier at C:\ct\docs1\corporate-home. Older clone C:\ct\s1dec\home is OLDER than live (do not build from it, COMPARE-GAMES says pull first). Other worktrees exist at C:\ct\test-sites\home* (wt-home-* ), not checked.
- Cloudflare Pages project: `corporatetambola-home` (production branch setting `main`; domains corporatetambola-home.pages.dev, corporatetambola.com, home.corporatetambola.com, www.corporatetambola.com). The repo's KNOWLEDGE.md section 6 also calls it "corporate-home": that is the old name in the text, the Cloudflare name is corporatetambola-home (STATE-CLOUDFLARE). No D1 and no KV (the site is static; the only server code is two small Pages Functions: the apex redirect and the language country answer). Cloudflare account has Web Analytics intended OFF and Email Address Obfuscation OFF (KNOWLEDGE section 6, owner-only settings, not verified).
- Owner-facing name (BOSS ruling X5, 2 Dec): "Corporate Housie (Tambola)" everywhere. Live copy still says "Corporate Tambola, also called Housie" (fault G-2). Brand mark in the footer: "(c) 2026 Rajat Agarwal". Payee wording: "IT Services by Rajat Agarwal" through Razorpay.

## 2. Now
| Item | Value (source) |
|---|---|
| Live version | 2.5.0 (VERSIONS.csv, STATE-GAMES: live /version.json read 2 Dec ~04:00 UTC). Footer shows "v2.5.0" with no date (fault E10). |
| Released | 2 Dec 2026 about 06:46 IST (01:16 UTC merge of PR16) |
| Git commit | 41bb29acb9d2 = merge commit of PR #16 on `home-bar-qa` (STATE-GAMES) |
| Live deploy id | fea375b2 (2.6.1, 2 Dec 2026) |
| Rollback id | 1953cc6f-58e2-4754-9b23-cd14bbaa3475 (the 2.5.0 deployment) |
| Branch that deploys | Deploys are done by hand with wrangler (direct upload), not by Git push. Source branch = `home-bar-qa`. The Pages production branch label is `main`. |
| Switches | `LANG_ON` (Cloudflare Pages variable, language picker): NOT set = OFF (home 2.4.0). `HIDDEN_GAMES` in tools/visible-games.mjs = ttt, snakes, luck (the three hidden games are not shown). No payment switch exists on home. |
| Honest state | Built + Audited (PR16 head 2af5c10, two PASS 2 Dec) + Live. Not Proven: no browser click-through of the console links by a person. |
| Stale records in the repo | CHANGELOG.md and docs/KNOWLEDGE.md still say "2.5.0 NOT deployed, live is 2.4.1" and version.json notes show `"pr":"pending"` (STATE-GAMES F11). Live is 2.5.0. A docs PR is due (part of builder B1). |

## 3. Version history
Table of every version found in CHANGELOG.md, version.json, git tags, git log and releases.csv. Dates are release/merge dates; "deploy id" is what releases.csv/CHANGELOG records. Before 2.0.0 the site had no version field and no changelog (the 20 Nov CHANGELOG was reconstructed from git).

| Version | Date | What changed | Why | PR / commit | Deploy id (rollback) |
|---|---|---|---|---|---|
| (pages, no version) | 27 Oct 2026 | First version of the pages, styles and tests ("Home site: first version", clean URLs, sitemap, offline copy, HR sentence) | New home page for the games | commits 8a294e5, 7822db3, 8b89eca | unknown |
| (redesign, no version) | 28-29 Oct 2026 | Vivid look, ticket/board badges, hero question wording from owner, shared games bar v2, sign-in buttons to the console, "CORPORATE" above game names, "What you can count on" | Owner wording and design | commits 7f7fc54, 9187f0d, cdf70c1, 79a507c, 441b7ff | unknown |
| 1.0.0 (retroactive label, CHANGELOG only) | 12 Nov 2026 build | The live build at 20 Nov (commit 7711fb0, built 2026-11-12 15:15 UTC) was called 1.0.0 in the CHANGELOG only; its own /version.json had no version. Commit 7711fb0 is not in the clone | Base for numbering | 7711fb0 (not in clone) | unknown |
| tags | 31 Oct - 1 Nov 2026 | git tags home-release-2026-10-31 (6d23e6d), home-privacy-2026-10-31 (4f275b2), home-cache-2026-10-31 (6a2f783); CHANGELOG also names home-text/cta/legal-2026-11-01 (6cf2ab6) but those tags are not present in this clone | Release markers before version numbers | tags | unknown |
| 2.0.0 | 20 Nov 2026 | One sign-in in the console, cookie choice (nothing stored before an answer), pricing page with credit packs, version.json + /changes, CI, suite-rules v1.1 wording, Retro/Modern looks | Owner suite rules v1.1 | PR #1 merge 772db2f (head f4f41bb) | 80117044 (rb dcf207bf) |
| 2.1.0 | 21 Nov 2026 (merged 22 Nov 05:10 UTC) | A "No" really removes the offline copy; privacy signal (GPC/DNT) counts as No; fairness line only where true; plainer cookie text | Honest cookie and offline behaviour | PR #6 merge d496fc3 (head f0d6d44) | 99eb639f (rb 80117044) |
| 2.2.0 | 22 Nov 2026 (merged 27 Nov 12:11 UTC) | Stay signed in: home asks the console once ("GET /api/me") and shows "Signed in / Open console"; CSP allows the console; test timeouts | Owner point 35 | PR #7, commit cffbceb | not recorded in releases.csv (probably 7ce34a9b, the rollback of 2.2.1: UNCONFIRMED). CHANGELOG says "NOT merged, NOT deployed" but PR #7 is merged and the 2.2.1 text says live was 2.2.0 (commit cffbceb, built 23 Nov): contradiction, see section 9 |
| 2.2.1 | 27 Nov 2026 | Three games shown, three hidden (one switch HIDDEN_GAMES); apex and www redirect to home. (308); 3-game share picture; version.json capped at 20 changes | Boss decision 27 Nov | PR #10 merge 95dcfc3 (head 680d4fb) | 7dae9c2e (rb 7ce34a9b) |
| 2.2.0 test CI tweaks | 23-27 Nov | Test limits and CI break-it job limit 30 to 60 minutes (inside 2.2.0/2.2.1 commits) | Stop CI hangs | commits cffbceb, cd9c0ea, b55d986, b17829b | n/a |
| 2.3.0 | not shipped | "Notify me" (corporate-push opt-in), built dark | Notify-me programme | PR #8 OPEN, never merged. Number collides with live history; BOSS decides merge or close | none |
| 2.4.0 | 30 Nov 2026 | Language system phase 1a (picker, country default, saved choice) behind a switch that is OFF; only English wired | Owner language plan 28 Nov | PR #11 merge 676dbed (head 6e70442/eee11f5) | live inside the 2.4.1 deployment ba25a9eb (switch off). releases.csv first said "not deployed", then corrected |
| 2.4.1 | 30 Nov 2026 | /llms.txt summary for AI assistants; build fails if missing; test T25 | SEO/AEO/GEO gap | PR #12 merge 823b81e (head ef9877b) | ba25a9eb (rb 7dae9c2e) |
| (docs only) | 30 Nov 2026 | Release notes match what is live; no version change | Records | PR #13 merge b052c79 | n/a |
| (CI only) | 1 Dec 2026 | CI break-it job split into 6 parallel shards plus a language job | CI ran out of time | PR #14 merge ed7a5e9 | n/a |
| 2.5.0 | 2 Dec 2026 | Tambola, Bingo and Lucky Draw reached ONLY through the console (every button, card, footer link, games bar, "Try the demo" -> console.corporatetambola.com/?from=home&visit=first&demo=<game>); Lucky Draw "Coming soon" removed; honest note "Right now the console lets you build a game and try it free with up to 10 players. Paying for bigger games in the console is not open yet" | Owner rule 1-2 Dec: games only through console | PR #16 merge 41bb29a (head 2af5c10); PR #15 (head ed6806d) failed audit and was replaced | 1953cc6f (rb ba25a9eb) |
| 2.6.0 (planned) | in build | Builder B1: /terms page, address and 18+ lines removed, "Free up to 10 people", three-cup prices, name "Corporate Housie (Tambola)", we/our rewrite | checklist-50 rows 1-2 | not opened yet | none |

Missing ranges: 1.0.0 to 2.0.0 history only from git (no changelog); deploy ids before 80117044 not recorded; no deploy id for 2.2.0.

## 4. How it works
Pages (all static HTML, hand-copied header/footer): / (index), /games, /how-it-works, /for-hr, /pricing, /privacy, /contact, /changes ("What's new", built from version.json), /404, /offline. Also /robots.txt, /sitemap.xml (8 URLs, lastmod 22 Nov: stale), /llms.txt, /version.json, /site.webmanifest, service worker /sw.js. NOT present: /terms, /refund-policy, /dpa, /subprocessors, /demo (all 404): the legal text lives on housie.corporatetambola.com/terms (fault G-1).
Flows:
- Visitor reads, clicks any game button. gate.js sends them to https://console.corporatetambola.com/?from=home&visit=first|repeat&demo=<tambola|bingo|luckydraw>. Home never signs anyone in.
- Staying signed in (2.2.0): gate.js sends one plain GET to the console /api/me with credentials (4 s limit). If `signedIn:true` the buttons say "Open console" and the page shows "Signed in". Nothing is stored; no identity field is read.
- Cookie choice (consent.js): nothing stored before an answer; No by default; Global Privacy Control / Do Not Track count as No; the offline copy (sw.js, cache `home-v13`) only starts after a Yes.
- Language picker (i18n.js, lang/en.json, functions/lang-country.js): present in code, OFF.
- Games bar (gamesbar.js/css): the shared bar; do not edit by hand (tests/gamesbar-checksum.mjs holds its SHA-256). Home's copy differs from the shared source in C:\ct\test-sites\corporate-games-bar (see games-bar dossier).
Data stored: none on the server. Browser: cookie choice (consent cookie), optional `ctz-lang` (only if switch on), theme choice, offline cache after Yes.
Integrations: console (links + one GET /api/me); games (links only via console); Moneypenny Chat: none yet; credits: none (home only displays prices). Prices shown: the OLD 8-pack list (100 credits Rs 2,399 / US$34 up to 10,000 credits Rs 29,499 / US$421), contradicts the owner's three cups (fault G-10).
Roles: none (public site).

## 5. How to build, test, deploy, roll back
- Clone: `gh repo clone FChecklist/corporate-home` then use branch `home-bar-qa`. Use a short path (C:\ct\...). Heavy jobs: one at a time, this laptop has about 1 GB free.
- Build: `node tools/build.mjs` writes dist/ (also writes dist/version.json = version.json + commit + dirty + builtAt). The build refuses a wrong version, a missing page, a page missing from the sitemap, a missing llms.txt, or a missing 3-game share picture.
- Test: `npm ci`, `npx playwright install chromium` (once), `npm test` (builds, then runs cases T01-T25 in real Chromium, plus visible-games, apex-redirect and language tests), `npm run falsify` (breaks things on purpose; every break must go red), `npm run typecheck`, `npm run contrast`, `npm run links`. On the owner's laptop tests/lib.mjs uses a lock file C:/ct/chrome-console.lock (heavy-job protocol).
- Deploy (BOSS only, after two independent AUDIT: PASS on the exact head; Gate D in GATES.md): clean worktree at the audited commit, build, then from the output folder `npx wrangler@3 pages deploy dist --project-name corporatetambola-home --branch main --commit-dirty=true` (recipe written in marketing-ledger boss/DEPLOY-housie-1.13.0-2026-11-28.md for the sister project; no DEPLOY note exists for any home release: UNCHECKED whether home used exactly this form; `bunx wrangler@3` failed with MODULE_NOT_FOUND on this laptop, `npx` works). Cloudflare credentials come from user environment variables CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID (stored in C:\ct\ct\.env.local; never print them). Read the live deployment id from the Cloudflare Pages API BEFORE deploying and write it down: that is the rollback id.
- After deploy: `curl https://home.corporatetambola.com/version.json` must show the new version and commit; check /, /games, /pricing, /llms.txt, console link 200. Then Gate R records.
- Roll back: Cloudflare dashboard, Pages, corporatetambola-home, the recorded deployment id, "Rollback to this deployment" (or re-promote via API). Current rollback target: ba25a9eb.
- Language switch on: set variable `LANG_ON=1` (Production) and redeploy (needs its own audit). Never change `LANG_DEFAULT` in tools/language-flag.mjs.
- Gotchas: (1) Windows long paths; (2) after any edit to gamesbar.js update tests/gamesbar-checksum.mjs and the shared source; (3) Pages are hand-copied: a footer change means editing every page; (4) bump the service worker cache name in sw.js when files change; (5) Do NOT push to Vercel (locked); (6) default branch is not main.

## 6. Tests
- Run: see section 5. CI is .github/workflows/ci.yml (typecheck, build, tests, link check, break-it job split into 6 shards plus a language job; PR #14).
- Counts at last run: releases.csv for 2.5.0 says "CI full pass" (no number written). KNOWLEDGE says "24 cases" in real Chromium; T24 alone has 96 checks. Earlier note: 2.2.1 run "CI green per audit round 2".
- Known failures: none recorded for home on 2 Dec. History: 2.2.1 audit round 1 failed on CI (link test T02, og-image-3.png); the break-it job once exceeded its time limit (fixed PR #14).
- Tests that pin wording: T02 (links), T09 (words), T18 (SEO), T20 (pricing/wording), T25 (llms.txt), tests/visible-games.mjs (no "Coming soon", console links only), gamesbar checksum.

## 7. Audit history
| Version / PR | Head audited | Verdict | Date | Report |
|---|---|---|---|---|
| PR10 (2.2.1) | 7aa99bd | FAIL (High: CI red) | 27 Nov | marketing-ledger boss/AUDIT-home-10-2026-11-27.md |
| PR10 (2.2.1) | later head | PASS (round 2) | 27 Nov | same file |
| PR11 (2.4.0) | 6e70442, then eee11f5 | PASS, PASS | 30 Nov | boss/AUDIT-corporate-home-pr11-2026-11-30.md and -r2.md |
| PR12 (2.4.1) | ef9877b | PASS | 30 Nov | boss/AUDIT-corporate-home-pr12-2026-11-30.md |
| PR13 (docs) | c49f184 | PASS (third round) | 30 Nov | boss/AUDIT-corporate-home-pr13-2026-11-30.md |
| PR14 (CI split) | fd09154, 1bd090f | PASS, PASS | 1 Dec | boss/AUDIT-home-pr14-2026-12-01.md |
| PR15 (2.5.0 first try) | not recorded | FAIL | 1 Dec | PR15 comment (Lucky Draw had no console path on 1 Dec) |
| PR16 (2.5.0) | 2af5c10 | PASS + PASS (two independent sessions) | 2 Dec | corporate-home PR16 comments |
Earlier PR1 (2.0.0) and PR6 (2.1.0): "PASS+PASS, no file" per releases.csv (AUDIT-QUEUE.md); PR7 (2.2.0): "pending" in CHANGELOG, no audit row found in audits.csv: UNCONFIRMED whether 2.2.0 was audited before it went live.

## 8. Owner rulings that apply
- 1 Dec / 2 Dec: all games ONLY through console (memory games-console-only-gate-2026-12-01). Home buttons must lead to console.
- 2 Dec: "Free up to 10 people" is the only free wording (no "up to 20", no "Try it first", no "Rs 0"); name "Corporate Housie (Tambola)"; no "100,000 people"; focus close group, invite only, corporate teams (BOSS-PROMPT section 11).
- BOSS rulings X1-X7 (section 12): no we/our/us except three approved sentences; "auto-deleted" not "erased"; "invite" allowed; rupee sign for India, US$ for US, never "Rs"; name as above; free wording; word "participants".
- Prices: three cups Small 2,872 / Medium 4,872 / Large 7,882 (23 Nov owner decision, memory pricing-three-cups); old 8-pack and "Festive offer" removed; no GST shown; no money-back.
- Payment only through Moneypenny Credits, payee IT Services by Rajat Agarwal, via Razorpay; payment switch OFF until owner says yes.
- No address, no "18 or older" line, no "review pending" (COMPARE-GAMES L4): home footer street address and /privacy 18+ sentence must go.
- Fairness line (29 Oct owner): "No one knows the next number..." with "digitally signed" (home lacks the signature part).
- No agree boxes anywhere (23 Nov). Gentle, flowery wording. Version number, notes and history on every change (21 Nov). Hosting Cloudflare only, never Vercel.
- Owner ruling 2 Dec: SEO, GEO, AEO already built in on every site; do not redo.

## 9. Known faults and pending work
From STATE-GAMES, COMPARE-GAMES, pending.csv, checklist-50.csv:
- G-1 (HIGH): /terms is 404 on home, but all three games' consent lines and Bingo's six legal links point to home /terms. checklist-50 row 1.
- G-2: name "Corporate Housie (Tambola)" on 0 pages. G-3: free wording variants. G-7: address/18+ line. G-8: we/our (45 hits), "erased" (16), "engagement" (2).
- G-10: old 8-pack price list shown; three cups owner-ruled but not applied (row 2). Moneypenny wording "100 credits = US$1" contradicts the page.
- E8-E12: fairness signature missing; footer version has no date; stale CHANGELOG/KNOWLEDGE (2.5.0 "NOT deployed"), version.json `pr:"pending"`; sitemap lastmod 22 Nov and lacks /terms; theme-colour maroon #7A1022 vs brand blue #0B3D91 (owner decision G6).
- Home robots.txt blocks AI crawlers so llms.txt is not read by them: owner decision open (pending 30 Nov). Language picker is off; switching on needs the next phase and an audit.
- No telemetry route (A9). Shared source `corporate-games-bar` not yet updated with home's console links (pending 1 Dec).
- Open PRs on this repo: #2 (SEO pass, old line), #5 (smoke kit), #8 (2.3.0 notify me), #9 (Mark 139): decide merge or close (STATE-GAMES F14).
- In flight: builder B1 (home + console) building home 2.6.0 (checklist-50 rows 1-4). Needs two audits then BOSS deploy. Owner decisions waiting: prices (G3 though ruled), AI-crawler allow, language switch-on, grievance mailbox (hello@ vs grievance@), theme colour.
- Contradictions to fix: CHANGELOG says 2.2.0 not merged/deployed vs PR #7 merged and live; KNOWLEDGE says Pages project corporate-home vs Cloudflare corporatetambola-home.

## 10. Where to find more
- Repo: CHANGELOG.md, docs/KNOWLEDGE.md, KNOWLEDGE-MAP.md, docs/SUITE_RULES.md, docs/TEST_HANDOFF.md, docs/VERSIONING-TODO.md, version.json, tools/build.mjs, tests/.
- ops-register: state/STATE-GAMES-2026-12-02.md section 2, state/COMPARE-GAMES-2026-12-02.md fix list E1-E12, state/TAMBOLA-STANDARD-2026-12-02.md, releases.csv, audits.csv, pending.csv, checklist-50.csv rows 1-2.
- marketing-ledger: plans/VERSION-MAP.md, boss/AUDIT-home-*.md, boss/AUDIT-corporate-home-*.md, plans/PRICING-THREE-CUPS-2026-11-23.md.
- Memory (C:\Users\Dell\.claude\projects\C--ct-ct\memory): games-console-only-gate-2026-12-01, pricing-three-cups-2026-11-23, gentle-words-no-agree-rule-2026-11-23, fairness-wording-all-products-2026-10-29, suite-rules-v1-2-invite-retention-2026-11-23, products-focus-games-townhall-2026-11-28.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; read GATES.md and answer GATE 0; read NOW.md and this file.
2. Check whether builder B1 already has a home 2.6.0 PR open (`gh pr list --repo FChecklist/corporate-home`) before starting anything.
3. `curl https://home.corporatetambola.com/version.json` to learn the live version and commit; compare with section 2.
4. Clone fresh to a short path, check out `home-bar-qa`, read CHANGELOG top and docs/KNOWLEDGE.md, then `npm ci` and run ONE heavy command at a time.
5. After any change follow Gate B (version bump in version.json, package.json, package-lock.json, CHANGELOG, KNOWLEDGE, tests), open a PR, never merge or deploy yourself; two audits by other sessions; BOSS deploys and runs Gate R.

## 12. 2.6.1 live (2 Dec)
Deployed from PR17 merge cc38da5 (branch home-bar-qa) with wrangler to corporatetambola-home. Live checks by GET: version.json 2.6.1; /, games, how-it-works, pricing, terms, privacy, contact, for-hr, llms.txt all 200; no address words; no Rs, erase, players; mark in every page body. Not Proven by a browser journey. Open: pending HOME-2.6.2 (wording of payment-not-open-yet, privacy notices list), M139-DIGITS, games bar source repo missing.

## Update 5 Dec 2026: 2.6.3 built and audited, NOT deployed
- Commit bbdc210 (branch home-2.6.3): paying-open wording.
- Audits: partner aud-home-A PASS, aud-home-B PASS (copies in audit-reports/2026-12-05/).
- Held: deploys together with console 0.4.6. Live stays 2.6.2.

- 5 Dec 2026 ~10:40 IST: LIVE. See NOW.md and releases.csv (console 0.4.6 deploy 76a37a57, rollback e32143c3; home 2.6.3 deploy b143779e, rollback 75d54e7f).

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Home: any refund/credit line must use the owner sentence below; home takes no payment.
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## 5 Dec 2026: 2.6.4 LIVE (refund words)
- Commit ce27a94 (branch home-2.6.4-refund-words); Terms carry the owner refund sentence. Audits home-264-B, home-264-C PASS.
- Deploy de2a9f6b (wrangler, branch main), rollback b143779e (2.6.3). Live: version.json 2.6.4 ce27a94, /terms sentence exact, / /pricing /terms 200, footer v2.6.4.

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Home 2.6.4. Cloudflare Pages deploy de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 created 2026-12-05 12:22:48 UTC = 17:52:48 IST, commit ce27a94d1419 (live /version.json 2.6.4, builtAt 12:21:05Z). Rollback b143779e = 2.6.3 bbdc210 (04:15:57Z = 09:45:57 IST).
- Repo: default branch home-bar-qa (head c5002eb8d151) still holds 2.6.2; the 2.6.4 branch home-2.6.4-refund-words is NOT merged and its CHANGELOG says 'NOT deployed' (stale text; docs fix proposed, not made).
- BUILT, NOT AUDITED, NOT LIVE: Home 2.6.5 (top-bar button reads Open Console), PR #19 head 056f714ee48461b56783a9cb13be35d676905cea, branch home-2.6.5-open-console, stacked on home-2.6.4-refund-words. Builder report says T01-T32 32 cases 3074 checks 0 failed; no independent audit; not merged; not deployed. The builder report's sentence 'Live Home is 2.6.3' is out of date: live is 2.6.4.
- No version row exists in any database for Home (static site).

## 6 Dec 2026 merge (append): live 2.6.4 (ce27a94) merged into default home-bar-qa by PR #20, merge commit 97e1a3756fc2; tree equals home-2.6.4-refund-words (git diff empty). PR 19 (2.6.5) untouched, base still home-2.6.4-refund-words. See audit-reports/2026-12-06/branch-merges.md.

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: Home 2.6.5, commit 896ba8853cee (PR #19, branch home-2.6.5-open-console). Deploy 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1 (6 Dec 2026 17:59 IST, owner approved). ROLLBACK de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 (2.6.4; older b143779e = 2.6.3). Live /version.json read 7 Dec 13:06 UTC: 2.6.5 896ba8853cee (drift MATCH).
- Audits: A PASS on 056f714 (home-265-A.md); B FAIL on 056f714 (README did not say 2.6.5); B2 PASS on 896ba88 (home-265-B2.md). The A verdict is on the earlier head; delta is one README line.
- Status words: Built YES, Audited YES (as above), Live YES, Proven NO (signed-in "Open Console" label not seen live; needs the owner's session).
- Open faults: PR #19 not merged to the default branch (live code is on the release branch); repo CHANGELOG headings 2.6.5/2.6.4/2.6.3 still say "NOT deployed" and docs/KNOWLEDGE.md still says live is 2.6.3 / 2.4.1 (stale, listed in audit-reports/2026-12-07/version-reconcile-2.md section 4); Home test suite and language check BLOCKED in the UAT run (need the full playwright package); Home shows both currencies, no country detector (owner decision).

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: Home 2.6.5, commit 896ba8853cee, deploy 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1, rollback de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 (2.6.4). Unchanged; drift check MATCH.
- Repo docs fixed by corporate-home PR #21 (base home-2.6.4-refund-words, docs only): CHANGELOG headings 2.6.5, 2.6.4, 2.6.3, 2.6.2, 2.6.1 now say LIVE with deploy ids and dates (2.6.3 deploy b143779e 5 Dec 09:45 IST, 2.6.2 deploy 75d54e7f 3 Dec 17:34 IST, 2.6.1 deploy fea375b2 2 Dec 16:11 IST); docs/KNOWLEDGE.md live reading 2.4.1 replaced by 2.6.5. PR state: OPEN, repo CI is red on that base branch both before and after (pre-existing; break-it jobs and outside-links), so NOT merged.
- Still open: the live code (PR 19 / 2.6.5) is NOT in the default branch home-bar-qa (PR 20 merged 2.6.4 only); a code merge of home-2.6.4-refund-words into home-bar-qa needs the owner and an audit. CHANGELOG headings 2.6.0 and 2.5.0 still say not deployed (no separate deploy record found; 2.6.0 content went out in the 2.6.1 deploy). Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.
