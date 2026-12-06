# Audit B round 2: corporate-console PR 26 (release/0.4.14)

- Repo: FChecklist/corporate-console, branch release/0.4.14
- Head audited: 4d7644162cb991ec59b021d312f903d977c477f4 (verified with `git rev-parse HEAD` on a fresh `--no-checkout` clone at C:\ct\aud-console-b0414b, autocrlf false)
- Stacked on: release/0.4.13 at d8cf75be21fe15d88aed1785c4e1b03a8ce57e3c
- Round 1 (head a6548da4) failed step 4 only.
- Dependencies: `bun install --frozen-lockfile` (14 packages, clean)
- Scope: read-only audit. No deploy, no payments, no Vercel.

## Result per step

1. YES. package.json and releases.json say 0.4.14. CHANGELOG.md has `## 0.4.14` at line 6 with `## 0.4.13` still below at line 18. docs/KNOWLEDGE.md line 76 is "2r. What 0.4.14 changed".
2. YES. releases.json line 4: `"releasedAt": "2026-12-06T08:40:00.000Z"`. This is the same instant as 08:40:00Z; the file uses millisecond precision.
3. YES. public/sw.js line 8: `const CACHE = "console-shell-v6"`.
4. YES. Every `covered` hit in `git grep -n covered -- public`:
   - L20 (watch poll): comment only. The poll calls paidNow() only on `r.j.paid === true`; covered never clears the timer.
   - L48: sets "Paid" only under `r.j.covered && r.j.paid === true`.
   - L49: "Nothing is due..." message; no Paid; returns before watch(), so it does not touch any running timer.
   - L64 (start): sets Paid only under `s.j.paid === true`; otherwise the nothing-due message and return.
   No covered-only line can make the page say Paid or stop polling.
5. NO. The nothing-due message and polling are never both produced by the same path:
   - Initial load, L49: shows "Nothing is due on this link yet..." and returns. watch() is never called, so no poll starts.
   - start(), L64: shows the same message and returns. watch() is not called on this path either.
   - watch() poll, L20: keeps polling on covered-but-not-paid (it only clears on paid === true or after 180 looks), but this path never sets the "Nothing is due" text. The message stays at the frame-open or PENDING text.
   Test P4 (tests/release-0-4-14.test.ts:70) checks that the poll keeps waiting with covered:true, paid:false, but it does not assert the message. Test P1/P3 check the message but not the polling. Literal requirement not met.
6. YES. P3 (tests/release-0-4-14.test.ts:63) runs the real start() with NOT_PAID `{covered:true, paid:false}` and PAID `{paid:true}`. P4 (line 70) runs the watch poll with the same two shapes (lines 60-61).
7. YES. tools/mutations/ has all 8 c0414 files: c0414-billing-zero-rupee.json, c0414-credit-usd-as-rupees.json, c0414-creditview-no-bycurrency.json, c0414-csv-zero-amount.json, c0414-paidnow-covered.json, c0414-paylink-covered-means-paid.json, c0414-start-covered.json, c0414-sw-cache-old.json.
8. YES. functions/_lib/cancel-credit.ts:264 reads `b.body?.by_currency`. billing.js:20 `if (usd > 0 && inr <= 0) return money(usd, "USD")` prints "US$ 43" with no rupee figure.
9. YES. billing.js:35 `paidAmountText` returns "Paid with Moneypenny Credits" when amountMinor is 0, rendered at billing.js:87. billing.js:40 CSV: Amount is `""` and Currency is `"Credits"` when amountMinor is 0.
10. YES. billing.js:14 CREDIT_CURRENCY: "Credit is valid for 365 days, only in the currency it was paid in." It is rendered with CREDIT_WORDS at billing.js:96 whenever a credit is shown.
11. YES. `git --no-pager diff --stat origin/release/0.4.13..HEAD` lists 40 files, all console files. No path under config/ or _headers. The only functions/ change is cancel-credit.ts: the by_currency read and its type.
12. YES. The non-test diff has no price, GST, refund-percentage, or FX constant change. Every changed line is credit display, paid-row, pay-link gate, or CSV logic.
13. YES. Every USD match in public/ is a code value or comment (core/api.js:180,184; core/boot.js:104; core/currency.js:1,3,5,6,11; pay-link.js:10; billing.js:15,19-21,24,26,54). Visible labels are "US$" (currency.js:6, billing.js:26 SYMBOL, billing.js:54 mk("USD","US$")).
14. YES. No Razorpay domain in public/, config/, functions/, or build.mjs (`razorpay\.(com|in)`, `checkout.js`, `api.razorpay` all empty). Hits are only a field name (functions/_lib/pay-core.ts:214 `razorpay_order_id`) and prose. config/games.json has no diff.
15. YES. `bun test --isolate`: release-0-4-14 10 pass 0 fail; release-0-4-13 6 pass 0 fail; release-0-4-12 24 pass 0 fail; release-0-4-11 10 pass 0 fail.
16. YES. Every changed path is a console file. None is .env, a credential file, or a game-repo file.

## Verdict

CONSOLE0414-B2 FAIL 5
