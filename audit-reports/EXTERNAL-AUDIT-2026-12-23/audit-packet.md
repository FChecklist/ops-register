# Audit packet for external review (23 Dec 2026)

Sanitized: no personal data, no secrets, no credentials. Repository and product names only.

## Context
- GitHub organisation FChecklist: 60 repositories.
- Products: P05 Games (corporate-tambola, corporate-bingo, corporate-luckydraw, corporate-console), P06 Townhall (townhall-records), P07 DPDP (veridian-dpdp), P08 Projexa (projexa), P09 Startup Rajatsir (rajatsir-site, startup-coach-site), P10 Vastu Draw (vastu-draw), P13 Sumeet Vastu Project (sumeet-vastu).
- Shared services: IT Services (itservices-site, the central payment service) and MoneyPenny (moneypenny, credits and invoices).
- Goal: complete 1,455 Phase 1 points plus 100 DPDP steps. A 24-hour commercial release was requested; it is not feasible without owner approval gates.

## Status (registry tracker on master, 23 Dec 2026)
- 1,528 rows: OPEN 1,368; AUDITED 86; PARKED 71; DONE 2 (not proven); EXCLUDED 1. Zero rows proven.

## Findings so far
1. Phase 1 read-only audit of 60 repos: KEEP 55, MERGE 4, DELETE 1. Three private repos not verified (token problem during the audit).
2. Credit expiry function has no caller in the source. Refund events do not reduce credits (manual by design).
3. P08 status differs across three sources (registry, project map, dossier).
4. Five repos described as private are public. Two owner-named hosts do not resolve.
5. Billing dependency map: the console pay core calls MoneyPenny, off unless a feature flag is set. Console pay pages load the payment frame from IT Services. MoneyPenny calls IT Services endpoints (ping, credit-order, credit-verify). IT Services calls MoneyPenny. IT Services receives Razorpay webhooks for game sites.
6. Billing split plan: planning only. The billing code is live payment runtime, so each step needs owner approval.
7. Scrap removal: two repos cleaned by merged PRs (51 files). One PR held. Four whole repos await a token scope before deletion.
8. Unpushed work: 57 branches published as backup refs; 19 skipped (already on default branch).
9. UX rules (owner): simple flows; checkbox, radio, dropdown or text only where needed; mobile-first or laptop-first per product; Games quick start versus customised; Townhall publish choice; Vastu Draw and Sumeet Vastu mobile only.

## Questions (answer each one, say what is missing, do not invent facts)
Q1. Is this approach sound: map dependencies first, then a file-by-file table approved by the owner, then visibility, then a new repo, then PRs gated by audit PASS and green CI? What is missing?
Q2. Which three risks to the live payment flow are most serious, and why?
Q3. Give a step-by-step completion plan for (a) the 1,455 Phase 1 points, (b) the UX rules across products, (c) the billing split. Each step: owner approval point, verification check, rollback.
Q4. What evidence would you require before any product change goes live?

Keep the answer under 1,000 words. Use numbered steps.
