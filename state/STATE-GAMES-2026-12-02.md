# STATE: GAMES (five sites), 2 Dec 2026, checked live about 04:00 UTC (09:30 IST)
Read-only investigation. Words: Built / Audited / Live / Proven (Proven = real user journey walked live). Nothing here is Proven: no one has walked a sign-in, a game or a payment on live (needs the owner's e-mail code). "unchecked" = I could not check it and say why.
Method: all five places searched: memory (MEMORY.md, pricing, money, console-only gate), ops-register (NOW, MASTER-PLAN, CHECKLIST, releases/audits/pending csv), marketing-ledger (moneypenny-chat/, api-hub/), each repo (CHANGELOG, KNOWLEDGE, PRs via gh), and 150+ live URLs (status codes below).

## 0. Faults first (all five sites together)
| # | Sev | Fault | Evidence | Recorded? |
|---|---|---|---|---|
| F1 | HIGH | **Bingo's six legal pages all dead-end.** bingo /terms, /privacy, /refund-policy, /dpa, /subprocessors, /legal-position answer 301 to home.corporatetambola.com/terms#..., and **home /terms is 404** (home has no terms page; home sitemap and nav have none). The Bingo create-game consent text links to the same dead address (bingo repo `pages/build.mjs:45`, `apps/web/public/consent.js:20`). Home pricing says terms and refund policy live "on the Corporate Tambola site" (housie), so Housie and Lucky Draw work, Bingo does not. | curl 2 Dec | NOT recorded anywhere (new) |
| F2 | HIGH | **Prices on live are the OLD 8-pack list** (Rs 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499; US$34 to 421) on home, Housie, Bingo, Lucky Draw and in each game's `/api/console/capabilities`. Owner's 23 Nov decision was three cups (Small 100 Rs 2,872, Medium 500 Rs 4,872, Large 1,000 Rs 7,882; memory pricing-three-cups). Open Housie PR #39 carries a third set (2,999 / 4,999 / 7,499). Three different lists exist. | live pages; memory; PR39 | MASTER-PLAN gate G3 (prices) only |
| F3 | HIGH | **Console header still says Lucky Draw "Coming soon, ask for it"** and links Tambola/Bingo to their own sites; Lucky Draw bar says "coming soon" too. Console /games/ "Open Tambola/Bingo/Lucky Draw" go to the game sites, not through console. Owner rule 1 Dec: all through console only. | console gamesbar.js, /games/ | pending 2 Dec "console 0.4.3 header"; plan A1 |
| F4 | MED | **Housie game bar is the old one**: lists 5 games (no Lucky Draw) and links straight to game sites (gamesbar.js 1.5 KB vs 26-30 KB on others). Housie, Bingo and Lucky Draw landing pages still offer Tic Tac Toe, Snakes and Ladders, Luck by Chance as choices (home hid them on 27 Nov); Bingo footer says "Lucky Draw: ask for it". | page text | plan A2 (builder running) |
| F5 | MED | **Console /games/ says "try it first with up to 20 people"** for Tambola and Bingo; capabilities `freeDemoCap` is 10 and every other page says 10. | console /games/ vs capabilities | new |
| F6 | MED | **Payment is not open anywhere** (by design, flag off): console /pay returns 503 "Paying for games is not open yet"; all three games `/api/status/health` show `pay_via_console:false, free_only:true, ready:false`. Payment screen (P7/A8) not built. Result: no one can pay for a game today. | health JSON | NOW P7 |
| F7 | MED | **Moneypenny credits rail not ready**: moneypenny.corporatetambola.com/health = `{"ok":false,"db":true,"rail":{"ok":false},"fx":{"state":"none"}}`; all other routes 401 "signed headers missing" (works only for signed callers). | curl | plan G1m |
| F8 | MED | Bridge security items live in Housie 1.16.0 and Lucky Draw 1.5.5: role-invite mail uncapped, null createdBy fallback, payable/paid not flag-gated, ended-game hand-off, Lucky Draw one-game key works account-wide. Bingo 1.7.0 ships with invitations off (capabilities `roles:false`). Housie capabilities show `roles:true`. | pending 2 Dec x4 | plan A4/A5 |
| F9 | MED | Console sign-in has a "tick to agree" box; owner rule 23 Nov = no agree boxes. | pending 2 Dec | owner decision |
| F10 | LOW | Bingo footer shows "Version 1.4.0, released 30 Oct" (live is 1.7.0); US leftovers (rupees and Diwali in console/AI helper, brochure not rebuilt, partner page rupees only, times IST). | page text; pending 1 Dec | plan A7 |
| F11 | LOW | Home repo CHANGELOG/KNOWLEDGE say "2.5.0 NOT deployed, live is 2.4.1": stale, live is 2.5.0 (deploy 1953cc6f). Home /version.json notes show `"pr":"pending"`. Home sitemap lastmod 22 Nov and lacks /terms. Housie CHANGELOG 1.16.0 still says "needs audit before deploy". | repo files | new |
| F12 | LOW | Housie ticket-count edge cases, Housie 3 owner questions, console limits (Pause/Resume, audit log, results key scope), CI red on Housie and no CI on Bingo, test-account end date passed 1 Dec. | pending | plan A6/A7 |
| F13 | LOW | `tambola.corporatetambola.com` does not exist in DNS (NXDOMAIN, 2 Dec; recorded 1 Dec). | resolver | pending |
| F14 | LOW | Many stale open PRs (Housie 12 incl. #28 docs, Bingo 10, Lucky Draw 4, console 7, home 4) from Oct and Nov; "Mark 139" PRs, notify-me built-dark PRs (Housie 1.13.0/#40, Bingo 1.6.0, LD 1.6.0, console 0.5.0, home 2.3.0): decide merge or close. Version numbers in those PRs collide with live (e.g. Housie PR #40 "1.13.0" vs live 1.16.0). | gh pr list | partly |

## 1. THE FIVE SITES AT A GLANCE
| Site | Live version | Live commit / build | Deploy id | Rollback id | Repo state |
|---|---|---|---|---|---|
| home.corporatetambola.com | 2.5.0 (2 Dec 01:16 UTC) | 41bb29acb9d2 (= repo main merge PR16) | 1953cc6f | ba25a9eb-064f-43da-b83f-d29fe90e4cb5 | main = live; docs say "not deployed" (F11) |
| console.corporatetambola.com | 0.4.3 (1 Dec 23:15 IST) | 9d3cd20d2ec3 (on branch release-stamp-0.4.3; repo main is 134fc5e, same 0.4.3) | 6888f90a-789f-43d2-a3cf-e530e1373b11 | cf852866-8a3a-4cb6-9d3e-ccc65829759c | main = 0.4.3 |
| housie.corporatetambola.com | 1.16.0 (2 Dec 03:11 IST) | e198c0d7ca49 (= repo master, PR47) | f6211af7 | e871ec9d-7bb5-4a19-8530-a07c21c64896 | master = live |
| bingo.corporatetambola.com | 1.7.0 (2 Dec 12:00 IST stamp) | 7f47f53a4747 (= repo master, PR17) | 003dc1b8 | f917c841-c10b-4e7d-9567-379588446dd7 | master = live |
| luckydraw.corporatetambola.com | 1.5.5 (2 Dec) | 681d54d0d0f0 (= repo, PR14) | 9e527f20 | f8272f42-0900-4fce-b3e3-c13560870713 | main = live (default branch name differs; local clone sits on a feature branch) |
Ids from ops-register releases.csv; versions and commits read live from each /version.json (all five 200, match the register).
Apex and aliases: corporatetambola.com and www = 308 to home (Live). games.corporatetambola.com = 301 to home. Hosting: Cloudflare Pages (bingo project corporate-bingo; others per register "project name unverified"). Vercel not involved (locked).

### 1b. Links between the five (from every page I could fetch)
| From | To | How |
|---|---|---|
| home | console | every game button, "Sign in or start", games bar (`?from=home&visit=first&demo=tambola/bingo/luckydraw`) on 8 pages: GOOD, matches owner rule |
| home | housie | footer legal links (terms, privacy, refund-policy, dpa, subprocessors) on every page; home has NO own terms page (so Bingo F1) |
| home | bingo / luckydraw | only home /privacy -> bingo /privacy; no direct game-site links (correct) |
| console | housie, bingo, luckydraw | only /games/ "Open ..." buttons go to the game sites; bar links Housie + Bingo sites; Lucky Draw = coming soon (F3) |
| console | home | bar + help mail; no deep links |
| housie | console | "Log in" -> console (13 pages). But "Try a free game with 10 people" / "Free demo game" go to its own /zc?demo=1 (not console) |
| housie | bingo, home | bar to bingo; home only in footer/contact. NO link to luckydraw (old bar, F4) |
| bingo | console, housie, home | "Log in" -> console; bar to housie; /contact -> home /contact; legal -> home /terms (404, F1). No luckydraw link ("ask for it") |
| luckydraw | console, housie, bingo | "Log in" -> console; bar to the two others; no home link |
Own-door leftovers: all three game sites still link "Free demo game" to their own `/zc?demo=1` (or `/zc.html`) page; whether that now hands off to console is unchecked (needs a browser; the registers say 1.16.0/1.7.0/1.5.5 hand off). Console /?demo=tambola returns the normal 4.7 KB page (the demo is JS-read: unchecked).

## 2. HOME  home.corporatetambola.com (corporate-home, 2.5.0)
**What it is:** public shop-window for the three games; the only site open to search (robots allow, JSON-LD, llms.txt, sitemap).
**Completed (evidence):** 2.5.0 built, audited (PR16 head 2af5c10: two PASS 2 Dec; earlier FAIL on PR15 fixed), Live deploy 1953cc6f. 2.4.1 llms.txt; 2.2.1 hid three games, apex redirects (audits 27 and 30 Nov PASS). Language picker built, merged, switched OFF (pending 30 Nov).
**Working now (live):** / 200 (49 KB), /games 200, /how-it-works 200, /for-hr 200, /pricing 200, /privacy 200, /contact 200, /changes 200, /robots.txt 200, /sitemap.xml 200 (8 URLs, lastmod 22 Nov), /llms.txt 200, /version.json 200, /offline.html 308, /api/status/health 404, /api/telemetry 404, /terms 404, /refund-policy 404, /demo 404. Text: three games, free try for 10 people, prices (old list, F2), "paying in the console is not open yet", payee IT Services by Rajat Agarwal via Razorpay, no GST, phone [redacted phone], hello@corporatetambola.com, grievance/privacy section. Footer version v2.5.0.
**Pending/broken:** F1 (no /terms), F2 prices, F11 records, no telemetry route (A9), llms.txt blocked by AI-crawler rules in robots (owner decision), language picker off, `corporate-games-bar` shared source not updated.
**Release to-do:** (1) builder: add /terms (or move legal pages onto home) with the same text as Housie terms; 2 audits; deploy; (2) fix sitemap + records (builder); (3) telemetry route A9; (4) BOSS: update ops-register. **Owner:** decide AI-crawler allow and language switch-on.
**Commercial:** home takes no payment and no sign-in (by design); "Sign in or start" goes to console. Prices must follow G3. No Moneypenny chat on page (F-chat below).
**Integrations:** chat none; credits none directly (via console); API Hub none.
**Gaps:** home KNOWLEDGE/CHANGELOG stale (F11); version.json `pr:"pending"`.

## 3. CONSOLE  console.corporatetambola.com (corporate-console, 0.4.3)
**What it is:** the one door for all games: e-mail-code sign-in, My games, Create, Billing, Account; hand-off to each game by signed key (public key line at /auth/pubkey, 200).
**Completed:** 0.4.3 Built+Audited (2 PASS 1 Dec) + Live: `?demo=<game>` and `?game=&eid=` links honoured, public key route. 0.4.2 failure-notice mailbox; 0.4.1 three games only. PR12/13/14/15/16 records PASS.
**Working now:** / 200 (tiny shell: "needs JavaScript to sign in"), /games/ 200, /changes 200 (10 releases listed), /version.json 200, /robots.txt, /sitemap.xml (3 URLs), /llms.txt 200, /manifest 200, /api/me 200 `{"signedIn":false}`, /auth/pubkey 200, /gamesbar.js 200; /pay 503 not_open (by design); 404 JSON for /api/games, /api/live, /api/status/health, /api/console/capabilities, /api/telemetry, /billing, /create (these are in-app JS screens, not routes). Sign-in, create, billing screens: **unchecked** (need e-mail code and a browser).
**Pending/broken:** F3 header, F5 "20 people", F9 agree box, F6 payment screen not built, console 0.4.3 follow-ups (free-game links carry only demo=tambola, no link from result back to console, hand-typed address skips game-id check, publish step mentions payment for 10 people), shared `pack/zc-flow.js` edit must be copied from Housie or re-vendoring undoes it, bridge hardening A4.
**Release to-do:** A1 console 0.4.4 (header: three live games, icons to console routes; "up to 10"); A4 bridge fixes then re-vendor in three games; A8 payment screen; A9 telemetry; each = PR + 2 audits + deploy + records (builder / auditor / BOSS). Open console PRs #3-#10 to merge or close.
**Commercial:** sign-in works in design (not Proven); payment screen missing; invoice and refund text only on Housie/LD legal pages; support = hello@corporatetambola.com and phone. Flags: `PAY_VIA_CONSOLE` "0" in each game (`pages/wrangler.toml`), `CONSOLE_PUBKEYS` set in all three (health: `console_keys:true`). Owner must: type sign-in code for proof (G1), approve prices (G3), yes for money switch (G2), decide agree box (G8).
**Integrations:** Moneypenny credits: not wired (payment route closed). Chat: not embedded. API Hub: no manifest for console.
**Gaps:** KNOWLEDGE.md updated 1 Dec for 0.4.3 (good), CHANGELOG ok, version.json ok (full change list). ops-register row for 0.4.3 present.

## 4. HOUSIE / TAMBOLA  housie.corporatetambola.com (corporate-tambola, 1.16.0)
**What it is:** online tambola for companies in India (rupee prices, USD abroad), up to 3 tickets per player, via console since 1.16.0. Private from search by owner order (noindex, robots Disallow).
**Completed:** 1.15.0 India wording (2 PASS 1 Dec), 1.16.0 console path (2 PASS 2 Dec, PR47 head e198c0d), Live deploy f6211af7 (rb e871ec9d). 1.14.0 3-ticket game; 1.13.0 claim time. Memory: housie max 3 tickets.
**Working now (all 200 unless noted):** /, /pricing, /terms (37 KB), /privacy and /refund-policy and /dpa and /subprocessors (stubs saying "these words now live in one place: Terms", redirect to anchors), /legal, /legal-position, /trust (10 facts), /organizer-guide, /about, /contact, /partner, /ai-prompt, /zc (JS shell "Use the previous screens"), /demo ("Getting your demo ready", JS), /brochure.pdf (357 KB), /organizer-manual.pdf (853 KB), /manifest, /robots.txt, /llms.txt, /version.json, /api/status/health (ok, errors_last_hour 0), /api/console/capabilities (bridge 1 schema 2, free pack 10, 8 paid packs, INR+USD, `roles:true`, drafts limit 10). Old `.html` addresses all 308 to clean paths. 404: /sitemap.xml (by owner noindex), /changes, /guide, /api/telemetry, /ai/<bad key>. 
**Pending/broken:** F2, F4, F6, F8, F12; owner questions: game of 10 or fewer not marked free shows free in console but is held until paid; free try labelled DEMO GAME, 3 a day; Start a new game smallest size 100. Ticket-reset edge cases on old games. 12 open PRs.
**Release to-do:** builder: A2 bar to console (1.16.1) + own "Free demo" link to console; hide the 3 hidden games from the chooser; A6 small items; align pack/zc-flow with console; auditor: 2 audits; BOSS: records; owner: answer 3 questions, set price list (G3).
**Commercial:** live copy says "Payment is online by Razorpay... to IT Services by Rajat Agarwal" and the game site still has its own legal/refund pages, but the checkout is closed (health `free_only`). Refund/cancellation: "stays with you as credit" (refund-policy). Invoice: GST not applicable wording. No Moneypenny wording on page. Flags: `PAY_VIA_CONSOLE="0"`, `CONSOLE_PUBKEYS` set. Support: [redacted phone], WhatsApp, mail.
**Integrations:** chat none; credits none (route off); API Hub: Tambola manifest exists (status Testing, AI-work-link only), hub not deployed.
**Gaps:** version.json ok (release IST stamped), CHANGELOG 1.16.0 present but says "needs audit", `docs/KNOWLEDGE/` is a folder (not one KNOWLEDGE.md), KNOWLEDGE-MAP names a field not in code; releases.csv rows present.

## 5. BINGO  bingo.corporatetambola.com (corporate-bingo, 1.7.0)
**What it is:** online bingo for companies in the USA (US$ first, rupee in last column), via console since 1.7.0. Private from search (noindex).
**Completed:** 1.6.1 US pages (FAIL then PASS 1 Dec), 1.6.2 key limits (2 PASS 2 Dec, deploy f917c841), 1.7.0 console path with role invitations removed after four audit rounds (2 PASS 2 Dec, PR17), Live deploy 003dc1b8 (rb f917c841).
**Working now:** / 200 (57 KB), /about, /brochure, /contact, /guide, /how-it-works, /partner, /pricing all 200; /manifest 200; /zc 200 (JS shell; /zc.html 308); **/terms, /privacy, /refund-policy, /dpa, /subprocessors, /legal-position = 301 to a 404 (F1)**; /version.json, /api/status/health, /api/console/capabilities 200 (`roles:false`, free pack 10, same 8 packs in US$/INR); /robots.txt 200 (Disallow), /llms.txt 200, /sitemap.xml 404.
**Pending/broken:** F1 (HIGH), F2, F4, F10, no CI, PAY_VIA_CONSOLE not set in code default (payment-off rule dormant; live var is 0), "Festive offer: 50% off on every pack" banner on the page while the price table shows full list: **claim not backed by a price in the table, check with owner** (also on Lucky Draw), brochure.pdf not rebuilt, real US$ payment never tested.
**Release to-do:** builder: fix legal links (either own legal pages like Housie/LD, or home /terms exists); 1.7.1 bar to console; footer version; A7 leftovers; add CI; 2 audits; deploy; BOSS records. Owner: US$ price approval, Festive-offer wording.
**Commercial:** US$ list shown; payee line and Razorpay named; refund page unreachable (F1); no invoice sample seen; flags `PAY_VIA_CONSOLE` off. Not Proven: no US$ payment.
**Integrations:** chat none; credits none; API Hub: Bingo manifest (status Testing). 
**Gaps:** KNOWLEDGE.md and CHANGELOG current (1.7.0), version.json ok; releases.csv has 1.7.0; 10 stale open PRs (1.4.x test branches).

## 6. LUCKY DRAW  luckydraw.corporatetambola.com (corporate-luckydraw, 1.5.5)
**What it is:** company draw where everyone enters once with employee ID; winners picked from a public randomness beacon; free try for 10; via console (1.5.4+). Private from search.
**Completed:** 1.5.4 console accept (2 PASS 1 Dec), 1.5.5 tighter key limits (2 PASS 2 Dec, deploy 9e527f20, rb f8272f42). Home 2.5.0 removed "Coming soon". Free try via console is Live but **not Proven** (owner test asked).
**Working now:** / 200 (49 KB), /about, /brochure, /contact, /dpa, /guide, /how-it-works, /legal-position, /partner, /pricing, /privacy, /refund-policy, /subprocessors, /terms all 200 with own legal text (terms 43 KB); /zc 200; /version.json, /api/status/health, /api/console/capabilities 200 (`options: startOptions auto/manual, idInvite:true`); robots Disallow, llms.txt 200, sitemap 404.
**Pending/broken:** F2, F3 (bar "coming soon"), F4, F8, one-game key works account-wide (A5), "Festive offer 50%" banner, old hidden-game links, Lucky Draw not in Housie bar.
**Release to-do:** builder: A5 port `scopedKeyMayCall`; 1.5.6 bar; tidy chooser; auditors x2; BOSS records; owner: walk free draw journey (create, publish, join, draw) with e-mail code.
**Commercial:** same price list, same Razorpay/IT Services wording; checkout closed; legal pages complete (best of the three). 
**Integrations:** chat none; credits none; API Hub: no manifest (hub has none for Lucky Draw).
**Gaps:** CHANGELOG and docs/KNOWLEDGE.md current (1.5.5); 4 old PRs open (#1 runner, #4 docs, #5 notify, #6 mark); default branch is not named `main`/`master` in the local clone.

## 7. Moneypenny chat / credits / API Hub (all five sites depend on these)
| Piece | Built | Audited | Live | Wired into games | Proven |
|---|---|---|---|---|---|
| Moneypenny Credits (repo moneypenny, last merge PR7 27 Nov: real FX, 24 h max age) | yes | yes (earlier) | service answers: `/health` 200 but `rail.ok:false`, `fx.state:none`; other routes 401 signed-only | NO: all games have payment off (503) and no credits call | no |
| Moneypenny Chat (code in marketing-ledger/moneypenny-chat, 20+ audit rounds; repo moneypenny-chat has 1 commit + open PR #1) | yes | yes (2 PASS, Worker v1.0.0 deployed 21 Nov by BOSS) | Worker `moneypenny-chat.raajat-agarwal.workers.dev` answers 405 to GET (alive) | NO: none of the five sites loads the widget (its own deploy note: "no product page embeds the widget yet") | no |
| API Hub (repo api-hub, last commit 16 Nov) | yes | 4 rounds | not deployed (owner decisions pending: name, 2nd product, deploy go) | n/a | no |
Hub manifests exist for tambola, bingo, tictactoe, snakes, luck; none for luckydraw or console.

## 8. Shared repos and the rest, briefly
| Item | State |
|---|---|
| corporate-game-core | last commit 14 Nov (docs); no open PRs; older shared legal text 0.9.8 |
| corporate-games-site | last commit 14 Nov; 1 open PR (Mark 139); live address unchecked (games.* redirects to home) |
| Tic Tac Toe tictactoe.* 1.3.2, Snakes snakes.* 1.3.1, Luck by Chance luck.* 1.5.6 | all 200, "Coming soon" page, hidden by owner; version.json present; decision A10 open |
| corporatetambola.com / www | 308 to home (Live); tambola.* NXDOMAIN; moneypenny.* signed API only |
| Records | releases.csv and audits.csv current to 2 Dec for all five; products.csv and websites.csv still show old versions (home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.1, luckydraw 1.5.3): update |

## 9. Gates only the owner can open (copy of MASTER-PLAN G1-G9, relevant ones)
G1 e-mail code to walk sign-in/create/join/draw; G2 yes to switch money on (after Rs 1 and US$ test); G3 prices (F2); G4 who invoices console payments, PayPal?; G8 legal text sign-off and agree box; plus two new: Festive-offer wording, decide whether Bingo legal moves to home.

## 10. Summary
| Site | Release % | Commercial % | Note |
|---|---|---|---|
| home | 85 | 20 | needs /terms, records; no payment by design |
| console | 70 | 15 | header, payment screen, bridge fixes |
| housie | 85 | 20 | bar, hidden-game list, small items |
| bingo | 75 | 15 | legal dead links (F1), US leftovers, no CI |
| luckydraw | 85 | 20 | key scope, bar, journey proof |
(Rough judgement by me from the evidence above, not a measured number. Commercial is low because payment, credits, chat and invoices are not live and nothing is Proven.)

**Top 5 next actions**
1. Fix Bingo legal links (F1): give home a /terms page or restore Bingo's own legal pages; then deploy (builder, 2 audits, BOSS).
2. Owner: settle the price list (F2: 23 Nov three cups vs live 8 packs vs PR39) and the Festive 50% wording, then update home, three games and capabilities together.
3. Console 0.4.4 (F3, F5): three live games in header, icons and /games/ buttons into console, "10 people"; then game-site bars (Housie 1.16.1, Bingo 1.7.1, LD 1.5.6) and hide the other three games from the choosers.
4. Owner e-mail-code sitting (G1): walk one free journey per game (create, publish, join, play, result) to turn Live into Proven; BOSS records evidence.
5. Build and audit the console payment screen (A8) with Moneypenny credits (rail must be ok:true first, F7), keep PAY_VIA_CONSOLE off until owner yes (G2); then embed Moneypenny Chat and register Lucky Draw and console in API Hub.
