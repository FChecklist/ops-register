# Housie / Tambola (housie.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

- 4 Dec 17:21 HOUSIE 250 RE-TEST RESULT (game Emggrz9, start 17:00 IST, owner waiver): PASS with findings. 250/250 fake players joined (laptop 1-100, partner 101-200, OnePlus 201-250), 0 join failures; all 90 numbers called; 14 winner rows over 13 prize lines (Full House 1st on ticket 1 shared by seats 12 and 137), game_record written. Phone requests 204,127, failed 9,222 (4.5%): mostly 503 busy on seats/claims (phones retried and finished), plus ~730 HTTP 500 on GET /cv - FINDING to investigate. FINDING 2: two-ticket Full House 2nd prize (0:full2:2) not awarded although all 90 numbers were called - check rule. Evidence: scratchpad h250/kit out-*.json; D1 winner/claim tables.

- 4 Dec 2026 OWNER CORRECTION: Housie was tested and passed many times (owner: at least 1,000 tests). Live D1 `corporate-tambola` held 2,875 game_record rows over 2,799 games (first about 1 Oct 2026; 8 finished games of 250+ seats; largest 1,000). Never call Housie's past test evidence weak; count in D1 first (`SELECT count(*) FROM game_record`). Also in corporate-tambola docs/KNOWLEDGE/04-RESULTS.md (90b927b).

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT s11-12, STATE-GAMES, COMPARE-GAMES, TAMBOLA-STANDARD, STATE-CLOUDFLARE), repo FChecklist/corporate-tambola (CHANGELOG.md, docs/KNOWLEDGE/*, docs/DEPLOYS.md, apps/edge/src/releases.json, package.json, pages/wrangler.toml, .github/workflows/tests.yml, git tags and log, gh PRs), memory notes. Live state NOT re-checked now; "live" = what ops-register recorded 2 Dec 2026. Words: Built / Audited / Live / Proven (nothing here is Proven).

## 1. Identity
- What it is: online Tambola (Housie) for company events. The organizer makes a game in the console, shares ONE game link, players join on their phones (up to 3 tickets each), numbers are called by the system or a Host, claims are checked, winners get results and a report. Aimed at companies in India (rupee prices; dollars stay because checkout bills foreign payers). Private from search engines by owner order (noindex, robots Disallow). Sister products: Bingo (USA), Lucky Draw.
- Who it is for: HR / admins / team leads of companies; players are employees, family, customers, vendors (close group, invite only).
- Address: https://housie.corporatetambola.com (also corporate-tambola.pages.dev). The old address tambola.corporatetambola.com does NOT exist in DNS (NXDOMAIN). Legal pages (terms, privacy, refund-policy, dpa, subprocessors, trust, legal-position) live here and are the "one common legal document" the other sites link to.
- Repo: FChecklist/corporate-tambola (GitHub says public; ops-register says "described private", owner decision on visibility open). Default branch `master`. Local clones: C:\ct\hsfix2 (= live commit e198c0d per COMPARE-GAMES), fresh full clone for this dossier C:\ct\docs1\corporate-tambola (master dc9d12e = 1.16.1), older C:\ct\tambola, tambola-wt5c etc. (stale).
- Cloudflare: Pages project `corporate-tambola` (production branch main; domains corporate-tambola.pages.dev, housie.corporatetambola.com). D1 database `corporate-tambola` (binding DB, id 4a6a1d3f-f1c7-44ac-b0ce-4cebd749a8de, not a secret) and central analytics D1 `site-analytics` (binding ANALYTICS, id 056cf051-6cf9-4e9e-b8f8-bc5fdfd3c817). Worker `corporate-tambola-cron` runs the scheduled tick. Smart Placement is on. D1 read token name `tambola-d1-read` (CLOUDFLARE_D1_TOKEN, expired about 2 Nov, regenerate if needed).
- Settings in pages/wrangler.toml (non-secret): DAILY_WRITE_BUDGET, JOIN_PER_IP_MINUTE/DAY, ONLY_12S "1", AI_LINK_MAIL_AT_SIGNUP "0", PAY_HOP_URL (https://itservices-rajat-agarwal.pages.dev/payframe/), CONSOLE_PUBKEYS (the console's PUBLIC key line), PAY_VIA_CONSOLE "0", COMPANY_JSON (hello@corporatetambola.com, [redacted phone]). Secret NAMES found in code (set as Pages secrets, values never in repo): RESEND_API_KEY, RESEND_WEBHOOK_SECRET, CF_EMAIL_TOKEN, CF_ACCOUNT_ID, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, RAZORPAY_INTERNATIONAL (flag), GOOGLE_CLIENT_ID, OWNER_EMAIL, OWNER_NOTIFY_EMAIL, OWNER_DESK, OWNER_STATS_KEY, ANALYTICS_KEY, MAIL_FROM. Full list: config/SECRETS_NAMES.md in the repo (UNCHECKED here).
- Owner-facing name: ruling 2 Dec is "Corporate Housie (Tambola)" (BOSS X5). Live still says "Corporate Tambola" in titles, capabilities gameName and legal text (fault G-2).

## 2. Now
| Item | Value |
|---|---|
| Live version | 1.16.1 (VERSIONS.csv, NOW.md 2 Dec). Live /version.json was read as 1.16.0 at ~04:00 UTC (STATE-GAMES), then the bar release 1.16.1 was deployed later the same day |
| Released | 2 Dec 2026 (1.16.0 at 03:11 IST; 1.16.1 later; stamp "time set at deploy") |
| Git commit | 1.16.1: merge dc9d12e of PR48 on master (head 5617f4d); 1.16.0: e198c0d (PR47) |
| Live deploy id | e0f0713b (1.16.1); previous f6211af7 (1.16.0) |
| Rollback id | f6211af7 for 1.16.1; e871ec9d-7bb5-4a19-8530-a07c21c64896 for 1.16.0 |
| Branch that deploys | `master`, deployed by hand with wrangler; Pages production branch label `main` |
| Switches | PAY_VIA_CONSOLE "0" = payment through the console OFF (free path only; health shows `pay_via_console:false, free_only:true, ready:false`). CONSOLE_PUBKEYS set (`console_keys:true`). RAZORPAY_INTERNATIONAL flag (server side, state unchecked). Own checkout code and /pay page still exist in the site (to be removed after the console payment screen exists). Never set DEMO_GAME. ONLY_12S=1 (new games one speed, 12 s). |
| Honest state | Built + Audited (two PASS each) + Live; not Proven (no real 3-ticket game on phones, no signed-in console walk). |

## 3. Version history
Source: apps/edge/src/releases.json (67 entries, the site's own /changes data; the repo has no /changes page, it 404s), CHANGELOG.md (only 1.9.1 and newer), git tags, releases.csv. The CHANGELOG has NO entries for 1.0.0 to 1.9.0 and 1.8.1/1.8.4 (1.8.4 was folded into 1.8.5 as a release candidate; 1.8.1 has no entry anywhere I found). Deploy ids only exist from 1.9.1 onward (docs/DEPLOYS.md holds an Oct list by commit, not by version). "Why" is in the CHANGELOG entry for versions 1.9.1+, in releases.json titles for older ones; owner-order wording is given where known.

| Version | Date | What changed | Commit / PR | Deploy id (rollback) |
|---|---|---|---|---|
| 1.17.0 | 2026-12-03 | Corporate Games standard wording, Devanagari 139 mark, New Delhi terms seat, price table unchanged with cups 100/250/500 + See all sizes, sizes to 10,000, zone labels with UTC offsets (4 fix rounds, final 2x AUDIT PASS) | PR49 626dc61, merge 67dd26c | b3240a0f (rollback e0f0713b) |
| 1.16.1 | 2026-12-02 | The games strip at the top of every page now takes Bingo and Lucky Draw through the console | PR48 merge dc9d12e (head 5617f4d) | e0f0713b (rb f6211af7) |
| 1.16.0 | 2026-12-02 | Housie can be used through the console: sign in at the console, start a game or a free try, and Housie opens its own screens. Payment is not changed | PR47 merge e198c0d | f6211af7 (rb e871ec9d) |
| 1.15.0 | 2026-12-01 | Housie for companies in India: the home page, pricing page and llms.txt say so; a saved 3-ticket game is never reset to 1 by a late page; the AI guided setup offers 1, 2 | PR46 merge 75eaa24 | e871ec9d (rb 92095ddd) |
| 1.14.0 | 2026-12-01 | New option: give each guest 3 tickets; games with 1 or 2 tickets are exactly as before | PR45 merge 08d8296 (head e506a75) | 92095ddd (rb 8f62d6e7) |
| 1.13.0 | 2026-11-28 | New option: give your guests more time to press Claim (1 to 10 numbers); the default is unchanged | PR44 merge a18204fc1609 (head ac8f624) | 8f62d6e7-9f8b-4ac1-a2a8-010e1475f0e4 (rb 8e618b39) |
| 1.12.0 | 2026-11-27 | Payments for a game are made in the console only; this game no longer takes payment itself when the switch is on | PR43 commit fc9d65c0bd8c (head 69050c9) | 8e618b39 (rb 8c70bf72) |
| 1.11.2 | 2026-11-21 | Mail caps now hold for the whole site and for each address, not only per game; the Help Desk limit can no longer be dodged with a changed spelling of an address; the answ | PR38 branch |  |
| 1.11.1 | 2026-11-21 | Player data-request mail and Help Desk invitation mail now have caps; the mail notes no longer say 'monthly' when it may have been the daily limit; the release notes tell | PR38 head 0b2155e line |  |
| 1.11.0 | 2026-11-21 | Invoice mail is kept apart from bulk mail and warns before the month runs out; a Host can no longer pick the number; ten 250-player games pass | PR36 head 38521ef; commit 8a4a0bed | 1366bf89 (rb edd21023) |
| 1.10.2 | 2026-11-21 | Prize names, the finale scratch card, and the AI pay link | PR36 base; stacked PR22/23/25 | edd21023 |
| 1.10.1 | 2026-11-21 | Pasting a list of IDs now works, however long the list | PR26 head 4a18c29 |  |
| 1.10.0 | 2026-11-21 | Invite people with just an ID | PR26 line |  |
| 1.9.2 | 2026-11-20 | Invoice and payment e-mails no longer depend on one mail service | branch boss/mail-fallback-cloudflare-1.9.2 |  |
| 1.9.1 | 2026-11-20 | Payment and invoice e-mails are tried again within minutes | branch boss/rca-no-invoice-mail-2026-11-20 | 8706cf94-f0ab-4e90-9784-fa06da7e24c4 |
| 1.9.0 | 2026-10-31 | Prizes for your team in the new organizer screens | tag frozen-1.9.0 646010d |  |
| 1.8.5 | 2026-10-30 | One plain form for employee IDs and Email IDs, and the 1.8.4 screens | commit not recorded |  |
| 1.8.3 | 2026-10-30 | Optional email ID for open games | tag tambola-v1.8.3 751df6c |  |
| 1.8.2 | 2026-10-30 | The new organizer screens open first | tag tambola-v1.8.2 a2f4b99 |  |
| 1.8.0 | 2026-10-30 | Family Passes, waiting limits and the player screens that go with them | tag tambola-v1.8.0 c28b42c |  |
| 1.7.1 | 2026-10-30 | The player screens in two looks | tag tambola-v1.7.1 8eddbde |  |
| 1.7.0 | 2026-10-30 | One clean top menu, the new logo and fixes from user feedback | tag tambola-v1.7.0 e3c2365 |  |
| 1.6.7 | 2026-10-29 | Game names, plain wording | commit not recorded |  |
| 1.6.6 | 2026-10-29 | A fresher, friendlier front page | commit not recorded |  |
| 1.6.5 | 2026-10-28 | Front page headline in plain English | commit not recorded |  |
| 1.6.4 | 2026-10-28 | The game has its own address: housie.corporatetambola.com | commit not recorded |  |
| 1.6.3 | 2026-10-28 | Rehearsal guests, listening count, our logo in the PDF, shorter claims | commit not recorded |  |
| 1.6.2 | 2026-10-28 | Language dropdown (English for now) | commit not recorded |  |
| 1.6.1 | 2026-10-28 | Branded reports and e-mails | commit not recorded |  |
| 1.6.0 | 2026-10-28 | Three free rehearsals for every paid game | commit not recorded |  |
| 1.5.2 | 2026-10-28 | Phones ask in turns, so a very big game stays smooth | commit not recorded |  |
| 1.5.1 | 2026-10-28 | A crowd joining at once is cheaper for the database | commit not recorded |  |
| 1.5.0 | 2026-10-28 | Claim buttons, claim timer, fast claim notice | commit not recorded |  |
| 1.4.4 | 2026-10-27 | Manual play has no fixed gap | commit not recorded |  |
| 1.4.3 | 2026-10-27 | One plain story for everybody | commit not recorded |  |
| 1.4.2 | 2026-10-27 | Press Start at any size | commit not recorded |  |
| 1.4.1 | 2026-10-27 | Game-day clarity | commit not recorded |  |
| 1.4.0 | 2026-10-27 | Four game modes | commit not recorded |  |
| 1.3.8 | 2026-10-27 | The owner can make one game free | commit not recorded |  |
| 1.3.7 | 2026-10-27 | A free pack is used when you press Publish again | commit not recorded |  |
| 1.3.6 | 2026-10-27 | One-time Rs 0 prospect links made from the owner console | commit not recorded |  |
| 1.3.5 | 2026-10-27 | A demo link now works when you are taken straight back into your game | commit not recorded |  |
| 1.3.4 | 2026-10-27 | A private numbers call for the owner console | commit not recorded |  |
| 1.3.3 | 2026-10-27 | A join that gets no answer is asked again by itself | commit not recorded |  |
| 1.3.2 | 2026-10-27 | A Host's AI work link and an unaccepted Co-host can do less | commit not recorded |  |
| 1.3.1 | 2026-10-27 | Unknown country codes are refused with a plain sentence | cf3ca7b |  |
| 1.3.0 | 2026-10-27 | Simpler organizer console, the organizer has the final say on prizes, and safety fixes | 4b8dcae |  |
| 1.2.1 | 2026-10-27 | Join and organizer fixes found by the 10,000-case scenario tests | commit not recorded |  |
| 1.2.0 | 2026-10-26 | Idiot-proof console and players, beacon relay, demo link hold | 274bde8 |  |
| 1.1.8 | 2026-10-26 | Demo pass links | fdf52e7 |  |
| 1.1.7 | 2026-10-26 | Console: busy Save, waiting list, no links on drafts | 4b428b1 |  |
| 1.1.6 | 2026-10-26 | Logo upload hotfix, delete a draft | e08999d |  |
| 1.1.5 | 2026-10-26 | Step 4 never blocks a person | 7cc2d6b |  |
| 1.1.4 | 2026-10-26 | Sign-in tries, big-game claims, waiting-room words | 01cd6bb |  |
| 1.1.3 | 2026-10-26 | Review fixes: Host AI key, cash edit, people list | 82eb8db |  |
| 1.1.2 | 2026-10-26 | Employees-only and ID check kept on re-save | bbe26fa |  |
| 1.1.1 | 2026-10-26 | Second browser and kept typing | 1355d64 |  |
| 1.1.0 | 2026-10-26 | Game day line, owner-only version history | 523c4a2 |  |
| 1.0.0 | 2026-10-26 | First market-ready release | 578ee31 |  |
| 0.9.0 | 2026-10-26 | Manual games in every browser | d4779f4 |  |
| 0.8.0 | 2026-10-25 | Six-sigma test programme fixes | 5175c17 |  |
| 0.7.0 | 2026-10-23 | Verify and employee-ID release | c55fff3 |  |
| 0.6.0 | 2026-10-21 | Guided errors | acfdb13 |  |
| 0.5.0 | 2026-10-10 | Payment testing and Corporate Games bar | be44903 |  |
| 0.4.0 | 2026-10-08 | Simpler step 2 and people lists | f3505d3 |  |
| 0.3.0 | 2026-10-06 | Data deletion and brand moments | 9a37f0c |  |
| 0.2.0 | 2026-10-05 | AI work link and privacy links | 4eae648 |  |
| 0.1.0 | 2026-10-01 | First build | 7b5af22 |  |
Notes on the history: 1.16.0 and 1.16.1 are on master; releases.json shows "this release" as commit for the newest entries. Tags in the repo: tambola-v1.7.0, v1.7.1, v1.8.0, v1.8.2, v1.8.3 (30 Oct), frozen-1.9.0 (31 Oct; the copy-by-source of the game engine used to start the sister games), tambola-cache/private/no-erase-2026-10/11-01, tambola-double-pay-2026-11-01. A V2 branch (`tambola-v2`, 12 features asked 13 Nov: language per person, receipts, certificates, data export, game-scoped keys, host key without personal data, support ticket, claim review, host step-down) is documented in docs/KNOWLEDGE/01-06 and was built "from live c6897f2, nothing deployed"; whether its code is in master is UNCONFIRMED (the 1.10-1.12 notes mention V2 files and migration 0032 as applied).
Missing: 1.8.1 and 1.8.4 (no entry); earlier deploy ids for 0.x-1.9.0; reasons ("why") for 0.x-1.8.x beyond the title.

## 4. How it works
- Public pages (apps/web/public, 44 html files): index (/), pricing, about, contact, partner, partner-terms, organizer-guide, brochure (+ /brochure.pdf, /organizer-manual.pdf), terms, privacy, refund-policy, dpa, subprocessors, legal, legal-position, trust, fair, demo, ai-prompt, ai-link, helpdesk*, verify, signin, offline, 404. Game screens: z.html (player), zc.html (organizer setup, 6 steps), console.html, big.html, board.html, screen.html, play.html, gamelog, report.html, pay.html, paylink.html, paytest.html, confirm.html, preview.html, owner-versions.html, owner-visits.html. JS: z.js (player join), zc.js and pack/zc-flow.js (organizer steps), keep.js (storage), consent.js (the one-line terms notice), common.js (loads Razorpay checkout), signin.js (console hand-off), gamesbar.js (games strip; was the old 1.5 KB bar until 1.16.1), lang/ui.js, lang/hi.js. /sitemap.xml is 404 on purpose (private site); /changes and /guide are 404; menu uses /organizer-guide.
- Server (apps/edge, Cloudflare Pages Functions + D1): worker.ts router; lifecycle, people/invites (empid.ts one ID rule), pay.ts (Razorpay, invoices, mail, outbox retry), console-adapter.ts + console-origin.ts (the console bridge, free path), v2-* files (keys, host, claims, receipts, certs, export), admin.ts (health), analytics-core.ts. Engine in packages/beacon (config, game, ticket, unique-ticket, claim; numbers come from a public randomness beacon, "digitally signed", so no one knows the next number). apps/cron holds the scheduled worker. 35 D1 migration files in apps/edge/migrations (latest 0034_game_role.sql; 0033 mail lanes; 0032 V2).
- Flow: organizer signs in at the CONSOLE (e-mail + 6-digit code) -> hand-off to Housie (`/api/console/session`, `/api/console/handoff`, signin.js) -> organizer setup in zc.html (people/ID list, prizes planner with Auto/Manual, tickets 1-3, claim window 1-10, mode, schedule) -> publish (free try up to 10 people = `config.demo`; bigger sizes need payment, closed) -> one game link -> players join by ID (listed ID in; unlisted ID asks the organizer, family invites default 4) -> numbers called every 12 s (auto) or by a Host -> claims -> winners and prize sheet -> report/certificates -> participant data auto-deleted within 24 h (winners 365 d).
- Roles: Organizer (key ctk_ / console c:person), Host (cth_), Co-host (ctc_), AI work link (cta_), game-scoped key (ctg_), Help Desk (publish-only), player. Console role keys r:...
- Data stored (D1): games, people/waiting list, tickets, claims, winners, orders/invoices/outbox, mail_event (3 days), v2 tables, console_paid; participants cleared about 20 h after the game.
- Integrations: console (sign-in, hand-off, payable/paid routes, flag off), Moneypenny (NOT wired: pays through console only, off), IT Services + Razorpay (own legacy checkout still in code; payee text "IT Services by Rajat Agarwal"), Resend + Cloudflare Email fallback (1.9.2) for mail, Cloudflare D1, drand-style public beacon, Google sign-in (legacy). Moneypenny Chat: none. API Hub: Tambola manifest exists (status Testing).

## 5. How to build, test, deploy, roll back
- Clone: `gh repo clone FChecklist/corporate-tambola` (about 20 MB, 823 commits). Short path. One heavy command at a time (RAM ~1 GB).
- Install: `bun install --frozen-lockfile` (bun 1.3.14 in CI).
- Test: CI "tests.yml" runs typecheck (production-code type errors must be 0; test/tools debt tolerated) and an "each-file" job: every `*.test.ts` run as its OWN process (because mock.module leaks across files). Locally: run files one at a time (`bun test <file>`), not a bare `bun test packages apps tools/control-worker`.
- Build for deploy: `bun run pages:build` (= `bun run pages/build.mjs`, builds pages/public and writes /version.json with commit, dirty, builtAt).
- Deploy (BOSS only, Gate D; two independent AUDIT: PASS on the exact head first): from a CLEAN detached worktree at the audited commit: `bun install`, `bun run pages/build.mjs`, then from `pages/`: `npx wrangler@3 pages deploy public --project-name corporate-tambola --branch main --commit-dirty=true` (same as `bun run pages:deploy`; `bunx wrangler@3` fails with MODULE_NOT_FOUND on this laptop, `npx` works; recipe from marketing-ledger boss/DEPLOY-housie-1.13.0-2026-11-28.md). The Pages deploy includes the Functions (the edge), no separate Worker deploy. D1 migrations (numbered files) must be applied BEFORE code that reads them: `cd pages; bun x wrangler@3 d1 execute corporate-tambola --remote --file ../apps/edge/migrations/<file>.sql`, after a D1 backup/export. Cloudflare credentials = user environment variables CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID (never print).
- Read the live deployment id from Cloudflare (`node tools/list-deploys.mjs`) BEFORE deploying and write it down (rollback id). After: `curl https://housie.corporatetambola.com/version.json` shows the new version/commit; `/api/status/health` ok with `free_only:true`; `/api/console/capabilities` ok with `origin` = the address.
- Roll back: Cloudflare dashboard, Pages, corporate-tambola, the recorded id, "Rollback to this deployment". For a console-path rollback: remove CONSOLE_PUBKEYS and PAY_VIA_CONSOLE and deploy again (console routes answer 404 again). V2 rollback (old): deploy/ROLLBACK_V2.sql then Pages rollback then the SQL again.
- Gotchas: (1) the repo has pack/zc-flow.js vendored from the console: an edit here (3 tickets, e506a75) must be copied into corporate-console or the next vendor run undoes it; (2) the version shown in the footer is built from releases.json (first entry): add the new entry first, and every release test pins "expects X.Y.Z" (release-1-11-2.test.ts etc.); (3) keep 'PUBLIC_ORIGIN' unset or exactly the live address; (4) Windows: short paths, `npx` not `bunx`; (5) a test pins the exact games-bar links (origin.test.ts) and the storage registry (storage-registry.json) lists every key; (6) owner-test-free test fails after 1 Dec because the test account end date passed (red on master too).

## 6. Tests
- Counts at last runs (releases.csv / CHANGELOG): 1.12.0 each-file 4463 pass, 3 fail in round 4 then each-file PASS in round 5; 1.14.0 "4517 pass, 5 fail that also fail on base or pass alone"; 1.15.0 "24 files 199 pass 1 fail" (expired test-account date; CI 4537 pass / 1 fail); 1.16.0 CI only owner-test-free red as on master; 1.16.1 "8 test files 54 pass 0 fail; plant check fails on a broken link". New tests: console-audit-fixes.test.ts (8), console-free-path.test.ts (5).
- Known pre-existing failures: owner-test-free.test.ts (test-account end date passed 1 Dec; fails on master), modes-pages.test.ts (.zc-rdesc count 6 vs 10; fixed in ce3bd4f per git log), type error apps/edge/src/report-layout.ts line 104 (claimWindow missing; fixed in ce3bd4f). CI was red on master before PR45 (pending 1 Dec). Mutation checks ("break it on purpose, test must go red") were done per release.

## 7. Audit history
| PR / release | Head | Verdict | Date | Where |
|---|---|---|---|---|
| PR43 (1.12.0, pay via console) | 10c4aed r1, c3cb67f r2, 9a13ae1 r3, 245337d r4, 69050c9 r5 | FAIL, FAIL, FAIL, FAIL, PASS | 27 Nov | marketing-ledger boss/AUDIT-tambola-43-*.md (round5 PASS) |
| PR44 (1.13.0) | ac8f624 | PASS | 28 Nov | boss/AUDIT-housie-pr44-2026-11-28.md |
| PR45 (1.14.0, 3 tickets) | 5a01f31 | FAIL | 1 Dec | boss/AUDIT-corporate-tambola-pr45-2026-12-01.md |
| PR45 | e506a751c7de00666a89200e1ef12072fb8b241b | PASS | 1 Dec | same file |
| PR46 (1.15.0, India) | 75eaa24 line | PASS and second PASS after deploy | 1 Dec | PR46 comments |
| PR47 (1.16.0, console) | head e198c0d (earlier heads failed both audits) | PASS + PASS | 2 Dec | PR47 comments |
| PR48 (1.16.1, bar) | 5617f4d | PASS (audit A) + PASS (audit B) | 2 Dec | PR48 comments |
Earlier: V2 had nine audit rounds (docs/AUDIT-V2-ROUND-1..9.md); 1.11.0-1.11.2 each had two audits (1.11.1 head 0b2155e failed both; 1.11.2 was the answer). 1.9.x/1.10.x PRs #22-#26 each "two audit PASS" per CHANGELOG.

## 8. Owner rulings that apply
- 1 Dec: maximum 3 tickets per player; audit and deploy the built 3-ticket version; never a strip of 6 or more (memory housie-max-two-tickets-2026-12-01; earlier "2 tickets" and "H-tickets cancelled" rows were corrected the same day).
- 1 Dec: Housie is for India (rupee prices; Bingo is for the USA). 1-2 Dec: all games ONLY through the console (no own sign-in/checkout of its own).
- 2 Dec: "Free up to 10 people" only (no "up to 20", "Try it first", "Rs 0"); name "Corporate Housie (Tambola)"; no "100,000 people"; focus close group, invite only, corporate teams, employees, family, customers, vendors; simple global English.
- BOSS X1-X7: no we/our/us (three approved sentences excepted), "auto-deleted" not "erased", rupee sign not "Rs", participants.
- Prices: three cups Small 2,872 / Medium 4,872 / Large 7,882; live still shows the old 8-pack list (Rs 2,399 ... 29,499; US$34 ... 421); PR39 carries a third set 2,999/4,999/7,499. No money-back; stays with the game as credit 365 days.
- Retention v1.2 (23 Nov): participants 24 h, winners and who-played chain 365 d, invoices as law, report hold at most 96 h. K4 (14 Nov): winner name/mobile/e-mail kept 365 days.
- No agree boxes (23 Nov), gentle wording; fairness line with "digitally signed"; payment only via Moneypenny Credits, payee IT Services by Rajat Agarwal, via Razorpay; switch OFF until owner's yes; Cloudflare only.
- Game rules owner decisions 31 Oct (timing shape ~10 min for party games) apply to the sister games, not Tambola's own timing.

## 9. Known faults and pending work
- STATE-GAMES F1-F14 relevant: F2 old price list; F4 old bar fixed by 1.16.1 but the chooser still lists Tic Tac Toe, Snakes and Ladders, Luck by Chance; F6 payment not open (console payment screen P7 not built); F8 bridge items (role-invite mail uncapped, null createdBy fallback c:org, payable/paid not flag-gated, ended-game hand-off); F9; F12 small items; F13 tambola.* NXDOMAIN; F14 12 stale open PRs (Housie #28 docs, #39 prices, #40 "1.13.0 notify-me" collide with live numbers).
- Wording faults (COMPARE-GAMES B1-B16): name; "Free demo game" buttons go to /zc?demo=1 not console; "Rs 0" line in pricing.html:51; 100,000 sentence in terms; we/our (46); "engagement" (15); mobile-number join copy vs ID rule; "annual day/Diwali"; consent.js DOC points to home /terms (404) -> must be housie /terms; "Tick the boxes" help line in z.js:220/zc.js; 89 first-person strings in zc.js (my/I); btn min-height 40 px (needs 44); no prefers-reduced-motion block; footer version line with no /changes link (and no /changes page); "You must check yours", "Players are 18 or older"; remove own Razorpay checkout and own sign-in after P7.
- Owner questions (pending "housie owner questions"): (1) a game of 10 or fewer not marked free shows free in console but is held until paid; (2) free try labelled DEMO GAME, 3 a day, smallest size 100; (3) expired free-test-account end date keeps CI red.
- Console limits: Pause/Resume and "from an earlier number" routes answer 404 (console shows the buttons); console routes skip the audit log; results key can read report link and participant list; console invitees not in Housie "Your team" list; "Pay now" opens a new tab without the console key.
- Edge cases (1.14/1.15): ticket lock join race; unreadable ticket count + Prizes save overwrites saved prizes with 1-ticket list; older games' count reads can drop to 1 ticket; AI guided create (ai-go.ts) offered only 1 or 2 in 1.14.0 (fixed in 1.15.0); KNOWLEDGE-MAP names a field `ticketsKnown` not in code; AI manual brand text.
- Ids: pending G-2, G-3, G-4, G-8, G-9, "console shared pack", "housie 1.15.0 ticket edge cases", "housie small items", "housie console limits", "housie owner questions", "corporate-tambola CI", "P6 follow-up", B-F2; checklist-50 rows 6 (Housie 1.17: name, free wording, we/us, engagement, Rs; In build B2), 9, 10, 11, 12, 13. Housie page loads gamesbar.js with no ?v (4 h cache): add in next release.
- In flight: builder B2 (three game sites) building Housie 1.17. Owner decisions waiting: price list (G3), 3 housie questions, join method (mobile vs ID), grievance mailbox, repo visibility.
- Contradiction: Housie CHANGELOG 1.16.0 still says "needs audit before deploy" (it is live); NOW.md/STATE-GAMES say 1.16.0 live while VERSIONS.csv says 1.16.1: 1.16.1 was deployed later (releases.csv deploy e0f0713b).

## 10. Where to find more
Repo: CHANGELOG.md, docs/KNOWLEDGE/ (README index; 01-08 V2 knowledge, 09-16 per release notes), docs/DEPLOYS.md, docs/RETENTION.md, docs/CONSOLE_VOICE.md, docs/TEST_HANDOFF.md, docs/ROLES_AND_CONSOLE_SPEC*.md, docs/GO_LIVE_CHECKLIST.md, config/SECRETS_NAMES.md, apps/edge/src/releases.json. ops-register: STATE-GAMES section 4, COMPARE-GAMES fix list B, TAMBOLA-STANDARD, releases.csv, audits.csv, pending.csv. marketing-ledger: boss/AUDIT-tambola-*, AUDIT-housie-*, DEPLOY-housie-1.13.0-2026-11-28.md, plans/games-gap/CHANGE-DOCUMENT.md, plans/PRICING-THREE-CUPS-2026-11-23.md, plans/VERSION-MAP.md. Memory: housie-max-two-tickets-2026-12-01, games-console-only-gate-2026-12-01, corporate-tambola-state-2026-10-01, tambola-razorpay-live-state-2026-10-12, tambola-boss-state-2026-10-27, tambola-99-99-programme-2026-11-13, housie-public-product-2026-11-24 (SHELVED), game-completion-sequence-2026-11-20, pricing-three-cups-2026-11-23.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; GATE 0; read NOW.md, this file, STATE-GAMES section 4, COMPARE-GAMES fix list B.
2. Check builder B2's Housie 1.17 PR (`gh pr list --repo FChecklist/corporate-tambola`) and pending.csv before starting anything; do not duplicate.
3. `curl https://housie.corporatetambola.com/version.json` and `/api/status/health`; confirm version and `free_only:true`.
4. Fresh clone, branch off master, read docs/KNOWLEDGE/README.md and the CHANGELOG top; add the new releases.json entry first; run tests one file at a time.
5. Version bump (package.json, releases.json, CHANGELOG, docs/KNOWLEDGE/NN-RELEASE-x.md, release tests), PR with "not verified" list, two independent audits, BOSS deploys with rollback id written first; never touch PAY_VIA_CONSOLE or prices without the owner's yes.

## Update 5 Dec 2026: 1.17.3 claim pause LIVE
- Version 1.17.3, commit 3a9d3d0 (PR50 merge e34503f). Claim pause on (CLAIM_HOLD=1); every screen follows the holds.
- Audits: OnePlus chold-A PASS, chold-B PASS on 3a9d3d0 (copies in audit-reports/2026-12-05/).
- Deploy: Pages a672773b, rollback 7caefbb5 (1.17.2). Live /version.json says 1.17.3.
- Live tests (kit2, 10 players, 3 false claimers): G1 auto/auto PASS (E6hf4cm); G4 manual start/auto calls PASS (E6hf4cm-MTTK); G3 manual start/host calls running (Ezc5re4).
- Findings: F10 publish box says "starts on time by itself" for a manual-start game; F11 copied game code has old code + suffix and old screen redraws; F12 "Payment pending" flashes after publishing a free game; F13 host-call "Next number" sticks on "On its way..." until reload.

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Housie 1.17.4: with PAY_VIA_CONSOLE=1 Housie keeps no credit of its own; refund help/About/cancel texts use the owner sentence.
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## Update 5 Dec 2026: 1.17.4 LIVE (PAY_VIA_CONSOLE=1)
- Version 1.17.4, commit f90f104c2b93367d5e1cb092e4f4a46b26550e8c (branch housie-1.17.4-occasions, audited head; PR not merged by the deploy agent).
- What: online occasions (nothing picked by default), Completed / Please recheck mark beside every organizer question, payment through the console (PAY_VIA_CONSOLE = "1" in pages/wrangler.toml), a cancelled console-paid game can never be moved back (E1), refund sentence "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."
- Audits: housie-1174-H PASS, housie-1174-I PASS (BOSS addendum) on f90f104.
- Deploy: from partner C:\work\g3\dep-h1174 (bun run pages/build.mjs, wrangler@3 pages deploy public --branch main). Pages 5f3f53ea-48df-4967-80fa-e63980721977; rollback a672773b-49c4-4a5b-ac98-c7f46d898a95 (1.17.3). No D1 migration (apps/edge/migrations unchanged since 1.17.3); no edge Worker deploy.
- Live checks: /version.json 1.17.4 f90f104c2b93 dirty false; / 200; /zc 200; /api/payments/status viaConsole true, consoleOrigin https://console.corporatetambola.com, siteMode LIVE; refund sentence present in /zc.js and /pack/zc-flow.js.

## Update 5 Dec 2026: 1.17.5 LIVE (console-only payment)
- Version 1.17.5, commit 87ab860d24648f5264c80dc7aff1b2a1c9e354f3 (branch housie-1.17.5-console-only, PR #52, audited head; PR not merged by the deploy agent).
- What: every own checkout/order path closed with PAY_VIA_CONSOLE = "1"; Housie pages load no Razorpay script; Pay button goes to the console.
- Audits: housie-1175-A PASS, housie-1175-B PASS (BOSS addendum) on 87ab860.
- Deploy: partner C:\work\g3\dep-h1175 (bun run pages/build.mjs, wrangler@3 pages deploy public --branch main). Pages 9af0708f-e6d3-4c0e-9133-73cdef6d8e5c; rollback 5f3f53ea-48df-4967-80fa-e63980721977 (1.17.4 f90f104). First deploy try failed (partner proxy tunnel down, nothing deployed); tunnel restarted, second try OK.
- Live checks: /version.json 1.17.5 87ab860d2464 dirty false; / 200; /zc 200; #payBtn -> https://console.corporatetambola.com/?from=housie...; 0 checkout.razorpay.com on /; /api/payments/status viaConsole true, siteMode LIVE.
- Carried to 1.17.6: Lows H175-L1, H175-L2; audit A L1 (route block only when PAY_VIA_CONSOLE is exactly "1").

## 5 Dec 2026 (RECORDER): 1.17.6 BUILT, NOT LIVE
- Branch housie-1.17.6-lows, head 3277527 (on live 1.17.5 87ab860). Lows H175-L1 CSP (razorpay hosts removed), H175-L2 trust wording, flag check only on exactly "1". Builder report audit-reports/2026-12-05/housie-1176-builder.md. GitHub was unreachable; PR pending. Not audited, not deployed.

## Update 5 Dec 2026: 1.17.6 LIVE (audit Lows)
- Version 1.17.6, commit 327752702f871e73d5fee46e18b3688f8dc1c28f (PR #54). Audits housie-1176-A PASS, housie-1176-B PASS on this head.
- Deploy: laptop clean worktree C:\ct\dep-housie1176 (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --branch main). Pages b5907db6-bebe-4728-bb43-0159b9725128; rollback 9af0708f-e6d3-4c0e-9133-73cdef6d8e5c (1.17.5 87ab860).
- PAY_VIA_CONSOLE present on production (name checked); no env, price or seller change.
- Live checks: /version.json 1.17.6 327752702f87 dirty false; CSP on / and /pay has no razorpay; frame-src itservices-rajat-agarwal.pages.dev kept; /trust shows the console wording; /api/payments/status viaConsole true; POST /api/checkout and /api/payments/verify 410; #payBtn -> console.corporatetambola.com; credit (refund) sentence on / and /terms; /zc 200; /pay loads, no CSP violation for console/IT Services domains.
- Pre-existing (also on 1.17.5 9af0708f): one inline footer script on /pay blocked by script-src (no 'unsafe-inline'); not a regression.
- Phone screenshots evidence/2026-12-05/housie-1176-home.png, -pay.png (phone had no internet at capture; pay shot shows Loading).
- Carried to 1.17.7: Low A1176-L1 (some places still need exactly "1"; a mistyped flag blocks payment).

## 6 Dec (DEPLOYER) - Housie 1.17.7 LIVE
- Version 1.17.7, commit 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b (PR #55). Audits housie-1177-A2 PASS, housie-1177-B2 PASS by BOSS addendum, on this head.
- Deploy: laptop clean clone C:\ct\dep-housie1177 at exact head (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-tambola --branch main). Pages 861dda52-1e40-43e9-a762-cd9a7f187233; rollback b5907db6-bebe-4728-bb43-0159b9725128 (1.17.6 3277527). Pages only, no D1 migration, no env change.
- Live checks: /version.json 1.17.7 1eee13f01716 dirty false. From an India IP (cdn-cgi/trace loc=IN) /pay and /pricing carry meta tb-cur INR; a client CF-IPCountry: US header is overwritten by Cloudflare (still INR), so the US$ default by IP was not proven live (unit tests only). /pricing US$ column = TB.PACKS (34, 51, 67, 84, 101, 169, 253, 421), "US$" label, no "USD" text, GST line says no GST is added. pay.js #payBtn -> console.corporatetambola.com/?currency=<chosen>. POST /api/checkout and /api/payments/verify 410. CSP on /, /pay, /pricing has no razorpay; /pay and /pricing script-src carries a per-request nonce, served private no-store, and the inline script carries the matching nonce. No Cloudflare challenge script was injected at check time, so the nonce copy onto it was not observed. Credit sentence (365 days) on /terms. Browser console CSP check not run (no browser used).

- PR #55 merged into master (merge commit, same method as PR #54).

## 6 Dec (DEPLOYER) - Housie 1.17.8 LIVE
- Version 1.17.8, commit 69b5a29897d35f6fd2568e0ffba086c8c123b5e8 (PR #56). Audits housie-1178-A PASS, housie-1178-B PASS, on this head.
- Deploy: clean clone C:\ct\dep-housie1178, same method as 1.17.7 (Pages incl. Functions bundle with edge worker). Pages 9fdfcbda-5fcb-47a7-8c0c-e254439b759c; rollback 861dda52-1e40-43e9-a762-cd9a7f187233 (1.17.7). No D1 migration, no env change.
- Live checks: version.json 1.17.8 69b5a29897d3 dirty false; home 200; unauthenticated /api/whoami 403 with no e-mail; handoff preflight 204; /api/checkout and /api/payments/verify 410; no razorpay in CSP on /, /pay, /pricing. Record: audit-reports/2026-12-06/housie-1178-deploy.md.

- PR #56 merged into master (merge commit, same method as PR #55).

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Housie 1.17.8. Deploy 9fdfcbda-5fcb-47a7-8c0c-e254439b759c created 2026-12-06 02:32:51 UTC = 08:02:51 IST (live /version.json releasedAtIST '06 Dec 2026, 08:02 IST' is correct); PR #56 merged to master 02:36:08Z (master head 27915ad0847f). Rollback 861dda52 = 1.17.7 (created 5 Dec 21:24:32Z = 6 Dec 02:54:32 IST).
- Exact deploy times: 1.17.6 b5907db6 5 Dec 18:19:20Z = 23:49:20 IST; 1.17.5 9af0708f 15:38:59Z = 21:08:59 IST; 1.17.4 5f3f53ea 12:39:49Z = 18:09:49 IST; 1.17.3 a672773b 4 Dec 20:03:20Z = 5 Dec 01:33:20 IST; 1.17.2 7caefbb5 4 Dec 17:37:12Z = 23:07:12 IST (earlier note says 23:15 IST: report time); 1.17.0 b3240a0f 3 Dec 08:42:41Z = 14:12:41 IST.
- apps/edge/src/releases.json entries 1.17.6 to 1.17.8 say 'time set at deploy' and were never stamped with the real time. Housie D1 corporate-tambola has only a generic kv table; no key matching version or release.

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: Housie 1.17.11, commit efa4eb1535ad (PR #59, merge 17e8b1d2), 7 Dec about 18:30 IST. Deploy 5958a622-82c5-49e3-94c8-15f023b2b08d. ROLLBACK 68a39cdd-293b-4280-b862-e257bd79911e (1.17.10). Live /version.json read 7 Dec 13:06 UTC: 1.17.11 efa4eb1535ad (MATCH).
- Audits: A (Sonnet, 10 planted breaks all caught) PASS + B (Haiku YES/NO) PASS on efa4eb1; an earlier pair on 9a3ea16 passed and A's Co-host finding was fixed in efa4eb1.
- What 1.17.10 and 1.17.11 changed: 1.17.10 (6 Dec ~23:35 IST, deploy 68a39cdd, rollback 6554c7ee) hides ONLY the 3-ticket pill in the new 5-step flow (the new flow keeps Auto/Manual; owner decision h closed). 1.17.11 (UAT bug-fix batch): /ai-prompt CSP header; F4 fixed (Billing says paid only when the server says paid:true, also for a Co-host); US$ in AI replies; country A1 gives INR like the console; "More about how it works" 24 px; owner-visits input fits 360 px; quick-setup shows 3 occasions (4 hidden).
- NUMBERING: there is NO Housie 1.17.1 (never released; pay-on branch bfa4aa8 was never merged, its idea shipped as 1.17.5). Two 1.17.8 rows in version-history.csv are one release (deploy 9fdfcbda).
- Status words: Built YES, Audited YES, Live YES, Proven NO (no real-phone pilot G6, no real payment).
- Claim pause: ON in Housie since 1.17.3 (CLAIM_HOLD=1, five readers fixed); live proof on real phones not done.
- Open faults: partner.html:83 says secure payment by Razorpay without the payee (proposed fix: "Paid online through Razorpay to IT Services by Rajat Agarwal.", owner decision d); repo test suite red at 1.17.10 in the UAT run (17 failures seen before a 900 s timeout, e.g. apps/web/test/pages.test.ts:395 still expects 7 occasions; not re-run at 1.17.11: unchecked); owner price-adjust form and docs/AI_WORK_PROMPT_ORGANIZER.md still say USD (owner decision e); R39 doc vs code and FREE_LAUNCH FREE_CAP wording (low); F9 a background organizer tab can freeze host calls (host must keep the console tab in front).

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: Housie 1.17.11, commit efa4eb1535ad, deploy 5958a622-82c5-49e3-94c8-15f023b2b08d, rollback 68a39cdd-293b-4280-b862-e257bd79911e. Unchanged; drift check MATCH. 1.17.1 was never released.
- Repo docs added by corporate-tambola PR #60 (docs only): CHANGELOG live-status lines for 1.17.9, 1.17.10, 1.17.11; docs/KNOWLEDGE/26-RELEASE-1.17.10.md and 27-RELEASE-1.17.11.md with README rows. PR state: see the last row for Housie in version-history.csv / NOW.md (CI each-file was still running when this was written). Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.

## 17 Dec 2026 late update (registry session; docs only, no code change here)
- Live: Housie 1.17.16, commit c91e05695abd (PR 69 squash, audited head 0a209fc29863712446e570df4bc0f2285ba3c5ef). Pages deploy 380c5a64-62ec-4b0e-8d51-5d26e6b7a7a6; rollback 78936a43-d75b-456b-8bb3-27f446a7a2ca (1.17.15, commit 601c23a). /version.json read back 1.17.16, dirty false.
- What: per-network daily allowances for claims, vote and game-over reports; fail-closed 503 when counters are closed; free demo cap 10 (owner decision 17 Dec 2026). Owner demo links stay default 100, max 250 (owner-only testing tool, AI testing only).
- Audits: P05-A4 PASS and P05-B4 PASS (conditional) on 0a209fc. Earlier P05-A3 PASS and P05-B3 FAIL on 52eec17. Reports under C:\ct\audit-reports-p05\.
- Open: alert on counted-route 503s; docs/DEPLOYS.md row for 1.17.16; live Pages variable ALLOW_UNKEYED_COUNTERS check; app_versions DB row (owner/db task). Details: portfolio/STATUS-2026-12-17-LATE.md and pending.csv.
