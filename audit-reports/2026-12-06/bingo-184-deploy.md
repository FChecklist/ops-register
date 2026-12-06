# Bingo 1.8.4 deploy record (DEPLOYER, 6 Dec 2026)

Repo FChecklist/corporate-bingo, branch release/1.8.4, PR #23, head 9d2d2414a21b3e6e9b3a3498521dbcc0de16fba7.
Gate: bingo-184-A2 PASS, bingo-184-B2 PASS, both on this head.

## Rollback id (recorded BEFORE deploy)
- b2fbd143-289e-4fa3-b498-9b53311851ba (1.8.3 268abde, live production before this deploy, confirmed via wrangler deployment list).

## Deploy
- Clean clone C:\ct\dep-bingo184 at exact head; bun install --frozen-lockfile (tree clean); bun run pages/build.mjs; wrangler@3 pages deploy public --project-name corporate-bingo --branch main --commit-hash 9d2d241 (no --commit-dirty). Pages deployment 1ef0bca5. Pages only, no D1 migration, no env change, no TEST_MODE, no payments.

## Live checks (bingo.corporatetambola.com)
- /version.json 1.8.4 commit 9d2d2414a21b dirty false.
- /pack/zc-flow.js byte-identical to build; curLabel maps USD to "US$"; no "$ USD" text.
- / 200; CSP has no razorpay.
- PAY_VIA_CONSOLE: /api/payments/status viaConsole true; POST /api/checkout 410; /pay.html 302 to console. /zc 200.
- Browser console CSP errors not checked in a browser (no browser used); CSP header itself unchanged from 1.8.3 pattern.

Verdict: LIVE. No rollback needed.
- PR #23 merged into master (merge commit, head check 9d2d241).
