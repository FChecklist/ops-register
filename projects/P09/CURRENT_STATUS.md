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

USB status: five documents written (rajatsir-site PR 13, not yet merged). They link to the registry and the code; no existing document was rewritten.
| **1.4.2 deployed (12 Dec 2026)** | Pages deployment **09c0bc4c** from repo root, commit 131dd62 (branch fix/p09-s19-verify-ip-limit). Rollback target **97ca550b** (1.4.1). Checked: /api/verify, /api/webhook, /api/checkout POST 410 and GET 404; /api/booking GET 200; /api/auth/me GET 200; /version.json 1.4.2; pages 200; islands chunk carries the site key; browser: calendar 32 days; Turnstile script and challenge with the site key load on the verify step; nothing submitted. | 12 Dec 2026 |

## Owner answer 14 Dec 2026: no product

- Proof Forge is PARKED. RajatSir is now a simple website without any product: no product, no price, no fee or GST statement, no payment path, no checkout.
- Live site as of 14 Dec: 1.4.2 (09c0bc4c), rollback 97ca550b. The live pages still show the 1st discussion price (Rs 1,972), fee and GST lines and Razorpay wording. Removing them needs approved wording (see BLOCKERS B-25 to B-27). No live page was changed.
- Free booking form: still in place (name, mobile, e-mail, purpose, day and slot; stored in D1; mail only if the switch is on). Owner to confirm if still wanted (BLOCKERS B-28).
- B-23 (remove the three Razorpay names from the Pages project) stays an owner step.
- Copy-only PRs: rajatsir-site#19 (e-mail error text, no company-e-mail example); startup-coach-site#3 (README contact line replaced by a link to the live site footer; patch tool example removed). Repo PR 18 (410 no-outside-call test) kept separate.
