# P02 component register: infisuite mail and Excel tracker (KAM outreach)

Priority P02 (owner list, 11 Dec 2026). Date: 12 Dec 2026. Sender: the infisuite account recorded in [PROJECT_PROFILE.md](PROJECT_PROFILE.md) (not repeated here).
Evidence sources: [PROJECT_PROFILE.md](PROJECT_PROFILE.md), [CURRENT_STATUS.md](CURRENT_STATUS.md), [BLOCKERS.md](BLOCKERS.md), [NEXT_ACTIONS.md](NEXT_ACTIONS.md), [priority audit 10 Dec](C:/ct/ops-register/audit-reports/2026-12-10/priority-audit-1-2-3-4-12.md), [CL-MARKETING.csv](C:/ct/ops-register/checklists/CL-MARKETING.csv) row CL-MARKETING-14, [REG-REPOS.csv](C:/ct/ops-register/checklists/REG-REPOS.csv), [PROJECTS.json](C:/ct/ops-register/PROJECTS.json), [tests.csv](C:/ct/ops-register/tests.csv) and [releases.csv](C:/ct/ops-register/releases.csv) (no P02 or infisuite rows found).
Read-only note: no mail account opened or changed, no mail sent, no tracker file opened in this pass, no tests or builds run, nothing committed or pushed.

## Summary

| ID | Name | Status | Evidence path |
|---|---|---|---|
| 01 | Product definition and requirements | IN PROGRESS | [PROJECT_PROFILE.md](PROJECT_PROFILE.md) |
| 02 | System architecture | NOT APPLICABLE | none; manual flow, see wiring section |
| 03 | Version control and change management | NOT APPLICABLE | [VERSION_HISTORY.md](VERSION_HISTORY.md), [RELEASE_NOTES.md](RELEASE_NOTES.md) |
| 04 | Database architecture | BLOCKED | tracker file location (access required), [BLOCKERS.md](BLOCKERS.md) item 4 |
| 05 | Database rules and constraints | NOT STARTED | no rules recorded for the tracker |
| 06 | Data models and relationships | IMPLEMENTED - NOT VERIFIED | [priority audit 10 Dec](C:/ct/ops-register/audit-reports/2026-12-10/priority-audit-1-2-3-4-12.md) (P2 section) |
| 07 | File management and storage | BLOCKED | OneDrive tracker path in audit, not reachable here |
| 08 | File paths and dependencies | IMPLEMENTED - NOT VERIFIED | audit P2 section; Power Automate dependency not checked |
| 09 | Input specifications | NOT STARTED | none written |
| 10 | Input validation | NOT STARTED | manual pre-marking only (64 duplicates, 1 invalid) |
| 11 | Authentication, authorization, access control | BLOCKED | [BLOCKERS.md](BLOCKERS.md) item 3 (mail connector access each session) |
| 12 | Output specifications | NOT STARTED | summary categories only, [NEXT_ACTIONS.md](NEXT_ACTIONS.md) step 2 |
| 13 | Processing logic | BLOCKED | flow A and flow B, state not verifiable from registry |
| 14 | Business logic | IN PROGRESS | [CL-MARKETING.csv](C:/ct/ops-register/checklists/CL-MARKETING.csv) CL-MARKETING-14 |
| 15 | Business rules | IMPLEMENTED - NOT VERIFIED | CL-MARKETING-14: KAM never counted in product reports |
| 16 | Conditional scenarios | NOT STARTED | bounce and reply handling not documented |
| 17 | Workflow orchestration | BLOCKED | flow run history not checked (owner) |
| 18 | Calculations and decision logic | NOT APPLICABLE | counts only, no calculation code |
| 19 | Reports and analytics | NOT STARTED | no P2 summary built |
| 20 | In-app and system notifications | NOT APPLICABLE | no app; Outlook is the surface |
| 21 | Email integration | BLOCKED | Outlook account, connector not available to this session |
| 22 | SMS and messaging integration | NOT APPLICABLE | none |
| 23 | External APIs, webhooks, payments | NOT APPLICABLE | none in registry; Power Automate covered by 13 and 21 |
| 24 | Frontend UI/UX | NOT APPLICABLE | Excel and Outlook are the interface |

Counts: VERIFIED COMPLETE 0; IMPLEMENTED - NOT VERIFIED 3; IN PROGRESS 2; NOT STARTED 6; BLOCKED 6; FAILED 0; NOT APPLICABLE 7. Total 24.

