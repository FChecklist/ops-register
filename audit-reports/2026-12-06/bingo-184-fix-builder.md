# Bingo 1.8.4 fix (builder) - 6 Dec 2026

- Repo: FChecklist/corporate-bingo, PR 23, branch release/1.8.4
- Old head: 9c6206ad96a02aaea54aeed42d4c8ec762037084
- New head: 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7
- Built on partner laptop, C:\work\g3\bld-bingo184-fix (fresh clone). Pushed from the main laptop through a git bundle, because the partner laptop has no GitHub push login.

## Files changed
- apps/web/public/pack/zc-flow.js: new curLabel(c). It shows "US$" for USD and "<symbol> <code>" for the other currencies (INR stays "₹ INR"). The option value stays c[0] ("USD").
- apps/web/test/currency-label.test.ts (new): checks the label is "US$", the value is "USD", and INR shows "₹ INR".

## Grep for other visible "USD" text in apps/web/public
None found. common.js:208 and site.js:21 already show "US$". All other hits are internal codes, comments or comparisons. Prices, brand and the payment flow were not changed. No version bump.

## Test output (bun 1.4.4, one file)
(pass) currency option label is US$ for USD, value stays USD
1 pass, 0 fail, 7 expect() calls

## Falsification
- Fix reverted (git stash of zc-flow.js): the test FAILED (expect(received).toBeTruthy()), 0 pass, 1 fail.
- Fix restored: 1 pass, 0 fail.

## Note
bingo-1-8-4.test.ts could not run in the fresh clone: "Cannot find package 'happy-dom'". The clone has no bun install. This is a test-setup issue and is not caused by this change.
