# Bingo (bingo.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT s11-12, STATE-GAMES, COMPARE-GAMES, STATE-CLOUDFLARE), repo FChecklist/corporate-bingo (CHANGELOG.md, docs/KNOWLEDGE.md, docs/STATE.md, docs/BINGO_GAME.md, docs/DEPLOYS.md, apps/edge/src/releases.json, version.json, package.json, pages/wrangler.toml, git tags/log), memory notes. Live state NOT re-checked now; "live" = ops-register record of 2 Dec 2026. Words: Built / Audited / Live / Proven (nothing here is Proven).

## 1. Identity
- What it is: online 75-ball Bingo (5 x 5 card, B-I-N-G-O columns, free centre) for company events. The organizer makes a game in the console, shares one link, people join with their ID on a phone, numbers come by themselves every 12 seconds (the "you start / you call" press-a-button formats are NOT built), prizes by pattern (line, two lines, corners, plus, X, frame, postage stamp, letters L and T, blackout). Fairness: numbers come from a public randomness beacon (drand), so no one knows the next number. Aimed at companies in the USA (US spelling, US$ first, rupee last column). Private from search (noindex, robots Disallow).
- Who it is for: HR and People teams in the USA (all-hands, holiday parties, remote teams); players are employees, family, customers, vendors (close group, invite only).
- Address: https://bingo.corporatetambola.com (also corporate-bingo.pages.dev).
- Repo: FChecklist/corporate-bingo (GitHub says public). Default branch `master`. Local clones: C:\ct\bg16 (= live master 7f47f53 per COMPARE-GAMES), C:\ct\bingo, C:\ct\test-sites\bingo, C:\ct\bg13; fresh full clone for this dossier at C:\ct\docs1\corporate-bingo (master = 1.7.1).
- Cloudflare: Pages project `corporate-bingo` (production branch main; domains corporate-bingo.pages.dev, bingo.corporatetambola.com). D1 database `corporate-bingo` (binding DB, id f2d1ed1b-77cd-401a-af4c-4c02724688ef, not a secret) and central analytics D1 `site-analytics` (binding ANALYTICS, id 056cf051-6cf9-4e9e-b8f8-bc5fdfd3c817). No KV found. Smart Placement on.
- Settings (pages/wrangler.toml, non-secret): DAILY_WRITE_BUDGET, JOIN_PER_IP_MINUTE/DAY, ONLY_12S "1", AI_LINK_MAIL_AT_SIGNUP "0", PAY_HOP_URL, CONSOLE_PUBKEYS (console PUBLIC key line), PAY_VIA_CONSOLE "0", OWNER_EMAIL, COMPANY_JSON. PUBLIC_ORIGIN, MAIL_FROM, OWNER_NOTIFY_EMAIL are Pages variables set in the Cloudflare dashboard (not in the file). Secret names: same family as Housie (RESEND_API_KEY, CF_EMAIL_TOKEN, RAZORPAY_*, ANALYTICS_KEY ...); the exact list is in config/SECRETS_NAMES.md (UNCHECKED here). Flag LOGIN_VIA_CONSOLE exists and stays OFF.
- Owner-facing name: "Corporate Bingo". Sister names must read "Corporate Housie (Tambola)" (X5).

## 2. Now
| Item | Value |
|---|---|
| Live version | 1.7.1 (VERSIONS.csv, releases.csv, NOW.md 2 Dec) |
| Released | 2 Dec 2026 (1.7.0 stamp 12:00 IST; 1.7.1 later) |
| Git commit | 1.7.1: merge 3180bf5 (PR18 head 17bbb2c); 1.7.0: 7f47f53 (PR17) |
| Live deploy id | 5917239a (1.7.1) |
| Rollback id | 003dc1b8 (1.7.0); 1.7.0's own rollback was f917c841-c10b-4e7d-9567-379588446dd7 |
| Branch that deploys | `master`, deployed by hand with wrangler (Pages production label `main`) |
| Switches | PAY_VIA_CONSOLE "0" (OFF; the code default when unset means ON, so it must stay written in the file: "payment-off rule dormant"); CONSOLE_PUBKEYS set; capabilities `roles:false` (console role invitations NOT offered); LOGIN_VIA_CONSOLE OFF; DEMO_GAME never set |
| Honest state | Built + Audited (two PASS each release) + Live; not Proven (no signed-in console walk, no real US$ payment ever tested). Footer still shows "Version 1.4.0, released 30 Oct 2026" (fault G-9). |

