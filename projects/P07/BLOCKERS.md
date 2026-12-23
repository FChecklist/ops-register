# P07 blockers and owner items

| # | Item | Type | What is needed |
|---|---|---|---|
| 1 | 0.2.3 source | RESOLVED (was ACCESS REQUIRED) | Found at compliance-tracker d6c05ae1352c6332d906dc2edf92276f87a00e00. Keep. |
| 2 | Which internal documents would become public in veridian-dpdp (PR #4 audit) | OWNER-ONLY | Owner decides the list. Candidates: dpdp-app/docs/icp/*, docs/eval/*, docs/knowledge/*, OPERATIONS.md, DEPLOY.md, USE-CASES.md, VISITOR-ANALYTICS.md, TEST-REPORT.md, AI-LINK-SIMULATION-REPORT.md, data/claims-register.yaml, data/veridian-facts.yaml, brand/logo-options/*. Owner also decides PR #4 (close, or keep private). |
| 3 | Legal text for /dpa.html | OWNER-ONLY | Owner writes or approves the text. No agent drafts legal text for the live site. |
| 4 | Release 0.2.7 (PR 7 + PR 8) | OWNER-ONLY decision after gates | Gates: two audits PASS on the exact commit (in progress), rollback id recorded and verified (not verified yet: Pages deployment ids are not reachable from this session), item 2 decided. Merge to main deploys dpdp-app automatically (CL-DPDP-11). |
| 5 | Personal Gmail as backup mailbox | OWNER-DECIDED: keep for now (11 Dec, plan section 26) | Found in tracked files: workers/dpdp-inbound-mail/README.md, wrangler.toml fallback, db migration 0658 seed row. Owner may later move to a role mailbox. |
| 6 | Supabase edge functions deploy for mail (0.2.4 to 0.2.7 mail changes) | OWNER-ONLY | Needs a Supabase deploy by the owner or the ops session. Not done here. |
| 7 | Moneypenny chat, payment switch, Razorpay path check (CL-DPDP-09) | OWNER-NEEDED / LATER | Not started. |
| 8 | Rollback ids for live 0.2.3 | UNVERIFIED | Registry says deploy 1b057898, rollback 8a0f420e (also 84a4c821 in CL-DPDP-11). Cannot confirm from here. Owner or Cloudflare Pages check. |
| 9 | Other owner items in the 100-step count (22) | OWNER-NEEDED | List is not in this repo. |
| 10 | Failing app tests | RESOLVED on PR #8 (CI green, 941 pass). Real remaining gap: sign-in mail route and compliance-tracker mail code must match the 139 rule in their own repo (compliance-tracker PR #2235 open, not merged). | Merge decision for PR #2235 is an owner decision. |

## Decisions and gate records (12 Dec 2026)
- **DEC-P07-001 (public documents):** recommended option recorded: no internal documents are published. The /dpa.html legal text and any list of documents to publish stay on the owner list. Source: coordinator message, under the owner's delegation ("choose the recommended option").
- **Rollback id, verified 12 Dec 2026 read-only** (`wrangler pages deployment list --project-name veridian-dpdp-app`): newest Production deploy is **1b057898-566b-4154-a052-a9037710f855** (main, commit d6c05ae = live 0.2.3). 8a0f420e is the old 0.2.2 deploy and is NOT the rollback.
- **Release 0.2.7:** deploy the audited head 5fbc0a5 (veridian-dpdp PR #8, on top of PR #7) through the existing workflow dpdp-app-deploy.yml (Cloudflare Pages only; no Supabase edge function deploy; no database write).

## Proposal (OWNER decision): how 0.2.7 source reaches main without publishing internal files
Status: proposal only. Nothing changed.
- Option A (recommended): create a private repo (e.g. dpdp-app-private) holding the full dpdp-app tree incl. docs/ and data/, deploy from it; keep veridian-dpdp public with only the public-facing files (a sanitised resync, reviewed by two audits). Needs owner: create the repo, choose visibility, and set the Pages secrets for it.
- Option B: keep veridian-dpdp private (visibility change) so docs/ can merge. Needs owner: visibility decision.
- Option C: strip internal paths from PR 8 (docs/, data/ governance files, brand drafts) with a re-build and re-audit. Note the build needs data/veridian-facts.yaml, so that file must move, not be deleted.
Until one is chosen, PR 7 and PR 8 stay open. The live site runs 0.2.7 from 5fbc0a5 (deploy run 48936333177).

## DEC-P07-002 (12 Dec 2026): private path = option B
- Decision: FChecklist/veridian-dpdp made PRIVATE by the coordinator (was public, 0 forks). Recommended option under the owner's delegation.
- Effect: PR 7 and PR 8 publish nothing new. The deploy workflow is workflow_dispatch only, so a merge to main does not deploy. CI on push to main runs tests only.
- How to reverse: set the repo back to public in GitHub repo settings (Settings > General > Change visibility). Owner or coordinator only.
- Owner-only items unchanged: /dpa.html legal text; Supabase edge deploy; any live database write.

## Owner asks from the flowchart review (12 Dec 2026, one line each)
- D03: review the pricing wording on PR #11 (trial pack and online payment "not yet available").
- D07: name the support address and run one receipt test.
- D11: approve a deletion test on the console once built (step 68).
- D13: confirm the payee and price rule (IT Services payee; price rule).
- D14, D15, D16: approve one real low-value payment test (steps 52-54, 59-60).
- D19: decide the retention period (step 67).
- D20: confirm the placeholder anon key in the CI workflow is a public value.
- D21: choose the replacement operator address; then the four tracked files change (db migration 0658, OPERATIONS.md, workers README and wrangler.toml).
- R15: try the rollback once, using projects/P07/ROLLBACK.md (dashboard steps).
- R19: name the person who watches errors and uptime.
- R20: approve projects/P07/SUPPORT-STEPS.md before the first customer.

## DEC-P07-004 (12 Dec 2026): RLS line accepted in the owner-apply roles file
- Decision: the row-level-security line in db/console/0001_console_roles.sql stays, as part of the table definition (safe by default). Recommended option, owner delegation; coordinator decision.
- The file is marked NOT APPLIED and changes no live database by itself. Applying it is a live database write and stays OWNER-ONLY, after a backup.
- Proof nothing runs it: grep of the whole repo for "0001_console_roles" and "db/console" finds no reference; no CI step, script or migration runner reads db/console.
- Head under audit: 924c1d8 (PR veridian-dpdp #10).

## DEC-P07-005 (12 Dec 2026): sign-in lock and plus-tag rule
- Decision (coordinator, owner delegated recommended options):
  1. Sign-in lock is NOT extended by repeated failures during a lock. Five failures in 15 minutes lock the address for 15 minutes from the failure that trips it. The counter resets when the lock ends. Reason: stops an attacker locking a real user out indefinitely.
  2. Plus-tags: the RATE LIMIT counts the address with the plus-tag removed, so aliases cannot dodge the limit. The one-time link is still sent to the exact address typed.
- Implemented on veridian-dpdp PR #12 (feat/p07-console-signin-part2-2026-12-12, head 88b2bbe), tests first. CI pending at time of writing.

## DEC-P07-006 owner asks (12 Dec 2026)
- **Legal text (owner only, do not edit by agents).** These present-tense sentences say Razorpay takes payments now. The owner decides the wording. Exact sentences (from the live copy of 12 Dec):
  1. public/terms: "Razorpay (card and UPI payments, in its own payment window through the Razorpay account of IT Services by Rajat Agarwal; we keep its payment reference, never card numbers)"
  2. public/privacy: "For payments made through Razorpay we keep Razorpay's reference numbers, the payment method, the card network, the last four digits of a card, the bank's name, a masked UPI id and the bank's reference number."
  3. public/privacy (subprocessor table): "Razorpay: Taking card and UPI payments in its own payment window (through the Razorpay account of IT Services by Rajat Agarwal); it tells us a payment succeeded and its reference."
  4. public/subprocessors: "Razorpay: Takes card and UPI payments in its own payment window, through the Razorpay account of IT Services by Rajat Agarwal."
  5. public/contact: "Online payments are processed by our payment partner Razorpay, through the Razorpay account of IT Services by Rajat Agarwal."
  Also in terms: "a Google mailbox used by our operator to receive mail forwarded from dpdp@veridian-aios..." (see D21: personal mailbox, owner decision).
- **Firm and institution hero notes** (dpdp-firm, dpdp-institution) still say "₹99 for your first 3 months" without the not-yet label. Owner or coordinator to decide the wording (not changed in 0.2.8).

## BillingPanel "Pay online" when payment is off (verified 12 Dec 2026)
- Live GET of the payment function returns 405 "POST only", so the switch cannot be read with a GET. A POST would create an order, so it was not sent.
- In code: the function answers 503 with code not_enabled when keys are missing (supabase/functions/dpdp-pay/index.ts:114); the app maps that to a calm line, "Online payment is not available right now. Please try again in a few minutes, or write to dpdp@... and we will help." (dpdp-app/src/lib/api.ts:662, dpdp-app/src/components/BillingPanel.tsx:211). No raw 503 is shown, so no code change was needed.
- Still unverified live: what the user sees on the live button. Owner can check once in a browser.

## Owner ask (0.2.8 refund text, 12 Dec 2026)
- public/refund/index.html line 66: "The refund goes to the original payment method (UPI, card, net banking…)". Conditional policy text, not a claim that payment works today. Owner decides whether it stays. Exact sentence as above. Legal text: not edited by agents.

## Owner ask (12 Dec 2026): Gmail dot aliases
- Should the sign-in rate limit and lock treat Gmail dot variants ([redacted e-mail] and [redacted e-mail]) as one mailbox, as they already are for plus-tags (DEC-P07-005)? Recommendation: yes. Reply yes, or no, or name another rule.

## Owner ask (shipping policy sentence, 12 Dec 2026): set-up timing
- Live sentence (public/shipping/index.html, kept unchanged in 0.2.9): "We set up access and send the sign-in details to the email address on your order, normally within one working day after we have your order or payment confirmation."
- Proposed sentence (not applied): "We set up access and send the sign-in details to the email address on your order, normally within one working day after we have your order."
- Why: the proposed text drops the payment dependency, which is a delivery promise. Owner decides the wording (policy page, owner-only).
## Owner decision (12 Dec 2026): does a sign-in request reveal a lock?
- A person who asks for a link for an address gets "check your e-mail" when the address is free, and an error ("try again in 15 minutes") when it is locked or rate-limited. So a typed address can show whether it has recent failed or repeated link use. Honest options: (a) keep it (current; the lock must be visible to be truthful); (b) always say "check your e-mail" (untruthful when no link is sent; not recommended); (c) owner names another rule. Recommendation: (a), with the wording "try again later" instead of a fixed wait.

## Must-fix before the console sign-in route is mounted (for the mounting PR; coordinator gate required)
Recorded 12 Dec 2026. Also in veridian-dpdp docs/KNOWN_ISSUES.md.
1. A failed link send is silent: the service must catch a send failure, write an audit line (`signin_link_failed`, hashed actor, no token) and log it. Today the user is told a link was sent.
2. The unawaited send must survive the response: keep it alive with the host's `waitUntil` (or equivalent). Otherwise a serverless host can stop it.
3. Owner to confirm the failure-history retention value used by the store adapter (keeps history long enough for the 15-minute lock and burst window).
4. Owner to apply db/console/0001 and db/console/0002 (DRAFT, NOT APPLIED) after a backup. Live database write: owner only.
