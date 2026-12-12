# Authentication rules: <PROJECT NAME> (<PROJ_CODE>)

Copy into `docs/business-rules/AUTH-RULES.md`. Each lifecycle item below needs one line of answer, the rule id if any, and the status: `YES` (built and tested), `NO` (not built), `NOT APPLICABLE` (with reason), or `UNKNOWN` (not checked).

Note on source: this 20-item list is a draft written for this portfolio. The owner's own list was not found in the ops-register at the time of writing; when the owner's list is confirmed, replace these items and record the change in the decision register.

| # | Lifecycle item | Answer | Rule id | Status | Evidence (test id or file path) |
|---|---|---|---|---|---|
| 1 | Sign-up: who may create an account | | AUTH- | | |
| 2 | Invitation: how an invited user joins | | AUTH- | | |
| 3 | E-mail or phone verification | | AUTH- | | |
| 4 | Password or passkey creation rules | | AUTH- | | |
| 5 | Sign-in with the correct credentials | | AUTH- | | |
| 6 | Failed sign-in handling (message, no account hints) | | AUTH- | | |
| 7 | Lockout or rate limit after repeated failures | | AUTH- | | |
| 8 | Multi-factor (MFA) choice and recovery | | AUTH- | | |
| 9 | Session creation and token storage | | AUTH- | | |
| 10 | Session expiry and idle timeout | | AUTH- | | |
| 11 | Sign-out clears the session everywhere it is kept | | AUTH- | | |
| 12 | Password reset (request, link expiry, single use) | | AUTH- | | |
| 13 | Role assignment (who sets the role, and how) | | AUTH- | | |
| 14 | Role change and its effect on open sessions | | AUTH- | | |
| 15 | Permission check on every server route | | AUTH- | | |
| 16 | Disabling an account (effect, reason, audit) | | AUTH- | | |
| 17 | Deleting an account (data rule, owner approval) | | AUTH- | | |
| 18 | Admin access and its audit log | | AUTH- | | |
| 19 | Login and permission events are logged (no secrets in logs) | | AUTH- | | |
| 20 | Account recovery when the owner is locked out | | AUTH- | | |

Owner decisions needed before any "YES": login provider, role model, MFA policy. Record each in the decision register.
