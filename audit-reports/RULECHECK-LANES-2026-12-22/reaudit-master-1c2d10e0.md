# Re-audit of the 80 changed-file rows on corporate-tambola master 1c2d10e0 (23 Dec 2026)

## Result
| Lane | Rows | PASS | FAIL | NOT_VERIFIABLE |
|---|---|---|---|---|
| A | 69 | 56 | 8 | 5 |
| B | 11 | 3 | 7 | 1 |
| Total | 80 | 59 | 15 | 6 |

Row detail: reaudit-master-1c2d10e0.csv (same folder; claim text, verdict, evidence, reason).

## How it was done
- Auditor: a fresh session that had not built the code and had not seen any earlier verdict. It saw only the claim text, the done_when text and a list of files that might be relevant.
- Code read from a read-only snapshot of commit 1c2d10e0, with no network access and no builds.
- Checks run after the audit, by the registry session:
  - All 80 point IDs match the input, with no duplicates.
  - 73 of the 74 PASS and FAIL rows cite a file, and where a line is given the line exists in the snapshot.
  - REG-S0448 cites directories, not a file: it is a negative search ("no 100,000 string"). It needs a look before its PASS counts.
  - Three citations were opened by hand: REG-S0304 (New Delhi text found at line 54 of the terms page), REG-S0211 (demo-limit code at worker.ts line 1731), and REG-S0210 (config line 171 exists). The logic of each verdict was not re-judged.
  - No e-mail, 10-digit number or key pattern in the results file.

## Not verified
- Whether each PASS is right in logic. Only locations were checked, beyond the three rows above.
- Live behaviour, deploys, and anything outside the snapshot (the home, console and bingo repos, and the Bingo rules file).
- CI: master 1c2d10e0 has no check runs.

## FAIL rows (product findings against the owner's rules, on master)
- REG-S0209: console text uses "my" and "I".
- REG-S0299: tick boxes and agree checkboxes exist.
- REG-S0302: "Rs" is rendered as a voucher prefix in the console.
- REG-S0304: legal text names New Delhi, a city.
- REG-S0307: the prizes line reads "You give the prizes", and the required sentence is absent.
- REG-S0375: the Gold Claim button is not gated; no claim=1 flag exists.
- REG-S0309: brand colours in the new screens do not match the server list.
- REG-S0310: CLAIM_HOLD = 1 is set, contrary to the owner's claim pause (live D1 not checkable).
- REG-S0469 and REG-S0644 and REG-S1623: console text still says "I" and "my employees".
- REG-S0492: the front page has no language dropdown.
- REG-S1374: no "Rs 0, no payment needed" text on a demo.
- REG-S1116: the release says no "Rs", but the console still renders the Rs prefix.
- REG-S1123: commit ede2ee7 is not cited; the branch says built on 90b927b.

## NOT_VERIFIABLE rows (6)
- REG-S0213: the one-link rule comes from a memory file outside the snapshot.
- REG-S1120 and REG-S1128: home 2.6.2 and console 0.4.6 are in repos outside the snapshot.
- REG-S1151: home repo finding; home repo outside the snapshot.
- REG-S1694: the Bingo mode-2 rules are outside the snapshot.
- AUD-HSE-06: finding and audits outside the snapshot.

## What this does not change
- The tracker is not changed by this file. The 59 PASS rows could become AUDITED only after the owner approves a tracker update.
- The 15 FAIL rows stay OPEN.
- Owner decision needed (see the question in the chat summary).
