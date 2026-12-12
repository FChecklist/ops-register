# Architecture policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026. Read with [MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md).

## 1. Independence
1. Each product has its own git repo, its own database (or its own D1 / Supabase project), its own deploy target and its own rollback.
2. A product must work if ops-register is offline. ops-register is a record of facts, never a service a product calls.
3. A product may call another product only through a written contract (an API or a shared Worker). The contract names the owner of each side, the version, and the rollback plan. The owner must approve any new link (approval list item 9 in [MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md)).

## 2. Known shared pieces (facts from the registry)
| Shared piece | Used by | Source |
|---|---|---|
| Moneypenny credits Worker | Games console, IT Services | [PROJECTS.json](../PROJECTS.json) project_groups MONEYPENNY; [../projects/P04/PROJECT_PROFILE.md](../projects/P04/PROJECT_PROFILE.md) |
| Corporate console (sign-in and payment place for Games) | Games pages | [../projects/P05/PROJECT_PROFILE.md](../projects/P05/PROJECT_PROFILE.md) |
| Supabase project `projexa` | Projexa auth and tenant | [PROJECTS.json](../PROJECTS.json) supabase_projects |
| Supabase project `verdian-ai` | CMPL and VERIDIAN schema | [PROJECTS.json](../PROJECTS.json) supabase_projects |
| Vastu Draw sync Worker | Vastu Draw | [../projects/P10/PROJECT_PROFILE.md](../projects/P10/PROJECT_PROFILE.md) |

Each shared piece must have one named owner project. Where that is not yet written down, the fact is `UNKNOWN`.

## 3. Hosting
- Cloudflare Pages and Workers are the default for the static sites and Workers in this portfolio.
- Vercel is used for Projexa. Vercel changes are owner-only (see [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md)).
- Changing a host, a domain or DNS is a high-risk change and needs the owner's yes.

## 4. Data
- Data ownership is written in each product's constitution ([../templates/PROJECT_CONSTITUTION_TEMPLATE.md](../templates/PROJECT_CONSTITUTION_TEMPLATE.md), section N).
- A destructive schema change is a separate approved step. See [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md).
- Public repos must not hold personal data. One example is the owner's decision of 10 Dec 2026 on jyotish-engine (birth details removed from current files; git history not rewritten; a rewrite needs owner approval). Source: [../PROJECTS.json](../PROJECTS.json) field `privacy_decision_2026_12_10`.

## 5. Major architecture change
A major change is one that changes a shared piece, a login model, a payment flow or a data owner. It needs:
1. A short design note in the product's `docs/technical/` folder (see [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md)).
2. A decision line in [../operations/DECISION_REGISTER.md](../operations/DECISION_REGISTER.md).
3. Owner yes in chat.

## 6. Unknowns
Architecture facts not confirmed by a read of the repo or the live service are marked `UNKNOWN`. Example: the Cloudflare Pages project list was not inventoried in the source registry (see PROJECTS.json field `needs_confirmation_notes`).