Note on status values: the standard allows only the seven status words. Where the brief said "UNKNOWN", the status used is BLOCKED (access missing) or NOT STARTED (no evidence), and the evidence column says what is unknown.

## Components

### 01 Product definition and requirements
- Unique ID: P02-01
- Purpose: mail triage, summaries, tracker updates, and reply drafts for the infisuite mailbox.
- Business objective: keep KAM outreach replies visible and the tracker current; drafts only, never send.
- Functionality: read and summarise mail by priority (Hot Lead, Urgent Action, Follow-up, Noise); update tracker; draft replies.
- Inputs: mailbox threads; tracker rows.
- Outputs: summaries; tracker edits; drafts (none sent).
- Business logic: see 14.
- Rules and restrictions: never send without a per-send owner yes; KAM never in product reports.
- Dependencies: 21, 07.
- Database dependencies: none; tracker is a workbook.
- Source code file paths: none.
- API dependencies: none recorded.
- Security requirements: owner-only access; no secrets in registry.
- Error scenarios: mail connector missing; tracker path missing; mailbox spelling unconfirmed (BLOCKERS item 2).
- Test cases: none written.
- Actual implementation status: IN PROGRESS (scope written; owner items open).
- Version history: none (no version rows).

### 02 System architecture
- Unique ID: P02-02
- Purpose: describe the components and how they connect.
- Business objective: none beyond documentation.
- Functionality: none in code; Outlook, Excel workbook, Power Automate flows (per audit).
- Inputs / outputs: see wiring section.
- Business logic / rules: none written.
- Dependencies: Outlook desktop, Excel on OneDrive, Power Automate.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none recorded.
- Security requirements: not documented.
- Error scenarios: not documented.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE (no code; manual and low-code flow only).
- Version history: none.

### 03 Version control and change management
- Unique ID: P02-03
- Purpose: record changes to the tracker.
- Business objective: audit trail of tracker changes.
- Functionality: changes are to be logged in the operations change register (named in [RELEASE_NOTES.md](RELEASE_NOTES.md)); that file was not checked in this pass.
- Inputs / outputs: change entries.
- Business logic / rules: none beyond that.
- Dependencies: operations change register.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none recorded.
- Error scenarios: none recorded.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE (no versioned product; no version rows in [VERSIONS.csv](C:/ct/ops-register/VERSIONS.csv) or version-history).
- Version history: none.

### 04 Database architecture
- Unique ID: P02-04
- Purpose: the tracker workbook is the only data store.
- Business objective: one list of KAM contacts and outcomes.
- Functionality: sheets KAM, Message, Copilot prompts (per audit).
- Inputs / outputs: contact rows; sent, bounce, reply flags.
- Business logic / rules: see 15.
- Dependencies: 07.
- Database dependencies: none (no database).
- Source code file paths: none.
- API dependencies: none.
- Security requirements: OneDrive sharing not checked.
- Error scenarios: file missing or moved; locked file.
- Test cases: none.
- Actual implementation status: BLOCKED (file location and access required; [BLOCKERS.md](BLOCKERS.md) item 4).
- Version history: none.

### 05 Database rules and constraints
- Unique ID: P02-05
- Purpose: keep the tracker clean.
- Business objective: no duplicate or invalid sends.
- Functionality: none automated; duplicates and invalid address were marked "not sent" by hand (audit).
- Inputs / outputs: none automated.
- Business logic / rules: 6-month one-mail rule is in [BOSS-PROMPT.md](C:/ct/ops-register/BOSS-PROMPT.md) for marketing; whether it applies to KAM is not recorded.
- Dependencies: 04.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none recorded.
- Error scenarios: duplicates; invalid addresses.
- Test cases: none.
- Actual implementation status: NOT STARTED (no written constraints).
- Version history: none.

### 06 Data models and relationships
- Unique ID: P02-06
- Purpose: contact row model.
- Business objective: one row per contact.
- Functionality: KAM sheet 853 rows; 788 first mails marked sent; 92 bounced; 18 replies marked yes; 770 no; 0 second emails; 64 duplicates and 1 invalid pre-marked not sent (audit, 10 Dec).
- Inputs / outputs: row fields as above.
- Business logic / rules: see 15.
- Dependencies: 04.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: contact data is personal; keep out of registry.
- Error scenarios: count mismatch (see Reconciliation below).
- Test cases: none.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (counts read once on 10 Dec; not re-read).
- Version history: none.

