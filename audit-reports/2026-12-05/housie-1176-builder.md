# Housie 1.17.6 builder report (5 Dec 2026)

Repo FChecklist/corporate-tambola, branch `housie-1.17.6-lows`, built on live 1.17.5 (87ab860d24648f5264c80dc7aff1b2a1c9e354f3). Head 3277527 (3 commits). Workspace on partner: C:\work\g3\bld-housie1176\repo (cloned from the partner's own audit copy of 87ab860, since GitHub was unreachable; branch moved over by git bundle). `bun install --frozen-lockfile` root rc 0 (16 packages), apps/edge rc 0. Bun 1.4.4.

## What changed (only the Lows from housie-1175-A.md / housie-1175-B.md)
- **H175-L1 CSP**: every razorpay.com host (checkout, api, lumberjack) removed from `pages/build.mjs` (CSP and PAYCSP; PAYCSP = CSP now) and `apps/web/public/_headers` (/pay.html, /pay). Checked first: no page or script loads checkout.js since 1.17.5 and the browser never calls Razorpay. `itservices-rajat-agarwal.pages.dev` kept in frame-src (pay.js / paylink.js show the IT Services record page).
- **H175-L2 Trust wording** (`trust.html:45` and its twin `apps/edge/src/trust-page.ts:31`): row is now "console.corporatetambola.com: Payment is made only in the console, kindly handled by Moneypenny, IT Services by Rajat Agarwal and Razorpay. Participants never pay." No we/our/us, no address.
- **Route guard (audit A L1, implemented as the audit note says)**: new `payViaConsoleOn(env)` in pay.ts = `PAY_VIA_CONSOLE !== undefined && !== "0"` (the same rule as `placeOrder`). Used by `ownOrderRefusal`, `/api/payments/status` `viaConsole`, and the same rule in `payViaConsoleBlock` (console-adapter.ts). A mistyped value ("true", "yes", "") now refuses with 410 and reports viaConsole true. Unset and "0" unchanged (rollback path, by design per audit A).
- **Version 1.17.6**: package.json, apps/edge/src/releases.json (new top entry), CHANGELOG.md, docs/KNOWLEDGE/22-RELEASE-1.17.6.md, docs/KNOWLEDGE/README.md. SW cache NOT bumped (`ct-game-v51`): no cached script changed.

## Tests (partner, one file at a time, `bun test --timeout 60000`)
- NEW `apps/edge/test/lows-1-17-6.test.ts`: 6 pass 0 fail.
- Falsify (break -> red, restore -> green 6/0 each, tree clean after):
  - _headers back to 87ab860 -> (1) CSP test FAIL; restored green.
  - trust.html back to 87ab860 -> (2) trust.html test FAIL; restored green.
  - console-adapter.ts back to 87ab860 (`!== "1"`) -> (3) mistyped-flag lock test FAIL; restored green.
  - pay.ts ownOrderRefusal back to `!== "1"` -> 5/1 (lock test FAIL); restored 6/0.
  - pay.ts status back to `=== "1"` -> 5/1 (status test FAIL); restored 6/0.
- Changed pins (follow the intended change): `no-participant-payment.test.ts` now asserts no razorpay.com in build.mjs (4/0); `release-1-11-2.test.ts` pins moved by one entry (30/0); `wp06-for-it.test.ts` host-count floor 10 -> 9 since two razorpay hosts left the policy (8/0); `own-order-refused-1-17-5.test.ts` mistyped flag now expects 410 instead of 502 (9/0).
- Unchanged and green: releases 2/0, pay-via-console 9/0, csp-google 3/0, customer-strings 184/0, no-erase-words 202/0, mark139 82/0, data-map 8/0, branding 40/0, web console-only-1-17-5 5/0, web wording-guard 16/0.

## Open items
- Pushed after 6 failed tries (GitHub unreachable ~30 min). PR https://github.com/FChecklist/corporate-tambola/pull/54, head 327752702f871e73d5fee46e18b3688f8dc1c28f, base master.
- Full typecheck / full suite not run (partner low on RAM, shared with another builder); auditors should run tsc on apps/edge.
- Not touched: worker.ts:563 and lifecycle/cancel/console-origin checks that still read `=== "1"` (not part of the Lows; unset/"0" behaviour is the same). apps/server (local dev only) unchanged.
- No deploy, no merge, no prices/brand/seller/secrets/TEST_MODE changes.
