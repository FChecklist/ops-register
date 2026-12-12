# Universal Software Blueprint (USB) — standing policy

**Status:** adopted 12 Dec 2026 under DEC-USB-001 ([../operations/DECISION_REGISTER.md](../operations/DECISION_REGISTER.md)).
**Scope:** every product in [../portfolio/PROJECT_REGISTRY.md](../portfolio/PROJECT_REGISTRY.md) (P01 to P12).
**Plain-English purpose:** every product must be able to answer, with evidence, "what parts exist, how they connect, which file and table each one uses, what rule it follows, and has it been tested?" The USB gives the list of parts and the rules for keeping that list true.

This policy adds documents **only where they are missing**. It does not ask anyone to rewrite a document that already passes quality. Those documents are linked.

---

## 1. The rule for applying the USB

1. **Add only what is missing.** For each product, first check the gap table in section 2. If a document already exists and passes its quality checks, link to it from the USB register. Do not copy it and do not rewrite it.
2. **Link, do not copy.** A register row points to the source file, table or commit. It does not repeat the source text.
3. **Order of work per product:** (a) the release gates in [../GATES.md](../GATES.md) must pass first; (b) then the five registers in this order: COMPONENT_REGISTER, WIRING_MAP, FILE_PATH_REGISTER, SCREEN_REGISTER, TRACEABILITY_MATRIX; (c) the logic documents and the data dictionary are added where they are missing.
4. **Status words** come from section 5 only.
5. **Facts not known are `UNKNOWN`.** Access that is not yet granted is `ACCESS REQUIRED`. Never guess.
6. **No secrets, no personal data.** Name environment variables only. Never write a key, token, password, or a real customer's personal data into a register. This follows [SECURITY_POLICY.md](SECURITY_POLICY.md).

---

## 2. Gap table — what already exists

Read on 12 Dec 2026 from the registry `master` branch. "EXISTS" = usable as it is. "PARTIAL" = exists but does not cover the USB item fully. "MISSING" = no document yet.

