# Housie 1.17.7 fix round - independent audit A2 (6 Dec 2026)

Auditor: Sonnet, medium (did not build it). Repo FChecklist/corporate-tambola, PR #55, head 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b (previous 9a801c6). Read: housie-1177-A.md, housie-1177-B.md, housie-1177-fix-builder.md.
Partner: new folder C:\work\g3\aud-housie1177-A2, git bundle at the head, real `bun install --frozen-lockfile` (16 packages), one test file at a time.

## (1) No visible "USD" - PASS
- `pack/zc-flow.js:568` and `zc-flow-prizes.js:94` now label the USD option "US$" (value stays "USD"); other currencies unchanged ("₹ INR", "€ EUR").
- Grep of apps/web/public for USD: the rest are option values/codes, comments, class names (`cur-USD`), `TB.money(.., "USD")` (renders "US$"), the site.js/cur.js switches (render "US$"), zc.js "US dollar ($)". No visible "USD" left.

## (2) One shared reader - PASS (with Low L1)
- `pay-flag.ts:3` `payViaConsoleOn` = env present, value written, value not "0". Used by worker.ts, lifecycle.ts, cancel.ts, console-origin.ts (flag), console-adapter.ts (payViaConsoleBlock:248, payOff:209), pay.ts (ownOrderRefusal:580, placeOrder:73). Imports present in every file.
- Unset: old inline code (`=== undefined` -> not blocked; `!== undefined && !== "0"` -> throw) and the reader give the same answer for every value: unset -> off (own checkout as before 1.17.7, rollback by design), "0" -> off, anything else -> on (410 / throw). Behaviour identical to 9a801c6, so this cannot reopen own checkout; a typo ("true", " 1", "") stays fail-closed (on). BOSS ruling (fail-closed) accepted.

## (3) Diff 9a801c6..1eee13f - PASS
7 files only: CHANGELOG.md (+1), console-adapter.ts (1 line), pay.ts (1 line), zc-flow.js (1 line), zc-flow-prizes.js (1 line), 2 new tests. Nothing else touched.
Tests on partner: pay-flag-sites-1-17-7 2/2; no-usd-label-1-17-7 3/3; currency-1-17-7 9/9; lows-1-17-6 6/6; own-order-refused-1-17-5 9/9; pay-via-console 9/9; cur-1-17-7 6/6.
Falsified myself (different breaks from the builder's):
- F1: zc-flow-prizes.js label back to `c[1] + " " + c[0]` -> no-usd-label 2 pass / 1 fail; restored 3/3.
- F2: pay.ts placeOrder back to inline `env.PAY_VIA_CONSOLE === "1"` -> pay-flag-sites 1 pass / 1 fail; restored 2/2.
`git status --porcelain` clean after each restore.

## (4) Version - PASS
package.json 1.17.7; releases.json[0] 1.17.7 (2026-12-06); CHANGELOG top 1.17.7 with the fix-round line added under it. Consistent.

## Findings
- L1 (Low): two places still touch the raw value for a different question, not "is it on": console-adapter.ts:209 `payOff` (written AND not on = written "0") and console-origin.ts:10 `freeOnly` (`=== "0"`). Both correct and consistent with the reader; not an "on" read, so no gap.
- L2 (Low): the behavioural test checks payViaConsoleBlock values; placeOrder is covered only by the no-inline source scan (it is private). Acceptable.

No High, no Medium.

AUDIT: PASS Head audited: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b
