# Bingo 1.8.3 builder report (5 Dec 2026)

- Repo: FChecklist/corporate-bingo, branch `bingo-1.8.3`, base 432facc (live 1.8.2; PR #21 merge 7b914ae). GitHub was unreachable at start, so the branch was cut from the local copy of 432facc (C:\ct\aud-bingo182-b). When GitHub returns: check master has 432facc's tree, rebase if needed.
- Head: 22634f5 (commits ffde7c8, 7edc3e0, 22634f5). Code in C:\ct\bld-bingo183. Not merged, not deployed.
- Builder: Claude Sonnet 5.5. Tests on the partner only (C:\work\g3\bld-bingo183, git bundle by scp because the 3128 proxy did not reach GitHub; real `bun install --frozen-lockfile`, 17 packages), `bun test --isolate`, one file at a time.

## Fixes
1. Terms: `/terms` -> home.corporatetambola.com/terms is deliberate policy (pages/build.mjs "One legal document (owner, 1 Nov 2026)"; NOW.md 1.8.2 LIVE "by design"; dossier/bingo.md). Redirect LEFT. Instead consent.js now shows "Corporate Bingo Terms, Version 2026-12-05" (= C.version = TERMS_VERSION) under the unchanged notice line, on every consent point K1-K6. Notice line text and the hashed agreed texts are unchanged.
2. autoupdate.js clear(): also deletes every `cb-game-*` cache except GAME_CACHE = "cb-game-v35" (kept equal to zsw.js by test).
3. CSP: checkout.razorpay.com removed from connect-src, frame-src and the PAYCSP script-src in pages/build.mjs, and from the source apps/web/public/_headers. Kept: api.razorpay.com, itservices-rajat-agarwal.pages.dev frame (console/Moneypenny/IT Services path).
4. New apps/edge/src/pay-flag.ts: payFlag(env) = "console" only for exactly "1", "own" for unset or "0", "closed" for anything else. Used by pay.ts (placeOrder, OWN_ORDER 410, status), console-pay.ts (consolePayOff, legacyPayGate), lifecycle.ts (own credit tick), worker.ts (ledger C tick), console-origin.ts. An odd value opens no own order/checkout and no console payment.
   **Change in /api/payments/status:** for an odd value (e.g. "yes", " 1", "true", "") `viaConsole` is now `null` (was `false`, which screens read as the own pay path; null = "not known" -> try-again line). "1" -> true, unset/"0" -> false: unchanged. Existing console-only-1-8-2 test updated for this.
5. Old own-paid credit texts (NO_REFUND_LINE credit.ts, legacy credit mail cancel.ts, zc.js creditnote/movecant, packages/billing invoice text): LEFT. They are reached only for games with a real own `payment` row (paid before the flag); for those the text is still true. Console-paid games take the Moneypenny branch. Listed, not changed.
6. L6: stray snip.exe path removed from the apps/edge/test/consent.test.ts comment.
7. 1.8.3: version.json, package.json, apps/edge/package.json, releases.json top entry, CHANGELOG.md, docs/KNOWLEDGE.md, every page footer + site-shell.gen.ts; zsw.js cb-game-v35.
Not touched: US$ pricing, PDF rule, prices, brand, seller identity, TEST_MODE.

## Tests (partner, head 22634f5)
New: apps/edge/test/bingo-1-8-3.test.ts 14/0; apps/web/test/bingo-1-8-3.test.ts 3/0.
Re-run: console-only-1-8-2 edge 20/0, web 7/0; consent 24/0; consent-pages 5/0; pages 132/0; pay 58/0; version 2/0; terms 14/0; console-pay-off 1/0; console-bingo 26/0; credit 29/0; cancel 29/0; partner-notice 3/0; cache-versioning 3/0; private-site 3/0; pay-via-console 10/0; paylink 19/0; pay-persist 6/0.

## Falsify (partner, each: mutate -> red, git checkout -> green, tree clean)
- F1 consent.js version line text changed -> web 2/1 -> 3/0.
- F2 autoupdate keeps old cb-game-* (`&& false`) -> web 2/1 -> 3/0.
- F3 checkout.razorpay.com put back in build.mjs connect-src -> edge 13/1 -> 14/0.
- F4 pay-flag "closed" -> "own" -> edge 5/9 -> 14/0.
- F6 snip.exe text back in consent.test.ts -> edge 13/1 -> 14/0.
- F7 version.json back to 1.8.2 -> edge 13/1 -> 14/0.

## Open
- PR not opened yet if GitHub stays down (see final line). OWNER items from 1.8.2 unchanged (US$ gap, PDF S0394, console 0.4.7 Moneypenny refund, zc-flow.js into console source).

## Fix round 1 (audit B step 4 FAIL; BOSS ruling: no razorpay host in any CSP, payment only via the console)
- Head 22634f5 -> 268abde (commits 35a438f, 268abde) on bingo-1.8.3, PR #22. Version stays 1.8.3. Not merged, not deployed.
- Removed api.razorpay.com (connect-src, frame-src) from pages/build.mjs CSP, and api.razorpay.com + lumberjack.razorpay.com from both CSP lines in apps/web/public/_headers. Checked first: no file in apps/web/public/*.js calls any razorpay.com host (the pay button goes to the console). Kept: itservices-rajat-agarwal.pages.dev frame, drand, cloudflareinsights. Server-side packages/billing untouched.
- apps/edge/test/no-participant-payment.test.ts:29 now asserts PAYCSP (comment dropped) has no razorpay; bingo-1-8-3.test.ts fix 3 frame-src expectation updated; new test "fix round 1": every `const ...CSP =` line in build.mjs and every Content-Security-Policy line in _headers has no "razorpay" (case-insensitive).
- Tests (partner C:\work\g3\bld-bingo183-r1, bundle via scp, real `bun install --frozen-lockfile` 17 packages, `bun test --isolate` one file at a time): edge bingo-1-8-3 15/0, no-participant-payment 4/0, csp-google 3/0, pay 58/0, pay-via-console 10/0, console-only-1-8-2 20/0, paylink 19/0, version 2/0, funnel 15/0; web pages 132/0, console-only-1-8-2 7/0, pay-persist 6/0, private-site 3/0, bingo-1-8-3 3/0.
- Falsify (mutate -> red, git checkout -> green, tree clean): R1 api.razorpay.com back in build.mjs frame-src -> bingo 13/2 -> 15/0. R2 lumberjack.razorpay.com back in _headers connect-src -> bingo 14/1 -> 15/0. R3 PAYCSP = CSP + checkout.razorpay.com -> no-participant 3/1 -> 4/0.
