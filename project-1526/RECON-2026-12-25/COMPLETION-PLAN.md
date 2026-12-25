# Phase 1 completion plan, 25 Dec 2026 (summary)

Basis: read-only static check of the 646 open points and the 100 DPDP steps, with a second auditor's sample. No tests were run. A point moves only through its own `done_when`. No finish date is given.

## The 646 open points

| Code check | Points |
|---|---|
| Built | 113 |
| Partly built | 196 |
| Not built | 121 |
| Cannot be judged from code | 216 |

| Next action | Points |
|---|---|
| Code to write | 148 |
| Owner input | 211 |
| Live or device test | 153 |
| Independent audit | 62 |
| Close with evidence or re-check | 72 |

## High-level order of work

1. Priority fixes and checks.
2. Close built points with audit evidence; re-check the rest.
3. Write the remaining code, each merge after an independent audit PASS.
4. Deploy merged work and record deploy and rollback ids.
5. Run live and device tests and record evidence.
6. Ask owner questions in grouped batches, in parallel with the steps above.

Project percentages are in P-projects.md.
