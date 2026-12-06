# Housie 1.17.8 deploy record (DEPLOYER, 6 Dec 2026)

Repo FChecklist/corporate-tambola, PR #56, head 69b5a29897d35f6fd2568e0ffba086c8c123b5e8.
Gate: housie-1178-A.md PASS, housie-1178-B.md PASS, both on this head.

## Rollback id (recorded BEFORE deploy)
- Rollback: 861dda52-1e40-43e9-a762-cd9a7f187233 (1.17.7 1eee13f, canonical Pages deployment before this deploy, read from the Cloudflare API).

## Deploy
- Laptop clean clone C:\ct\dep-housie1178 at exact head (bun install --frozen-lockfile; bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-tambola --branch main). Same method as 1.17.7.
- worker.ts changed: the edge worker is bundled into the Pages Functions (pages/functions/api/[[path]].ts imports it), so the Pages deploy ("Uploading Functions bundle") ships it. No separate worker deploy, no D1 migration, no env change, no TEST_MODE change, no payments.
- Pages deploy 9fdfcbda-5fcb-47a7-8c0c-e254439b759c (status success, now canonical).

## Live checks (housie.corporatetambola.com, unauthenticated curl)
- /version.json: 1.17.8, commit 69b5a29897d3, dirty false.
- Home 200.
- GET /api/whoami: 403 {"error":"Not allowed."}, no e-mail in body.
- OPTIONS /api/console/handoff (Origin console.corporatetambola.com): 204.
- POST /api/checkout 410, POST /api/payments/verify 410 (PAY_VIA_CONSOLE on).
- CSP on /, /pay, /pricing: present, no razorpay host.
- Not done: signed-in console hand-off in a browser (needs owner sign-in).

Verdict: LIVE. No rollback needed.

- PR #56 merged into master (merge commit).