## 3. Version history
Source: apps/edge/src/releases.json (17 entries), CHANGELOG.md (1.4.0 and newer), version.json, git tags, releases.csv. The number 1.4.0 was used TWICE (30 Oct: the Corporate Games look, in releases.json; 22 Nov: owner rules v1.1, in CHANGELOG) - a numbering collision. Versions 1.4.0 (22 Nov), 1.4.1, 1.5.1, 1.5.2, 1.5.3 were never deployed on their own; they went out inside 1.5.4. Live was commit f17d1906d8a7 (deployed 5 Nov 2026) until 1.5.4.

| Version | Date | What changed | Commit / PR | Deploy id (rollback) |
|---|---|---|---|---|
| 1.8.0 | 2026-12-03 | Corporate Games standard, price table unchanged with cups 100/250/500 + See all sizes, US$ on cups outside India, sizes to 10,000 (r1 FAIL x2, r2 2x PASS) | PR19 fde13e1, merge 1e7fb7e | 048de697 (rollback 5917239a) |
| 1.7.1 | 2026-12-02 | The games strip at the top of every page now takes Tambola and Lucky Draw through the console | PR18 merge 3180bf5 (head 17bbb2c) | 5917239a (rb 003dc1b8) |
| 1.7.0 | 2026-12-02 | Corporate Bingo opens through the console: sign in, see your games, open one, try a free game of up to 10 people | PR17 merge 7f47f53 (head 92ed63e) | 003dc1b8 (rb f917c841) |
| 1.6.2 | 2026-12-02 | Tighter limits on the helper key, and nothing is payable while console payment is switched off | PR16 merge 9d0699d | f917c841 (rb fafc0b86-718e-4abc-aac1-766f238adb33) |
| 1.6.1 | 2026-12-01 | Bingo for companies in the USA: US English and US business words on the selling pages, prices led by US dollars (not deployed) | PR15 merge 1e85e2b | fafc0b86 (rb 63be8735) |
| 1.6.0 | 2026-11-28 | Optional: as many winners per prize as your group needs (up to 100), off unless the organizer asks | PR14 (head c155c5e) | 63be8735-367e-4ce8-b37b-cbf025270a0f (rb 5b6ecde4) |
| 1.5.4 | 2026-11-27 | Payment only through the console: the console can ask what must be paid, and the old pay routes answer 410 when the flag is on | PR9+PR13 commit e92028537ded (heads d3bf671, 69299ed) | 5b6ecde4 (rb a9adf957) |
| 1.5.3 | 2026-11-23 | Security audit fixes: no names before a person has joined; people who wait for a yes are never locked out | commit not recorded; never deployed alone |  |
| 1.5.2 | 2026-11-23 | Security audit fixes: nothing about a player or a Co-host stays in the audit log; strangers cannot fill it | commit not recorded; never deployed alone |  |
| 1.5.1 | 2026-11-23 | Security audit fixes: a closed game stays closed on a settings save | commit not recorded; never deployed alone |  |
| 1.5.0 | 2026-11-22 | Owner rules v1.1 joined to the live production code (f17d1906d8a7) | joined to live production code f17d1906d8a7 (deployed 5 Nov) |  |
| 1.4.1 | 2026-11-22 | Audit fixes (never deployed alone, now part of 1.5.0): wrong-ID limit counts one network as one (IPv6 /64) | commit not recorded (CHANGELOG only; no releases.json entry) | not deployed alone |
| 1.4.0 (second use of the number) | 2026-11-22 | Owner rules v1.1: organizer/host screens say "you", ID-only invite, pay only through the console notice (never deployed alone, now part of 1.5.0). NOTE: releases.json already used 1.4.0 for the 30 Oct Corporate Games look | commit not recorded | not deployed alone |
| 1.4.0 | 2026-10-30 | The Corporate Games look: new website, one logo, six-item menu | commit not recorded (releases.json 30 Oct, the Corporate Games look) |  |
| 1.3.2 | 2026-10-27 | A game waiting for payment never blocks a new game | bd66d3c |  |
| 1.3.1 | 2026-10-27 | Bigger daily write guard | 47115ce |  |
| 1.3.0 | 2026-10-27 | Same hardening as Corporate Tambola 1.3.3: joining, permissions, messages, simpler console | 04515b0 |  |
| 1.2.0 | 2026-10-22 | One-door sign-in and e-mail-first console | 5a7b2b5 |  |
| 1.1.0 | 2026-10-14 | Colourful cards, Help Desk, guided errors | 8b23cfe |  |
| 1.0.0 | 2026-10-12 | Corporate Bingo goes live | 741602b |  |
Missing: CHANGELOG has nothing for 1.0.0-1.3.2 (only releases.json); deploy ids before 5b6ecde4 not recorded (docs/DEPLOYS.md lists Oct deploys by commit; 5 Nov live commit f17d1906d8a7); the release between 1.4.0 (30 Oct) and 1.5.4 on the live site (commit f17d190) has no version label in the records. Tags: bingo-release-2026-10-31 (a0335de), bingo-cache-2026-10-31 (122ed27), bingo-private-2026-11-01 (4e0e210), bingo-2026-11-01 (50247a8).

