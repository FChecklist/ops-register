# Payment safeguard findings from itservices-site PR 15 (23 Dec 2026)

Source: pull request FChecklist/itservices-site#15 (tests only, built by an Anthropic cloud session). Independent audit: AUDIT: PASS on head ce0944e8ae9fc5c27a66908e4abf265ae28e6206 (audit-itservices-15.md in this folder). Nothing was fixed: every item is pinned by a test named "TODAY: ...", and a fix is payment code, which needs the owner.

This is the evidence ChatGPT asked for under its payment risk 2 (payment-to-credit reconciliation, duplicates, signatures, retries, refunds).

| # | Finding | Severity (builder's view) | What it means |
|---|---|---|---|
| 1 | `event_seen` is read (`functions/_central.js` about line 94) but nothing ever writes it. | Low, no money impact found | A repeated event id is processed again. The ledger stays right because of the upserts, the one-time credit push and the one-receipt claim, but the website is told twice. Whoever fixes it must write `event_seen` only after a 2xx pass-on, or Razorpay's retry after a 502 is swallowed. |
| 2 | A webhook with a wrong signature is not refused. Central logs it as unverified, files nothing, and passes the body and the bad signature to the site. | Medium, by design (commented in the code) | Safety rests fully on each site checking again. Anyone who can reach the URL can make central POST up to 100 KB to a site's webhook address. No rate limit in this code. |
| 3 | A missing or wrong `RAZORPAY_WEBHOOK_SECRET` fails quietly: every message becomes unverified and still answers 200. | Medium, operational | Reconcile every 30 minutes and the credit outbox are the backstops, but nothing alerts. An alert on `signature_ok = 0` rows is worth considering. |
| 4 | If the database fails while looking up a site's webhook address, the answer is 200 and nothing is passed on. | Low to medium | Razorpay will not retry, so the site never hears about that event. |
| 5 | `webhook_log.rzp_event_id` is probably always NULL in production (id read from the body, Razorpay sends it in a header). | Low, not confirmed live | Needs one TEST-mode delivery to confirm. |
| 6 | A refund message with no payment part is filed and forwarded under the default site (Tambola), not the site that owns the payment. | Low | Corner case; `refunded_minor` is still right. |

Test evidence: 42 new tests pass on the partner laptop (master 124 pass, 4 fail; PR 166 pass, 4 fail; the same 4 fail on master because that laptop has no Python to build `dist/`). The author reports 138 to 180 passing with 0 fail on a machine that had Python; that was not reproduced independently. The repo has no CI.

Not covered by the PR: reconcile paging beyond 100 payments, dispute and settlement handling (no test anywhere), the verify routes, and the websites' own webhook code (not in this repo).

Owner decisions this raises (not asked yet): whether to fix findings 1, 2, 3 and 4 (each is a change to payment code, so each needs the owner's A and a separate audited PR), and whether to add an alert on unverified webhooks.
