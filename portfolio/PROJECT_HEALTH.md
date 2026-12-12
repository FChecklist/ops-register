# Project health (scoring method and current state, 12 Dec 2026)

## 1. Score formula (owner's method)
| Area | Max points | What earns points |
|---|---|---|
| Requirements and rules | 15 | Constitution filled; rule sheets exist and are approved |
| Functional | 25 | Features work on live, with evidence |
| Login, permissions and security | 15 | Auth rules answered; permission checks tested; no secrets in repo |
| Payments and integrations | 10 | Payment rules answered; integrations live and checked; no money moved by AI |
| End-to-end testing | 20 | Journeys walked on live (Proven) with evidence |
| Deployment and docs | 15 | Release gates passed; rollback id recorded; docs current |
| **Total** | **100** | |

## 2. States (use exactly these)
- **not assessed**: nobody has checked this area yet.
- **not applicable**: the area does not exist for this product (state the reason).
- **in progress**: work is running, not finished.
- **verified complete**: evidence exists and was checked by a second session.
- **failed**: a check was run and failed (state the test id).

## 3. Rules for points
1. Points only against verifiable evidence (a commit, a test count, a live check date, a walked journey).
2. A claim without evidence earns zero points.
3. Cap: a product is **not production-ready** while any critical security, payment, data or deployment issue is open. The cap is applied even if the total score is high.

## 4. Current state (no points awarded in this PR)
No score has been calculated in this PR. The registry does not hold the evidence needed to score each area for each product. Scores will be added when each area has evidence. Until then every area is **not assessed**.

| Product | Requirements and rules | Functional | Login, permissions, security | Payments and integrations | End-to-end | Deployment and docs | Production-ready? | Reason |
|---|---|---|---|---|---|---|---|---|
| P01 | not assessed | not assessed | not assessed | not applicable (no payment) | not assessed | not assessed | **No** | Failed scheduled runs (10 Dec); no assessment |
| P02 | not assessed | not assessed | not assessed | not applicable | not assessed | not applicable | **No** | No project code, no repo |
| P03 | not assessed | not assessed | not assessed | not assessed | not assessed | not assessed | **No** | Partner Circle not deployed |
| P04 | not assessed | not assessed | not assessed | in progress (payment unproven) | not assessed | not assessed | **No** | Payment not proven; switch state conflict |
| P05 | not assessed | in progress (Games live, not proven) | not assessed | not assessed | not assessed | not assessed | **No** | Bingo Terms mismatch; console test red; 0 points Proven |
| P06 | not assessed | not assessed | not assessed | not assessed | not assessed | not assessed | **No** | Public key hash in public repo (critical security, open) |
| P07 | not assessed | not assessed | not assessed | not applicable | not assessed | not assessed | **No** | 0.2.3 source missing (deployment and data issue) |
| P08 | not assessed | not assessed | not assessed | not applicable | not assessed | not assessed | **No** | Edge v24 without PM gate (security gap); role mapping open |
| P09 | not assessed | not assessed | not assessed | not applicable (no payment in R1) | not assessed | not assessed | **No** | Turnstile key missing; audits not recorded |
| P10 | not assessed | not assessed | not applicable (no login) | not applicable | not assessed | not assessed | **No** | Device tests owner-needed; counts conflict |
| P11 | not assessed | not assessed | not assessed | not applicable | not assessed | not assessed | **No** | Not live |
| P12 | not assessed | not assessed | not assessed | not assessed | not assessed | not assessed | **No** | Not checked |

Reading the table: "No" in the last column is the cap rule, and it is the honest default. It does not mean the product is bad.
