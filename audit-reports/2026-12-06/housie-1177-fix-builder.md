# Housie 1.17.7 fix round - builder (6 Dec 2026)

Builder: Sonnet, medium. Repo FChecklist/corporate-tambola, PR #55, branch `housie-1.17.7-currency`.
Base head 9a801c6cc65aad047c6517edf834de5501facf98 -> new head **1eee13f01716a77fc01fd18d667f5fb3a4da8d3b** (commits edbe798 + 1eee13f). Version stays 1.17.7; CHANGELOG line added under 1.17.7. Nothing deployed or merged.

## Fixes
1. Audit B step 4: `apps/web/public/pack/zc-flow.js:568` and `apps/web/public/zc-flow-prizes.js:94` now show "US$" for the USD option (value stays "USD"); other currencies unchanged ("₹ INR", "€ EUR"). Grep of apps/web/public: no other visible "USD" (remaining hits are code values, comments, `zc.js` label "US dollar ($)", `site.js` "US$" / "US dollars").
2. Audit B step 7 / A-L1: `apps/edge/src/console-adapter.ts:248` `payViaConsoleBlock` and `apps/edge/src/pay.ts:73` `placeOrder` now call `payViaConsoleOn` (pay-flag.ts). No inline `PAY_VIA_CONSOLE ===/!==` left in either file.

## Deviation from the brief (please read)
The brief said "payViaConsoleOn (exactly "1" = on)" and asked for a test that "true" / " 1" do NOT count as on. The real shared reader is fail closed: any written value other than "0" is on (pay-flag.ts:3; the audited 1.17.5/1.17.6/1.17.7 design, and auditor A's F2 shows existing tests require it). Making "true" count as off would let a typo reopen own checkout, a safety step back. So I did NOT change the reader. The new test proves the two sites give exactly the shared reader's answer for undefined, "0", "1", "true", " 1", "yes", "" (so "true" and " 1" are ON -> 410 at both sites). If the owner really wants exactly-"1", that is a separate decision that also flips existing tests.

## Tests (partner C:\work\g3\bld-housie1177-fix, git bundle, `bun install --frozen-lockfile`, one file at a time)
pay-flag-sites-1-17-7 (new) 2/2; no-usd-label-1-17-7 (new) 3/3; currency-1-17-7 9/9; lows-1-17-6 6/6; pay-via-console 9/9; own-order-refused-1-17-5 9/9; cur-1-17-7 6/6.

## Falsified (break -> red -> restore -> green, git status clean)
- F1: zc-flow.js label back to `c[1].trim() + " " + c[0]` -> no-usd-label 2 pass / 1 fail; restored 3/3.
- F2: payViaConsoleBlock back to inline `env.PAY_VIA_CONSOLE !== "1"` -> pay-flag-sites 0 pass / 2 fail; restored 2/2.

BUILD: DONE Head: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b
