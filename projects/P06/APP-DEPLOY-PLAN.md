# P06 Townhall app: deploy plan (for the owner's approval; 13 Dec 2026)

Status: NOT deployed. Nothing here has been run. Every command is for the deploying session after the owner's go and the gate in section 5. No secret values appear in this file; names only.

## 0. What is being deployed

- Code: townhall-records apps/api, app 0.3.9 (branch fix/townhall-089, built from f322529). Not yet green and not yet audited; see projects/P06/TOWNHALL-0.3.9-BRIEF.md. The 0.3.8 head f322529 is NOT releasable (audits A and B failed).
- Pieces: the API (functions/api, apps/api/src), the static app (apps/api/public), and the cron worker (apps/cron/worker.mjs, config apps/cron/wrangler.toml). All three are deployed together or not at all.

## 1. Database (D1)

- Config: apps/api/wrangler.toml, binding DB, database_name aoa-rwa, migrations_dir ../../migrations.
- The database_id in the file is a placeholder (00000000-...). Confirm the real id before deploy: create the database with `wrangler d1 create <name>` (owner names it), copy the id it returns into the deploy session's config only, and never commit it. Record the id in the deployment record (not in this file).
- Migrations, in order (migrations/ at the repo root): 0001_records, 0002_operational, 0003_access_audit, 0004_freeze_after_report, 0005_handshake_paper, 0006_resume_evidence, 0007_roll_documents, 0008_attendance_evidence, 0009_subject_keys_privacy, 0010_ledger_c. Plus 0011 (new indexes) once it exists in the 0.3.9 branch.
- NOT applied by this plan: docs/payments/0013_townhall_site.sql (owner-only; changes live payment rows).
- Migrations are FORWARD-ONLY. There are no down migrations. Migration 0001 raises an error on DELETE, so rows cannot be removed by SQL.

## 2. Test data policy (binding)

- Test events are NEVER created on any public host (no test events on voter-list, attendance, console, home, hoa, rwa, strata, or the app host).
- The only walk allowed is on a non-public test deployment with its own D1 database. After any walk, the test D1 database is DROPPED and RECREATED from the migrations. Rows are not deleted by hand (0001 forbids DELETE).
- Owner walks (rows 79 to 82) are done on the test deployment only, unless the owner approves a named live walk in writing.

## 3. Secrets (names only; values are set by the owner in the Cloudflare dashboard)

Set on the app Pages project or Worker (and the cron worker where marked):
- PEPPER (hashing of personal identifiers; missing = the app must refuse to start, see the brief)
- MASTER_SECRET (key derivation; required)
- SIGNING_KEY (signs the log; required)
- INTERNAL_SECRET (cron and internal routes; required on the cron worker too)
- SUPER_EMAIL (the super console address; name only)
- OWNER_LEDGER_KEY (owner ledger access)
- RAZORPAY_WEBHOOK_SECRET (payment webhook; owner-only, payment OFF until set)
- PAY_WEBHOOK_SECRET (pay-link MAC)
- RESEND_API_KEY (mail; required in production, the app must fail closed without it)
- TURNSTILE_SITE_KEY and TURNSTILE_SECRET (DEC-P06-010; the release keeps the live rule until both are set)
- TARGET (the cron worker's target URL; name only)
No other secret is read by the app unless the 0.3.9 brief lists it.

## 4. Cron worker

- apps/cron/worker.mjs with apps/cron/wrangler.toml. Needs INTERNAL_SECRET and TARGET.
- Deploy after the app is live and the cron tick check in section 7 has a target to hit.

## 5. Gate before any deploy

- CI green on the release head (test.yml), with the new tests for every changed route.
- Two audits PASS on that exact head (A: wording and leaks; B: tests and logic).
- Coordinator diff check.
- Rollback id recorded before the deploy.

## 6. Rollback

- Pages: roll back to the previous production deployment id, recorded before the deploy. For a first deploy there is no previous deployment: remove the custom domain to take the host off.
- Worker and cron: redeploy the previous version id, or remove the route and the cron trigger.
- Database: NO database rollback. Migrations are forward-only. If the data must be reset, the database is dropped and recreated (section 2), which is only allowed on a test deployment. On a live database, there is no rollback; the owner must decide before the first live write.
- DNS: remove the custom domain to take the host off (owner action).

## 7. Live checks after deploy (read-only, saved as evidence)

- GET the app host /version.json: HTTP 200, version 0.3.9.
- GET /api/pay/test-confirm: HTTP 404 (the test payment route is not reachable on the live host).
- GET /api/super/overview: testMode false.
- GET /api/events/<id>/log for any live event: no personal data (no names, no e-mail, no phone) in the output beyond what section 3 of the brief allows.
- A cron tick succeeds (the cron worker's last run recorded; a non-error response).
- A real sign-in code arrives at a real address the owner controls (owner action; not sent to any test address).
- GET a missing path: HTTP 404.
- The 139 mark once per page; no address words (X8); payment shows test mode only where the page says it.

## 8. Owner list (only the owner can do these)

1. Approve the host type and name, and the D1 database name.
2. Create the D1 database and give the id to the deploy session (not in git).
3. Set the secret values in the Cloudflare dashboard (names in section 3).
4. Approve the DNS change for the app host.
5. Approve the gate in section 5 and the live walk policy in section 2.
6. Decide on the payment key rotation (row 47) and the payment switch (rows 48, 35, 94).
7. Confirm the verification wording and the public notice (DEC-P06-018) before the release.
