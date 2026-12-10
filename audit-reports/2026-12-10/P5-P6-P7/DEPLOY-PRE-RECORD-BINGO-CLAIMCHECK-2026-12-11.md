# Pre-deploy record: Bingo claim check (1.8.7 build) on corporate-bingo (11 Dec 2026)
- Head: corporate-bingo fix/bingo-claims-and-cap-2026-12-10 = 72e6c9d865785036ea99b2ea3a77c121b4a84cf3.
- Gates: CI tests.yml SUCCESS on 72e6c9d; Audit A PASS; Audit B PASS (both on 72e6c9d).
- Owner approval: "Ok. Do it. Approved" and "Ok go ahead" (earlier), and "You decide and implement" (11 Dec).
- Rollback id (live production deployment BEFORE this deploy, Cloudflare Pages project corporate-bingo, created 2026-12-07 12:59 UTC): 71da1007-19e0-4c67-ac5b-55afd6bae724. Roll back by re-deploying this deployment in Cloudflare Pages (Deployments > Rollback).
- Method: bun run pages:deploy (build from committed apps/web/public, then wrangler pages deploy to corporate-bingo, production).
- Server code ships with the Pages Functions (pages/functions import apps/edge/src). No separate Worker deploy.
