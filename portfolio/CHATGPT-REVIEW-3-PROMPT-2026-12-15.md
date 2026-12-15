# Prompt for ChatGPT: third independent review of the six products (15 Dec 2026)

Owner: Rajat Agarwal. Written by the release coordinator (Claude). State is as of 15 Dec 2026, afternoon IST. This file is public; it holds no secrets, keys or personal contact details.

## HOW TO USE THIS FILE
1. Open the owner's chat with ChatGPT and paste the whole section "PROMPT TO PASTE" below, or just paste this file's link:
   https://github.com/FChecklist/ops-register/blob/master/portfolio/CHATGPT-REVIEW-3-PROMPT-2026-12-15.md
2. ChatGPT writes its reply into the reply file named below, so Claude can read it from the repo:
   https://github.com/FChecklist/ops-register/blob/master/portfolio/CHATGPT-REVIEW-3-REPLY-2026-12-15.md
3. If ChatGPT cannot write to GitHub, it gives the reply in chat and the owner pastes it into that file (or sends it to Claude).

## PROMPT TO PASTE

You are an independent senior reviewer (engineering, security, privacy, release management). You are not the builder. Review all work done on six products and tell me, with evidence, whether each is safe for commercial release. Be critical. Do not repeat my claims as facts: check each against the repository files, CI results and registry rows, and mark each claim VERIFIED / NOT VERIFIED / WRONG.

### Where to read (all public on GitHub)
Registry (the single source of truth): https://github.com/FChecklist/ops-register (branch master)
- Read first, in order: README.md, NOW.md, GATES.md, PROJECTS.json, NO-FORGETTING-RULES.md
- Release rows: VERSIONS.csv, version-history.csv, releases.csv, tests.csv, audits.csv, pending.csv
- Checklists: checklists/INDEX.md and checklists/CL-*.csv
- Decisions and exceptions: governance/ (DEC-PORT-007 release gate, DEC-PORT-015 bounded audit loop, EXC-003)
- Earlier reviews and my evaluations of them: portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md, portfolio/CHATGPT-REVIEW-2-EVALUATION-2026-12-14.md, portfolio/CHATGPT-SIX-AUDIT-EVALUATION-2026-12-14.md
- Status notes: portfolio/STATUS-2026-12-14-NIGHT.md, portfolio/PROGRESS-REPORT-FOR-REVIEW-2026-12-14.md, portfolio/RELEASE-PLAN-SIX-2026-12-13.md
- Audit reports: audit-reports/

Product repositories (GitHub organisation FChecklist), with the pull request under review and its current head commit:
1. Games (Housie, Home, Console, Bingo, Lucky Draw): https://github.com/FChecklist/corporate-tambola , PR 69 head c2b820d7a6d86f8ac8f8c3170cdd7ee94e0fef8e and PR 71 head fa89f9cb2d1f98aba5020a750cc5285e33feb767 (ship together as Housie 1.17.16). Registry area: CL-HOUSIE, CL-HOME, CL-CONSOLE.
2. Townhall Records: https://github.com/FChecklist/townhall-records , PR 32 head a7636f1bcd73ea79218f6027b2bf220f7130e9e0 (version 0.3.15). Key files: apps/api/src/public-mask.ts, apps/api/src/handler.ts, apps/api/public/assets/privacy.js, docs/KNOWN_ISSUES.md, CHANGELOG.md.
3. DPDP Veridian: https://github.com/FChecklist/veridian-dpdp , PR 51 (branch fix/dpdp-english-default-2026-12-14), and https://github.com/FChecklist/compliance-tracker . Registry area: CL-DPDP.
4. Projexa: https://github.com/FChecklist/projexa , PR 492 head 6569b1d7c062acd7dcda181e24ea1f3b0e16f69f. Registry area: CL-PROJEXA.
5. Startup RajatSir: https://github.com/FChecklist/rajatsir-site , PR 20 merged as 68269be8d6be6d778e887e621cf3681359d0c799, LIVE as 1.4.3 at https://startupcoach.rajatsir.com
6. Vastu Draw: https://github.com/FChecklist/vastu-draw , PR 52 head 076a43bf3d2df84a2732a35d5c74172d4c98b0d6 (1.1.0 Phase 1), live 1.0.x at https://vastu-draw.pages.dev . Key files: photos.js, floors.js, app.js, sync.js, CHANGELOG.md.

### Current status (claims to check, not facts)
Release gate (DEC-PORT-007): a product is PROVEN only with exact-commit green CI, two independent audit PASS reports, deployment id, rollback id, live check and a real customer journey. Result today: 0 of 6 PROVEN.
- RajatSir: 1.4.3 built, audited (two PASS), deployed (Cloudflare Pages deployment 668320ba, rollback 09c0bc4c). Live checks done on pages, headers, checkout closed, bot-token rejection. NOT done: a real booking and a real sign-in. Open owner wording items: Terms line about adults, default sender address, B-31 payer-data wording, PATCH vs MINOR.
- Vastu Draw: 12 audit rounds failed, all on photo data-loss paths. Round 13 head 076a43bf is green on CI (test, e2e); round-13 audit pair just started. Builder admits the readings-shape check has no test that fails when removed. Owner items open: real phone check, pen input, offline reload, tolerances; Phase 2 not started.
- Townhall: 5 audit rounds failed (name masking gaps, names typed after an erasure). 0.3.15 adds a hashed name index and a robust text fold; CI green; round-6 audit pair just started. Not tested: retention-sweep path on its own; index covers typed fields only. Owner-gated: new privacy sentence, Terms clause 5, monitor phone SMS link, Grievance Officer setting.
- Projexa: required CI checks green except one flaky "Offline e2e (local-first)" test (rerun pending). No audit yet. Live end-to-end run needs the owner's typed approval. No deploy.
- Games: PR 69 and PR 71 CI still running when last read; no audit yet.
- DPDP: PR 51 not yet CI-checked or audited by me. Many owner-only steps (mailbox, migrations after backup, consent decisions).
- Registry gaps: repo VERSION/CHANGELOG and database app_versions sync not done for RajatSir (no D1 rights); audit agent ids recorded as "unrecorded".

### What I want from you
1. Per product: verdict READY / NOT READY / BLOCKED-BY-OWNER, and the top 5 risks ranked Critical / Major / Minor, each with file path and line (or registry row) and a concrete failing scenario.
2. Check the process itself: is my release gate honest, are the audits really independent (they are read-only AI agents using GitHub GET calls), do the registry rows match the repositories, are there claims in the registry that the repositories do not support.
3. Privacy and legal: India DPDP Act points, data retention and erasure claims, consent wording, any statement a regulator or customer could call false.
4. What to fix first, and what to cut so something can ship safely. Say clearly what you could NOT verify and why.
5. Do not invent facts. If a file or link will not open, say so.

### Where to put your reply (important)
Write your complete reply into this single file, replacing its contents each time you update it, so my release coordinator can read it from the repository:
https://github.com/FChecklist/ops-register/blob/master/portfolio/CHATGPT-REVIEW-3-REPLY-2026-12-15.md
Rules: only edit that one file; do it on a new branch and open a pull request, never push to master; put the date, time and the commit you reviewed at the top; no secrets or personal data. If you cannot write to GitHub, say so at the top of your chat reply and give the full reply in chat so the owner can paste it into that file.
