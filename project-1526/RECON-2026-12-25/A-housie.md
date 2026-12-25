# A-housie: merged code against open points

122 rows. Code: corporate-tambola master (1.17.25, shallow clone, not deployed per CHANGELOG). Static reading only; no tests run, no live checks. Named tests were located, not executed.

## Verdicts

| Verdict | Count |
|---|---|
| BUILT | 24 |
| PARTLY | 38 |
| NOT_BUILT | 18 |
| CANNOT_CHECK | 42 |

## Needs

| Needs | Count |
|---|---|
| CODE | 21 |
| AUDIT | 8 |
| LIVE_TEST | 28 |
| OWNER | 45 |
| NONE | 20 |

## Top 10 gaps

1. **REG-S0234 / S0951**: Payment switches are "1" in both repos (tambola pages/wrangler.toml:26, console wrangler.toml:19) although the rule says OFF until the owner tests; the next deploy carries them.
2. **REG-S0323**: The console prize step always saves ties:"share" (zc-flow-prizes.js:63), overriding the "next" default.
3. **REG-S0313 / AUD-HSE-02**: Report mail says nobody can change a winner (lifecycle.ts:371) while organizer/Host override exists.
4. **REG-S1348**: Report PDF still lists every participant and the invite tree (report-layout.ts:157).
5. **REG-S0181 / S1227 / S1715**: No paid game proven end to end on live; code is merged but 1.17.25 is not deployed.
6. **REG-S0961**: Console game pack lacks the tambola pack changes; re-vendoring would undo them.
7. **REG-S0293**: No who-played chain (ID, how admitted, approver) kept for 365 days.
8. **REG-S0303**: No 139 mark found in the report PDF.
9. **REG-S1373**: Demo limit is per organizer only, no per-IP limit.
10. **AUD-HSE-03 / 04**: PR 78 still had a wrong body and no CI at the 23 Dec re-check.

## Limits

- Evidence paths are shortened inside a repo where clear (for example `zc.js` is in corporate-tambola/apps/web/public).
- Merge-history and commit-count rows cannot be verified from a shallow clone.
- Private 21 Dec audit text was not available for the AUD-HSE rows.
- Some verdicts lean on the 23 Dec audit records in ops-register (AUD-HSE-03/04).
