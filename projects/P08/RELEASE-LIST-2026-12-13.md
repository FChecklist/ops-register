# P08 PROJEXA release list (13 Dec 2026)

Scope: Sumeet's 111 requirements only. Projexa main head at check time: **d07a3956** (PR 520 merged). Live: 0.3.0 (f6a35976). No deploy or migration run by this session.

## 1. Open projexa PRs (state read from GitHub, 13 Dec 2026)

| PR | Head | CI | Changes | Audited | Migration / edge redeploy | Sumeet rows closed |
|---|---|---|---|---|---|---|
| 469 | 582c1876 | FAIL: Offline e2e (local-first) | Offline log noise, BOQ Approve role, one-shot rejection card (13 files) | No record | None found by file scan | None found |
| 492 | 99f134ba | PASS (9) | Guided errors live rerun, spec fixes (24 files) | No record | None found | None (generic) |
| 500 | 7c8afa28 | PASS (9) | Unit tests for R-24/R-21 compare flags and R-50 cost-hidden (4 files). Labelled DO NOT MERGE | No record | None | Evidence only for R-21, R-24, R-50 (tests) |
| 502 | 32867bba | PASS (9) | Mark 139 at top centre of every page (13 files) | No record | None | None (generic) |
| 506 | 0beb065e | FAIL: Offline e2e, Test | PROJEXA 0.2.3 token routes noindex, wording, mark 139 (34 files). Body says owner deploys | Body says 2 audits on partner laptop, not linked | None found | None (generic) |
| 519 | 8825e556 | PASS | USB registers (docs only) | n/a | None | n/a. Already MERGED |

## 2. Release order (recommended)
1. **No Sumeet release is ready.** Of the open PRs, only tests (500) touch the 111 rows, and it is marked DO NOT MERGE.
2. Generic items (492, 502, 506, 469) are outside the 111 by the owner's scope rule. They ship only if the owner wants them in this release.
3. Blockers before any of them ships: 469 and 506 fail CI. 500 is not for merge. None has an audit record here.

## 3. Migration and edge function (not run)
- No migration file found in the open PRs.
- `app_versions` table: missing in the Projexa database (registry BLOCKERS 3). Needs owner approval.
- `projexa-api` edge function: still v24. Redeploy needs owner approval.
- Runbook for both: `projects/P08/RUNBOOK-EDGE-AND-APP-VERSIONS-2026-12-13.md`.

## 4. Owner-only rows still open
R-40 (legacy anon JWT decision), R-A1, R-A2, R-A3, R-A5, R-A7, and role mapping (manager rank 3).
