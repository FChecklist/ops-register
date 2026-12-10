# The 40 OPEN Sumeet rows, in dependency order (10 Dec 2026, model: Haiku 5.5 only)

Each row closes only under R74-RULING-03 (six conditions). Nothing here is built yet.

## Wave 1: status conflicts (feature may already exist; check, then fix text or re-prove)
R-40, R-80, R-81, R-82, R-90, EXC-ITEM-03, 04, 06, 10, 11, 12, 17, 18, 19, 22, 23, 27, 28
Action: read the code for each; if built, fix status text and re-prove; if not, keep OPEN and move to the right wave.

## Wave 2: not built, or built but not in DB
R-50 (dashboard, expanded), R-91 (cold-start fetch), R-92 (left/right sync), R-95 (billing milestones write UI), R-A6 (nanoid fix in veridian-ui-kit), R-C16 (CRR), R-B2 (demo gate TC-01..TC-90 twice)

## Wave 3: PROJEXA BOQ / scope / timeline / P&L chain (dependency order)
1. R-93 BOQ with 4 variables (base for the rest)
2. R-94 timelines and milestones as two things
3. R-96 scope of work (needs R-93)
4. R-97 change of scope (needs R-96)
5. R-98 BOQ changes from scope change (needs R-93, R-97)
6. R-99 combined change/billing/milestone/timeline analysis (needs R-94, R-95, R-98)
7. R-100 profit and loss (needs R-93, R-98, R-99)

## Wave 4: exception meta rows (only after the 28 checks they describe are closed)
EXC-ITEM-29, EXC-ITEM-30, EXC-ITEM-31

## Wave 5: owner actions (cannot be closed by code)
R-A1 demo admin password rotation; R-A2 leaked PAT rotation; R-A3 compliance-tracker repo visibility; R-A5 GPL/scraped code review; R-A7 veridian-ui-kit visibility.
Action: owner confirms each real-world action; record the evidence, not a claim.

## Data issues found in the closure audit
- R-30 cites a compliance-tracker test from the projexa repo; proof must run in the repo that holds the test.
- R-10 closure_commit_sha is a 8-char prefix; replace with the full SHA.
- R-32 fixed 10 Dec 2026: SHA 28cf473c -> 2ffff2dc (the commit that added the cited test files).

## Wave 1 result (10 Dec 2026, Haiku 5.5, read-only checks, no builds)
- Restored to CLOSED (17): R-80, R-81, R-82, R-90, EXC-ITEM-03, 04, 06, 10, 11, 12, 17, 18, 19, 22, 23, 27, 28. My earlier demotion matched lowercase "open" inside words such as "re-opened" and "open dispute", plus a stale PARTIAL note on R-90 that its own text says is outdated. Status text restored from the backup table.
- Still OPEN (1 of Wave 1): R-40. Its own status says END-TO-END BLOCKED BY INFRA: the Env-1 spec fails in every compliance-tracker CI run. Needs an infra fix, not a status edit.
- Live register after Wave 1: CLOSED 86, OPEN 23, NOT_TESTABLE 2 (total 111).
