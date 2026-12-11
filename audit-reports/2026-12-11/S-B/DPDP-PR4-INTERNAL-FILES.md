# DPDP PR 4 (veridian-dpdp): files that look internal (11 Dec 2026, S-B)
PR 4 changes 100 files. Files matching internal patterns (docs, ops docs, data, proof, e2e, drafts, reports, legal audit):

- dpdp-app/DEPLOY.md
- dpdp-app/OPERATIONS.md
- dpdp-app/USE-CASES.md
- dpdp-app/VISITOR-ANALYTICS.md
- dpdp-app/data/claims-register.yaml
- dpdp-app/data/veridian-facts.yaml
- dpdp-app/docs/eval/DPDP-FIRM-FIRST-DESIGN.md
- dpdp-app/docs/eval/DPDP-FLOW-100.md
- dpdp-app/docs/icp/GAP-ANALYSIS.md
- dpdp-app/docs/icp/OWNER-NOTE.md
- dpdp-app/docs/icp/PLAN.md
- dpdp-app/docs/icp/ROUND-LOG.md
- dpdp-app/docs/knowledge/KNOWLEDGE-home-firms-hero.md
- dpdp-app/e2e/acceptance-70.spec.ts
- dpdp-app/e2e/agent-by-role.spec.ts
- dpdp-app/e2e/billing-mock.spec.ts
- dpdp-app/e2e/device-copy.spec.ts
- dpdp-app/e2e/editions-signup.spec.ts
- dpdp-app/e2e/erasure-mock.spec.ts
- dpdp-app/e2e/guided-errors.spec.ts
- dpdp-app/e2e/home-firm-first.spec.ts
- dpdp-app/e2e/icp-week.spec.ts
- dpdp-app/e2e/job-controls.spec.ts
- dpdp-app/e2e/role-todo-view.spec.ts
- dpdp-app/e2e/year-simulation.spec.ts
- dpdp-app/proof/index.html

Most sensitive (legal review material): any path with LAWYER, LEGAL-AUDIT, claims-register.yaml, OWNER-NOTE.

OWNER-NEEDED: which of these may be public? Default proposal: keep public only the site pages and legal text the public reads; keep docs/, data/, e2e/, proof/, drafts/, OPERATIONS.md, DEPLOY.md, USE-CASES.md, VISITOR-ANALYTICS.md private; decide on the legal docs.
