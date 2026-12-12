# Authentication rules: DPDP (VERIDIAN DPDP site, P07)

Status key: YES (built and tested), NO (not built), NOT APPLICABLE (with reason), UNKNOWN (not checked). Evidence is a file path or a test id. Source of the list: templates/AUTHENTICATION_RULES_TEMPLATE.md (draft, owner list not yet confirmed).

Summary: the live product uses a one-time e-mail link (magic link) sent by the sign-in mail route. No password is stored by this site (checked in the source at 5fbc0a5 by reading the sign-in handler; see notes). The DPDP console sign-in is not built (LATER, see BLOCKERS).

| # | Item | Status | Evidence / reason |
|---|---|---|---|
| 1 | Sign-up: who may create an account | UNKNOWN | Owner decision not recorded |
| 2 | Invitation | NOT APPLICABLE | No invitation flow in the live site |
| 3 | E-mail verification | YES | Magic link sent to the address entered (supabase/functions/dpdp-auth-send-email/handler.ts, fixture from compliance-tracker d6c05ae1) |
| 4 | Password or passkey rules | NOT APPLICABLE | No password; magic link only |
| 5 | Sign-in with correct credentials | UNKNOWN | Not walked on live |
| 6 | Failed sign-in message | UNKNOWN | Not walked on live |
| 7 | Lockout or rate limit | UNKNOWN | Not verified in code |
| 8 | MFA | NOT APPLICABLE | Owner decision needed before any YES |
| 9 | Session and token storage | UNKNOWN | Not verified |
| 10 | Session expiry | UNKNOWN | Not verified |
| 11 | Sign-out clears session | UNKNOWN | Console sign-in not built |
| 12 | Password reset | NOT APPLICABLE | No password |
| 13 | Role assignment | UNKNOWN | Console roles not built |
| 14 | Role change effect | UNKNOWN | Console roles not built |
| 15 | Permission check on every server route | UNKNOWN | Not audited in this pass |
| 16 | Disabling an account | UNKNOWN | Owner decision |
| 17 | Deleting an account | UNKNOWN | Owner decision (data rule) |
| 18 | Admin access and audit log | UNKNOWN | Console not built |
| 19 | Login events logged, no secrets in logs | UNKNOWN | Not verified |
| 20 | Recovery when owner locked out | UNKNOWN | Owner decision |

Owner decisions needed before any YES: login provider (current: magic link, owner-visible in Supabase), role model, MFA policy. Record each in the decision register.
