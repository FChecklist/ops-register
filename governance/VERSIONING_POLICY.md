# Versioning policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

## 1. Semantic version (release version)
Every product uses `MAJOR.MINOR.PATCH`:
- **PATCH** (x.y.Z+1): bug fix, copy change, small tweak.
- **MINOR** (x.Y+1.0): new feature, new page, new campaign.
- **MAJOR** (X+1.0.0): breaking or architectural change.

The session states the bump and the reason in one sentence before work starts (rule from the global protocol, section 2).

## 2. Four separate records for every release
A release is not described by one number. Record these four facts separately:

| # | Record | Example shape | Where it is written |
|---|---|---|---|
| 1 | Release version | `1.8.8` | product `VERSION` / `version.json` / `CHANGELOG.md`; registry `VERSIONS.csv` |
| 2 | Git SHA | full commit SHA of the deployed commit | `version-history.csv` and `releases.csv` (`where` column) |
| 3 | Migration version | the migration file or id applied, or `none` | product `CHANGELOG.md`; database version table (see section 5) |
| 4 | Deployment id | Cloudflare Pages / Worker deployment id, or Vercel deployment id | `releases.csv` `deploy_id`; `rollback_id` for the id to return to |

If a record is not known, write `unverified` (or `UNKNOWN`). Never copy a value from a guess.

## 3. Rollback id first
Before a deploy, read the id of the live deployment and write it as `rollback_id`. A release without a recorded rollback id is not released.

## 4. Triple sync
After a release, the same facts (version, release date, what changed, change ID, test reference, file paths) are written in three places:
1. Registry: `VERSIONS.csv` (live version), `version-history.csv` (every version), `releases.csv` (the change).
2. Product repo: `VERSION` and `CHANGELOG.md` (and `version.json` where the product has one).
3. Product database: the `app_versions` table (where the product has a database). The table has these columns: `id, project_code, product_name, version_number, release_date, change_id, test_id, checklist_id, version_notes, change_summary, file_paths, created_at`. If the table is missing, that is a gap to report, not a silent skip. See [../projects/P08/BLOCKERS.md](../projects/P08/BLOCKERS.md) (Projexa: table missing).

## 5. Change IDs
Use `CHG-<PROJ>-YYYYMMDD-NNN` or the PR number. Use one form per product and say which in the PR.

## 6. Live check
After a deploy, read the live version file and write the result with the date. A version that does not match the registry is a mismatch. Flag it and reconcile before the next change.

## 7. Known gaps (examples from the registry)
- Games: several live versions were reconciled on 6-7 Dec 2026 with correction rows. Use the latest CORRECTION or RECONCILE row. See [../version-history.csv](../version-history.csv).
- Projexa: the VERSIONS.csv row for 0.3.0 exists, but the Projexa registry rows were still waiting for the owner (plan section 38), and the edge function stays at v24 (owner step). See [../projects/P08/CURRENT_STATUS.md](../projects/P08/CURRENT_STATUS.md).
