# DPDP 0.2.7 release gates: findings before deploy (17 Dec 2026, read-only)

Status: NOT READY TO DEPLOY. Stop and decide before any deploy command is run.

## 1. Head to deploy: 0.2.7 is no longer the head of main
- Approved text was "deploy DPDP 0.2.7". The 0.2.7 head is `5fbc0a5` (veridian-dpdp PR #8, merged into `fix/dpdp-mail-findings-2026-12-11`).
- `5fbc0a5` IS an ancestor of `origin/main` (veridian-dpdp), but main is now at `59c3fa9` (PR 51) with **302 commits after 5fbc0a5**, including **Release 0.2.9 (`c4dd3f2`, PR #19)** and privacy and email copy changes (PR #49, #50).
- The live site was reported as 0.2.7 (5fbc0a5) on 12 Dec. The live /version.json could not be parsed here (malformed JSON on the served file), so the live version is UNVERIFIED today.
- Deploying `5fbc0a5` would roll main's later content back. Deploying `59c3fa9` would deploy 0.2.9, which the owner did not approve by name.
- **Owner decision needed:** which commit to deploy (0.2.7 at 5fbc0a5, or current main 59c3fa9 as 0.2.9).

## 2. Two audit PASS on the exact head
- `ops-register/audits.csv` (origin/master) has **no rows for dpdp or p07 at all**, so no PASS is recorded for 5fbc0a5, 59c3fa9 or any head.
- The P07 status file records audits A and B PASS on 5fbc0a5 (12 Dec), but no saved report or audits.csv row is in the registry for them. Under the 17 Dec triage this does not count as recorded.
- Status: **NOT VERIFIED**. Two new read-only audits are needed on the chosen exact head, each with a saved report and an audits.csv row (auditor id, full SHA, verdict).

## 3. Rollback id
- Registry: 1b057898-566b-4154-a052-a9037710f855 = Pages production deploy of 0.2.3 (d6c05ae) per P07 BLOCKERS item 8, verified read-only 12 Dec.
- 8a0f420e is the old 0.2.2 deploy, NOT the rollback.
- Rollback for a deploy of 0.2.9 or 0.2.7 must be the **current live** Pages deployment id, read at the moment of deploy. **Not read in this session** (Cloudflare Pages not reachable from here).

## 4. Deploy route is not ready
- `veridian-dpdp/.github/workflows/dpdp-app-deploy.yml` says: "DISABLED-IN-COPY ... enable only after the owner approves the switch-over". It is workflow_dispatch only, and it is a no-op until these exist in veridian-dpdp: secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, and variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- The old repo `FChecklist/compliance-tracker` still runs this deploy.
- **Owner decision needed:** which repo deploys (veridian-dpdp after switch-over, or compliance-tracker as today), and whether to add the secrets and variables.
- Deploy command (only after the above): `gh workflow run dpdp-app-deploy.yml --repo FChecklist/<repo> --ref <branch-or-main>` — exact repo and ref to be confirmed.

## 5. db/console/0001_console_roles.sql: ALREADY APPLIED (read-only check)
- The file header says it was applied to project `pcrjmlpuqsbocqfwoxod` on 13 Dec 2026 (DEC-P07-011).
- Read-only check on 17 Dec: table `public.dpdp_console_roles` exists, RLS is on, row count 0.
- **No live write is needed.** Re-running the file is idempotent (`create table if not exists`), but there is nothing to do. The export/transaction/SELECT script is therefore not run; the verification query is recorded in section 6.

## 6. Verification query (read-only, already run)
    select (select count(*) from public.dpdp_console_roles) as rows,
           (select relrowsecurity from pg_class where oid = 'public.dpdp_console_roles'::regclass) as rls_on;
Result 17 Dec: rows 0, rls_on true.

## Summary for PM
- Not ready: head choice (0.2.7 vs 0.2.9), audit PASS on exact head not recorded, live rollback id not read, deploy repo and secrets not in place.
- Done: DB step already applied (verified read-only, nothing to run).
- Owner decisions: 1) which commit, 2) which repo deploys / enable switch-over, 3) approve two new audits.
