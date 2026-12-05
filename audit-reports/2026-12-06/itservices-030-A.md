# IT Services 0.3.0 (INR + US$), independent audit A, 6 Dec 2026

Auditor: Sonnet, medium. Did not build it. Read-only on code; nothing deployed, merged or paid.
Repo FChecklist/itservices-site PR #9, head 6aae551900441e6d06237a051174dd02bf9af584, base live a3c1464. Worktree C:\ct\aud-its030-a. Diff: CHANGELOG.md, functions/_testmail.js, functions/api/pay/credit-order.js, static/version.json, test/currency.test.js, test/site-rules.test.js. Nothing else.

| # | Check | Evidence | Result |
|---|---|---|---|
| 1 | Only INR/USD; amount = table in minor units; not from browser | credit-order.js: `cur !== "INR" && cur !== "USD"` -> 400 before any Razorpay call; `packs[String(credits)] !== amount` -> 400, list chosen server-side by currency (`DEFAULT_PACKS_USD` 3400..42100 cents = TB.PACKS 34..421; INR 239900..2949900 = 2399..29499). Caller amount is only compared, never trusted; a broken env list refuses (503), never falls back. | PASS |
| 2 | Only Moneypenny may call | `authSite` + `site.host !== MNP_HOST` -> 401, unchanged lines | PASS |
| 3 | Webhook signature + currency in rows | functions/_central.js not in diff; HMAC on `RAZORPAY_WEBHOOK_SECRET` (line 84). pay_order insert binds `cur`; repeat with other currency -> 409; webhook already files payment.currency (unchanged) | PASS |
| 4 | Receipt | USD: `US$34`, gst suffix ""; INR: `₹` + " (no GST is charged)", text and html identical to a3c1464 (only expression refactor); SELECT adds `currency` | PASS |
| 5 | Wording guard | strips only `(?<![\w'-])US\$` (case-sensitive) before WORDING; test: "US citizens" -> US, "us$ Us$" -> us, Us | PASS |
| 6 | D1 migration | none in diff (migrations/ unchanged, 0015 latest) | PASS (n/a) |
| 7 | Version | static/version.json 0.3.0, CHANGELOG 0.3.0 entry | PASS |
| 8 | Full suite, laptop, one file at a time (bun test) | console 15, credit-order 25, currency 5, game-id 6, payframe-allowlist 6, paytest 29, privacy 9, site-rules 25, visitors 16: 136 pass, 0 fail. Partner not needed (files light). | PASS |

## Falsify (break -> red -> restore -> green)
- Allow EUR (gate removed, any non-INR uses USD list): currency.test.js 1 red. Restored.
- Amount taken from the request (price compare removed): currency.test.js 1 red, credit-order.test.js 2 red. Restored, git status clean, 5/5 green.

## Findings
- Low L1: env `CREDIT_PACKS_USD`/`CREDIT_PACKS` can override the table (owner-only Pages secret, by design, same as INR before). Note for deploy: confirm neither is set to a stale value in production.
- Low L2: receipt change applies to the payment-test receipt (`receiptOf`), which is the only receipt this site mails; Moneypenny invoice is outside this repo.
- Open (not a defect of this PR): no live US$ payment yet; webhook signature proof still waits on the next real Razorpay event.

No High, no Medium.

AUDIT: PASS Head audited: 6aae551900441e6d06237a051174dd02bf9af584
