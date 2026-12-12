# Decision register

Every owner decision and every recommended-option choice, with its source. Link to the source; do not copy long text. Where the owner has not decided, the recommended option is taken under the owner's standing approval (see [../governance/MASTER_OPERATING_RULES.md](../governance/MASTER_OPERATING_RULES.md), rule 7).

The sources below are on the coordinator branch `coord/sessions-24h-2026-12-11` (file `COMPLETION-PLAN-TO-12DEC-0600.md`) unless stated. Section numbers are from that file.

| ID | Date | Decision | Decided by | Source | Status |
|---|---|---|---|---|---|
| DEC-P05-001 | 12 Dec 2026 | Console test: drop 0.3.0 from release-0-3-0.test.ts list (option a, recommended). Merge PR 30 and release console 0.4.16 only after tests green, two independent audits PASS on that commit, rollback id recorded first, and live check | Owner delegation DEC-OWN-001 (recommended option) | plan section 38 and 40 | Decided. Not yet done: test edit, tests, audits, release pending |
| DEC-P05-002 | 12 Dec 2026 | Bingo Terms mismatch: publish prepared wording from corporate-home branch fix/home-terms-2-3-credit-2026-12-11 as Home 2.6.6 (option b, recommended) after tests, two audits and verified rollback id 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1 (verify in Cloudflare first). Do not roll Bingo back | Owner delegation DEC-OWN-001 (recommended option) | plan section 38 and 40 | Decided. Not yet done: rollback id not yet verified in Cloudflare |
| DEC-P05-003 | 12 Dec 2026 | Pricing page shows Rs and US$ and a Razorpay mention while payments are OFF: state that payments are not yet live (option c, recommended). Do not switch any payment on | Owner delegation DEC-OWN-001 (recommended option) | plan section 38 | Decided. Not yet done: page change not made |
| DEC-GOV-001 | 12 Dec 2026 | Authentication and payment rule templates use draft 20 and 23 item lists until the owner's lists are found | Builder session; recommended option | this PR (templates/) | Open: replace when the owner list is confirmed |
| DEC-P10-001 | 12 Dec 2026 | Privacy wording for sync: say what the relay stores and sees (photos, room name, part sizes, device tag; never the pairing code or key; erase 7 days after last save or delete; sync not yet available). Live in VDRW 1.0.3 | Owner delegation (recommended option), via coordinator | projects/P10/BLOCKERS.md decision 1; vastu-draw PR 15 | Done. Live 1.0.3 (deploy f5b33aed) |
| DEC-P10-002 | 12 Dec 2026 | VDRW (Vastu Draw, repo vastu-draw) is the AstroVastu product. Note: the name astrovastu.lalkitabhorary.com belongs to the LALKITAB group, not VDRW | Owner delegation (recommended option), via coordinator | projects/P10/BLOCKERS.md; CL-VDRW-001 | Decided. Note recorded |
| DEC-P10-003 | 12 Dec 2026 | Treat VDRW and the LALKITAB astrovastu name as two separate products. Keep both names. Add a one-line disambiguation to the VDRW README | Owner delegation (recommended option), via coordinator | CL-VDRW-010 | Decided. README line in vastu-draw (see CL-VDRW-010 for PR) |
| DEC-P10-004 | 12 Dec 2026 | Accept the current compass wording, the Before / Suggested / After labels and the final wording for release. Revisit if the owner objects | Owner delegation (recommended option), via coordinator | CL-VDRW-072, 076, 080 | Accepted by delegation |
| DEC-P10-005 | 12 Dec 2026 | Sync limits accepted as coded in sync-relay/worker.js: 1 MB parts (PART), 6 MB per upload (MAX_BLOB), 150 MB per room (MAX_ROOM), 1500 items per room (MAX_NAMES), 8 live devices per room (socket cap). No extra per-IP rate limit now (CL-VDRW-082 accepted as not needed for 1.0.x). Revisit with the relay release | Owner delegation (recommended option), via coordinator | sync-relay/worker.js lines 3 and 26 | Accepted by delegation |
| DEC-GOV-002 | 12 Dec 2026 | Project health: no scores awarded until evidence exists per area | Builder session; recommended option | portfolio/PROJECT_HEALTH.md | Open |
| DEC-OWN-001 | 11 Dec 2026 | Owner delegates open decisions to the recommended option, release under existing gates; no payments, keys, secrets, DNS, live DB writes, mail, deletions, paid services | Owner | plan section 32 | In force |
| DEC-OWN-002 | 11 Dec 2026 | Vastu Draw launches **without** a login console | Owner ("Yes, no console") | plan section 6 | In force |
| DEC-OWN-003 | 11 Dec 2026 | Vastu Draw 1.0.2 released (live check passed) | Owner (go, under gates) | plan sections 28, 35 | Live |
| DEC-OWN-004 | 11 Dec 2026 | Projexa: PM required for percentage on a new task; edge function redeploy with the release | Owner ("yes to all") | plan section 25 | Open: edge redeploy is an owner step |
| DEC-OWN-005 | 11 Dec 2026 | Townhall: mask officials' names; Townhall price is $19; plain-text Townhall mail accepted for this release | Owner ("yes to all") | plan section 25 | Recorded |
| DEC-OWN-006 | 11 Dec 2026 | Remove mobile number from Vastu privacy page | Owner ("yes to all") | plan section 25 | Check on live |
| DEC-OWN-007 | 11 Dec 2026 | DPDP backup address stays on Gmail for now | Owner | plan section 26 | In force (not fixed) |
| DEC-OWN-008 | 11 Dec 2026 | Lucky Draw refund wording held; co-host accept screen later | Owner ("Yes, hold it") | plan section 27 | In force |
| DEC-OWN-009 | 11 Dec 2026 | Bingo Terms version unchanged; section 8 wording changes under the same version; date noted in CHANGELOG | Owner ("Yes, keep it") | plan section 31 | In force |
| DEC-OWN-010 | 11 Dec 2026 | RajatSir releases without moving payments to IT Services (later list) | Owner ("Yes to both") | plan section 29 | In force |
| DEC-OWN-011 | 11 Dec 2026 | Vastu Draw repo made private; no history rewrite | Owner (delegation, plan section 32); history rule owner ("Yes to both", section 29) | plan sections 29, 32 | In force |
| DEC-OWN-012 | 11 Dec 2026 | Projexa release allowed when audits pass (release 0.3.0, edge left at v24, gaps listed) | Owner ("go ahead, release when audits pass") | plan sections 35, 36 | Released; gaps open |
| DEC-OWN-013 | 11 Dec 2026 | Projexa outbox fix: branch only, rank manager (3) and above, not merged until owner confirms the mapping | Coordinator choice (recommended option) | plan section 34 | Open: owner confirm |
| DEC-OWN-014 | 10 Dec 2026 | jyotish-engine stays public; personal data removed from current files; git history not rewritten | Owner | PROJECTS.json field `privacy_decision_2026_12_10` | In force |
| DEC-OWN-015 | 10 Dec 2026 | Startup address `startupcoach.rajatsir.com` (plan record) vs `startup.rajatsir.com` (list) | Owner (10 Dec record) | plan section 2 (S-C brief, section 4 step 5) | DECIDED 12 Dec 2026 by the recommended option under the owner standing approval: `startupcoach.rajatsir.com` is canonical (the 10 Dec owner record); `startup.rajatsir.com` serves the same page; no DNS change made by the session (DNS is owner-only). Source: projects/P09/BLOCKERS.md |
| DEC-OWN-016 | 12 Dec 2026 | Bingo 1.8.8 and Housie 1.17.14 registry rows merged by coordinator | Coordinator, after two audits | plan section 38 | Done |
| DEC-OWN-017 | 11 Dec 2026 | Projexa scope is Sumeet's 111 requirements only | Owner | PROJECTS.json (PRJX) and [../projects/P08/PROJECT_PROFILE.md](../projects/P08/PROJECT_PROFILE.md) | In force |
| DEC-OWN-018 | 11 Dec 2026 | 139 mark is mandatory on pages and e-mails | Owner | plan section 6 | In force |
| DEC-OWN-019 | 2 Dec 2026 | Status words: only "Proven" may be called "complete" | Checklist index rule (2 Dec 2026); not confirmed as a separate owner ruling | [../checklists/INDEX.md](../checklists/INDEX.md) | In force |
| DEC-OWN-020 | 3 Dec 2026 | Checklist result column: COMPLETED or PENDING only | Owner | [../GATES.md](../GATES.md) (result rule) | In force |
| DEC-USB-001 | 12 Dec 2026 | Universal Software Blueprint (USB) adopted as standing policy. Applied per product only where documents are missing; order per product: the 5 registers (COMPONENT_REGISTER, WIRING_MAP, FILE_PATH_REGISTER, SCREEN_REGISTER, TRACEABILITY_MATRIX) after the product's release gates; passed documents are never reworked. | Owner order (priority 1 to 12, 'apply what fits'); recommended option taken | [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) | Adopted in PR (docs/usb-governance-2026-12-12), not yet merged |

