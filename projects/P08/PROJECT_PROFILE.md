# P08 Projexa

| Field | Value |
|---|---|
| Priority | P08 (owner list) |
| Project code | **PRJX** (confirmed by owner, 9 Dec 2026, per [PROJECTS.json](../../PROJECTS.json)). Group PROJEXA is "needs_confirmation". |
| Type | Product: construction and interior project management |
| Objective | Projexa AI project management front end. Data is proxied from CMPL. |
| **Scope** | **Sumeet's 111 requirements only.** Nothing outside those 111 rows is in scope for this product. Source of the 111 list: table `platform.sumeet_requirements` in Supabase project pcrjmlpuqsbocqfwoxod (read 12 Dec 2026, 111 rows). Row statuses in CURRENT_STATUS.md. |
| Repo | `FChecklist/projexa` (default `main`). Merged PR 507 (merge f6a35976). |
| Live URL | https://projects.projexa-ai.com (Vercel project `projexa`) and projexa-ai.com |
| Live version | 0.3.0 (12 Dec 2026, registry row in VERSIONS.csv). Deploy dpl_BdqTGKcjNGF7Cz5sUAck6r9YmHAj. Rollback dpl_H6dUxNyY21QMiBXiHiQALDASLAR8. |
| Edge function | `projexa-api` still at **v24** (owner must redeploy; see BLOCKERS) |
| Auth and tenant | Supabase project `projexa` (ref in PROJECTS.json). Roles: manager and above is the target for outbox; the mapping is **not confirmed** |
| Related compliance API | CMPL serves `/api/v1/projexa/*` (compliance-tracker) |
| Payments | none (projexa has zero customers, owner statement 11 Dec) |
| Checklist | [CL-PROJEXA](../../checklists/CL-PROJEXA.csv) (13 points) |
| Status flag | PROJECTS.json says Vercel project and CMPL are **PAUSED by owner**. The 0.3.0 release happened on 12 Dec. **DISCREPANCY: confirm the owner's current state before any deploy.** |
