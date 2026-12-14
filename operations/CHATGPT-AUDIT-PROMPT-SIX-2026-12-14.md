AUDIT REQUEST (IMPORTANT): is the release plan for SIX products on the right path, and is it being executed correctly?
Date of this request: 14 Dec 2026 (IST). Read only. Do not sign in anywhere, do not submit forms, do not change anything. If you see a secret, report the file and line only, never copy the value. If the answer is too long for one reply, deliver it in numbered parts and say what is still to come. Do not stop at a partial answer.

=== 0. WHAT I NEED FROM YOU ===
The owner wants to complete and COMMERCIALLY RELEASE six products: (1) GAMES (Home, Console, Lucky Draw, Bingo, Housie), (2) TOWNHALL RECORDS, (3) DPDP VERIDIAN, (4) PROJEXA (projects), (5) STARTUP RAJATSIR, (6) VASTU DRAW. An AI release coordinator (Claude, running many builder and auditor sessions) has been doing the work. Judge three things, with evidence:
 A. Is the coordinator on the CORRECT PATH to complete and release these six? What is truly done, what is left, and what is the honest remaining distance to a safe commercial release for each?
 B. Is the PROCESS right? Release gates, audit rounds, evidence rules, decisions taken for the owner, owner-only steps, and the registry. Where is it wasting effort or taking risk? Is the coordinator inventing work, weakening gates, hiding risk, over-claiming, or going in circles?
 C. Review the DAILY MARKETING ACTIVITIES repository too (repo daily-marketing-activities, registry project P01), as a separate section: is it sound, safe and useful, and what should change?
Give a clear verdict per product (ON TRACK, ON TRACK WITH CHANGES, OFF TRACK, BLOCKED ON OWNER) and what to do next.

=== 1. SOURCES (all on GitHub, organisation FChecklist; all repositories below are PUBLIC unless marked) ===
Governance registry (read this first): https://github.com/FChecklist/ops-register (branch master; it is PUBLIC now. It was private in your last audit, which used a zip).
Products and related repositories, https://github.com/FChecklist/<name>:
 GAMES: corporate-home (Home), corporate-console (Console), corporate-luckydraw (Lucky Draw), corporate-bingo (Bingo), corporate-tambola (Housie; open PRs 69 and 71), corporate-game-core, corporate-games-site, corporate-luck-by-chance, corporate-snakes-and-ladders, corporate-tic-tac-toe, corporate-push, games-ai-gateway, games-t99-cloud, games-testing, monopoly, Corporate-Games, cg-journey-tmp.
 TOWNHALL RECORDS: townhall-records (branch fix/townhall-089 is the release candidate; default branch townhall-items-2026-11-02), with related repos election, voter-list, meeting, mom-app, attendance, scheduler.
 DPDP VERIDIAN: veridian-dpdp (PRs 43, 44 and 47 merged; sign-in flag off), compliance-tracker, veridian-ai-os, veridian-brain, veridian-bridge, veridian-scripts, veridian-ui-kit, veda-advisors.
 PROJEXA: projexa (PR 492 under audit), sumeet-spec (the 111 requirements), compliance-tracker, veridian-ui-kit.
 STARTUP RAJATSIR: rajatsir-site (live 1.4.2; open PRs 14 and 18), startup-coach-site.
 VASTU DRAW: vastu-draw (live 1.0.8; relay not enabled), related: jyotish-engine, jyotish-code.
 DAILY MARKETING: daily-marketing-activities (site dailymarketingactivities.pages.dev), marketing-ledger (PRIVATE, unreadable: use the registry notes), ledger-reports (PRIVATE), domain-registry, api-hub, partner-circle, moneypenny, moneypenny-chat, itservices-site, claude-control, global-revenue-engine, lucifer-site (PRIVATE), proof-forge, infisuite-reverse-engineering, odoo-reverse-engineering, zoho-reverse-engineering, zai-sap-reports-queue.
 Full list: https://github.com/orgs/FChecklist/repositories. Study every repository above that bears on the six products and on daily marketing; sample the others only for secrets and for statements that conflict with the registry.
Live public pages named in the registry may be read with GET only.

