# Register audit A - priority-1 step register (5 Dec 2026)

Auditor A, independent (no REGISTER-AUDIT-B-* file was read). Input: `checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv` (1,740 rows). Register not edited. Non-real smoke test: no payment, no Razorpay, no mail, no deploy, no live game created, no setting changed.

## Method
- Live state read from /version.json on 5 Dec: home 2.6.3 bbdc210, console 0.4.6 cdb136b, Housie 1.17.3 3a9d3d0, Bingo 1.8.1 d4b7c35, Lucky Draw 1.6.1 89bc424, Moneypenny paid path 0.4.1 f5b33ea (mnp-paid-path).
- Code read at those live commits (own detached worktrees for Housie and console); not-live branches (housie-1.17.4-occasions, console-cancel-credit, home-2.6.4-refund-words, mnp-returned-credit-365) read with git show/grep only.
- Every test file of the repos run at the live commit, one file at a time, `bun test --isolate` (RAM-guarded):
  - console: 85 files, 1,098 pass, 3 fail (release-0-4-6 stale "not deployed" expectation; seo + sitemap-content lastmod); smoke-pay timed out (needs network).
  - Housie: 309 files, 4,633 pass, 17 fail, 2 timeouts (worker.test.ts, web pages.test.ts). Most fails are 5-s timeouts on this laptop or CRLF/date drift (checkin and ai-privacy pass with --timeout 60000); real ones: owner-test-free (test accounts expired 1 Dec), rehearsal mail subject now starts with the १३९ line.
  - Bingo: 175 files, 2,398 pass, 1 fail (ai-mail), 1 timeout (web pages.test.ts).
  - Lucky Draw: 172 files, 2,316 pass, 9 fail (6 Windows CRLF/path drift; real: rupee-sign + you-voice on code comments, brochure.pdf not rebuilt).
  - Moneypenny: node --test 398 tests, 397 pass, 1 fail (RS3 rupee guard: CHANGELOG.md:8 "Rs 1").
  - home: build OK (11 pages); its Playwright suite was not run (browser + RAM); dist + live GETs used instead.
- Live read-only GETs (desktop + mobile UA) on all five sites, /api/payments/status of each game, Moneypenny /health. One read-only D1 count (game_record = 2,883 rows).
- Rows needing a live game or browser walk are PARTIAL with the code path checked; rows needing a real payment are NEEDS-MONEY.
- New rows: ids A-NEW-XXNN (XX = work chunk 01-13), unique, 4 digits.

## Summary by area (register rows)

| area | PASS | FAIL | PARTIAL | NEEDS-MONEY | NEEDS-OWNER | NOT-APPLICABLE | total | new rows |
|---|---|---|---|---|---|---|---|---|
| housie | 274 | 27 | 38 | 5 | 13 | 50 | 407 | 22 |
| bingo | 110 | 23 | 13 | 0 | 8 | 4 | 158 | 8 |
| rules | 34 | 52 | 23 | 5 | 0 | 33 | 147 | 10 |
| modes | 99 | 6 | 29 | 7 | 5 | 0 | 146 | 15 |
| console | 50 | 20 | 19 | 1 | 2 | 18 | 110 | 11 |
| audit | 91 | 1 | 3 | 0 | 1 | 0 | 96 | 0 |
| luckydraw | 65 | 8 | 7 | 1 | 3 | 10 | 94 | 11 |
| home | 38 | 20 | 10 | 0 | 5 | 18 | 91 | 5 |
| claims | 54 | 10 | 14 | 0 | 6 | 1 | 85 | 10 |
| moneypenny | 17 | 11 | 15 | 1 | 13 | 12 | 69 | 9 |
| testing | 42 | 7 | 13 | 0 | 1 | 2 | 65 | 0 |
| ticket | 35 | 7 | 17 | 0 | 0 | 4 | 63 | 9 |
| razorpay | 6 | 12 | 12 | 3 | 5 | 7 | 45 | 1 |
| sneha | 22 | 0 | 13 | 0 | 1 | 7 | 43 | 0 |
| itservices | 25 | 3 | 7 | 1 | 1 | 5 | 42 | 2 |
| unique-link | 23 | 6 | 4 | 0 | 0 | 0 | 33 | 4 |
| breaks | 11 | 0 | 14 | 0 | 0 | 0 | 25 | 5 |
| card | 12 | 0 | 5 | 1 | 1 | 2 | 21 | 0 |
| **all** | **1008** | **213** | **256** | **25** | **65** | **173** | **1740** | **127** |

New rows by verdict: PASS 80, FAIL 41, PARTIAL 5, NEEDS-OWNER 1. New-row areas: bingo 8, breaks 5, claims 10, console 11, games 1, health 2, home 5, housie 22, itservices 2, legal 1, luckydraw 11, modes 15, moneypenny 9, razorpay 1, refund 1, rules 10, ticket 9, unique-link 4

## FAIL list (254 rows: High 30, Medium 74, Low 150)

