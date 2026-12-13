# P05 Games: next actions from the Products flowchart gaps (12 Dec 2026)

Source: flowchart workbook Gaps sheet, product 1. Games (31 rows, box ids G**), exported to portfolio/FLOWCHART-GAPS-2026-12-12.csv. Each row gets one decision: CLOSED (with evidence), ALREADY TRACKED (existing checklist step), NEW, or OUT OF SCOPE.

Closed rows: none. No row has new evidence today that closes it. Rows already YES in the checklist are not reopened.

| Box | Severity | Decision | Evidence or step id | Owner needed |
|---|---|---|---|---|
| G06 | Critical | ALREADY TRACKED | Checklist 3, 4 (OWNER); 5, 6 (LATER). Owner: single console sign-in (BLOCKERS steps 3-4) | Yes |
| G13 | Critical | NEW (owner wording) | Checklist 61 (NO: mismatch). Owner: exact checkout consent wording (legal) | Yes |
| G17 | Critical | ALREADY TRACKED | Checklist 53 (design only). Owner: approve replayed-webhook test in a test environment | Yes |
| G23 | Critical | ALREADY TRACKED | Checklist 61 (same as G13). Owner: same wording choice as G13 | Yes |
| G31 | Critical | CLOSED | Evidence 12 Dec 2026: console 0.4.17 live (deployment 3e9a2b54, commit d8abc5f). curl: console /terms and /privacy return 302 to the Home terms page; Home /terms has id=privacy. | No |
| G02 | Major | NEW (no owner) | Checklist 1 (NO): no sign-in link on entry pages. Step P05-4: one sign-in link per entry page, browser check | No |
| G03 | Major | NEW (no owner) | Checklist 39 (NO); 22, 31 (YES menu). Step P05-5: Lucky Draw menu link to live host | No |
| G04 | Major | ALREADY TRACKED | Checklist 39 (NO), same fix as G03. Folded into P05-5 | No |
| G05 | Major | ALREADY TRACKED | Checklist 23, 32, 40, 2 (LATER). Owner: single console sign-in (same as G06) | Yes |
| G07 | Major | ALREADY TRACKED | Checklist 47 (signed-in check not run). Owner: approve signed-in balance check | Yes |
| G08 | Major | NEW (owner wording) | Checklist 56 (no message found). Owner: wording for not-enough-credits message; then build it | Yes |
| G09 | Major | ALREADY TRACKED | Checklist 55 (retry test). Owner: approve credit-deduction retry test | Yes |
| G12 | Major | ALREADY TRACKED | Checklist 49 (central service not read). Owner: approve a read of the central Moneypenny service | Yes |
| G19 | Major | ALREADY TRACKED | Checklist 60 (e-mail not tested). Owner: approve one test invoice e-mail | Yes |
| G25 | Major | NEW (no owner) | Checklist 9, 26, 43 (Partly). Step P05-8: write-route role check on every host write | Yes |
| G26 | Major | NEW (no owner) | Checklist 42, 43, 46 (Partly). Folded into P05-8 (input checks on every route) | Yes |
| G27 | Major | OUT OF SCOPE (R2) | Checklist 27, 36, 44 (LATER). Needs console read-back build (R2); not in this release | No |
| G33 | Major | ALREADY TRACKED | Checklist 67 (documented; job not tested). Owner: approve deletion-job test run | Yes |
| G36 | Major | NEW (no owner) | Checklist 70 (NO): corporate-tambola apps/server/src/index.ts:192 logs an e-mail. Step P05-7: remove the address from the log | No |
| G37 | Major | NEW (no owner) | Checklist 74 (Partly). Folded into P05-8 (rate-limit check on each open write) | Yes |
| G38 | Major | NEW (no owner) | Checklist 75 (NO): console and home CI red. Step P05-1 first: make the suite green on the release commit | No |
| G39 | Major | NEW (no owner) | Checklist 76 (Partly). CI typecheck and build on each release head (step P05-10) | Yes |
| G44 | Major | ALREADY TRACKED | Checklist 94 (OWNER). Owner: name the person who watches errors and uptime | Yes |
| G46 | Major | NEW (no owner) | Checklist 77 (NO): bingo CSP blocks the inline beacon. Step P05-2: fix CSP hash or remove the beacon | No |
| G11 | Minor | ALREADY TRACKED | Checklist 58, 63 (FX owner ruling). Owner: mixed-currency rule and test | Yes |
| G20 | Minor | ALREADY TRACKED | Checklist 47, 59, 60 (depends on G07). Owner: as G07 | Yes |
| G21 | Minor | ALREADY TRACKED | Checklist 58 (US$ flag). Owner: confirm when US$ is on; then test refusal | Yes |
| G30 | Minor | ALREADY TRACKED | Checklist 71 (e-mails not checked). Owner: approve one test e-mail for the mark | Yes |
| G40 | Minor | NEW (no owner) | Checklist 83 (NO): sitemap 404 on bingo, housie, luckydraw. Step P05-3: add sitemap.xml on the three sites | No |
| G41 | Minor | NEW (no owner) | Checklist 85, 87 (NO): changelog and VERSIONS.csv drift. Step P05-9: CHANGELOG and registry rows (registry merge by coordinator) | No |
| G43 | Minor | ALREADY TRACKED | Checklist 89 (YES), 90 (OWNER: rollback not tried). Owner: approve a rollback test or accept the written procedure | Yes |

