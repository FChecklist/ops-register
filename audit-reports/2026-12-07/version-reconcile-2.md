# Version reconcile, run 2 (7 Dec 2026, after the 6-7 Dec releases)

Scope: owner-approved full reconcile. Records only. NO deploy, NO live change, NO payment, NO mail, NO write to the live ops database (git is the source of truth). Append-only: no past row was edited or deleted; every gap or double row got a CORRECTION row. Gate line G13 (COMMERCIAL-RELEASE-GATE-2026-12-06.md).

## 1. What is live (read from the live version files, 7 Dec 2026 13:06 UTC)
| Part | Live version | Live file said | Deploy id | Rollback id | Verified live? |
|---|---|---|---|---|---|
| Home | 2.6.5 | 2.6.5, commit 896ba8853cee | 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1 | de2a9f6b-c8f0-4eb3-9977-6d3831f81be4 (2.6.4) | version and commit YES (drift MATCH); deploy id from deploy report |
| Console | 0.4.15 | 0.4.15, commit 9e6bc18b6566, env live | f3bf93c3-3112-49e8-b018-5ab90b4f83dd | c74efaba-ab1d-4f3a-9b0b-1bfd8235e269 (0.4.14) | version and commit YES (MATCH) |
| Housie | 1.17.11 | 1.17.11, commit efa4eb1535ad | 5958a622-82c5-49e3-94c8-15f023b2b08d | 68a39cdd-293b-4280-b862-e257bd79911e (1.17.10) | version and commit YES (MATCH) |
| Bingo | 1.8.5 | 1.8.5, commit c110135e8993 (releasedAtIST still the 20:00 IST placeholder) | 71da1007-19e0-4c67-ac5b-55afd6bae724 | 1ef0bca5-6015-4de7-ab39-f06b912b7a94 (1.8.4) | version and commit YES (MATCH) |
| Lucky Draw | 1.6.6 | 1.6.6, commit 7a37b0395374 | 5200e4d7-5865-4c66-8afc-df946e80d326 | fb244556-156c-491f-9046-ebb4306de83c (1.6.5) | version and commit YES (MATCH) |
| Moneypenny | 0.5.3 | /health has NO version or commit (ok false only because fx is stale) | Worker 643d82f3-af8c-4e86-b382-ba18d988be60 | 8d40df9c-ee4f-4420-adfd-925666b8c4dc (0.5.2) | NOT VERIFIABLE from outside; deploy report only |
| IT Services | 0.3.0 | version 0.3.0, released 2026-12-06, no commit | 5e492f47 | 78019549 (0.2.2) | version YES; commit not on the live file |

Lucky Draw 1.6.6 meaning, stated once and repeated in the CSV correction rows: the LIVE 1.6.6 is the 7 Dec UAT bug-fix release built on 1.6.5. It is NOT the old owner-held 1.6.6 plan (Razorpay hosts out of the CSP, partner-terms line 51 refund wording). That plan is unbuilt; gate G8 and UAT U07 stay OPEN.

## 2. Corrections made (all appended; old rows kept)
| File | Added | What it fixes |
|---|---|---|
| VERSIONS.csv | 10 rows | canonical live row per product with commit, deploy id, rollback id, audit result; console now carries the word commit (NO-HASH -> MATCH); console.townhall-records.com 0.27.0 -> 0.27.2; voterlist.* clean version source (was UNREACHABLE); Moneypenny and IT Services: no live commit field (recorded) |
| version-history.csv | 6 rows | Moneypenny 0.5.3 had no row; Housie 1.17.1 never released; double 1.17.8 rows explained (same pattern for Bingo 1.8.4, Lucky Draw 1.6.5, Home 2.6.4/2.6.5, Moneypenny 0.5.0, IT Services 0.3.0, console 0.4.12); Lucky Draw 1.6.6 meaning; console 0.4.15 hash; Moneypenny/IT Services hash |
| releases.csv | 7 rows | missing rows: Moneypenny 0.5.1 and 0.5.2, console 0.4.13 and 0.4.14; Housie 1.17.1 NEVER RELEASED; Lucky Draw 1.6.6 meaning; Moneypenny 0.5.3 filed under a different item name |
| audits.csv | 66 rows | the whole 6-7 Dec audit history was missing (only Moneypenny 0.5.3 had rows). Now every release has its passing A/B pair on the deployed head, plus every FAIL round that could be read from the report files |

