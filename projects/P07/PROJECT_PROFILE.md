# P07 DPDP (Digital Personal Data Protection) app and site

| Field | Value |
|---|---|
| Priority | P07 (owner list) |
| Project code | VERIDIAN group (domain dpdp.veridian-aios.com) per [PROJECTS.json](../../PROJECTS.json); status **needs_confirmation**. A separate DPDP code is not registered. |
| Type | Webapp and public site on dpdp.veridian-aios.com |
| Objective | A DPDP compliance tool and public information for the owner's products |
| Repos | `FChecklist/veridian-dpdp` (default `main`, a **copy**; 1 open PR, the audit target "PR #4"), `FChecklist/compliance-tracker` (the DPDP app lives inside this repo, merge d6c05ae of PR 2225) |
| Live | dpdp.veridian-aios.com, version 0.2.3 (4 Dec 2026; deploy 1b057898, rollback 8a0f420e) per VERSIONS.csv |
| Source status | **0.2.3 source missing**: plan section 40 lists "DPDP (0.2.3, source missing)". ACCESS REQUIRED to the matching source. |
| Database | D1 `dpdp-telemetry` (PROJECTS.json UNASSIGNED list). Supabase `verdian-ai` is the CMPL schema: link to DPDP UNKNOWN |
| Login | UNKNOWN here |
| Payments | none (console and payment out of scope for R1) |
| Checklist | [CL-DPDP](../../checklists/CL-DPDP.csv) (14 points) |

## Scope for release 1
Site live and correct, the failed app test run fixed, and the owner's phase-1 wording decisions applied. Console and payment are out of scope (plan section 2).