### 07 File management and storage
- Unique ID: P02-07
- Purpose: store and back up the tracker.
- Business objective: tracker is not lost.
- Functionality: OneDrive folder "Daily Outreach" holds KAM-Outreach.xlsx (path in audit).
- Inputs / outputs: file.
- Business logic / rules: none recorded.
- Dependencies: OneDrive sync.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: OneDrive sharing settings not checked.
- Error scenarios: sync conflicts; file moved.
- Test cases: none.
- Actual implementation status: BLOCKED (not reachable from this session).
- Version history: none.

### 08 File paths and dependencies
- Unique ID: P02-08
- Purpose: map the file and flow dependencies.
- Business objective: know what breaks if a file moves.
- Functionality: tracker path (audit); flows named in memory note outlook-copilot-daily-outreach (not opened here).
- Inputs / outputs: none.
- Business logic / rules: none.
- Dependencies: 04, 07, 13.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: Power Automate connectors (not verified).
- Security requirements: none recorded.
- Error scenarios: broken flow path.
- Test cases: none.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (paths recorded once; flows not checked).
- Version history: none.

### 09 Input specifications
- Unique ID: P02-09
- Purpose: define what the flow reads.
- Business objective: consistent input.
- Functionality: none written.
- Inputs: contact rows; incoming replies and bounces.
- Outputs: none.
- Business logic / rules: none.
- Dependencies: 06, 21.
- Database dependencies: 04.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: malformed rows.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### 10 Input validation
- Unique ID: P02-10
- Purpose: block bad addresses and duplicates before send.
- Business objective: avoid bounces and double sends.
- Functionality: manual only.
- Inputs: contact rows.
- Outputs: "not sent" marks.
- Business logic / rules: 6-month rule (see 05).
- Dependencies: 04.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: invalid address sent; duplicate sent.
- Test cases: none.
- Actual implementation status: NOT STARTED (no automated check).
- Version history: none.

### 11 Authentication, authorization and access control
- Unique ID: P02-11
- Purpose: restrict mail and tracker to the owner.
- Business objective: no unauthorised sends.
- Functionality: mail connector needs access each session.
- Inputs / outputs: credentials (not recorded).
- Business logic / rules: sending needs owner yes per send.
- Dependencies: 21, 07.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: mail connector (not available to this session).
- Security requirements: no credentials in registry.
- Error scenarios: session lacks access.
- Test cases: none.
- Actual implementation status: BLOCKED ([BLOCKERS.md](BLOCKERS.md) item 3).
- Version history: none.

### 12 Output specifications
- Unique ID: P02-12
- Purpose: define the summary and draft outputs.
- Business objective: quick owner review.
- Functionality: categories defined in [NEXT_ACTIONS.md](NEXT_ACTIONS.md); no output template.
- Inputs: 13 output.
- Outputs: summary by priority; drafts (none sent).
- Business logic / rules: drafts only.
- Dependencies: 13, 19.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: no personal data in shared summaries.
- Error scenarios: none recorded.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### 13 Processing logic
- Unique ID: P02-13
- Purpose: send and record KAM mails and replies.
- Business objective: daily first-touch outreach.
- Functionality: flow A sends up to 100 mails a day from 05:00 IST; flow B writes replies and bounces to the sheet (per audit, from memory note).
- Inputs: sheet rows.
- Outputs: sent mails; sheet updates.
- Business logic / rules: see 14, 15.
- Dependencies: 21, 04, 17.
- Database dependencies: 04.
- Source code file paths: none in registry.
- API dependencies: Power Automate.
- Security requirements: owner account only.
- Error scenarios: flow off; mail stopped (caller reports from 1 Dec 16:15; not found in files read).
- Test cases: none.
- Actual implementation status: BLOCKED (flow state not verifiable from this laptop).
- Version history: none.

### 14 Business logic
- Unique ID: P02-14
- Purpose: KAM outreach is separate work.
- Business objective: outreach to prospects without mixing into product numbers.
- Functionality: rule recorded in CL-MARKETING-14.
- Inputs / outputs: none code-level.
- Business logic / rules: 15.
- Dependencies: 13.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: KAM counted in product report.
- Test cases: none.
- Actual implementation status: IN PROGRESS (rule recorded; no check that reports exclude KAM).
- Version history: none.