| USB item | What already exists (link) | Status | Action |
|---|---|---|---|
| Product constitution, scope, users | [PROJECT_CONSTITUTION_TEMPLATE.md](../templates/PROJECT_CONSTITUTION_TEMPLATE.md); per product `projects/Pxx/PROJECT_PROFILE.md` | EXISTS | Link |
| Requirements register | Per product only (example: P08 requirements in open PR, see section 7) | PARTIAL | Link where present; no new template needed now |
| User roles and permissions | [AUTHENTICATION_RULES_TEMPLATE.md](../templates/AUTHENTICATION_RULES_TEMPLATE.md) (login lifecycle) | PARTIAL | Roles matrix is missing; add inside COMPONENT_REGISTER notes |
| Business rules (rule ids) | [PRODUCT_RULES_TEMPLATE.md](../templates/PRODUCT_RULES_TEMPLATE.md), [PAYMENT_RULES_TEMPLATE.md](../templates/PAYMENT_RULES_TEMPLATE.md), [AUTHENTICATION_RULES_TEMPLATE.md](../templates/AUTHENTICATION_RULES_TEMPLATE.md) | EXISTS | Link. Do not duplicate in LOGIC_DOCS |
| Data model and data dictionary | [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md) section 2 says "data owner" in free text; [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) section 3 has database steps | PARTIAL | A data dictionary file goes in `docs/technical/` (see section 8); no separate template, it is built from the schema and COMPONENT_REGISTER row C05 |
| Database operations and migrations | [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) section 3; `app_versions` rule in [../README.md](../README.md) | EXISTS | Link |
| Data retention and privacy | [SECURITY_POLICY.md](SECURITY_POLICY.md) section 8 (personal data, DPDP) | EXISTS | Link |
| Processing logic | none | MISSING | LOGIC_DOCS_TEMPLATE, section PROCESSING_LOGIC |
| Business logic and calculations | none (rules exist, calculations do not) | MISSING | LOGIC_DOCS_TEMPLATE, sections BUSINESS_LOGIC and CALCULATION_RULES |
| Conditional scenarios (IF/THEN/ELSE etc.) | none | MISSING | LOGIC_DOCS_TEMPLATE, section CONDITIONAL_SCENARIOS |
| Workflow specifications | [E2E_WORKFLOW_TEMPLATE.md](../templates/E2E_WORKFLOW_TEMPLATE.md) (one journey walked on live) | PARTIAL | Link for journeys; LOGIC_DOCS adds the spec-level WORKFLOW_SPECIFICATIONS section |
| Input and output specifications | none | MISSING | Fields listed in section 4 inside COMPONENT_REGISTER |
| API and integrations | [ARCHITECTURE_POLICY.md](ARCHITECTURE_POLICY.md) section 2 (shared pieces) | PARTIAL | API rows in COMPONENT_REGISTER and WIRING_MAP |
| Notifications | `NOTIF-` ids in PRODUCT_RULES_TEMPLATE | PARTIAL | Notification components in COMPONENT_REGISTER |
| Component register (24 components) | none | MISSING | [COMPONENT_REGISTER_TEMPLATE.md](../templates/COMPONENT_REGISTER_TEMPLATE.md) |
| Component wiring map | none | MISSING | [WIRING_MAP_TEMPLATE.md](../templates/WIRING_MAP_TEMPLATE.md) |
| File path register | none ([PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md) asks for version file path only) | MISSING | [FILE_PATH_REGISTER_TEMPLATE.md](../templates/FILE_PATH_REGISTER_TEMPLATE.md) |
| Screen register | none | MISSING | [SCREEN_REGISTER_TEMPLATE.md](../templates/SCREEN_REGISTER_TEMPLATE.md) |
| Test plan | [TEST_PLAN_TEMPLATE.md](../templates/TEST_PLAN_TEMPLATE.md); [TESTING_POLICY.md](TESTING_POLICY.md) | EXISTS | Link |
| Test runs | [../tests.csv](../tests.csv) | EXISTS | Link |
| Requirement traceability matrix | none | MISSING | [TRACEABILITY_MATRIX_TEMPLATE.md](../templates/TRACEABILITY_MATRIX_TEMPLATE.md) |
| Audit record | [../audits.csv](../audits.csv) | EXISTS | Link |
| Release and rollback | [RELEASE_CHECKLIST_TEMPLATE.md](../templates/RELEASE_CHECKLIST_TEMPLATE.md); [VERSIONING_POLICY.md](VERSIONING_POLICY.md); [../releases.csv](../releases.csv) | EXISTS | Link |
| Change impact analysis | [../operations/CHANGE_REGISTER.md](../operations/CHANGE_REGISTER.md) (what changed, not impact) | PARTIAL | Checklist in section 6 below (no new file) |
| Decisions | [../operations/DECISION_REGISTER.md](../operations/DECISION_REGISTER.md) | EXISTS | Link |
| Gates | [../GATES.md](../GATES.md) | EXISTS | Link |

**Truly missing (what this policy adds):** the five registers (component, wiring map, file path, screen, traceability), the logic documents (processing, business logic, calculations, conditional scenarios, workflow specs), and the data dictionary.

---

## 3. The 24 components in 6 layers

Each component gets one row in the product's COMPONENT_REGISTER. The IDs are fixed so that every product uses the same names.

