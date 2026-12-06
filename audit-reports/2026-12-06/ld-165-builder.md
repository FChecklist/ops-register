# Lucky Draw 1.6.5 builder report (6 Dec 2026)

Builder: Sonnet. PR https://github.com/FChecklist/corporate-luckydraw/pull/21, branch release/1.6.5 -> feat/luckydraw-on-engine-2026-10-31, base 00eaa97 (live 1.6.4, deploy 20b078e1), head 9c862654b9cd1261ae37d2fc81a6ab77c4068837. Not deployed, not merged. Built on partner C:\work\g3\bld-ld165 via git bundle.

- INR + US$ by IP on / and /pricing (Housie 1.17.7 pattern: visitor-currency.ts + Pages middleware meta tb-cur + per-request CSP nonce, cur.js switch "₹ INR"/"US$" in localStorage tb-cur). Prices = TB.PACKS = Housie table, 8 sizes. No "USD" shown, no GST note next to US$.
- Pay only via console: console-adapter reads PAY_VIA_CONSOLE through pay-flag.ts (consolePayOff); own-order routes 410; no razorpay in CSP; console links and the old pay pages' 302 carry ?currency=.
- Refund draft and K3 consent line: Moneypenny Credits, same currency, within 365 days; no "no refund" in any legal draft.
- documents.ts dispute clause already New Delhi seat only (test added). Legal drafts already third person (test added).
- No prize-currency dropdown exists in Lucky Draw (nothing to relabel).
- Version 1.6.5 everywhere.

Tests (partner, one file at a time): 178 files; new ld-1-6-5 tests 10/10 edge, 9/9 web. Remaining failures pre-existing on base: go-live (3, build-step CSP), customer-text-1-6-0 (brochure hash). google-signin fails only in the full sequential run, passes 10/10 alone (twice). Falsified F1-F18 all red then restored clean.


## Falsified
F1 IN->USD 3 red; F2 unknown->USD 1; F3 cf ignored 3; F4 no nonce 1; F5 console redirect without currency 1; F6 adapter own flag read 1; F7 razorpay in CSP 1; F8 meta ignored 1; F9 switch not stored 1; F10 label USD 2; F11 US$ from rupee column 2; F12 console links without currency 3; F13 GST note next to US$ 1; F14 price 34->35 3; F15 no-refund sentence back 1; F16 seat not New Delhi 1; F17 'We' in legal draft 1; F18 K3 'no refund' back 1. Each restored: 0 fail, git clean.

## Open
- Console reads ?currency= only in its pay step (same note as Housie/Bingo).
- The shared bridge legacyPayRedirect (vendored) is unchanged; the game's own legacyPayGate adds the currency.
- K3 change was BOSS-approved (6 Dec).
