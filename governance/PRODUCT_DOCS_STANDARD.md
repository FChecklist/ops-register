# Product repo documentation standard

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

This is a **documentation standard only**. It does not move code. It tells each product repo how to lay out its `docs/` folder. Adapt the folder contents to the product's tech stack. Do not invent facts to fill a folder.

## 1. Layout
```
docs/
  README.md            index of this folder (one screen)
  product/             what the product is, for whom, what it does
  business-rules/      the rules as plain sentences, with rule ids (see templates)
  technical/           architecture, data, integrations, env variable NAMES only
                       + USB registers: COMPONENT_REGISTER.md, COMPONENT_WIRING_MAP.md,
                         FILE_PATH_REGISTER.md, SCREEN_REGISTER.md, DATABASE data dictionary
  development/         how to run, build, branch, test locally
  quality/             test plan, test runs, audit notes (links to tests.csv rows)
                       + REQUIREMENT_TRACEABILITY_MATRIX.md (USB)
  releases/            release notes per version (links to CHANGELOG.md)
```

## 2. What goes where
| Folder | Put here | Use this template |
|---|---|---|
| product/ | constitution, scope, users, journeys | [../templates/PROJECT_CONSTITUTION_TEMPLATE.md](../templates/PROJECT_CONSTITUTION_TEMPLATE.md) |
| business-rules/ | rule sheets (PROD-, AUTH-, PAY-, USER-, E2E-, SEC-, DATA-, NOTIF- ids); USB logic documents (PROCESSING_LOGIC, BUSINESS_LOGIC, BUSINESS_RULES links, CONDITIONAL_SCENARIOS, WORKFLOW_SPECIFICATIONS, CALCULATION_RULES) in one file `LOGIC.md` from [../templates/LOGIC_DOCS_TEMPLATE.md](../templates/LOGIC_DOCS_TEMPLATE.md) | [../templates/PRODUCT_RULES_TEMPLATE.md](../templates/PRODUCT_RULES_TEMPLATE.md), [../templates/AUTHENTICATION_RULES_TEMPLATE.md](../templates/AUTHENTICATION_RULES_TEMPLATE.md), [../templates/PAYMENT_RULES_TEMPLATE.md](../templates/PAYMENT_RULES_TEMPLATE.md), [../templates/E2E_WORKFLOW_TEMPLATE.md](../templates/E2E_WORKFLOW_TEMPLATE.md) |
| technical/ | architecture, data owner, integrations, env names; USB registers (component, wiring map, file path, screen) from [../templates/COMPONENT_REGISTER_TEMPLATE.md](../templates/COMPONENT_REGISTER_TEMPLATE.md), [../templates/WIRING_MAP_TEMPLATE.md](../templates/WIRING_MAP_TEMPLATE.md), [../templates/FILE_PATH_REGISTER_TEMPLATE.md](../templates/FILE_PATH_REGISTER_TEMPLATE.md), [../templates/SCREEN_REGISTER_TEMPLATE.md](../templates/SCREEN_REGISTER_TEMPLATE.md) | none (free text, short) |
| development/ | run and build steps, branch and PR rules | none |
| quality/ | test plan and test log; requirement traceability matrix (USB) | [../templates/TEST_PLAN_TEMPLATE.md](../templates/TEST_PLAN_TEMPLATE.md), [../templates/TRACEABILITY_MATRIX_TEMPLATE.md](../templates/TRACEABILITY_MATRIX_TEMPLATE.md) |
| releases/ | release notes, rollback ids | [../templates/RELEASE_CHECKLIST_TEMPLATE.md](../templates/RELEASE_CHECKLIST_TEMPLATE.md) |

**USB rule:** the USB files are added only where the document is missing. A document that already passes quality is linked, never rewritten. See [UNIVERSAL_SOFTWARE_BLUEPRINT.md](UNIVERSAL_SOFTWARE_BLUEPRINT.md).

## 3. Rules for every docs file
1. Plain English. Short sentences. A non-technical owner must be able to read it.
2. Link to the registry instead of copying it. Example: link to a row in `version-history.csv` rather than repeating its text.
3. Never write a secret value. Name environment variables only.
4. Use the status words (Built, Audited, Live, Proven, Open, Blocked) with evidence.
5. Use `UNKNOWN` or `ACCESS REQUIRED` for missing facts.
6. Dated facts carry the date.

## 4. Adapting to the stack
| Stack example | Note |
|---|---|
| Static site on Cloudflare Pages (HTML, JS) | `technical/` lists the version file path and the deploy command name only |
| Cloudflare Worker with D1 | `technical/` lists the D1 database name and the migration files |
| Next.js or Vercel app with Supabase | `technical/` lists the Supabase project name and env variable names; Vercel steps stay owner-only |
| Docs-only repo | Use `README.md` only; do not create empty folders |

## 5. Index and checks
- The `docs/README.md` lists every file in the folder.
- A docs PR adds nothing that is not true today. Check the link targets exist.

## 6. Adoption
This standard applies to each product when that product's owner-approved PR adopts it. Until then, the product's existing `README.md`, `CHANGELOG.md` and `KNOWLEDGE.md` stay as they are. Adoption status per product is listed in [../portfolio/PORTFOLIO_INVENTORY.md](../portfolio/PORTFOLIO_INVENTORY.md) (column "docs standard").
