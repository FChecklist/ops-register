# Logic documents: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) sections 3 (C09 to C12) and 8.
**Where this file lives:** `docs/business-rules/LOGIC.md` in the product repo. One file, six sections below. Split a section into its own file only when it grows past one screen, and add a row to the repo's docs index when you do.
**Date of last check:** <DD Mon YYYY>

**How to use this file**
- Rule IDs are not written here. Each rule lives in its own rule sheet, made from [PRODUCT_RULES_TEMPLATE.md](PRODUCT_RULES_TEMPLATE.md), [AUTHENTICATION_RULES_TEMPLATE.md](AUTHENTICATION_RULES_TEMPLATE.md), or [PAYMENT_RULES_TEMPLATE.md](PAYMENT_RULES_TEMPLATE.md). This file links to those IDs. Do not copy rule text into it.
- Journeys walked on live are in [E2E_WORKFLOW_TEMPLATE.md](E2E_WORKFLOW_TEMPLATE.md). Link to them from WORKFLOW_SPECIFICATIONS.
- Plain English. Short sentences. One step per line.

---

## 1. PROCESSING_LOGIC (what the system does, step by step)

| Step | Trigger | Action | Component ID | Output | On failure |
|---|---|---|---|---|---|
| P-01 | | | <PROJ>-C09 | | |

## 2. BUSINESS_LOGIC (what the business means by a result)

| Logic ID | Plain statement | Rule IDs it relies on | Component ID |
|---|---|---|---|
| BL-01 | | | |

## 3. BUSINESS_RULES (link only)

| Rule ID | Rule sheet (link) | Status |
|---|---|---|
| PROD-001 | [link to the sheet] | |

## 4. CONDITIONAL_SCENARIOS

Use these keywords only, in capitals: IF, THEN, ELSE, AND, OR, UNLESS, WHEN, EXCEPT, BEFORE, AFTER.

| Scenario ID | Keyword | Condition or example | Result | Rule ID | Test ID |
|---|---|---|---|---|---|
| CS-01 | IF | <condition> | THEN <result> | | |
| CS-01 | ELSE | | <result> | | |
| CS-02 | WHEN | <event> | AND <second condition> | | |
| CS-03 | UNLESS | <exception> | EXCEPT | | |
| CS-04 | BEFORE | <action> | AFTER <action> | | |

## 5. WORKFLOW_SPECIFICATIONS (links to journeys)

| Workflow ID | Name | Start state | End state | Steps (link to E2E file or section) | Roles involved | Test ID |
|---|---|---|---|---|---|---|
| WF-01 | | | | | | |

## 6. CALCULATION_RULES

| Calc ID | Name | Formula in plain words | Inputs (input IDs) | Rounding and currency rule | Example with fake numbers | Rule ID | Test ID |
|---|---|---|---|---|---|---|---|
| CALC-01 | | | | | | | |

Never write a real customer amount in an example. Use fake numbers only.

## Notes and open questions

- <question, owner, date>
