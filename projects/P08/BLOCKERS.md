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
| 8 | Sumeet 111 scope source not confirmed in this repo | UNKNOWN |
