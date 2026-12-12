# Master operating rules

**Status:** DRAFT for owner review. **Proposed version:** 0.2.0 of ops-register (coordinator bumps on merge). **Change ID (proposed):** CHG-OPS-20261212-GOV. **Date:** 12 Dec 2026.

This file is the top rule book for the ops-register and for every product it records. Other policies in this folder add detail. If two files disagree, this file wins, and the disagreement must be fixed in the same PR.

## 1. Purpose
The owner runs 12 independent products. This framework keeps them safe, honest and recoverable. It does three things:
1. Says what each product is and where its facts live.
2. Says how a change moves from an idea to live, with proof at each step.
3. Says what an AI session may do alone, and what needs the owner.

## 2. Core rules (the owner's master directive, as recorded in this framework)
1. **Products are independent.** Each product has its own repo, its own database, its own deploy and its own rollback. One product must not depend at run time on another product's code or database, unless the link is written down and approved.
2. **ops-register is a record, not a runtime dependency.** No product may call ops-register to work. ops-register holds the facts. Products never read their live state from it.
3. **Versions are recorded four ways.** Release version, git commit SHA, migration version and Cloudflare (or Vercel) deployment id are four separate records. See [VERSIONING_POLICY.md](VERSIONING_POLICY.md).
4. **No secrets in any file.** Never write a key, token, password, card number or `.env` content into a repo, a doc, a log or a chat. Write the name of the environment variable only. See [SECURITY_POLICY.md](SECURITY_POLICY.md).
5. **Payment and login rules are strict.** Money is never moved by an AI session. Login and permission design follows the rule list in [../templates/AUTHENTICATION_RULES_TEMPLATE.md](../templates/AUTHENTICATION_RULES_TEMPLATE.md) and [../templates/PAYMENT_RULES_TEMPLATE.md](../templates/PAYMENT_RULES_TEMPLATE.md).
6. **Evidence before "done".** Nothing is marked done without evidence. Where a fact is missing, write `UNKNOWN` (no one has checked) or `ACCESS REQUIRED` (someone must give access). Never guess.
7. **Where the owner has not decided, choose the recommended option.** This is the owner's standing approval (approved 12 Dec 2026 in the coordinator's brief: "Where a founder decision is missing, I choose the recommended option. No money, keys, DNS, live database writes, mail or deletions - APPROVED"). The chosen option and the reason go into [../operations/DECISION_REGISTER.md](../operations/DECISION_REGISTER.md).

## 3. Golden rule
**Never mark anything done without evidence. Use UNKNOWN or ACCESS REQUIRED where facts are missing.**
Evidence means a commit SHA, a test output with a count, a live check with a date and a URL, a deployment id, or a file path with the line that proves the point.

## 4. Status words
Use only these words for a claim (from [../checklists/INDEX.md](../checklists/INDEX.md)):

| Word | Meaning |
|---|---|
| Built | Code or text exists, in a PR or a file. Not live. |
| Audited | Two independent AUDIT: PASS on the exact commit. |
| Live | Deployed and read by a GET (version file or page). Not walked by a person. |
| Proven | A real journey walked on live, with evidence. Only "Proven" may be called "complete". |
| Open | Not done, nothing running. |
| Blocked | Waits on the owner or on access. |

## 5. Approval list (owner must say yes in chat before the AI session acts)
An AI session must stop and ask the owner before doing any of these:
1. Deleting data, files, emails or repos (including history rewrites).
2. Destructive database migrations (DROP, TRUNCATE, mass DELETE, column removal).
3. Payment configuration, price changes, money switches, refunds, or any live payment.
4. Authentication architecture (new login provider, new role model, changed session rules).
5. Production secrets (creating, rotating, copying or revealing them).
6. Removing functionality from a live product.
7. Major architecture changes.
8. High-risk deploys (Vercel, domain or DNS changes, keys, prices, payments, legal text).
9. Touching another project's code, database or deploy.

Also owner-only: merging to `master` or `main`, sending mail or messages to real people, live database writes, new paid accounts, and changing a Cloudflare or Vercel dashboard setting. See [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md).

## 6. Release gates (all must pass, in this order)
1. Tests green on the exact commit. Result recorded in tests.csv.
2. Two independent audits: both `AUDIT: PASS` on the exact commit SHA, from two sessions that did not build the change.
3. Rollback deployment id read and written down before the deploy.
4. Owner yes in chat, if the change is in the approval list.
5. Deploy.
6. Live check after the deploy (version file, GET checks, the changed page).
7. Registry rows written (VERSIONS.csv, version-history.csv, releases.csv, tests.csv, audits.csv), then the product repo and the product database are updated to the same facts (triple sync, see [VERSIONING_POLICY.md](VERSIONING_POLICY.md)).

If step 6 fails, roll back to the recorded id and report.

The gate text comes from [../GATES.md](../GATES.md) (Gate A audit, Gate B build, Gate D deploy, Gate R records, Gate F final claim, Gate S session end). This framework does not replace those gates. It points to them.

## 7. Where things live
- Project map: [../PROJECTS.json](../PROJECTS.json). Project codes are proposals until the owner confirms them.
- Portfolio view: [../portfolio/PORTFOLIO_INVENTORY.md](../portfolio/PORTFOLIO_INVENTORY.md), [../portfolio/PROJECT_REGISTRY.md](../portfolio/PROJECT_REGISTRY.md).
- Per-product pages: [../projects/](../projects/).
- Live state: [../NOW.md](../NOW.md). Gates: [../GATES.md](../GATES.md).
- Checklists: [../checklists/INDEX.md](../checklists/INDEX.md).

## 8. Git and pull requests
- Work on a branch and open a pull request. Never push to `master` or `main`.
- The coordinator merges. A builder does not merge.
- Commit only files you changed. Never stash, reset or switch branches in a shared checkout.

## 9. Related policies
[ARCHITECTURE_POLICY.md](ARCHITECTURE_POLICY.md) · [VERSIONING_POLICY.md](VERSIONING_POLICY.md) · [SECURITY_POLICY.md](SECURITY_POLICY.md) · [DEVELOPMENT_POLICY.md](DEVELOPMENT_POLICY.md) · [TESTING_POLICY.md](TESTING_POLICY.md) · [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) · [SESSION_CONTINUITY_POLICY.md](SESSION_CONTINUITY_POLICY.md) · [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md)
