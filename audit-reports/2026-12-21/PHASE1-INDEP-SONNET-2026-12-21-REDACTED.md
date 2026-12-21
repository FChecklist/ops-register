# PHASE 1 INDEPENDENT AUDIT, PUBLIC REDACTED COPY (auditor SONNET, first pass, 21 Dec 2026)

Read-only audit of public repositories only. The full report is held by the owner. Security, payment-path and personal-data findings are withheld in full here: they are counted only, and the detail is kept private until it is fixed. No key value, secret, e-mail address, phone number, payment identifier or personal name is written in this file.

Second pass: running at the time of publishing. A combined redacted report will follow.

## 0. Summary

| Area | Verdict | Critical | Major | Withheld detail |
|---|---|---|---|---|
| P05 Games (console, Housie, Bingo, Lucky Draw, Home, game core) | FAIL | 1 | 36 | yes |
| P06 Townhall (townhall-records, voter-list) | FAIL | 0 | 14 | yes |
| P07 DPDP (veridian-dpdp) | FAIL | 0 | 6 | yes |
| P08 PROJEXA (projexa, compliance-tracker) | FAIL | 0 | 6 | yes |
| P09 Rajat Sir (rajatsir-site, startup-coach-site) | FAIL | 0 | 11 | yes |
| P10 Vastu Draw (vastu-draw) | FAIL | 0 | 1 | no |
| P13 Sumeet Vastu (sumeet-vastu) | FAIL | 0 | 1 | no |
| Payment chain (console, MoneyPenny, IT Services) | FAIL | 1 | 16 | yes |
| Cross-cutting (registry, owner data) | FAIL | 0 | 2 | yes |

Totals: Critical 1, Major 84, Minor 139, Info 74 (298 findings). Classification of the Critical and Major findings: builder-fixable 70 (7 of them also need an owner step), audit-process 6, owner-only 9.

No head has two saved PASS audits. Every area is FAIL.

## A. Phase 1 exit items per product

Exit items: E1 built; E2 CI green on the exact head; E3 no open Major or Critical; E4 two independent PASS saved on the exact head; E5 live equals the audited head; E6 privacy, terms and grievance text present and consistent; E7 owner-only decisions closed; E8 proven on live. Y = yes, P = partly, N = no, NC = not checked.

| Exit item | P05 | P06 | P07 | P08 | P09 | P10 | P13 | Payment chain |
|---|---|---|---|---|---|---|---|---|
| E1 Built | P | P | P | P | P | P | P | P |
| E2 CI green on head | P | P | P | N | P | Y | Y | P |
| E3 No open Major or Critical | N | N | N | N | N | N | N | N |
| E4 Two PASS saved | N | N | N | N | N | NC | NC | N |
| E5 Live equals head | P | N | P | N | N | P | N | N |
| E6 Legal text consistent | P | N | P | N | N | Y | N | P |
| E7 Owner decisions closed | N | N | N | N | N | P | P | N |
| E8 Proven | N | N | N | N | N | N | N | N |

## B. Percent complete (auditor estimate and project manager figure)

| Product | Auditor % | PM % (21 Dec) | Owner % (17 Dec) |
|---|---|---|---|
| P05 Games | 34 | 60 | 85 |
| P06 Townhall | 18 | about 25 | 60 |
| P07 DPDP | 41 | 35 | 55 |
| P08 PROJEXA | 20 | about 30 | 55 |
| P09 Rajat Sir | 31 | 72 | 90 |
| P10 Vastu Draw | 65 | about 55 | 85 |
| P13 Sumeet Vastu | 46 | about 45 | 85 |
| Payment chain | 31 | about 55 | not given |
| Average, P05 to P13 | 36 | about 50 | 74 |

The auditor's rubric weights are stated in the full report so the owner can change them. These are estimates, not proof.

## C. Open findings published in this copy

Findings are listed only where the defect is in CI, process, versions or documentation. Money, payment-path, security, personal-data and legal-text findings are counted in section 0 and withheld.

**CI and tests**
- ITS-01 (Major): IT Services has a test suite but no CI workflow on the head.
- HSE-04 (Major): Housie PR 78 has no CI run on its head.
- BNG-06 (Major): Bingo has no CI run on its head, and pushes to the default branch do not trigger CI.
- HOM-02 (Major): Home CI is not green on the default head or on the live commit.
- GCR-04 (Major): game core has no CI workflow and nothing tests the Lucky Draw package.
- RJS-07 (Major): rajatsir-site PR 26 has no CI run on its head.
- PRJ-01 (Major): PROJEXA CI is red on the head.
- CTK-01 (Major): compliance-tracker CI is red on the head, and several scheduled health workflows fail.
- TWN-22 (Major): Townhall PR 29 CI is red on the head.
- MNP-03 (Major): the MoneyPenny CHANGELOG test count does not match CI on the same head.

