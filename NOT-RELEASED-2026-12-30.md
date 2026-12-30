# Work of 30 December 2026 that is NOT released

Snapshot read from the open pull requests on 30 December 2026. Everything in the table is **not merged, not deployed**.
The only live releases of the day are the five logo releases, recorded in VERSIONS.csv, version-history.csv and releases.csv.

"Audit" is the latest verdict in ops-register PR 601 and applies only to the head it names. "Checks" are GitHub checks on the current head.

| Pull request | What it does | Head | Checks and audit | State |
|---|---|---|---|---|
| veridian-dpdp 117 | Urgent DPDP fixes DP-01 to 05 and 33; invitation e-mail built but off | c703756 | checks pass; audit PASS with the e-mail left off | not merged, not deployed |
| veridian-dpdp 118 | Next DPDP fixes DP-06 to 18 and 35, 36, 37, 39 | 2496d8f | checks pass; audit FAIL: a colleague can be silently not added (DP-39) | not merged, not deployed |
| veridian-dpdp 119 | Fixes two invitation e-mail audit findings; sending stays off | bd6ee44 | checks pass; audit PASS was on 426b2a3, so this newer head is not audited | not merged, not deployed |
| voter-list 52 | Urgent Voter List and meeting usability fixes | 3680acf | check passes; audit PASS on code, two owner decisions | not merged, not deployed |
| voter-list 53 | Next Voter List usability fixes | ba2b8ba | check passes; audit PASS | not merged, not deployed |
| townhall-records 69 | Two fixes in the meeting set-up | 1259783 | checks pass; audit PASS | not merged, not deployed |
| rajatsir-site 58 | Booking and college usability (1.7.12) | ef219c5 | check passes (2 skipped); audit PASS | not merged, not deployed |
| corporate-tambola 123 | A reopened Housie draft keeps its answers | 5c171a4 | checks pass; audit PASS | not merged, not deployed |
| corporate-tambola 124 | Deletion certificate HR can download | d63cee4 | checks pass; audit PASS | not merged, not deployed |
| corporate-tambola 125 | Fixes live-test failures (visitor id before consent, bot-check script) | 77c96bb | checks pass; audit PASS | not merged, not deployed |
| corporate-bingo 79 | Deletion certificate HR can download | f6fdd4a | checks pass; audit PASS | not merged, not deployed |
| corporate-bingo 80 | Fixes live-test failures (dark price cards, visitor id before consent) | 75c2038 | checks pass; audit PASS | not merged, not deployed |
| corporate-bingo 81 | Bingo wording: enter an ID, not a name; no country named | f15c2cd | checks pass; audit PASS | not merged, not deployed |
| corporate-luckydraw 61 | Deletion certificate HR can download | abb452e | checks pass; audit PASS | not merged, not deployed |
| corporate-luckydraw 63 | Fixes live-test failures (dark price cards, visitor id before consent) | 1974d8b | checks pass; audit PASS | not merged, not deployed |
| corporate-home 63 | Stops the page policy blocking the bot-check script | 2132193 | 10 checks pass, 1 fails; audit PASS | not merged, not deployed |
| corporate-console 81 | Same bot-check fix for the console | 42c52fe | 2 checks fail; audit FAIL: required checks red, claimed dark-mode fix missing | not merged, not deployed |
| scheduler 3 | Runs the payments ledger check from a Cloudflare timer | 7d5c577 | no GitHub check ran; audit PASS (tests run locally) | not merged, not deployed |
| vastu-draw 82 | Records the 1.5.1 deploy in the repo (documents only) | bed6d9c | 3 checks pass, 1 fails; not audited | not merged, not deployed |
| ops-register 598 | New-work step-wise plan and Gantt chart | 7967cc4 | no checks; not audited | not merged, not deployed |
| ops-register 599 | Phase 1 read-only evidence: 16 open rows checked, 3 proven | eb6238c | no checks; not audited | not merged, not deployed |
| ops-register 600 | Phase 1 live page and phone checks: 0 proven, 6 failed; no second audit | ac4e83c | no checks; not audited | not merged, not deployed |
| ops-register 601 | Independent audit report of the P0/P1 pull requests | a3ef4ec | no checks; it is the audit itself | not merged, not deployed |

**Update, 31 Dec:** veridian-dpdp 117 has since been released as DPDP 0.6.3; its row above is the earlier snapshot.

## Owner decisions of 30 December 2026

As reported by the owner's session; not checked against another source.

- TownHall registration number is optional.
- The faint mark in dark mode stays as it is.
- Consent, payment, delete, send and confirm choices start unticked.
- Mobile number is to be a country-code list plus the number, in all products.
- The Rs 1 and US$1 live payment tests passed, and the test was switched off.

## Not done today

The product repositories' VERSION and CHANGELOG files and the database app_versions rows were NOT updated in this record.
