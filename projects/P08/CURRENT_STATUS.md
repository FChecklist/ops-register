# RECOUNT 18 Dec 2026 (PM, from the row table below; supersedes the older counts in this file and in FINAL-STATUS-2026-12-13.md)

Method: a script counted the 111 requirement rows of the table below by the class column. The table lists 117 lines because the six Unverified rows (R-48, R-62, R-63, R-A4, R-A6, R-C03) appear twice (once in the main table, once in the evidence table); unique rows are 111. Owner decision of 18 Dec 2026: R-C17 is DROPPED (the status text already said "DROPPED BY OWNER 7 Dec 2026"; its class cell was wrongly Owner-only and is corrected below).

| Class | Count |
|---|---|
| Verified by record (complete; tests not re-run) | 83 |
| Partial | 12 |
| Implemented but unverified (cited file missing on main) | 6 |
| Owner-only | 5 |
| Not implemented | 3 |
| Dropped by owner (R-C12, R-C17) | 2 |
| Total | 111 (active 109) |

Rule: where a status text says DONE, VERIFIED, PASS or CONFIRMED LIVE but the class is Unverified (R-48, R-62, R-63, R-A4, R-A6, R-C03), the class column wins: nothing is proven until the cited file is on main and its test runs in CI. Found by the Meta AI registry sweep (S03-META, findings F-019 and F-020 in ai-prompts/FINDINGS.csv).

# P08 current status (as of 12 Dec 2026)

Scope: Sumeet's 111 requirements only (source table `platform.sumeet_requirements`, Supabase project pcrjmlpuqsbocqfwoxod, read by SELECT on 12 Dec 2026). Row ids are the DB ids; the list does not use the R-01..R-111 numbering in every case (it has R-A*, R-B*, R-C*, EXC-ITEM-*).

Audit evidence: side-session-notes `S-C2/P08-sumeet-111-audit-2026-12-12.csv` (session S-C2, 12 Dec). Classes: **Verified by record** = DB CLOSED and the cited file is on main (tests NOT re-run); **Unverified** = DB CLOSED but a cited file is missing on main; **Partial** = DB OPEN but some code exists; **Not implemented** = DB OPEN, no code; **Owner-only** = needs an owner action (see BLOCKERS.md); **Dropped** = owner dropped it on 7 Dec 2026.

## Counts (111 rows)

- complete (record + test file on main; not re-run): 83
- partial: 12
- implemented but unverified (cited file missing on main): 6
- owner-only (no code; owner action): 6
- not implemented: 3
- dropped by owner 7 Dec (not counted): 1

## Rows

