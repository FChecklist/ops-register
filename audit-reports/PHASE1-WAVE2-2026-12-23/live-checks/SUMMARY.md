# Wave 2: read-only live checks of 333 owner-only rows (23 Dec 2026)

Why: 333 of the 647 rows classed owner-only on 22 Dec are live-page or deploy checks. A public read-only GET can settle some of them: no sign-in, no form, no payment route, no cookie or token. Three independent Opus sessions checked them with plain GETs, claim text only, and marked everything else NOT_VERIFIABLE.

## Results
| Batch | Rows | PASS | FAIL | NOT_VERIFIABLE |
|---|---|---|---|---|
| L1 | 111 | 12 | 4 | 95 |
| L2 | 111 | 12 | 0 | 99 |
| L3 | 111 | 2 | 3 | 106 |
| Total | 333 | 26 | 7 | 300 |

Row detail: live-check-results.csv (claim, verdict, evidence with the URL and date, reason, and how the row was read).

## How the verdicts were read
- A state claim ("live version", "page says X"): PASS means it is true on live today.
- A finding claim ("F1 (HIGH): the pages dead-end"): the claim describes the defect, so FAIL means the defect is gone. Three rows read this way are resolved: REG-S1141, REG-S1144, REG-S1147.
- Rows I checked by hand against their claim before this PR: all 33 PASS and FAIL rows.

## Tracker change in this PR (status only)
- 27 rows OPEN to AUDITED: 24 live-state PASS rows plus 3 resolved findings.
- 6 rows stay OPEN, each with a real reason:
  - REG-S0652: live home page: the 139 mark has `lang=hi` but no `translate=no` or `notranslate` (the Gate B rule). Real defect.
  - REG-S0556: Bingo live footer shows the version but has no `/changes` link. Real gap.
  - REG-S0650: the row names old prices (2,872 / 4,872 / 7,882); live home shows 2,399 / 3,499 / 4,699 / 5,899 / 7,099. The row looks superseded by later pricing; the owner decides.
  - P1-PAYFIX1: console live is 0.4.17; PAY-FIX-1 (0.4.18) is not deployed. Waiting for merge and deploy.
  - REG-S0959 and REG-S1153: `tambola.corporatetambola.com` does not exist in DNS. The finding still holds; owner decides: add the name or remove the links.
- Counts after merge: OPEN 992, AUDITED 447, PARKED 71, DONE 2, EXCLUDED 16 (total 1,528).

## Live facts worth knowing (read 23 Dec 2026)
- Moneypenny `/health` shows ok true, rail ok true, fx fresh. The earlier stale-FX item is no longer true.
- Live versions: console 0.4.17, home 2.6.6, bingo 1.8.12, housie 1.17.16, luckydraw 1.6.10.

## Not verified
- 300 rows still need a signed-in session, a game played live, a payment, an owner test login, a phone, or a private record.
- Most NOT_VERIFIABLE reasons are one standard sentence; a sample of 16 looked right, but each was not re-read.
- A live reading is only true for 23 Dec 2026.
