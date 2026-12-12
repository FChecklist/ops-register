# File path register: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) sections 3 and 8.
**Where this file lives:** `docs/technical/FILE_PATH_REGISTER.md` in the product repo.
**Date of last check:** <DD Mon YYYY>

**Rules**
- One row per file that holds product logic, a screen, a configuration name, a migration, a test or a document. Do not list vendor folders or generated build output.
- Paths are relative to the repo root.
- Name environment variables only. Never write a value.
- Each file names its component IDs. A file with no component is `UNKNOWN` until mapped.

## Register

| Path | File type | Purpose (one line) | Component IDs | Screen IDs | Imported by or called from | Tests (IDs) | Status (see blueprint section 5) | Last changed (commit or date) |
|---|---|---|---|---|---|---|---|---|
| `<path/to/file>` | <ts, js, html, sql, md, json, csv> | | <PROJ>-C## | | | | | |

## Configuration names (no values)

| Env variable name | Used by (path) | Purpose | Set where (name of the host setting only) |
|---|---|---|---|
| `<ENV_NAME>` | | | |

## Database migration files

| Migration file | Order | Tables or views touched | Rolls back with | Applied on (environment name and date) |
|---|---|---|---|---|
| `<path>` | | | | |

## Notes

- <path>: <what is unknown, what was checked, date>
