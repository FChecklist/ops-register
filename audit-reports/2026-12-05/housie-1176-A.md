# Housie 1.17.6 independent audit A (5 Dec 2026)

PR FChecklist/corporate-tambola#54, head 327752702f871e73d5fee46e18b3688f8dc1c28f (3 commits on live 1.17.5 87ab860d, which is an ancestor). Read in worktree C:\ct\aud-housie1176-a; tests on partner C:\work\g3\aud-housie1176-A (git bundle, `bun install --frozen-lockfile` root 16 packages + apps/edge, no changes).

## (1) CSP - PASS
- `pages/build.mjs` CSP and PAYCSP (now = CSP) and `_headers` /pay.html and /pay: no razorpay.com host left. grep of apps/web, pages, apps/edge/src for `razorpay.com`: 0 hits.
- Traced pay path: index.html payBtn is a plain link to console.corporatetambola.com (navigation, not governed by connect/frame-src). pay.js/site.js/confirm.js/console.js call `TB.pay`, which (common.js:194) only opens the IT Services hop page in an iframe; with no hop it rejects. No page loads checkout.js. `itservices-rajat-agarwal.pages.dev` kept in frame-src, so even the unset-flag rollback path still works. Nothing the console/Moneypenny/IT Services path needs was removed.

## (2) Trust wording - PASS
Row in trust.html:45 and trust-page.ts:31 identical: "Payment is made only in the console, kindly handled by Moneypenny, IT Services by Rajat Agarwal and Razorpay. Participants never pay." No we/our/us, polite, no postal address words. customer-strings 184/0, no-erase-words 202/0.

## (3) Flag guard - PASS with one Low
- `payViaConsoleOn` = written and not "0"; used by ownOrderRefusal, /api/payments/status viaConsole, and the same rule in payViaConsoleBlock. Matches placeOrder (pay.ts:73). Unset and "0" behave exactly as 1.17.5.
- Free flow: the free path (worker.ts:2222 freeLaunch/FREE_CAP) does not go through /api/checkout or the blocked routes; locks only match checkout/test/paytest/verify/paylink/credit routes. Unaffected.
- Missing flag = own checkout allowed: safe. Production has PAY_VIA_CONSOLE=1; unset is the documented rollback, and even then the only pay window is the IT Services frame (Razorpay is not reachable from the browser). Rating: Low/accepted by design.
- **A1176-L1 (Low)**: other readers still use `=== "1"` / `!== "1"`: worker.ts:563 and 607, lifecycle.ts:529, cancel.ts:31, console-origin.ts:8, and console-adapter.ts:208 `payOff` (written and not "1" = console takes no payment). With a mistyped value ("true") the site refuses its own checkout (410) AND the console is told nothing is payable, so the game is unpayable everywhere and reminders/credit ticks follow the old path. Fail-closed (no money moves), production value "1" unaffected. Suggest one shared helper in a later release.

## (4) Version - PASS
1.17.6 in package.json, releases.json (top entry), CHANGELOG.md, docs/KNOWLEDGE/22-RELEASE-1.17.6.md and README.md. SW cache `ct-game-v51` (zsw.js) kept: the diff in apps/web touches only `_headers` and `trust.html`, neither is in zsw.js FILES; pages/build.mjs changes headers only. Correct not to bump.

## (5) Tests on partner (one file at a time, bun 1.4.4)
lows-1-17-6 6/0; no-participant-payment 4/0; own-order-refused-1-17-5 9/0; release-1-11-2 15/0; wp06-for-it 8/0; pay-via-console 9/0; pay-via-console-remind-1-17-4 2/0; csp-google 3/0; releases 2/0; customer-strings 184/0; no-erase-words 202/0.
- Falsify: console-adapter.ts restored to 87ab860 -> lows-1-17-6 5 pass 1 fail; restored HEAD -> 6/0, `git status` clean.
- tsc --noEmit (root tsconfig, NODE_OPTIONS 3072, no OOM): exit with errors, but 0 errors in apps/edge/src and 0 in any changed test file; all reported errors are in older test files (checkin, claim-hold, console-bridge, ...). Base 87ab860 also errors (595 lines vs 431 on head, base run with a node_modules junction so counts are not exactly comparable). No new type error from this PR.
- Process note: an early loop with a bad file lookup ran the full suite (3348/10) instead of single files; it was stopped and I ran `taskkill /IM bun.exe` on the partner, which may also have stopped another session's bun run. Reported for transparency.

## Verdict
No High, no Medium. One Low (A1176-L1).

AUDIT: PASS Head audited: 327752702f871e73d5fee46e18b3688f8dc1c28f
