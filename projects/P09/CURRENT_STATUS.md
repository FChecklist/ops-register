# P09 RajatSir current status (updated 12 Dec 2026, 11:10 IST)

| Item | Status | Evidence |
|---|---|---|
| Live before this deploy | Pages deployment **b7ce5d11-a11d-4841-832c-acd3f3427ca5** (commit 067ecc4, version text "built, awaiting audit and deploy") | `npx wrangler@3 pages deployment list --project-name rajat-agarwal-startup-coach`, 12 Dec |
| **Rollback for this deploy** | **b7ce5d11** (recorded before deploy) | same |
| Release commit | e9a0fa1 (1.4.0, docs-only change over live code) | git |
| Audits on e9a0fa1 | M1 PASS, M2 PASS (audit-M1-e9a0fa1.md, audit-M2-e9a0fa1.md) | side-session notes |
| Build and tests | CI run 48936239505 on build/p09-e9a0fa1-ci, head 1dd7660 (adds only .github/workflows/p09-build.yml): install, production build with the public site key, tests: all steps success | GitHub Actions |
| Built output | pushed to branch build/p09-dist-e9a0fa1 (commit 4d265a9), version 1.4.0 | git |
| Deploy | in progress (wrangler pages deploy from that dist, branch main) | this file will be updated after the live check |
| Checklist CL-RAJATSIR | not yet re-scored | |
| Proven | 0 points | |
