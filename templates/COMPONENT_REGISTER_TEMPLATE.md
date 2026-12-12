# Component register: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) sections 3 and 4.
**Where this file lives:** `docs/technical/COMPONENT_REGISTER.md` in the product repo.
**Date of last check:** <DD Mon YYYY>

**Rules for this table**
- One row per component, 24 rows in total (C01 to C24). Do not add or remove IDs.
- Write `UNKNOWN` when a fact is not known. Write `ACCESS REQUIRED` when a fact needs access nobody has yet.
- Write `NOT APPLICABLE` when the component does not exist for this product, and give the reason in the Purpose column.
- Status must be one of: NOT STARTED, IN PROGRESS, IMPLEMENTED - NOT VERIFIED, VERIFIED COMPLETE, BLOCKED, FAILED, NOT APPLICABLE.
- Link to the source. Do not copy long text. Never write a secret value; name environment variables only.

## The 17 fields

| # | Field | What to write |
|---|---|---|
| 1 | Component ID | `<PROJ_CODE>-C##` (example `P08-C05`) |
| 2 | Component name | Short plain name |
| 3 | Layer | 1 to 6 (see the blueprint, section 3) |
| 4 | Purpose | One plain sentence |
| 5 | Owner role | Role, not a personal name |
| 6 | Inputs | Input IDs from the input spec (name, source, type, rules) |
| 7 | Outputs | Output IDs from the output spec (name, destination, trigger) |
| 8 | Business rule IDs | e.g. `PROD-012, PAY-004` or `UNKNOWN` |
| 9 | Processing logic reference | Link to the section in the logic document |
| 10 | Database objects | Table or view names only |
| 11 | API or integration names | Endpoint or service name, no keys |
| 12 | Screen IDs | From SCREEN_REGISTER |
| 13 | File paths | From FILE_PATH_REGISTER |
| 14 | Test case IDs | From the test plan |
| 15 | Status | One of the 7 status words |
| 16 | Evidence | Commit, test run id from tests.csv, or link |
| 17 | Last verified date | DD Mon YYYY |

## Register

| Component ID | Name | Layer | Purpose | Owner role | Inputs | Outputs | Rule IDs | Logic ref | DB objects | API / integration | Screens | Files | Test IDs | Status | Evidence | Last verified |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| <PROJ>-C01 | Product constitution and scope | 1 | | | | | | | | | | | | | | |
| <PROJ>-C02 | Requirements | 1 | | | | | | | | | | | | | | |
| <PROJ>-C03 | User roles and permissions | 1 | | | | | | | | | | | | | | |
| <PROJ>-C04 | Business rules | 1 | | | | | | | | | | | | | | |
| <PROJ>-C05 | Data model and data dictionary | 2 | | | | | | | | | | | | | | |
| <PROJ>-C06 | Database operations | 2 | | | | | | | | | | | | | | |
| <PROJ>-C07 | Data retention and privacy | 2 | | | | | | | | | | | | | | |
| <PROJ>-C08 | Reference and master data | 2 | | | | | | | | | | | | | | |
| <PROJ>-C09 | Processing logic | 3 | | | | | | | | | | | | | | |
| <PROJ>-C10 | Business logic and calculations | 3 | | | | | | | | | | | | | | |
| <PROJ>-C11 | Conditional scenarios | 3 | | | | | | | | | | | | | | |
| <PROJ>-C12 | Workflow specifications | 3 | | | | | | | | | | | | | | |
| <PROJ>-C13 | Screens | 4 | | | | | | | | | | | | | | |
| <PROJ>-C14 | Inputs and outputs | 4 | | | | | | | | | | | | | | |
| <PROJ>-C15 | API endpoints and integrations | 4 | | | | | | | | | | | | | | |
| <PROJ>-C16 | Notifications and messages | 4 | | | | | | | | | | | | | | |
| <PROJ>-C17 | Component register | 5 | | | | | | | | | | | | | | |
| <PROJ>-C18 | Component wiring map | 5 | | | | | | | | | | | | | | |
| <PROJ>-C19 | File path register | 5 | | | | | | | | | | | | | | |
| <PROJ>-C20 | Tests and test runs | 5 | | | | | | | | | | | | | | |
| <PROJ>-C21 | Requirement traceability | 6 | | | | | | | | | | | | | | |
| <PROJ>-C22 | Audit record and logs | 6 | | | | | | | | | | | | | | |
| <PROJ>-C23 | Release, version and rollback | 6 | | | | | | | | | | | | | | |
| <PROJ>-C24 | Change impact and decisions | 6 | | | | | | | | | | | | | | |

## Input specification (one row per input)

| Input ID | Input name | Source | Type | Required | Allowed values or limits | Validation rule ID | Sample (fake data only) |
|---|---|---|---|---|---|---|---|

## Output specification (one row per output)

| Output ID | Output name | Destination | Format | Trigger | Success result | Failure result | Audit record written |
|---|---|---|---|---|---|---|---|

## Notes and blockers

- <Component ID>: <blocker, owner, date>
