# Live check and PR state, Priorities 5-7 (10 Dec 2026)
Record: AUD-P567-2026-12-10-LIVE. Read-only. No deploy, no DNS change, no code change, no live write.
Method: `GET https://<host>/version.json` with curl (HTTP code and version field only), plus `gh pr list` (open PRs) on each product repo. RAM was about 0.9 GB free, so no heavy suites were run.

## Live versions (this check)
| Host | HTTP | Live version | Registry (VERSIONS.csv, 7-8 Dec) | Note |
|---|---|---|---|---|
| home.corporatetambola.com | 200 | 2.6.5 | 2.6.5 | match |
| console.corporatetambola.com | 200 | 0.4.16 | 0.4.16 | match |
| housie.corporatetambola.com | 200 | 1.17.11 | 1.17.11 | match; claim-hold fix NOT live |
| bingo.corporatetambola.com | 200 | 1.8.5 | 1.8.5 | match |
| luckydraw.corporatetambola.com | 200 | 1.6.7 | 1.6.7 | match |
| townhall-records.com | 301 | n/a (redirect) | n/a | redirect, no version file at root |
| hoa.townhall-records.com | 200 | 0.8.0 | 0.8.0 | match |
| rwa.townhall-records.com | 200 | 0.8.0 | not recorded | registry gap |
| voter-list.townhall-records.com | **000 (no connection)** | not reachable | 0.27.2 (4 Dec) | **MISMATCH: host did not answer. Investigate DNS / Pages before any other voter-list step** |
| attendance.townhall-records.com | 200 | 0.20.1 | 0.20.1 | match; CL-TOWNHALL-04 still says not deployed (stale) |
| dpdp.veridian-aios.com | 200 | 0.2.3 | 0.2.3 | match |
| console.veridian-aios.com | **000 (no connection)** | not reachable | not recorded | **host did not answer; check DNS** |

## Open PRs awaiting audit (none deployed)
| Repo | PR | Branch | Change | Status |
|---|---|---|---|---|
| FChecklist/corporate-tambola | #62 | fix/claim-hold-keep-all-holds-1-17-12 | Housie 1.17.12, claim hold keeps every hold | open; 2 audits and rollback id still needed |
| FChecklist/townhall-records | #26 | fix/hide-agree-box-townhall-app-2026-12-10 | hide "I agree" tick box (owner decision 2) | open; not deployed |
| FChecklist/veridian-dpdp | #4 | resync/dpdp-app-from-compliance-main-2026-12-10 | resync from compliance-tracker dpdp-app (owner decision 4) | open; not deployed |
| FChecklist/meeting | #1 | feat/m2-meeting-gateway | M2 meetings gateway 0.1.0 (owner decision 3) | open; not deployed |
| FChecklist/compliance-tracker | #2228 | docs/trim-instruction-files-2026-12-10 | docs only (CLAUDE.md, AGENTS.md) | open; not part of P5-P7 |

## What is not done
- No audit of PRs 62, 26, 4, 1 has been completed. Two PASS audits on the exact head are required before any deploy (Rules in OWNER-DECISIONS-2026-12-10.md).
- No rollback ids were recorded for any pending deploy.
- Heavy suites and browser walks were not run (RAM).

## Items for the owner
1. voter-list.townhall-records.com did not answer (HTTP 000) although the registry says 0.27.2 is live. Confirm whether it is down or the registry is wrong.
2. console.veridian-aios.com did not answer (HTTP 000). Confirm whether this host should exist.
3. Housie claim-hold fix (PR 62) is still undeployed after 20 holds on live Housie.
