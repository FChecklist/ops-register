# P09 RajatSir current status (updated 12 Dec 2026, 11:10 IST)

| Item | Status | Evidence |
|---|---|---|
| Live before this deploy | Pages deployment **b7ce5d11-a11d-4841-832c-acd3f3427ca5** (commit 067ecc4, version text "built, awaiting audit and deploy") | `npx wrangler@3 pages deployment list --project-name rajat-agarwal-startup-coach`, 12 Dec |
| **Rollback for this deploy** | **b7ce5d11** (recorded before deploy) | same |
| Release commit | e9a0fa1 (1.4.0, docs-only change over live code) | git |
| Audits on e9a0fa1 | M1 PASS, M2 PASS (audit-M1-e9a0fa1.md, audit-M2-e9a0fa1.md) | side-session notes |
| Build and tests | CI run 48936239505 on build/p09-e9a0fa1-ci, head 1dd7660 (adds only .github/workflows/p09-build.yml): install, production build with the public site key, tests: all steps success | GitHub Actions |
| Built output | pushed to branch build/p09-dist-e9a0fa1 (commit 4d265a9), version 1.4.0 | git |
| Deploy | **DONE 12 Dec 2026 ~11:00 IST, then re-deployed 11:20 IST (see incident)**: `wrangler@3 pages deploy` of the CI dist to project rajat-agarwal-startup-coach, branch main. New Pages deployment **4ec6c6f2-...** (commit label e9a0fa1). Rollback still b7ce5d11. | `pages deployment list` shows 4ec6c6f2 at top |
| **Incident 12 Dec 11:20 IST (fixed)** | Deployment 4ec6c6f2 had no Pages Functions (deployed from dist outside the repo root): /api/booking and /api/auth/me returned 404 live, so the booking calendar showed "could not be loaded". Fixed by redeploying the same dist from the repo root: **ca7eb05f**, production now (commit label e9a0fa1). Functions match b7ce5d11: /api/booking GET 200 (POST 422), /api/checkout POST 410, /api/auth/me GET 200. Rule for next deploys: always run wrangler from the repo root. | curl + wrangler list |
| Browser check of booking form (12 Dec, no submit) | Calendar renders (days and slots). The e-mail sign-in gate (First, verify your e-mail) loads Turnstile after a click on its field: api.js loaded, challenge request carries site key 0x4AAAAAAFiTu9xUGtM1IkZi; widget is interaction-only (not visible until needed). Console: a Cloudflare beacon script is blocked by CSP (harmless, no fix made). Nothing submitted. | browser tools |
| Live checks | startupcoach.rajatsir.com/ 200, /legal-position 200, /llms.txt 200, startup.rajatsir.com 200, www 301 to startup. version.json 1.4.0. Live islands chunk byte-identical to the CI dist; contains the site key, the Turnstile script URL and the render call. Not done: a real browser click through the booking form; Gate R. | curl, 12 Dec |
| Booking mail, payment, retention | still OFF (not changed by this deploy) | |
| Checklist CL-RAJATSIR | not yet re-scored | |
| Proven | 0 points | |
| USB status (12 Dec) | Not started in the product repo. Waiting for the governance session to merge the USB policy and templates into ops-register; then docs/technical and docs/quality in rajatsir-site (COMPONENT_REGISTER, COMPONENT_WIRING_MAP, FILE_PATH_REGISTER, SCREEN_REGISTER, REQUIREMENT_TRACEABILITY_MATRIX). | Coordinator message 12 Dec |

| Proven | 0 points | |

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).
| **1.4.1 deployed (12 Dec 2026)** | Pages deployment **97ca550b** from repo root, commit bfca2fb (branch fix/p09-patch-1-4-1). Rollback target: **ca7eb05f** (not 4ec6c6f2). /api/verify, /api/webhook POST 410 and GET 404; /api/checkout POST 410; /api/booking GET 200 (calendar renders, 32 days); /version.json 1.4.1; footer shows 1.4.1; Turnstile widget loads on the verify step with the public site key (browser, nothing submitted). | curl and browser checks, 12 Dec |
| Audits on bfca2fb | A3 PASS, B3 PASS (independent read-only). Earlier audits on e4e4b9f and 032a74c failed and were fixed. | audits.csv |
| Scan | docs/quality/SCAN-1.4.1.md (PASS) | repo file |
| USB status | Product-repo USB docs not yet written; governance templates merged (PR 84). Next step. | |
