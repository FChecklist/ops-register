# Bingo 1.8.4 independent audit A (6 Dec 2026)

PR https://github.com/FChecklist/corporate-bingo/pull/23, head 9c6206ad96a02aaea54aeed42d4c8ec762037084, base e6037d3 (live 1.8.3). Auditor did not build it. Not deployed or merged.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | IP currency is set on the server, the switch persists, and the figures match TB.PACKS | PASS | `pages/functions/_middleware.ts` calls `withIpCurrency` (`apps/edge/src/ip-currency.ts`) on GET non-/api HTML only. It reads `cf.country`, else `CF-IPCountry`. IN gives INR, any other country gives USD, and none/XX/T1 gives INR (payfirst `visitorCountry`/`currencyForCountry`). The cookie `cb-ipcur` lasts 1 day. `TB.setCurrency` keeps `cb-cur` in localStorage, and that choice wins. Bingo's TB.PACKS is byte-equal to corporate-tambola master common.js for all 8 sizes (INR 2399..29499 / US$ 34..421). The /pricing "All sizes" table now uses data-cup and shows "US$ N". No visible "USD" was found in the HTML. US$ has tax 0. |
| 2 | The pay button goes to the console only, with currency, and degrades safely | PASS | Three places add `currency=INR\|USD`: site.js `TB.consolePayUrl(CONSOLE_PAY,S.cur)`, pay.js consoleCard, and zc.js payHref. All of them point at console.corporatetambola.com only. The param is a plain extra query key, so a console that ignores it still opens normally. |
| 3 | Guards are intact | PASS | No diff touches pay-flag.ts, console-pay.ts, own-order routes, `_headers`/CSP (no razorpay host) or consent. The refund sentence (Moneypenny Credits, 365 days) is unchanged in site.js. pay-via-console.test passes 10/10. |
| 4 | Both Lows are fixed, with tests | PASS | L1: MANIFEST localChanges says "Bingo 1.8.4", and the zc-flow.js hash was updated. L2: `ownPayAllowed` gating was removed from lifecycle creditTick and worker runTick ledgerC, and the test covers "1"/"0"/unset/odd. |
| 5 | Version 1.8.4 everywhere | PASS | 1.8.4 is set in version.json, package.json, apps/edge/package.json, releases.json (top), CHANGELOG, KNOWLEDGE, 22 HTML footers and site-shell.gen. `git grep "Version 1.8.3"` finds nothing. The cache is cb-game-v36 in both zsw.js and autoupdate.js. |
| 6 | The PR content matches the builder's description (foreign-script risk) | PASS | There are 5 commits from e6037d3 to 9c6206a, and 50 files changed. All 50 belong to the builder's list: code, tests, version and footer files, storage-registry and docs. There are no stray files. The audit ran from a fresh git bundle of the GitHub head, not the builder's folder. |

## Tests (partner, new folder C:\work\g3\aud-bingo184-A, bundle, `bun install --frozen-lockfile` 17 packages, one file at a time)
edge bingo-1-8-4 8/8; web bingo-1-8-4 9/9; pay-via-console 10/10; edge bingo-1-8-3 15/15; web bingo-1-8-3 3/3; price-table 11/11; pages 132/132; console-only-1-8-2 7/7.

## Falsification (each change was red, then restored; `git status` was clean and HEAD stayed 9c6206a)
- F1 (currency): ip-currency unknown -> USD. edge bingo-1-8-4 went red with 2 fails (unknown -> INR; middleware cookie).
- F2 (Low L2): ledger C was re-gated on `ownPayAllowed`. edge bingo-1-8-4 had 1 fail and pay-via-console had 1 fail.

## Findings
- L1 (Low, already disclosed by the builder): the pay-step price row and credit lines in zc.js still show rupees for a US$ host. The console decides the real charge.
- L2 (Low, already disclosed by the builder): console 0.4.9 does not yet read `currency=` from the entry URL, so for now the hint has no effect (it degrades safely).
- No High or Medium findings.

AUDIT: PASS Head audited: 9c6206ad96a02aaea54aeed42d4c8ec762037084
