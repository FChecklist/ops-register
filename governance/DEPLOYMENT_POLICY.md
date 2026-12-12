# Deployment policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

## 1. Who deploys
- Builders and sessions do not deploy. A deploy is run by the owner or by the deploy role named in the release request.
- Vercel deploys, Vercel setting changes and Cloudflare dashboard setting changes are owner-only (rule from [../GATES.md](../GATES.md), FORBIDDEN list).
- Merges to `master` or `main` are owner or coordinator actions.

## 2. Steps for every release (in order)
1. Tests green on the exact commit. Row in `tests.csv`.
2. Two independent audits: `AUDIT: PASS` on the exact SHA, from two sessions different from the builder. Rows in `audits.csv`.
3. Money switches checked and unchanged (no test switch on, no demo flag on, unless approved).
4. Owner yes in chat for anything on the approval list (see [MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md), section 5).
5. **Rollback id read and written down before the deploy.** If it cannot be read, stop.
6. Deploy.
7. Live check: the version file shows the new version, the GET checks pass, and the changed page shows the expected content.
8. Registry rows and product records written (triple sync: [VERSIONING_POLICY.md](VERSIONING_POLICY.md), section 4).
9. Pushed, and `origin/master` (or `main`) equals the local HEAD of the registry.

If step 7 fails: roll back to the recorded id, then report the fault and the rollback id.

## 3. Database steps
- Confirm which database you are connected to (the locked project code).
- Inspect the schema first.
- Back up or export affected rows before any `UPDATE`, `DELETE` or migration.
- Wrap multi-step writes in a transaction.
- Run a `SELECT` after the write to verify it.
- Destructive migrations (DROP, TRUNCATE, mass DELETE) are on the approval list.
- Live database writes are owner-only in the current coordinator brief.

## 4. Cloudflare and other hosts
- Record the deployment id and the rollback id for each Pages project and Worker.
- Changing a domain, DNS record, custom domain or route is a high-risk change: owner yes first.

## 5. Known release states to check (not a list of approvals)
Each product page lists its open deploy blockers. Examples at the time of writing (12 Dec 2026):
- Projexa: edge function still at v24; owner must redeploy the edge function ([../projects/P08/BLOCKERS.md](../projects/P08/BLOCKERS.md)).
- RajatSir: deploy waits for the public Turnstile site key ([../projects/P09/BLOCKERS.md](../projects/P09/BLOCKERS.md)).
- Games: console test choice is an owner pick ([../projects/P05/BLOCKERS.md](../projects/P05/BLOCKERS.md)).

## 6. Rollback
- A rollback uses the id recorded in step 5. It is written in `releases.csv` as `rollback_id`.
- After a rollback, run the live check again and record the result.
