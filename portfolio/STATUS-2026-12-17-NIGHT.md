# Status 17 Dec 2026, night (PM session): what changed since the evening note
Records only. Evening note: portfolio/STATUS-2026-12-17-EVENING.md. Proven stays 0 of 7. All builders and auditors run on Haiku 5.5 medium; the PM (Sonnet 5.5) coordinates, merges and deploys under the owner's direct approval. Heavy test runs can use the partner laptop (DESKTOP-F8214LF, node, bun, git, gh, python present, 824 GB free, 1.1 GB RAM free, reached over Wi-Fi 192.168.29.139 with the documented key; no Claude sessions there) and the OnePlus (adb; screen locked, needs the owner to unlock for device tests).
## Live
P10 Vastu Draw 1.1.0 (deploy 34db243d-9cd4-46df-8aae-98c7286fb701, rollback 11aa1ffc-bacb-46db-a787-fbaec4b3db0a); P09 RajatSir 1.4.5 (a8c169fe-b824-4459-8d9a-526bce9177c6, rollback 9654688d-c30f-43d2-986b-fd9aae81ec59); P07 DPDP 0.2.10 (e9883e0a-0d00-4ad3-9d0b-9cb3424a2f7c, rollback 8c6e34f3-6675-4508-93ec-830985080c2a). Nothing deployed since the evening note.
## In flight (not live)
- P13 Sumeet Vastu: preview 0.2.2 (b880f62). Audits: A1 (numbers) FAIL 8 Major (map rotation not changing zone numbers, double count of stairs/lifts, grid-cell room areas 3.2 percent low, PDF page change, image lost on refresh, undo memory, capture blocks PDF, requirement 8 objects deferred); B1 (release) FAIL 5 Major (silent save failure, oversize image, PDF page, capture, latent public exposure). Stray Worker confirmed gone. Fix round 0.2.3 queued.
- P10 relay (PR 54, 55): audits R6, R7, R8, R9, R10 all FAIL; redesign with owner tickets (20 tickets = 20-room cap, no IP data) at 5fc70e2; fault-handling rebuild (ambiguous write errors, 5 s timeouts, generic fault harness) started on a fresh builder. Sync stays off; relay not deployed.
- P05 Housie 1.17.16 (corporate-tambola PR 69): audit P05-A1 FAIL 2 Major (counter gate bypass through the AI/Host link, fixed at cad71ff5; vote allowance 300 stalls a 10-phone game: decided 1000 rows with honest 429 text, in progress); P05-B1 (release readiness) running.
- P08 Projexa: test PRs 521 and 523 merged, 522 merging; PR 2230 rebased, waits for the GitHub secret; UI mock v6 (project workspace, 12 requirement groups) shown to the owner; v7 not started.
- P06 Townhall: PRs 33, 34, 35 merged into the integration branch; PR 32 stays open (privacy defects, paused).
- P07 DPDP: console build not started; 0.2.10 live.
## Audit totals today
About 40 independent audit reports saved under C:\ct\audit-reports-vd52, -p05, -p07, -p09, -sumv with auditor id and full SHA; every FAIL is kept as FAIL.
## Open owner items
See portfolio/OWNER-CHASE-LIST-2026-12-17.md. New: unlock the OnePlus for device tests; confirm the one misread element zone in the 16-zone ring; scale step wording.
