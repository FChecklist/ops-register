# All .md files created or changed in the last 30 days: what, where, why (BOSS, 2 Dec 2026)
Full list with one line each: MD-INDEX-30DAYS-2026-12-02.csv (1,303 files; area, folder, file, date, title). Scope scanned: marketing-ledger, ops-register, memory, C:\ct root. Product repos (dpdp-canon alone has 516 changed .md) are covered by the per-product STATE notes.

| Where | Files | What | Why it exists |
|---|---|---|---|
| marketing-ledger/api-spend/outputs | 425 (+2) | Output text of cheap-model (Haiku 5.5) jobs run in the cloud 19-29 Nov: console reviews, probes, audits-by-model. SUMMARY.md and PRE-AUDIT-INDEX.md say plainly "model text, NOT an audit" | Owner order 19 Nov: use up the daily API budget (USD 20/window) on real gated work |
| marketing-ledger/api-runner | 291 | Job runner README + 283 agent-prompts (e.g. attendance audit-fix rounds 1-4) + 7 prompts | The prompts that fed the cloud runs above |
| marketing-ledger/boss | 86 (+180 in boss/memory) | AUDIT-* (43 audits: Bingo PR13/14, Tambola PR43 5 rounds, Moneypenny PR7 x2, console, home, TTT, Snakes, Luck, Townhall, DPDP, rajatsir, attendance PR1-4, voter-list PR10/11), DEPLOY-* (7: bingo 1.6.0, housie 1.13.0, luckydraw 1.5.3, dpdp 0.1.0, rajatsir 1.1.0, townhall 0.3.0, dma sender), PLAN-* (games-payments, projexa-api-split, veridian-to-cloudflare, AT1 attendance split), SPEC-* (139 mark, credit price block), STUDY/REVIEW, WORKLIST-13-SEGMENTS, READ-FIRST, PRIORITY-CHECKLIST, TICK-LOG, SALES-MANAGER-BRIEFING | The audit-and-deploy evidence trail required by the rules (two independent audits, rollback ids) and the master worklist |
| marketing-ledger/boss/memory | 180 | Copies/backups of memory notes (owner rulings, states) | Safety copy of memory in git |
| marketing-ledger/plans | 47 | Master plan 16 Nov; Moneypenny design set 17-19 Nov (credit system assessment, integration flow, terms, chat design, go-live checklist, handover, organizer credits spec, pay-standard audit, wallet audit root causes); P1 plans 20-21 Nov; VERSION-AND-KNOWLEDGE-STANDARD 20 Nov; 100-point plan for six sites + SEO/AEO/GEO 28 Nov; PLAN-complete-games-townhall 28 Nov; SEGMENTS-20; global-language plan; research (bingo/housie variants by country, townhall feature matrix, pricing); HOA rules datasets (US states, UK, India, CA/AU, NZ/IE/ZA/SG/MY, China); games-gap CHANGE-DOCUMENT; VERSION-MAP | Planning and research behind each owner order |
| marketing-ledger/suite-smoke | 19 | Smoke test plans/results (paper-only, 0 PASS cases at 28 Nov) | Smoke-testing programme (to be made runnable, plan item I1) |
| marketing-ledger/email, linkedin, sms, video, facebook, instagram, youtube, digital-marketing | 20+17+3+19+2+2+2+4 | Daily marketing logs, runbooks, owner rules (e-mail: no unsubscribe line, one mail per 6 months), daily video script cards, LinkedIn runbook v2 | The 15-point daily marketing plan (owner order 13 Nov) |
| marketing-ledger/compendium (12), moneypenny-chat (2), api-hub (5), partner-circle (1), registry (2), ui-freeze (1), root (5) | 28 | Four-month compendium, Moneypenny Chat log (audit rounds r8/r9), API Hub notes, domain/product registry | Single-source history for the products |
| ops-register | 12 + automation 1 + state | NOW, BOSS-PROMPT, PLAN-points, PLAN-end-to-end, PLAN-to-2dec, FINAL-2dec (draft), CHECKLIST-REWORK, MARKETING-STATUS, MASTER-PLAN-100, NO-FORGETTING-RULES, MASTER-REGISTER-README, TOWNHALL-FLOW-REVIEW; CSVs (releases, audits, pending, tests, products, websites, pages) | Created 28 Nov - 2 Dec: the operations git the owner ordered (this session wrote most of it) |
| memory | 136 | One note per owner ruling/state (see MEMORY.md + index-archive) | Survives session resets; written so BOSS does not forget |
| C:\ct root | 6 | Handover/protocol files e.g. HEAVY_JOB_PROTOCOL.md | Rules for heavy jobs on the 3 machines |
| Product repos | 500+ in dpdp-canon etc. | CHANGELOG/KNOWLEDGE/docs per product | Version notes and knowledge per owner rule |

## Files that already contain work the plan needs (read these before any new plan; they were NOT reflected in my 2 Dec master plan until now)
- plans/MONEYPENNY-GOLIVE-CHECKLIST, MONEYPENNY-INTEGRATION-FLOW, MONEYPENNY-CHAT-DESIGN, ORGANIZER-CREDITS-DESIGN/PANEL-SPEC, WALLET-AUDIT-ROOT-CAUSES, boss/AUDIT-moneypenny-pr7-a1/a2: Moneypenny credits + chat design, build, 7+ audit rounds.
- boss/PLAN-games-payments: Console -> Moneypenny Credits -> IT Services -> Razorpay for all games (owner order 27 Nov); STUDY-tambola-pay; REVIEW-credit-routing; SPEC-credit-price-block.
- boss/PLAN-veridian-to-cloudflare and PLAN-projexa-api-split: how Veridian/DPDP and PROJEXA leave Vercel/Supabase (exactly the paused-Vercel problem, G7 in my plan).
- boss/WORKLIST-13-SEGMENTS and plans/SEGMENTS-20, ACTION-PLAN-100-global-sites, PLAN-complete-games-townhall: the earlier master plans; my MASTER-PLAN-100 must be reconciled with them, not replace them.
- boss/AUDIT-townhall-flow (22-step flow gap audit), WAVE0-townhall, PLAN-AT1-attendance-split: Townhall split state.

## Honest notes
1. Many of these are overlapping plans written on different days; the newest and the owner's own words win: ops-register NOW.md + MASTER-PLAN-100 + the five STATE notes (being written now) are the live set.
2. api-spend/outputs are model text, not audits: never cite them as audit PASS.
3. Next step (running): the STATE investigators read these files per product; I will then reconcile into one plan and mark what is already done, so nothing is re-built.
