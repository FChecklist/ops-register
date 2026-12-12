# Component wiring map: <PRODUCT NAME> (<PROJ_CODE>), version <X.Y.Z>

**Standard:** [../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md](../governance/UNIVERSAL_SOFTWARE_BLUEPRINT.md) section 3 (component IDs).
**Where this file lives:** `docs/technical/COMPONENT_WIRING_MAP.md` in the product repo.
**Date of last check:** <DD Mon YYYY>

**What this map answers:** for one user action (for example "submit a payment"), which parts of the product run, in which order, and where the chain breaks. Every hop needs a file path or a link to the register row. Write `UNKNOWN` for a hop you cannot confirm.

## Standard chain

Every flow is written as this chain. Write `NONE` if a step does not exist for that flow (and say why).

```
Frontend (screen)
  > Input (form field or file)
  > Validation (rule ID)
  > Authorization (role check, rule ID)
  > API or server function (endpoint name)
  > Processing logic (section reference)
  > Business rules (rule IDs)
  > Database operations (table or view, read or write)
  > Output (screen, file or response)
  > Notifications (template ID)
  > Reports (report ID)
  > Audit record (audit table or log name)
```

## Flow table

| Flow ID | User action | Step | Component ID | File path | Function or endpoint | Rule ID | DB object | Read or write | Test ID | Result (OK, BROKEN, UNKNOWN) |
|---|---|---|---|---|---|---|---|---|---|---|
| FLOW-01 | <action> | Frontend | <PROJ>-C13 | | | | | | | |
| FLOW-01 | <action> | Input | <PROJ>-C14 | | | | | | | |
| FLOW-01 | <action> | Validation | <PROJ>-C04 | | | | | | | |
| FLOW-01 | <action> | Authorization | <PROJ>-C03 | | | | | | | |
| FLOW-01 | <action> | API or server function | <PROJ>-C15 | | | | | | | |
| FLOW-01 | <action> | Processing logic | <PROJ>-C09 | | | | | | | |
| FLOW-01 | <action> | Business rules | <PROJ>-C04 | | | | | | | |
| FLOW-01 | <action> | Database operations | <PROJ>-C05 | | | | | | | |
| FLOW-01 | <action> | Output | <PROJ>-C14 | | | | | | | |
| FLOW-01 | <action> | Notifications | <PROJ>-C16 | | | | | | | |
| FLOW-01 | <action> | Reports | <PROJ>-C23 | | | | | | | |
| FLOW-01 | <action> | Audit record | <PROJ>-C22 | | | | | | | |

## Defect check (tick each one checked, write the result)

Check every product for these defects. Each found defect gets a row in the notes with an owner and a date.

| Defect | Check | Found (Y, N, UNKNOWN) | Where (component ID or file) | Owner and date |
|---|---|---|---|---|
| Unconnected component | A component has no caller and no screen | | | |
| Missing connection | A flow step points to a function or table that does not exist | | | |
| Duplicate logic | The same rule or calculation is written in two places | | | |
| Broken dependency | An import, env variable name or API route does not resolve | | | |
| Unused function | A function is defined but never called | | | |
| Orphaned table | A database table has no read or write from any flow | | | |
| Unused endpoint | An API route has no caller in the product or its known clients | | | |
| Missing test | A flow step has no test ID | | | |

## Notes

- FLOW-01: <what was checked, evidence, date>