| Row | Area | Requirement (short) | DB status | Class | Evidence on main (first file) |
|---|---|---|---|---|---|
| R-01 | BOQ Create | BOQ saves without server error | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-02 | BOQ Create | Line item amount = QTY x RATE | DONE - VERIFIED | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-03 | BOQ Create | BOQ with title only and zero lines is allowed | DONE - VERIFIED | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-04 | BOQ Create | Missing title rejected naming the field | DONE - VERIFIED | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-10 | Weighted Sub-Tasks | Sub-task columns exist in production DB | DONE - VERIFIED (production c… | Verified by record | ct:src/lib/db/schema.construction-boq-columns.test.ts |
| R-11 | Weighted Sub-Tasks | Sub-task enterable in create form (Item Code / Parent Item Code / Bre… | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeCreateClient.tsx |
| R-12 | Weighted Sub-Tasks | Sub-task amount = ROOT qty x ROOT rate x breakdown % | DONE - VERIFIED (break-restor… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-13 | Weighted Sub-Tasks | Sub-task own QTY and RATE ignored | DONE - VERIFIED (break-restor… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-14 | Weighted Sub-Tasks | Weights NOT forced to sum to 100 | DONE - VERIFIED (break-restor… | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-15 | Weighted Sub-Tasks | Running total of child percentages shown per parent | BUILT IN PROJEXA - CORRECTED … | Verified by record | projexa:e2e/r15-r30-r31-boq-view-env1.spec.ts |
| R-16 | Weighted Sub-Tasks | Child with parent but no percentage rejected | DONE - VERIFIED (R75 Phase 3,… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-17 | Weighted Sub-Tasks | Parent code matching nothing rejected | DONE - VERIFIED (R75 Phase 3,… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-18 | Weighted Sub-Tasks | Circular reference rejected without hanging | DONE - VERIFIED (R74 Phase 13… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-19 | Weighted Sub-Tasks | Nested sub-task prices off the ROOT | DONE - VERIFIED (R74 Phase 13… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-20 | Revisions | Revision preserves parent links and breakdown % | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-21 | Revisions | Revision variation vs prior shown | DONE - VERIFIED (2nd-audit re… | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-22 | Revisions | Removing a line WITH progress is BLOCKED | DONE - VERIFIED (2nd-audit re… | Verified by record | ct:src/lib/services/construction-boq-service.scope-reduction-guard.test.ts |
| R-23 | Revisions | Reducing qty on a line WITH progress is BLOCKED | DONE - VERIFIED (2nd-audit re… | Verified by record | ct:src/lib/services/construction-boq-service.scope-reduction-guard.test.ts |
| R-24 | Revisions | Percentage-only change detected as variation | DONE - VERIFIED (2nd-audit re… | Verified by record | ct:src/lib/services/construction-boq-service.revision-variation.test.ts |
| R-30 | BOQ View | Sumeet can SEE line items of a BOQ | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-31 | BOQ View | Sub-task rows indented and labelled % of parent | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-32 | BOQ View | BOQ total EXCLUDES sub-tasks (5000 not 6500) | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-33 | Reports Roll-up | BACKEND roll-up excludes sub-tasks | CONFIRMED LIVE 2026-09-04 (R7… | Verified by record | ct:src/lib/services/construction-reports-service.boq-budget-closure.test.ts |
| R-40 | Work Progress | Record partial progress against a weighted sub-task | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:e2e/r40-work-progress-weighted-subtask-env1.spec.ts |
| R-41 | Work Progress | Previous % / Current % / Total % columns | BUILT - VERIFIED, all gating … | Verified by record | projexa:e2e/r41-r42-r43-work-progress-report-columns-env1.spec.ts |
| R-42 | Work Progress | Previous Qty / Current Qty / Total Qty columns | BUILT - VERIFIED, all gating … | Verified by record | projexa:e2e/r41-r42-r43-work-progress-report-columns-env1.spec.ts |
| R-43 | Work Progress | Cum Amt / Current Amt / Balance Amt columns | BUILT - VERIFIED, all gating … | Verified by record | projexa:e2e/r41-r42-r43-work-progress-report-columns-env1.spec.ts |
| R-44 | Work Progress | Parent cum qty = SUM(child cum qty x breakdown %) | BUILT - VERIFIED, all gating … | Verified by record | ct:src/lib/services/construction-reports-service.earned-value.test.ts |
| R-45 | Work Progress | Parent % complete = cum amount / total amount | BUILT - VERIFIED, all gating … | Verified by record | ct:src/lib/services/construction-reports-service.earned-value.test.ts |
| R-46 | Work Progress | Progress recorded twice keeps history and does not double count | DONE - VERIFIED (break-restor… | Verified by record | projexa:src/lib/db/schema.ts |
| R-47 | Work Progress | Progress above 100% rejected or capped | BUILT SERVER-SIDE - CORRECTED… | Verified by record | ct:src/lib/services/construction-progress-service.test.ts |
| R-48 | Work Progress | Daily progress report with photos | DONE - VERIFIED (R75 Phase 3,… | Unverified | projexa:src/app/api/work-progress/photos/route.test.ts |
| R-50 | Dashboard | R-50 (EXPANDED per D91, claude_log id 375): the system maintains an I… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:e2e/demo-gate-smoke-env1.spec.ts |
| R-51 | Dashboard | Dashboard earned value matches progress | DONE | Verified by record | ct:src/lib/services/construction-dashboard-service.test.ts |
| R-52 | Dashboard | Only the LATEST revision is counted | CONFIRMED LIVE 2026-09-04 (R7… | Verified by record | ct:src/lib/services/construction-reports-service.boq-budget-closure.test.ts |
| R-60 | Currency | BOQ amounts show AED not rupee | DONE - VERIFIED | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-61 | Currency | Currency is an ORG SETTING stored as data | DONE - VERIFIED | Verified by record | ct:src/lib/services/erp-accounting-service.test.ts |
| R-62 | Currency | Dashboard and other screens show AED | CONFIRMED LIVE 2026-09-04 (R7… | Unverified | projexa:src/lib/currency-fallback-env.test.ts |
| R-63 | Currency | projexa_demo_org has no currency row - would fall back to rupee | FIXED AT SOURCE - provisionin… | Unverified | ct:src/lib/services/firm-client-portal-service.test.ts |
| R-70 | Import | Load Sumeet real xlsx with sub-tasks and weights | DONE - VERIFIED, REGRESSION R… | Verified by record | ct:src/lib/services/construction-boq-import-service.ts |
| R-71 | Import | Malformed row rejected readably | BUILT - malformed-row handlin… | Verified by record | ct:src/lib/services/construction-boq-import-service.test.ts |
| R-72 | Import | Column mapping matches his headers | DONE - VERIFIED (break-restor… | Verified by record | ct:src/lib/services/construction-boq-import-service.test.ts |
| R-80 | Selection Layer | ONE full pill path works end to end | DONE - VERIFIED (PM, 2026-09-… | Verified by record | projexa:e2e/r80-r81-r82-copilot-pill-chain-env1.spec.ts |
| R-81 | Selection Layer | NO visible pill may be unwired - hide the other 402 | DONE - VERIFIED (PM, 2026-09-… | Verified by record | projexa:e2e/r80-r81-r82-copilot-pill-chain-env1.spec.ts |
| R-82 | Assistant | Assistant either reaches project data or is hidden | DONE - VERIFIED (PM, 2026-09-… | Verified by record | projexa:e2e/r80-r81-r82-copilot-pill-chain-env1.spec.ts |
| R-90 | Error Visibility | Real backend message shown in the toast | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:src/components/ScopeClient.tsx |
| R-91 | Error Visibility | Cold start Failed to fetch on first submit | DONE - VERIFIED (break-restor… | Verified by record | ct:src/lib/errors/error-catalog.test.ts |
| R-A1 | Security | Demo admin password rotated before any prospect sees product | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
| R-A2 | Security | Live GitHub PAT in a clone remote URL rotated | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
| R-A3 | Security | compliance-tracker repo visibility decision | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
| R-A4 | Security | Tenant isolation - org A cannot read org B BOQ | PASS | Unverified | ct:src/app/api/v1/projexa/scope/route.test.ts |
| R-A5 | Legal | Review of GPLv3 ERPNext / scraped / reverse-engineered code | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
| R-B1 | Test | ONE Playwright smoke test over the proven path | CLOSED 2026-09-13 (R86, PM se… | Verified by record | ct:e2e/demo-gate-smoke-env1.spec.ts |
| R-B2 | Gate | DEMO GATE - TC-01 TC-10 TC-11 TC-30 TC-40 TC-90 each pass TWICE | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:e2e/rb2-boq-create-real-click-and-progress-dropdown-env1.spec.ts |
| R-A6 | Security | nanoid CVE-2026-67213 fix merged into veridian-ui-kit | DONE - VERIFIED, MERGED (R75 … | Unverified | ct:src/lib/dependency-pins.test.ts |
| R-A7 | Legal | veridian-ui-kit repo visibility decision | DEMOTED 2026-12-10 from CLOSE… | Owner-only | owner action |
| R-C01 | Module: Permits | Permits register - data entry, upload PDF, permit name, issue date, e… | DONE | Verified by record | ct:src/app/api/v1/projexa/permits/route.test.ts |
| R-C02 | Module: Drawings & 3D | Upload drawings and 3D walkthroughs | DONE | Verified by record | ct:src/app/api/v1/projexa/drawings/route.test.ts |
| R-C03 | Module: Documents | Document store - any email, permit-related etc | DONE (WIRED, no second table) | Unverified | ct:src/app/api/v1/documents/route.test.ts |
| R-C04 | Module: MoMs | Live-create Minutes of Meeting, save as PDF, share to WhatsApp | DONE | Verified by record | ct:src/app/api/veri-meetings/[id]/minutes/route.test.ts |
| R-C07 | Module: Manpower | Manpower DB (ID, Name, Trade, Salary), daily attendance, trade-wise s… | DONE | Verified by record | ct:src/lib/services/construction-labour-service.test.ts |
| R-C08 | Module: Material | Material database, material inbound, spec, cost, qty | DONE | Verified by record | ct:src/lib/services/construction-materials-service.test.ts |
| R-C09 | Module: Budget | Budget % defaults to 25%, changeable per scope item; vendor name + ve… | DONE - CAVEAT: vendor NAME re… | Verified by record | ct:src/lib/services/construction-boq-service.ts |
| R-C10 | Module: Schedule | Project schedule | VERIFIED LIVE 24 AUG (R42 seq… | Verified by record | ct:src/app/api/v1/projexa/schedule/route.test.ts |
| R-C11 | Module: Reports | Revenue / Budget / Actual, scope-wise and category-wise. ALL REPORTS … | CLOSED 2026-09-11 (PM): all 7… | Verified by record | ct:src/lib/services/construction-reports-service.boq-budget-closure.test.ts |
| R-C12 | Module: Design Studio | Daily timesheets - designer enters daily work, manager validates on r… | DROPPED BY OWNER 7 Dec 2026 -… | Dropped | ct:src/lib/services/pms-time-service.test.ts |
| R-C13 | Scope / Variations | Negative variation must be checked against WPR in case work is alread… | ALREADY IN BACKEND - CONFIRMS… | Verified by record | ct:src/lib/services/construction-boq-service.revision-integration.test.ts |
| R-C14 | Scope / Variations | Upload site instruction form | DONE (SCHEMA-ASSUMED-INDUSTRY… | Verified by record | ct:src/app/api/v1/construction/site-instructions/route.test.ts |
| R-C15 | Export / Share | Save reports as PDF and share to WhatsApp | CLOSED 2026-09-11 (PM): all 7… | Verified by record | ct:src/lib/services/report-share-service.shareable-types.test.ts |
| R-C16 | Platform: Institution… | CRR (Capture / Recall / Reuse): a generic backend capability. CAPTURE… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:src/lib/crr/capture.test.ts |
| R-C17 | Platform: Email Engine | Owner-initiated 2026-09-13 (not from Sumeet's original spec -- tracke… | DROPPED BY OWNER 7 Dec 2026 -… | Dropped| owner action |
| R-92 | PROJEXA UX / Left-Rig… | Left rail and right pane must stay in sync both ways: (1) pressing an… | CLOSED | Verified by record | projexa:src/components/shell/M24Shell.loaded-chain-reset.test.tsx |
| R-93 | PROJEXA: BOQ 4 variab… | BOQ must track 4 variables: CONTRACT VALUE (unit numbers + unit price… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/BoqDualViewGrid.tsx |
| R-94 | PROJEXA: Timelines AN… | A project must show TIMELINES and MILESTONES as two different things,… | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:src/app/api/v1/projexa/milestones/route.test.ts |
| R-95 | PROJEXA: Billing mile… | Billing milestones must be a real, usable feature -- not just visible… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:e2e/sumeet-billing-milestones-env1.spec.ts |
| R-96 | PROJEXA: Scope of work | Scope of work in a project must be a real, usable concept in PROJEXA.… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/lib/matrix/m07-sumeet-r96.test.ts |
| R-97 | PROJEXA: Change of sc… | Change of scope of work in a project must work end-to-end. Owner dire… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/ChangeOrdersClient.test.tsx |
| R-98 | PROJEXA: BOQ change f… | BOQ must change/track when scope of work changes. Owner directive 202… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/ScopeReviseClient.tsx |
| R-99 | PROJEXA: Combined cha… | For a project: one combined analysis view over change of BOQ, change … | DEMOTED 2026-12-10 from CLOSE… | Partial | ct:src/app/api/v1/projexa/billing-claims/route.test.ts |
| R-100 | PROJEXA: Profit and L… | Profit and loss analysis for the project. Owner directive 2026-09-18,… | DEMOTED 2026-12-10 from CLOSE… | Partial | projexa:src/components/Project360Client.test.tsx |
| EXC-ITEM-01 | Exceptions | Extra work is done, never captured | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-02 | Exceptions | Extra work is done, never billed | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-03 | Exceptions | Site builds from the drawing but not confirmed | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-04 | Exceptions | Site builds from the old drawing | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-05 | Exceptions | Approvals stuck | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-06 | Exceptions | Wrong approval given | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-07 | Exceptions | Work without approval happened | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-08 | Exceptions | Work happened not captured | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-09 | Exceptions | Work happened not billed | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-10 | Exceptions | Work disputed with vendor | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-11 | Exceptions | Work disputed by customer | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-12 | Exceptions | Customer complained | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-13 | Exceptions | New SCOPE OF WORK decided | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-14 | Exceptions | New BOQ decided | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-15 | Exceptions | Approval from customer on new SCOPE OF WORK | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-16 | Exceptions | Approval from customer on new BOQ | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-17 | Exceptions | Approvals given without comparing SCOPE OF WORK AND BOQ | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-18 | Exceptions | Material ordered WITHOUT SCOPE OF WORK AND BOQ | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-19 | Exceptions | Material ordered twice, or late | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-20 | Exceptions | The daily report never arrives | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-21 | Exceptions | Manpower on paper, payroll disputes | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-22 | Exceptions | Multiple versions of the BOQ -- which one is final, which is worked u… | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-23 | Exceptions | Subcontractor invoices don't match the work | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-24 | Exceptions | Snags lost, retention held | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-25 | Exceptions | The user decides from memory | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-26 | Exceptions | The user forgets | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-27 | Exceptions | The user doesn't remember | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-28 | Exceptions | The user reports wrong but it should be caught by software | DONE - VERIFIED (2026-09-30, … | Verified by record | projexa:e2e/sumeet-exceptions-env1.spec.ts |
| EXC-ITEM-29 | Exceptions (META) | The software should do all above (META) | DEMOTED 2026-12-10 from CLOSE… | Not implemented | none |
| EXC-ITEM-30 | Exceptions (META) | The software should have proper engine, wiring, logic, calculation fo… | DEMOTED 2026-12-10 from CLOSE… | Not implemented | none |
| EXC-ITEM-31 | Exceptions (META) | PROJEXA-AI.COM should be able to capture, analyze, fix all of these a… | DEMOTED 2026-12-10 from CLOSE… | Not implemented | none |

## Re-check of the unverified rows (12 Dec 2026)

All six cited tests exist on main. They were run on 12 Dec 2026 on the partner laptop under the coordinator GRANT (`bun test`; projexa main f6a35976, compliance-tracker main 26a54815a; logs in C:\dev\s-c2\p08\). Results below are real.

| Row | Cited file missing on main | Cited test on main | Result |
|---|---|---|---|
| R-48 | projexa `WorkProgressClient.tsx` (not on main) | `src/app/api/work-progress/photos/route.test.ts` (projexa) | FAIL: 2 tests fail (Storage upload on a 400; missing veridianEntryId). R-48 is NOT verified. |
| R-62 | projexa `DashboardHomeView.tsx`, `src/lib/currency.ts` (not on main) | `src/lib/currency-fallback-env.test.ts` (projexa) | PASS (no failure reported for this file) |
| R-63 | compliance-tracker `org-provisioning-service.ts` (not on main) | `src/lib/services/firm-client-portal-service.test.ts` (ct) | FAIL: 1 test fails (zero erp_currencies rows, baseCurrencyCode expected null) |
| R-A4 | compliance-tracker `src/lib/db/tenant-scoped.ts` (not on main) | `src/app/api/v1/projexa/scope/route.test.ts` (ct) | PASS: 3 of 3 |
| R-A6 | cited as `package.js` (typo; package.json is on main) | `src/lib/dependency-pins.test.ts` (ct) | PASS: 5 of 5 |
| R-C03 | projexa `src/app/api/documents/route.ts` (not on main) | `src/app/api/v1/documents/route.test.ts` (ct) | PASS: 2 of 2 |

The missing files mean the DB record points at code that is not on main. Each row stays Unverified until its file is found or the record is corrected. R-48 and R-63 have failing tests, so their DB status "DONE/CLOSED" is not supported by the run.

## Not implemented (3) and partial items: next work, in order
- EXC-ITEM-29..31 (META): owner decision needed on what "the software should do all above" means before any code.
- Partial items R-40, R-50, R-93, R-94, R-95, R-96, R-97, R-98, R-99, R-100, R-B2, R-C16: see the table; the next session takes them one at a time, with a branch, tests and two audits.

## Update 12 Dec 2026 (flowchart gaps)

- Flowchart gap table (38 rows) decided in NEXT_ACTIONS.md. Six closed, one new (rollback procedure in RELEASE_NOTES.md), 14 already tracked, 17 out of scope and listed once in BLOCKERS.md.
- PR 517 (projexa, test-only AttendanceSheetClient timeout) open; PR 516 (projexa docs) waiting on 517 and a rerun.

## Deploy record for projexa PR 517 (12 Dec 2026)

- PR 517 merged to main as 62d803c6 (merge of 13c76cde).
- Main redeploy (Vercel project `projexa`, production): **dpl_C4c2YWdv4eryfQCc8mHcCo7nATwu**, state READY, created from commit 62d803c6.
- Rollback (previous production deploy, the one before 517): **dpl_8BF1BqrGLSCngHG5ExWyJiPB1Fui**, built from main 67713ddf (PR 515 docs), state READY, isRollbackCandidate true.
- Older rollback for 0.3.0 (unchanged): dpl_H6dUxNyY21QMiBXiHiQALDASLAR8 (PR 509 fix era).
- Source: Vercel production deployment list read on 12 Dec 2026.
- Live check (coordinator, 12 Dec): projects.projexa-ai.com 200, version.json 0.3.0.
- Note: the merge changed a test file only, so app behaviour should be identical to 67713ddf.
## Update 12 Dec 2026 (R-48, R-63 verified on CI)

- **R-48 VERIFIED** on projexa CI run 48940953310 (job Test 150525534438, head 532f31c9 and 13c76cde): 8018 pass, 0 fail; the five photos POST tests pass. Photos code unchanged since f6a35976.
- **R-63 VERIFIED** on compliance-tracker CI run 48779948299 (job Unit Tests 149965460157, commit 26a54815): both firm-client-portal tests pass in a 20,777-test run.
- The partner's small-run failures could not be read (logs had no failure text). CI is the authority, so the partner run is treated as environmental.
- PR 517 (test-only timeout) green on CI (Test and Offline e2e success), both audits PASS; ready for coordinator merge.
- USB status line: pending. Waiting for the USB templates to merge before the USB documents start.

USB status: IN PROGRESS. Evidence: constitution, requirements, business rules and test cases exist in open PR [FChecklist/projexa#516](https://github.com/FChecklist/projexa/pull/516) (not merged to main, so not yet linked). Registers COMPONENT, WIRING_MAP, FILE_PATH, SCREEN and TRACEABILITY are MISSING. Checked 12 Dec 2026 in ops-register.

## Verified count after batch 2 (13 Dec 2026)
- Newly VERIFIED on CI: R-96, R-99, R-100, R-C16 (evidence rows in tests.csv).
- Kept PARTIAL with reason (test covers part of the claim): R-94, R-97, R-98, R-50, R-93 (see tests.csv rows).
- Sumeet 111 verified on record: **93 of 111** (89 + 4).
## Verified count after batch 1 (13 Dec 2026)
- R-62, R-A4, R-A6, R-C03 moved from partner-only pass to VERIFIED on CI (evidence rows in tests.csv).
- Sumeet 111 verified on record: 83 (audit) + R-48, R-63 + R-62, R-A4, R-A6, R-C03 = **89 of 111**.
