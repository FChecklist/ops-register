# Independent audit: FChecklist/projexa PR #537 (31 Dec 2026)

Head audited: `3da615cb53c9942c816318407f7c14aef3e8ccdc` (base `c21435e7`). Project PRJX. Change CHG-PRJX-20261231-001.
Auditor did not build the change. No code, database, merge or deploy change was made. Database checks were SELECT only.

## Verdict: PASS, with the release order below

The new code is safe on the current database before migrations 0030-0032 run, and the three migrations fit the real schema.

## Checks

| Check | Result | Evidence |
|---|---|---|
| Code before migrations | Safe | Only new database read is a count on `contact_requests` (`src/lib/services/contact-service.ts:55-61`); `email` and `created_at` exist live. The one new database error code is only mapped (`src/app/api/org-members/[id]/route.ts:76`). |
| 0030 on real schema | Safe | The policy it drops exists under that name. The app inserts through the server connection, not a browser key. No other writer found in this repo. |
| 0031 on real schema | Safe | Both policy names match live. Live `accept_org_invite` matches 0015; signature and grants are kept; the unique key used by `on conflict` exists. No existing data is affected. Minor: the new policies use bare `auth.uid()` where live uses `(select auth.uid())`. |
| 0032 on real schema | Safe | `memberships(organization_id, user_id, role)` exist; no existing trigger clashes; no organisation with members lacks an owner or admin. Covers role updates only, not row deletion. |
| Contact form limits | Acceptable | `src/app/api/contact/route.ts:11-27`. Normal use is well inside the limits. Minor: people on one shared network share the address limit; the hidden field name could be filled by a browser helper, and that message would then be dropped silently; limit messages are English only. |
| Offline % gating | Correct | `src/lib/local-first/local-writes.ts:198`, `src/components/ScheduleTaskObjectClient.tsx:184`. Unknown role sends the whole edit online, where the server checks the role (web route and edge function). |
| 500 to 400 | Incomplete, not breaking | See Major 2. |
| Tests weakened | No | The one changed assertion (no audit row for an unknown link) is the intended behaviour change, with a new test. Other edits pass the new flag and add a refusal test. |
| Secrets | None found | Pattern scan of the diff; Secret Scanning passed. |
| CI | See below | Required checks (Lint, Type Check, Test, Build, Secret Scanning) passed. |

The non-required check "Offline e2e (local-first)" also passed on this head (22m8s).

## Findings

**Major 1 (already on production, not caused by this PR): changing a member's role does not work.** The live `memberships` table has only read and insert rules, no update rule. The role route (`src/app/api/org-members/[id]/route.ts:67-72`) updates with the signed-in person's session, so no row changes and it answers "Member not found". `updateMemberRole` in `src/lib/services/member-role-service.ts` has no caller found. Effects on this PR: the 0032 guard protects server-side writes only for now, and the 0031 message "An administrator can change your role in Settings" is not yet true. Fix in a separate change. Do not fix it by adding a broad update rule; move the write to the server after the existing role checks.

**Major 2: the 400 answer does not reach projexa-ai.com users on two routes.** The browser sends `POST /api/schedule/tasks` and `PATCH /api/schedule/tasks/:id/completion` to the edge function, which still answers 500. The compliance-tracker parity copy equals projexa `main` (3925 cases), so nothing fails today. Copying this PR's contract there will fail three cases until the two route specs in projexa `ai-os/audit37/projexa-api-routes.json` (still body type `json`) are changed, the generated table is rebuilt and the function is redeployed.

**Minor:** after 0031, an admin who tries to revoke an owner invitation gets a 500 with a raw database message (`src/app/api/org/invites/[id]/route.ts:30`). None is pending now.

## Safe release order

1. All CI checks are green on this head; re-check them if the head moves.
2. Owner approves; merge (this deploys production). Send one test contact message and confirm it is stored.
3. Soon after, run 0031, then 0032, then 0030, each as one transaction. Check the policies and trigger with a SELECT.
4. Follow-up PRs: the role-change fix (Major 1); the edge route specs and compliance-tracker copy (Major 2).
5. Set `SUPABASE_DB_CA_CERT` only after trying it on a non-production run; a wrong value stops all server database calls.

PRs #502 and #506 touch the same email route and CHANGELOG; whichever merges second needs a small conflict fix.

## Not verified

- No test, build or browser run of my own; CI results relied on.
- Migrations not executed on the real database or a copy.
- Which database user production connects as (the environment value was not read).
- The server-side % rule in compliance-tracker's function handlers, and any local AI path that queues a task edit.
- Behaviour of the certificate check with the real Supabase certificate.
