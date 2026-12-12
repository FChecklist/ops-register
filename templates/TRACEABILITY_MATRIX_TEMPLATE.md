# Requirement traceability matrix: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) sections 2 and 3 (component C21).
**Where this file lives:** `docs/quality/REQUIREMENT_TRACEABILITY_MATRIX.md` in the product repo.
**Date of last check:** <DD Mon YYYY>

**What this matrix answers:** for each requirement, which component builds it, which business rule governs it, which file and table hold it, which API or integration it uses, which test proves it, and what that test result was.

**Rules**
- Chain order is fixed: Requirement ID > Component ID > Business Rule ID > Source path > Database object > API or integration > Test case > Verified result.
- A requirement with no test ID cannot show VERIFIED COMPLETE.
- Use `UNKNOWN` for a missing link. Do not guess a link.
- The verified result links to a row in the registry `tests.csv` (ops-register) or the product's own test log. Use the real commit SHA, never a placeholder.

## Matrix

| Requirement ID | Requirement (one line, plain English) | Component ID | Business Rule ID | Source path | Database object | API or integration | Test case ID | Verified result (PASS, FAIL, NOT RUN, UNKNOWN) | Test run reference (tests.csv row or commit SHA) |
|---|---|---|---|---|---|---|---|---|---|
| REQ-001 | | <PROJ>-C## | | | | | | | |

## Coverage summary (counts, filled at each release)

| Measure | Count | Date |
|---|---|---|
| Requirements in total | | |
| Requirements with a component | | |
| Requirements with a business rule | | |
| Requirements with a test case | | |
| Requirements with a PASS result | | |
| Requirements with a FAIL or NOT RUN result | | |

## Notes

- REQ-001: <what is missing, owner, date>
