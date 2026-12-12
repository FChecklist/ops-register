# P08 blockers and owner items

| # | Item | Type |
|---|---|---|
| 1 | **Edge redeploy** of `projexa-api` (from v24) so the PM gate on percentage changes is live | OWNER-NEEDED (Supabase deploy access) |
| 2 | **Role mapping**: "manager and above" (rank 3) for the outbox path. No mapping exists in code. Branch only; not to merge until owner confirms. | OWNER-NEEDED |
| 3 | **`app_versions` table missing** in the Projexa database. Version rows cannot be written to the database until it exists. The table is needed for the triple sync (VERSIONING_POLICY section 4). | Open; creating a table is a live database write: OWNER-NEEDED |
| 4 | **PAUSED status conflict**: PROJECTS.json says Projexa and CMPL are paused by owner; release 0.3.0 went live on 12 Dec 2026 | OWNER-NEEDED (confirm state) |
| 5 | CI test job failing on PR 509 | Open (builder) |
| 6 | v1 schedule route (compliance-tracker) | Open (separate backend change; owner) |
| 7 | Registry rows for Projexa 0.3.0 waiting for owner (plan section 38) | OWNER-NEEDED |
| 8 | Sumeet 111 scope source: now identified as `platform.sumeet_requirements` (see PROJECT_PROFILE). Confirm the owner accepts that table as the scope. | OWNER-NEEDED (confirm) |
| 9 | Six Sumeet rows (R-48, R-62, R-63, R-A4, R-A6, R-C03) cite files that are not on main; their tests are not run yet (machine RAM, partner GRANT). | Open (builder) |
| 10 | Owner-only Sumeet rows: R-A1 demo admin password rotation, R-A2 GitHub PAT rotation in a clone remote, R-A3 compliance-tracker repo visibility, R-A5 licence review sign-off, R-A7 veridian-ui-kit visibility. No key or password is rotated by a session. | OWNER-NEEDED |
| 11 | EXC-ITEM-29..31 (META): what the owner means by "the software should do all above". | OWNER-NEEDED |
