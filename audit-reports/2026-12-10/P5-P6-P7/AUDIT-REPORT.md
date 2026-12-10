# Priority 5, 6, 7 audit: done, in progress, pending (10 Dec 2026)

Record id: AUD-P567-2026-12-10-001. Scope: P5 Games (corporatetambola.com, group CORP_TAMBOLA), P6 Townhall (townhall-records.com, group TOWNHALL), P7 DPDP (dpdp.veridian-aios.com, group VERIDIAN). Status: CORP_TAMBOLA, TOWNHALL and VERIDIAN are all `needs_confirmation` in PROJECTS.json; the owner assigned these priorities, so the codes are used as the working codes.

Method: read-only. Sources: VERSIONS.csv, version-history.csv, releases.csv, checklists CL-HOUSIE/CL-BINGO/CL-LUCKYDRAW/CL-CONSOLE/CL-HOME (P5), CL-TOWNHALL (P6), CL-DPDP (P7); GitHub default branch, last commits and open PR counts for each repo (gh API, 10 Dec). No code was changed and nothing was deployed. Live /version.json was NOT re-fetched in this pass (RAM low); live values below are from the registry and must be re-read in step 6 of each plan.

## Evidence limits (read this first)
- The checklist CSVs are STALE. They still show old live versions: CL-HOUSIE-01 says 1.16.1 (registry: 1.17.11); CL-CONSOLE-01 says 0.4.5 (registry: 0.4.16); CL-HOME-01 says 2.6.1 (registry: 2.6.5); CL-TOWNHALL-03 says voter-list hyphen host NOT LIVE while VERSIONS.csv shows voter-list.townhall-records.com 0.27.2 live on 4 Dec. Each conflict must be settled by a live GET before any status is trusted.
- Two DPDP sources conflict: VERSIONS and CL-DPDP-11 say the live app is built from compliance-tracker `dpdp-app/`; the repo FChecklist/veridian-dpdp (public) is a copy whose last commit is 21 Nov 2026. This is a duplicate; see P7 gap D1.

## P5 Games (corporatetambola.com)
| Part | Registry live version (date) | Repo default branch | Open PRs | Status |
|---|---|---|---|---|
| Home | 2.6.5 (6 Dec) | home-bar-qa | 4 | Live. 2.6.5 code is NOT on the default branch (PR 19 not merged) |
| Console | 0.4.16 (8 Dec, deploy a67c248, rollback f3bf93c3) | claude/master-console-complete-882589 | 7 | Live. Not proven (no signed-in walk) |
| Housie | 1.17.11 (7 Dec) | master | 27 | Live. Claim-hold fix after 20 holds: found 8 Dec, NOT confirmed deployed |
| Bingo | 1.8.5 (7 Dec) | master | 11 | Live. Claim pause: first audit FAILED, re-audit pending, not deployed |
| Lucky Draw | 1.6.7 (8 Dec, deploy c94357ba, rollback 5200e4d7) | feat/luckydraw-on-engine-2026-10-31 (feature branch) | 4 | Live per agent report; default branch is not a release branch |

Done (evidence in registry): 139 mark on every game page; "Free up to 10 people" wording; three-cup prices on home; payment routed through console (PAY_VIA_CONSOLE 0, payment OFF on Housie/Bingo/Lucky Draw); console public key per game; Housie 3-ticket cap (ruling 1 Dec); Lucky Draw brochure 1.6.7.

Pending (owner or fix needed):
- Housie claim-pause fix (URGENT, live risk after 20 holds). Not confirmed deployed.
- Housie D3: 3-ticket wording on public pages to be HIDDEN (owner ruling 8 Dec). Not confirmed deployed.
- Bingo claim pause: PR not deployed; re-audit needed.
- Repo CI: Housie CL-HOUSIE-08 (CI not green at last record; PR 61 "fix/stale-ci-tests" merged 8 Dec, result not re-read); Bingo has no CI (CL-BINGO-08).
- One-game keys (CL-LUCKYDRAW-04) open.
- gamesbar.js without version query (CL-HOUSIE-10): 4-hour cache risk.
- Console 139 mark in e-mails (CL-CONSOLE-08) and console payment screen (CL-CONSOLE-09) blocked by owner.
- Proof walks never done: CL-HOUSIE-11, CL-BINGO-12, CL-LUCKYDRAW-08, CL-CONSOLE-06, CL-HOME-12 (owner needed on a real game).
- Housie 27 open PRs and Bingo 11: triage needed (CL-HOUSIE-12, CL-BINGO-13).
- Home 2.6.5 default-branch merge missing (see table).

