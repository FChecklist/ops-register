# Lucky Draw 1.6.5 deploy record (DEPLOYER, 6 Dec 2026)

Repo FChecklist/corporate-luckydraw, branch release/1.6.5, PR #21, head a893c6469047d809b64def474afd9d4f3b2cfab5.
Gate: ld-165-A6.md PASS (Sonnet), ld-165-B6.md PASS (Haiku), both on this exact head.

## Rollback id (recorded BEFORE deploy)
- 20b078e1-cd3c-4d91-84de-4d899cfcc77b (1.6.4 2001d33, canonical production Pages deployment, read with wrangler pages deployment list; live /version.json said 1.6.4).

## Deploy
- Clean clone C:\ct\dep-ld165 (core.autocrlf=false) at exact head; version.json and package.json 1.6.5; bun install --frozen-lockfile (tree clean); bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-luckydraw --branch main --commit-hash a893c64 (no --commit-dirty). Pages only, no D1 migration, no env change, no TEST_MODE, no payments, no Vercel.
- Pages deployment fb244556 (now canonical).

## Live checks (luckydraw.corporatetambola.com, unauthenticated curl; no payments)
- Version shows 1.6.5: YES (commit a893c6469047, dirty false).
- Consent versions 2026-11-01 and 2026-12-06 both accepted: YES by code and served files (consent.ts ACCEPTED_CONSENT_VERSIONS = ["2026-11-01", "2026-12-06"] at the deployed head; served consent.js carries 2026-12-06). No live consent write was made, to avoid writing to the production consent log.
- No visible "USD" text: YES (0 matches on /, /pricing, /terms, /pay, /partner, /helpdesk, /privacy, /legal, /trust, /signin).
- Pay via console unchanged: YES (/api/payments/status viaConsole true; POST /api/checkout 410; POST /api/payments/verify 410; /pay 302 to console with ?currency=INR).
- No razorpay host in CSP: NO on /, /pricing, /terms, /partner (built CSP lists https://checkout.razorpay.com and https://api.razorpay.com); YES on /zc, /signin, /pay (302). pages/build.mjs is byte-identical to 1.6.4 (git diff 2001d33..a893c64 empty), so this CSP is unchanged by this release and the rollback id would serve the same CSP. apps/web/public/_headers (what A6/B6 checked) has none; the generated pages/public/_headers does. No rollback done, since rollback would not change it. Flagged for a follow-up. The 1.6.5 CHANGELOG line "no Razorpay host in any CSP" is not literally true of the built output.
- Home/console hand-off still OK: YES (/zc 200; OPTIONS /api/console/handoff from console origin 204; /api/whoami 403; console.corporatetambola.com 200, console 0.4.10). Signed-in hand-off in a browser not done (needs owner sign-in).

## Flags for BOSS (not changed)
- apps/web/public/partner-terms.html:51 says "does not give refunds" (B6 step 5 note).
- Razorpay hosts in built CSP, see above.

Verdict: LIVE. No rollback needed.

- PR #21 merged into master (merge commit 41eb27d, head check a893c64).
