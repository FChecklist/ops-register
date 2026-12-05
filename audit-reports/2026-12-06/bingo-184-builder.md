# Corporate Bingo 1.8.4, builder report (6 Dec 2026)

PR https://github.com/FChecklist/corporate-bingo/pull/23 (release/1.8.4 -> master, base e6037d3 = live 1.8.3). Head 9c6206ad96a02aaea54aeed42d4c8ec762037084. Not deployed, not merged.

## Built
- IP currency: the Pages middleware (`pages/functions/_middleware.ts`) and `apps/edge/src/ip-currency.ts` read `request.cf.country`, else the `CF-IPCountry` header (via payfirst.ts visitorCountry). IN gives INR, any other country gives USD, and unknown/XX/T1 gives INR. The result goes into the cookie `cb-ipcur`, set on HTML GET pages only and never on /api/*. Max-Age is one day and it holds no personal data.
- Switch: common.js `TB.currency()`, `TB.setCurrency()`, `TB.consolePayUrl()`. The host's own choice is kept in localStorage `cb-cur` and wins over the IP. Home (site.js data-cur) and /pricing (new data-cup-switch) both use it. The /pricing "All sizes" table now follows the currency through data-cup. storage-registry.json lists cb-cur, and the cookie note mentions cb-ipcur.
- Figures: every price comes from TB.PACKS, which equals the housie (corporate-tambola) table for all 8 sizes. US$ is shown as "US$" and has no GST line. In the Bingo console size list (pack/zc-flow.js) the fallback prices now include US$ figures.
- Pay links: the home order sheet, /pay and the organizer console (zc.js payHref) all add `currency=INR|USD`. Every guard is unchanged: PAY_VIA_CONSOLE helper, own-order 410, no razorpay CSP, consent Version 2026-12-05, refund sentence, free up to 10, autoupdate clearing.
- L1: pack/MANIFEST.json says Bingo 1.8.4 and carries the new zc-flow.js hash. L2: the credit-expiry timer (lifecycle.ts) and the ledger C timer (worker.ts runTick) run whatever the flag value. This replaces the 1.5.4 rule that skipped them in console mode; pay-via-console.test was updated to match.
- Version 1.8.4 is set in version.json, both package.json files, releases.json, CHANGELOG, KNOWLEDGE and the 23 page footers. The service worker cache is cb-game-v36. Tests pinned to the old link or version (pages, console-only-1-8-2, bingo-1-8-3, price-table) were updated.

## Tests (partner, C:\work\g3\bld-bingo184, git bundle, bun install --frozen-lockfile, one file at a time)
- New tests: apps/edge/test/bingo-1-8-4.test.ts (8) and apps/web/test/bingo-1-8-4.test.ts (9). They check IN->INR, US->USD, unknown->INR, cf.country read first, the cookie set on pages only, the switch remembered across page loads, all 8 sizes equal to TB.PACKS in both currencies, no "USD" and no GST on US$, the pay links carrying currency, timers running for "1"/"0"/unset/odd values, and the MANIFEST version.
- Full suite: 180 of 181 files pass. The one failure is apps/edge/test/ai-mail.test.ts, which also fails at base e6037d3, so it was already failing before this change.
- Falsified (each change was red, then restored clean): F1 IN->USD 3 red; F2 unknown->USD 2; F3 no cookie 2; F4 ledger timer gated 1; F5 credit timer gated 2; F6 switch not stored 1; F7 34->35 3; F8 "USD" shown 3; F9 GST line 1; F10 console link without currency 1; F11 zc link without currency 1; F12 MANIFEST 1.8.2 1; F13 IP ignored 3.

## Partner folder check (BOSS warning)
- The Housie builder ran a script in C:\work\g3\bld-bingo184. Afterwards `git status` and `git diff` were empty and the head was 9c6206a, the same as my last commit. The full suite and all falsifications were run again after that check, with the same results as above.

## Open
- Console 0.4.9 reads the currency only in its pay step (sessionStorage zf-paycur) and in /pay/quote?currency=. Its entry page does not yet read `currency=` from the address, so the hint has no effect until the console reads it.
- In Bingo's own zc.js, the pay-step price row and the credit lines still show rupees.
- The PR base is master (this repo's default branch).
