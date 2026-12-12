# P08 release notes

Source: the `projexa` repo CHANGELOG.md and [releases.csv](../../releases.csv). Release 0.3.0 notes state the open gaps: edge function v24 (no PM gate on percentage until redeploy), the outbox path, the v1 schedule route, and the role mapping. Those gaps are listed in BLOCKERS.md.

## Rollback procedure (flowchart R17, written 12 Dec 2026)

1. Before any deploy, record the rollback deployment id in CURRENT_STATUS.md and in the registry release row. For 0.3.0 that id is `dpl_H6dUxNyY21QMiBXiHiQALDASLAR8`.
2. To roll back, promote the recorded deployment id back to production in the Vercel project `projexa` (Vercel dashboard: Deployments, open the recorded deployment, Promote to Production). The owner does this, or the owner gives the session access.
3. Check after rollback: `https://projects.projexa-ai.com/version.json` shows the previous version and commit.
4. The exact CLI command is `unverified`. Run the dashboard step once in a test window to confirm it before relying on it.
