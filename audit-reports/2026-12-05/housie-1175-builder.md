# Housie 1.17.5 builder report (5 Dec 2026)

- Repo: FChecklist/corporate-tambola. Branch `housie-1.17.5-console-only`, from LIVE 1.17.4 f90f104c2b93367d5e1cb092e4f4a46b26550e8c.
- Head: 87ab860d24648f5264c80dc7aff1b2a1c9e354f3 (2 commits: 2b3a7b3 the change, 87ab860 release test pins).
- PR: https://github.com/FChecklist/corporate-tambola/pull/52 (base master; master 525e9c4 is an ancestor). Not merged, not deployed.
- Version note: Main button goes to the console; the site no longer opens its own checkout (owner rule: every game only through console).
- Faults addressed: LIVE-PAY-RECHECK-2026-12-05 G3 (main button), G4 (Razorpay loader); register A-NEW-0101, S0201, S0228, S0456, S0631, A-NEW-0601/0602, S1005.

## Files
- apps/web/public/index.html: `#payBtn` is an `<a>` to `https://console.corporatetambola.com/?from=housie&visit=first&demo=tambola` (same as the hero "Free up to 10 people"); `site.js?v=4`.
- apps/web/public/site.js: `OWN_FLOW = false`, `CONSOLE_START`, `toConsole`, `ctaTag`; price card "Create your game" and "Start your demo game" are console links; handlers let links through; `openCheckout`/`startDemo` go to the console. Own sign-up/order sheet code kept for the switched-off path only.
- apps/web/public/common.js: Razorpay checkout.js loader removed; `TB.pay` only via hop (IT Services page), else rejects with "Payments for this game are made in the console. Please open the console to pay."
- apps/web/public/zsw.js: cache ct-game-v51.
- apps/edge/src/pay.ts: `OWN_ORDER_ROUTE` + `ownOrderRefusal` at the top of `payRoute` (flag 1: 410 + console address for checkout, payments/test|paytest|verify, paylink and paylink checkout, before any write or outbound call); `placeOrder` fails closed for any written PAY_VIA_CONSOLE other than "0".
- Version 1.17.5: package.json, apps/edge/src/releases.json, CHANGELOG.md, docs/KNOWLEDGE/21-RELEASE-1.17.5.md, docs/KNOWLEDGE/README.md. The repo has no VERSION-MAP and no version in page footers (footer/version.json come from releases.json and the build stamp).
- Tests: NEW apps/web/test/console-only-1-17-5.test.ts, NEW apps/edge/test/own-order-refused-1-17-5.test.ts; changed apps/web/test/pages.test.ts (sign-up sheet test now switches OWN_FLOW on for its own run), apps/web/test/stale-common-js.test.ts (same), apps/edge/test/release-1-11-2.test.ts (pins moved by one entry, rel[0] 1.17.5).
- Not changed: prices, seller, brand breaks, other flags, TEST_MODE, Razorpay secrets, refund sentence, pages/wrangler.toml.

## Tests (all on the partner laptop, C:\work\g3\b-hou175, bun 1.4.4, one file at a time; node_modules copied from dep-h1174\repo)
| File | Result at 87ab860 |
|---|---|
| apps/web/test/console-only-1-17-5.test.ts (NEW, a + b) | 5 pass 0 fail |
| apps/edge/test/own-order-refused-1-17-5.test.ts (NEW, c) | 9 pass 0 fail |
| apps/edge/test/customer-strings.test.ts | 184 pass 0 fail |
| apps/edge/test/no-erase-words.test.ts | 202 pass 0 fail |
| apps/web/test/wording-guard.test.ts | 16 pass 0 fail |
| apps/web/test/pay-via-console-zc-1-17-4.test.ts | 11 pass 0 fail |
| apps/edge/test/console-cancel-credit-1-17-4.test.ts | 5 pass 0 fail |
| apps/edge/test/releases.test.ts | 2 pass 0 fail |
| apps/edge/test/release-1-11-2.test.ts | 15 pass 0 fail (after pin move) |
| apps/edge/test/release-1-11-1-docs.test.ts | 15 pass 0 fail |
| apps/web/test/version-stamp.test.ts | 4 pass 0 fail |
| apps/edge/test/pay-via-console.test.ts | 9 pass 0 fail |
| apps/edge/test/pay-via-console-remind-1-17-4.test.ts | 2 pass 0 fail |
| apps/edge/test/no-participant-payment.test.ts | 4 pass 0 fail |
| apps/edge/test/paylink.test.ts | 19 pass 0 fail |
| apps/web/test/zc-flow-dashboard.test.ts | 17 pass 0 fail |
| apps/web/test/pages.test.ts -t "Create your engagement pop-up" | pass (18 pass 0 fail in the run) |
| landing 8, signin-one-page 10, consent-pages 5, terms 14, games-standard-1-17-0 28, cache-versioning 3, top-menu 38, houses-pages 4, mail-quota-organizer 13, wp06-price-footer 6, branding 40, console-free-path 6, pay-signin-console-1-17-4 4 | all pass, 0 fail |
| apps/web/test/stale-common-js.test.ts | 2 pass 1 fail: "payment-done screen" (no element `[data-buy="250"]`) - PRE-EXISTING, same failure with f90f104 public files |
| apps/web/test/visits-dom.test.ts | 1 fail: "pressing Create sends at once" (z 500, expected 250) - PRE-EXISTING, same failure with f90f104 public files |
- tsc --noEmit: 436 errors overall, none in pay.ts or the new test files (not compared against base).
- Not run: zc-flow-step1 and game-id-payment (known pre-existing failures named in the order), the full suite.

## Fail on f90f104, pass on head
- f90f104 apps/web/public + apps/edge/src with the new tests: console-only-1-17-5 0/5 pass; own-order-refused-1-17-5 fails (no OWN_ORDER_ROUTE export; payRoute answers 502 after writing consent).

## Falsify (undo -> red -> restore -> green), partner laptop
| Undo | Red | Restored |
|---|---|---|
| index.html from f90f104 (#payBtn a button) | 2 fail (a static, a click) | 5/5 |
| site.js OWN_FLOW = true | 2 fail (a click, a demo) | 5/5 |
| common.js from f90f104 (loader back) | 2 fail (b static, b TB.pay) | 5/5 |
| pay.ts: ownOrderRefusal call removed | 6 fail (every own-order route) | 9/9 |
| pay.ts: placeOrder back to `=== "1"` | 1 fail (mistyped switch opens an order) | 9/9 |

## Could not do / notes
- github.com was unreachable at the start; the branch reached the partner laptop as a git bundle; the push and PR worked later.
- The CSP of /pay, /paylink, /paytest (pages/build.mjs, _headers) still allows checkout.razorpay.com; nothing loads it any more. Left as is (no-participant-payment test pins it).
- `#login` with a waiting flow (ctz-next) still opens the site's own sign-in sheet (unchanged; a bare #login goes to the console as before).
- The organizer screens' links to /pay.html with the flag on were handled in 1.17.4 and not touched here; with the flag on /pay is shut by the worker and now by payRoute too.
- Not deployed. No Vercel. No secrets read or printed.
