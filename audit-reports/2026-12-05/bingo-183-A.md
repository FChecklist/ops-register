# Audit A: Corporate Bingo 1.8.3 (PR #22)

Repo FChecklist/corporate-bingo. Head audited 268abde9e97e35ead50f8efdb3816c6959bf6d11, base 432facc (live 1.8.2). Auditor: Claude Sonnet 5.5 (medium), independent, did not build it. Read in worktree C:\ct\aud-bingo183-a; tests on the partner in C:\work\g3\aud-bingo183-A (git bundle via scp, real `bun install --frozen-lockfile`, 17 packages, `bun test --isolate` one file at a time). No product code changed.

| # | Check | Result | Proof |
|---|---|---|---|
| 1 | /terms redirect kept; consent line = TERMS_VERSION | PASS | consent.js:5 `C.version = "2026-12-05"`, :32 renders `Corporate Bingo Terms, Version ${C.version}` on every notice; brand.ts:6 `TERMS_VERSION = "2026-12-05"`, consent.ts:15 CONSENT_VERSION = TERMS_VERSION; payload sends `v: C.version`. Records match the text. |
| 2 | Old cb-game-* caches cleared; sw cb-game-v35 | PASS | autoupdate.js:17-20 deletes every `cb-game-*` key except GAME_CACHE "cb-game-v35"; zsw.js:10 `CACHE = "cb-game-v35"`; web bingo-1-8-3 test pins them equal. A 1.8.2 player (v34) gets the v34 copy deleted and the new page on the next update. |
| 3 | No razorpay host in any CSP; console path intact | PASS | grep -i razorpay in apps/web/public/_headers and pages/build.mjs: only a code comment on build.mjs:23 (`PAYCSP = CSP`), no CSP text. itservices-rajat-agarwal.pages.dev frame kept; pay pages only link to console.corporatetambola.com. Server-side packages/billing untouched. |
| 4 | Shared flag helper; null = not known; free flow | PASS | pay-flag.ts: "1" console, unset/"0" own, else closed. All 6 readers swapped (diff checked, no other logic change). pay.js:58-59 null -> checkCard ("still checking ... try again"); site.js:120 only accepts boolean, else paycheck line; zc.js:793/1236 credit offer only when exactly false. No screen opens own checkout on null. Free launch code untouched; free-launch 18/0. |
| 5 | Old own-paid credit texts only for own-paid games | PASS | cancel.ts:165 creates credit only via creditFromPayment over paymentsOfGame (own payment rows, amount > 0); console-paid games take the hasConsolePayment -> MONEYPENNY_CREDIT_LINE branch (cancel.ts:176). zc.js own credit offer gated on viaConsole === false. Texts stay true where reached. |
| 6 | Version 1.8.3 everywhere | PASS | version.json, package.json, apps/edge/package.json, releases.json top, CHANGELOG, page footers, site-shell.gen.ts all 1.8.3; no page html carries 1.8.2. |

## Tests (partner, head 268abde)
edge: bingo-1-8-3 15/0, no-participant-payment 4/0, consent 24/0, pay 58/0, pay-via-console 10/0, console-pay-off 1/0, console-only-1-8-2 20/0, free-launch 18/0, paylink 19/0.
web: bingo-1-8-3 3/0, consent-pages 5/0, wording-guard 12/0, wording-1-5-2 3/0, pay-persist 6/0, console-only-1-8-2 7/0.

## Falsify
F-A1: pay-flag.ts `v === "1"` -> `String(v).trim() === "1"` (lets " 1"/"1 " open the console path) -> edge bingo-1-8-3 12/3 (fix 4 tests red) -> git checkout -> 15/0, tree clean.

## Findings
- L1 (Low): apps/web/public/pack/MANIFEST.json localChanges text still says "Bingo 1.8.2" (comment text in a hash manifest, not a shown version).
- L2 (Low, tracking): flag "closed" also stops the own credit lapse tick and ledger C tick (lifecycle.ts, worker.ts); fail-closed by design, resumes when the flag is fixed.
- Earlier OWNER items (US$ gap, PDF S0394, console Moneypenny refund, zc-flow.js) unchanged, out of scope.
No High, no Medium.

AUDIT: PASS Head audited: 268abde9e97e35ead50f8efdb3816c6959bf6d11
