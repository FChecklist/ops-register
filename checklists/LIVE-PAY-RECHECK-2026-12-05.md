# Live re-check of game pay paths after Housie 1.17.4 (5 Dec 2026 evening, GET only)

Method: GET requests only (curl / python urllib, User-Agent Mozilla/5.0). No sign-in, no POST, no orders, no payments, no code edits. Saved index pages and site JS are in the session scratchpad, not in this repo.

Scope note: the "Razorpay hit" in step G4 is the shared loader code `checkout.razorpay.com/v1/checkout.js` in each game's `common.js`. A GET cannot prove whether a live order would be created through it; this table records only what the served code contains.

| game | step | command | expected | actual | PASS/FAIL/INFO/NOT-FOUND/NEEDS-BOSS |
|---|---|---|---|---|---|
| housie | G1 | GET https://housie.corporatetambola.com/version.json | version + commit | version 1.17.4, commit f90f104c2b93, builtAt 2026-12-05T12:38:40Z | INFO |
| housie | G2 | GET https://housie.corporatetambola.com/api/payments/status | viaConsole true | HTTP 200, mode razorpay, siteMode LIVE, viaConsole true, consoleOrigin https://console.corporatetambola.com | PASS |
| housie | G3 | GET https://housie.corporatetambola.com/ (grep payBtn, console links) | main button -> console | Hero "Free up to 10 people" (a.btn.lp-main) -> console.corporatetambola.com. Main sign-up button `button#payBtn` ("Create your Corporate Housie (Tambola)") has no href; its click handler in site.js is `startDemo()` in demo mode, else `openCheckout(S.pack)` (in-site flow, not console). | FAIL |
| housie | G4 | GET site JS (common.js, site.js, google.js, consent.js, nav.js) and grep checkout.razorpay.com / new Razorpay( / razorpay_key / rzp_live | 0 hits | 1 hit: common.js, loader `s.src="https://checkout.razorpay.com/v1/checkout.js"` | FAIL |
| housie | G5 | GET /api/pay/order and /api/orders | status codes | /api/pay/order 404, /api/orders 404 | INFO |
| bingo | G1 | GET https://bingo.corporatetambola.com/version.json | version + commit | version 1.8.1, commit d4b7c35c7893, builtAt 2026-12-05T08:17:47Z | INFO |
| bingo | G2 | GET https://bingo.corporatetambola.com/api/payments/status | viaConsole true | HTTP 200, mode razorpay, siteMode LIVE, no viaConsole field | FAIL |
| bingo | G3 | GET https://bingo.corporatetambola.com/ (grep console links) | main button -> console | Main buttons `a.ck-btn.main` href https://console.corporatetambola.com/?from=bingo... (also day-actions) | PASS |
| bingo | G4 | GET site JS (common.js, site.js, google.js, consent.js) and grep | 0 hits | 1 hit: common.js, loader `s.src="https://checkout.razorpay.com/v1/checkout.js"` | FAIL |
| bingo | G5 | GET /api/pay/order and /api/orders | status codes | /api/pay/order 404, /api/orders 404 | INFO |
| luckydraw | G1 | GET https://luckydraw.corporatetambola.com/version.json | version + commit | version 1.6.1, commit 89bc424913d5, builtAt 2026-12-05T07:48:45Z | INFO |
| luckydraw | G2 | GET https://luckydraw.corporatetambola.com/api/payments/status | viaConsole true | HTTP 200, mode razorpay, siteMode LIVE, no viaConsole field | FAIL |
| luckydraw | G3 | GET https://luckydraw.corporatetambola.com/ (grep console links) | main button -> console | Main buttons `a.ck-btn.main` href https://console.corporatetambola.com/?from=luckydraw... (also day-actions) | PASS |
| luckydraw | G4 | GET site JS (common.js, site.js, google.js, consent.js) and grep | 0 hits | 1 hit: common.js, loader `s.src="https://checkout.razorpay.com/v1/checkout.js"` | FAIL |
| luckydraw | G5 | GET /api/pay/order and /api/orders | status codes | /api/pay/order 404, /api/orders 404 | INFO |

## Summary

- Housie: payments/status reports viaConsole true (G2 PASS). The main sign-up button still opens the site's own flow, not the console (G3 FAIL). Shared Razorpay loader still present in served JS (G4 FAIL). The hero link goes to console.
- Bingo: main buttons go to console (G3 PASS). payments/status has no viaConsole field (G2 FAIL). Razorpay loader still present in served JS (G4 FAIL).
- Lucky Draw: main buttons go to console (G3 PASS). payments/status has no viaConsole field (G2 FAIL). Razorpay loader still present in served JS (G4 FAIL).

Items for BOSS: whether the shared `common.js` Razorpay loader is reachable on any live path (needs a non-GET check, not done here); and why Bingo and Lucky Draw still do not report viaConsole.