Honesty notes on the audit rows:
- Moneypenny 0.5.2 and console 0.4.15: the PASS pair is quoted from releases.csv / UAT-CHANGE-CHECKLIST log; no audit report file exists under audit-reports/ for them (UNCHECKED).
- Lucky Draw 1.6.6, Housie 1.17.9/1.17.10/1.17.11, Bingo 1.8.5: pairs are quoted from the deploy records (separate A/B files are not in the ops-register).
- Housie 1.17.7: audit B2 said FAIL (step 3). The PASS is a BOSS addendum ruling that step 3 was mis-scoped, not an independent re-run. Written that way.
- Home 2.6.5: audit A passed on 056f714, not on the deployed head 896ba88; audit B2 passed on 896ba88 (delta = README line). Written that way.
- Console 0.4.14: B2 failed on 4d76441 (FAIL 5) and B3 passed on the same head.
- Owner approvals: Home 2.6.5 deploy 6 Dec 17:59 IST "owner approved"; Moneypenny 0.5.1 + console 0.4.13/0.4.14 "owner-approved" (live-deploy-mnp051-con0414.md); console 0.4.15 "owner order, copy only"; Housie 1.17.10 owner order "keep new 5-step flow as is; hide only the 3-ticket pill"; 7 Dec bug-fix batch "owner order 7 Dec 2026". The earlier-session approvals are quoted in the deploy reports, not repeated here word for word.

Pre-existing column-shift rows (found, NOT fixed, listed): version-history.csv data rows 322-323 (counting the header as row 1), releases.csv rows 45-51, 53-55 and more, audits.csv row 171 have more or fewer cells than the header. Old rows are history; use the CORRECTION rows above them.

## 3. Open record gaps
- attendance.townhall-records.com: live commit field 8024c0c (0.20.0 merge) vs recorded c7e79f6 (PR20 head; merge d469417). Not resolved.
- Bingo live version.json still says releasedAtIST 2026-12-06T20:00:00+05:30 (placeholder). Gate G12 second half.
- voter-list live file (voterlist. and console.townhall-records.com): releasedAt null, "not deployed yet" placeholder.
- Exact deploy times were not re-read from the Cloudflare API in this run.
- Console 0.4.15 time: live file says 21:46 IST; records say about 21:55 IST.

## 4. KNOWLEDGE.md, CHANGELOG.md and version comments in the repos (read-only check at the live commits)
Checked in the deploy clones (dep-*, b-mnp053) at the live heads. No product code changed, no repo edited. Reason no docs-only PR was made: every stale line below sits on a release branch whose code is not yet merged to the repo's default branch (Home, console), or the clean base for a docs-only change is unclear (Moneypenny), so a "docs-only" merge would drag unmerged code with it. Listed for a later audited docs PR.

| Repo | Live head checked | Version files | CHANGELOG | KNOWLEDGE | Needs |
|---|---|---|---|---|---|
| Home (dep-home265) | 896ba88 | package.json and version.json 2.6.5 OK | WRONG: 2.6.5, 2.6.4, 2.6.3 headings say "NOT deployed" (all are live) | WRONG: docs/KNOWLEDGE.md says "updated for 2.6.4 (not deployed; live is 2.6.3)" and a live reading of 2.4.1 (30 Nov) | docs fix on branch home-2.6.5-open-console, then merge PR 19 chain (owner/audited) |
| Console (dep-console-0414) | 9e6bc18 | package.json 0.4.15 OK | WRONG: 0.4.14 and 0.4.13 headings say "not deployed" (both live since 6 Dec 18:10 IST) | WRONG: docs/KNOWLEDGE.md "updated for 0.4.13", live "0.4.2" | docs fix in an audited release |
| Housie (dep-h11711) | efa4eb1 | package.json 1.17.11 OK | OK (1.17.11 on top, 1.17.10, 1.17.9) | docs/KNOWLEDGE/ folder not read line by line (unchecked) | check later |
| Bingo (dep-b185) | c110135 | package.json and version.json 1.8.5 OK | OK | OK (names 1.8.5, 1.8.4); live version.json releasedAtIST placeholder wrong | fix placeholder in next audited release |
| Lucky Draw (dep-l166) | 7a37b03 | package.json and version.json 1.6.6 OK | OK, and it says plainly the held 1.6.6 content is NOT in this release | OK (docs/KNOWLEDGE.md names 1.6.6) | none |
| Moneypenny (b-mnp053) | f9477ca | package.json 0.5.3 OK | WRONG: 0.5.1, 0.5.0, 0.4.2 headings say "not deployed" (known, gate H) | PARTLY WRONG: line 21 says "Live 0.5.2 = Worker 8d40df9c"; live is 0.5.3 = 643d82f3 | docs fix |
| IT Services (aud-its030-a) | 6aae551 | static/version.json 0.3.0 OK | OK (0.3.0 on top) | no KNOWLEDGE.md found | decide whether to add |

Code version comments: the version tests in each game (version.json = package.json = releases.json = CHANGELOG = page footer) pass in the audited heads; I did not grep every source comment for old version numbers (unchecked).
