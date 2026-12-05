# Housie 1.17.7 deploy record (DEPLOYER, Sonnet medium, 6 Dec 2026)

Repo FChecklist/corporate-tambola, PR #55, head 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b.
Gate: A2 PASS (housie-1177-A2.md), B2 PASS by BOSS addendum (housie-1177-B2-boss-addendum.md).

## Rollback id (recorded BEFORE deploy)
- Rollback: b5907db6-bebe-4728-bb43-0159b9725128 (1.17.6 3277527, live before this deploy).

## Deploy
- Pages deploy 861dda52-1e40-43e9-a762-cd9a7f187233 (build from clean clone at 1eee13f, version.json dirty false).

## 6 Dec (DEPLOYER) - Housie 1.17.7 LIVE
- Version 1.17.7, commit 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b (PR #55). Audits housie-1177-A2 PASS, housie-1177-B2 PASS by BOSS addendum, on this head.
- Deploy: laptop clean clone C:\ct\dep-housie1177 at exact head (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-tambola --branch main). Pages 861dda52-1e40-43e9-a762-cd9a7f187233; rollback b5907db6-bebe-4728-bb43-0159b9725128 (1.17.6 3277527). Pages only, no D1 migration, no env change.
- Live checks: /version.json 1.17.7 1eee13f01716 dirty false. From an India IP (cdn-cgi/trace loc=IN) /pay and /pricing carry meta tb-cur INR; a client CF-IPCountry: US header is overwritten by Cloudflare (still INR), so the US$ default by IP was not proven live (unit tests only). /pricing US$ column = TB.PACKS (34, 51, 67, 84, 101, 169, 253, 421), "US$" label, no "USD" text, GST line says no GST is added. pay.js #payBtn -> console.corporatetambola.com/?currency=<chosen>. POST /api/checkout and /api/payments/verify 410. CSP on /, /pay, /pricing has no razorpay; /pay and /pricing script-src carries a per-request nonce, served private no-store, and the inline script carries the matching nonce. No Cloudflare challenge script was injected at check time, so the nonce copy onto it was not observed. Credit sentence (365 days) on /terms. Browser console CSP check not run (no browser used).

Verdict: LIVE. No rollback needed.

- PR #55 merged into master (merge commit, same method as PR #54).