| Layer | ID | Component | Typical evidence |
|---|---|---|---|
| 1. Product definition | C01 | Product constitution and scope | PROJECT_PROFILE, constitution |
| | C02 | Requirements | requirements list, TRACEABILITY_MATRIX |
| | C03 | User roles and permissions | AUTHENTICATION_RULES, role table |
| | C04 | Business rules | PRODUCT_RULES, PAYMENT_RULES |
| 2. Data | C05 | Data model and data dictionary | schema, migrations |
| | C06 | Database operations (migrations, backups, access) | DEPLOYMENT_POLICY section 3 |
| | C07 | Data retention and privacy | SECURITY_POLICY section 8 |
| | C08 | Reference and master data | seed files, config tables |
| 3. Logic | C09 | Processing logic | LOGIC_DOCS: PROCESSING_LOGIC |
| | C10 | Business logic and calculations | LOGIC_DOCS: BUSINESS_LOGIC, CALCULATION_RULES |
| | C11 | Conditional scenarios | LOGIC_DOCS: CONDITIONAL_SCENARIOS |
| | C12 | Workflow specifications | LOGIC_DOCS: WORKFLOW_SPECIFICATIONS, E2E workflow |
| 4. Interface | C13 | Screens | SCREEN_REGISTER |
| | C14 | Inputs and outputs (forms, reports, files) | COMPONENT_REGISTER input/output fields |
| | C15 | API endpoints and integrations | COMPONENT_REGISTER, WIRING_MAP |
| | C16 | Notifications and messages | NOTIF rules, email/SMS templates |
| 5. Build and check | C17 | Component register (this list itself) | COMPONENT_REGISTER |
| | C18 | Component wiring map | WIRING_MAP |
| | C19 | File path register | FILE_PATH_REGISTER |
| | C20 | Tests and test runs | TEST_PLAN, tests.csv |
| 6. Control and change | C21 | Requirement traceability | TRACEABILITY_MATRIX |
| | C22 | Audit record and logs | audits.csv, app logs (names only) |
| | C23 | Release, version and rollback | releases.csv, VERSIONS.csv, rollback id |
| | C24 | Change impact and decisions | section 6 checklist, DECISION_REGISTER |

---

## 4. Component specification fields (17 fields per component)

Every row in COMPONENT_REGISTER has these 17 fields. See [COMPONENT_REGISTER_TEMPLATE.md](../templates/COMPONENT_REGISTER_TEMPLATE.md).

