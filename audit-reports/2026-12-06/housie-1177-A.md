# Housie 1.17.7 independent audit A (6 Dec 2026)

Auditor: Sonnet, medium. Did not build it. PR https://github.com/FChecklist/corporate-tambola/pull/55, head 9a801c6cc65aad047c6517edf834de5501facf98. Base: master 6019a6d (live 1.17.6; 3277527 is its ancestor, 6019a6d adds merges #52/#54). Local worktree C:\ct\aud-housie1177-a; partner C:\work\g3\aud-housie1177-A (git bundle, `bun install --frozen-lockfile`, 16 packages). Nothing deployed or merged.

## (1) Currency by IP, switch, figures
- Server side: `pages/functions/_middleware.ts` -> `decoratePricePage` (apps/edge/src/visitor-currency.ts) only for GET 200 text/html on `/pay|/pricing(.html)`. `request.cf.country` first, else `CF-IPCountry`; IN -> INR, other valid code -> USD, empty/XX/T1/garbage -> INR. Wrapped in try/catch: on any error the original page is returned. PASS.
- Switch: cur.js stores `tb-cur` in localStorage, which wins over the IP meta; private mode falls back to the IP value. PASS.
- Figures: common.js TB.PACKS = [100,2399,34] ... [10000,29499,421], the same as packages/shared/src/pricing.ts. pay.js lists all 8 from TB.PACKS in the chosen currency. pricing.html: 3+5 = 8 rows, every INR and US$ figure matches TB.PACKS. Headers now say "US$"; "USD" occurs only in code values (data-cur), not visible text. No GST line next to US$ (the existing "no GST is added" sentence stays, which is true for both). PASS.

## (2) Pay button -> console with currency
- `#payBtn` = `<consoleOrigin>/?currency=INR|USD`. No other pay path added; own-order routes still 410.
- Console degrade checked in console source (aud-con049-a): `intentRoute()` (public/core/intent.js) reads only `demo`, `game`, `eid`; `consoleBase()` reads `console` only on localhost. `currency` is ignored, so the console uses its own `zf-paycur` / `currencyByCountry(req)` default. No error path. Safe.

## (3) Guards
- `apps/edge/src/pay-flag.ts` `payViaConsoleOn` (written and not "0") now used in worker.ts (remindUnpaid, ledgerC tick), lifecycle.ts (creditTick), cancel.ts, console-origin.ts goLiveState, console-adapter.ts payOff; pay.ts re-exports it. A1176-L1 call sites now consistent (a "true" typo means console everywhere).
- Own-order 410 (lows-1-17-6 6/6, own-order-refused-1-17-5 9/9), no razorpay in any CSP (build.mjs PAYCSP unchanged), refund/credit sentence untouched (credit.ts not in diff), free flow up to 10 (console-free-path 6/6, console-only-1-17-5 5/5). PASS.

## (4) CSP nonce - rating: GOOD
- `newNonce()`: 16 bytes from crypto.getRandomValues (128 bits, CSPRNG), base64 with non-alphanumerics stripped (~21-22 chars, >120 bits). New for every response (`newNonce()` called per request in the middleware).
- `cspWithNonce` only adds `'nonce-...'` to script-src; no 'unsafe-inline', no 'strict-dynamic', nothing else changed. Pages are `private, no-store`, ETag dropped, so a nonce is never cached or reused. No inline script of our own is added (the currency goes in a meta tag). Does not weaken the CSP.
- Only limit: whether Cloudflare copies the nonce onto its injected JSD script can only be seen live (L2).

## (5) Version
- 1.17.7 in package.json, releases.json (top entry), CHANGELOG, docs/KNOWLEDGE/23-RELEASE-1.17.7.md. No SW bump needed: zsw.js caches common.js (unchanged), not pay/pricing/cur.js (pricing is "always live"). PASS.

## Tests (partner, one file at a time)
currency-1-17-7 9/9; cur-1-17-7 6/6; release-1-11-2 15/15 (first run 14/15 at ~14 s, a timing flake, then 15/15); console-free-path 6/6; storage-notice 7/7; housie-india 4/4; lows-1-17-6 6/6; own-order-refused-1-17-5 9/9; pay-via-console 9/9; pay-via-console-remind-1-17-4 2/2; console-only-1-17-5 5/5; csp-google 3/3; pay-country 13/13.
tsc (NODE_OPTIONS=--max-old-space-size=3072, no OOM): 431 "error TS" lines on head and 431 on base 6019a6d; none in a changed file. No new type errors.

## Falsified (break -> red -> restore -> green, git status clean)
- F1 currencyByCountry always "USD": currency-1-17-7 7 pass / 2 fail; restored 9/9.
- F2 payViaConsoleOn to `=== "1"`: currency-1-17-7 6/3 fail, lows-1-17-6 3/3 fail; restored 6/6.

## Findings
- L1 (Low): two places still read the flag inline, not via pay-flag.ts: console-adapter.ts:248 (payViaConsoleBlock) and pay.ts:73 (placeOrder). Same meaning (unset/"0" off, else on), so no behaviour gap; just not the one reader.
- L2 (Low): the nonce fix for Cloudflare's JSD inline script is unproven until live (depends on _headers CSP reaching the Function's next() response and CF reusing the nonce). Worst case is today's state (script blocked, harmless).
- L3 (Low, known): the console ignores `?currency=`; the host may land on the IP default instead of the chosen currency. Degrades safely.
- L4 (Info): release-1-11-2 timing flake on first run.

No High, no Medium.

AUDIT: PASS Head audited: 9a801c6cc65aad047c6517edf834de5501facf98
