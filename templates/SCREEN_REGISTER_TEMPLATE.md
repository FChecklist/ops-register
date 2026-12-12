# Screen register: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) sections 3 and 4.
**Where this file lives:** `docs/technical/SCREEN_REGISTER.md` in the product repo.
**Date of last check:** <DD Mon YYYY>

**Rules**
- One row per screen or page a user can see. Include the mobile and desktop versions in the same row.
- A screen is linked to the components it uses (C13 and others), not copied from them.
- Write `UNKNOWN` when a check has not been done. Never invent a screen.

## Register

| Screen ID | Screen name | URL or route | Who can see it (role IDs from C03) | Purpose (one line) | Components used | Inputs (input IDs) | Outputs and actions (output IDs) | Business rule IDs | Test IDs | Viewport checks (desktop, mobile) | Status (blueprint section 5) | Evidence and last checked |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SCR-001 | | | | | | | | | | | | |

## Checks on every screen

| Check | Result (PASS, FAIL, UNKNOWN) | Evidence |
|---|---|---|
| Page loads with no console error | | |
| Required fields show an error message when empty | | |
| Role-limited screen refuses a user without the role | | |
| Works on mobile width and desktop width | | |
| Every button or link goes to a real route | | |

## Notes

- SCR-001: <what was checked, date>