## P6 Townhall (townhall-records.com)
| Part | Registry live version (date) | Status |
|---|---|---|
| voter-list | 0.27.2 (4 Dec, deploy bf7270de) on voterlist. and voter-list. hosts | Live per registry; CL-TOWNHALL-03 says hyphen host NOT LIVE (2 Dec). Conflict |
| attendance | 0.20.1 (4 Dec) | Live per registry; CL-TOWNHALL-04 said "not deployed" (2 Dec) |
| hoa site | 0.8.0 (3 Dec) townhall-site | Live |
| rwa | 0.8.0 includes rwa.townhall-records.com | Live per registry |
| meetings | NOT LIVE, no DNS. repo FChecklist/meeting has 1 commit "Initial commit" | Empty. Pending |
| elections | NOT LIVE, no DNS. repo FChecklist/election has 1 commit "Initial commit" | Empty. Pending |
| Townhall app | 0.3.2 merged, not deployed | Pending a Cloudflare project |

Pending: CL-TOWNHALL-02 (voter-list journey proof), 05/06 (meetings/elections build, empty repos), 08 (app deploy), 09 ("I agree" checkbox in app: conflicts with owner rule "no agree boxes", 23 Nov), 10 (payment key_hash present in a PUBLIC repo; rotate; payment OFF), 11 (139 mark on app and attendance), 12 (CHANGELOG says "not deployed" for live versions). Townhall default branch is townhall-items-2026-11-02, not main.

## P7 DPDP (dpdp.veridian-aios.com)
| Part | Registry live version (date) | Status |
|---|---|---|
| dpdp site | 0.2.3 (4 Dec) | Live per registry; CL-DPDP-01 still says 0.2.2 |
| Source | compliance-tracker dpdp-app/ (merge to main DEPLOYS AUTOMATICALLY) | Live code lives in compliance-tracker |
| Copy repo | FChecklist/veridian-dpdp, PUBLIC, last commit 21 Nov | Stale duplicate. Gap D1 |

Done: firm-first home, no consent tick boxes, legal pages India-only, 139 mark (CL-DPDP-08 Live), health route 200 (CL-DPDP-06 partly).
Pending: CL-DPDP-07 (Rs and "Erase" wording in e-mails and signed-in screens, grep was not re-run), CL-DPDP-09 (Moneypenny chat not mounted; payment via own Razorpay path must be confirmed OFF), CL-DPDP-10 (firm journey proof), CL-DPDP-11 (rollback id must be written before any dpdp-app merge), CL-DPDP-12 (PR 2219 and apex wording), CL-DPDP-13 (22-fix list, 24 YES / 38 NO), CL-DPDP-14 (repo visibility and KNOWLEDGE.md).

## Gap register (from this pass; code-level gaps are for the plans)
- D1 Duplicate DPDP repo, public, stale (veridian-dpdp vs compliance-tracker dpdp-app). Risk: wrong source edited; public code.
- G1 Stale checklist rows for P5 and P6 (live version values wrong). Risk: decisions taken on old data.
- G2 Housie claim-pause after 20 holds: live risk, fix not confirmed deployed. HIGHEST.
- G3 Public repos hold a payment key_hash (Townhall). Secret-exposure risk; rotation not recorded.
- G4 "I agree" checkbox in Townhall app vs owner no-agree rule.
- G5 Home 2.6.5 not on default branch; Lucky Draw default branch is a feature branch; Console default is not master. Risk: a fresh clone gets old code.
- G6 27 + 11 + 7 + 4 + 2 open PRs across P5/P6 repos; no triage.
- G7 Meetings and elections: no code, DNS not set, but listed as product hosts in PROJECTS.json.
- G8 voter-list hyphen host conflict (live vs NOT LIVE).
- G9 Moneypenny chat not mounted on DPDP (P12 dependency).

## Handout
Plans: PLAN-P5-100-STEPS.md, PLAN-P6-100-STEPS.md, PLAN-P7-100-STEPS.md (same folder). Each plan = 100 numbered steps in 4 phases: (A) reconcile records, (B) code audit end to end (rules, logic, input, output), (C) fixes via branch + PR + 2 audits, (D) verification and closure. Code-level audit (plan phase B) has NOT been run yet; this report is records-level only.