1. Component ID (`P08-C05` style: product code and component number)
2. Component name
3. Layer (1 to 6)
4. Purpose, in one plain sentence
5. Owner role (not a person's personal details)
6. Inputs (see the input fields below)
7. Outputs (see the output fields below)
8. Business rule IDs it follows
9. Processing logic reference (link to LOGIC_DOCS section)
10. Database objects (table or view names only)
11. API or integration names
12. Screens or pages it shows (screen IDs)
13. File paths (from FILE_PATH_REGISTER)
14. Test case IDs
15. Status (one of the 7 values in section 5)
16. Evidence (commit, test run id, or link)
17. Last verified date

**Input specification fields** (one row per input): input name, source (screen, API, file, other component), type, required or optional, allowed values or limits, validation rule ID, sample (fake data only).

**Output specification fields** (one row per output): output name, destination (screen, API, file, notification, report), format, trigger, success result, failure result, audit record written (yes or no).

---

## 5. Component status values

Use exactly these words. They are the only allowed values.

| Status | Meaning |
|---|---|
| NOT STARTED | No code, document or test exists for the component. |
| IN PROGRESS | Work has started; not yet built or checked. |
| IMPLEMENTED - NOT VERIFIED | Code or document exists; no test or check result is recorded. |
| VERIFIED COMPLETE | Built and checked, with a test run id or evidence link recorded in tests.csv. |
| BLOCKED | Work cannot go on; the blocker and its owner are written in the row. |
| FAILED | A check ran and did not pass; the failing test is written in the row. |
| NOT APPLICABLE | The component does not exist for this product. Write the reason. |

A component may not be marked VERIFIED COMPLETE without a test run recorded in [../tests.csv](../tests.csv) (see [TESTING_POLICY.md](TESTING_POLICY.md)).

---

## 6. Change impact analysis checklist (8 points)

Before any change to a product, answer all 8 points in the change note. A "no" needs one line of reason.

1. Which component IDs (C01 to C24) does the change touch?
2. Which business rule IDs and logic sections change, or stay true?
3. Which database objects change, and is a backup or export taken first?
4. Which API endpoints, integrations or notifications change, and who calls them?
5. Which screens change, and which other screens use the same component?
6. Which files change (FILE_PATH_REGISTER rows), and which other files import them?
7. Which tests must run again (tests.csv rows), and which new test is needed?
8. Which version, release and rollback records must be updated (triple sync in [VERSIONING_POLICY.md](VERSIONING_POLICY.md))?

Record the answers in the change row of [../operations/CHANGE_REGISTER.md](../operations/CHANGE_REGISTER.md) or in the product's release notes.

---

## 7. Mandatory development rule

**Before** a change:
1. Read the product's COMPONENT_REGISTER row for each component the change touches.
2. Run the 8-point impact checklist in section 6.
3. Confirm the product lock (correct product code and repo), per [MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md).
4. Do not change a document that already passes quality. Link to it instead.

**After** a change:
1. Update the component status (section 5) with evidence.
2. Update the wiring map and file path register rows that the change touched.
3. Add the test run to [../tests.csv](../tests.csv).
4. Update traceability rows (requirement to component to rule to test).
5. Complete the triple sync in [VERSIONING_POLICY.md](VERSIONING_POLICY.md) and the release record.

A task is not complete until both lists are done.

---

## 8. Where the USB files live in each product repo

The folder layout is in [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md) section 1 (updated by this policy). The five registers are:

| Register | File in the product repo | Template |
|---|---|---|
| Component register | `docs/technical/COMPONENT_REGISTER.md` | [COMPONENT_REGISTER_TEMPLATE.md](../templates/COMPONENT_REGISTER_TEMPLATE.md) |
| Wiring map | `docs/technical/COMPONENT_WIRING_MAP.md` | [WIRING_MAP_TEMPLATE.md](../templates/WIRING_MAP_TEMPLATE.md) |
| File path register | `docs/technical/FILE_PATH_REGISTER.md` | [FILE_PATH_REGISTER_TEMPLATE.md](../templates/FILE_PATH_REGISTER_TEMPLATE.md) |
| Screen register | `docs/technical/SCREEN_REGISTER.md` | [SCREEN_REGISTER_TEMPLATE.md](../templates/SCREEN_REGISTER_TEMPLATE.md) |
| Traceability matrix | `docs/quality/REQUIREMENT_TRACEABILITY_MATRIX.md` | [TRACEABILITY_MATRIX_TEMPLATE.md](../templates/TRACEABILITY_MATRIX_TEMPLATE.md) |

Logic documents (PROCESSING_LOGIC, BUSINESS_LOGIC, BUSINESS_RULES, CONDITIONAL_SCENARIOS, WORKFLOW_SPECIFICATIONS, CALCULATION_RULES) go in `docs/business-rules/`, one section each, all from [LOGIC_DOCS_TEMPLATE.md](../templates/LOGIC_DOCS_TEMPLATE.md). The data dictionary goes in `docs/technical/`, built from the schema (COMPONENT_REGISTER row C05).

---

## 9. Order of work for each product

1. Release gates in [../GATES.md](../GATES.md) pass first.
2. Add the five registers, in this order: COMPONENT_REGISTER, WIRING_MAP, FILE_PATH_REGISTER, SCREEN_REGISTER, TRACEABILITY_MATRIX.
3. Add the logic documents and data dictionary only where the gap table (section 2) shows they are missing.
4. Never rework a document that already passes quality.
5. Record the product's USB status line in its `projects/Pxx/CURRENT_STATUS.md`.

---

## 10. Related

- [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md) (folder layout)
- [TESTING_POLICY.md](TESTING_POLICY.md), [VERSIONING_POLICY.md](VERSIONING_POLICY.md), [DEVELOPMENT_POLICY.md](DEVELOPMENT_POLICY.md)
- [../portfolio/PORTFOLIO_INVENTORY.md](../portfolio/PORTFOLIO_INVENTORY.md) (column "docs standard")
