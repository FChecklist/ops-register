# P07 console sign-in: deploy plan (owner-gated; NOT executed)

Status on 13 Dec 2026: code is merged and OFF. Flag `CONSOLE_SIGNIN_ROUTE_ENABLED` = false in veridian-dpdp (dpdp-app/src/lib/console-signin-route.ts). Routes `/api/console/signin/request` and `/use` answer 404. Nothing is live. This plan lists what turns sign-in on, and who does each step. No step here has been run.

## 0. Prerequisites that are not built yet (builder work, before any owner step)
1. Live wiring PR (builder): implement `liveDeps` in dpdp-app/functions/api/console/_signin-wiring.ts (today it returns null, so an enabled flag fails closed with 503). It needs:
   - a SQL client over the Postgres connection (transaction-mode pooler is fine; autocommit is NOT, see console-signin-store.ts header);
   - a mail sender for the sign-in link (same sender family as the existing magic-link mail, to be confirmed by the owner);
   - the registered-recipients list (the owner decides where it comes from; today it is a Set in tests).
   Tests in CI with fakes. No secret values in the repo.
2. Migration review (builder): db/console/0001_console_roles.sql and db/console/0002_console_signin_tables.sql are reviewed against the store's SQL. Row level security and the role the store connects as must match (KNOWN_ISSUES item 4).
3. Audits on the exact wiring head (two independent, read-only), CI green, rollback id recorded.

## 1. Owner steps (live database and secrets: owner only)
| # | Step | Who | Notes |
|---|---|---|---|
| O1 | Take a backup of the live DPDP database (or confirm the platform snapshot exists and is recent). | Owner | Record the backup id in ROLLBACK.md before any DDL. |
| O2 | Apply db/console/0001_console_roles.sql, then 0002_console_signin_tables.sql, in the order their headers say. | Owner | Recommended: first apply both in a Supabase branch (a copy of the project), run the store's tests against it, then apply to live. Coordinator decides whether the branch step is done. |
| O3 | Confirm with a SELECT that the tables exist and that the store's role can read and write them (not zero rows). | Owner, with the builder's query | Post-write verification; record the result in tests.csv. |
| O4 | Set the wiring secrets in the Cloudflare Pages project settings (names only are recorded here; values stay in the dashboard): `DPDP_SIGNIN_DB_URL` (database connection string, secret), `DPDP_SIGNIN_MAIL_KEY` (mail API key, secret), `DPDP_SIGNIN_MAIL_FROM` (sender address, plain). Names are proposed; the wiring PR fixes the final names. | Owner | Never paste values in chat or in the repo. Rotate if exposed. |
| O5 | Load the registered-recipients list source (the owner names where it lives). | Owner | Decision D3 below. |
| O6 | Approve the release PR that flips the flag (step 3). Approve the deploy in chat. | Owner | Deploy only by the deploy workflow dispatch, as today. |
| O7 | Do the walk: request a link on a phone and on a laptop, use it once, see that a second use fails, let one expire, sign out. | Owner | This is steps 1–11 evidence. Record the walk in the step CSV with the date and the build. |

## 2. Release steps (builder prepares, coordinator gates, owner approves)
1. Builder: release PR with the wiring and the flag still false. Tests green. Two audits PASS on the exact head.
2. Coordinator: diff check (flag, routes, no new secrets, no migration applied by code).
3. Builder: release PR 2 that sets `CONSOLE_SIGNIN_ROUTE_ENABLED = true`. Same gates. Its head is the one that deploys.
4. Owner: O1–O5 done first. Then approve the deploy (O6).
5. Coordinator: dispatch the deploy workflow for that head. Record the rollback id first (the current live Pages deployment id).
6. Post-deploy checks: GET /version.json shows the release version; POST /api/console/signin/request with a non-registered address returns the same neutral 200 body as a registered one (no oracle); a malformed body returns 400; the audit table gets a line per request (kind and hashed actor only).
7. Owner: walk O7.

## 3. Rollback
- Fastest, no data change: a release PR that sets the flag back to false, deployed by dispatch. Routes return 404 again. Stored sign-in rows are harmless and stay.
- Pages rollback: redeploy the recorded previous deployment id (the rollback id). Owner or coordinator runs it.
- Database: do NOT drop tables in a rollback. If the migration itself must be undone, the owner decides in writing; the reverse SQL is a separate reviewed file.
- Recorded before deploy: rollback id in ROLLBACK.md and releases.csv `rollback_id`.

## 4. Who does what (summary)
- Builder (Haiku sessions): wiring PR, release PRs, tests, audit requests, registry rows.
- Auditors (two, independent, read-only): PASS on the exact head before any deploy.
- Coordinator: diff check, gate, deploy dispatch, merge of registry PRs after secret scan.
- Owner: backup, migrations, secret values, recipients list, deploy approval, phone walk, legal text (never builder).

## 5. Owner decisions (with recommendation)
| ID | Decision | Recommendation |
|---|---|---|
| D1 | Apply the migrations in a Supabase branch first? | Yes. Branch, run the store tests against it, then live. Cost is small; it catches role and RLS mistakes before live. |
| D2 | Mail sender for sign-in links: which service and which sender address? | Reuse the sender the existing magic-link mail uses, after the owner confirms its domain is correct (DEC-P07-003). |
| D3 | Where the registered-recipients list comes from. | A table of registered subscribers that already exists, read-only, behind the store's role. Do not build a new list in code. |
| D4 | Is the flag flip (step 2.3) approved as a separate release? | Yes. Keep it a separate PR so the wiring can be audited with the flag still off. |
| D5 | Who is the named watcher for errors after the flip (step 94)? | Owner names one person before the flip. |
| D6 | Keep the sign-in route at the current paths /api/console/signin/request and /use? | Yes. No change needed; paths are already in the repo. |

## 6. Known open items that affect this plan
- KNOWN_ISSUES item 3: failure history is never pruned (owner decides how).
- KNOWN_ISSUES items 6–8: minor (lock key collision, two-step lock, wiring not configured).
- The 0002 migration header says it is a draft until owner review.
