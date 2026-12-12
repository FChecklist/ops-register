# Product rule: <RULE ID> <Title>

Copy one block per rule into `docs/business-rules/`. Rule id prefixes:
- `PROD-` product behaviour
- `AUTH-` login, sessions, roles (see AUTHENTICATION_RULES_TEMPLATE.md)
- `PAY-` payments (see PAYMENT_RULES_TEMPLATE.md)
- `USER-` user accounts and profiles
- `E2E-` end-to-end journeys (see E2E_WORKFLOW_TEMPLATE.md)
- `SEC-` security
- `DATA-` data handling, retention, deletion
- `NOTIF-` e-mails, messages, notifications

| Field | Value |
|---|---|
| Rule id | e.g. PROD-001 |
| Title | short name |
| Description | one or two plain sentences |
| Purpose | why the rule exists (the business reason) |
| Trigger | what starts the rule |
| Preconditions | what must be true first |
| Inputs | data the rule reads |
| Processing | the steps, in order |
| Outcome | what the user sees and what is stored |
| Exceptions | cases where the rule does not apply, and what happens instead |
| Permissions | which user types may trigger or see it |
| Related requirements | requirement ids from the constitution |
| Related tests | test ids from the test plan |
| Approval status | Draft / Owner approved (date) / Rejected |
| Change history | date, version, what changed, who approved |
