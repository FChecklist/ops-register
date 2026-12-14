# P08 runbook: projexa-api edge redeploy (v24) and app_versions migration

**Status: DRAFT. Not run. Owner approves; coordinator applies.** No step below was executed by the P08 session.

## A. projexa-api edge function redeploy (v24 to current)

**Pre-check (read only)**
1. Confirm current deployed version: list edge functions for the Projexa Supabase project (`evpckeuxgvahguwsaeul`). Record version and deploy id.
2. Confirm the source to deploy is the one in the Projexa repo and its commit id.
3. Confirm no secret values are in the source (name env vars only).

**Deploy (owner or coordinator)**
4. Deploy the chosen version. Record the new deploy id.

**Rollback**
5. Redeploy the recorded v24 deploy id. Record the rollback id before step 4.

**Live check (after deploy)**
6. Call one PM-gate route as a signed-in PM test account (read only). Expect the PM gate to answer as documented.
7. Check edge logs for errors for 15 minutes.

## B. app_versions table (migration)

**Pre-check (read only)**
1. `SELECT to_regclass('public.app_versions');` must return NULL before the migration (table missing).
2. Confirm the migration SQL is additive only (CREATE TABLE, no DROP). Columns: id, project_code, product_name, version_number, release_date, change_id, test_id, checklist_id, version_notes, change_summary, file_paths, created_at.

**Apply (owner or coordinator)**
3. Back up the database (Supabase point-in-time backup). Record the backup id.
4. Run the additive migration.

**Rollback**
5. `DROP TABLE public.app_versions;` only if the table is empty, else leave it and restore from the backup id.

**Live check**
6. `SELECT to_regclass('public.app_versions');` returns the table name.
7. `SELECT count(*) FROM public.app_versions;` returns 0 or the seeded 0.3.0 row.