## Step order for NEW rows with no owner

1. P05-1: console link to home /terms (G31) DONE by 0.4.17. G38: console CI green on d8abc5f. Home CI still red on the pre-existing break-it part 5 case (T21), open.
2. P05-2: CSP fix for the bingo beacon (G46)
3. P05-3: sitemap.xml on bingo, housie and luckydraw (G40)
4. P05-4: one sign-in link on each entry page, browser check (G02)
5. P05-5: Lucky Draw menu link to its live host (G03, G04)
6. P05-6: reserved
7. P05-7: remove the recipient e-mail from the dev outbox log (G36)
8. P05-8: write-route role check and rate-limit check on every open write (G25, G26, G37)
9. P05-9: CHANGELOG and registry rows for each release (G41)
10. P05-10: typecheck and build in CI on each release head (G39)

Each step needs its own product PR, a CI record in tests.csv, two audits and a release gate before deploy. None is started in this document.

## Added 13 Dec 2026: external audit evaluation and organizer fixes (see EXTERNAL-AUDIT-EVALUATION-2026-12-13.md and RCA-ORGANIZER-SAVE-2026-12-13.md)

11. P05-11: Housie step-1 reload restore and save feedback (item A): PR 71, failing reload test, fix, two audits, deploy, GATE O-LIVE on a demo draft. A failed save must show a clear error, never "Saved".
12. P05-12: Bingo draft that stays on Loading and the two disagreeing organizer views (items C and D): trace, failing test, fix, two audits, GATE O-LIVE.
13. P05-13: the two Housie sign-in paths (item B): decide one path, remove or redirect the other, with owner approval of the sign-in behaviour; GATE O-LIVE.
14. P05-14: store the chosen time zone with the draft on all three games (item E), with a migration only if the schema needs it (owner gate).
15. P05-15: flow parity: all three games follow the Housie wizard; game chosen before the steps; no extra start, demo or quick-setup screen; budget auto-distribute in Bingo and Lucky Draw (item F; owner requests CONSOLE-01 to CONSOLE-07).
16. P05-16: navigation speed (item G): measure NAV-01 and NAV-02 on the live pages, then fix the largest waits.
17. P05-17: Content-Security-Policy and Cloudflare JavaScript detections (owner kept detections on, DEC-P05-014): prove or disprove whether the blocked inline script causes the 403 on saves; fix by a CSP nonce or hash, not by turning the detections off.
18. P05-18: merge the open D2 and fix PRs into each repo default branch (Lucky Draw PR 29, Bingo PR 33, Housie PR 69 after the claims-floor fix) so the code on the default branch is the code that runs live.
19. P05-19: OWNER: decide whether `corporate-internal-notes` stays public (F-EXT-01). The coordinator did not change its visibility. Suggested: make it private; refresh its stale index.
20. P05-20: full-history secret scan of every public Games repo (F-EXT-02); report file and commit only, never values; rotate anything found (owner).
21. P05-21: rerun an external audit only after P05-18, with a corrected prompt (corporate-push is private; give exact live commits per repo; add D2 caps, payments and CSP to scope).
22. P05-22: add the signed-in save, reload and check step (GATE O-LIVE) to every Games release row.

See also the 13 Dec ChatGPT portfolio audit evaluation: portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md (visibility, versions in the live table, audit round limit).
