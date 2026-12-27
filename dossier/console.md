# Console (console.corporatetambola.com) dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT s11-12, STATE-GAMES, COMPARE-GAMES, STATE-PLATFORM, STATE-CLOUDFLARE), repo FChecklist/corporate-console (CHANGELOG.md, docs/KNOWLEDGE.md, docs/RELEASE_RECIPE.md, docs/STATE.md, docs/GO_LIVE_RUNBOOK.md, releases.json, wrangler.toml, config/SECRETS_NAMES.md, git log, gh PR list), memory notes. Live state NOT re-checked now; "live" = ops-register record of 2 Dec 2026 ~09:30 IST. Words: Built / Audited / Live / Proven. Nothing here is Proven (needs the owner's e-mail sign-in code).

## 1. Identity
- What it is: the ONE door for all games. The organizer signs in here with an e-mail and a 6-digit code (no password), sees "My games", creates a game (Tambola/Housie, Bingo, Lucky Draw), manages billing and account. The console never runs a game itself: it opens each game's own organizer screens by a signed hand-off. Owner rule 1 Dec 2026: home, console, and the three game sites all use this same single gate.
- Who it is for: the organizer / host of a company game (HR, admin, team lead).
- Address: https://console.corporatetambola.com (alias corporate-console.pages.dev also works, `CONSOLE_ALT_ORIGINS`).
- Repo: FChecklist/corporate-console (public on GitHub per gh api; default branch `claude/master-console-complete-882589`, an odd branch name: the real "main" for Cloudflare is only a label). Local clone for this dossier: C:\ct\docs1\corporate-console. Other clones: C:\ct\s1dec\cc (used by COMPARE-GAMES, "main 134fc5e = 0.4.3"), C:\ct\test-sites\console, C:\ct\test-sites\wt-console-rel, wt-console-hide.
- Cloudflare: Pages project `corporate-console` (domains corporate-console.pages.dev, console.corporatetambola.com). D1 database `corporate-games-master-console` (binding DB; id in wrangler.toml, not a secret). A cron Worker `corporate-tambola-cron` exists on the account (STATE-CLOUDFLARE) and `apps/cron` in this repo holds a console cron (the repo mentions its own wrangler.toml; which Worker runs it is UNCHECKED). Settings variables (names): CONSOLE_ORIGIN, CONSOLE_ALT_ORIGINS, GAME_ORIGINS, MAIL_FROM, CONSOLE_KID, TABLE_PREFIX, MNP_URL, PAY_VIA_MONEYPENNY, TEST_MODE, HOME_ORIGIN. Secrets (NAMES ONLY, set with `wrangler pages secret put` in the console project): RESEND_API_KEY (sign-in mail), CONSOLE_SIGNING_KEY (Ed25519 private key; its public half is given to each game as CONSOLE_PUBKEYS), SESSION_PEPPER, MNP_KEY, MNP_SECRET, MNP_WEBHOOK_SECRET, optional OWNER_NOTICE_EMAIL. Where stored: Cloudflare Pages project secrets; local copies only in the owner's root .env.local (never print).
- Owner-facing name: "Corporate Games console" (the games inside must read "Corporate Housie (Tambola)", Corporate Bingo, Corporate Lucky Draw). Console voice: speaks to the organizer as "you".