### 15 Business rules
- Unique ID: P02-15
- Purpose: fixed owner rules.
- Business objective: correct reporting and sending.
- Functionality: KAM separate from all products; no KAM lines in product reports; a second mail needs an owner yes.
- Inputs / outputs: none.
- Business logic / rules: as written in CL-MARKETING-14 and [NEXT_ACTIONS.md](NEXT_ACTIONS.md).
- Dependencies: 14.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: rule breach.
- Test cases: none.
- Actual implementation status: IMPLEMENTED - NOT VERIFIED (rules recorded; not tested against reports).
- Version history: none.

### 16 Conditional scenarios
- Unique ID: P02-16
- Purpose: handle bounce, reply, no reply.
- Business objective: correct follow-up.
- Functionality: flow B writes bounces and replies (audit); scenario list not written.
- Inputs: bounce and reply mail.
- Outputs: sheet flags.
- Business logic / rules: none written.
- Dependencies: 13.
- Database dependencies: 04.
- Source code file paths: none.
- API dependencies: Power Automate.
- Security requirements: none.
- Error scenarios: missed reply.
- Test cases: none.
- Actual implementation status: NOT STARTED (no scenario list).
- Version history: none.

### 17 Workflow orchestration
- Unique ID: P02-17
- Purpose: run order of flow A and flow B.
- Business objective: daily run without gaps.
- Functionality: schedule 05:00 IST (flow A); flow state reported on, owner to check run history (caller).
- Inputs / outputs: run history.
- Business logic / rules: none.
- Dependencies: 13, 21.
- Database dependencies: 04.
- Source code file paths: none.
- API dependencies: Power Automate.
- Security requirements: none.
- Error scenarios: flow stopped; silent failure.
- Test cases: none.
- Actual implementation status: BLOCKED (owner run-history check outstanding).
- Version history: none.

### 18 Calculations and decision logic
- Unique ID: P02-18
- Purpose: none beyond counts.
- Business objective: none.
- Functionality: counts in audit (788, 92, 18, 770).
- Inputs / outputs: sheet counts.
- Business logic / rules: none.
- Dependencies: 06.
- Database dependencies: 04.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: count mismatch.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE (no calculation code).
- Version history: none.

### 19 Reports and analytics
- Unique ID: P02-19
- Purpose: summary of mail and tracker.
- Business objective: daily owner view.
- Functionality: none built.
- Inputs: 06.
- Outputs: none.
- Business logic / rules: 15.
- Dependencies: 12.
- Database dependencies: 04.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT STARTED.
- Version history: none.

### 20 In-app and system notifications
- Unique ID: P02-20
- Purpose: alert owner on flow failure.
- Business objective: none recorded.
- Functionality: none recorded.
- Inputs / outputs: none.
- Business logic / rules: none.
- Dependencies: 17.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE (no app; relies on Outlook and flow history).
- Version history: none.

### 21 Email integration
- Unique ID: P02-21
- Purpose: send KAM mail and read replies.
- Business objective: outreach and reply capture.
- Functionality: Outlook desktop account; connector not available to this session (audit).
- Inputs: inbox.
- Outputs: sent mail.
- Business logic / rules: 15.
- Dependencies: 11, 13.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: Outlook and Power Automate (not verified).
- Security requirements: owner yes per send.
- Error scenarios: mail stopped; mailbox spelling unconfirmed.
- Test cases: none.
- Actual implementation status: BLOCKED.
- Version history: none.

### 22 SMS and messaging integration
- Unique ID: P02-22
- Purpose: none.
- Business objective: none.
- Functionality: none.
- Inputs / outputs: none.
- Business logic / rules: none.
- Dependencies: none.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE.
- Version history: none.

### 23 External APIs, webhooks and payment integrations
- Unique ID: P02-23
- Purpose: none beyond Power Automate.
- Business objective: none.
- Functionality: no webhook or payment in registry.
- Inputs / outputs: none.
- Business logic / rules: none.
- Dependencies: 13.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: Power Automate (covered in 13).
- Security requirements: none.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE.
- Version history: none.