| DEC-OWN-021 | 12 Dec 2026 | Townhall: officials' names masked on public GET routes and the public report; raw names only for authenticated administrators. Recommended option taken on the owner's delegation. | Owner delegation (plan sections 32, 35) | projects/P06/BLOCKERS.md item 3 | Superseded in detail by DEC-P06-001 |
| DEC-P06-001 | 12 Dec 2026 | Townhall signed-log decision (owner-delegated recommended option 1): mask officials' names in the public views, the chronology, the public model and the public template; add a visible notice that the signed log keeps the original record; leave the signed log untouched (no re-seal). Why: re-sealing changes the signatures and cannot be undone. Raw names only for authenticated administrators. | Owner delegation (plan sections 32, 35); coordinator choice | projects/P06/BLOCKERS.md item 3 | Decided; code on branch ci/townhall-suite-e0522e8 (c36661e); not released |

## Open decisions (waiting on the owner)
1. Console test: release-0-3-0.test.ts. Decided as DEC-P05-001 (option a). Execution pending.
2. Home Terms credit wording for Bingo (release 2.6.6). Decided as DEC-P05-002 (option b). Execution pending.
3. Startup address (see DEC-OWN-015).
4. Projexa edge redeploy, role mapping, PAUSED state (see [../projects/P08/BLOCKERS.md](../projects/P08/BLOCKERS.md)).
5. Turnstile site key for RajatSir (see [../projects/P09/BLOCKERS.md](../projects/P09/BLOCKERS.md)).
6. Register the project codes for P02 and P03, and confirm the ten project groups.
7. Which documents become public from DPDP (see [../projects/P07/BLOCKERS.md](../projects/P07/BLOCKERS.md)).
