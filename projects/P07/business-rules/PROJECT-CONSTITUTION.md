# Project constitution: DPDP (P07)

1. The product is a DPDP help site for firms and institutions. It must not give legal advice; legal text is owner-only (DEC-P07-001, /dpa.html).
2. One source of truth for facts: data/veridian-facts.yaml in the product repo. Changes need owner approval.
3. Every release: CI green on the exact head, two independent audits PASS on that head, rollback id recorded first, live check after. (Gate from the owner, 11-12 Dec 2026.)
4. Live site deploys only by manual workflow (dpdp-app-deploy.yml, workflow_dispatch). A merge to main does not deploy.
5. No Supabase edge function deploy and no live database write without the owner.
6. No payment is taken by this site until the owner approves the payment rules (PAYMENT-RULES.md).
7. Internal working documents stay out of public branches (DEC-P07-001). Repo is private (DEC-P07-002, option B).
8. Plain English in all user-facing text; rupee sign for money; India only for the seller's place.