=== 2. WHAT HAPPENED BEFORE (read these first; they are my history and your last review) ===
Your last audits and the coordinator's evaluation of them (in ops-register):
 - portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md (how each of your 12-priority audit points was handled)
 - projects/P06/CHATGPT-AUDIT-EVALUATION-2026-12-13.md (your Townhall audit and the response)
 - portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md
 - the two prompts used then: portfolio-chatgpt-audit-prompt.md and townhall-chatgpt-audit-prompt.md (kept in the owner's Downloads folder; the content is summarised in the files above).
Changes the coordinator made because of your suggestions are recorded as decisions DEC-PORT-001 to DEC-PORT-008 in operations/DECISION_REGISTER.md (for example: checklist totals computed from CSV, evidence reuse only for the same SHA, four completion levels Built, Audited, Live, Proven, a FAIL never turned into a PASS, GATE O-LIVE before PROVEN).
What the coordinator did since (13 to 14 Dec 2026): portfolio/STATUS-2026-12-14.md (written today; read it fully), NOW.md (pointer), operations/DECISION_REGISTER.md rows DEC-PORT-009 to DEC-PORT-012 and EXC-001, EXC-002, portfolio/RELEASE-PLAN-SIX-2026-12-13.md (the plan to judge), GATES.md (the release gates), projects/P05 to P10 (CURRENT_STATUS.md, BLOCKERS.md, NEXT_ACTIONS.md, KNOWN_ISSUES.md), the registers VERSIONS.csv, releases.csv, version-history.csv, tests.csv, audits.csv, checklists/CL-*.csv and checklists/INDEX.md, audit-reports/2026-12-13/ (live probes, device walks), and ops-register pull requests 202 to 242 (https://github.com/FChecklist/ops-register/pulls?q=is%3Apr).

=== 3. THE RULES THE COORDINATOR WORKS UNDER (judge whether they are right) ===
 - Owner-only actions, never done without the owner's own approval: payments; reveal, copy or change secrets or keys; DNS, Cloudflare settings and bindings; Supabase production settings; apply or reverse a live database migration; live database writes; send real e-mail, SMS or WhatsApp; real payment or refund; legal or privacy commitments.
 - Gates: required CI green on the exact head; two independent audit PASS on the exact head (auditors are not builders); a FAIL stays FAIL (DEC-PORT-007); accepted risk is a separate explicit exception; rollback id recorded before deploy; deploy the audited head; live checks after; registry updated.
 - The owner delegated business decisions to the coordinator ("accept the recommendation on my behalf"), keeps repositories PUBLIC and Cloudflare JavaScript detections ON.
 - No redevelopment: no new repos, no duplicate database, API or gateway; change-based testing.

=== 4. STATE TO CHECK (the coordinator's claims; verify each against the repositories and registry) ===
 VASTU DRAW: live 1.0.8 (deployment 11aa1ffc-bacb-46db-a787-fbaec4b3db0a, commit 3acfc722, rollback ee4493f1-f617-462b-89d3-38619cfd6ecf). Sync relay Worker deployed but NOT enabled (owner Cloudflare clicks pending). CL-VDRW 84 of 100 YES.
 DPDP VERIDIAN: sign-in feature BUILT and merged with the flag OFF (veridian-dpdp PR 44 merge 4451722a after two audit PASS on head dbaf4530; PR 47 docs and tests). Migrations 0001 and 0002 applied to the verdian-ai database on 13 Dec 2026 on the owner's instruction; 0003 not applied. Not live for users. Many owner switch-on items.
 TOWNHALL RECORDS: NOT audited. About 38 audit rounds on branch fix/townhall-089 each found a new narrow point (check-in wording, free-text notices, phone and e-mail guard, data surviving erasure). The coordinator removed the scan allow-list entirely and keeps sending findings to the builder. Question for you: is this loop the right approach, or should scope be cut, an exception taken, or the design simplified? What would you do?
 PROJEXA: nothing release-ready. PR 492 (end-to-end test changes) failed two audits; many weakened assertions justified in the PR body; a write guard for the Meridian test organisation was added. 93 of 111 requirements on record.
 STARTUP RAJATSIR: live 1.4.2; payment removed, free booking; owner steps B-23 and B-24 pending.
 GAMES: Lucky Draw 1.6.10 (EXC-001 disclosed), Bingo 1.8.12, Housie 1.17.15 live. Housie PRs 69 (write caps) and 71 (reload restore) in review; test-login gating decided (empty by default, local .dev.vars only).

=== 5. WHAT TO AUDIT, PRODUCT BY PRODUCT (six products, then daily marketing, then governance) ===
For each of the six products:
 1. COMPLETED, with evidence (version, deploy id, rollback id, commit, test result, audit result, file path). Separate built, merged, deployed, verified live, walked by a person. Flag every claim you cannot verify or that conflicts with VERSIONS.csv, releases.csv, tests.csv, audits.csv or the repository.
 2. PENDING: every open item, owner (human owner, builder, auditor), blocker and size.
 3. DISTANCE TO COMMERCIAL RELEASE: what exactly stands between today and a safe commercial release; what is owner-only; what the coordinator can do alone.
 4. RISK: security, privacy (DPDP, personal data in public logs, erasure), money, legal wording, overclaims in product copy. Check the product code for secrets and for private-looking material.
 5. VERDICT and next step, who does it, what "done" means.
Then:
 6. DAILY MARKETING ACTIVITIES (repo daily-marketing-activities; registry projects/P01; site dailymarketingactivities.pages.dev; marketing-ledger is private): what it does, whether it follows the rules in the registry (no sending of real messages or posts without approval; idempotent; no secrets), quality of the content and the site, SEO and CRO basics, how it links to the six products, what is stale or risky, and what to change first.
 7. GOVERNANCE: is GATES.md followed in practice; does the "two independent PASS on the exact head" rule produce real safety or only endless rounds (see Townhall); are audit prompts leading the auditors; are decisions the coordinator took "for the owner" within what the owner delegated, and well recorded; are version sources (registry, repository, database) in sync; are checklist counts consistent; are the 30-minute logs, NOW.md and status notes trustworthy; is the coordinator hiding failures or marking things done early. Suggest a better process, including how to end loops safely (for example a bounded number of rounds, severity thresholds, an explicit accepted-risk exception signed by the owner).
 8. SECURITY AT PORTFOLIO LEVEL: public versus private repositories, anything private-looking that is public (for example corporate-internal-notes), secrets in files or history (location only), registry statements that conflict with the public code.

=== 6. METHOD ===
Work product by product, then daily marketing, then governance. For each, read the registry files (profile, status, blockers, next actions, known issues, register rows), then the repository (tree, README, CHANGELOG, VERSION, tests, CI workflows, open and recently merged pull requests and their review comments). Quote file paths and line numbers. Compare the registry's claim with the code. Do not report anything as verified unless you read the evidence yourself. If a repository is private or unreadable, say so and use the registry notes.

=== 7. OUTPUT FORMAT ===
 A. Verdict in 15 lines or fewer: are we on the correct path, yes or no, and why; an honest completion estimate per product (percent to commercial release and how derived).
 B. Table, one row per product (six rows plus daily marketing): product | completed (evidence) | pending | owner of pending | distance to release | main risk | verdict (ON TRACK, ON TRACK WITH CHANGES, OFF TRACK, BLOCKED ON OWNER) | confidence.
 C. Findings register: ID | severity (Critical, Major, Minor) | repo or registry file:line | finding | impact | suggested fix. Mark each finding as concerning the coordinator's process, a product defect, or an owner decision.
 D. Cross-product root causes of slow progress, ranked, with evidence; and what the coordinator should STOP doing.
 E. Governance review and a proposed improved process, including a clear way to close audit loops and release safely (what to accept as a recorded risk, what must never be accepted).
 F. Daily marketing review (section 5.6) with a first-week plan.
 G. Recommended order of work for the next 7 days; what only the owner can do (a short owner click list); what the coordinator can do alone.
 H. Coverage statement: what you read fully, partly or not at all, and why.
 I. Secrets or credentials seen (file and line only). J. Open questions for the owner.
Be exact and honest. A short correct answer is better than a long uncertain one. This review decides whether the owner keeps the current path or changes it, so treat it as important.