Root causes behind the High rows (1-4 re-confirmed by the lead himself with live GETs and code reads; 5 from the Bingo worker code read):
1. **Game sites still take money themselves.** Housie, Bingo and Lucky Draw live have `PAY_VIA_CONSOLE = "0"`; `/api/payments/status` on all three returns `mode:"razorpay", siteMode:"LIVE"`; `pay.ts placeOrder` (hs apps/edge/src/pay.ts:72-85) tries IT Services and, if refused/unreachable, opens the order straight with Razorpay - a direct Razorpay fallback outside console -> Moneypenny. Not exercised (would need money).
2. **Housie own sign-up still live**: the main button on live housie.corporatetambola.com (index.html #payBtn) runs live site.js openCheckout() ("Your order" sheet) and openLogin() ("Sign in or create your account", POST /api/start, worker.ts:1104) on the game site itself, against "every game only through the console".
3. **Cancellation credit**: live console 0.4.6 never returns credit for a cancelled paid game; live Moneypenny reinstated credit ends at max(old end, cancel + 30 days) (mnp041 src/spend.js:289), not end of day 365 after cancellation; games count 365 days from the payment date. Fixes only on not-live branches.
4. **Moneypenny repo config**: wrangler.toml:5 `workers_dev = false` while console wrangler.toml:18 and IT Services call moneypenny.raajat-agarwal.workers.dev - the next deploy from the repo would cut the chain.
5. **Bingo report rule** (PDF to organizer + Hosts within 3 h, retries 24/36/72 h) not built.
Also found by the lead: Moneypenny /health now returns `ok:false` (fx stale since 4 Dec 10:46Z; rail ok).

| step_id | area | severity | problem | reproduction / evidence |
|---|---|---|---|---|
| A-NEW-0402 | bingo | High | High. Own Razorpay checkout path is open on live outside console->Moneypenny->IT Services. Not exercised (no money). | GET /pay 200 'Publish and pay ... Secure payment', /paylink 200, /paytest 200; GET /api/payments/status {mode:'razorpay',siteMode:'LIVE',freeLaunch:false}; GET /api/org/credit 403 (not 410). console-origin.ts:2 + console... |
| S0357 | bingo | High | High. With the flag at '0' payment is NOT 'allowed only when exactly 1': Bingo's own Razorpay checkout path stays open on live, outside the console->Moneypenny chain. Not exercised... | Console side OK: console-pay.ts:46 consolePayOff = PAY_VIA_CONSOLE !== '1'; live /api/status/health free_only:true; apps/edge/test/console-pay-off.test.ts 1 pass 0 fail (auditor A run 5 Dec @ live d4b7c35). BUT legacy ow... |
| S0394 | bingo | High | High. Owner rule (PDF to organizer + hosts within 3 h, retries 24/36/72 h) is not built. | apps/edge/src/lifecycle.ts:31-33 REPORT_AFTER_MS 3 min, REPORT_LINK_MS 19 h; :242-243 one mail with a link to the game's contact e-mail; no PDF attachment (attachments []), no hosts, no 24/36/72 h retries. |
| S0426 | bingo | High | High. Same as S0394: conflict not resolved; owner rule not built. | lifecycle.ts:31-33,242-243,253: link mail to the game contact only, 3 min after end, link 19 h, PDF built in the browser. |
| S1699 | bingo | High | High. Same as S0394/S0426; actual 4 Dec mail not seen. | lifecycle.ts:242-253: a link mail, not a PDF, to the contact e-mail only. |
| A-NEW-0101 | housie | High | Housie own checkout is switched on in code and live config; PAY_VIA_CONSOLE="0" only stops the CONSOLE taking money, not Housie. Not exercised with a real payment (no money). If an... | apps/web/public/zc.js makeRealBlock() (free game: chips 'Up to N people' -> href /pay.html?e=..&pack=..), pack/zc-flow.js:205,895 payLink = origin + '/pay.html?e=' ('Pay now'); apps/edge/src/pay.ts:593-624 POST /api/chec... |
| S0201 | housie | High | Entry part holds (all public links go to the console, no own sign-in link); the no-own-checkout part does not: Housie own checkout is live-configured and reachable from its organiz... | apps/web/test/console-free-path.test.ts: 5 pass 0 fail (auditor A run 5 Dec @ live 3a9d3d0); apps/web/test/games-standard-1-17-0.test.ts: 28 pass 0 fail (auditor A run 5 Dec @ live 3a9d3d0); live GET https://housie.corpo... |
| A-NEW-1001 | luckydraw | High | High; same root as S0575; not POSTed | GET https://luckydraw.corporatetambola.com/pay.html 200 (desktop and Android UA), CSP allows checkout.razorpay.com; /api/payments/status mode razorpay siteMode LIVE; corporate-luckydraw@89bc424 pay.ts:443-448 /api/checko... |
| S0575 | luckydraw | High | old pay routes are NOT refused on live: a signed-in organizer of a >10 draft can reach the game's own Razorpay checkout, bypassing console -> Moneypenny (owner rule). Not POSTed (n... | GET https://luckydraw.corporatetambola.com/api/payments/status = mode razorpay, siteMode LIVE, freeLaunch false; /pay.html /paylink.html /paytest.html 200; /pay.html CSP script-src+frame-src allow checkout.razorpay.com; ... |
| A-NEW-1201 | moneypenny | High | High: the next wrangler deploy from the repo turns workers.dev off and cuts console->Moneypenny and IT Services->Moneypenny | Moneypenny f5b33ea wrangler.toml:5 workers_dev = false; console cdb136b wrangler.toml:18 MNP_URL=https://moneypenny.raajat-agarwal.workers.dev; IT Services MNP_BASE_URL switched to workers.dev (NOW.md:225); live workers.... |
| A-NEW-1205 | moneypenny | High | High: fix on branch mnp-returned-credit-365 only | Moneypenny f5b33ea spend.js:289-290 expires = max(p.expires_at (day 365), now + 30 d (day 330)) = day 365: only 65 days after cancellation |
| A-NEW-1206 | moneypenny | High | High: same root as A-NEW-1205 | spend.js:289-290: max(day 365, day 350+30) = day 380, i.e. 30 days after cancellation; settings.js:29 reinstate_min_days def 30 |
| S1721 | moneypenny | High | High: on live a cancelled console-paid game returns no credit at all; and if returned, it would not last 365 days from cancellation | Moneypenny f5b33ea src/spend.js:263-296 refundOrder: only captured orders (409 hold_not_captured otherwise); returned lot expires = max(old lot expiry, now + reinstate_min_days) with reinstate_min_days default 30 (settin... |
| S1739 | moneypenny | High | High: live rule = max(old end, cancel+30 d); owner rule = end of day 365 after cancellation; fix only on branch mnp-returned-credit-365 (55bd0c8) | Moneypenny f5b33ea src/spend.js:263-296 refundOrder: only captured orders (409 hold_not_captured otherwise); returned lot expires = max(old lot expiry, now + reinstate_min_days) with reinstate_min_days default 30 (settin... |
| A-NEW-1203 | razorpay | High | High: direct Razorpay fallback is deployed and armed (keys present, mode razorpay) | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0228 | razorpay | High | High: Housie live still has its own checkout with a direct Razorpay fallback; games do not call only Moneypenny | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0317 | razorpay | High | High: conflict still open on live 1.17.3; pay-on (1.17.1 bfa4aa8 / 1.17.4) not live | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0352 | razorpay | High | High: Bingo live 1.8.1 flag 0, own checkout + direct Razorpay fallback still deployed | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0428 | razorpay | High | High: same root cause as S0352; owner/BOSS plan is the Bingo pay switch, not yet live | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0527 | razorpay | High | High: games still carry Razorpay checkout code and keys (mode razorpay) on live; stored FAIL correct | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S0528 | razorpay | High | High (same root): console->Moneypenny->IT Services->Razorpay chain exists and is adapter-based, but the games still bypass it; console billing.js:8 hard-codes payee text | console cdb136b functions/_lib/pay-core.ts:1 'talks ONLY to Moneypenny; never calls IT Services or Razorpay'; wrangler.toml:18 MNP_URL=moneypenny.raajat-agarwal.workers.dev, :19 PAY_VIA_MONEYPENNY=1; tests pay-core 29/0,... |
| S0602 | razorpay | High | High (same root as S0228): Moneypenny path is ITS+Razorpay only, but games still have their own path | Moneypenny f5b33ea src/itservices-rail.js (createOrder -> IT Services /api/pay/credit-order, verify -> /api/pay/credit-verify), no api/checkout.razorpay in src; wrangler.toml:15-16 ITS_BASE_URL/ITS_SITE; node --test 397/... |
| S1005 | razorpay | High | High: 'own Razorpay checkout in games' still true on live | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S1167 | razorpay | High | High (same root): products do not all charge via Moneypenny; US$ not possible via console | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S1192 | razorpay | High | High (same root): Razorpay is the only gateway, but on games it is reachable without Moneypenny | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| A-NEW-0601 | rules | High | High; owner rule every game only through console | live GET 5 Dec https://housie.corporatetambola.com/ #payBtn visible; site.js openCheckout -> FREE.on -> openFree sheet "Your email / Create my game" -> POST /api/start makes an organizer account (hs apps/edge/src/worker.... |
| A-NEW-0602 | rules | High | High; same root as A-NEW-0601 | live GET 5 Dec mobile UA: https://housie.corporatetambola.com/ 200, same <button id="payBtn">Create your Corporate Housie (Tambola) (same site.js) |
| S0456 | rules | High | High: breaks owner rule every game only through console (housie own sign-up live) | live GET 5 Dec https://housie.corporatetambola.com/ "Create your Corporate Housie (Tambola)" (#payBtn, visible) -> site.js openFree sheet "Your email / Create my game" -> POST /api/start creates an organizer account on t... |
| S0631 | rules | High | High; same as S0456 | live GET 5 Dec housie / CTA opens own sign-up (site.js openFree -> POST /api/start, hs worker.ts:1104); LD id-invite-pages.test fails |
| S1629 | rules | High | High; same as S0456 | mem:games-console-only-gate-2026-12-01 exists; housie / own sign-up live (site.js openFree -> /api/start) |
| A-NEW-0401 | bingo | Medium | Medium. Own sign-in still reachable live; owner-gated flag (B7). | GET https://bingo.corporatetambola.com/signin = 200 'Sign in / Corporate Bingo' (signin.html 308 -> /signin); bgqm apps/edge/src/console-pay.ts:252-255 loginGate returns null unless LOGIN_VIA_CONSOLE='1'; flag absent in ... |
| A-NEW-0405 | bingo | Medium | Medium. Differs from the owner rule; dormant on live while paid path is off via console, but legacy pay path is open (A-NEW-0402). | bgqm apps/edge/src/cancel.ts:4 'CREDIT for the account, valid 365 days from the date of the original payment'; cancel.ts:15,59 window from payment (fallback cancelled_ms+365d only when no payment window); credit kept in ... |
| S0326 | bingo | Medium | Medium. The game site still serves its own sign-in and own pay pages on live; both gates are off by flag (see B7, B32). Site buttons do go to the console. | Live GET https://bingo.corporatetambola.com/signin = 200 'Sign in / Corporate Bingo'; /pay = 200 'Publish and pay ... Secure payment'; /paylink, /paytest = 200; /api/auth/config has no loginAt. bgqm:apps/edge/src/console... |
| S0327 | bingo | Medium | Medium. 'One login (home)' not true on live while the game keeps its own sign-in; same root cause as S0326. | Adapter OK: apps/edge/test/console-bingo.test.ts 26 pass 0 fail (auditor A run 5 Dec @ live d4b7c35); GET /api/console/capabilities 200 (bridge schema 2). But own sign-in /signin 200 and own Razorpay pay page /pay 200 st... |
| S0361 | bingo | Medium | Medium. Owner rule (5 Dec): refund = Moneypenny games credit, 365 days from the CANCELLATION date. Bingo counts from payment date and keeps its own credit. | apps/edge/src/cancel.ts:4,15 credit valid 365 days 'from the date of the original payment'; credit kept in Bingo's own credit (credit.ts), not Moneypenny. apps/edge/test/credit.test.ts 29 pass 0 fail (auditor A run 5 Dec... |
| S0388 | bingo | Medium | Medium. Rule says nobody can add/change/remove a winner (docs/BINGO_GAME.md:36), but live code lets the Organizer/Host change or remove a winner. Conflict X5; owner must pick one r... | apps/edge/src/worker.ts:780 HOST_ACTIONS includes 'override'; worker.ts:2093 POST override allowed for organizer (master), Host or platform; winners.ts:165-179 overridePrize deletes the prize row and gives it to another ... |
| S0396 | bingo | Medium | Medium. Owner rule: no per-participant rows in the report. Also clashes with ID-only joining (no name/mobile collected for new games). | lifecycle.ts:252 mail says the report holds 'the name and mobile number of every participant'; lifecycle.ts:258 winners record keeps name and mobile 365 days. |
| A-NEW-0901 | claims | Medium | Medium: pages promise paying is open while all three live games refuse payment (no money moves; console shows "payment not available"). Turning games on = owner money switch (Gate ... | home /version.json change 2.6.3-01 "Paying is now open ... Bigger games are paid in the console"; console 0.4.6 "The pay step now opens here"; but GET /api/status/health on housie, bingo, luckydraw (desktop+mobile) -> pa... |
| S0377 | claims | Medium | claim pause is OFF on live Bingo 1.8.1 | bgqm:pages/wrangler.toml has no CLAIM_HOLD (git grep empty); apps/edge/src/claimhold.ts:14 off unless '1'@d4b7c35 |
| S0421 | claims | Medium | X1 not resolved: owner order 'ALL Tambola features incl. claim hold/pause' still not on live Bingo; Terms 9.3 vs 'must press' conflict also open | bgqm:pages/wrangler.toml no CLAIM_HOLD@d4b7c35 |
| S0438 | claims | Medium | still true: claim pause never ran on Bingo; conflict unresolved (same root as S0377) | bgqm:pages/wrangler.toml no CLAIM_HOLD -> no chold rows can be written@d4b7c35 |
| S1435 | claims | Medium | Housie auto-call modes now PASS (queued claims, ends 2.4 s after last decision, claimhold.ts:30-43); not on Bingo, not in Housie host-call modes | hs:pages/wrangler.toml:28 CLAIM_HOLD="1"; @3a9d3d0apps/edge/test/claim-hold-modes-1-17-3.test.ts: 17 pass 0 fail (auditor A run 5 Dec @ live commit); apps/edge/test/claim-hold.test.ts: 7 pass 0 fail (auditor A run 5 Dec ... |
| S1697 | claims | Medium | pause cannot appear on Bingo phones; run not done | bgqm:pages/wrangler.toml no CLAIM_HOLD@d4b7c35 |
| S0177 | console | Medium | Housie 1.17.1 pay-on (PAY_VIA_CONSOLE=1) never deployed; a paid Housie game cannot be paid through the console today. | GET housie.corporatetambola.com/api/status/health: pay_via_console:false, free_only:true; /version.json 1.17.3 (3a9d3d0); NOW.md ~10:40 block 'Housie live 1.17.3 has no pay-on' |
| S1146 | console | Medium | Half fixed: still no one can pay for a game today (game switches off, Housie pay-on not deployed). | Console side now open: corporate-console@cdb136b wrangler.toml:19 PAY_VIA_MONEYPENNY="1", live GET /pay/quote answers 'Please sign in...' (not 503). Game side: GET /api/status/health on housie, bingo, luckydraw = pay_via... |
| S1173 | console | Medium | Rule broken for the console 0.4.6 deploy: the money-chain URL change was deployed without 2 audits on the exact commit (owner said deploy; tests 45/45 only). | GATES.md Gate A ('a new commit = both audits again') + Gate D.1; console 0.4.6 audits.csv:201-202 on 8a8f551 only, deployed cdb136b (6712ffc changed MNP_URL, the payment endpoint) - releases.csv:113 |
| A-NEW-0801 | home | Medium | Medium; fixed on home-2.6.4-refund-words 0fa987e (not live) | GET https://home.corporatetambola.com/terms (desktop+mobile UA) "A cancelled paid game stays with the game as credit for 365 days." home263 bbdc210 terms.html:38 |
| S1354 | home | Medium | owner rule: Moneypenny games credit, 365 days from cancellation, ends end of day 365, only for complete payment; fixed on branch home-2.6.4-refund-words 0fa987e, not live | GET https://home.corporatetambola.com/terms: "A cancelled paid game stays with the game as credit for 365 days." (home263 bbdc210 terms.html:38) |
| A-NEW-0202 | housie | Medium | Medium: same root as S0951 | hs@3a9d3d0 console-adapter.ts:190-198 holds and restarts after payment, but payInfo item=null (:170) and markPaid refuses (:175) while pages/wrangler.toml:26 PAY_VIA_CONSOLE="0": the hold can never be lifted by paying |
| A-NEW-0203 | housie | Medium | Medium; same root as S1347/S1348 | hs@3a9d3d0 lifecycle.ts:317 sends only to the organizer e-mail (Hosts get nothing; Co-hosts correctly nothing); report-layout.ts:221 lists everyone with name and mobile |
| A-NEW-0205 | housie | Medium | Medium; same root as S0966 (Resume/Start permutation) | cs@cdb136b public/screens/control.js:40-46 offers Pause/Resume/Start; public/core/api.js:141 POST <housie>/api/console/control; hs@3a9d3d0 has no such route -> 404 not-on-console |
| A-NEW-0301 | housie | Medium | Medium: tick box breaks the no-tick rule; also check tone of "You are cancelling the game" warning | apps/web/public/zc.js (live h_zc_js, 2 hits): 2nd confirmation shows <input type="checkbox" id="cancelagree"> "I understand that cancelling cannot be undone" and a red warning panel; same on 1.17.4 branch |
| S0235 | housie | Medium | No money-back holds, but owner rule (5 Dec): Moneypenny games credit, 365 days FROM THE CANCELLATION DATE; live text counts from the payment date | live GET https://housie.corporatetambola.com/terms 2.3: 'stays with the game as credit for 365 days rather than being refunded ... within the same 365 days from the date of payment'; home: 'valid for 365 days'; Moneypenn... |
| S0313 | housie | Medium | Mail sentence still contradicts the organizer Change winner and the Host override on live 1.17.3 | apps/edge/src/lifecycle.ts:339 report mail: 'You cannot choose or change a winner or a number, and neither can the service.'; apps/edge/src/releases.json: 'Change winner button lets them give a prize to one of the ticket... |
| S0951 | housie | Medium | Medium, still open: a Housie game over 10 people cannot be paid on live, so it stays held; branch housie-1.17.4-occasions sets PAY_VIA_CONSOLE="1", not live | hs@3a9d3d0:pages/wrangler.toml:26 PAY_VIA_CONSOLE = "0"; console-adapter.ts:170 payInfo item=null and :175 markPaid refuses "does not take payment through the console yet"; live console 0.4.6 + home 2.6.3 say paying is o... |
| S0966 | housie | Medium | Medium: Pause/Resume buttons do nothing for Housie; still open | cs@cdb136b config/games.json tambola pause.by organizer/host -> public/screens/control.js:46 shows Pause; public/core/api.js:141 POSTs /api/console/control; hs@3a9d3d0 has no /api/console/control (console-adapter.ts:152 ... |
| S1347 | housie | Medium | Medium: Hosts get no report | hs@3a9d3d0:apps/edge/src/lifecycle.ts:317 sendReportMail(env, email, ...) to the organizer e-mail only; no Host recipient; Housie never calls console /report/submit (cs functions/_lib/report-core.ts:2 sends to all Organi... |
| S1348 | housie | Medium | Medium: rule says no per-participant rows; console report (cs report-pdf.test.ts 8 pass) follows the rule but Housie does not use it | hs@3a9d3d0:apps/edge/src/report-layout.ts:157 and 221-225 section "6. Everyone, with name and mobile number" (per-participant rows) in the PDF built by apps/web/public/report.js:34 |
| S1357 | housie | Medium | Medium, same root as S1369 | live /terms 2.1 one payment one game, 2.4 double charge refunded in full, test payment not returned: present; BUT 2.3 credit "within the same 365 days from the date of payment", no Moneypenny (owner rule: Moneypenny game... |
| S1369 | housie | Medium | Medium: term contradicts owner refund rule (console 0.4.7 cancel-credit in progress, not live) | live /terms 2.3 and hs@3a9d3d0:apps/edge/src/credit.ts:2 credit counted "from the date of the original payment", kept by the game itself; owner rule: Moneypenny games credit 365 days from the cancellation date; same text... |
| S0611 | itservices | Medium | Medium: 'no refund' wording still there, and 365 days counted from payment, not from cancellation (owner rule 5 Dec) | live GET itservices-rajat-agarwal.pages.dev/refund (5 Dec): 'there is no refund after payment', table 'No refund'; '2.5 Cancelling a paid order ... credit ... within the same 365 days from the date of payment' |
| A-NEW-1002 | luckydraw | Medium | Medium; Co-host is checked (worker.ts:1209,1710), Host is not | corporate-luckydraw@89bc424 worker.ts:795 can() has no a.eid check; bridge.ts:145,188 mint keys with eid |
| A-NEW-1004 | luckydraw | Medium | Medium; live LD still on its own credit path; owner rule needs console 0.4.7 + Moneypenny 365 (not live) | corporate-luckydraw@89bc424 apps/edge/src/credit.ts:2-3,37 credit counted from the ORIGINAL PAYMENT date and held by the game site; cancel.ts:4; cancel.test.ts 27 pass, credit.test.ts 26 pass (tests pin the old rule) |
| S0568 | luckydraw | Medium | a Host key tied to one game passes can() for every game of that org; Housie has scopedKeyMayCall; still open (pending.csv:272) | corporate-luckydraw@89bc424 apps/edge/src/worker.ts:795 can() checks org and kind only, never a.eid; bridge.ts:82 keyFitsGame used only inside /api/console/* (bridge.ts:116); no scopedKeyMayCall in LD (git grep 0 hits); ... |
| S0965 | luckydraw | Medium | Medium; pending.csv:272 OPEN | same as S0568: worker.ts:795 can() ignores a.eid; no scopedKeyMayCall in LD @89bc424 |
| S0967 | luckydraw | Medium | Lucky Draw part closed by design (no invite mail); Housie part still uncapped (only a console step per invite) | hs@3a9d3d0 apps/edge/src/console-bridge/bridge.ts invite op (around :200-208) has no count/rate cap, console-adapter.ts:156-160 sends a real mail per invite; LD@89bc424 console-adapter.ts:143 sendRoleInvite is a no-op an... |
| A-NEW-0515 | modes | Medium | Medium: live rule differs from the 5 Dec owner ruling (from cancellation date, Moneypenny credit); console-paid path on h1174 80e7a39 / mnp-returned-credit-365 not live | hs@3a9d3d0 apps/edge/src/credit.ts:2-3,36 and cancel.ts:4 (credit counted from the date of the ORIGINAL PAYMENT, Housie-own credit); same text on h1174 branch credit.ts:2-3 |
| S0066 | modes | Medium | C4 still open on live: organizer gets a link, not a PDF. Same mail for every mode. Severity Medium | hs@3a9d3d0 apps/edge/src/report-email.ts:1-2,16 (branded HTML e-mail with a link to the report; no attachment code anywhere in report-email.ts) and apps/edge/src/ai-functions.ts 'report' entry ('e-mailed ... opens for 19... |
| S0100 | modes | Medium | C4 still open on live: organizer gets a link, not a PDF. Same mail for every mode. Severity Medium | hs@3a9d3d0 apps/edge/src/report-email.ts:1-2,16 (branded HTML e-mail with a link to the report; no attachment code anywhere in report-email.ts) and apps/edge/src/ai-functions.ts 'report' entry ('e-mailed ... opens for 19... |
| S0134 | modes | Medium | C4 still open on live: organizer gets a link, not a PDF. Same mail for every mode. Severity Medium | hs@3a9d3d0 apps/edge/src/report-email.ts:1-2,16 (branded HTML e-mail with a link to the report; no attachment code anywhere in report-email.ts) and apps/edge/src/ai-functions.ts 'report' entry ('e-mailed ... opens for 19... |
| S0168 | modes | Medium | C4 still open on live: organizer gets a link, not a PDF. Same mail for every mode. Severity Medium | hs@3a9d3d0 apps/edge/src/report-email.ts:1-2,16 (branded HTML e-mail with a link to the report; no attachment code anywhere in report-email.ts) and apps/edge/src/ai-functions.ts 'report' entry ('e-mailed ... opens for 19... |
| S1290 | modes | Medium | row claims LIVE for Tambola AND Bingo; Bingo has auto start + auto calls only (see S0427/S1694-96, waived for Bingo 1.5.0 only). Severity Medium (owner may waive) | Tambola part holds: hs@3a9d3d0 zc-flow-tambola.js:124-125 (live GET has both questions), modes.ts:25-28 (host calls max 1,000), worker.ts:1626 (cap up to 100,000). Bingo part not built: bgqm@d4b7c35 docs/BINGO_GAME.md:15... |
| A-NEW-1202 | moneypenny | Medium | Medium: health ok:false on live since fx as_of 4 Dec 10:46Z; packs still sell at fixed price, non-pack INR orders paused | live GET moneypenny.corporatetambola.com/health and moneypenny.raajat-agarwal.workers.dev/health 5 Dec = {ok:false, db:true, rail:{ok:true}, fx:{state:stale, as_of 2026-12-04T10:46:27Z}}; tests F1-3 (pack keeps price whe... |
| A-NEW-1204 | moneypenny | Medium | Medium: paid games cannot go through the console on any live game; only the game-site side door can take money | hs console-adapter.ts:207-208 payOff (PAY_VIA_CONSOLE written and not '1' = nothing payable, paid notice refused); live /api/status/health on all 3: go_live.pay_via_console:false, free_only:true; NOW.md:233 |
| S0606 | moneypenny | Medium | Medium: key_hash still exposed; rotation at the ledger not evidenced (outside games, but central payment ledger) | gh: FChecklist/townhall-records is PUBLIC and docs/payments/0013_townhall_site.sql exists on its default branch (5 Dec) |
| S1009 | moneypenny | Medium | Medium: same as S0606/S1016 | gh: townhall-records PUBLIC, docs/payments/0013_townhall_site.sql present |
| S1016 | moneypenny | Medium | Medium: key_hash visible; ledger rotation not evidenced | gh: townhall-records PUBLIC; docs/payments/0013_townhall_site.sql present on default branch townhall-items-2026-11-02 |
| S1720 | moneypenny | Medium | Medium: a real INR paid Housie game through the console cannot complete on live 1.17.3; real-money leg also NEEDS-MONEY | hs console-adapter.ts:207-208 payOff when PAY_VIA_CONSOLE written and not '1' (live "0"): nothing payable, paid notice refused; live health go_live.free_only:true; NOW.md:233 |
| S1726 | moneypenny | Medium | Medium: outbox/reconcile not every 30 min; with webhook signature failing (S1223) payments wait hours | Moneypenny f5b33ea wrangler.toml: no [triggers] crons; NOW.md:226 GitHub runs reconcile a few times a day |
| S0594 | razorpay | Medium | Medium: row says 'own Razorpay removed' - false: code and keys still live on all 3 games | housie 3a9d3d0 apps/edge/src/pay.ts:70-83, bingo d4b7c35 pay.ts:79, luckydraw 89bc424 pay.ts:77: placeOrder opens the order with IT Services central, and if refused/unreachable 'opened straight with Razorpay' (createOrde... |
| S1701 | razorpay | Medium | Medium: a US$ paid Bingo game through console->Moneypenny->IT Services is impossible on live by design; needs owner/builder decision; real-money leg = NEEDS-MONEY | Moneypenny IC6 'USD is never sent (IT Services sells credit packs in INR only): the order fails before any call' pass; bingo PAY_VIA_CONSOLE=0 |
| A-NEW-0606 | rules | Medium | Medium; owner rule no tick boxes | live GET 5 Dec https://housie.corporatetambola.com/z.js: <input type="checkbox" id="ckokn"> This name is correct / id="ckokm" This mobile number is correct; guide.js "Please tick both boxes" |
| S0446 | rules | Medium | Medium (same stale zgame.js bundle as S0465); otherwise historic 0-page FAIL fixed | live GET 5 Dec housie <title>, capabilities gameName, console games.json:8, bars all "Corporate Housie (Tambola)"; BUT https://housie.corporatetambola.com/zgame.js MORE_GAMES row "Housie / Tambola" shown by gamelog.js:79... |
| S0457 | rules | Medium | Medium; same root as S0456 | live GET 5 Dec menus "Free up to 10 people"/"Log in" -> console on all 3 games + home; but housie / main CTA #payBtn opens own sign-up (site.js openFree/openLogin) instead of console; bingo/LD .buy hidden |
| S0465 | rules | Medium | Medium: hidden games shown in housie game log/report | live GET 5 Dec https://housie.corporatetambola.com/zgame.js (stale bundle; repo copy also has it, hs apps/web/public/zgame.js) MORE_GAMES lists Tic Tac Toe, Snakes & Ladders, Luck by Chance (url games.corporatetambola.co... |
| S0467 | rules | Medium | Medium; console path built, game pay pages not retired | live GET 5 Dec console 0.4.6 has a pay step (functions/_lib/pay-core.ts via Moneypenny, payframe overlay) but every game still serves its own "Publish and pay" /pay page (200) and common.js Razorpay checkout; PAY_VIA_CON... |
| S0475 | rules | Medium | Medium; same as S0465 | live GET 5 Dec https://housie.corporatetambola.com/zgame.js MORE_GAMES (Tic Tac Toe, Snakes & Ladders, Luck by Chance) printed in game log (gamelog.js:80); console create.js "Coming soon" only for non-live games (all 3 s... |
| S0490 | rules | Medium | Medium (hidden-games half) | live GET 5 Dec housie/bingo/LD robots meta "noindex, nofollow" (PASS) but hidden games shown in housie game log (https://housie.corporatetambola.com/zgame.js MORE_GAMES); hs private-site.test fails only because it needs ... |
| S0494 | rules | Medium | Medium | live GET 5 Dec no single common document: home /terms (own, 12.8 KB), housie /terms (own, 37.9 KB), LD /terms (own, 43.5 KB), bingo /terms 301 -> home terms; console links none on index |
| S0495 | rules | Medium | Medium | live GET 5 Dec https://housie.corporatetambola.com/z.js player check-in: <input type="checkbox" id="ckokn"> "This name is correct" and id="ckokm" "This mobile number is correct"; https://housie.corporatetambola.com/zc.js... |
| S0529 | rules | Medium | Medium | live GET 5 Dec https://housie.corporatetambola.com,https://bingo.corporatetambola.com,https://luckydraw.corporatetambola.com /api/console/capabilities list inrMinor/usdMinor per pack (rupees to the game) |
| S0620 | rules | Medium | Medium; "no product has its own Razorpay path" not true yet | live GET 5 Dec health pay_via_console:false (switch OFF, PASS) but all 3 games ship own Razorpay checkout (common.js checkout.razorpay.com) and /pay pages; console->Moneypenny path built (pay-core.ts) |
| S0637 | rules | Medium | Medium | see S0446: "Housie / Tambola" in housie game log (stale zgame.js) |
| S0642 | rules | Medium | Medium | see S0495: housie player check-in checkboxes; bingo cancel "Tick to confirm" |
| S1635 | rules | Medium | Medium | mem:id-invite-and-architecture-rules-2026-11-20 exists; single login at console broken by housie own sign-up; housie join still asks mobile number |
| S1740 | rules | Medium | Medium | live GET 5 Dec owner sentence "...comes back as Moneypenny Credits, valid for 365 days..." on 0 live sites; live says "stays as credit ... 365 days"; pending.csv:388 P1-REFUND-WORDING open; built on console-cancel-credit... |
| S1732 | testing | Medium | still open: no real smoke matrix (Medium) | no product x journey x device x market x state x role smoke run exists; SMOKE-RESULTS.md is a paper model; auditor A ran only page/version/health GETs desktop+mobile (live.py, live2.py) |
| S0956 | ticket | Medium | next tools/vendor-pack.mjs run (console->game byte copy) would drop the Housie 1.15.0 ticket-save fix; vendor --check drift | cs:@cdb136b packages/game-pack/zc-flow.js:8 tickets:[1,2] default, :577 PATCH sends tickets: prizes.tix unconditionally, no resolveTickets/holdTickets (git grep = 0); Housie copy apps/web/public/pack/zc-flow.js:515-526 h... |
| S1171 | ticket | Medium | Medium for the port part | port of Housie ticket fixes to console not done: cs packages/game-pack/zc-flow.js has no resolveTickets (see S0956); no paid game walked (row evidence) |
| S0458 | unique-link | Medium | 'anyone with the link' audience still offered on live Housie (12 hits); Bingo 4, Lucky Draw 1 hits | hs:apps/web/public/zc.js:278 audience choices, :292,:298,:303 'open for all', :842 'Who can play: Anyone with the link'@3a9d3d0 |
| S0920 | unique-link | Medium | invite-mail cap still missing on live Housie; pending.csv:276 still OPEN | hs:apps/edge/src/console-bridge/bridge.ts:198-208 role invite sends mail with no cap/rate limit (console-adapter.ts:152 roles:true); :256-268 payable/paid gated only by adapter presence; :225 null createdBy fallback c:or... |
| S1148 | unique-link | Medium | Housie invite mail still uncapped; Lucky Draw one-game hand-off key still works on the org's other games. Bingo has scopedKeyMayCall and roles:false | hs:apps/edge/src/console-bridge/bridge.ts:198-208 invite mail uncapped (roles:true)@3a9d3d0; ldqm:apps/edge/src/worker.ts can() ignores a.eid (only cohost and pubOnly keys are game-scoped, :890,:1710) - no scopedKeyMayCa... |
| S1158 | unique-link | Medium | bridge hardening A4 still open on live | same as S1148: hs:bridge.ts:198-208@3a9d3d0; ldqm:worker.ts can()@89bc424 |
| S1322 | unique-link | Medium | 'only the people you invite' not true while open-for-all exists (same as S0458). Medium | hs:apps/web/public/zc.js:842 'Who can play: Anyone with the link' option, :278 audience choices@3a9d3d0 |
| S1184 | audit | Low | still stale today | VERSIONS.csv console row 0.4.5 (2026-12-02) and home row 2.6.2 (2026-12-03) vs live /version.json 0.4.6 cdb136b and 2.6.3 bbdc210 (5 Dec); also websites.csv L4 bingo 1.8.0 vs live 1.8.1 d4b7c35 |
| A-NEW-0407 | bingo | Low | Low. An acceptance step plus 'and pay' wording for a Co-host; conflicts with gentle-words (no agree buttons) and console-only payment. Not seen in a browser. | bgqm apps/web/public/zc.js:1099-1101 roleAcceptView: 'Before you start ... Press the button to take the Co-host role. You can then invite people and pay.' shown when roleAccepted === false. |
| S0397 | bingo | Low | Low. Report PDF first page has no १३९ mark in code; brochure PDF only is tested. | apps/web/public/report.html:6-7 page has the १३९ mark, but reportgen.js / report.js (the PDF builder) contain no १३९ / mark139 (grep). apps/web/test/brochure-pdf.test.ts 5 pass 0 fail (brochure only) (auditor A run 5 Dec... |
| S0398 | bingo | Low | Low. Brand sender should be emma@ (owner 4 Dec); code still uses hello@. | apps/edge/wrangler.toml:20 MAIL_FROM 'Corporate Bingo <hello@corporatetambola.com>'; pay.ts:130,139 reply_to default hello@; owner-mail.ts:6 hello@; 'emma@' appears nowhere in the repo. Live Pages MAIL_FROM is a dashboar... |
| S0413 | bingo | Low | Low. Not displayed, but the server records an 18+/consent agreement the person never sees. | Live pages: 0 '18+', 0 gambling words. But apps/web/public/consent.js:15 K4 B 'I am 18 or older.', :9 K1 B 'players ... allowed in my State', :12 K3 'no refund' are still shipped and sent as agreed points with every requ... |
| S0422 | bingo | Low | Low. Doc line 33 not fixed. | bgqm docs/BINGO_GAME.md:33 still 'Ties share the prize'; lines 56-59 'There is no shared prize'. Code follows 56-59 (houses.test.ts 45 pass). |
| S0423 | bingo | Low | Low. Doc conflict still open; code enforces 4. | config.ts:103 MAX_INVITES_PER_PERSON = 4 (owner decision 1 Nov); docs/BINGO_GAME.md:43 still says a listed person can invite '1 to 10 (default 4)'. |
| S0431 | bingo | Low | Low. Same as S0398. | apps/edge/wrangler.toml:20 MAIL_FROM hello@corporatetambola.com; no 'emma@' anywhere in bgqm. |
| S0556 | bingo | Low | Low. 'Changes link' part not on live. | Footer shows 'Version 1.8.1, released 5 Dec 2026' (fixed), 44px and reduced motion present; but no changes link: footer has no /changes href, no 'changes' link in site-shell.gen.ts/site.js, and GET /changes = 404. |
| S0557 | bingo | Low | Low. The ₹10,000 prize-tax sentence is still on /guide. | Cups and wording OK on /, /pricing (no Festive, no we/our/us, 'Free up to 10 people', 'participants'). But live /guide still says 'In India, prizes above ₹10,000 may carry tax deducted at source.' |
| S0559 | bingo | Low | Low. CI gap still open; payment-off rule now explicit but legacy pay routes stay open (S0357). | bgqm has no .github folder (no CI). Full suite at live commit run by auditor A: 175 files, 2398 pass, 1 fail (apps/edge/test/ai-mail.test.ts), apps/web/test/pages.test.ts timeout. PAY_VIA_CONSOLE now set '0' (pages/wrang... |
| S0564 | bingo | Low | Low. Records item still open. | bgqm root has KNOWLEDGE-MAP.md but no KNOWLEDGE.md (it is docs/KNOWLEDGE.md); CHANGELOG present; gh pr list FChecklist/corporate-bingo open = 10 PRs (#1-#7, #10-#12), not triaged. |
| S0908 | bingo | Low | Low. Partly fixed. | Fixed: footer 'Version 1.8.1', 44px buttons (site.css:20,39,51), reduced motion (components.css:227). Still missing: /changes link (GET /changes 404, no link in footer). |
| S0910 | bingo | Low | Low. US leftovers still on live. brochure.pdf rebuilt 3 Dec (babf53a). | Fixed: footer version. Still open: zc.js:65 console money only '₹ ' (en-IN), zc.js:125 'Diwali party' occasion, ai-link.ts:180 Diwali example, live /partner rupees only (₹4,999, ₹2,399), report mail times IST (lifecycle.... |
| S0952 | bingo | Low | Low (CI). Flag state is owner-gated. | PAY_VIA_CONSOLE='0' (pages/wrangler.toml:26); no .github folder in bgqm (no CI). |
| S1150 | bingo | Low | Low. Same as S0910. | Footer now 1.8.1 (fixed). US leftovers remain: ₹-only console (zc.js:65), Diwali (zc.js:125, ai-link.ts:180), /partner rupees only, IST times in mail. |
| S0504 | claims | Low | not the exact sentence ('US privacy laws, EU/UK GDPR'); 'designed to follow, not certified' does hold. Low | bgqm:apps/web/public/llms.txt:22 'India's DPDP Act 2023, the EU GDPR and the US CCPA'@d4b7c35 |
| S0958 | claims | Low | CI item partly fixed (modes-pages), owner-test-free still red. Low | hs.tsv: apps/edge/test/owner-test-free.test.ts exit 1 (1 fail) @3a9d3d0; modes-pages.test.ts now 7 pass 0 fail |
| S1205 | claims | Low | limit still on live: a 2nd claim for the same house in the same round is silently dropped. Only reachable when a wrong claim is POSTed directly (real phone sends a Bogey instead). ... | hs:apps/edge/src/worker.ts:177 claim PRIMARY KEY (eid,pid,pattern,round); :2113-2115 repeat skipped / INSERT OR IGNORE@3a9d3d0 |
| S1288 | claims | Low | flow is not identical across games (claim pause, claim button, audience choices differ). Low | hs:pages/wrangler.toml:28 claim pause ON@3a9d3d0 vs bgqm:no CLAIM_HOLD; z.js:91 claim button off@d4b7c35; Housie zc.js open-for-all audience |
| S1690 | claims | Low | not fixed, no rule decided; Low (needs a wrong claim POSTed outside the real phone page) | hs:apps/edge/src/worker.ts:177 PK (eid,pid,pattern,round), :2113-2115@3a9d3d0 |
| A-NEW-0701 | console | Low | Low today (latent): all 3 games are free_only:true so no paid game exists yet; becomes High the day a game's PAY_VIA_CONSOLE=1 is deployed without console 0.4.7 + Moneypenny return... | corporate-console@cdb136b public/screens/billing.js:7 'If a paid game is cancelled, the unused amount stays as credit for 365 days.'; functions/_lib/pay-core.ts (318 lines) has no refund/return call; the mechanism exists... |
| A-NEW-0702 | console | Low | Medium: breaks 'every game only through the console' for two roles on one game; S1159 (scopedKeyMayCall port) is the same gap. | corporate-luckydraw@89bc424 apps/edge/src/console-adapter.ts:5,100 mintKey throws 'Host and Co-host keys through the console are not wired in this game yet' (features.roles false); docs/STATE.md:66 'Hosts and Co-hosts st... |
| A-NEW-0705 | console | Low | Low: leftover tick-box sentence in a server reply; the 0.4.6 guard that 'reads server messages' did not catch it. | corporate-console@cdb136b functions/_lib/auth-core.ts:176 returns 'Please tick the box to continue.' when consent is not true; UI always sends true (public/screens/signin.js:60) so a person normally never sees it |
| S0576 | console | Low | Expected (0.4.5 both sides) is stale; today live 0.4.6 and VERSIONS.csv not updated (Gate R). | GET /version.json = 0.4.6 (cdb136b, 5 Dec); ops-register VERSIONS.csv L2 still 0.4.5 (2026-12-02); CS CHANGELOG.md:6 '0.4.6 - 4 Dec 2026 (not deployed)' |
| S0583 | console | Low | Pages PASS, console e-mails lack the mark (GATES.md Gate A.7/D.5 require it in e-mail templates). | Pages: GET /signin and / show १३९; tests/mark139.test.ts: 19 pass 0 fail (auditor A run 5 Dec @ live commit). E-mails: corporate-console@cdb136b functions/_lib/auth-core.ts:190 sign-in code mail is plain text with no १३९... |
| S0586 | console | Low | Default branch is not the live release and 7 PRs still open (Low, hygiene). | git ls-remote origin HEAD -> claude/master-console-complete-882589 at 0328e97 (0.4.5 stamp, behind live cdb136b); open PRs #3,#5,#6,#7,#8,#9,#10 (gh pr list); docs/KNOWLEDGE.md present; packages/game-pack/zc-flow.js pres... |
| S0918 | console | Low | The same versioning fault recurs for 0.4.3-0.4.6; fixed on branch console-cancel-credit (release tests rewritten), not live. Home 2.2.1 part not re-checked (home chunk). | corporate-console@cdb136b CHANGELOG.md:90 0.4.1 now LIVE with ids (that part fixed); default branch head 0328e97 is an ancestor of live (no longer diverged, only behind); but CHANGELOG.md:6,23,52 say 0.4.6/0.4.5/0.4.3 '(... |
| S1159 | console | Low | Not ported. No leak today (no one-game keys exist), but Host/Co-host cannot open a Lucky Draw game through the console (A-NEW-0702). | corporate-luckydraw@89bc424: no scopedKeyMayCall anywhere; apps/edge/src/console-adapter.ts:100 mintKey throws 'Host and Co-host keys through the console are not wired in this game yet' (only account-wide master keys); b... |
| S1161 | console | Low | CI for Bingo still missing; other US items not re-verified (Bingo chunk). | corporate-bingo@d4b7c35 (= live 1.8.1) has no .github/workflows directory (no CI); OCC list zc.js:125 keeps 'Diwali party' (owner 5 Dec: Bingo list unchanged) |
| S1163 | console | Low | Home still has no telemetry, so visitors-by-source cannot work for home. TTT/Snakes/Luck hidden (n/a). | home 2.6.3 (C:\ct\audA\hm) has no telemetry code (CHANGELOG.md:87 'no beacon'); bingo d4b7c35 has pages/functions/api/telemetry.ts; GET /api/telemetry = 404 on home, bingo, housie, luckydraw (POST route) |
| S1185 | console | Low | Records disagree with live (VERSIONS.csv/REG-WEBPAGES not updated). | GET /version.json 0.4.6 (cdb136b); VERSIONS.csv L2 0.4.5 (2 Dec); REG-WEBPAGES row 0.4.5 (e32143c3); releases.csv:113 + NOW.md say 0.4.6 |
| S1202 | console | Low | F6 (= F15) still open on live; F1/F3/F4/F5 not re-verified without a live game. | NOW.md:17 F1-F6; F6 still in corporate-console@cdb136b public/screens/createfrom.js:90-91 (onGame re-renders pickList while chosen is null), unchanged on branch console-cancel-credit |
| S1209 | console | Low | Still on live and on 1.17.4. | corporate-tambola@3a9d3d0 apps/web/public/zc.js:1004 publish box for a free game always says 'The game starts on time by itself' (no check of start mode); same text on branch housie-1.17.4-occasions zc.js:1072 |
| S1210 | console | Low | Unchanged on live (design of the copy id); Low. | corporate-tambola@3a9d3d0 apps/edge/src/clone.ts:60,72 copy id = old code + '-' + 4-char suffix; zc.js:1747 'Could not refresh' retry loop on the old screen |
| S1211 | console | Low | Still on live; Low. | corporate-tambola@3a9d3d0 apps/web/public/zc.js:118 payLabel: free-10 game shows 'Payment pending for this game' until the waiver/paid state loads, then 'Free up to 10 people' |
| S1212 | console | Low | Still on live and not fixed on 0.4.7. | corporate-console@cdb136b public/screens/createfrom.js:90 api.listGames onGame -> pickList() whenever chosen is null, so a slow game list redraws the list under the click; file unchanged on console-cancel-credit |
| S1236 | console | Low | Hidden games are still shown to players on Housie; open decision still open. | GET housie.corporatetambola.com/zgame.js (1.17.3) lists Tic-Tac-Toe, Snakes & Ladders, Luck by Chance with URLs in its 6-game 'more games' list; reportgen.js also carries luckbychance; housie-1.17.4-occasions zgame.js un... |
| S1325 | console | Low | Agree boxes gone; tick boxes still on the participant check-in (owner 23 Nov: no checkboxes for anyone). | Console sign-in/publish: no agree box (signin.js:20-29; publish-step-no-payment 4/0). But Housie 1.17.3 check-in apps/web/public/z.js:1003-1005 has two required tick boxes 'This name is correct' / 'This mobile number is ... |
| S1327 | console | Low | Proof is a timestamp only; decision 41 (versions + sha256) not built in the console. | corporate-console@cdb136b functions/_lib/auth-core.ts:98-99,187 store only consent_ms (a timestamp) in login_code/console_email; migrations/0001_console.sql:8,18; no document version or sha256 of the shown text anywhere ... |
| S1483 | console | Low | Still on live. | corporate-console@cdb136b public/screens/signin.js:26 label 'Your work e-mail'; public/index.html:22 'Sign in with your work e-mail'; live / meta description + og/twitter description 'Sign in with your work e-mail'; seo.... |
| A-NEW-0810 | home | Low | Low; duplicate of S1731 finding for /health path variant | home and console /api/status/health and /health 404 |
| S0587 | home | Low | not one canonical bar; source still not in git | GET */gamesbar.js 5 Dec: home VERSION "2" (md5 839e4dc8), console VERSION "3" (954c6ffb), housie/bingo/luckydraw VERSION "6" (3 different md5); C:/ct/test-sites/corporate-games-bar has no .git |
| S0595 | home | Low | privacy order holds; telemetry route still 404 (expected 200) | GET housie/bingo/luckydraw / : meta noindex present; home indexed (robots Allow, sitemap); /telemetry 404 on home, console, housie, bingo, luckydraw |
| S0596 | home | Low | mom-app still serves the unrelated page | GET https://mom-app.pages.dev/ 200 <html lang="zh-TW"> "AI 復健整合系統"; games.corporatetambola.com 301 -> home (OK) |
| S0648 | home | Low | live is 2.6.3, record says 2.6.2 (row text 2.6.1 is stale) | GET https://home.corporatetambola.com/version.json 2.6.3 commit bbdc210 builtAt 2026-12-05T04:15Z; ops-register VERSIONS.csv:6 still 2.6.2 |
| S0652 | home | Low | owner final 2 Dec: lang=hi, translate=no, notranslate; Devanagari/first-element parts PASS | GET https://home.corporatetambola.com/ (+games,pricing,how-it-works,for-hr,terms,privacy,contact,changes,404) desktop+mobile UA 200 5 Dec, bodies identical except one inline CF script: every page has <div class="mark139"... |
| S0653 | home | Low | bar copy not identical | home gamesbar.js VERSION "2" vs console "3" vs games "6"; links differ (home/console bars -> console create, game bars also link game sites) |
| S0657 | home | Low |  | home263: origin/HEAD -> home-bar-qa (tip c5002eb, 2.6.2), live bbdc210 NOT in default branch; KNOWLEDGE.md only at docs/KNOWLEDGE.md (root has KNOWLEDGE-MAP.md); gh: PRs 9,8,5,2 still open |
| S0848 | home | Low | bar source still not in git (same root as S0587) | C:/ct/test-sites/corporate-games-bar: files present, no .git (5 Dec) |
| S1186 | home | Low | records still disagree | GET https://home.corporatetambola.com/version.json 2.6.3 (bbdc210); VERSIONS.csv:6 2.6.2 |
| S1328 | home | Low | Low | GET https://home.corporatetambola.com/terms: "You (the company) give the prizes", "Please check the rules of your country" (second person); no "software as a service" wording |
| S1331 | home | Low | Low | no independent water-tight review report found (grep water-tight in ops-register, handover: only the decision/order files) |
| S1334 | home | Low | adult and stake lines still on home | GET https://home.corporatetambola.com/ "whether adult family members can come"; /, /pricing, /terms, llms.txt "Participants never pay or stake money" |
| S1337 | home | Low | no single identical text across home + games | GET https://home.corporatetambola.com/privacy is a home summary ("Each game has its own full privacy notice"), /terms "short version" + full text on housie |
| S1338 | home | Low | required opening line absent; second person in places | GET https://home.corporatetambola.com/privacy opens "Data deletion and privacy. What is kept, and for how long."; uses "Your data is never sold" |
| S1339 | home | Low | heading not "Privacy and Data" | GET https://home.corporatetambola.com/privacy H1 "Data deletion and privacy"; terms section "Privacy and data" |
| S1496 | home | Low | Low | GET https://home.corporatetambola.com/ hero: no Terms/Privacy/Game rules links under the main button (only in footer) |
| S1500 | home | Low | game-site address on home (legal links) | GET https://home.corporatetambola.com/pricing,/terms,/privacy,footers: links to https://housie.corporatetambola.com/refund-policy, /privacy, /subprocessors, /dpa (home263 pricing.html:240-248, terms.html:38,48) |
| S1501 | home | Low | we/our/us and address parts PASS; tests/last-run 0 failed | GET https://home.corporatetambola.com/ "adult family members"; "stake money" on /, /pricing, /terms |
| S1731 | home | Low | Low | GET /api/status/health and /health: home 404, console 404, apex 308->home 404; housie/bingo/luckydraw /api/status/health 200 |
| A-NEW-0201 | housie | Low | Low: server and console caps disagree with the 3 Dec 10,000 ruling | hs@3a9d3d0 apps/edge/src/worker.ts:1626 and :2403 accept cap up to 100000; zc.js:1877 refuses above 10,000 in the UI; pricing.ts:7 has no pack above 10,000 so console-adapter.ts:169 finds no size -> never payable; cs con... |
| A-NEW-0302 | housie | Low | Low: confirmation ticks, not legal agreement, but the rule says no checkboxes for anyone; owner to confirm if these are allowed | apps/web/public/z.js (live h_z_js): <input type="checkbox" id="ckokn"> "This name is correct" and id="ckokm" "This mobile number is correct" |
| A-NEW-0706 | housie | Low | Low: confirmation ticks, not agreement, but the owner rule says no checkboxes for anyone. | corporate-tambola@3a9d3d0 apps/web/public/z.js:996,1003-1005 Submit needs two ticked boxes 'This name is correct' and 'This mobile number is correct' |
| A-NEW-0711 | housie | Low | Low; same root as S1236 (zgame.js not rebuilt); reportgen.js not in any register row. | GET housie.corporatetambola.com/zgame.js lists Tic-Tac-Toe, Snakes & Ladders, Luck by Chance with URLs; corporate-tambola@3a9d3d0 apps/web/public/reportgen.js:1 also carries luckbychance |
| A-NEW-0905 | housie | Low | Low: rare name; fix built in 1.17.4, not live | hs apps/web/public/zc.js:203 @3a9d3d0: occ = "Other" (OCC includes "Other") and oname = nm && !OCC.includes(nm) ? nm : "" -> oname empty for "Other", so the re-save drops the name; audit-reports/2026-12-05/housie-1174-A.... |
| S0314 | housie | Low | Old console tick boxes are not served; the "Tick the boxes" step label is still shown to every player | live GET https://housie.corporatetambola.com/z.js (live) = apps/web/public/z.js:220 join steps '1 Tick the boxes' while the join page has no boxes (consent-pages test: K4 has 0 inputs); apps/web/public/console.js:632-633... |
| S0545 | housie | Low | Results-key scope not narrowed; console audit-log skip not re-checked; still open | apps/edge/src/console-adapter.ts:219 REPORT_READS still includes 'participants' and 'reportlink' for the results key; :152 features declares no pause (console must hide it); ops-register pending.csv:275 'housie console l... |
| S0546 | housie | Low | Still red at live 1.17.3: expired entry not removed or extended | apps/edge/test/owner-test-free.test.ts 1 pass 1 fail ('the list holds only the named accounts, with an end date'); apps/edge/src/worker.ts:371 OWNER_TEST_FREE demo1@xyz.in until Date.UTC(2026,11,1) |
| S0550 | housie | Low | Still open: 27 open PRs untriaged, root KNOWLEDGE.md absent; repo visibility is an owner decision (gh repo view timed out) | CHANGELOG.md oldest entry 1.9.1 but line 3 points to apps/edge/src/releases.json (has 1.0.0+) - OK; no KNOWLEDGE.md in repo root (KNOWLEDGE-MAP.md + docs/KNOWLEDGE/ only); gh pr list FChecklist/corporate-tambola --state ... |
| S0961 | housie | Low | Low: still open; re-vendoring would undo Housie changes | hs@3a9d3d0:apps/web/public/pack/zc-flow.js vs cs@cdb136b:packages/game-pack/zc-flow.js differ in 36 lines (CR stripped): BREAK_MAX 3-ticket, time-zone labels, FALLBACK_PACKS prices, idKind words, COPY.top |
| S0962 | housie | Low | Low: doc item still open; other two sub-items need a browser, not verified | hs@3a9d3d0: "ticketsKnown" only in KNOWLEDGE-MAP.md (git grep: 0 hits in code) |
| S1151 | housie | Low | Low: same stale-doc fault recurs at 2.6.3 | home bbdc210 CHANGELOG.md:3 "2.6.3 ... NOT deployed" and docs/KNOWLEDGE.md:2 "not deployed; live is 2.6.2" while live is 2.6.3; live /version.json changes "pr":"pending"; live sitemap.xml 8 of 9 lastmod 2026-11-22 |
| S1296 | housie | Low | Low: Lucky Draw rehearsal allows 20 not 10. Housie rehearsal.test.ts 1 fail is test drift (mail body now starts with the 139-mark line, pay.ts:119 withTextMark) | Housie OK: hs@3a9d3d0 rehearsal.ts:17 REHEARSAL_PEOPLE=20, gamerecord.ts:39 not counted, rehearsal paid-only; Bingo bgqm rehearsal.ts:17 =20 OK; Lucky Draw ldqm@89bc424 apps/edge/src/rehearsal.ts:17 REHEARSAL_PEOPLE=20 b... |
| S1309 | housie | Low | Low: decided for all games, missing in Housie | hs@3a9d3d0: 0 files with reaction/"bitten" in apps/web, apps/edge, packages/beacon; Bingo bgqm 19 files and Lucky Draw ldqm 17 files have reactions |
| S1310 | housie | Low | Low: decided for all games, missing in Housie | hs@3a9d3d0: 0 files with reaction/"bitten" in apps/web, apps/edge, packages/beacon; Bingo bgqm 19 files and Lucky Draw ldqm 17 files have reactions |
| S1311 | housie | Low | Low: decided for all games, missing in Housie | hs@3a9d3d0: 0 files with reaction/"bitten" in apps/web, apps/edge, packages/beacon; Bingo bgqm 19 files and Lucky Draw ldqm 17 files have reactions |
| S1350 | housie | Low | Low | hs@3a9d3d0: pay.ts:273-283 outbox retry 2^n minutes x 6 tries, no 24/36/72 h, no held encrypted PDF; reply_to hello@corporatetambola.com (pay.ts:192) OK. Console has the rule (cs report-core.ts:16-17) but Housie does not... |
| S1352 | housie | Low | Low: the PDF promise still runs ahead; open item not closed | console report path exists (cs functions/_lib/report-core.ts; report-send.test.ts 9 pass) but no game calls /report/submit (0 hits in hs) |
| S1373 | housie | Low | Low: per-IP part missing; per-organizer part fixed since 1 Nov | hs@3a9d3d0:worker.ts:1635 3 demo games per organizer account in 24 h (demo-limit.test.ts 2 pass (central run 5 Dec @3a9d3d0)); no per-IP limit anywhere |
| S1381 | housie | Low | rule "each repo keeps GO_LIVE_CHECKLIST.md and PARITY_MAP.md" not met for Housie, console, home (Low) | h1101/decisions-72h-checklist.md:140; git ls-files: hs docs/GO_LIVE_CHECKLIST.md yes, docs/PARITY_MAP.md NO; console cs same (no PARITY_MAP.md); home263 has neither; bgqm+ldqm have both |
| S1389 | housie | Low | "AI crawlers allowed" part is false on live home (AI bots disallowed, comment "Not for AI training"); may be a later deliberate choice - confirm with owner (Low) | GET home.corporatetambola.com/robots.txt: Allow / for *, but GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot ... Disallow: /; /llms.txt 200; game sites noindex (S1386) |
| S1409 | housie | Low | helper text contradicts the rule (Low) | server fixed: apps/edge/src/worker.ts:1623 "(4 to 40 characters)", apps/edge/test/demo-limit.test.ts: 2 pass 0 fail (auditor A run 5 Dec @ live commit); but live guide.js (apps/web/public/guide.js:117) still says "3 to 4... |
| S1511 | housie | Low | TA32 asked to remove Refer & earn from the player page; the footer link is still on /z (old 1 Nov PASS regex missed "&amp;") (Low) | live /z footer: <p class="rfoot"><a href="/partner.html">Refer &amp; earn</a></p> = apps/web/public/z.html:10 (visible, app.css:284); wp01-wording.test.ts only checks z.js/board.js/big.js |
| S0919 | itservices | Low | Low: live code not on the default branch (local remote refs, may be stale) | C:/ct/cpqm origin/HEAD -> claude/master-console-complete-882589; live cdb136b only on origin/console-0.4.6-live and console-cancel-credit; home live bbdc210 only on origin/home-2.6.3 / home-2.6.4 (origin/HEAD home-bar-qa... |
| S1669 | itservices | Low | Low: register missing that version | 48434c1 subject 'version 0.1.1 + CHANGELOG (#6)'; grep itservices 0.1.1 in VERSIONS.csv/version-history.csv/releases.csv = none |
| A-NEW-1009 | luckydraw | Low | Low; visible text change not found (attribute only) | corporate-luckydraw@89bc424 apps/web/tools/brochure-pdf.sha256 = 3587444... (738f0a0) but source changed in 6b10cd1 (data-cups attribute); LF blob sha a4debb5...; customer-text-1-6-0.test.ts 1 fail; live /brochure.pdf 20... |
| A-NEW-1010 | luckydraw | Low | Low | C:\ct\ops-register\version-history.csv: no 'luckydraw.corporatetambola.com,1.6.1' row; websites.csv:5 still 1.6.0 |
| S1026 | luckydraw | Low | three games now pass; the three holding pages still lack the mark (Low); voterlist/projexa not checked | static १३९ present on housie /, bingo /terms, luckydraw (all pages checked); ABSENT on https://luck.corporatetambola.com/, https://snakes.corporatetambola.com/, https://tictactoe.corporatetambola.com/ (holding 'coming so... |
| S1154 | luckydraw | Low | stale PRs still not merged or closed (Low) | gh pr list (5 Dec): corporate-luckydraw 4 open (#1 5 Nov, #4 20 Nov, #5, #6 25 Nov), corporate-tambola 27, corporate-bingo 10, corporate-console 7, corporate-home 4 |
| S1189 | luckydraw | Low | records still disagree (Low) | GET https://luckydraw.corporatetambola.com/version.json 1.6.1; VERSIONS.csv:5 1.6.1 (ok) but websites.csv:5 live_version 1.6.0 / status 'LIVE 1.5.6 ... PR16 Built, not merged'; version-history.csv has no luckydraw 1.6.1 ... |
| S1665 | luckydraw | Low | not every release commit has a record (Low) | release 1.6.1 (89bc424, live 5 Dec) has no version-history.csv row (grep 'luckydraw.corporatetambola.com,1.6.1' = 0) |
| A-NEW-0514 | modes | Low | Low: internal only, no customer text uses numbers; but builders/testers reading the repo get a different mode 2/3/4 than the owner | hs@3a9d3d0 apps/edge/src/modes.ts:2 ("2. Auto start, manual play 3. Manual start, auto play 4. Manual start, manual play"); docs/flow/08-four-modes.md:15-16 (mode 3 = software calls, mode 4 = host calls) |
| S1201 | modes | Low | F9 still open on live; severity Low (a human host normally keeps the tab in front, but no warning) | hs@3a9d3d0 apps/web/public/zc.js hostBlock :1136-1153 has no 'keep this tab in front' warning; no visibilitychange/document.hidden handler for the Host page (only claim-signal timers skip when hidden, :2381-2382); live G... |
| S0605 | moneypenny | Low | Low: still untriaged | gh pr list FChecklist/moneypenny --state open = 4 open PRs (5 Dec); repo PUBLIC |
| S0996 | moneypenny | Low | Low: still untriaged | gh pr list FChecklist/moneypenny open = 4 (5 Dec) |
| S1018 | moneypenny | Low | Low: CI still missing | C:/ct/bgqm has no .github/workflows (no CI); PAY_VIA_CONSOLE now set "0" (pages/wrangler.toml:26); full suite run by auditor A: 175 files, 2398 pass 1 fail |
| S1127 | moneypenny | Low | Low: 'rupee sign everywhere' broken only in CHANGELOG; fixed on mnp-returned-credit-365 2df3c7b, not live | Moneypenny f5b33ea suite: RS3 'no shipped file writes an amount as Rs 1' FAILS on CHANGELOG.md:8; all else 397 pass |
| A-NEW-0605 | refund | Low | Low-Medium; blunt line + tick box | live GET 5 Dec https://bingo.corporatetambola.com/zc.js (bgqm apps/web/public/zc.js:756 @d4b7c35): "There is no refund. Your payment stays as credit for your next game, for 365 days."; plus checkbox "Tick to confirm" |
| A-NEW-0607 | rules | Low | Low | live GET 5 Dec https://housie.corporatetambola.com/z.js line 14 <p class="spriv">Participants are 18 or older.</p> |
| A-NEW-0608 | rules | Low | Low; limit itself works in all 3 (code), Housie/LD wording says demo | hs apps/edge/src/worker.ts:1635 429 "Three demo games a day is the most..." (demo wording); bgqm apps/edge/src/demo.ts:47 "A game for up to 10 people is limited to 3 a day..." (ok); ldqm apps/edge/src/worker.ts:232 DEMO_... |
| A-NEW-0609 | rules | Low | Low | live GET 5 Dec https://housie.corporatetambola.com/z.js (hs apps/web/public/z.js:964): "It may come as cash, a voucher or a gift" |
| S0440 | rules | Low | historic home/console/housie FAILs fixed (0 hits); one blunt no-refund line left in Bingo organizer cancel sheet | live GET 5 Dec https://bingo.corporatetambola.com/zc.js (=bgqm apps/web/public/zc.js:756 @d4b7c35) cancel sheet: "There is no refund. Your payment stays as credit..."; home/console/housie/LD public pages: 0 "We do not/We... |
| S0444 | rules | Low | Low; public pages clean (home/console 0) | live GET 5 Dec https://housie.corporatetambola.com/zc.js organizer FAQ "when you must be sure that only invited people play"; https://housie.corporatetambola.com/console.js host table pill "Blocked" (hs apps/web/public/c... |
| S0445 | rules | Low | Low; rupee sign part PASS (historic console prices.js "Rs" + housie "Rs 0" fixed); prize-called-cash part fails | live GET 5 Dec https://housie.corporatetambola.com/z.js (player screen, hs apps/web/public/z.js:964) prize note "It may come as cash, a voucher or a gift"; Rs: 0 customer-visible on all 5 (LD rupee-sign.test fails only o... |
| S0447 | rules | Low | Low; "up to 20"/"Try it first" gone; extra ₹0/Demo-game wording remains | live GET 5 Dec "Free up to 10 people" on all menus (housie/bingo/LD/home/console); but https://luckydraw.corporatetambola.com/site.js "Demo game · 10 people · ₹0" price option/hero and https://bingo.corporatetambola.com/... |
| S0449 | rules | Low | Low | live GET 5 Dec phrase "Employee, Associate, Vendor or Member ID" only in housie zc.js upload columns and bingo guide.js; housie zc.js also "Employee, Associate, Vendor or Customer ID"; home index "You invite people by ID... |
| S0450 | rules | Low | Low; "encrypted" not used in fairness line | live GET 5 Dec https://home.corporatetambola.com/ index.html:84 and https://bingo.corporatetambola.com/ index: "No one knows the next number: not the organizer, not the host, not even the software." with no "digitally si... |
| S0453 | rules | Low | Low | live GET 5 Dec exact line "You (the company) give the prizes directly to the winners" on home (5 pages) and bingo legal pages only; 0 on housie, LD, console public pages |
| S0455 | rules | Low | Low | live GET 5 Dec <p>/<li>/<td> sentences >25 words: housie 49/822, LD 40/782, home 9/499, bingo 6/741, console 0/52 (e.g. housie /about, LD /contact) |
| S0466 | rules | Low | Low; chain 365 was a BOSS default (suite-rules v1.2) never stated on live | live GET 5 Dec housie/LD /terms table: participants 24h, winners 365d, report held to 72h (<=96h), invitation records "Within 24 hours after the game ends"; no who-played chain 365d row anywhere (0 hits); bingo /terms 30... |
| S0469 | rules | Low | Low | console screens: 0 first person (live JS); but https://housie.corporatetambola.com/zc.js organizer screens 19 first-person strings ("I will decide later", "Only my employees", "My people"); ld apps/edge/test/you-voice.te... |
| S0480 | rules | Low | Low; still differs on home + console (owner call open on look) | live GET 5 Dec theme-color: housie/bingo/LD #0B3D91; console #0A2A66; home #7A1022 (maroon, light) / #1F0A11 dark |
| S0486 | rules | Low | Low | live GET 5 Dec housie footer "Version 1.17.3, released 05 Dec 2026, 01:31 IST" but no /changes link and https://housie.corporatetambola.com/changes 404; bingo "Version 1.8.1, released 5 Dec 2026", LD "Version 1.6.1, rele... |
| S0492 | rules | Low | Low; 139 half fixed | live GET 5 Dec १३९ mark present on all 5 sites (index + pay/zc pages, .mark139 top 6px); NO language dropdown in any page (0 language control; home picker switched off; pending.csv "language system ... not started") |
| S0493 | rules | Low | Low; owner call on home/console look still open | live GET 5 Dec games share #0B3D91 look; home maroon #7A1022 with Retro/Modern switch; console #0A2A66 |
| S0497 | rules | Low | Low | live GET 5 Dec address/city/state 0 on all 5 (fixed); but https://housie.corporatetambola.com/z.js:14 player screen "<p class=spriv>Participants are 18 or older.</p>" |
| S0499 | rules | Low | Low; console historic "No refunds." fixed | live GET 5 Dec credit 365 days on home terms, console billing.js:7, housie/LD/bingo pages; BUT https://bingo.corporatetambola.com/zc.js:756 "There is no refund." |
| S0501 | rules | Low | Low | live GET 5 Dec Grievance Officer Rajat Agarwal named (home /privacy, games /contact + /terms 7.1) but mailbox decoded = hello@corporatetambola.com everywhere; grievance@ 0 pages (owner gave grievance@corporatetambola.com... |
| S0506 | rules | Low | Low; recheck console footer copy | live GET 5 Dec games/home footers carry "(c) 2026 Rajat Agarwal"; console footer (core/version.js live) has no ownership line |
| S0508 | rules | Low | Low | live GET 5 Dec long sentences remain (housie 49, LD 40 over 25 words) |
| S0510 | rules | Low | Low; language system not started (pending.csv) | live GET 5 Dec no language dropdown on any of the 5 sites |
| S0511 | rules | Low | Low; no translated pages live | live GET 5 Dec 0 hreflang on any home page |
| S0514 | rules | Low | Low | live GET 5 Dec https://bingo.corporatetambola.com/partner shows rupees only (₹4,999, ₹2,399, ₹1,199, ₹479) and bingo /pricing + / static tables rupee-only (USD only via JS currency switch); Bingo market = USA (mem:market... |
| S0515 | rules | Low | Low; US pages (bingo market US) not given local time | live GET 5 Dec housie footer IST stamp; console screens/ui.js formats all times Asia/Kolkata (IST) for every organizer |
| S0516 | rules | Low | Low; owner spelling decision open | live GET 5 Dec LD "Colour theme" vs bingo "Color theme"; home alt text "organiser" vs "organizer" elsewhere |
| S0517 | rules | Low | Low; chat not built into products | live GET 5 Dec no product loads a chat (0 mpc/widget, 0 Moneypenny Chat on all 5) |
| S0520 | rules | Low | Low | live GET 5 Dec widget not mounted on any organizer/host screen |
| S0526 | rules | Low | Low | console pay step exists (functions/_lib/pay-core.ts) but no chat after it |
| S0621 | rules | Low | Low | live GET 5 Dec credit 365 days everywhere but https://bingo.corporatetambola.com/zc.js:756 "There is no refund."; retention: participants 24h, winners 365 on terms |
| S0638 | rules | Low | Low | see S0447: LD "Demo game · 10 people · ₹0", bingo "Free up to 10 people · ₹ 0" |
| S0639 | rules | Low | Low | live GET 5 Dec https://console.corporatetambola.com/games/ "The game claims for the players." (Lucky Draw card) and console core/status.js:72 "See what players see"; housie/LD terms use participants |
| S0643 | rules | Low | Low | see S0440/S0455: bingo "There is no refund."; long sentences |
| S0644 | rules | Low | Low | see S0469: housie zc.js first person; LD you-voice.test fails |
| S1623 | rules | Low | Low | mem:console-voice-rule-2026-11-20 exists; console screens comply (0 first person) but housie zc.js organizer screens first person; LD you-voice.test fails |
| S1638 | rules | Low | Low | mem:moneypenny-common-chat-and-wallet-2026-11-26 exists; chat on 0 sites; wallet via console pay-core.ts built, games still have own checkout |
| S1649 | rules | Low | Low; same as S0466 | mem:suite-rules-v1-2 exists; terms say participants 24h, winners 365d, report 72h; chain 365d not stated, invitation records 24h |
| S0017 | testing | Low | live version correct, register row stale (Gate R miss, same as S1184); historic step 17 PASS was true on 4 Dec when live was 2.6.2 | GET https://home.corporatetambola.com/version.json -> 2.6.3 commit bbdc210 (5 Dec); C:\ct\ops-register\VERSIONS.csv home row (L6) still says 2.6.2 (2026-12-03); websites.csv L2 says 2.6.3 |
| S0018 | testing | Low | still no health route on home/console/apex (step 18/24/27 FINDING of 4 Dec still open; NOW.md:338 lists it as Low) | GET https://home.corporatetambola.com/health, /api/health, /api/status/health, /healthz -> all 404 (desktop UA, 5 Dec); auditor A live GET 5 Dec (python urllib, desktop Chrome UA + Android mobile UA; script C:\ct\audA\ou... |
| S0023 | testing | Low | register row stale (Gate R miss, same as S1184) | GET https://console.corporatetambola.com/version.json -> 0.4.6 commit cdb136b26b10, env live; VERSIONS.csv console row (L2) still 0.4.5 (2026-12-02); websites.csv L3 says 0.4.6 |
| S0024 | testing | Low | still no health route on home/console/apex (step 18/24/27 FINDING of 4 Dec still open; NOW.md:338 lists it as Low) | GET https://console.corporatetambola.com/health, /api/health, /api/status/health, /healthz -> all 404 (desktop UA, 5 Dec); auditor A live GET 5 Dec (python urllib, desktop Chrome UA + Android mobile UA; script C:\ct\audA... |
| S0026 | testing | Low | apex serves home; VERSIONS.csv home row stale -> mismatch | GET https://corporatetambola.com/version.json follows 308 to home -> 2.6.3 bbdc210; VERSIONS.csv has no own apex row and the home row it mirrors says 2.6.2 |
| S0027 | testing | Low | still no health route on home/console/apex (step 18/24/27 FINDING of 4 Dec still open; NOW.md:338 lists it as Low) | GET https://corporatetambola.com/health, /api/health, /api/status/health, /healthz -> all 404 (desktop UA, 5 Dec); auditor A live GET 5 Dec (python urllib, desktop Chrome UA + Android mobile UA; script C:\ct\audA\out\w09... |
| A-NEW-1302 | ticket | Low | Low: a join between the count and the UPDATE leaves a joined player whose ticket count changed to/from 3 (auditor note pending.csv L229 (1), still open) | hs:@3a9d3d0 apps/edge/src/worker.ts:2409 SELECT COUNT(*) participant, :2410 check, later UPDATE engagement SET ... tickets=? ... WHERE id=? with no participant guard |
| S0524 | ticket | Low | Moneypenny common chat not built/live; standard question MC8 unanswerable YES | mnp041:@f5b33ea src has no chat code (git grep -i chat src = 0 hits); hs helpdesk.ts is the Help Desk partner flow, not a chat; no product tag/ticket/screenshot limit anywhere |
| S0957 | ticket | Low | items 1,4,5 still open (Low) | (1) race open: hs worker.ts:2409-2410 count then UPDATE engagement ... WHERE id=? with no guard; (2) fixed: apps/web/test/tickets-load-safe.test.ts 10 pass 0 fail (worker run); (3) fixed: apps/edge/src/ai-go.ts:7,134 off... |
| S0960 | ticket | Low | 'pass the chosen number through' not done (Low) | hs:@3a9d3d0 apps/web/public/zc-flow-prizes.js:73,80 on prizes-old-game switches to ORIG3 (pack step 3) without passing S.tickets/Z.holdTickets; pack/zc-flow.js:574 old screen uses prizes.tix (1 when unread). Since 1.15.0... |
| S0963 | ticket | Low | Low; CHANGELOG now ok, KNOWLEDGE-MAP stale | hs:@3a9d3d0 zc-flow-prizes.js:73-80 old-game fallback drops chip choice (as S0960); pack/zc-flow.js:574,696 unread count -> rewards built for prizes.tix=1 (disclosed); KNOWLEDGE-MAP.md:13 still says 'Housie - India (1.15... |
| S1152 | ticket | Low | Low; compound fault, ticket part still open | state/STATE-GAMES-2026-12-02.md:19 F12; ticket edge cases still open (S0960/S0963/S0957 race); console pack not ported (S0956) |
| S0513 | unique-link | Low | BOSS ruling X7 'participants (not seats/places)'; 'players' now 0 in all game/home html (fixed), 'seat' remains in Terms 9.1. Low | hs:apps/web/public/terms.html:54 '9.1 ... Each participant has one seat or entry'@3a9d3d0; same in bingo terms.html:34, luckydraw terms.html:34 |

## Rows whose stored status was wrong (220)

Counted as wrong: stored PASS -> FAIL/PARTIAL; stored LIVE -> FAIL; stored FAIL -> PASS/NOT-APPLICABLE; stored BUILT-NOT-LIVE -> PASS (already live) or FAIL. Stored NOT-RUN/UNKNOWN rows that now have a verdict are "resolved", not wrong; DISAGREE rows are listed separately.

- BUILT-NOT-LIVE -> FAIL (16): S0228, S0352, S0357, S0575, S0587, S0594, S0602, S0620, S0621, S0637, S0638, S0639, S0642, S0643, S0653, S0848
- BUILT-NOT-LIVE -> PASS (101): S0230, S0232, S0233, S0558, S0569, S0571, S0588, S0633, S0634, S0636, S0640, S0641, S0660, S0661, S0662, S0663, S0664, S0665, S0666, S0667, S0668, S0669, S0670, S0676, S0677, S0680, S0681, S0682, S0683, S0684, S0685, S0686, S0688, S0689, S0692, S0693, S0695, S0696, S0699, S0700, S0701, S0703, S0704, S0705, S0706, S0707, S0708, S0709, S0715, S0716, S0735, S0736, S0737, S0738, S0739, S0740, S0752, S0753, S0754, S0755, S0773, S0774, S0775, S0776, S0777, S0778, S0785, S0786, S0787, S0805, S0806, S0807, S0808, S0809, S0810, S0811, S0812, S0813, S0814, S0815, S0816, S0860, S0861, S0863, S0866, S0870, S0871, S0872, S0873, S0874, S0875, S0876, S0877, S0878, S0902, S1229, S1230, S1317, S1323, S1326, S1408
- FAIL -> NOT-APPLICABLE (3): S0756, S0762, S1415
- FAIL -> PASS (47): S0043, S0077, S0111, S0145, S0441, S0442, S0443, S0448, S0452, S0461, S0477, S0479, S0485, S0496, S0532, S0674, S0717, S0718, S0720, S0722, S0724, S0725, S0726, S0727, S0742, S0748, S0788, S0794, S0823, S0827, S1030, S1033, S1034, S1035, S1135, S1139, S1140, S1141, S1145, S1149, S1203, S1218, S1226, S1333, S1356, S1363, S1510
- LIVE -> FAIL (13): S0556, S0557, S0576, S0631, S0644, S0648, S0652, S1127, S1146, S1173, S1192, S1290, S1296
- PASS -> FAIL (5): S0017, S0023, S0026, S0504, S1511
- PASS -> PARTIAL (35): S0029, S0031, S0033, S0034, S0035, S0070, S0074, S0104, S0108, S0137, S0138, S0171, S0172, S0437, S0439, S0743, S0767, S1041, S1042, S1049, S1194, S1207, S1213, S1214, S1225, S1242, S1247, S1254, S1261, S1266, S1267, S1273, S1274, S1578, S1607

DISAGREE rows resolved (22): S0090=NEEDS-OWNER, S0091=PARTIAL, S0092=PARTIAL, S0124=NEEDS-OWNER, S0125=PASS, S0126=PASS, S0173=PASS, S0174=PASS, S0175=PASS, S0176=PARTIAL, S0178=PASS, S0179=NEEDS-MONEY, S0180=NEEDS-MONEY, S0182=PASS, S1185=FAIL, S1186=FAIL, S1187=PASS, S1188=PASS, S1189=FAIL, S1190=PASS, S1191=PARTIAL, S1250=PASS

NOT-RUN/UNKNOWN resolved: NOT-RUN->FAIL 75, NOT-RUN->NEEDS-MONEY 14, NOT-RUN->NEEDS-OWNER 50, NOT-RUN->NOT-APPLICABLE 28, NOT-RUN->PARTIAL 100, NOT-RUN->PASS 69, UNKNOWN->FAIL 36, UNKNOWN->NEEDS-MONEY 4, UNKNOWN->NEEDS-OWNER 4, UNKNOWN->NOT-APPLICABLE 85, UNKNOWN->PARTIAL 60, UNKNOWN->PASS 282

## Permutation tables, per-area FAIL reproductions and wrong-status reasons (work notes per chunk)


### Chunk 01: housie 1/3

### Auditor A - chunk 01 (housie, first third: S0178-S0733, 136 rows) - notes

Live checked 5 Dec 2026 ~16:30 IST: https://housie.corporatetambola.com/version.json = 1.17.3, commit 3a9d3d071503. Code read at C:\ct\audA\hs (3a9d3d0), console at C:\ct\audA\cs (cdb136b). Tests: central runner C:\ct\audA\res\hs.tsv (no own test runs). No live game made, no D1 read, no payment.

Verdicts: PASS 97, PARTIAL 10, FAIL 7, NEEDS-MONEY 3, NEEDS-OWNER 3, NOT-APPLICABLE 16 (total 136). New rows: 6 (A-NEW-0101..0106).

### 1. Permutation table (Housie)

Legend: R = covered by register row (id), N = new row this chunk, T = covered by a passing test only, NA = not applicable, M = needs money, L = needs a live game (not made).

#### 1a. Role x phase (any mode, free game, desktop+mobile)

| role | before start | during | after end |
|---|---|---|---|
| Organizer | R S0209-S0219, S0246, S0250; N A-NEW-0101 (own pay button) | R S0242-S0245 | R S0285-S0298, S0313 |
| Host | R S0277, S0281, S0282, S0246 | R S0245 (cannot pick number), S0282 override | R S0282 (key ends with game) |
| Co-host | R S0278, S0280 (no settings, no team list) | T roles.test | NA (key ends) |
| player | R S0214-S0221, S0299 | R S0262, S0271, S0221 (late joiner) | R S0275, S0290 |

#### 1b. Mode x claim pause (CLAIM_HOLD="1" live since 1.17.3)

| mode | claim pause ON | claim pause OFF |
|---|---|---|
| 1 auto start + auto calls | T claim-hold-modes (17 pass); L live | T claim-hold.test (7 pass) |
| 2 manual start + auto calls | N A-NEW-0106 (before start: no hold) | T modes.test |
| 3 manual start + host calls | N A-NEW-0104 (no hold in host calls) | T hostcalls/manual-play |
| 4 auto start + host calls | N A-NEW-0104 | T hostcalls |
| >2,000 people (Start only) | N A-NEW-0105 | R S0239, S0242 |

#### 1c. Money state x phase (Organizer)

| state | before start | during | after end |
|---|---|---|---|
| free (<=10, DEMO) | R S0210, S0211, S0202 | T demo.test | R S0297 |
| paid (via console) | M S0181, S0229, S0231 (paid path off) | M | M |
| paid (Housie own /pay) | N A-NEW-0101 FAIL (reachable, live mode) | NA | NA |
| unpaid (>10, pending) | N A-NEW-0101 (Pay now -> Housie /pay) | NA | NA |
| cancelled | R S0235 FAIL (365 days from payment, not cancellation) | NA | R S0298 |

#### 1d. Device

| page set | desktop | mobile |
|---|---|---|
| public pages (/, /pricing, /terms, /privacy, /trust) | R S0201-S0206, S0299-S0308 | N A-NEW-0102 PASS |
| join page /z | R S0299, S0314 | N A-NEW-0102 PASS (139 mark) |
| organizer screens | L | L |
| old console /console.html | N A-NEW-0103 (404) | N A-NEW-0103 |

### 2. FAIL list

| step_id | severity | problem | reproduction |
|---|---|---|---|
| A-NEW-0101 (also S0201) | High | Housie own checkout is live and reachable from Housie's organizer screens; PAY_VIA_CONSOLE="0" blocks only the console, not Housie | GET https://housie.corporatetambola.com/api/payments/status -> mode razorpay, siteMode LIVE; /pay 200; apps/web/public/zc.js makeRealBlock -> /pay.html; pack/zc-flow.js:205,895; apps/edge/src/pay.ts:73,593-624 (blocks only when "1") |
| S0235 | Medium | Live terms count the 365-day credit from the payment date and do not name Moneypenny credit; owner rule is 365 days from the cancellation date | GET /terms section 2.3; fix only on branch housie-1.17.4-occasions (80e7a39, 1da911a) |
| S0313 | Medium | Report mail says "You cannot choose or change a winner" while the organizer Change winner and Host override exist | apps/edge/src/lifecycle.ts:339 vs apps/edge/src/releases.json "Change winner", apps/edge/src/winners.ts |
| S0314 | Low | Join page shows step "1 Tick the boxes" though there are no boxes (no-tick-box rule) | live /z.js = apps/web/public/z.js:220 |
| S0545 | Low | Results key of a finished game still reads participants and the report link; pending.csv:275 still OPEN | apps/edge/src/console-adapter.ts:219 REPORT_READS |
| S0546 | Low | CI red: OWNER_TEST_FREE entry expired 1 Dec still in code | apps/edge/src/worker.ts:371; apps/edge/test/owner-test-free.test.ts 1 fail |
| S0550 | Low | 27 open PRs untriaged, no root KNOWLEDGE.md | gh pr list FChecklist/corporate-tambola --state open (27) |

Test failures judged as environment drift, not live defects: housie-india and ai-enablement (CRLF in Windows checkout; live llms.txt equals the LF repo file), private-site and build-ships-flow (5 s timeout around a build), approvals-1-8/checkin/abuse/ai-privacy/join-plan (5 s timeouts). Not judged in this chunk: rehearsal, game-id-payment, release-1-11-2, stale-common-js, visits-dom, zc-flow-step1, secrets-names-doc.

### 3. Stored evidence_status that was wrong (19)

- S0178, S0182: DISAGREE -> PASS (NOW.md 09:40 and ~10:00 IST 5 Dec: Rs 1 pack set, then restored).
- S0548 (CL-HOUSIE-10): NOT-RUN/Open -> PASS (live pages load gamesbar.js?v=3a9d3d071503).
- BUILT-NOT-LIVE -> PASS (merge/commit is an ancestor of live 3a9d3d0): S0664, S0666, S0667, S0669, S0670, S0676, S0684, S0685, S0686, S0688, S0689, S0692, S0693, S0704, S0705, S0716 (16).

Also worth noting (not counted): S0539 LIVE says 1.16.1, live is 1.17.3 (behaviour still holds); S0316 (C8) is not a real conflict - the 10-1,000 limit is people per Co-host, not number of Co-hosts; S0323 (M3) answered - the new organizer flow sends ties "share" on purpose (commit 316c04f), so S0269 "new games default to next" does not describe console-made games.

### Chunk 02: housie 2/3

### Auditor A, chunk 02 (housie, middle third, 136 rows) - 5 Dec 2026

Live checked: Housie 1.17.3 (3a9d3d0, /version.json), console 0.4.6 (cdb136b), home 2.6.3 (bbdc210). Code read at C:\ct\audA\hs, C:\ct\audA\cs, home263 bbdc210, bgqm, ldqm. Tests: central run res\hs.tsv / cs.tsv (no own test runs). One read-only D1 SELECT (game_record count). No games created, no mail, no payments.

Counts: PASS 82, FAIL 16, PARTIAL 15, NOT-APPLICABLE 13, NEEDS-OWNER 10. New rows: 5 (A-NEW-0201..0205).

### 1. Housie permutation table (topics of this chunk)

Legend: R = covered by a register row (id), N = new row, na = not applicable, P = partial/needs live game.

| role | mode | money | when | device | flag | topic | cell |
|---|---|---|---|---|---|---|---|
| Organizer | any | free (<=10) | before start | desktop | - | create free game, 3/day limit | R S1372, S1373 (FAIL: no per-IP) |
| Organizer | any | free | before | desktop | - | free size listed first | R S1375 |
| Organizer | any | unpaid 11-100 | at start | desktop+mobile | PAY_VIA_CONSOLE=0 | held, cannot be paid | N A-NEW-0202 (FAIL) |
| Organizer | any | paid | before | desktop | PAY_VIA_CONSOLE=0 | pay through console | R S0951 (FAIL), S1227 (PARTIAL, branch) |
| Organizer | any | paid | before | desktop | PAY_VIA_CONSOLE=1 | pay through console | P - only on branch 1.17.4, NEEDS-MONEY |
| Organizer | any | cancelled paid | before | any | - | credit 365 d from cancellation via Moneypenny | R S1369, S1357 (FAIL wording) |
| Organizer | any | unpaid | API | desktop | - | cap 10,001-100,000 | N A-NEW-0201 (FAIL Low) |
| Organizer | 3, 4 | any | before | desktop | - | host calls above 1,000 refused | R S0238 (rule R38, PASS by modes.ts:27) |
| Organizer | 1, 2 | any | before | desktop | - | auto calls any size | R S1083 (PASS) |
| Organizer/Host | any | any | during | desktop | console | console Pause | R S0966 (FAIL) |
| Host | 2, 3 | any | during | desktop | console | console Resume/Start | N A-NEW-0205 (FAIL) |
| Organizer | any | any | after end | desktop | - | delete all player data | R S1345 (PASS) |
| Organizer | any | any | after end | e-mail | - | report PDF to Organizer | R S1347 |
| Host | any | any | after end | e-mail | - | report PDF to Host | N A-NEW-0203 (FAIL), R S1347 |
| Co-host | any | any | after end | e-mail | - | no report | N A-NEW-0203 (correct: none) |
| Organizer | any | paid | - | - | - | rehearsal 3 x 20 people, not counted | R S1089, S1296 |
| Organizer | any | free | - | - | - | rehearsal locked | R S1374 (na, superseded wording) |
| Organizer | any | any | before | desktop | - | Host max 5, Co-host count open | R S1295 (PASS) |
| player | any | any | join | desktop+mobile | - | employee ID / Email ID cleaning | R S1312-S1314 (PASS) |
| player | any | any | before | mobile | - | /z page shell on Android UA | N A-NEW-0204 (PASS) |
| player | any | any | during | mobile | - | reactions | R S1309-S1311 (FAIL: none in Housie) |
| player | 1-4 | any | during | mobile | CLAIM_HOLD=1 | claim pause | R S1125 (PASS) |
| all | - | - | - | - | - | footer, rupee sign, 139 mark, no address | R S1360, S1363, S1116 (PASS) |
| all | - | - | - | - | - | language English only | R S1306 (PARTIAL: Hindi loaded) |
| Co-host | any | paid | before | desktop | - | pays for the game | na in this chunk |

### 2. FAILs

| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0951 | Medium | Housie games over 10 people cannot be paid through the console on live, while console and home say paying is open | hs pages/wrangler.toml:26 PAY_VIA_CONSOLE="0"; console-adapter.ts:170,175 |
| S0966 | Medium | Console shows Pause/Resume for Housie but Housie has no /api/console/control (404) | cs public/screens/control.js:46, public/core/api.js:141; hs console-adapter.ts:152 |
| S1347 | Medium | End-of-game report goes to the organizer e-mail only; Hosts get none; console report path unused | hs lifecycle.ts:317 |
| S1348 | Medium | Report PDF lists every participant with name and mobile (rule: no per-participant rows) | hs report-layout.ts:157, 221-225; report.js:34 |
| S1357 | Medium | Terms 2.3: credit 365 days from date of payment, held by the game (not Moneypenny credit from cancellation date) | live https://housie.corporatetambola.com/terms 2.3 |
| S1369 | Medium | Same as S1357 in code and terms; also on branch 1.17.4 | hs credit.ts:2; h1174 tools/legal/refund-policy.frag.html:7 |
| S0961 | Low | Vendored zc-flow.js in console differs from Housie's (36 lines) | diff hs apps/web/public/pack/zc-flow.js cs packages/game-pack/zc-flow.js |
| S0962 | Low | KNOWLEDGE-MAP names ticketsKnown, absent from code | hs KNOWLEDGE-MAP.md |
| S1151 | Low | Home CHANGELOG/KNOWLEDGE say 2.6.3 not deployed; version.json "pr":"pending"; sitemap lastmod 22 Nov | home bbdc210 CHANGELOG.md:3, docs/KNOWLEDGE.md:2; live /sitemap.xml |
| S1296 | Low | Lucky Draw rehearsal allows 20 people, rule says 10 | ldqm apps/edge/src/rehearsal.ts:17 |
| S1309, S1310, S1311 | Low | Reaction pack missing in Housie (present in Bingo/Lucky Draw) | git grep reaction/bitten in hs = 0 |
| S1350 | Low | Housie mail retry is minutes x6; no 24/36/72 h, no held PDF | hs pay.ts:273-283 |
| S1352 | Low | Console report path exists but no game calls /report/submit | cs functions/_lib/report-core.ts; hs 0 hits |
| S1373 | Low | Demo limit per organizer only, no per-IP limit | hs worker.ts:1635 |
| A-NEW-0201 | Low | API accepts cap up to 100,000 (ruling 10,000); such a game is never payable | hs worker.ts:1626, :2403 |
| A-NEW-0202 | Medium | Unpaid published game is held for ever on live (cannot pay) | hs console-adapter.ts:170-198 |
| A-NEW-0203 | Medium | Hosts get no report | hs lifecycle.ts:317 |
| A-NEW-0205 | Medium | Console Resume/Start for Housie hits a missing route | cs public/core/api.js:141 |

Test-failure notes (not defects): rehearsal.test.ts 1 fail = mail body now starts with the 139-mark line (pay.ts:119), test expects the rehearsal block first; owner-test-free.test.ts 1 fail = expired owner test-account end date (open owner question S0940).

### 3. Stored evidence_status that was wrong (7)

| step_id | stored -> audit | why |
|---|---|---|
| S0814 | BUILT-NOT-LIVE -> PASS | 1.16.0 was deployed; code in live 1.17.3 |
| S1187 | DISAGREE -> PASS | live /version.json 1.17.3 settles it (REG-WEBPAGES L18 still 1.16.1) |
| S1363 | FAIL -> PASS | no visible "Rs n" on live; rupee sign shown; wording tests pass |
| S1153 | FAIL -> NEEDS-OWNER | NXDOMAIN is true but nothing links there; only a redirect decision |
| S1296 | LIVE -> FAIL | Lucky Draw rehearsal cap 20, not 10 |
| S1374 | LIVE -> NOT-APPLICABLE | "Rs 0 - no payment needed" wording superseded |
| S1377 | LIVE -> PARTIAL | no git tag per release since 1.8.3/frozen-1.9.0 |

Also stale: releases.json entries 1.14.0/1.15.0 still say "not deployed"; pending.csv L331 (G-2) still open though done.

### Chunk 03: housie 3/3

### Auditor A - chunk 03 notes (housie, last third: S1378-S1716, 135 rows)

Live Housie 1.17.3, commit 3a9d3d0 (version.json checked 5 Dec). Code read at C:\ct\audA\hs. Tests: C:\ct\audA\res\hs.tsv/hs.log (central runner). Live read-only GETs saved under the session scratchpad live03hs/. 1.17.4 checked with git grep on C:\ct\h1174 branch housie-1.17.4-occasions (head is now 1da911a, not 5e302d4).

Verdicts: PASS 95, NOT-APPLICABLE 21, PARTIAL 13, FAIL 4, NEEDS-MONEY 2. New rows: 8 (A-NEW-0301..0308).

### 1. Permutation table (Housie, topics of this chunk)

Legend: R = covered by register row (id), N = new row (A-NEW-03xx), - = not applicable, open = not verifiable read-only (needs a live game / money / sign-in).

#### Role x stage (any mode)
| role | before start | during | after end / cancelled |
|---|---|---|---|
| Organizer | R S1537-S1554, S1605 | R S1529-S1531, S1425 | R S1563, S1564, S1598, N 0301, N 0303 |
| Host | R S1565, S1592, S1610 (open: live sign-in) | R S1531 (press note) | R S1590 |
| Co-host | R S1566, S1587, S1588 | R S1589-S1591 | - |
| player | R S1522, S1523, S1596, N 0302 | R S1525, S1527, S1524, S1710 (open) | R S1442, S1599, S1714 (open), N 0304, N 0305 |

#### Mode 1-4 x checks
| mode | auto/host calls | lock/pause | size limit | after-start switch |
|---|---|---|---|---|
| 1 auto start + auto calls | R S1529 | R S1527 | - | N 0307 |
| 2 manual start + auto calls | R S1529 | R S1527 | - | N 0307 |
| 3 manual start + host calls | R S1530, S1531 | R S1425 | N 0306 | N 0307 |
| 4 auto start + host calls | R S1530 | R S1425 | N 0306 | N 0307 |

#### Money state x role
| state | Organizer | Host | Co-host | player |
|---|---|---|---|---|
| free (<=10) | R S1580 | - | - | R S1580 |
| paid | NEEDS-MONEY S1602, S1715 | open | R S1589 (no credit view) | - (players never pay) |
| unpaid | R S1558, S1554 | - | - | - |
| cancelled free | R S1598, S1599, N 0301 | - | - | R S1599 |
| cancelled paid | N 0303 (credit 365 days text) | - | - | - |

#### Device x flag
| | desktop | mobile |
|---|---|---|
| player /z | R S1711 (open: full game) | N 0308 |
| organizer /zc | R S1603 | N 0308 |
| flag ?flow=old (previous screens) | R S1535 | R S1535 |
| PAY_VIA_CONSOLE off (live) | NEEDS-MONEY S1602 | same |
| claim pause / ties next vs share | R S1713 (open: live outcome) | same |

### 2. FAILs

| step_id | severity | problem | reproduction |
|---|---|---|---|
| S1511 | Low | "Refer & earn" link still on the player page /z (TA32 asked to remove it); old 1 Nov PASS regex missed "&amp;" | GET https://housie.corporatetambola.com/z -> `<p class="rfoot"><a href="/partner.html">Refer &amp; earn</a></p>`; apps/web/public/z.html:10; wp01-wording.test.ts checks z.js only |
| S1409 | Low | game-code length: server says 4 to 40, the help text still says 3 to 40 | apps/web/public/guide.js:117 (live guide.js) vs apps/edge/src/worker.ts:1623; unchanged on 1.17.4 branch |
| S1381 | Low | docs/PARITY_MAP.md missing in Housie and console repos; home has neither GO_LIVE_CHECKLIST.md nor PARITY_MAP.md | git ls-files in C:\ct\audA\hs, C:\ct\audA\cs, C:\ct\home263 |
| S1389 | Low | "AI crawlers allowed" on home is false: robots.txt disallows GPTBot, ClaudeBot, CCBot etc. (maybe a later deliberate choice - owner to confirm) | GET https://home.corporatetambola.com/robots.txt |
| A-NEW-0301 | Medium | cancel 2nd confirmation uses a tick box "I understand that cancelling cannot be undone" (owner no-tick rule 23 Nov) | apps/web/public/zc.js `id="cancelagree"` (live zc.js), reached from new screens "Cancel this game" |
| A-NEW-0302 | Low | player check-in ticks "This name is correct" / "This mobile number is correct" | apps/web/public/z.js `id="ckokn"`, `id="ckokm"` (live z.js) |

Test failures in hs.log judged for this chunk: zc-flow-step1 (stale "London" label, test drift, fixed on 1.17.4); approvals-1-8 / checkin / join-plan (5.0-5.4 s = bun 5 s timeout on this laptop); private-site / build-ships-flow / housie-india (build step on Windows; live GETs prove noindex/robots/X-Robots-Tag); owner-test-free (OWNER_TEST_FREE end date has passed - date drift, owner free-test window ended); rehearsal.test (REHEARSAL GAME n mail subject assertion - a real mail-wording mismatch, not in this chunk's rows; worth checking by the lead).

### 3. Rows whose stored evidence_status was wrong (9)

| step_id | stored -> audit | why |
|---|---|---|
| S1403 | LIVE -> NOT-APPLICABLE | flags are now committed constants (approvals.ts:29,43; empid.ts:8 = 0), not build-only |
| S1408 | BUILT-NOT-LIVE -> PASS | 47e4fda is now an ancestor of live 3a9d3d0 |
| S1418 | LIVE -> PARTIAL | lucky draw is now a break with 1/3/5/10 winners, not "1-3 draws at end/middle/thirds" |
| S1444 | LIVE -> PARTIAL | default verify "mobile" still asks name/mobile/e-mail; ID-only only in "id" mode |
| S1510 | FAIL -> PASS | no "engagement"/"private" in player text today |
| S1511 | PASS -> FAIL | Refer & earn footer link still on /z |
| S1543 | LIVE -> NOT-APPLICABLE | "Which ID?" replaced by one ID field (ID-invite rule) |
| S1571 | LIVE -> NOT-APPLICABLE | consent version is 2026-11-01 now |
| S1578 | PASS -> PARTIAL | sign-in POST not re-run; owner free-test window ended (owner-test-free.test.ts) |

Also: S1407 (NOT-RUN, open) -> PARTIAL: TT-15 fixed by double-pay tests; TT-24, CRD-10/11 last run 31 Oct = fail, not re-run.

### Chunk 04: bingo

### Chunk 04 (bingo) - auditor A notes, 5 Dec 2026

Live: bingo.corporatetambola.com /version.json = 1.8.1, commit d4b7c35c7893 (matches C:\ct\bgqm HEAD). Health: ok, pay_via_console:false, console_keys:true, free_only:true, problems []. /api/mode LIVE.
Tests: central run res\bg.tsv (175 files, 2398 pass, 1 fail ai-mail.test.ts, pages.test.ts timeout). Every test named by a row in this chunk is in the TSV with exit 0 (all pass); none had to be run by this worker.
Bingo has no Housie modes 1-4: one mode only (auto start + auto calls, docs/BINGO_GAME.md:15), so "mode" below = Bingo's settings (pattern set, winnerCap, size).

### 1. Permutation table (Bingo)

Legend: row = covered by register row; NEW = new row in chunk-04-new.csv; n/a = not applicable.

| Role | Free (<=10) | Paid (console) | Unpaid published | Cancelled paid |
|---|---|---|---|---|
| Organizer - before start | S0328, S0329 | S0354, S0358, S0359 (flag off), A-NEW-0402 legacy path | S0335 | S0393, S0361, A-NEW-0405 |
| Organizer - during play | S0366, S0367, S0368, S0373 | same (pause <=2000 only, S0366) | n/a (does not start) | n/a |
| Organizer - after end | S0394-S0396, S0388/S1300 override, S0406 | S0402 billing kept | n/a | S0393 reopen within 365 d |
| Host - before start | S0390 (key after approval), S0391 | n/a (Host does not pay) | z.js:676 banner (S0335) | A-NEW-0406 reopen allowed |
| Host - during play | S0390 pause/resume, S1698 (PARTIAL) | same | n/a | n/a |
| Host - after end | S0388 override (FAIL vs rule) | - | - | - |
| Co-host - before start | A-NEW-0407 role screen (FAIL) | n/a | - | A-NEW-0406 refused |
| Co-host - during play | S0373 announce, S1698 (PARTIAL) | - | - | - |
| Participant - before start | S0339-S0347 IDs/waiting | S0335 waits for pay | S0335 "Payment pending" | n/a |
| Participant - during play | S0350 late join, S0378 claim banner, S0380 quorum, S0364 letter+number | same | n/a | n/a |
| Participant - after end | S0400-S0403 retention, S0404 winner confirm (PARTIAL) | same | n/a | n/a |

| Device / flag | Covered by |
|---|---|
| desktop pages | S0328, S0409-S0419 (live crawl) |
| mobile UA pages | A-NEW-0403 (PASS); phone game screens not browser-checked (PARTIAL rows) |
| big screen | A-NEW-0408, S0373 |
| 404 / private | A-NEW-0404, S0419, S0562 |
| PAY_VIA_CONSOLE off (live) | S0357 (FAIL), A-NEW-0402 (FAIL), S0354/S0355 (PARTIAL) |
| PAY_VIA_CONSOLE on | n/a on live; tests only (console-paid, payfirst, console-pay-off) |
| LOGIN_VIA_CONSOLE off (live) | S0332 (PASS: off as owner wants), S0326/S0327 + A-NEW-0401 (FAIL: own sign-in live) |
| APPROVAL_RULES_FROM_MS (2099, off) | S0351, S0430 (NEEDS-OWNER) |
| winnerCap off/on | S0383, S0752 |
| pattern set | S0381, S0382, S0384, S0386 |

### 2. FAIL list

| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0357 | High | Payment not limited to PAY_VIA_CONSOLE=1: with flag '0' Bingo's own Razorpay pay pages/routes stay open | GET /pay, /paylink, /paytest = 200; /api/payments/status mode razorpay LIVE; console-origin.ts:2, console-pay.ts:242-249, pay.ts:69 |
| A-NEW-0402 | High | Same root: own checkout outside the console chain on live | as above; /api/org/credit 403 not 410 |
| S0394 | High | Owner rule "PDF to organizer + hosts within 3 h, retries 24/36/72 h" not built | lifecycle.ts:31-33, 242-243 |
| S0426 | High | X6 conflict unresolved (same as S0394) | lifecycle.ts:31-33, 253 |
| S1699 | High | Report mail is a link, not a PDF, contact e-mail only | lifecycle.ts:242-253 |
| S0326 | Medium | Own sign-in and own pay page still served on the game site | GET /signin 200, /pay 200; console-pay.ts:255 |
| S0327 | Medium | "One login (home)" untrue while /signin works | same |
| A-NEW-0401 | Medium | Own sign-in page live (LOGIN_VIA_CONSOLE off) | GET /signin 200 |
| S0361 | Medium | Credit 365 days from PAYMENT date, kept in Bingo; owner rule = Moneypenny credit, 365 d from CANCELLATION | cancel.ts:4,15 |
| A-NEW-0405 | Medium | same as S0361 (cancelled paid permutation) | cancel.ts:4,15,59 |
| S0388 | Medium | Organizer/Host can change or remove a winner (override) despite "nobody can" | worker.ts:780, 2093; winners.ts:165-179 |
| S0396 | Medium | Report mail promises every participant's name and mobile; owner rule: no per-participant rows | lifecycle.ts:252, 258 |
| S0397 | Low | Report PDF has no १३९ mark (only report.html page) | reportgen.js / report.js: no mark139 |
| S0398 | Low | Sender is hello@, owner rule emma@ | apps/edge/wrangler.toml:20; no 'emma@' in repo |
| S0431 | Low | X11 same as S0398 | same |
| S0413 | Low | Consent points "I am 18 or older", "players", "allowed in my State" still shipped and sent as agreed | consent.js:9,15,35,38 |
| S0422 | Low | docs/BINGO_GAME.md:33 still "Ties share the prize" | docs/BINGO_GAME.md:33 vs 56-59 |
| S0423 | Low | docs/BINGO_GAME.md:43 invite "1 to 10" vs code 4 | config.ts:103 |
| S0556 | Low | No /changes link in footer; /changes 404 | live footer; GET /changes |
| S0908 | Low | G-9 partly fixed; /changes link still missing | same |
| S0557 | Low | ₹10,000 prize-tax (TDS) sentence still on /guide | GET /guide |
| S0559 | Low | No CI in corporate-bingo (.github absent) | bgqm root |
| S0952 | Low | same (no GitHub Actions) | bgqm root |
| S0564 | Low | No KNOWLEDGE.md in root; 10 open PRs not triaged | gh pr list FChecklist/corporate-bingo |
| S0910 | Low | US leftovers: ₹-only console, Diwali examples, partner page ₹ only, IST times | zc.js:65,125; ai-link.ts:180; GET /partner; lifecycle.ts:243 |
| S1150 | Low | F10 US leftovers remain (footer fixed) | same |
| A-NEW-0407 | Low | Co-host role screen: "Press the button to take the Co-host role. You can then invite people and pay." | zc.js:1099-1101 |

### 3. Stored evidence_status that was wrong / stale (19)

| step_id | stored -> verdict | why |
|---|---|---|
| S0556 | LIVE -> FAIL | changes link not on live |
| S0557 | LIVE -> FAIL | prize-tax sentence still on /guide |
| S1145 | FAIL -> PASS | console /games/ now says "Free up to 10 people"; "20 people" gone |
| S1188 | DISAGREE -> PASS | /version.json 1.8.1 = VERSIONS.csv L4 |
| S0558 | BUILT-NOT-LIVE -> PASS | १३९ live since 1.8.0 |
| S1230 | BUILT-NOT-LIVE -> PASS | bingo-question-marks shipped as live 1.8.1 (d4b7c35) |
| S0660, S0699, S0707, S0708, S0709, S0735, S0736, S0752, S0805, S0806, S0807, S0861, S0902 | BUILT-NOT-LIVE -> PASS | merged commits are ancestors of live d4b7c35 (deployed) |

Also notable (stored UNKNOWN/NOT-RUN, now FAIL): S0326, S0327, S0357 (stored BUILT-NOT-LIVE, but the own pay path is LIVE), S0361, S0388, S0394, S0396, S0397, S0398, S0413.

### 4. Other observations
- /api/payments/status reports freeCap:100 (FREE_CAP, only used when freeLaunch; freeLaunch is false) - not a defect today.
- Console /games/ Bingo card says "Players press Claim when they have a winning line" (not checked further; console chunk).
- Live 100 test (NOW.md:7,12) used a hand-written D1 waiver; no code path can make a free game over 10 today (OWNER_TEST_FREE expired 1 Dec, S0435).

### Chunk 05: modes

### Chunk 05 (area: modes) - auditor A worker notes, 5 Dec 2026

Live code read: Housie hs@3a9d3d0 (1.17.3), console cs@cdb136b (0.4.6), Bingo bgqm@d4b7c35 (1.8.1), Lucky Draw ldqm@89bc424 (1.6.1). Tests: central run res\*.tsv. Live GETs: housie zc-flow-tambola.js, zc.js, board.js, /z (Android UA), version.json; luckydraw /api/mode; bingo /terms (301 to home /terms).
No live game was made (auditor A rule): every row that needs one is PARTIAL with the code path named.

Verdicts: 146 rows. PASS 99, PARTIAL 29, NEEDS-MONEY 7, NEEDS-OWNER 5, FAIL 6. New rows: 15 (A-NEW-0501..0515: 10 PASS, 3 PARTIAL, 2 FAIL).

Key context for the G1-G4 rows: the 4-mode games ran on 4 Dec on live **1.17.0**. Live is now 1.17.3 (includes 1.17.2 fixes + claim pause). Re-proven live on 1.17.3 with 10 players: mode 1 (g1f E6hf4cm, NOW.md:180), mode 2 (g4f E6hf4cm-MTTK, NOW.md:188), mode 3 (Ezc5re4, NOW.md:236). **Mode 4 is not re-proven on 1.17.3**: the re-run Enujzfe-4G79 called 0 numbers because the laptop's host presser tab froze (NOW.md:261).
Mode-number mapping used by the test file: G1 = mode 1, G2 = mode 4, G3 = mode 3, G4 = mode 2 (matches the owner numbering in the row permutations).

### 1. Permutation tables (Housie; c = covered by a register row, n = new row A-NEW-05xx, x = not applicable)

#### a) Mode x role x phase
| mode | Organizer before | Organizer during | Organizer after | Host before | Host during | Co-host | player during |
|---|---|---|---|---|---|---|---|
| 1 auto start + auto calls | c S0038-48 / n 0502,0504,0506 | c S0053-54 / n 0509 | c S0061-67 | n 0502 | c (Host pause S1292) / n 0509 | c S1682, S0068 / n 0512 | c S0051,S0062 |
| 2 manual start + auto calls | c S0140-150 / n 0501,0505,0507 | c S0155-156 / n 0509 | c S0163-169 | c R79 S0279 / n 0501 | n 0509 | c S0170 / n 0512 | c S0153,S0164 |
| 3 manual start + host calls | c S0106-116 / n 0501,0503,0505 | c S0121-122 / n 0508,0510 | c S0129-135 | n 0503 | c S0122, S1684, S1685 / n 0508,0510 | c S0136 / n 0512 | c S0119,S0130 |
| 4 auto start + host calls | c S0072-82 / n 0502,0507 | c S0087-88 / n 0508,0510,0513 | c S0095-101 | n 0502 | c S0088, S1686, S1687 / n 0510,0513 | c S1683, S0102 / n 0512 | c S0085,S0096 |

#### b) Mode x money state
| mode | free (<=10 / waiver) | paid (console + Moneypenny credits) | unpaid | cancelled |
|---|---|---|---|---|
| 1 | c G1 rows (waiver), g1f | c S1670 NEEDS-MONEY (PAY_VIA_CONSOLE=0 live) | c S0045 'payment pending' | n 0515 FAIL |
| 2 | c G4 rows, g4f | c S1671 NEEDS-MONEY | c S0147 | n 0515 / 0505 (Start never pressed) |
| 3 | c G3 rows, S1235 | c S1672 NEEDS-MONEY | c S0113 | n 0515 / 0505 |
| 4 | c G2 rows | c S1673 NEEDS-MONEY | c S0079 | n 0515 |

#### c) Mode x device x flag x connection
| mode | desktop | mobile (organizer/host on phone) | claim pause on | claim pause off | host disconnect / reconnect |
|---|---|---|---|---|---|
| 1 | c G1 | x organizer: c S1604 (375 px) | c (other chunk, g1f) | x (flag is on live) | n 0509 PARTIAL |
| 2 | c G4 | x | c (g4f) | x | n 0509 PARTIAL |
| 3 | c G3 | c S1684 PARTIAL | x hold never in host-call mode (S1688, other chunk) | c by design | n 0510 PARTIAL, c S1201 (F9) |
| 4 | c G2 | c S1686 PARTIAL | x as mode 3 | c by design | n 0510 PARTIAL, c S1201 |

#### d) Other games x mode
| game | mode 1 | mode 2 | mode 3 | mode 4 | pause by Host |
|---|---|---|---|---|---|
| Bingo | live (only mode) | c S1694 NEEDS-OWNER | c S1695 NEEDS-OWNER | c S1696 NEEDS-OWNER | c S1454 PARTIAL (Host key path exists, worker.ts:1399) |
| Lucky Draw | x (draw, no calls) | x | x | x | c S1292 PARTIAL (worker.ts:1419) |
| 3 hidden games | x hidden by owner ruling | x | x | x | x |

Cross-cutting new rows: 0504 change after start, 0506 change list by role, 0511 clone x mode, 0514 repo mode numbering.

### 2. FAIL list
| id | severity | problem | reproduction |
|---|---|---|---|
| S0066, S0100, S0134, S0168 | Medium | C4: report e-mail to the organizer carries a link, not the PDF (same in every mode); still open, not fixed on h1174 | hs@3a9d3d0 apps/edge/src/report-email.ts:1-2,16 (no attachment code); ai-functions.ts 'report' entry; NOW.md:15, :134 |
| S1201 | Low | F9: no warning to keep the Host console tab in front; a frozen background tab stops host calls (recurred 5 Dec, NOW.md:261) | hs zc.js:1136-1153, no visibilitychange handler; live GET zc.js has 0 'visibilitychange' |
| S1290 | Medium | Decision 4 (all 4 modes for Tambola AND Bingo) marked LIVE; Bingo has auto start + auto calls only | bgqm docs/BINGO_GAME.md:15; owner may confirm the Bingo waiver (X7) |
| A-NEW-0514 | Low | Repo numbers the modes differently from the owner (modes.ts:2: 2 = auto start + manual play; docs/flow/08-four-modes.md:15-16) | hs apps/edge/src/modes.ts:2 |
| A-NEW-0515 | Medium | Cancelled paid game: live credit runs 365 days from the ORIGINAL PAYMENT date, owner ruling (5 Dec) says from the cancellation date, as Moneypenny credit | hs apps/edge/src/credit.ts:2-3,36; cancel.ts:4 (same on h1174) |

### 3. Rows whose stored evidence_status was wrong (19)
| step_id | stored -> audit | why |
|---|---|---|
| S0043, S0077, S0111, S0145 | FAIL -> PASS | F1 'Adding...' ~15 s was fixed in 1.17.2 (people.ts batches of 50, people-batch-1-17-2.test.ts 3/0), now live in 1.17.3; NOW.md:134 still calls it unfixed (stale). Live timing not re-measured |
| S0100 | NOT-RUN -> FAIL | same C4 e-mail as G1/G3/G4: code shows a link, no PDF |
| S0137, S0171 | PASS -> PARTIAL | cited TEST-HOUSIE-RULES-2026-12-04.md has no run results (read-only research) |
| S0070, S0104, S0138, S0172 | PASS -> PARTIAL | NOW.md records the game but no CL-*.csv mentions the game IDs |
| S0237, S0238, S0279 | UNKNOWN -> PASS | rules hold in code at live commit, tests pass (modes 20/0, beacon modes 23/0, hostcalls 7/0, v2-host 14/0) |
| S1468, S1474 | UNKNOWN -> PASS | LD /api/mode LIVE; console control room code + roles-matrix 41/0 |
| S1290 | LIVE -> FAIL | Bingo part not built |
| S1292 | LIVE -> PARTIAL | the 1 Nov "verified" was "string only"; pause/resume not run live by auditor A |
| S1367 | LIVE -> NEEDS-MONEY | 1 Nov verification itself says "cited, not re-tested (live money)" |

### 4. Other observations (not FAIL rows)
- Live Housie PAY_VIA_CONSOLE = "0" (pages/wrangler.toml:26): the paid console path for Housie (S1670-1673) is built on h1174 (b6a1db1) but not live.
- owner-test-free.test.ts fails at the live commit: the OWNER_TEST_FREE accounts' end dates have passed (test:24). Owner test accounts are no longer free.
- zc-flow-step1.test.ts 1 fail (London clock not among the "elsewhere" clocks) - test/code drift, Step 1 itself is live.
- Pause rows S1685/S1687 expect "a full 12 s gap after Resume" in host-call modes; in modes 3/4 there is no timer, the next number comes ~6 s after the Host's next press. The full-gap rule (resume-full-gap.test.ts 10/0) applies to modes 1/2.
- F12 (Payment pending flash before "Free up to 10 people") and F11 (copy code "E6hf4cm-MTTK") still open, cosmetic.

### Chunk 06: rules

### Chunk 06 notes (auditor A worker): rules area, 147 rows

These rows are the Tambola Standard (W/F/C/U/L/E/MC/MY), CL-RULES-MONEY-PROCESS, CL-RULES-WORDS, 3 NOW.md log rows, 29 memory-note rows and S1740.

### How the rows were checked
- Live GETs on 5 Dec, read-only. The pages and the JS/CSS served by home, console, housie, bingo and luckydraw were saved to the worker scratchpad and searched with comments stripped:
  - console: screens/*, core/*, gamesbar.js, /games/
  - games: zc.js, z.js, site.js, common.js, consent.js, zgame.js, app.css and all legal pages
- Home was read from the built dist of bbdc210 (C:\ct\audA\hm\dist), which is the live commit. The 5 home pages fetched live matched it.
- Code was read at the live commits: hs 3a9d3d0, bgqm d4b7c35, ldqm 89bc424, cs cdb136b.
- Test results came from res\*.tsv and *.log. The worker ran no tests itself; free RAM was 615 MB.
- No browser was used and no live game was made. Rows that need either one are PARTIAL.
- Owner ruling 3 Dec (pending.csv OWNER-RULING-3DEC): the price table is 2,399 / 3,499 / 4,699 ... and the cups are 100/250/500 plus "See all sizes". This supersedes the 23 Nov three-cup prices of 2,872 / 4,872 / 7,882. S0618 is therefore NOT-APPLICABLE and MY6 (S0532) is PASS.

### 1. Permutation tables

#### A. Rule x site (H=home C=console Ho=Housie B=Bingo L=Lucky Draw). Cell = what live shows today -> the row that covers it
| Rule | H | C | Ho | B | L | Row |
|---|---|---|---|---|---|---|
| No blunt/no-refund line | ok | ok | ok | FAIL zc.js:756 | ok | S0440, S0499, A-NEW-0605 |
| we/our/us | ok | ok | ok | ok | ok | S0441 |
| erase | ok | ok | ok | ok | ok | S0442 |
| harsh words | ok | ok | FAIL ("you must", "Blocked") | catalogue only | catalogue only | S0444 |
| Rs / cash | ok | ok | FAIL cash (z.js) | ok | ok (test fails on comments only) | S0445, A-NEW-0609 |
| Housie name | ok | ok | FAIL game log "Housie / Tambola" | ok | ok | S0446 |
| R1 free wording only | ok | ok | ok | FAIL "· ₹ 0" | FAIL "Demo game · ₹0" | S0447 |
| Fairness "digitally signed" | FAIL | - | ok | FAIL | - | S0450 |
| Prizes line | ok | - | FAIL | ok (legal pages) | FAIL | S0453 |
| Console-only sign-in/checkout | ok | ok | FAIL own sign-up | hidden, code still there | CONSOLE_ONLY redirect | S0456, S0457, A-NEW-0601..0604 |
| Hidden games not shown | ok | ok (built bar) | FAIL game log | ok | ok | S0465, S0475, S0490, A-NEW-0610 |
| Tick boxes | ok | ok | FAIL check-in boxes | FAIL cancel "Tick to confirm" | ok | S0495, A-NEW-0606 |
| 18+ line | ok | ok | FAIL z.js:14 | ok | ok | S0497, A-NEW-0607 |
| 139 mark | ok | ok | ok | ok | ok | S0641 |
| Language dropdown | FAIL | FAIL | FAIL | FAIL | FAIL | S0492, S0510 |
| Grievance mailbox grievance@ | FAIL | - | FAIL | FAIL | FAIL | S0501 |
| One common legal doc | own | none | own | 301 to home | own | S0494 |
| Owner refund sentence (5 Dec) | FAIL | FAIL | FAIL | FAIL | FAIL | S1740 (built on branches, not live) |

#### B. Role x stage x device (console-only gate / wording), flag PAY_VIA_CONSOLE off, free_only on
| Role | Stage | Desktop | Mobile | Covered by |
|---|---|---|---|---|
| Organizer, Housie home | before | FAIL own sign-up | FAIL own sign-up | A-NEW-0601, A-NEW-0602 |
| Organizer, Bingo home | before | PASS (buy hidden) | PASS | A-NEW-0603 |
| Organizer, LD home | before | PASS (CONSOLE_ONLY) | n/a, same JS | A-NEW-0604 |
| Organizer, free game 4th in 24h | before | limit PASS, Housie wording FAIL | same | S0461, A-NEW-0608 |
| Organizer, paid, cancelled | before start | Bingo FAIL wording | same | A-NEW-0605 |
| Organizer, paid | during/after | NEEDS-MONEY | NEEDS-MONEY | S0462, S0533-S0538 |
| Host / Co-host | before/during | first-person organizer strings FAIL (Housie) | same | S0469 |
| Player | during (check-in) | FAIL tick boxes | FAIL | A-NEW-0606 |
| Player | any | FAIL 18+ line, prize "cash" | FAIL | A-NEW-0607, A-NEW-0609 |
| any | after (game log) | FAIL hidden games | FAIL | S0465 |
| Housie modes 1-4 | - | not-applicable to word rules (same screens in every mode) | - | - |

### 2. FAIL list (52 rows + 7 new rows)
| step_id | sev | problem / reproduction |
|---|---|---|
| S0456 / S0631 / S1629 | High | Housie home button "Create your Corporate Housie (Tambola)" opens its own sign-up and makes an organizer account on the game site. Path: https://housie.corporatetambola.com/ #payBtn -> site.js openFree -> POST /api/start (hs worker.ts:1104). This breaks the console-only rule. |
| S0457 | Medium | Same Housie button does not go to the console. |
| S0465 / S0475 / S0490 | Medium | The Housie game log lists the hidden games (Tic Tac Toe, Snakes & Ladders, Luck by Chance) from the stale bundle https://housie.corporatetambola.com/zgame.js, through gamelog.js:79-80. The source more-games.ts has only 3 games. |
| S0446 / S0637 | Medium | The same game log row calls the game "Housie / Tambola". |
| S0467 / S0620 | Medium | Every game still serves its own "Publish and pay" /pay page and the Razorpay checkout in common.js. The console pay path is built but off. |
| S0494 | Medium | There is no single common legal document. Home, Housie and LD each have their own terms. Bingo redirects to home. |
| S0495 / S0642 | Medium | Tick boxes: Housie z.js has check-in boxes "This name is correct" and "This mobile number is correct". Bingo zc.js has a cancel box "Tick to confirm". |
| S0529 | Medium | The games' /api/console/capabilities expose rupee/USD prices (inrMinor), not credits. |
| S1635 | Medium | Single login at the console is broken by the Housie own sign-up. |
| S1740 | Medium | The owner refund sentence ("...comes back as Moneypenny Credits, valid for 365 days...") is on 0 live sites. It is built only on unmerged branches. pending.csv:388 is still open. |
| S0440 / S0499 / S0621 / S0643 | Low | Bingo zc.js:756 says "There is no refund." |
| S0444 | Low | Housie zc.js "you must" and console.js "Blocked" pill. |
| S0445 | Low | Housie z.js:964 says a prize "may come as cash". |
| S0447 / S0638 | Low | LD "Demo game · 10 people · ₹0"; Bingo "Free up to 10 people · ₹ 0". |
| S0449 | Low | The ID phrase is not used everywhere. Housie also says "Customer ID". |
| S0450 | Low | The home and Bingo fairness line has no "digitally signed". |
| S0453 | Low | The approved prizes line is missing on Housie, LD and console. |
| S0455 / S0508 | Low | Sentences over 25 words: Housie 49, LD 40, home 9, Bingo 6. |
| S0466 / S1649 | Low | No "who-played chain 365 days" retention line. Invitation records are deleted in 24 h. |
| S0469 / S0644 / S1623 | Low | Housie organizer screens use first person ("I will decide later", "Only my employees"). The LD you-voice test fails. |
| S0480 / S0493 | Low | Home theme is maroon #7A1022 and console is #0A2A66; the brand blue is #0B3D91. Owner look decision still open. |
| S0486 | Low | Game footers have no /changes link, and /changes returns 404. Bingo and LD stamps have no IST. |
| S0492 / S0510 / S0511 | Low | No language dropdown or hreflang on any site. The language system has not started. |
| S0497 | Low | Housie z.js:14 says "Participants are 18 or older." |
| S0501 | Low | The grievance mailbox is hello@, not the grievance@corporatetambola.com the owner gave. |
| S0506 | Low | The console footer has no "(c) 2026 Rajat Agarwal" line. |
| S0514 | Low | Bingo (USA market) /partner page shows rupees only. |
| S0515 | Low | Console shows every time in IST; US pages do not use a US time zone. |
| S0516 | Low | Mixed spelling: Colour/Color, organiser/organizer. |
| S0517 / S0520 / S0526 / S1638 | Low | The Moneypenny Chat widget is not mounted on any site. |
| S0639 | Low | Console uses "players": "/games/ The game claims for the players" and "See what players see". |
| New A-NEW-0601/0602 | High | Housie own sign-up, desktop and mobile. |
| New A-NEW-0605 | Low-Med | Bingo paid-cancel wording. |
| New A-NEW-0606 | Medium | Housie check-in tick boxes. |
| New A-NEW-0607, 0608, 0609 | Low | 18+ line; "Three demo games a day" wording; "cash". |

### 3. Rows whose stored evidence_status was wrong (22)
- The stored FAIL is now fixed on live, so my verdict is PASS: S0441, S0442, S0443, S0448, S0461, S0477, S0479, S0485, S0496, S0532 (3 Dec ruling).
- S0462: stored FAIL -> NEEDS-MONEY. The compare doc itself says YES. Only the paid half is unproven.
- The stored LIVE does not hold, so my verdict is FAIL: S0631 (console-only gate) and S0644 (console voice).
- The stored LIVE is only partly true, so my verdict is PARTIAL: S1231 and S1232. Housie 1.17.4 is not live.
- The stored BUILT-NOT-LIVE is actually live today, so my verdict is PASS: S0633, S0634, S0636, S0640, S0641.
- S0618: stored BUILT-NOT-LIVE -> NOT-APPLICABLE. Superseded by OWNER-RULING-3DEC.
- S0629: stored NOT-RUN -> PASS. Version and release notes are live.

Counts: FAIL 52, PASS 34, NOT-APPLICABLE 33, PARTIAL 23, NEEDS-MONEY 5. Total 147. New rows: 11 (7 FAIL, 4 PASS).

### Chunk 07: console

### Chunk 07 (console) - auditor A notes, 5 Dec 2026

Live checked: console 0.4.6 cdb136b (version.json, also corporate-console.pages.dev), games Housie 1.17.3 / Bingo 1.8.1 / Lucky Draw 1.6.1 health = console_keys:true, pay_via_console:false, free_only:true. Console suite at cdb136b: 85 files, 1098 pass, 3 fail (stale release-0-4-6 'not deployed' + 2 sitemap lastmod), smoke-pay timed out. Not live: console 0.4.7 branch console-cancel-credit 7d9a72d.

### 1. Console permutation table

Legend: R=covered by register row (id), N=new row A-NEW-07xx, T=proven by test at live commit, -=not applicable, X=impossible on live today (games free_only:true).

#### Roles x game (through the console)

| role | Housie | Bingo | Lucky Draw |
|---|---|---|---|
| Organizer | R S0581/S1165 (walked live, NOW.md) | R S0581 (BINGO-100) | R S0579/S1170 (code+GET; no walk) |
| Host | T roles-matrix 41/0, scoped key worker.ts:995 | T, scoped key worker.ts:857 | N A-NEW-0702 FAIL (not wired, own links) |
| Co-host | T roles-matrix (no Start/Pause) N A-NEW-0709 | - (status-matrix: Co-host only where engine has it, Tambola) | N A-NEW-0702 FAIL |
| player | R S1325 / N A-NEW-0706 (check-in ticks FAIL) | - (game chunk) | - (game chunk) |
| other company key | N A-NEW-0708 PASS (T) | same | same |

#### Money state x time (console, any game)

| state | before start | during | after |
|---|---|---|---|
| free (<=10) | T publish-step-no-payment 4/0, create.js:50; R S1481/S0916; F12 label flash R S1211 FAIL | R S0581 (Housie walked) | R S1488 report/clone T |
| paid | X (pay_via_console:false x3) R S1146/S0177 FAIL; pay step itself T pay-step 15/0, N A-NEW-0703/0704 PASS (live GET) | X | X |
| unpaid (waiting payment) | N A-NEW-0707 PASS (Host/Co-host never told to pay, T status-matrix) | X | - |
| cancelled paid -> Moneypenny credit (0.4.7) | R S1734 PARTIAL (branch), N A-NEW-0701 FAIL (live billing promises it, no mechanism) | R S1736 PARTIAL (after start: none) | R S1736 |
| cancelled repeat / Moneypenny down / Billing 'Your credit' | R S1735 / S1737 / S1738 PARTIAL (branch tests named, not live) | - | - |
| cancelled free or unpaid | R S1736 PARTIAL (branch) | R S1736 | - |

#### Device x flag

| | PAY_VIA_MONEYPENNY=1 (live) | flag off (pay step dark) |
|---|---|---|
| desktop | R S0584/S1162 (T pay-core 29/0, live GET sign-in reply) | T (cancel-credit branch test 'pay step dark means nothing runs'; live n/a) |
| mobile | N A-NEW-0710 PASS (GET, viewport) ; R S1718 PARTIAL (no phone walk) | - |
| pay overlay | R S1719 NEEDS-MONEY (iframe zc-flow.js:759, T payframe-csp 2/0) | - |

Not covered and not feasible without a browser/live game: real phone create+publish, real payment overlay text, Lucky Draw organizer walk.

### 2. FAIL list

| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0177 | Medium | Housie 1.17.1 pay-on (PAY_VIA_CONSOLE=1) never deployed; a paid Housie game cannot be paid through the console today. | GET housie.corporatetambola.com/api/status/health: pay_via_console:false, free_only:true; /version.json 1.17.3 (3a9d3d0); NOW.md ~10:40 block 'Housie live 1.17.3 has no pay-on' |
| S0576 | Low | Expected (0.4.5 both sides) is stale; today live 0.4.6 and VERSIONS.csv not updated (Gate R). | GET /version.json = 0.4.6 (cdb136b, 5 Dec); ops-register VERSIONS.csv L2 still 0.4.5 (2026-12-02); CS CHANGELOG.md:6 '0.4.6 - 4 Dec 2026 (not deployed)' |
| S0583 | Low | Pages PASS, console e-mails lack the mark (GATES.md Gate A.7/D.5 require it in e-mail templates). | Pages: GET /signin and / show १३९; tests/mark139.test.ts: 19 pass 0 fail (auditor A run 5 Dec @ live commit). E-mails: corporate-console@cdb136b functions/_lib/auth-core.ts:190 sign-in code mail is pl |
| S0586 | Low | Default branch is not the live release and 7 PRs still open (Low, hygiene). | git ls-remote origin HEAD -> claude/master-console-complete-882589 at 0328e97 (0.4.5 stamp, behind live cdb136b); open PRs #3,#5,#6,#7,#8,#9,#10 (gh pr list); docs/KNOWLEDGE.md present; packages/game- |
| S0918 | Low | The same versioning fault recurs for 0.4.3-0.4.6; fixed on branch console-cancel-credit (release tests rewritten), not live. Home 2.2.1 part not re-checked (hom | corporate-console@cdb136b CHANGELOG.md:90 0.4.1 now LIVE with ids (that part fixed); default branch head 0328e97 is an ancestor of live (no longer diverged, only behind); but CHANGELOG.md:6,23,52 say  |
| S1146 | Medium | Half fixed: still no one can pay for a game today (game switches off, Housie pay-on not deployed). | Console side now open: corporate-console@cdb136b wrangler.toml:19 PAY_VIA_MONEYPENNY="1", live GET /pay/quote answers 'Please sign in...' (not 503). Game side: GET /api/status/health on housie, bingo, |
| S1159 | Low | Not ported. No leak today (no one-game keys exist), but Host/Co-host cannot open a Lucky Draw game through the console (A-NEW-0702). | corporate-luckydraw@89bc424: no scopedKeyMayCall anywhere; apps/edge/src/console-adapter.ts:100 mintKey throws 'Host and Co-host keys through the console are not wired in this game yet' (only account- |
| S1161 | Low | CI for Bingo still missing; other US items not re-verified (Bingo chunk). | corporate-bingo@d4b7c35 (= live 1.8.1) has no .github/workflows directory (no CI); OCC list zc.js:125 keeps 'Diwali party' (owner 5 Dec: Bingo list unchanged) |
| S1163 | Low | Home still has no telemetry, so visitors-by-source cannot work for home. TTT/Snakes/Luck hidden (n/a). | home 2.6.3 (C:\ct\audA\hm) has no telemetry code (CHANGELOG.md:87 'no beacon'); bingo d4b7c35 has pages/functions/api/telemetry.ts; GET /api/telemetry = 404 on home, bingo, housie, luckydraw (POST rou |
| S1173 | Medium | Rule broken for the console 0.4.6 deploy: the money-chain URL change was deployed without 2 audits on the exact commit (owner said deploy; tests 45/45 only). | GATES.md Gate A ('a new commit = both audits again') + Gate D.1; console 0.4.6 audits.csv:201-202 on 8a8f551 only, deployed cdb136b (6712ffc changed MNP_URL, the payment endpoint) - releases.csv:113 |
| S1185 | Low | Records disagree with live (VERSIONS.csv/REG-WEBPAGES not updated). | GET /version.json 0.4.6 (cdb136b); VERSIONS.csv L2 0.4.5 (2 Dec); REG-WEBPAGES row 0.4.5 (e32143c3); releases.csv:113 + NOW.md say 0.4.6 |
| S1202 | Low | F6 (= F15) still open on live; F1/F3/F4/F5 not re-verified without a live game. | NOW.md:17 F1-F6; F6 still in corporate-console@cdb136b public/screens/createfrom.js:90-91 (onGame re-renders pickList while chosen is null), unchanged on branch console-cancel-credit |
| S1209 | Low | Still on live and on 1.17.4. | corporate-tambola@3a9d3d0 apps/web/public/zc.js:1004 publish box for a free game always says 'The game starts on time by itself' (no check of start mode); same text on branch housie-1.17.4-occasions z |
| S1210 | Low | Unchanged on live (design of the copy id); Low. | corporate-tambola@3a9d3d0 apps/edge/src/clone.ts:60,72 copy id = old code + '-' + 4-char suffix; zc.js:1747 'Could not refresh' retry loop on the old screen |
| S1211 | Low | Still on live; Low. | corporate-tambola@3a9d3d0 apps/web/public/zc.js:118 payLabel: free-10 game shows 'Payment pending for this game' until the waiver/paid state loads, then 'Free up to 10 people' |
| S1212 | Low | Still on live and not fixed on 0.4.7. | corporate-console@cdb136b public/screens/createfrom.js:90 api.listGames onGame -> pickList() whenever chosen is null, so a slow game list redraws the list under the click; file unchanged on console-ca |
| S1236 | Low | Hidden games are still shown to players on Housie; open decision still open. | GET housie.corporatetambola.com/zgame.js (1.17.3) lists Tic-Tac-Toe, Snakes & Ladders, Luck by Chance with URLs in its 6-game 'more games' list; reportgen.js also carries luckbychance; housie-1.17.4-o |
| S1325 | Low | Agree boxes gone; tick boxes still on the participant check-in (owner 23 Nov: no checkboxes for anyone). | Console sign-in/publish: no agree box (signin.js:20-29; publish-step-no-payment 4/0). But Housie 1.17.3 check-in apps/web/public/z.js:1003-1005 has two required tick boxes 'This name is correct' / 'Th |
| S1327 | Low | Proof is a timestamp only; decision 41 (versions + sha256) not built in the console. | corporate-console@cdb136b functions/_lib/auth-core.ts:98-99,187 store only consent_ms (a timestamp) in login_code/console_email; migrations/0001_console.sql:8,18; no document version or sha256 of the  |
| S1483 | Low | Still on live. | corporate-console@cdb136b public/screens/signin.js:26 label 'Your work e-mail'; public/index.html:22 'Sign in with your work e-mail'; live / meta description + og/twitter description 'Sign in with you |
| A-NEW-0701 | Low | Low today (latent): all 3 games are free_only:true so no paid game exists yet; becomes High the day a game's PAY_VIA_CONSOLE=1 is deployed without console 0.4.7 | corporate-console@cdb136b public/screens/billing.js:7 'If a paid game is cancelled, the unused amount stays as credit for 365 days.'; functions/_lib/pay-core.ts (318 lines) has no refund/return call;  |
| A-NEW-0702 | Medium | Medium: breaks 'every game only through the console' for two roles on one game; S1159 (scopedKeyMayCall port) is the same gap. | corporate-luckydraw@89bc424 apps/edge/src/console-adapter.ts:5,100 mintKey throws 'Host and Co-host keys through the console are not wired in this game yet' (features.roles false); docs/STATE.md:66 'H |
| A-NEW-0705 | Low | Low: leftover tick-box sentence in a server reply; the 0.4.6 guard that 'reads server messages' did not catch it. | corporate-console@cdb136b functions/_lib/auth-core.ts:176 returns 'Please tick the box to continue.' when consent is not true; UI always sends true (public/screens/signin.js:60) so a person normally n |
| A-NEW-0706 | Low | Low: confirmation ticks, not agreement, but the owner rule says no checkboxes for anyone. | corporate-tambola@3a9d3d0 apps/web/public/z.js:996,1003-1005 Submit needs two ticked boxes 'This name is correct' and 'This mobile number is correct' |
| A-NEW-0711 | Low | Low; same root as S1236 (zgame.js not rebuilt); reportgen.js not in any register row. | GET housie.corporatetambola.com/zgame.js lists Tic-Tac-Toe, Snakes & Ladders, Luck by Chance with URLs; corporate-tambola@3a9d3d0 apps/web/public/reportgen.js:1 also carries luckbychance |

### 3. Stored evidence_status that was wrong

| step_id | stored -> auditor A | why |
|---|---|---|
| S0576 | LIVE -> FAIL | claim not true on live today |
| S0579 | LIVE -> PARTIAL | claim not true on live today |
| S0582 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S0661 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0680 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0681 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0773 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0774 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0775 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0776 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0777 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0808 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0871 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S0905 | LIVE -> PARTIAL | claim not true on live today |
| S0915 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S0916 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S0917 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S0921 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S1146 | LIVE -> FAIL | claim not true on live today |
| S1149 | FAIL -> PASS | fixed on live |
| S1155 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S1157 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S1162 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S1173 | LIVE -> FAIL | claim not true on live today |
| S1226 | FAIL -> PASS | fixed on live |
| S1323 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S1326 | BUILT-NOT-LIVE -> PASS | merged/built content is in the live 0.4.6 line |
| S1333 | FAIL -> PASS | fixed on live |
| S1480 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |
| S1489 | NOT-RUN -> PASS | item is closed on live 0.4.6 (pending.csv still open/stale) |

Also stale in ops-register: pending.csv L281/L290/L332/L334 still OPEN though fixed; VERSIONS.csv L2 + REG-WEBPAGES console row still 0.4.5; console CHANGELOG.md says 0.4.3/0.4.5/0.4.6 'not deployed'.

### Chunk 08: home + breaks

### Chunk 08 (home + breaks) notes - written by the lead from chunk-08.csv (worker stopped by the usage limit after its CSVs were complete)

### Permutation table: home 2.6.3 pages x device x wording rule
| page | desktop | mobile | India only / no address | rupee sign | "Free up to 10 people" only | no tick boxes | १३९ mark | refund words (owner 5 Dec) |
|---|---|---|---|---|---|---|---|---|
| index, games, pricing, how-it-works, for-hr, contact | rows (S00xx/S06xx) | A-NEW-0803 (same words) PASS | rows; S1500 FAIL (game-site address in legal links) | rows | rows | rows | rows; A-NEW-0802 404 page PASS | n/a |
| terms, privacy | rows | A-NEW-0803 | S1334 FAIL (adult/stake lines), S1339 FAIL (heading) | rows | rows | rows | rows | S1354 + A-NEW-0801 FAIL (fixed only on home-2.6.4-refund-words 0fa987e) |
| health route | A-NEW-0810 FAIL (no health route on home/console) | same | - | - | - | - | - | - |

### Permutation table: brand breaks x game x timing
| game | kinds/limits | YouTube only | before start (opening moments) | during calls (Host Next) | ticket-based limit |
|---|---|---|---|---|---|
| Housie | rows PASS | rows | A-NEW-0809 PASS (fits 2-min wait, modes 2/3) | A-NEW-0805 PARTIAL (needs live game) | A-NEW-0806 PASS (2-ticket game, console = server) |
| Bingo | rows | A-NEW-0808 PASS | rows | not covered (PARTIAL by code) | n/a |
| Lucky Draw | A-NEW-0807 PARTIAL | A-NEW-0807 | - | - | - |
Breaks were tested as designed; no change is proposed.

### FAILs: see the main report (severity Low except S1354 / A-NEW-0801 Medium: live home refund words differ from the owner's 5 Dec rule).

### Chunk 09: audit + testing

### Chunk 09 notes (auditor A, 5 Dec 2026): areas audit + testing, 161 rows

Live checks: `C:\ct\audA\out\w09\live.py` and `live2.py`. Each script ran once over all the cheap smoke rows, with a desktop Chrome UA and an Android mobile UA. Results are in `w09\live\res.json` and `res2.json`. Historic reports were checked with `w09\refs.py` (file exists, plus its verdict line), the `gh api` PR comments (`w09\prc.json`), and `git show origin/main:` for 12 marketing-ledger reports. Those 12 are missing from the stale local working tree but exist in git.

Verdicts: PASS 133, PARTIAL 16, FAIL 8, NOT-APPLICABLE 2, NEEDS-OWNER 2. New rows: 9 (2 FAIL, 7 PASS).

### 1. Permutation table (area: smoke + audit/test history)

Product x device x step type:

| product | desktop page 200 | mobile page 200 | console link | version.json = VERSIONS.csv | health route | mark/legal/no tick | live game step |
|---|---|---|---|---|---|---|---|
| home | S0001 PASS | S0003 PASS | S0002/S0004 PASS | S0017 FAIL (register stale) | S0018 FAIL | S0019 PASS (+mobile A-NEW-0904) | n/a |
| apex | S0013 PASS | S0015 PASS | S0014/S0016 PASS | S0026 FAIL | S0027 FAIL | S0028 PASS | n/a |
| console | S0009 PASS | S0011 PASS | S0010/S0012 PASS (self) | S0023 FAIL | S0024 FAIL | S0025 PASS; signin A-NEW-0906, games A-NEW-0907 | S0029/S0031 PARTIAL (browser) |
| Housie | S0005 PASS | S0007 PASS | S0006/S0008 PASS | S0020 PASS | S0021 PASS | S0022 PASS (+mobile A-NEW-0904) | S1041/42/43/49 PARTIAL (no live game) |
| Bingo | A-NEW-0908 PASS | A-NEW-0908 PASS | A-NEW-0908 | A-NEW-0908 (1.8.1) | A-NEW-0902 PASS | A-NEW-0904 PASS | S0439 PARTIAL |
| Lucky Draw | A-NEW-0908 PASS | A-NEW-0908 PASS | A-NEW-0908 | A-NEW-0908 (1.6.1) | A-NEW-0903 PASS | A-NEW-0904 PASS | not applicable here |
| IT Services | A-NEW-0909 PASS | A-NEW-0909 PASS | n/a | A-NEW-0909 (0.2.2) | not checked | mark on / | n/a |
| Moneypenny | n/a | n/a | n/a | n/a | S1044/S1045 PASS | n/a | S1046 NEEDS-OWNER (real money) |

Role x mode x money state x timing x device x flag, for the testing rows:

| cell | coverage |
|---|---|
| Organizer x mode 1 (auto/auto) x free x during x phones | S1041, PARTIAL (4 Dec/5 Dec evidence on live 3a9d3d0; not re-run) |
| Organizer x mode 2 (manual start/auto calls) x free x during | S1042, PARTIAL (row text calls it G4; mode-number naming differs from the owner's 1-4 order) |
| Host x mode 3 (manual/host calls) x free x during | S1043/S1049, PARTIAL; F13 "On its way" sticking not proven fixed |
| mode 4 (auto start/host calls) x any | no row in this chunk (covered elsewhere) |
| Organizer x any x paid x before start | A-NEW-0901 FAIL: no game accepts payment (PAY_VIA_CONSOLE=0 on all three) |
| Organizer x any x cancelled x paid | not applicable here (NOW.md:267 gap, other chunks) |
| Organizer x setup x name "Other" x desktop/mobile | A-NEW-0905 FAIL (Low) |
| owner waiver (free) x Housie | S0032 PASS (code + test) |
| flag PAY_VIA_CONSOLE on | not live; S0724 code path checked |
| flag PAY_VIA_CONSOLE off (live) | A-NEW-0901 / 0902 / 0903 |
| Co-host / player views | not in this chunk |

### 2. FAIL list

| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0017 | Low | VERSIONS.csv home row says 2.6.2; live is 2.6.3 | https://home.corporatetambola.com/version.json vs VERSIONS.csv L6 |
| S0023 | Low | VERSIONS.csv console row says 0.4.5; live is 0.4.6 | https://console.corporatetambola.com/version.json vs VERSIONS.csv L2 |
| S0026 | Low | apex serves home 2.6.3; VERSIONS.csv has no apex row and the home row it mirrors is stale | https://corporatetambola.com/version.json |
| S0018 | Low | home has no health route | GET /health, /api/health, /api/status/health, /healthz -> 404 |
| S0024 | Low | console has no health route | same 4 paths -> 404 |
| S0027 | Low | apex has no health route | same 4 paths -> 404 |
| S1184 | Low | Gate R miss: VERSIONS.csv is stale for console and home, and websites.csv L4 says bingo 1.8.0 (live 1.8.1) | VERSIONS.csv L2/L6, websites.csv L4 |
| S1732 | Medium | no real smoke matrix (product x journey x device x market x state x role); the only one is the paper model in SMOKE-RESULTS.md | marketing-ledger plans/games-gap/SMOKE-RESULTS.md |
| A-NEW-0901 | Medium | home 2.6.3 says "Paying is now open" and console 0.4.6 says "The pay step now opens here", but all three live games have pay_via_console:false / free_only:true and refuse a paid notice | /api/status/health on housie/bingo/luckydraw; hs apps/edge/src/console-adapter.ts:207-208 |
| A-NEW-0905 | Low | Housie 1.17.3: a game named exactly "Other" loses its name when re-saved | hs apps/web/public/zc.js:203 @3a9d3d0 (fixed on branch 1.17.4, not live) |

Other things I saw, not FAIL verdicts here:
- Moneypenny live f5b33ea: the RS3 test fails on CHANGELOG.md:8 "Rs 1". The lead already has this.
- Housie live suite: worker.test.ts and apps/web pages.test.ts time out (exit 124), so the old 111/0 and 143/0 counts were not reproduced (S0767 PARTIAL).
- Razorpay webhook signature fault on IT Services is still open as an owner action (NOW.md:224, S1046).

### 3. Rows whose stored evidence_status is wrong today (48 differ; 3 are stored PASS but false today)

- Stored PASS, now FAIL: S0017, S0023, S0026. VERSIONS.csv went stale after the 5 Dec deploys.
- Stored PASS, only PARTIAL is verifiable (needs a browser, a live game or other machines, or the run was on an older version): S0029, S0031, S0033, S0034, S0035, S0439, S0743 (live Housie suite has 17 red files), S0767, S1041, S1042, S1049.
- Stored FAIL for an old head, fixed since, so PASS today: S0674 (C-1..C-3 fixed), S0717, S0718, S0720, S0722, S0724, S0725, S0726, S0727, S0742, S0748, S0788, S0794, S0823, S0827, S1030, S1033, S1034, S1035, S1135, S1139, S1140.
- Stored FAIL, other verdict: S0793 PARTIAL (Lucky Draw console keys and free path now on, a real run not proven); S0756 and S0762 NOT-APPLICABLE (paper gap model); S1046 NEEDS-OWNER (webhook secret); S1138 PARTIAL (1.17.4 not live).
- NOT-RUN/UNKNOWN resolved: S0030 PARTIAL, S0032 PASS, S0761 PASS, S1043 PARTIAL, S1732 FAIL, S1733 NEEDS-OWNER.
- LIVE to PARTIAL: S1182 (Gate R is written but not followed, see S1184).
- Mislabelled sub_area: S0720, S0721, S0722, S0723 are console/home audits filed under "housie". S0769 is a console audit filed under "luckydraw".

### Chunk 10: luckydraw + card

### Chunk 10 notes (auditor A worker, 5 Dec 2026) - areas luckydraw + card

Live checked: Lucky Draw 1.6.1 89bc424 (C:\ct\ldqm), Bingo 1.8.1 d4b7c35, Housie 1.17.3 3a9d3d0, console 0.4.6 cdb136b, home 2.6.3. Read-only GETs only; no live games, no POSTs, no payments.

### 0. Lucky Draw failing tests (ld.tsv, 9 fails) - judged
| test | fails | judgement |
|---|---|---|
| apps/edge/test/go-live.test.ts | 4 (build ran, 2x CSP, sign-in CSP) | ENVIRONMENT: test spawns `bun run pages/build.mjs` with cwd `new URL(..).pathname` = "/C:/ct/..." on Windows, and `rule()` looks for "\n/zc.html\n" in a CRLF working copy (core.autocrlf=true, blobs LF). Live CSP checked: /zc frame-src only itservices payframe, connect-src console, no google/razorpay/*; /signin no frames, frame-ancestors 'none'. Not a live defect. |
| apps/web/test/id-invite-pages.test.ts | 1 | ENVIRONMENT: regex `\{\n\s+` vs CRLF working copy (site.js blob is LF, `git ls-files --eol` i/lf w/crlf). Blob and live site.js have CONSOLE_ONLY=true, openLogin->HOME, openCheckout->CONSOLE. |
| apps/edge/test/ai-enablement.test.ts | 1 | ENVIRONMENT (likely): exact toBe compare of trust.html / llms.txt against the generator, working copy CRLF vs generator LF. Not proven byte-for-byte (live files are minified builds). |
| apps/edge/test/rupee-sign.test.ts | 1 | REAL test red, NOT customer-visible: noComments() strips only full-line // comments, so trailing comments "Rs 1" (pay.ts payments/paytest line and K3 line) and "Rs 0" (worker.ts:2048) match. Present since c5fccbe; no page/server text writes Rs. Low. |
| apps/edge/test/you-voice.test.ts | 1 | REAL test red, NOT customer-visible: same trailing-comment cause, pay.ts:484 comment quotes K3 "I agree to the Terms and the Refund Policy". Low. |
| apps/web/test/customer-text-1-6-0.test.ts | 1 | REAL: brochure-pdf.sha256 (738f0a0) no longer matches brochure-print.html after 6b10cd1 (added data-cups attribute; commit says "brochure.pdf needs a Chrome rebuild"). Live /brochure.pdf (332,892 B) is from the older source. Low (attribute only). -> A-NEW-1009 |

### 1. Permutation tables

#### Lucky Draw: role x draw type x money state x time x device x flag
Draw type: auto (at time) / manual (Start pressed). Flags: PAY_VIA_CONSOLE (live "0"), CONSOLE_PUBKEYS (live set), FREE_LAUNCH (live off).
| role | draw type | money | time | device | flag | covered by |
|---|---|---|---|---|---|---|
| Organizer | auto+manual | free <=10 | before (create/publish) | desktop | keys on, pay 0 | S0566 (PARTIAL), S0572/S1703 (PARTIAL), A-NEW-1007 PASS |
| Organizer | any | free | before | mobile | any | A-NEW-1011 PASS (GET only) |
| Organizer | any | unpaid >10 | before | desktop+mobile | pay 0 | S0575 FAIL, A-NEW-1001 FAIL (own /pay.html + Razorpay path live) |
| Organizer | any | paid via console | before/during/after | any | pay 1 | S1704 NEEDS-MONEY, S1365 NEEDS-MONEY |
| Organizer | any | cancelled paid | before | any | pay 0 | A-NEW-1004 FAIL (credit 365 days from payment date, game-held) |
| Organizer | any | cancelled unpaid | before | any | any | not-applicable (no money moves, cancel.ts) |
| Organizer | auto | free/paid | during (list frozen at draw time) | any | any | S1462 PASS, S1463 PASS (draw-frozen-guards, draw-fairness) |
| Organizer | any | any | after (results, report mail) | any | any | S1705 PARTIAL, S0569 PASS |
| Host | manual | any | during (press Start) | any | any | S1463 PASS (draw.ts:122) |
| Host | any | any | any | any | keys on | S0568/S0965 FAIL, A-NEW-1002 FAIL (one-game key works org-wide) |
| Host (invited by e-mail) | any | any | before | any | roles | A-NEW-1005 PASS (LD sends no invite mail; roles:false) |
| Co-host | any | paid | before | any | any | A-NEW-1003 PASS (K5 + own game only) |
| Participant | any | free/paid | before (register once) | mobile | any | S1462 PASS |
| Participant | any | any | during/after (sees winners) | mobile | any | S1703 PARTIAL (needs live draw) |
| any | any | any | any | any | FREE_LAUNCH on | not-applicable today (live off; code FREE_CAP 100) |
| any | paused draw | any | during | any | any | covered by draw-fairness tests (registrationClosed paused arg); no own row - not added (no live check possible) |

#### Card / ticket display: game x device x size
| game | device | size / count | covered by |
|---|---|---|---|
| Bingo | any | 1 card per phone | S0349 PASS (unique cards), S0385 PASS (ties) |
| Bingo | any | 2 cards per player | S1702 PARTIAL (code tickets [1,2]) |
| Bingo | desktop/mobile | pause banner | S0365 PASS (tests) |
| Bingo | any | prize given tick | S0392 PASS (tests) |
| Housie | any | family pass card (1+4) | S1429 PASS, S1567 PASS, S1611 PARTIAL |
| Housie | mobile 375px | step 2 three cards | S1606 PASS (test) |
| Housie | any | name on cards/titles | S0541 PASS, S0942 PASS |
| Lucky Draw | any | entry card / brand | brand-ticket.test.ts 11 pass (covered generally) |
| home/console/3 sites | desktop | game cards copy | S0590 PASS, S1000 PASS, S1730 PARTIAL |

### 2. FAILs
| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0575 | High | Lucky Draw's own pay pages and Razorpay checkout are still live (not refused) while PAY_VIA_CONSOLE=0 | GET https://luckydraw.corporatetambola.com/pay.html 200 + CSP allows checkout.razorpay.com; /api/payments/status mode "razorpay" siteMode LIVE; ldqm apps/edge/src/pay.ts:443-448; console-origin.ts:28 / worker.ts:640 redirect only when flag=1 |
| S0568 | Medium | One-game (console-minted) Host key works for every game of the org | ldqm apps/edge/src/worker.ts:795 can() ignores a.eid; no scopedKeyMayCall |
| S0965 | Medium | same as S0568 (pending.csv:272 still OPEN) | as above |
| S0967 | Medium | Housie console role-invite mail still has no cap/rate limit (LD part closed: no invite mail) | hs apps/edge/src/console-bridge/bridge.ts invite op ~:198-208; console-adapter.ts:156-160 |
| S1026 | Low | luck / snakes / tictactoe holding pages have no १३९ mark | GET https://luck.corporatetambola.com/ (also snakes., tictactoe.) |
| S1154 | Low | stale open PRs: LD 4, Housie 27, Bingo 10, console 7, home 4 | gh pr list --state open |
| S1189 | Low | websites.csv:5 says 1.6.0 / "LIVE 1.5.6"; no version-history row for live 1.6.1 | ops-register websites.csv, version-history.csv |
| S1665 | Low | release 1.6.1 has no version-history.csv record | grep version-history.csv |
| A-NEW-1001 | High | = S0575 permutation (organizer, unpaid >10, flag 0, desktop+mobile) | as S0575 |
| A-NEW-1002 | Medium | = S0568 permutation (Host key game A on game B) | worker.ts:795 |
| A-NEW-1004 | Medium | Cancelled paid Lucky Draw: credit runs 365 days from PAYMENT date and is held by the game, not Moneypenny from cancellation date | ldqm apps/edge/src/credit.ts:2-3,37; cancel.ts:4 |
| A-NEW-1009 | Low | brochure.pdf not rebuilt from current source (hash test red) | ldqm apps/web/tools/brochure-pdf.sha256 vs brochure-print.html (6b10cd1) |
| A-NEW-1010 | Low | no version-history row for live LD 1.6.1 | version-history.csv |

### 3. Stored evidence_status that was wrong
| step_id | stored -> verdict | why |
|---|---|---|
| S0569 | BUILT-NOT-LIVE -> PASS | draw fairness code + tests are in live 1.6.1 |
| S0571 | BUILT-NOT-LIVE -> PASS | static १३९ is on every live LD page; mark139.test.ts 48 pass |
| S0575 | BUILT-NOT-LIVE ("Built, OFF") -> FAIL | the claim "old pay routes refused" is false on live |
| S1141 | FAIL -> PASS | Bingo legal pages now land on home /terms (200) |
| S1229 | BUILT-NOT-LIVE -> PASS | 1.6.1 question-marks branch is merged and live |
| S1415 | FAIL -> NOT-APPLICABLE | 29 Oct validation-card design superseded by the 1 Nov ID-only model |
Also noted (not counted as wrong): S0565/S1119 cite 1.5.6/1.6.0 as live (now 1.6.1); S0941/S1142 "old 8-pack prices" is now the owner's final table (3 Dec ruling).

### Chunk 11: claims + unique-link

### Chunk 11 notes (auditor A, 5 Dec 2026): claims and unique-link

Live commits read: Housie 1.17.3 3a9d3d0 (C:\ct\audA\hs), Bingo 1.8.1 d4b7c35, Lucky Draw 1.6.1 89bc424, console 0.4.6 cdb136b, home 2.6.3 dist. Live /version.json checked on all three games.
Test runs by auditor A (3 of 5 allowed): checkin.test.ts "own phone" (default 5 s: timed out after 6 good expects; with --timeout 60000: 1 pass 0 fail, 18 expects); ai-privacy.test.ts with --timeout 60000: 9 pass 0 fail. **Both central FAILs are slow-laptop timeouts, not defects.**

Results: 118 rows: PASS 77, PARTIAL 18, FAIL 16, NEEDS-OWNER 6, NOT-APPLICABLE 1. New rows: 13 (A-NEW-1101..1113).

### 1. Permutation tables

#### 1a. Claim pause (Housie 1.17.3, CLAIM_HOLD="1"; Bingo flag NOT set)
| mode | size | pause on live? | covered by |
|---|---|---|---|
| 1 auto start + auto calls | <=2,000 | YES (hold, 60 s max, ends 2.4 s after decision) | S0056, S0260, S1204, S1283/4 |
| 2 manual start + auto calls | <=2,000 | YES | S0158, S1206 |
| 3 manual start + host calls | any | NO by design (control.ts:293) | S0124, S1207, S1688 (NEEDS-OWNER) |
| 4 auto start + host calls | any | NO by design | S0090, S1688 (NEEDS-OWNER) |
| 1/2 | >2,000 (start-only) | NO (claimhold.ts:28) | S1689 (NEEDS-OWNER) |
| Bingo any | any | NO (flag unset) | S0377, S0421, S0438, S1697 (FAIL) |
| hold DB write fails | - | claim still 200 | A-NEW-1109 |
| nobody decides | - | hold ends itself <=60 s | A-NEW-1110 |
| duplicate claims in a hold | - | stored once, no new hold | A-NEW-1108 |

#### 1b. Claim type x timing x validity (Housie; Bingo auto-settles, Lucky Draw has no claim)
| | before start | during, in window | during, late | after 90th | duplicate | wrong |
|---|---|---|---|---|---|---|
| valid, auto modes | n/a (no number) | PASS S0057/S0253 | PASS S0256 | PASS S0257 | PASS S0376(B)/A-NEW-1108 | - |
| valid, host modes | n/a | PASS (code) S0125 | PASS code | A-NEW-1111 | stored once | - |
| invalid (phone UI = Bogey) | - | PASS S0258, S0058/S0160/S0126 | - | - | 2 Bogeys out | PASS |
| invalid sent to POST /claims | - | refused, but blocks the honest claim of same house: FAIL S1205/S1690 | | | | |
| other phone / not present / removed | | A-NEW-1105/1106/1107 PASS | | | | |
| cancelled game | A-NEW-1104 PASS | | | | | |
| claimWindow 2..10 | | code/test PASS, live not run: S1691 PARTIAL | | | | |
Roles: player (above); Host review (S0261 PASS); Organizer/Host override after game (S0274 PASS; Bingo S0425 NEEDS-OWNER); AI key cannot approve claims (S0283 PASS).

#### 1c. Link type x role x game state x device
| link | role | state | device | covered |
|---|---|---|---|---|
| one game link (Housie/Bingo/LD) | player | published | phone | S0213, S0338, S1387 PASS |
| same link, second phone / browser | player | any | 2 phones | S1706/S1707 PASS (code+test), Housie S1320 |
| in-app browser (WhatsApp/Teams/Outlook) | player | any | phone | S1708 PARTIAL |
| unknown / expired link | player | none | any | A-NEW-1101/1102 PASS (live) |
| cancelled game link | player | cancelled | any | Housie S1599; Bingo/LD A-NEW-1103 PASS |
| console -> game hand-off (single use, 60 s) | organizer | any | desktop | S0207/S0208/S1709 PASS |
| hand-off key on another game | organizer | any | desktop | Bingo PASS; Lucky Draw FAIL (in S1148) |
| Host personal link | Host | before/during | any | S1586 PASS |
| console arriving-link ?demo= / ?game=&eid= | organizer | - | desktop/mobile | A-NEW-1113 PASS |
| "Anyone with the link" audience | organizer | draft | - | S0458/S1322 FAIL |
| draft game | organizer | draft | - | no link: S0226 PASS |
Not applicable: Co-host claim (Co-hosts do not play), payment states for claims (claims are the same free/paid; paid flows are other chunks).

### 2. FAILs
| step_id | sev | problem | reproduction |
|---|---|---|---|
| S0377 / S0421 / S0438 / S1697 | Medium | Claim pause is OFF on live Bingo 1.8.1 although the owner ordered all Tambola features incl. claim pause | bgqm pages/wrangler.toml has no CLAIM_HOLD; claimhold.ts:14 off unless "1" |
| S1435 | Medium | "Game paused for everyone during claim checks" not true on Bingo and in Housie host-call modes (Housie auto modes PASS) | as above + hs packages/beacon/src/control.ts:293 |
| S0458 / S1322 | Medium | Housie console still offers "Anyone with the link" (open for all) audience, against "only the people you invite" | hs apps/web/public/zc.js:278,292,298,303,842 (Bingo 4, Lucky Draw 1 hits) |
| S1148 / S1158 / S0920 | Medium | Bridge hardening still open on live: role-invite e-mail has no cap (Housie roles:true); Lucky Draw one-game hand-off key works on the org's other games | hs apps/edge/src/console-bridge/bridge.ts:198-208; ldqm apps/edge/src/worker.ts can() has no a.eid check (no scopedKeyMayCall) |
| S1205 / S1690 | Low | A wrong claim POSTed for a house blocks the same ticket's later honest claim of that house (silently dropped) | hs apps/edge/src/worker.ts:177 PK (eid,pid,pattern,round), :2113-2115 INSERT OR IGNORE; real phone sends a Bogey instead, so only reachable outside the page |
| S0958 | Low | Housie CI still red: owner-test-free.test.ts fails at live 3a9d3d0 | res\hs.tsv |
| S0504 | Low | Bingo llms.txt privacy sentence says "EU GDPR and the US CCPA", not the agreed wording | bgqm apps/web/public/llms.txt:22 |
| S0513 | Low | Terms 9.1 still says "one seat or entry" (X7: participants, not seats) on all 3 game sites | hs terms.html:54; bgqm/ldqm terms.html:34 |
| S1288 | Low | Flow is not identical across games (claim pause, claim button, audience choices differ) | see above |

Judged central failing test (asked): **checkin.test.ts "claims and wrong-claim reports accepted only from the ticket's own phone"** = bun 5 s default timeout on this laptop; the code (worker.ts:2050/2102 deviceMatches) and all 18 expects pass with a longer timeout. Not a live defect. Same for ai-privacy.test.ts.

### 3. Stored evidence_status wrong (9)
| step_id | stored -> A | why |
|---|---|---|
| S0125, S0126 | DISAGREE -> PASS | G3 false-claim run Ezc5re4 (NOW.md:236) + tests; 4MODES CSV never updated |
| S0504 | PASS -> FAIL | Bingo llms.txt wording (CCPA) |
| S0755 | BUILT-NOT-LIVE -> PASS | 1.13.0 claim time option is in live 1.17.3 |
| S1203 | FAIL -> PASS | first-build defect fixed in 3a9d3d0 |
| S1207 | PASS -> PARTIAL | "claim pause on all 10 phones" in a host-call game contradicts code |
| S1298 | LIVE -> NEEDS-OWNER | Bingo does not require pressing Claim (X1) |
| S1434, S1436 | LIVE -> PARTIAL | true for Housie only; Bingo auto-settles / button hidden |
Also: S1283/S1284 stored PASS while their own cited evidence said FAIL (not built) on 1.9.0; now PASS because fixed in 1.17.3. S0987 stored NOT-RUN and pending.csv:247 still OPEN, but resolved (Lucky Draw reachable through the console; PASS). NOW.md:236 is wrong to say rows 90-92 can be marked from G3 (they are G2, mode 4; G2 run never ran, NOW.md:261).

### Chunk 12: moneypenny + razorpay + itservices

### Auditor A - chunk 12 (moneypenny, razorpay, itservices) - 5 Dec 2026

Live code read: console cdb136b (C:\ct\audA\cs), Moneypenny f5b33ea (C:\ct\mnp041), IT Services a3c1464 (C:\ct\itservices-site, via git archive), Housie 3a9d3d0, Bingo d4b7c35, Lucky Draw 89bc424.
Live read-only GETs (5 Dec): moneypenny /health (custom domain + workers.dev), /mpc/widget.js, itservices version.json, /payframe/ headers, /refund /terms /privacy, game /api/payments/status, /api/status/health, /common.js, /pay, /paytest, home/console/game legal pages. No payment, no POST, no browser.
Test results used: C:\ct\audA\res\mnp.txt (397/398), cs.tsv, hs.tsv, bg.tsv, ld.tsv.

### Root causes (most FAIL rows come from these)
- **R1 Games side door (High).** All three live games keep their own checkout: `pages/wrangler.toml` PAY_VIA_CONSOLE="0" (410 block off), live `/api/payments/status` = mode razorpay, siteMode LIVE, international true; live `common.js` loads checkout.razorpay.com; `pay.ts placeOrder` opens the order with IT Services central and, if refused or unreachable, **opens it straight with Razorpay** (hs pay.ts:83, bg :79, ld :77). This is a direct Razorpay fallback and a path that skips the console and Moneypenny.
- **R2 Cancellation credit (High).** The live console has no code that returns credit when a paid game is cancelled (billing.js:7 promises it). The live Moneypenny return rule is max(old lot end, cancel + 30 days). The owner rule is the end of day 365 after cancellation. Fixes exist only on console-cancel-credit and mnp-returned-credit-365, and neither is live.
- **R3 Moneypenny workers.dev drift (High, new).** The repo `wrangler.toml:5 workers_dev = false`, but the console and IT Services both call moneypenny.raajat-agarwal.workers.dev. A redeploy from the repo cuts the chain.
- **R4 Console pay is closed on every game (Medium).** With game PAY_VIA_CONSOLE="0", the console-adapter payOff makes nothing payable. Health shows free_only:true on all 3, so no paid game can go through the console today.
- **R5 Moneypenny health ok:false (Medium, new).** fx is stale (as_of 4 Dec 10:46Z) while rail.ok is true.

### 1. Permutation table - money chain (site x payer role x payment state x timing x credit x webhook)
Legend: row id = covered by a register row; NEW = A-NEW-12xx; n/a = not applicable.

| Site / path | Organizer pays (paid) | Payee via pay link | Free (<=10) | Unpaid / reserved only | Partial (credits short) | Cancelled before start | Cancelled after start | Refund to money |
|---|---|---|---|---|---|---|---|---|
| console -> Moneypenny (all games) | S0180, S1720 FAIL (R4) | GL1-3 test PASS (S0534 elsewhere) | console publish-step-no-payment 4/0 (other chunks) | A-NEW-1207 PASS | GQ2/GB1 tests (S1722/S1723 PARTIAL) | S1721 FAIL (R2) | S1721 (no start check in Moneypenny; product decides) | n/a (owner: credit only) |
| housie site own path | S0228/S0317 FAIL (R1), A-NEW-1203 | paylink.test 19/0 (side door) | n/a | n/a | n/a | n/a | n/a | n/a |
| bingo site own path | S0352/S0428 FAIL (R1), A-NEW-1203 | same | n/a | n/a | n/a | n/a | n/a | n/a |
| luckydraw site own path | S0527/S1192 FAIL (R1), A-NEW-1203 | same | n/a | n/a | n/a | n/a | n/a | n/a |
| home | no money on home (links to console) S0452 PASS | n/a | S1007 PASS | n/a | n/a | n/a | n/a | n/a |
| IT Services pay frame | S1729 PASS (only listed hosts frame it) | n/a | n/a | n/a | n/a | S0611 FAIL (page wording) | n/a | S0611 |

| Credit state x timing | Before start | During | After | Result |
|---|---|---|---|---|
| credit used (spent on game) | GP1/S1 tests PASS | n/a | n/a | PASS (code) |
| credit expired (bought >365 d) | tests 'bought credits end after 365 days', 'expired credits cannot be spent' PASS | - | - | PASS (code) |
| returned credit, cancel day 300 | A-NEW-1205 FAIL | | | ends day 365 (65 d after cancel) |
| returned credit, cancel day 350 | A-NEW-1206 FAIL | | | ends cancel+30 d |
| day-365 boundary, end of day IST | S1739 FAIL on live (branch 55bd0c8 not live) | | | |
| chargeback then cancel | A-NEW-1208 PASS | | | |
| return twice | A-NEW-1209 PASS | | | |

| Webhook / call-back | Result |
|---|---|
| ok (call-back pays game, closed tab) | IC10, GB4 PASS (code); live real: S1222 NEEDS-MONEY |
| late (after rate lock / grace) | A-NEW-1210 PASS (code) |
| duplicate (same/other key, console too) | IC11, GB5 PASS (S1722 PARTIAL) |
| failed signature (Razorpay -> IT Services) | S1223/S1728 NEEDS-OWNER (secret paste); only the reconcile run files payments, and it runs a few times a day (S1726 FAIL) |
| IT Services down | GF6/IC7 PASS on the console path; on the game path it causes the direct-Razorpay fallback (A-NEW-1203 FAIL) |
| payment notes kept for ever | A-NEW-1211 PASS (IT Services, console, Moneypenny) |

Roles: Organizer = the payer on the console. Host and Co-host never pay (no pay route for them; GK1 key classes). Participant never pays (no-participant-payment.test passes in hs/bg/ld). Desktop/mobile does not change the money logic (server-side); the payframe CSP is the same. Mode 1-4 does not apply to money.

### 2. FAIL list
| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0228 | High | Housie own checkout + direct Razorpay fallback live | hs pay.ts:70-83; pages/wrangler.toml:26; GET housie /api/payments/status mode razorpay |
| S0317 | High | same (C9 conflict still open) | as above |
| S0352 | High | Bingo same | bg pay.ts:79; wrangler:26; GET bingo /api/payments/status |
| S0428 | High | same (X8) | as above |
| S0527 | High | Razorpay key/checkout in games | live /common.js on 3 games loads checkout.razorpay.com |
| S0528 | High | chain not enforced for games; console payee text hard-coded | R1; console billing.js:8 |
| S0602 | High | not "only via Moneypenny" | R1 |
| S1005 | High | G-10 own Razorpay checkout still in games | R1 |
| S1167 | High | products not all via Moneypenny; US$ impossible via console | R1; Moneypenny IC6 |
| S1192 | High | Razorpay reachable without Moneypenny | R1 |
| S1721 | High | cancelled paid game: no credit returned on live; rule is wrong in Moneypenny | console functions (no refund call); mnp spend.js:263-296 |
| S1739 | High | returned credit = max(old end, cancel+30 d), not end of day 365 | mnp spend.js:289-290, settings.js:29 |
| S0594 | Medium | "own Razorpay removed" is false | R1 |
| S0606 / S1009 / S1016 | Medium | townhall-records is PUBLIC with docs/payments/0013 key_hash; no rotation evidenced | gh repo view / contents API |
| S0611 | Medium | IT Services /refund says "no refund after payment", and its 365 days count from payment | GET itservices-rajat-agarwal.pages.dev/refund |
| S1701 | Medium | US$ paid Bingo through the console cannot work (IT Services sells INR packs only) | Moneypenny IC6 |
| S1720 | Medium | console-paid Housie game not possible on live (payOff) | hs console-adapter.ts:207-208; /api/status/health free_only:true |
| S1726 | Medium | outbox/reconcile is not every 30 min; no cron in Moneypenny | mnp wrangler.toml (no [triggers]); NOW.md:226 |
| S0605 / S0996 | Low | 4 open Moneypenny PRs untriaged (repo public) | gh pr list |
| S0919 | Low | live console/home commits not on the default branch | git branch -r --contains |
| S1018 | Low | Bingo repo has no CI | no .github/workflows in C:\ct\bgqm |
| S1127 | Low | Moneypenny RS3 guard fails: CHANGELOG.md:8 "Rs 1" | node --test (mnp.txt) |
| S1669 | Low | itservices 0.1.1 missing from the version records | git log 48434c1; grep VERSIONS/version-history/releases |
| A-NEW-1201 | High | Moneypenny repo workers_dev=false while the chain uses workers.dev | mnp wrangler.toml:5; console wrangler.toml:18 |
| A-NEW-1202 | Medium | Moneypenny /health ok:false (fx stale since 4 Dec 10:46Z) | GET /health |
| A-NEW-1203 | High | direct Razorpay fallback on game sites | R1 |
| A-NEW-1204 | Medium | console pay step closed on every live game | R4 |
| A-NEW-1205 / 1206 | High | returned-credit end date (cancel day 300 -> 65 d; day 350 -> 30 d) | spend.js:289-290 |

### 3. Rows whose stored evidence_status was wrong (27)
- S0173, S0174, S0175: DISAGREE -> PASS. IT Services 0.2.2 is live, rail.ok is true and the secrets are in effect. TEST-HOUSIE-4MODES steps 173-175 still say PENDING.
- S1190: DISAGREE -> PASS (live version.json 0.2.2; websites.csv/REG-WEBPAGES 0.2.0 are stale).
- S0452: FAIL -> PASS (the address is gone from home and all sites).
- S1218: FAIL -> PASS (fixed in 0.3.1, which is in live 0.4.1; tests pass).
- S0502: FAIL -> PARTIAL (Bingo now refers via home to the Housie list).
- S1224: FAIL -> NEEDS-OWNER (the workaround is live; the zone rule needs the owner).
- S1147: LIVE (fault F7) -> PASS (fixed: rail.ok true).
- S1127: LIVE -> FAIL ("rupee sign everywhere" guard fails at the live commit).
- S1192: LIVE -> FAIL (Razorpay is reachable without Moneypenny through the games).
- S0594: BUILT-NOT-LIVE -> FAIL ("own Razorpay removed" is false).
- S0230, S0665, S0668, S0740, S0866, S0877, S0878: BUILT-NOT-LIVE -> PASS (merged/live now).
- S0671, S0675, S0694, S0710, S0714, S0734, S0854, S0899: LIVE -> NOT-APPLICABLE (old versions/deploys, superseded).

### Notes
- The CONTEXT says "Moneypenny /health live = ok". At 5 Dec ~17:00 IST, /health returned ok:false (fx stale, rail ok true).
- I did not create any live game. The game /api/checkout POST was not called, so the side-door order route was proven by code plus live config, not by opening an order.
- Rows about Rajat Sir, townhall, MT-2, dpdp and API Hub are outside priority-1 games. They are marked NOT-APPLICABLE, or NEEDS-OWNER where they block payment. The exception is the townhall key_hash, which touches the central payment ledger, so it is a FAIL.

### Chunk 13: ticket + sneha

### Chunk 13 notes (auditor A worker): areas ticket + sneha, 106 rows

The live code was read at Housie 3a9d3d0 (1.17.3), console cdb136b (0.4.6) and Bingo d4b7c35 (1.8.1). Live GETs returned 200 for housie `/version.json`, `zc-flow-game.js` (`tickets:[1,2,3]`), `pack/zc-flow.js`, `zc-flow-prizes.js`, `z.js` and `zc.js`.

The worker ran 4 test files itself (5 runs; RAM was checked before each):
- `packages/beacon/test/tickets-three.test.ts`: 22 pass, 0 fail.
- `apps/edge/test/tickets-three.test.ts`: 3 pass, 0 fail.
- `apps/web/test/tickets-load-safe.test.ts`: 10 pass, 0 fail.
- `apps/web/test/tickets-three-flow.test.ts`: 8 pass, 1 fail on the first run. The rerun showed no `(fail)` lines, so it looks flaky.

`res/hs.tsv` had only 15 files when this was written. Rows that need other Housie tests rely on code and are noted as such.

### 1. Permutation tables

#### A. Tickets per player x role x stage (Housie)
| tickets | Organizer set before join | Organizer change after join | player join/play | free | paid | desktop/mobile |
|---|---|---|---|---|---|---|
| 1 | covered S0222 / S1674-80 | 1<->2 allowed: NEW A-NEW-1301 | S1674/76/78/80 (PARTIAL, no live game) | covered | not-applicable (no money) | not-applicable (no browser) |
| 2 | covered S0037-S0139 (4-mode games) | 2->1 allowed, prizes dropped: A-NEW-1301 | covered 4-mode rows | covered | NEEDS-MONEY | 4-mode games used phones (historic) |
| 3 | covered S0222/S0955 | refused 409 tickets-locked: S0223; race: A-NEW-1302 FAIL | S1675/77/79/81 PARTIAL; claim by 3rd ticket: A-NEW-1309 | covered | NEEDS-MONEY | not proven live (S0549) |
| 4+ | refused in plain words: S0222 | n/a | n/a | n/a | n/a | n/a |
| 3, after Publish with 0 joined | A-NEW-1303 PASS | | | | | |
| 3 via AI create | A-NEW-1307 PASS | | | | | |
| 3 x 10,000 seats (uniqueness) | A-NEW-1304 PASS | | | | | |
| 3 x brand moments 3/9/3 | A-NEW-1305 PASS | | | | | |
| 3 x Unlucky | A-NEW-1306 PASS | | | | | |

Co-host and Host have the Organizer's game rights for settings, so they follow the same rows (roles test result not yet in hs.tsv).

#### B. Tickets x mode 1-4 (Housie)
In code the ticket count does not depend on the mode: `config.ts:264`, and `modes.ts` only logs changes at :59.

| | mode 1 | mode 2 | mode 3 | mode 4 |
|---|---|---|---|---|
| 1 ticket | S1674 PARTIAL | S1676 PARTIAL | S1678 PARTIAL | S1680 PARTIAL |
| 2 tickets | S0037 PASS | S0139 PASS | S0105 PASS | S0071 PASS |
| 3 tickets | S1675 PARTIAL | S1677 PARTIAL | S1679 PARTIAL | S1681 PARTIAL |

#### C. Bingo cards
- 1 or 2 cards: covered by S0348.
- 3 or more cards: refused, new row A-NEW-1308.
- One phone, one card: S0348.

#### D. Sneha points (S01-S22) x live
| state on live | points |
|---|---|
| Fixed in code | S01, S02, S03, S04, S06, S07, S08, S09, S12, S15, S18, S21, S22 |
| Partly | S05, S10, S11, S14 (the cron could not be verified), S17, S19, S20 (external) |
| Ask the owner | S16 |
| History | S13 (clone made 27 Oct and played) |

### 2. FAILs
| step_id | severity | problem | reproduction |
|---|---|---|---|
| S0956 | Medium | The console game-pack source was never given the Housie 3-ticket save fix. The next vendor-pack run (console to game, byte for byte) will remove it from Housie. | cs `packages/game-pack/zc-flow.js:8` has `tickets:[1,2]`, and `:577` sends `tickets: prizes.tix` unconditionally. There is no `resolveTickets` (0 hits, also 0 on branch `console-cancel-credit`). Housie `apps/web/public/pack/zc-flow.js:515-526` has it. |
| S1171 | Medium | The plan step "port Housie ticket fixes to console" is not done. | Same as S0956. |
| S0957 | Low | 3 of the 5 auditor follow-ups are still open: the join race, no 3-ticket tests for clone/rehearsal/export/PDF, and old cached scripts. | Race: hs `worker.ts:2409-2410`, then `UPDATE engagement ... WHERE id=?` with no guard. No `tickets: 3` in the clone/rehearsal/v2-export tests. |
| S0960 | Low | On an old pre-planner game with an unread count, the old screen drops the ticket chip choice. Since 1.15.0 it no longer sends 1. | hs `zc-flow-prizes.js:73,80` calls ORIG3 without `Z.holdTickets(S.tickets)`. `pack/zc-flow.js:574` uses `prizes.tix`. |
| S0963 | Low | Same old-game fallback. An unread count builds a 1-ticket reward list. KNOWLEDGE-MAP still says 1.15.0 "not deployed". | hs `zc-flow-prizes.js:73-80`; `pack/zc-flow.js:696`; `KNOWLEDGE-MAP.md:13`. |
| S1152 | Low | F12 is still open on its ticket part: the edge cases above plus the console port. | See S0956, S0960 and S0963. |
| S0524 | Low | MC8 (chat messages carry product tag and ticket number, e-mail confirmation first, screenshot size limit) cannot be met. There is no chat in live Moneypenny 0.4.1. | mnp041 `git grep -i chat src` = 0 hits. |
| A-NEW-1302 | Low | A change to or from 3 tickets can race a first join, because the check is not atomic. | hs `worker.ts:2409-2410` and the later UPDATE. |

Other things seen, not row verdicts:
- `apps/edge/test/abuse.test.ts`: 5 pass, 1 fail in hs.tsv. The failing test is "a normal office (hundreds behind one address) still gets in with the default limit". It is a join limit for many people on one network, not the device rule.
- `apps/web/test/tickets-three-flow.test.ts` looks flaky: 1 fail, then 0 on the rerun.

### 3. Stored evidence_status that was wrong (13)
| step_id | stored | auditor A | why |
|---|---|---|---|
| S0815 | BUILT-NOT-LIVE | PASS | PR46 merge 75eaa24 is an ancestor of live 3a9d3d0. |
| S0816 | BUILT-NOT-LIVE | PASS | PR45 merge 08d8296 is an ancestor of live, and live serves `tickets:[1,2,3]`. |
| S0981 | PASS | NOT-APPLICABLE | This is the cancel row ("max 2"). The owner corrected it the same day, and live offers 3. |
| S1248 | FAIL | PARTIAL | The report link and the deletion e-mail exist. The PDF is built on the device by design. |
| S1250 | DISAGREE | PASS | Both handover docs say the clone was made and played. |
| S1262 | PASS | NOT-APPLICABLE | "Button off until ticks" was replaced by the owner's no-tick rule. |
| S1269 | NOT-RUN | PASS | The late-claim outcome is now in code (`gamelog.ts:34`) and covered by tests. |
| S1270 | UNKNOWN | PASS | `last-number-claim.test.ts` fixes the "claim on 90, nobody won" case. |
| S1272 | FAIL | PARTIAL | The cause is external (beacon lateness), not a code defect. |
| S1317 | BUILT-NOT-LIVE | PASS | The ID-only join is live. The button wording was replaced by 6065032. |
| S1426 | LIVE | NOT-APPLICABLE | History: the hidden items have since been built. |
| S1632 | UNKNOWN | PASS | The owner's 1 Dec ruling (max 3) is live. |
| S1634 | UNKNOWN | PASS | The shelved public Housie product was not built. |

Also S0955 (stored NOT-RUN, needs_check yes): it is closed in fact and the change is live (PASS).

REGISTER AUDIT A: DONE