## 2. Now
| Item | Value |
|---|---|
| Live version | 0.4.3 (VERSIONS.csv; STATE-GAMES read live /version.json 2 Dec) |
| Released | 1 Dec 2026 23:15 IST (stamp commit) |
| Git commit live | 9d3cd20d2ec3 (on branch release-stamp-0.4.3, the release-stamp commit). Repo default branch is 134fc5e (merge of PR #17, same 0.4.3 code without the stamp commit) |
| Live deploy id | e32143c3-76cd-4d15-b6ee-a42bfe7c9197 (0.4.5, 2 Dec 2026) |
| Rollback id | 6888f90a-789f-43d2-a3cf-e530e1373b11 (0.4.3) |
| Branch that deploys | None automatically; BOSS deploys a built `dist` by wrangler direct upload (see 5) |
| Switches | PAY_VIA_MONEYPENNY: not set = OFF, so `/pay` answers 503 `{"error":"not_open"}` "Paying for games is not open yet" (by design; owner must say yes). Hidden games: `hiddenGames` = tictactoe, snakesladders, luckbychance in config/games.json (not offered, but still reachable if an old game exists). Each game: PAY_VIA_CONSOLE "0" and CONSOLE_PUBKEYS set (health says console_keys:true). TEST_MODE: not set in live (demo logins only on a test copy). |
| Honest state | Built + Audited (PR17 two PASS 1 Dec) + Live; not Proven. Sign-in, create, billing screens "unchecked" (need e-mail code and a browser). Repo docs still say "0.4.3 not deployed; live stays 0.4.2" (stale; live is 0.4.3). |

## 3. Version history
Every version found in CHANGELOG.md, releases.json (11 entries), git tags and releases.csv. Release times are stamped at deploy (releases.json).

| Version | Date | What changed | Why | PR / commit | Deploy id (rollback) |
|---|---|---|---|---|---|
| (build before numbers) | 29 Oct - 1 Nov 2026 | Master console built to spec (sign-in, Home, My games, Create, Billing, Account, Player's view, light/dark); tags console-release-2026-10-31 (0508b1b), console-release-2026-11-01 (128e17b), console-private-2026-11-01 (2b151ce) | Owner: one door for all games | commits | rb 7489a57e-72a7-4a35-b7b5-3e4b824cf23c is the id before 0.1.0 |
| 0.1.0 | 20 Nov 2026 | The first complete console and the PAY step for all six games, built dark (PAY_VIA_MONEYPENNY off); migration 0004_game_pay.sql | Pay chain per owner suite rules | PR #2 merge (smoke test 20 Nov: 748 cells, 12 faults fixed), audits PASS A+B on 3173ba7 | 706f8e60 (rb 7489a57e) |
| 0.1.1 | 20 Nov 2026 | Bridge: a "marking" paid order stuck on a one-off error is finished by the next try after a 30 s lease; tests | Reliability | PR #4 (merged 20 Nov 19:49 UTC) | not deployed on its own |
| 0.2.0 | 20 Nov 2026 | Sign-in mail fixes F-01..F-05 (settings carry live address, late code still works, test address told); pay note and payee page F-06..F-12 | Sign-in mail root cause found in smoke test | PR #2 line | not deployed on its own |
| 0.2.1 | 20 Nov 2026 | Audit HIGH-A / X-1 fail closed: a game is told ONLY the size Moneypenny says was paid | Audit finding | commit 0c83eee4f383 line (PR2 per releases.csv) | 8ea281a4 (rb 706f8e60); audit PASS+PASS in AUDIT-QUEUE.md (no file) |
| 0.2.2 | 21 Nov 2026 | Cookie banner (stores nothing before an answer), six-step banner, plain errors, SEO/AI-search files, /changes page, footer standard | Owner cookie and honesty rules | PR #6 (OPEN, never merged to default branch), branch claude/console-banners-seo-v0-2-2 (32e1603) | deploy id not recorded; live by 21 Nov per 0.3.0 note |
| 0.3.0 | 21 Nov 2026 | Stricter cookie box (offline copy only after "remember"), steps banner "Step N of 6", examples and error lines in every box, double-press safe | Audit/owner rules | branch claude/console-0-3-0, PR #7 | not recorded (both audits FAIL on 25dca5c) |
| 0.3.1 | 21 Nov 2026 | A cookie decline removes the saved copy of the pages on every page | Fix of two audit Mediums | PR #7 (7135fec) | not recorded; one audit PASS one FAIL (High + Medium) |
| 0.3.2 | 22 Nov 2026 16:12 IST | One-time sign-in code survives a page reload; browsers without cookieStore (Firefox, older Safari) keep working | Fix of audit High + Medium | PR #7 (head b406fd0 build) | 6c51d98b (rollback not recorded) |
| 0.4.0 | 22 Nov 2026 | `GET /api/me`: "who is signed in?" for Home and the games (CORS only for home and game origins, no e-mail in the answer) | Owner point 35 stay signed in | PR #8 (OPEN), branch claude/quirky-tesla-44pwvj | live inside a deployment before 0.4.1; id 5221e107 is the rollback of 0.4.1 (the version of 5221e107 is UNCONFIRMED, probably 0.4.0) |
| 0.4.1 | 27 Nov 2026 | Create offers three games (Tambola, Bingo, Lucky Draw); other three hidden by one switch; public chooser /games/ and llms.txt/JSON-LD follow it | Boss decision 27 Nov | PR #11 head 16b925e, merged 27 Nov 12:11 UTC, commit 59df455 | 9398f062 (rb 5221e107). Audit round 1 FAIL (2 High, 3 Medium), round 2 PASS |
| (reconcile) | 29 Nov 2026 | Default branch merged with live 0.4.1 (aebf9f8); PR #12 | Branch lagged live | PR #12 head 67b004e | n/a |
| (docs/tests) | 29 Nov 2026 | Neutral example e-mails; two baseline test faults fixed; failure-notice fallback moved to brand mailbox grievance@ | Owner e-mail was in public code | PR #13 (c4f0cdb), PR #14 (2915e0a) | n/a |
| 0.4.2 | 30 Nov 2026 (04:08 IST, 29 Nov 22:38 UTC stamp) | One runtime line: if a finished-game report cannot be sent, the notice goes to the brand mailbox, not a personal address | Privacy | PR #15 (589f7ce, merge f0e2fce), stamp 569537e; reconcile PR #16 (814a037) | cf852866 (rb 9398f062) |
| 0.4.3 | 1 Dec 2026 (23:15 IST) | The console reads the address a person arrives with: `?demo=<game>` opens Create with that game's free button ready (also after sign-in); `?game=&eid=` opens My games with that game marked; `GET /auth/pubkey` gives the public key line for a game's CONSOLE_PUBKEYS | Plan step 1: games reached only through the console | PR #17 merge 134fc5e (commits 4c4fc90, 2654289); stamp 9d3cd20 | 6888f90a (rb cf852866) |
| 0.4.4 (planned) | in build (B1) | Header shows 3 live games with console links, Lucky Draw no longer "coming soon", "up to 20" becomes 10, remove 100,000 and "Try it first", no agree box, "Rs" to rupee sign, billing line kind, local time | checklist-50 rows 3-4; pending G-5/G-6 | not opened yet | none |
| 0.5.0 | not shipped | "Notify me" block on organizer Home, built dark | notify-me programme | PR #9 OPEN | none |

Missing ranges: no deploy ids recorded for 0.2.2, 0.3.0, 0.3.1, 0.4.0; 0.1.1 and 0.2.0 shipped only inside later deployments. Open PRs #3 (docs), #5 (E2E part 1), #6, #7, #8, #9, #10 (Mark 139) are old lines.

## 4. How it works
- Screens (single-page app in public/screens, hash routes): sign-in (signin.js, e-mail then 6-digit code; also a link page /signin.html), Home (3 doors), My games (mygames.js), Create (create.js, "Start from an earlier game" createfrom.js), Billing (billing.js, "Copy link for finance", pay links valid 7 days), Control (control.js), Account (account.js: Sign out, Close my account), Player's screen view (playerview.js). Also /games/ (public chooser, indexable), /changes, /pay (closed), /pay-link.html (payee page), /owner-funnel, /manifest.webmanifest, /sw.js, /gamesbar.js, /404.html, /version.json, /robots.txt, /sitemap.xml (3 URLs), /llms.txt.
- Server code (Cloudflare Pages Functions): functions/auth/[[path]].ts (sign-in code mail, session cookie `cbsess` HttpOnly Secure SameSite=Lax, /auth/me, /auth/assert, /auth/pubkey), functions/api/me.ts (CORS "who is signed in"), functions/pay/[[path]].ts (pay step, closed), functions/report (end-of-game PDF report and hold), functions/stats (funnel), functions/_lib (auth-core, me-core, pay-core, report-core, retention, purge, stats-core, tables).
- Sign-in flow: person types e-mail, console mails a 6-digit code through Resend (RESEND_API_KEY); code is hashed with SESSION_PEPPER; on success the cookie `cbsess` is set. Failed mail keeps the code the person holds. Live: sign-in screen has a "tick this box to agree" box (violates owner rule 23 Nov, G-5).
- Create/play flow: organizer chooses a game on Create; the console asks the chosen game for its capabilities and makes a signed hand-off (Ed25519, key CONSOLE_SIGNING_KEY) that opens that game's organizer screens (the game site's signin.js redeems `/api/console/handoff/redeem`). Each game accepts only keys made by the console (CONSOLE_PUBKEYS) and runs the game itself. Results: a report after the game ends (hold at most 96 hours; PDF).
- Contract with the games: docs/CONTRACT_V1.md, docs/CONTROL_CONTRACT.md, docs/GAME_PAY_CONTRACT.md; one shared bridge module (packages/bridge) is copied byte for byte into every game; a shared game setup pack (packages/game-pack/zc-flow.js, edited copy lives in corporate-tambola: if re-vendored it undoes the 3-ticket edit, pending row "console shared pack").
- Data stored (D1): sign-in tables (users hashed), orders (pay), report_hold/report_watch, funnel_hit; migrations 0001_console, 0002_report_hold, 0003_funnel_hit, 0004_game_pay. Participant data is NOT kept by the console (24 h rule).
- Integrations: Moneypenny Credits (MNP_URL; calls ONLY Moneypenny for payment, never IT Services or Razorpay; not wired live because pay is off and Moneypenny /health shows rail.ok:false), IT Services via Moneypenny, Razorpay via IT Services, Resend for mail, the three games via bridge, Home via /api/me, Moneypenny Chat: none embedded.
- Roles: organizer (c:person key), host/co-host/helper (role keys r:...), player view. Role invitations by e-mail: Bingo ships WITHOUT them (capabilities roles:false), Housie roles:true, Lucky Draw idInvite:true.

## 5. How to build, test, deploy, roll back
- Clone, short path, branch `claude/master-console-complete-882589` (default) or the release stamp branch. One heavy command at a time; use `node tools/heavy-run.mjs -- <command>` to take the heavy lock on the owner's laptop (C:/ct/HEAVY_JOB_PROTOCOL.md).
- Test: `bun test --isolate tests` (always `--isolate`); falsify: `node tools/falsify-run.mjs` (breaks code on purpose; every case must go red). Typecheck: `npx tsc -p tsconfig.json`. Real browser: `node tools/browser-tests/mobile-360.mjs`, `decline-everywhere.mjs`. Tests that compare page paths must turn `\` into `/` on Windows.
- Release recipe (docs/RELEASE_RECIPE.md): 1) apply D1 migrations if new; 2) vendoring only if game-core changed (`node tools/vendor-core.mjs <core clone> --expect 0.1.0`); 3) `node tools/deploy/stamp-release.mjs`; 4) commit releases.json LAST (message "Release stamp for the deploy"); 5) `node build.mjs --env live` (refuses if config/games.json and vendored core disagree); 6) `node tools/deploy/check-dist.mjs --deploy`; 7) `wrangler pages deploy dist --project-name corporate-console --branch main --commit-dirty=true`; 8) verify sign-in screen, /version.json, #/control and #/create/from; 9) roll back to the id read before deploying.
- Before deploying, read the live deployment id from the Cloudflare Pages API and write it down (Gate D). Cloudflare credentials are user environment variables CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID (never print).
- Roll back: Cloudflare dashboard, Pages, corporate-console, Deployments, id, Rollback. Current rollback target cf852866.
- Gotchas: (1) a shared-pack edit must be copied back to the console or re-vendoring undoes it; (2) bridge fixes go in packages/bridge here, then re-vendor into each game and redeploy each game; (3) Windows: `\` in paths; dynamic import with a literal `?query` does not type-check; (4) new page with "Cookie choices" footer must load page-consent.js; anything that registers the service worker must go through offline.js; (5) ensure `OWNER_NOTICE_EMAIL` or the brand mailbox grievance@ forwards.

## 6. Tests
- Run: section 5. CI on pull requests (typecheck + tests).
- Counts: 0.4.2 audit run "1452 pass 0 fail" (releases.csv); 0.4.3 "CI pass" (no number recorded). Test names include consent-order, accessibility, sitemap-content, step-next, forms-idiot-proof, me-api, hidden-games, release-0-x-y, signin-token-reload, consent-decline-everywhere, plain-errors. 15 real-browser tests passed on 0.4.2/0.4.3 (not rerun on later changes per STATE-PLATFORM).
- Known failures: baseline failures (an accessibility path test with Windows `\`, one tsc error) were fixed in PR #13. Older note: "2 fail that also fail on base 9ae7f55 (stale local dist/; Games bar hash)" for the 20 Nov pay step.

## 7. Audit history
| Release / PR | Head | Verdict | Date | Report |
|---|---|---|---|---|
| Pay chain A (Moneypenny ea2469c, IT Services ba539e9) | | PASS (both) | 20 Nov | boss/AUDIT-gamepay-A-2026-11-20.md |
| Pay chain B (console 1015205) | | FAIL (3 High) then fixed; PASS A+B on 3173ba7 | 20 Nov | boss/AUDIT-gamepay-B-2026-11-20.md |
| 0.2.1 PR2 | 0c83eee | PASS + PASS (no file) | 20 Nov | AUDIT-QUEUE.md |
| 0.3.0 | 25dca5c | both FAIL | 21 Nov | in CHANGELOG |
| 0.3.1 | 7135fec | one PASS, one FAIL (High + Medium) | 21-22 Nov | in CHANGELOG |
| 0.3.2 | | audit "pending" in repo docs; deployed 22 Nov | 22 Nov | none found |
| 0.4.1 PR11 | 16b925e | FAIL (2 High, 3 Medium) then PASS round 2 | 27 Nov | boss/AUDIT-console-11-2026-11-27.md |
| PR12 reconcile / luckydraw docs | 67b004e | PASS | 29 Nov | boss/AUDIT-version-fixes-luckydraw-console-2026-11-29.md |
| PR13 | 57f7c0f | PASS | 29 Nov | boss/AUDIT-console-pr13-2026-11-29.md |
| PR14 | aee7fe2 | PASS | 29 Nov | github PR14 comment |
| PR15 (0.4.2) | 589f7ce | PASS | 30 Nov | boss/AUDIT-corporate-console-pr15-2026-11-30.md |
| PR16 | 814a037 | PASS | 30 Nov | boss/AUDIT-corporate-console-pr16-2026-11-30.md |
| PR17 (0.4.3) | | PASS + PASS | 1 Dec | corporate-console PR17 comments |

## 8. Owner rulings that apply
- 1 Dec 2026 (verbatim): "everything in games is only and only through console only ... home.corporatetambola.com -- console.corporatetambola.com, all three games ... the gate is same ... any issue ask me". Never propose a game's own login or checkout again.
- 23 Nov: no checkbox or "I agree" anywhere; only a Terms link; gentle wording (console sign-in box must go, G-5).
- 20 Nov: console speaks "you" (never I/my), simple English; invite by ID only; participants' details deleted within 24 h; retention v1.2 (23 Nov): winners and chain 365 days, invoices as law, report hold at most 96 h.
- 2 Dec: "Free up to 10 people" only (console /games/ says "up to 20", wrong); no "100,000 people"; name "Corporate Housie (Tambola)"; money in rupee sign not "Rs"; no "No refunds" (say: stays with the game as credit for 365 days); "participants".
- Prices: three cups 2,872 / 4,872 / 7,882; payment only through Moneypenny Credits, payee IT Services by Rajat Agarwal, Razorpay; switch OFF until owner's yes after a Rs 1 and US$ test.
- Sign-in codes: the owner types them himself, never type them for him (BOSS-PROMPT s11).
- Hidden games stay hidden; Cloudflare only; no Vercel.

## 9. Known faults and pending work
- G-5: agree box on sign-in and "No refunds." in billing.js:7. G-6: header says Lucky Draw "Coming soon, ask for it", Tambola/Bingo icons link to the game sites, /games/ buttons go to game sites. F5: /games/ says "up to 20 people" (config/games.json rehearsalMax 20 lines 39 and 82). W9: "100,000 people" in /games/ (caps.auto lines 25, 68, 230). prices.js:2 "Rs". billing.js "No refunds". consent.js "erased". Theme colour #0A2A66 vs brand blue #0B3D91 (owner call).
- Payment screen (P7/A8) not built; waits for Moneypenny rail.ok:true and owner's yes.
- 0.4.3 follow-ups: free-game links carry only demo=tambola; not-listed banner wording; hand-typed address skips the game-id check; no link from a game result back to the console; publish step mentions payment even for 10 people; never turn DEMO_GAME on.
- Shared bridge faults to fix here then re-vendor in all games: role-invite mail has no cap/rate limit; null createdBy fallback c:org; payable/paid routes not flag-gated; hand-off of ended games; console invitees not in Housie "Your team" list; Pause/Resume not supported though console shows buttons; console routes skip audit log; results key can read report link and participant list. One-game key works account-wide in Lucky Draw (A5).
- Ids: pending G-5, G-6, "console 0.4.4", "console 0.4.3 header", "console sign-in agree box", "console shared pack", "shared bridge fixes"; checklist-50 rows 3, 4 (in build, B1), 5 (Console journey Proven: needs owner's code), 11, 12.
- In flight: builder B1 (home + console) preparing console 0.4.4. Owner decisions waiting: agree box (legal), prices, payment yes G2, theme colour, console indexable or noindex (G9), grievance mailbox.
- Contradictions: repo CHANGELOG/KNOWLEDGE say "0.4.3 not deployed, live 0.4.2" but live is 0.4.3; KNOWLEDGE footer says live id cf852866; repo default branch lacks the stamp commit that live was built from (9d3cd20).

## 10. Where to find more
Repo: CHANGELOG.md, docs/KNOWLEDGE.md, docs/RELEASE_RECIPE.md, docs/GO_LIVE_RUNBOOK.md, docs/CONTRACT_V1.md, docs/STATE.md, config/games.json, config/SECRETS_NAMES.md, releases.json. ops-register: state/STATE-GAMES section 3, COMPARE-GAMES fix list A1-A10, STATE-PLATFORM (console section, Moneypenny), releases/audits/pending/checklist-50. marketing-ledger: boss/AUDIT-console-*.md, plans/VERSION-MAP.md, handovers under C:\ct\test-sites\handover\2026-10-27\ (30-console-build, 100-console-spec, 102-master-console). Memory: games-console-only-gate-2026-12-01, console-voice-rule-2026-11-20, gentle-words-no-agree-rule-2026-11-23, id-invite-and-architecture-rules-2026-11-20, suite-rules-v1-2-invite-retention-2026-11-23, new-organizer-console-1-7-0-state-2026-10-30.

## 11. First 5 steps for a fresh session
1. `cd C:\ct\ops-register; git pull origin master`; read GATES, NOW, this file, STATE-GAMES section 3, COMPARE-GAMES fix list A.
2. Check pending.csv and `gh pr list --repo FChecklist/corporate-console` for builder B1's 0.4.4 PR before starting; do not duplicate.
3. `curl https://console.corporatetambola.com/version.json` and `/auth/pubkey` to confirm live version/commit; compare with section 2.
4. Fresh clone at a short path; read docs/KNOWLEDGE.md and CHANGELOG top; run `bun test --isolate tests` (one heavy command, with the heavy lock).
5. Any change: version bump (package.json, releases.json userNote, CHANGELOG, KNOWLEDGE), PR, two independent audits, BOSS deploys per RELEASE_RECIPE with the rollback id written first; never touch the payment switch without the owner's yes.

## 12. 0.4.5 live (2 Dec)
Deployed from PR18 merge fd0025d plus stamp 0328e97 (branch claude/master-console-complete-882589) with the release recipe. Live checks by GET: version.json 0.4.5; /, changes, pay-link, games/, llms.txt, sitemap, /api/me all 200; no address words; no Rs or erase words; mark on pages. Not Proven by a browser journey (no sign-in walk). Open: pending CONSOLE-0.4.6.

## Update 5 Dec 2026: 0.4.6 built and audited, NOT deployed
- Commit 8a8f551 (branch console-0.4.6): pay via Moneypenny (PAY_VIA_MONEYPENNY=1) and wording.
- Audits: partner aud-con-A PASS, aud-con-B PASS (copies in audit-reports/2026-12-05/).
- Held: deploys only after Moneypenny go-live and the owner's Rs 1 test. Live stays 0.4.5.

- 5 Dec 2026 ~10:40 IST: LIVE. See NOW.md and releases.csv (console 0.4.6 deploy 76a37a57, rollback e32143c3; home 2.6.3 deploy b143779e, rollback 75d54e7f).

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- Console side to build (priority 1): return Moneypenny credits on cancel of a console-paid game before start; branch console-cancel-credit from console-0.4.6-live.
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

## 5 Dec 2026: 0.4.7 LIVE
- Deploy 3547a635 (commit 7d4eb03, audits console-047-C/D), rollback 76a37a57 (0.4.6). Migration 0005 applied (D1 bookmark before 000005d1-00000000-00005138-eae4b9eab994145cebe4f0fe262c3f25). Cron Worker not deployed (needs CONSOLE_SIGNING_KEY/SESSION_PEPPER too); credits-back runs from pages and Billing. See NOW.md.

## 6 Dec 2026: 0.4.8 LIVE (CON-CRON-1 closed)
- Pages deploy 5b57b907 (redeploy after the secret; first 0ef85d58), PR #19 head 8f35057 + release stamp 3fc869bf61a7. Rollback 3547a635 (0.4.7). No migration.
- Cron Worker corporate-console-cron: version c1877e31 (first upload 78ea45d7), schedules `30 18 * * *` and `*/30 * * * *`. CRON_SWEEP_TOKEN set in both (Pages + Worker), value never printed.
- Checks: before the token POST /cron/sweep 503, GET 405; after the token no/wrong token 401; home, /auth/me, billing screen, /pay/credits (403 unsigned, as before) unchanged. First tick 20:00 UTC 5 Dec: outcome ok, 0 exceptions, cancelCredit looked 0 returned 0; pay_refund 0 rows (order_ref is the primary key, so no double return).
- Currency console (PR #20, 0.4.9) must now be rebased onto this.

## 6 Dec 2026: console 0.4.9 LIVE (INR + US$)
- PR #20 head fa5ba75 + release stamp 3b508334d4ca, pushed to GitHub branch release/0.4.9-stamp (live source on record). Clean clone C:\ct\dep-con049. Audits console-049-A2 + console-049-B2 PASS.
- Pages deploy 3c14a70d, rollback 5b57b907 (0.4.8). No migration in this head (migrations 0001-0005 unchanged), so no D1 bookmark taken. Cron Worker c1877e31 and CRON_SWEEP_TOKEN not touched.
- Live checks (no payments): /version.json 0.4.9 commit 3b508334d4ca; / and /changes 200; /auth/me signedIn:false 200; POST /cron/sweep no token 401, wrong token 401; GET /pay/quote unsigned 403 csrf (as 0.4.8, no 5xx); POST /pay/credits 403 as before; served billing.js and pay-link.js byte-identical to the build (US$ label, symbol map INR ₹ / USD 'US$ '). Laptop IP country IN.
- NOT checked live: the signed-in quote (currencyDefault + sizes ₹ and US$34..US$421, no GST line on US$) needs a sign-in (owner's code); covered by tests/pay-core.test.ts + pay-step.test.ts. OnePlus had no internet (Network is unreachable): no screenshots.
- INR+US$ chain live end to end (console 0.4.9, Moneypenny 0.5.0, IT Services 0.3.0); not proven until the first real US$ payment; games' own price pages next.
- Lows for 0.4.10: the INR worth line; the per-session host choice of currency.

## 6 Dec 2026: console 0.4.9 rebuilt as live build (no code change)
- Fault: deploy 3c14a70d was built with `--env preview` (ENV preview, *.pages.dev game origins), so Start failed (wrong-address) for Housie/Bingo/Lucky Draw and Lucky Draw showed "slow". RCA: audit-reports/2026-12-06/console-start-handoff-rca.md.
- Fix: fresh clone C:\ct\dep-con049-live at 3b508334d4ca, `node build.mjs --env live`, diffed against preview output (env-dependent values only), `wrangler pages deploy dist --branch main`. Deploy 303b22ce. Rollback 3c14a70d (also 5b57b907, 0.4.8).
- Live: version 0.4.9 env live commit 3b508334d4ca; games.config.js ENV live with housie./bingo./luckydraw.corporatetambola.com; home 200; game homes + capabilities 200; handoff preflight 204. Start not clicked (needs sign-in).

## 0.4.10 (6 Dec 2026, 08:30 IST)
- PR 22 audited head 00153703e2e0 (audits A and B PASS); owner-ordered restamp ee88e7d8f835 (releases.json time only; audits carry, see console-0410-restamp-boss-addendum.md).
- Clean clone at ee88e7d, `node build.mjs --env live`, check-dist --deploy fresh, deploy via the deploy.mjs guard then wrangler pages deploy (branch main). Deploy 0b7e2328. Rollback 303b22ce (0.4.9 live build).
- Live: version.json 0.4.10 env live commit ee88e7d8f835, releasedAtIST 06 Dec 2026, 08:30 IST; games.config.js ENV live, *.corporatetambola.com origins; module imports carry ?v=ee88e7d8f835; HTML Cache-Control no-cache; sw.js CACHE console-shell-v2 network first; home 200; handoff preflight 204 for bingo, housie, luck, luckydraw, snakes, tictactoe.

## 0.4.12 (6 Dec 2026, 12:55 IST; clubs 0.4.11)
- PR 24 audited head 46d79d17212a (audits console-0412-A2 and B2 PASS); release stamp commit e8bd4dd5bd1a changes only releases.json releasedAt (2026-12-06T07:25:18Z). PR 24 merged into claude/master-console-complete-882589 as 8e9485f9; PR 23 (0.4.11) shows merged through it. Branches not deleted.
- 0.4.11 (Pay stays in the console via POST /pay/link, Copy Payment Link works) and 0.4.12 (game-first Create, slim My games/Home/Billing, credit in rupees and US$, console-shell-v4) shipped as ONE deploy.
- Full suite on the deployed build: 90 files one by one with `bun test --isolate`, 1542 pass, 0 fail. Fresh clone C:\ct\dep-console-0412, `node build.mjs --env live`, check-dist --deploy fresh, wrangler pages deploy (branch main).
- Deploy 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2. Rollback 0b7e2328-2a7c-4487-9db7-384207c58bce (0.4.10). No migration, cron Worker untouched.
- Live: version.json 0.4.12 env live commit e8bd4dd5bd1a; sw.js console-shell-v4; served create.js/mygames.js/billing.js carry the new strings; CSP has no razorpay host; game /api/checkout and /api/payments/verify 410 on all three games. Not verified: signed-in screens, and /auth/begin missing-game 400 (auth answers 401 first when signed out). Report: audit-reports/2026-12-06/console-0412-deploy.md.

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: Console 0.4.12 (clubs 0.4.11). Deploy 8a5b4cf6-ecea-4ac3-84b7-c54b2ef8c4e2 created 2026-12-06 07:31:30 UTC = 13:01:30 IST; release stamp 07:25:18 UTC = 12:55:18 IST; commit e8bd4dd5bd1a; rollback 0b7e2328-2a7c-4487-9db7-384207c58bce (0.4.10).
- Exact Cloudflare deploy times: 0.4.10 0b7e2328 03:00:44 UTC = 08:30:44 IST; 0.4.9 live rebuild 303b22ce 01:56:53 UTC = 07:26:53 IST; 0.4.9 preview-built 3c14a70d 5 Dec 20:27:36 UTC = 6 Dec 01:57:36 IST; 0.4.8 5b57b907 5 Dec 19:37:46 UTC = 6 Dec 01:07:46 IST (first upload 0ef85d58 19:36:11 UTC). 0.4.11 never had its own deploy.
- releases.csv rows for 0.4.10 and 0.4.12 were column-shifted (deploy id under 'how'); corrected rows appended, plus a new 0.4.11 row.
- Repo: default branch claude/master-console-complete-882589 head 8e9485f911b4 carries 0.4.12, but CHANGELOG.md headings 0.4.7 to 0.4.12 still read 'not deployed' (docs fix proposed, not made). Console D1 corporate-games-master-console has no version table (tables: console_email, control_history, funnel_hit, login_code, ops_step_register, pay_check, pay_mark, pay_order, pay_refund, rate, report_hold, report_watch, session, visit_event).

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: console 0.4.15, commit 9e6bc18b6566 (PR 27, merge 2e3768b). Deploy f3bf93c3-3112-49e8-b018-5ab90b4f83dd (6 Dec, live file says 21:46 IST, records say about 21:55 IST). ROLLBACK c74efaba-ab1d-4f3a-9b0b-1bfd8235e269 (0.4.14, which clubbed 0.4.13; deploy 6 Dec 18:10 IST). Live /version.json read 7 Dec 13:06 UTC: 0.4.15, commit 9e6bc18b6566, env live (MATCH).
- Audits: 0.4.13 d8cf75b A PASS + B PASS; 0.4.14 4d76441 A PASS, B2 FAIL 5, B3 PASS; 0.4.15 9e6bc18 A (Sonnet) PASS + B (Haiku) PASS (report files not in audit-reports/: unchecked). Full list in audits.csv.
- 0.4.15 (copy only): sign-in says email, wording as in the 6 Dec log. 0.4.14: credit shown in its own currency, "Paid with Moneypenny Credits". Money rule live in console + Moneypenny 0.5.1: a credit pays only a game in its own currency.
- Status words: Built YES, Audited YES, Live YES, Proven NO (no signed-in screen and no real payment was checked by an AI; G1, G2, G3, G7 are the owner's step).
- Open faults: live US$ start unproven (Moneypenny 0.5.2 fixed R25 in code; needs the owner's real US$ payment); invoice sentence "US dollars (USD)" (owner decision e); repo CHANGELOG 0.4.13/0.4.14 say "not deployed" and docs/KNOWLEDGE.md says 0.4.13 / live 0.4.2 (stale); malformed server rows may print undefined/NaN on some screens (backlog); payment link life 72 h (Moneypenny) vs 7 days (older console note) unchecked; consent.css/footer.css lack ?v= (gate H).

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- CORRECTS the table in section 2 above (it still shows live 0.4.3, deploy e32143c3): LIVE is console 0.4.15, commit 9e6bc18b6566, deploy f3bf93c3-3112-49e8-b018-5ab90b4f83dd, rollback c74efaba-ab1d-4f3a-9b0b-1bfd8235e269 (0.4.14). Live chain: 0.4.3 6888f90a, 0.4.5 e32143c3 (0.4.4 inside it), 0.4.6 76a37a57, 0.4.7 3547a635, 0.4.8 5b57b907, 0.4.9 303b22ce, 0.4.10 0b7e2328, 0.4.11+0.4.12 8a5b4cf6, 0.4.13+0.4.14 c74efaba, 0.4.15 f3bf93c3. The version table in section 3 stops at 0.4.4; see releases.csv and version-history.csv for 0.4.5 to 0.4.15.
- Repo docs fixed by corporate-console PR #28 (docs only; bun test --isolate 1654 pass, 0 fail): MERGED (5696564d8) into the default branch. CHANGELOG headings 0.4.3 to 0.4.15 carry live status (the words not deployed when written are kept because tests/release-0-4-*.test.ts pin them); docs/KNOWLEDGE.md live line says 0.4.15. Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.

## 28 Dec 2026 records note: X-01
- corporate-console PR 36 (head 607e3d5d, merge 2f3ddcf9, 21 Dec): audit and release rows are in audits.csv and releases.csv; report files are not in this repository (unverified).
