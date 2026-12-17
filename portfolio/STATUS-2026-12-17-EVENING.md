# Status 17 Dec 2026, evening (PM session): versions, work done, comments
Supersedes the version table in portfolio/STATUS-2026-12-17.md (that note stays as the morning snapshot). Records only.
## Live today (read back from the live site; Live is not Proven; Proven is 0 of 7)
| Product | Live version | Release id | Rollback |
|---|---|---|---|
| P09 RajatSir | 1.4.5 (startup.rajatsir.com) | Pages a8c169fe-b824-4459-8d9a-526bce9177c6 | 9654688d-c30f-43d2-986b-fd9aae81ec59 (1.4.4); 1.4.4 was 9654688d from 668320ba |
| P07 DPDP | 0.2.10 (dpdp.veridian-aios.com) | Pages e9883e0a-0d00-4ad3-9d0b-9cb3424a2f7c | 8c6e34f3-6675-4508-93ec-830985080c2a (0.2.9) |
| P10 Vastu Draw | 1.1.0 (vastu-draw.pages.dev), sync off, relay not deployed | Pages 34db243d-9cd4-46df-8aae-98c7286fb701, merge 3b915033, tag v1.1.0 | 11aa1ffc-bacb-46db-a787-fbaec4b3db0a (1.0.8) |
| P13 Sumeet Vastu | preview 0.1.4 only (preview.sumeet-vastu.pages.dev), not released | n/a | n/a |
| P05 Games | Housie 1.17.15, Bingo 1.8.12, Lucky Draw 1.6.10 (unchanged today) | | |
| P06 Townhall | not live (paused); site 0.8.5 | | |
| P08 Projexa | 0.3.0 paused (PR 492 merged as 0.3.1 not deployed) | | |
## Work done today (merged unless stated)
ops-register #262 to #280 (ChatGPT audit and triage, owner decisions, plans, P13 registry, DPDP and RajatSir records, P06 decision pack, status notes, Vastu Draw research); vastu-draw #52 (1.1.0) and #53 (20-room relay cap) merged, #54 and #55 relay PRs open under audit; sumeet-vastu #1 and #2 merged, #3 open (0.1.4); veridian-dpdp #52 (0.2.10); rajatsir-site #18, #21, #22 (1.4.4, 1.4.5); townhall-records #33, #34, #35; projexa #521 (merged), #522 and #523 (test-only, merging after CI); compliance-tracker #2230 rebased, waits on a GitHub secret; D1 and Supabase: app_versions created in the compliance DB (DPDP row) and in the RajatSir D1 (1.4.4, 1.4.5 rows).
## Audits today (reports C:\ct\audit-reports-*; saved with auditor id and full SHA)
Vastu Draw PR 52: rounds 23 to 29 (A4, A5, A6 FAIL; B4 FAIL; B5, B6, B7 PASS; A7 PASS on 2c24b6e); relay: B2, A5, B4, B5, R6 FAIL; R7 and R8 running on PR 55. DPDP 0.2.10: A-delta PASS, B-delta FAIL (kept), B2-delta PASS. RajatSir 1.4.4: A2 and B2 PASS; 1.4.5: A3 and B3 PASS.
## Decisions of the owner today
Lal Kitab free only and beta first; relay maximum 20 rooms; startup.rajatsir.com is the single address; Bingo 1.8.7 moot (1.8.12 live); all merges approved; sync yes (after the relay passes audits); 12-zone chakra boundaries 15 degrees each side of each label; own 16-zone and 12-zone chakras are the core of Vastu Draw (no zone data from studied repos); Projexa UI is a project workspace (not a requirement list), the 111 requirements form a separate admin tab.
## Open owner items (short)
Townhall key rotation and history rewrite; database target for Projexa; the GitHub secret for PR 2230; R-C16 cheapest-first; the 6 unverified rows; the personal mobile and Gmail on DPDP and Vastu Draw pages; FALLBACK_FORWARD_TO; MAIL_FROM sender and one real booking and mail test; Townhall price product; lawdata file; attendance last-four-digits.
## Machines (17 Dec, 09:40 IST)
Main laptop RAM 94 percent used, CPU 93 percent, C: 9 GB free; OnePlus over adb: battery 81 percent, 3.4 of 7.6 GB RAM free; partner laptop not reachable.
