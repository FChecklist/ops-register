1. Owner: redeploy the edge function (v24 to the current version) when ready; record the deploy id.
2. Owner: confirm the role mapping (manager and above) or pick another rank.
3. Owner: confirm the PAUSED status.
4. Owner: confirm `platform.sumeet_requirements` is the scope source (BLOCKERS 8).
5. Builder: run the six cited tests for R-48, R-62, R-63, R-A4, R-A6, R-C03 on a GRANTed machine and record the real results in CURRENT_STATUS.md and tests.csv.
6. Builder: work the Partial rows (R-40, R-50, R-93..R-100, R-B2, R-C16) one at a time, each on its own branch with tests and two audits before any release.
7. Builder: fix PR 509 CI on a branch; never merge to main without owner yes.
