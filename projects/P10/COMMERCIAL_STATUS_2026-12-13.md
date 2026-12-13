# Vastu Draw: commercial release status, 13 Dec 2026 (checklist row CL-VDRW-100)

Project: VDRW (Vastu Draw), P10. Rule: GATES.md (Built / Audited / Live / Proven). Plain words. Nothing here is a claim that a row is YES unless the evidence is named.

## Where it stands

| Stage | Status | Evidence |
|---|---|---|
| Built | YES for 1.0.7 (live). 1.0.8 built on the live 1.0.7 line, test-only (no app behaviour change). | vastu-draw PR 46 (head 82a16a4), CHANGELOG 1.0.8, VERSION 1.0.8. |
| Audited | 1.0.7: audits done earlier (see audit folder). 1.0.8: two read-only audits on head 82a16a4 are run before any merge; their verdicts go on PR 46. The full 100-point checklist has NOT had a full audit pass. | PR 46 comments; audit-reports/ |
| Live | 1.0.7 is live at https://vastu-draw.pages.dev. Read-only probe on 12 Dec 2026: 11 of 11 passed. 1.0.8 is NOT live. | audit-reports/2026-12-12/vdrw-smoke-1.0.7-probe.txt; tests.csv |
| Proven | NOT proven end to end. Device rows (054, 059-070) are owner-only and not run. Relay rows (051, 055, 083-085) wait for the Cloudflare relay (not deployed). Sync is "not available" in 1.0.x. | CL-VDRW checklist: 21 NO rows after this report |

## Checklist count

Verified count: 79 of 100 points YES with evidence (78 before this report, plus point 100).
Open (NO): 041 (closed by owner decision, not counted), 044 (sync keeps photos: blocked), 051, 054, 055, 058 (unrecoverable), 059-070 (owner device runs), 083, 084, 085.

## What the owner can rely on today

- The live site runs and the privacy, terms and notices pages load (11 of 11 read-only checks).
- Sync is off in 1.0.x. It must not be sold as a working feature until the relay is live and tested.
- No paid plan, no payment, no price has been set. The product is free to use (owner decision, 10 Dec 2026).

## What blocks "live and proven" for the whole product

1. Device runs by the owner (054, 059-070): see projects/P10/OWNER_PACK_2026-12-13.md.
2. Relay (051, 055, 083-085): Cloudflare Worker deploy and the RELAY service binding. Owner-only steps; see the relay runbook in the same pack.
3. Branch protection on main (041): GitHub plan limit on a private repo; accepted limitation (DEC-P10-008).

## Next step for the release

- 1.0.8 (PR 46): test-only. The coordinator decided NOT to deploy it now; live 1.0.7 (deployment ee4493f1) stays. If it is ever deployed, the rollback target is ee4493f1, not f92efdc1.

## Not verified in this report

- Device behaviour on the owner's real phone and laptop.
- Relay behaviour (not deployed).
- Main branch: main (074c18d) now contains the live 1.0.7 code (commit 4a92930 is an ancestor of main). An earlier note said main had diverged; that was out of date. 1.0.8 (PR 46) is built from main at 074c18d, with no app code change.
