# Lucky Draw 1.6.2, re-audit A2 (independent auditor, Sonnet)

PR: https://github.com/FChecklist/corporate-luckydraw/pull/18
Head audited: cb2101d73b4f7cfd8edc2a432517f55919837e44 (previous head c308a5b, FAIL on LD162-A-M1).
Base: feat/luckydraw-on-engine-2026-10-31 at 1cca4cd.
Tests run on the partner only, C:\work\g3\aud-ld162-A2 (fresh clone via proxy, `bun install --frozen-lockfile`, one test file at a time).

## Check 1: the fix changes only tests
`git diff c308a5b..cb2101d`: 1 file, `apps/web/test/id-invite-pages.test.ts`, +2/-1. The openCheckout regex now expects
`if (CONSOLE_ONLY || PAYVIA !== false) { location.href = CONSOLE; return; }` as the first statement, plus a comment. No product code changed. PASS.

## Check 2: the assertion catches the M1 regression
On the partner, in site.js openCheckout, the console redirect was replaced with the old own-checkout start `if (FREE.on) return openFree();`:
id-invite-pages 11 pass / 1 fail ("the website's Log in and its checkout go to home and to the console"). Reverted (`git checkout`, git status empty): 12 pass / 0 fail. PASS.

## Check 3: test files, one at a time (head)
All 48 apps/web test files run singly. All green except customer-text-1-6-0 (12/1). Includes id-invite-pages 12/0, console-only-1-6-2 7/0, pay-country 13/0, pay-persist 6/0, wording-guard 8/0, console-free-arrival 2/0, cups-same-amounts 11/0, owner-claims 21/0, blackbox 16/0.
gameday-copy, rights-pages and setup-choices report 0 pass / 0 fail (no running tests), not failures.

## Check 4: brochure-hash failure is pre-existing
Base 1cca4cd, customer-text-1-6-0: 12 pass / 1 fail, the same test ("the brochure source ..."). Pre-existing, A-NEW-1009. Not new.

## Check 5: rest of audit A still holds
Product code is byte-identical to c308a5b (check 1), so audit A checks 1, 2, 5 and 6 still hold. Lows L1-L3 stay open as Low, they do not block.

## Findings
None new. LD162-A-M1 closed.

AUDIT: PASS Head audited: cb2101d73b4f7cfd8edc2a432517f55919837e44
