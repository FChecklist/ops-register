# Housie 1.17.7 builder report (6 Dec 2026)

Builder: Sonnet, medium. PR https://github.com/FChecklist/corporate-tambola/pull/55, branch housie-1.17.7-currency, base master 6019a6d (live 1.17.6), head 9a801c6cc65aad047c6517edf834de5501facf98. Not deployed, not merged. Prices, seller, TEST_MODE and checklist-50.csv were not touched.

## Built
1. Currency by IP: `apps/edge/src/visitor-currency.ts` + `pages/functions/_middleware.ts` (only /pay and /pricing). `request.cf.country`, else `CF-IPCountry`: IN -> INR, other -> USD, unknown/XX/T1 -> INR. The page gets `<meta name="tb-cur">`.
2. Switch: `apps/web/public/cur.js` ("₹ INR" / "US$"), stored in localStorage `tb-cur` (added to storage-registry.json). Pricing hides the other column (both stay in the HTML), and its header now reads "Price abroad (US$)".
3. /pay (console card): lists the 8 sizes from TB.PACKS in the chosen currency, with no GST. #payBtn goes to `https://console.corporatetambola.com/?currency=INR|USD`. NOTE: today the console's page takes the currency only from its session switch `zf-paycur` and from `/pay/quote?currency=`. It does not yet read `?currency=` from its own address, so the console needs a small follow-up for the host to land on the same currency.
4. A1176-L1: `apps/edge/src/pay-flag.ts` `payViaConsoleOn` (set to any value other than "0") is now used at worker.ts:563 and :607, lifecycle.ts:529, cancel.ts:31, console-origin.ts (goLiveState) and console-adapter.ts payOff. No `PAY_VIA_CONSOLE === "1"` comparison is left in apps/edge/src.
5. Inline script on /pay: the blocked script is Cloudflare's JavaScript Detections (`/cdn-cgi/challenge-platform/scripts/jsd`), injected by the zone on every HTML page. Our repo does not contain it, so it cannot be moved to a file. Fix: /pay and /pricing now get a per-request nonce in the CSP script-src, and Cloudflare copies that nonce onto the script it injects (per the Cloudflare docs). Those pages are served `private, no-store`. Other pages still block the script, which does no harm. This can only be confirmed live after a deploy.
6. Version 1.17.7: package.json, releases.json, CHANGELOG, docs/KNOWLEDGE/23-RELEASE-1.17.7.md + README index. The SW cache is not bumped because common.js is unchanged.

Guards kept: PAY_VIA_CONSOLE, own-order routes still answer 410, no razorpay in the CSP, the refund sentence, the free flow up to 10.

## Tests (partner, C:\work\g3\bld-housie1177, git bundle, bun install --frozen-lockfile, one file at a time)
- All 334 files were run. 19 files fail identically on master 6019a6d (base clone C:\work\g3\bld-housie1177-base), for example ai-link, game-id-payment, tickets-load-safe and zc-flow-*. These failures existed before this change.
- 3 files went red because of this change and were updated: release-1-11-2 (index +1, 1.17.7), console-free-path (link now `?currency=INR`), storage-notice (tb-cur registered). All three now pass.
- New: apps/edge/test/currency-1-17-7.test.ts 9/9 (IN->INR, US->USD, unknown->INR, cf first, nonce, untouched pages, flag reader). apps/web/test/cur-1-17-7.test.ts 6/6 (8 sizes = TB.PACKS in both currencies, no "USD", no GST, switch persists, pay link carries the currency).
- pages/build.mjs builds; cur.js is shipped.

## Falsified (break -> red -> restore -> green, file clean)
F1 country always INR: 2 red. F2 unknown->USD: 2. F3 cf ignored: 1. F4 no nonce: 1. F5 meta ignored: 2. F6 switch not stored: 2. F7 link without currency: 4. F8 US$ taken from the rupee column: 2. F9 label "USD": 1. F10 GST line on pricing: 1. F11 worker old reader: 1. F12 typo counted as off: 3. Every one went green again after restore.

## Process note
The scratchpad folder is shared with other sessions. A file named fals.ps1 there had been overwritten by a bingo session's script, and I ran it once on the partner. It changed and then restored files in C:\work\g3\bld-bingo184, reporting restored clean=True for each of its 13 steps. Bingo's session should re-check that folder. I then moved my scripts to C:\ct\h1177-tmp.