**Release and deploy process**
- TWN-07 (Major): Townhall deploys are manual; the live site cannot be rebuilt from the default branch.
- HOM-01 (Major): live Home versions sit on side branches; the default branch is behind live.
- ITS-18 (Major): a release note states the deploy order of the IT Services change incorrectly.
- DPD-04 (Major): two pending DPDP pull requests conflict on migration numbering and version headings.
- REG-01 (Major): the registry's "live today" list and some pull-request heads are out of date.

**Documentation and version statements**
- BNG-01, BNG-04: Bingo documentation states versions and claim floors that do not match the head.
- HOM-03: Home version statements disagree with live.
- LKD-08: Lucky Draw status sentences are untrue at head.
- GCR-01, GCR-03: game core version and README statements do not match the code.
- PRJ-02: PROJEXA version statement does not match package.json.
- RJS-05, RJS-06: rajatsir-site README and a setting description are untrue at head.
- DPD-06: DPDP migration documentation is wrong in two places.
- MNP-04: MoneyPenny runbook contains statements that are untrue at head.
- CON-09: console CHANGELOG release statuses are untrue.

## D. Payment chain

Status: FAIL. The payment chain has 1 Critical and 16 Majors. Every head is FAIL. Live versions are older than every audited head. Details are held privately until the defects are fixed.

## E. Could not open or not checked

- GitHub GraphQL timed out repeatedly; the REST API was used. One Bingo job log and one Home job log could not be read.
- Platform dashboards (hosting, edge workers, database) were not readable under the audit rules. Live settings, live secrets, deploy and rollback records, and the live database were not read.
- One owner-parked item was not read in history. It is held privately.
- No test was run by the auditor. Results are CI results only.
- Real-money, signed-in and device behaviour were not exercised.

## F. Shortest path to Phase 1 done (public summary)

Freeze now: no new features or new products; defer new feature work until the Major findings above are closed.

Order of work (risk first): money, then personal data, then legal text, then prose. Every head that will ship needs a CI run on its exact commit and two independent saved audit reports. Deploy only from the default branch from a clean checkout, and record the deploy id.

Exit criteria, in general terms:
- Each product: zero Major findings in two audits on the same head; a CI run on that head; the live version equal to the audited head.
- Payment chain: each payment and credit path tested once per payment identifier, with the payer message as the owner has ruled.
- Personal-data products: consent, erasure and notice text reviewed and approved by the owner.
- Legal text: owner and lawyer approval recorded before publication.

Owner-only items (9) are listed in the private report. They cover legal text approvals, contact-data decisions, pricing decisions, the consent design, real-money tests, and webhook proof.

## G. Coverage (summary)

| Repository group | Heads checked | Coverage |
|---|---|---|
| Console, MoneyPenny, IT Services | master, PR heads | broad; some files and tests not read |
| Housie, Bingo, Lucky Draw, Home, game core | default, live, PR heads | broad for the payment and consent paths; partial elsewhere |
| Townhall, voter-list | default, live | broad for payment and masking; partial for signing, elections and tests |
| DPDP | main, PR 55, PR 56 | broad for migrations and the payment function; partial for the app code |
| PROJEXA, compliance-tracker | main | limited for PROJEXA (about 300 thin routes not read); limited for compliance-tracker (large module set not read) |
| Rajat Sir | master, PR 26, PR 27, PR 24 | broad for the booking and enquiry paths; partial for the other PR files |
| Vastu Draw, Sumeet Vastu, sumeet-spec | main, live, preview | broad for the app code; partial for styles and tests |
| Registry | origin master | broad for the status files; partial for the detail registers |

Two private repositories exist on the account. Neither is in the Phase 1 list, and neither was read.

## H. Comparison with the project manager's notes

The auditor's average (36) is below the project manager's figure (about 50). Both agree that no head is PASS and that the live state does not match the registry in several places.

## I. Next steps

- The second pass covers the uncovered areas. Its results will be published in a combined redacted report.
- The full report, with all findings, is held by the owner.
