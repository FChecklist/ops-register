# Lucky Draw 1.6.3 independent audit A

- Repo FChecklist/corporate-luckydraw, PR #19, head b08c56e5aa04e9e221e727d5ecb83a50fe4475d4. Auditor did not build it. Read only, no deploy, no merge.
- Local read: worktree C:\ct\aud-ld163-a. Tests: partner 192.168.50.2, C:\work\g3\aud-ld163-A (git bundle via scp, real `bun install --frozen-lockfile` via proxy 127.0.0.1:3128, bun 1.4.4), one file at a time.

## Base check
- PR base `feat/luckydraw-on-engine-2026-10-31` = 5801eaa (the PR #18 merge); `git merge-base --is-ancestor cb2101d` base: yes.
- base..head is exactly one commit (b08c56e). Diff: 39 files, all 1.6.3 (5 edge src, releases/site-shell, 23 page footers, 5 test files, CHANGELOG/KNOWLEDGE/version.json/package.json). No unrelated commits. OK.

## Judgements
1. pay-with-credit: credit.ts:232 returns 410 `{error: PAY_IN_CONSOLE, code: "pay-in-console", console}` when `ownPayClosed(env)`, before any auth or DB work, so it holds also with CONSOLE_PUBKEYS missing. With the flag unset or "0", `ownPayClosed` is false and the route runs as before (test "PAY_VIA_CONSOLE unset" + credit.test 26/0). PASS.
2. pay-flag.ts: `isOne` is exactly `v === "1"`; `ownPayClosed` is open only for undefined/null/""/"0". Used by pay.ts (placeOrder, OWN_ORDER 410, status viaConsole), credit.ts, console-adapter `payOff`, console-origin `goLiveState`. `freeOnly` still needs exactly "0". Status says viaConsole true for odd values. Screens: pay.js:58-59 and paylink.js:54-55 show the own checkout only on `via === false`; site.js:88 always goes to the console (CONSOLE_ONLY = true). So no value opens own checkout on screen, and the server also answers 410 (console-lows: /api/checkout, /api/payments/test, pay-with-credit all 410 for "true", "1 ", "yes", 0 payment rows, 0 outbound Razorpay/order calls). Free flow: worker.ts:2048 free rule (cap <= DEMO_CAP 10) does not read the flag; demo10 1/0, demo-game 9/0, console-free-path 2/0, param-people 85/0. PASS.
3. gameday-copy 2/0, rights-pages 3/0, setup-choices 2/0 (were 0-count). The 7 checks are real string/regex checks on z.js, z.html, rights.js, zc.js. PASS.
4. no-we-wording-1-6-3 1/0: reads every apps/web/public/*.html plus tools/brochure-print.html, whole-word we/our/us/ours/ourselves any case except exact "US". tools/legal/*.frag.html untouched in this diff (confirmed: not in the changed-file list). PASS.
5. Version 1.6.3 in version.json, package.json, CHANGELOG top, docs/KNOWLEDGE.md, releases.json top entry, site-shell.gen.ts, 23 page footers; no "1.6.2" left in any served html (remaining 1.6.2 hits are code comments in js/_headers). version-standard 3/0, version-stamp 4/0. PASS.
6. Known failures prove pre-existing: on cb2101d73b4f (separate worktree, own real install) go-live 8 pass / 3 fail (the same 3 "console page: what its CSP allows" tests: build ran, deployed frame-src, sign-in landing) and customer-text-1-6-0 12 pass / 1 fail (same brochure source/pdf test). Head shows the identical 8/3 and 12/1. PASS (not introduced by 1.6.3).

## Test runs on head (pass/fail)
console-lows-1-6-3 7/0; no-we-wording 1/0; gameday-copy 2/0; rights-pages 3/0; setup-choices 2/0; version-standard 3/0; version-stamp 4/0; edge console-only-1-6-2 28/0; credit 26/0; console-free-path 2/0; pay 58/0; console-paid 25/0; reopen 18/0; cancel 27/0; demo10 1/0; demo-game 9/0; param-people 85/0; web console-only-1-6-2 7/0; go-live 8/3 (known); customer-text-1-6-0 12/1 (known).

## Falsification
- Planted `ownPayClosed` -> `return v === "1";` (git diff: pay-flag.ts 1 line). console-lows: 3 pass / 4 fail (the ownPayClosed check and all three odd-value cases). `git checkout -- .`, status clean, rerun 7/0.

## Findings
- LD163-A-L1 (Low, note only): for an odd value (e.g. "true") console-adapter `payOff` is true and own pay is closed too, so nothing is payable anywhere until the value is fixed. This is the intended fail-closed design and the declared value in pages/wrangler.toml is "1"; no change asked.
- No High, no Medium.

AUDIT: PASS Head audited: b08c56e5aa04e9e221e727d5ecb83a50fe4475d4
