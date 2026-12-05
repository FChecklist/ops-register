# Closed-checks audit: IT Services 0.3.0 (auditor B, Haiku medium)

Repo: FChecklist/itservices-site, PR #9, branch feat/credit-order-usd-2026-12-06
Head audited: 6aae551900441e6d06237a051174dd02bf9af584
Method: local clone C:\ct\aud-its030-b checked out at the head sha. No code changed. No deploy, merge, payment or secret access.

Layout checked: functions/ (incl. functions/api/pay/ with credit-order.js, webhook.js, credit-verify.js, credit-outbox-run.js), migrations/ (0001 to 0015), test/ (currency.test.js, site-rules.test.js, credit-order.test.js and others), static/version.json, CHANGELOG.md.
PR diff vs base a3c1464: CHANGELOG.md, functions/_testmail.js, functions/api/pay/credit-order.js, static/version.json, test/currency.test.js, test/site-rules.test.js. No migration file and no change to functions/_central.js.

| # | Check | Answer | One-line proof |
|---|---|---|---|
| 1 | credit-order refuses any currency other than INR and USD | YES | credit-order.js:29 `if (cur !== "INR" && cur !== "USD") return json({ error: "bad currency" }, 400);` |
| 2 | Amount taken from a server price table (or signed Moneypenny request), not a browser field | YES | credit-order.js:32-35 `const packs = packsOf(env, cur); ... if (packs[String(credits)] !== amount) return json({ error: "amount does not match the pack price" }, 400);`; caller is authenticated by site key at line 24-25 (`authSite`, host must equal MNP_HOST). Note: the caller is Moneypenny's key-authenticated server call, not an HMAC-signed request; the body amount is accepted only when it equals the server table entry. |
| 3 | US$ figures match housie TB.PACKS for all 8 sizes | YES | DEFAULT_PACKS_USD (credit-order.js:13), in cents = US$: 3400 = US$34; 5100 = US$51; 6700 = US$67; 8400 = US$84; 10100 = US$101; 16900 = US$169; 25300 = US$253; 42100 = US$421. Source TB.PACKS, apps/web/public/common.js line 105 of FChecklist/corporate-tambola (identical at line 93 of FChecklist/corporate-bingo): `[[100,2399,34],[250,3499,51],[500,4699,67],[750,5899,84],[1000,7099,101],[2500,11799,169],[5000,17699,253],[10000,29499,421]]`. All 8 US$ values match in the same order; the credit-count keys differ (3400...42100 vs 100...10000) but the price mapping matches 1:1. |
| 4 | Amount passed to Razorpay in smallest unit | YES | credit-order.js:52 `rzpFetch(env, "/orders", { method: "POST", body: JSON.stringify({ amount, currency: cur, ... }) })`; `amount` is already minor units (paise / cents) from the table, so no x100 is applied at the call site. |
| 5 | Webhook verification uses env.RAZORPAY_WEBHOOK_SECRET with HMAC SHA-256 | YES | _central.js:84 `const ok = !!env.RAZORPAY_WEBHOOK_SECRET && same(await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw), sig);` with hmacHex at _central.js:10-13 using `hash: "SHA-256"` and `crypto.subtle.sign("HMAC", ...)`. File unchanged by this PR. |
| 6 | US$ receipt has no GST line and reads "US$" | YES | _testmail.js receiptOf: `amt = (usd ? "US$" : "₹") + ...`, `gst = usd ? "" : " (no GST is charged)"`, line `Amount: ${amt}${gst}`; test/currency.test.js:51-52 asserts `r.text` contains "US$34" and `r.text + r.html` does not contain "GST". |
| 7 | Wording check allows exact "US$" and still blocks whole-word "us" | YES | site-rules.test.js:233-234 `const WORDING = /(?<![\w'-])(we|our|ours|ourselves|us|erase|...|free|rs)(?![\w-])/gi;` and the US$ exemption `.replace(/(?<![\w'-])US\$/g, "")` before matching; line 238 asserts "Write to us today" gives ["us"]; line 240 asserts "us$34 Us$34" gives ["us", "Us"]. |
| 8 | New migrations are additive only | YES | No new migration in this PR: `git diff --name-status a3c1464 HEAD -- migrations` is empty (files present are 0001 to 0015, all from the base). |
| 9 | Version 0.3.0 with a CHANGELOG entry | YES | static/version.json: `"version":"0.3.0","released":"2026-12-06"`; CHANGELOG.md line 5: `## 0.3.0 - 6 Dec 2026`. |

Extra verification: `bun test test/currency.test.js` in the audit clone: 5 pass, 0 fail (68 expect calls).

Steps YES: 9 of 9.

AUDIT: PASS Head audited: 6aae551900441e6d06237a051174dd02bf9af584
