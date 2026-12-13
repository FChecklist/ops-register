# P06 Townhall app: deploy plan and migrations (for the owner's approval, 13 Dec 2026)

Status: NOT deployed. Nothing in this file has been run. Every command below is for the deploying session or the coordinator after the owner's go.

## 0. What is being deployed

- Code: townhall-records apps/api (app 0.3.8, on branch fix/townhall-083-followups at f322529, which includes PR 30). CI green on f322529: run 49016682708 (success).
- Audits: NOT yet done on f322529. Two audits PASS on that exact head are required before the deploy (gate in section 5).
- Config: apps/api/wrangler.toml says "LOCAL USE ONLY until the owner orders a deploy". Name aoa-rwa, pages_build_output_dir public, migrations_dir ../../migrations, D1 binding DB, database_id is a placeholder that the deploy session fills in.

## 1. Migrations (exact list, in order)

Source: migrations/ at the repo root (10 files). The deploy applies all of them, in order, to the new D1 database:

1. migrations/0001_records.sql
2. migrations/0002_operational.sql
3. migrations/0003_access_audit.sql
4. migrations/0004_freeze_after_report.sql
5. migrations/0005_handshake_paper.sql
6. migrations/0006_resume_evidence.sql
7. migrations/0007_roll_documents.sql
8. migrations/0008_attendance_evidence.sql
9. migrations/0009_subject_keys_privacy.sql
10. migrations/0010_ledger_c.sql

NOT applied by this plan: docs/payments/0013_townhall_site.sql. It changes live payment rows and is owner-only (BLOCKERS: "OWNER only, not run"). Applying it is a separate owner decision.

## 2. Pre-check (before any write)

- Confirm the D1 database name is free or is the one the owner names. The config name aoa-rwa must not clash with another product (check the D1 list, read-only).
- Confirm the database is empty: list applied migrations (read-only) and expect none.
- Confirm the release head is the one CI and the two audits passed (section 5).
- Confirm the secret names exist in the Pages project (names only, not values): TURNSTILE_SITE_KEY, TURNSTILE_SECRET (DEC-P06-010); mail sender key name (TO CONFIRM from apps/api config); payment key variables (TO CONFIRM from apps/api config, owner-only values).
- Confirm the payment switch is OFF in the release config (test mode only).

## 3. Deploy steps (after the owner's go)

1. Create the D1 database (name per owner), record its id, and put the id in the deploy session's config (not in git).
2. Apply migrations in order from the repo root: the migrations folder is ../../migrations relative to apps/api. Command shape: `wrangler d1 migrations apply <database> --remote` (run from apps/api). Expect exactly 10 applied.
3. Deploy the app: from apps/api, `wrangler pages deploy public --project-name <app project> --branch main` (the repo's functions/ are in apps/api/functions). Record the deployment id.
4. Attach the custom domain (owner's host name; DNS change is owner action).

## 4. Rollback

- Pages: roll back to the previous production deployment id (recorded before step 3). For a first deploy there is no previous deployment: remove the custom domain to take the host off.
- Migrations: there are no down migrations in the repo. A data rollback needs a D1 restore point (Time Travel, owner decision). Do not run destructive SQL.

## 5. Gate before step 3 (session and coordinator)

- CI green on the release head (test.yml).
- Two audits PASS on that exact head (A: wording and leaks; B: tests and logic).
- Coordinator diff check.
- Rollback id recorded.

## 6. Live check after deploy (read-only, saved as evidence)

- GET app host /version.json: HTTP 200, version 0.3.8.
- GET app host pages: HTTP 200; the 139 mark once per page; no address words (X8); payment shows test mode only.
- GET a missing path: HTTP 404.
- Phone walks (owner, rows 79-83).

## 7. Owner list (only the owner can do these)

1. Approve the host type and name, and the D1 database name.
2. Set the secret values in the Cloudflare dashboard (names in section 2).
3. Approve the DNS change for the app host.
4. Decide on the payment key rotation (row 47) and the payment switch (rows 48, 35, 94).
5. Approve section 3 (migrations and deploy) and the gate in section 5.
