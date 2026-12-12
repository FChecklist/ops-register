# Security policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

## 1. No secrets in files, ever
- Never write, commit, log, echo or paste a key, token, password, OAuth secret, webhook secret, card number, bank number or `.env` content.
- Record the **name** of an environment variable (for example `DATABASE_URL`), never its value.
- If a secret reaches a repo, a doc or a log: stop, tell the owner in one line, and treat it as an incident (see [../operations/INCIDENT_REGISTER.md](../operations/INCIDENT_REGISTER.md)). Do not copy the value anywhere, including into the report.
- Scan every diff for secret patterns before a PR is opened (see [TESTING_POLICY.md](TESTING_POLICY.md), section 5).

## 2. Rotation is owner-only
Creating, rotating, revoking or copying production secrets is on the approval list. An AI session may write the exact rotation steps and ask the owner. It may not do the rotation.

Open example (from the registry, 11 Dec 2026): a Townhall payment key hash was found in a public repo. The rotation steps are to be written; the rotation itself is owner-only. See [../projects/P06/BLOCKERS.md](../projects/P06/BLOCKERS.md).

## 3. Public and private repos
- Assume every public repo is read by the world. No personal data, no birth charts, no customer data, no internal-only documents.
- Changing a repo from public to private is an owner decision. Example: vastu-draw was made private on 11 Dec 2026 under the owner's approval in the coordinator's session.
- Rewriting git history to remove data needs owner approval (see [ARCHITECTURE_POLICY.md](ARCHITECTURE_POLICY.md), section 4).

## 4. Login and permissions
- Follow [../templates/AUTHENTICATION_RULES_TEMPLATE.md](../templates/AUTHENTICATION_RULES_TEMPLATE.md) for every product that has a login.
- A role mapping must be confirmed by the owner before code uses it. Example: Projexa "manager and above" for the outbox path is on hold until the owner confirms the mapping (see [../projects/P08/BLOCKERS.md](../projects/P08/BLOCKERS.md)).
- Least privilege by default. A new role or a new admin path is an authentication architecture change, so it is on the approval list.

## 5. Payments
- Money is never moved by an AI session.
- Payment switches stay in the state the owner set. Turning one on is on the approval list.
- Payment secrets are owner-only. See [../templates/PAYMENT_RULES_TEMPLATE.md](../templates/PAYMENT_RULES_TEMPLATE.md).

## 6. Security controls are never weakened silently
Turning off a security control, a safety hook, an audit log, or a bot check is owner-only. Stating a weaker setting in a doc does not count as a change.

## 7. Dependencies and scans
- Dependency health and bundle bloat belong to the five-point audit (code audit, section 5 of the global protocol).
- Known vulnerability counts come from the tool that reports them. Record the tool and the date. If unknown, write `UNKNOWN`.

## 8. Personal data (DPDP)
Personal data handling follows the owner's DPDP work (project P07). The DPDP rules are in [../projects/P07/PROJECT_PROFILE.md](../projects/P07/PROJECT_PROFILE.md). Any public document that would show internal records is an owner decision.
