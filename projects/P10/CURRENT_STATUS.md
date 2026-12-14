# P10 Vastu Draw (VDRW): current status, 12 Dec 2026

Read this first. It is the single source for counts.

| Item | Status | Evidence |
|---|---|---|
| Live version | 1.0.4 (deploy 762ae030, rollback f5b33aed = 1.0.3; 1.0.3 deploy f5b33aed, rollback 64a65102) | live /version.json read 12 Dec 2026; DEPLOYS.md |
| Checklist count (one number) | 84 of 100 points YES (Built, with evidence); 16 NO (9 owner-blocked, 7 open; 041 counted separately as closed by owner decision) | checklists/CL-VDRW.csv (single source; recounted 14 Dec 2026)
| Before 12 Dec | 51 YES, 49 NO | same file, before this pass |
| Retired figures | "49 of 100 YES, 37 open, 14 owner" and "20 PASS, 16 NO, 6 PARTIAL, 58 NOT CHECKED" | no source file; not used |
| Built vs audited vs live vs proven | YES means Built with evidence. Audited 0 of 100 by a full pass. Live proof 0 of 100 (device tests not done). Proven 0. | GATES.md |
| Live checks (12 Dec) | Pages 200, privacy and terms 200, robots and sitemap 200, no noindex, no phone number on privacy page | audit-reports/2026-12-12/vdrw-live-check.txt |
| Merged 12 Dec | vastu-draw PR 8 (palette test), PR 14 (docs: free-use wording, sync privacy list, terms draft, plan note) | GitHub |
| Branch protection on main | Not set. API 403: private repo on current plan. | owner item 7 |
| Device tests (phone and laptop) | Not done. Owner needed. Phone internet (Tailscale) must work first. | projects/P10/BLOCKERS.md |
| Sync | Not available in the live app. Relay not deployed. Live sync tests cannot run. | 1.0.1 notes; CL-VDRW-055, 084, 085 |
| Known gaps before any relay release | Relay idle timer resets on writes only (not reads, not live connections); worker.js header says "without use". Fix with the relay. | CL-VDRW-083; audit 85f578c |
| Privacy wording | DEC-P10-001 approved 12 Dec 2026. Wording in vastu-draw PR 15 (version 1.0.3). Not live until the coordinator uploads (live 1.0.2). | BLOCKERS decision 1 |
| Branch protection | ACCEPTED LIMITATION (private repo, plan limit). | BLOCKERS decision 7 |
| Relay 7-day timer | Documented rule (save or delete). Relay release later, not in 1.0.3. | BLOCKERS relay section |

Proven: 0 points.
Next: owner answers in projects/P10/BLOCKERS.md; device tests when owner is ready; no release until owner and gate.

## Decisions
- DEC-P10-001 (12 Dec 2026): privacy wording for sync approved (owner delegated recommended option, via coordinator). Record only; the text is in vastu-draw PR 15.

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).

## USB status (Universal Software Blueprint)

- Five registers written in vastu-draw (PR 26, docs only): docs/technical/COMPONENT_REGISTER.md, COMPONENT_WIRING_MAP.md, FILE_PATH_REGISTER.md, SCREEN_REGISTER.md; docs/quality/REQUIREMENT_TRACEABILITY_MATRIX.md.
- Component status (24, exact count from docs/technical/COMPONENT_REGISTER.md): VERIFIED COMPLETE 2 (C08 palette, C23 release); IMPLEMENTED - NOT VERIFIED 16; NOT APPLICABLE 3 (C03, C06, C16); BLOCKED 1 (C15 sync); NOT STARTED 1 (C11 conditional scenarios); IN PROGRESS 1 (C12 workflow).
- Logic documents (PROCESSING_LOGIC, BUSINESS_LOGIC, CONDITIONAL_SCENARIOS, WORKFLOW_SPECIFICATIONS, CALCULATION_RULES): MISSING. Data dictionary: MISSING. Gap, see NEXT_ACTIONS.
- Quality gates: GATES.md applies; checklist count 69 of 100 YES with evidence.

## Verified count (12 Dec 2026)

- Checklist CL-VDRW: 70 of 100 YES with evidence (was 69). New: 045 (one photo per place, vastu-draw PR 30). Partial: 054 (CI ten-step walk, PR 31; live device run is owner). Blocked: 051 (relay).

- 12 Dec 2026 (later): verified count 74 of 100 with evidence: 089 (export and re-import, PR 33), 090 (altered file, PR 34) added; 045 repaired (PR 35) and counted again. 044 still NO (five 0.13.1 fixes open).

- 12 Dec 2026 (later): Vastu Draw 1.0.7 deployed (ee4493f1, rollback f92efdc1). Verified count 75 of 100 (026 added with live evidence).

## Canonical count, 13 Dec 2026
The count of YES points is the number in `checklists/CL-VDRW.csv`: 78 today (75 built, 3 judgement). The 79 in the afternoon report is row 100 (commercial status report) in ops-register PR 209; the 70 above is an old section. After PR 209 merges the CSV shows 79. Proven is 0 (no device run yet).