## 4. How it works
- Public pages (apps/web/public, 38 html): index, how-it-works, pricing, about, contact, guide, organizer-guide, partner, partner-terms, brochure (+ brochure.pdf, not rebuilt for US), terms, privacy, refund-policy, dpa, subprocessors, legal, legal-position, trust, fair, demo, signin, offline, 404; game screens z.html (player), zc.html (organizer setup), big.html, report.html, pay.html, paylink.html, paytest.html, preview.html, ai-link.html, helpdesk*, owner-*. IMPORTANT (live 2 Dec): /terms, /privacy, /refund-policy, /dpa, /subprocessors, /legal-position, /trust answer 301 to https://home.corporatetambola.com/terms#..., and home has no /terms (404): all of Bingo's legal pages dead-end (fault G-1, HIGH, in the code at pages/build.mjs:45 MOVED map and apps/web/public/consent.js:20). /sitemap.xml 404 on purpose.
- Server (apps/edge on Cloudflare Pages Functions + D1): worker.ts router, lifecycle, people/waiting room, audit.ts (redacting audit log), console-adapter.ts + console-origin.ts + console-pay.ts (bridge wrapper), apps/edge/src/console-bridge/ (byte-for-byte copy of the console's bridge; hashes in MANIFEST.json; do NOT edit), ipkey.ts (IPv6 /64 grouping). Engine in packages/beacon (config PRIZE_HOUSES, unique-ticket Feistel permutation, pickNumber domain string CB1), packages/shared (bingo-card). 30 migration files (latest 0031_price_adjust.sql).
- Flow: organizer signs in at the CONSOLE -> hand-off (signin.js) -> setup in zc.js (ID list, prizes, schedule; zc-mode.js keeps free draft) -> publish (free try up to 10 people; bigger sizes need payment: closed) -> one game link -> players join by ID (listed ID in; unlisted waits for yes/no; server refuses whoCanJoin "anyone") -> numbers call themselves every 12 s (first call 2 min after start) -> winners claim (claim mirror button, "enough phones agree") -> report. "Is this you?" (`/who`) answers only known:true/false, never a name.
- Roles: Organizer, Host, Co-host (Bingo's own system; NOT offered through the console), Help Desk, player.
- Data stored (D1): games, people/waiting, claims, winners, orders, audit log (365 d, redacted of personal fields), mail events. Participant details deleted within 24 h.
- Integrations: console (sign-in, games list, billing list, hand-off, results key, capabilities, live, payable/paid routes; payment OFF), Moneypenny (not wired), IT Services/Razorpay (own legacy checkout and /pay remain in code), Resend/Cloudflare Email, API Hub manifest (status Testing). Moneypenny Chat: none.

## 5. How to build, test, deploy, roll back
- Clone: `gh repo clone FChecklist/corporate-bingo` (~8 MB). Short path. One heavy command at a time. `bun install --frozen-lockfile`.
- Tests: `bun test packages apps tools/control-worker` is the repo script BUT run every test file as its OWN process (bare run leaks mock.module across files). apps/web/test/pages.test.ts takes over 4 minutes: run it alone. NO CI workflow exists in the repo (no .github/workflows), so nothing runs automatically: the auditor and builder run the tests locally (fault: "bingo test gate"). Typecheck: `bun run typecheck`.
- Build + deploy (BOSS, Gate D, after two independent AUDIT: PASS on the exact head): clean worktree at the audited commit, `bun install`, `bun run pages/build.mjs`, from `pages/`: `npx wrangler@3 pages deploy public --project-name corporate-bingo --branch main --commit-dirty=true` (= `bun run pages:deploy`; use npx because bunx fails with MODULE_NOT_FOUND on this laptop). Recipe example: marketing-ledger boss/DEPLOY-bingo-1.6.0-2026-11-28.md. D1 migrations (numbered, apps/edge/migrations) first, after a backup, if any are new. Cloudflare credentials = user environment variables CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID (never print).
- Read the live deployment id from Cloudflare (`node tools/list-deploys.mjs`) BEFORE deploying and write it down. After: `curl https://bingo.corporatetambola.com/version.json` shows the new version/commit, `/api/status/health` (go_live free_only), `/api/console/capabilities` (roles false).
- Roll back: Cloudflare dashboard, Pages, corporate-bingo, recorded id, "Rollback to this deployment". Current rollback target 003dc1b8.
- Version bump touches together: version.json, package.json, apps/edge/package.json, apps/edge/src/releases.json, CHANGELOG.md (apps/edge/test/version.test.ts checks). Footer text is built from version.json by apps/edge/src/site-shell.gen.ts: the footer still says 1.4.0, so the generator or the page copy needs a fix (fault C2).
- Gotchas: (1) never edit console-bridge/ (fix in the console repo, re-vendor); (2) the stuck-order recovery lives in this game's wrapper; (3) a new "ID matched, not proven" rule: never add limits on right IDs; do not write "verified/secure" about an ID; (4) Windows short paths; (5) no CI, so run tests yourself and record counts.

## 6. Tests
- Counts at last runs (releases.csv): 1.5.4 "PR13 three red files re-run 3/0 each"; 1.6.0 "11 unit pass; mutation checks M1-M3, M5 caught"; 1.6.1 "2374 pass at build; related tests after fix pass"; 1.6.2 "typecheck and 64 targeted tests; repo has no CI and the full suite did not finish"; 1.7.0 "full suite 2412 pass 0 fail"; 1.7.1 "9 test files 66 pass 0 fail; plant check fails on a broken link".
- Known failures / gaps: no CI; full suite not run to the end on 1.6.2; the browser journey (real console to real game) was not run for 1.7.0; real US$ payment never tested.
- Tests that pin wording: console-voice.test.ts (zero first-person strings), owner-text.test.ts, fairness.test.ts, console-bingo.test.ts (edge + web), bridge-copy.test.ts, release tests.

## 7. Audit history
| PR / release | Head | Verdict | Date | Where |
|---|---|---|---|---|
| PR13 (1.5.4, payment via console) | d3bf671 r1; 69299ed r2; r3 | FAIL; FAIL; PASS | 27 Nov | marketing-ledger boss/AUDIT-bingo-13-2026-11-27.md, -round2, -round3 |
| PR14 (1.6.0 winnerCap) | c155c5e | PASS | 28 Nov | boss/AUDIT-bingo-pr14-2026-11-28.md |
| PR15 (1.6.1 US pages) | not recorded | FAIL then PASS | 1 Dec | PR15 comment |
| PR16 (1.6.2 helper key limits) | not recorded | PASS + PASS | 2 Dec | PR16 comments |
| PR17 (1.7.0 console path) | 92ed63e | PASS + PASS (after four audit rounds of bypasses; invitations dropped) | 2 Dec | PR17 comments |
| PR18 (1.7.1 bar) | 17bbb2c | PASS (A) + PASS (B) | 2 Dec | PR18 comments |
Also: Security audits of 23 Nov produced 1.5.1 (closed game stays closed), 1.5.2 (audit log keeps no personal details), 1.5.3 (no names before joining).

## 8. Owner rulings that apply
- 1 Dec: "Bingo - USA" (US English, US$ first, rupee last column); all games ONLY through the console.
- 2 Dec: "Free up to 10 people" only; no "Festive offer: 50% off" claim without a real price behind it (live banner must go or be priced); no 100,000 people; focus close group; name sister game "Corporate Housie (Tambola)" in bars.
- BOSS X1-X7: no we/our/us; auto-deleted not erased; invite allowed; US$ for US, never "Rs"; participants.
- Prices: three cups Small 2,872 / Medium 4,872 / Large 7,882 owner-ruled (23 Nov); live US$ list is the old 8-pack (US$34 to 421): needs owner's US$ approval.
- Payment only via Moneypenny Credits, payee IT Services by Rajat Agarwal via Razorpay; switch OFF until owner's yes. No agree boxes; gentle wording; fairness line with digitally signed. Retention v1.2.
- Bingo ships WITHOUT console role invitations (BOSS decision 2 Dec after four audit rounds).

## 9. Known faults and pending work
- G-1 HIGH: all six legal links dead-end (see 4). G-9: footer says 1.4.0, no /changes link, buttons 40 px, no reduced-motion block. Pending "B-F2": footer "Lucky Draw: ask for it" -> console demo=luckydraw (site-shell.gen.ts:12). US leftovers: console and AI helper show rupees and Diwali, brochure.pdf not rebuilt, /partner shows rupees only (rupee 4,999), times in IST, Rs 10,000 prize-tax sentence in the guide ("us sites india wording"), "You must check yours", "Players are 18 or older", llms.txt says CCPA (should say US privacy laws), "Festive offer" banner, join by "name" copy vs ID rule, 11 we/our hits, hidden games listed in bar/footer, fairness signature missing on home page text.
- Test gate: no CI; PAY_VIA_CONSOLE not set in code default (live file sets 0). Bridge faults inherited from the console copy: role-invite mail uncapped (moot, roles off), host e-mail rows not erased with game, one-game keys, etc.
- 10 stale open PRs (1.4.x test branches). Ids: pending G-1, G-4, G-9, B-F2, "bingo US follow-ups", "bingo test gate", "bingo legal links", "us sites india wording", "bingo and housie not in search", "bridge-level faults"; checklist-50 rows 7 (Bingo 1.8: legal links, footer version, 44px, reduced motion; In build B2), 9, 10, 11, 12.
- In flight: builder B2 (three game sites) building Bingo 1.8. Owner decisions waiting: US$ prices and Festive wording, whether Bingo legal moves to home or stays own pages, join method, grievance mailbox.
- Contradictions: version.json notes/CHANGELOG say 1.7.1 live; footer says 1.4.0; STATE-GAMES (read ~09:30 IST) says live 1.7.0 and lists the bar PR18 as pending; both are right at different times. Stale docs: docs/STATE.md still says version 1.5.4 "Nothing is deployed".

## 10. Where to find more
Repo: CHANGELOG.md, docs/KNOWLEDGE.md, docs/BINGO_GAME.md, docs/STATE.md (stale), docs/CONSOLE_PAY.md, docs/DEPLOYS.md, docs/BINGO_RELEASE_READINESS.md, docs/BINGO_FLAGS_AUDIT.md, docs/WORDING_SWEEP.md, docs/PARITY_MAP.md, docs/history/, version.json. ops-register: STATE-GAMES s5, COMPARE-GAMES fix list C, releases/audits/pending/checklist-50. marketing-ledger: boss/AUDIT-bingo-*, DEPLOY-bingo-1.6.0-2026-11-28.md, plans/VERSION-MAP.md. Memory: games-console-only-gate-2026-12-01, market-focus-per-product-2026-12-01, pricing-three-cups-2026-11-23, game-rules-owner-decisions-2026-10-31 (Bingo keeps ONE winner per prize line unless winnerCap), fairness-wording-all-products-2026-10-29.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; GATE 0; read NOW.md, this file, STATE-GAMES s5, COMPARE-GAMES fix list C.
2. Check builder B2's Bingo 1.8 PR (`gh pr list --repo FChecklist/corporate-bingo`) before starting; do not duplicate.
3. `curl https://bingo.corporatetambola.com/version.json`, `/api/status/health`, and open /terms (expect the dead-end if not yet fixed).
4. Fresh clone; read docs/KNOWLEDGE.md and CHANGELOG top; run tests ONE FILE AT A TIME (pages.test.ts alone).
5. Version bump in all five places, PR with "not verified" list, two independent audits, BOSS deploys with rollback id written first; do not enable console invitations or payment without the owner.

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Bingo: when its pay switch to the console is built, the same sentence and the console credit return apply (no Bingo-side credit).
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## 1.8.1 LIVE 5 Dec 2026
- Pages deployment 0347e587 (rollback 048de697 = 1.8.0 fde13e1). /version.json 1.8.1 d4b7c35 dirty false; health ok (free_only), mode LIVE.
- Completed / Please recheck marks (owner order 5 Dec). Audits A-C FAIL (3 fix rounds), D PASS (real-browser keystrokes) + E PASS. PR20 merged 8d4c97a.
- Open for 1.8.2: service worker cache cb-game-v33 not bumped (open consoles get old zc.js until a manual reload); 2 switch questions in step 2 never show Completed; ?flow=new date redraw (from 1.8.0).
- Console pack branch game-pack-question-marks (e53f51c) must be merged in the console before any vendor-pack run (sent to the console 0.4.7 builder).

## 1.8.2 LIVE 5 Dec 2026
- Pages deployment 23d2dda0-2495-41fd-9c99-7940b890f9a0 (rollback 0347e587 = 1.8.1 d4b7c35). Head 432facc, PR #21, 2x PASS bingo-182-A2/B.
- Live: /version.json 1.8.2 432facc dirty false; /api/payments/status viaConsole true; no checkout.razorpay.com; console link + Moneypenny 365-day credit sentence; zsw cb-game-v34; consent.js terms 2026-12-05.
- Note: /terms 301s to home.corporatetambola.com/terms by design, so the Bingo terms.html version line is only in the built file.

## 5 Dec 2026 (RECORDER): 1.8.3 BUILT, NOT LIVE
- Branch bingo-1.8.3, head 22634f5 (base 432facc). Terms page, autoupdate caches, CSP (checkout.razorpay.com removed), flag check, L6. Builder report audit-reports/2026-12-05/bingo-183-builder.md. PR pending (GitHub unreachable). Not audited, not deployed.
- 1.8.2 note: /terms redirects to home.corporatetambola.com/terms by design.

## 1.8.3 LIVE 5 Dec 2026
- Pages deployment b2fbd143-289e-4fa3-b498-9b53311851ba (rollback 23d2dda0-2495-41fd-9c99-7940b890f9a0 = 1.8.2 432facc). Head 268abde, PR #22, 2x PASS bingo-183-A/B2. Built on partner from a clean checkout (an earlier upload 5126a21f was dirty:true from bun.lock and was replaced at once).
- Live: /version.json 1.8.3 268abde dirty false; no razorpay in CSP on / and /pay.html; viaConsole true; POST /api/checkout 410; /pay.html 302 to console; consent 'Corporate Bingo Terms, Version 2026-12-05'; sw cb-game-v35; Moneypenny 365-day credit sentence; /zc 200; no console-domain fetch needing CSP. Screenshots evidence/2026-12-05/bingo-183-home.png, bingo-183-pay.png.
- For 1.8.4: L1 MANIFEST.json still says 1.8.2; L2 a bad flag value (e.g. 'closed') pauses the credit/ledger timers.

## 1.8.4 LIVE 6 Dec 2026
- Pages deployment 1ef0bca5 (rollback b2fbd143-289e-4fa3-b498-9b53311851ba = 1.8.3 268abde). Head 9d2d2414a21b (release/1.8.4, PR #23), 2x PASS bingo-184-A2/B2. Clean clone C:\ct\dep-bingo184, frozen lockfile, version.json dirty false.
- Live: /version.json 1.8.4 9d2d2414a21b dirty false; served pack/zc-flow.js identical to build, curLabel USD -> "US$", no "$ USD"; home 200; CSP no razorpay; viaConsole true; POST /api/checkout 410; /pay.html 302; /zc 200. Browser console CSP check not run (no browser used).

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Bingo 1.8.4. Deploy 1ef0bca5-6015-4de7-ab39-f06b912b7a94 created 2026-12-06 01:39:50 UTC = 07:09:50 IST (build 01:39:32Z); PR #23 merged to master 01:42:00Z (master head 438230c6c312). Rollback b2fbd143 = 1.8.3 (created 5 Dec 18:24:51Z = 23:54:51 IST).
- MISMATCH: live /version.json and version.json in the repo (9d2d241 and master) carry releasedAtIST 2026-12-06T20:00:00+05:30. The real deploy time is 07:09:50 IST, so that field is a placeholder that was 12 h 50 min in the future when the file went live. Not changed (would need a new audited release); proposal in version-reconcile.md.
- Bingo D1 corporate-bingo has only a generic kv table; no key matching version or release (read-only check, names and key patterns only).

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: Bingo 1.8.5, commit c110135e8993 (PR #24, merge eccaca2f), 7 Dec 2026. Deploy 71da1007-19e0-4c67-ac5b-55afd6bae724. ROLLBACK 1ef0bca5-6015-4de7-ab39-f06b912b7a94 (1.8.4). Live /version.json read 7 Dec 13:06 UTC: 1.8.5 c110135e8993 (MATCH), but releasedAtIST still the 2026-12-06T20:00:00+05:30 placeholder.
- Audits: A PASS + B PASS on c110135 (round 1 on cee1f95 passed; the retention-table CSS rule moved to site.css after the replica test, then re-audited). 1.8.4 (9d2d241): A2 PASS + B2 PASS (earlier B FAIL on 9c6206a: "$ USD" visible).
- 1.8.5 (UAT bug-fix): /fair CSP header; US$ in ai-link.ts; retention table fits 360 px (the working rule is in site.css; document.css is linked by no page); A1 country already INR (pinned by a test).
- Status words: Built YES, Audited YES, Live YES, Proven NO for money/claims on real phones (a 100-player fake-phone run passed 4 Dec; no real-phone pilot, G6).
- Open faults: CLAIM PAUSE IS NOT ON in Bingo: CLAIM_HOLD unset; big.js:24 and zc.js:1297 call ZG.resolveControl without the stored holds, so after one hold the big screen and organizer console would show other call times than the phones; needs a separate release (fix both readers, add a guard test like Housie's claim-hold-modes-1-17-3, then set CLAIM_HOLD="1") (owner decision c). Report holds every participant's name and mobile (report-layout.ts, encrypted, deleted within 24 h): owner to review against the "no personal data" promise (decision i). Winner override route POST /api/z/:id/override: host or master only, costs 4 spend units, needs no reason, does not notify players, writes an audit row (decision i). Release-time placeholder (G12 second half). Mail sender still hello@ (owner rule says emma@). partner.html payee wording (decision d). Repo test suite: 3 failures in the UAT run (brochure PDF source rule and others). Family invites: code says 4, doc says 1 to 10.

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: Bingo 1.8.5, commit c110135e8993, deploy 71da1007-19e0-4c67-ac5b-55afd6bae724, rollback 1ef0bca5-6015-4de7-ab39-f06b912b7a94 (1.8.4). Unchanged; drift check MATCH.
- Repo docs fixed by corporate-bingo PR #25 (docs only): CHANGELOG live-status lines for 1.8.5 and 1.8.4, docs/KNOWLEDGE.md live line. PR state: OPEN; the repo has no CI workflow, so it was not merged by the rule 'merge only if CI is green'.
- Findings (not changed, code side): live version.json releasedAtIST is still the 2026-12-06T20:00:00+05:30 placeholder (gate G12). On master, apps/edge/test/bingo-1-8-3.test.ts 'fix 7' still pins version 1.8.4 and apps/web/test/games-standard-1-8-0 G-9 (footer) fails: both red before this PR. releases.csv had no rows for 1.8.1 to 1.8.4 before; 1.8.4 backfilled this pass (1.8.1 to 1.8.3 still have none; version-history.csv has 1.8.2, 1.8.3). Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.