### 24 Frontend UI/UX
- Unique ID: P02-24
- Purpose: none beyond Excel and Outlook.
- Business objective: none.
- Functionality: none written.
- Inputs / outputs: none.
- Business logic / rules: none.
- Dependencies: 04, 21.
- Database dependencies: none.
- Source code file paths: none.
- API dependencies: none.
- Security requirements: none.
- Error scenarios: none.
- Test cases: none.
- Actual implementation status: NOT APPLICABLE.
- Version history: none.

## Cross-layer checks

- Security: owner-only mail access; no secrets recorded here. Status BLOCKED (access not verified this session).
- Testing: no P02 rows in [tests.csv](C:/ct/ops-register/tests.csv) or [releases.csv](C:/ct/ops-register/releases.csv). Status NOT STARTED.
- Monitoring: flow run history not checked. Status BLOCKED.
- Backup and recovery: tracker backup and OneDrive version history not checked. Status BLOCKED.

## Wiring and manual flow

No application code exists for P02. The wiring is manual or low-code:

1. Owner (or flow A) selects contacts from the KAM sheet not yet sent; flow A sends up to 100 mails a day from 05:00 IST (per audit).
2. Replies and bounces land in the Outlook inbox; flow B writes them back to the KAM sheet (per audit).
3. Owner reads summaries by priority (Hot Lead, Urgent Action, Follow-up, Noise), drafts replies, and gives a per-send yes.
4. Owner marks tracker rows by hand where needed (duplicates, invalid addresses).

Gaps found in the wiring:

- Unconnected components: 12 and 19 (no summary built); 16 (no scenario list).
- Missing connections: flow state (13, 17) not verified; mail connector (21) not available to this session.
- Duplicate logic: send rules appear in both CL-MARKETING-14 and the marketing prompt; not reconciled.
- Broken dependencies: no project code (PROJECTS.json has no P02 or infisuite entry); the repo FChecklist/infisuite-reverse-engineering holds documentation about a third-party system, not this flow.
- Unused functions: none found.
- Orphaned tables: none; the tracker is a workbook.
- Unused endpoints: none.
- Missing tests: no test for flow A, flow B, or the rules in 15.

## Reconciliation items

- Tracker row count: the audit counts 853 KAM rows, 788 first mails marked sent. The plan and brief say 788 rows. Likely the 788 is the sent count, not the row count. Not reconciled.
- Sent Items in Outlook: not counted (P2 plan step 26). Not reconciled.
- Caller-supplied facts (KAM mails stopped 1 Dec 16:15; last SEND_ENABLED check 4 Dec 06:59 UTC; SESSIONS-24H plan) were not found in the registry files read here. Not verified.

## Verified status in plain English

- The P2 work is manual plus Outlook and Power Automate, with an Excel tracker. No code exists.
- The project has no registered code yet. The owner must confirm it.
- On 10 Dec the laptop audit read the tracker once: 853 rows, 788 first mails marked sent, 92 bounced, 18 replies, 0 second emails.
- The flows were not checked. Whether mail is still going out is unknown from the files here.
- Mail stopped on 1 Dec according to the brief; this is not confirmed in any file read.
- Source check 12 Dec 2026: the only written source is the S-A handoff on branch status/S-A-2026-12-11 (HANDOFF-S-A.md), which records "KAM sends stopped 1 Dec 16:15 (Outlook)" and the SEND_ENABLED secret deletion at 09:50 IST on 11 Dec. These are one agent's notes, not logs. Status: UNKNOWN until the owner checks Outlook Sent Items and run history.
- Nothing has been sent in this pass.
- No P2 tests or releases are recorded.
- The owner must: confirm the project code, confirm the mailbox spelling, give tracker access, and check flow run history.
- Every send needs a separate owner yes.
- Status: nothing is VERIFIED COMPLETE.

## Template reconciliation (12 Dec 2026)
Compared with templates/COMPONENT_REGISTER_TEMPLATE.md on master. Material differences, not yet converted:
- Component IDs: the template wants PROJ-C01 to C24 in one 24-row table; this register uses USB component numbers 01 to 24 in sections.
- Field set: the template's 17 fields (owner role, input/output IDs, business rule IDs, screen IDs, file paths, test case IDs, evidence, last verified date) differ from this register's 17 fields (purpose, objective, functionality, etc.). Missing here: owner role, screen IDs, test case IDs, last verified date.
- Target location: the template says docs/technical/COMPONENT_REGISTER.md in the product repo; this copy is in the registry.
Conversion to the template layout is a follow-up; no facts were changed to fit it.
