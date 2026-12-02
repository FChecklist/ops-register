# PROJEXA dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv, BOSS-PROMPT sections 11-12, STATE-PROJEXA, COMPARE-VERIDIAN-PROJEXA, STATE-PLATFORM, STATE-CLOUDFLARE, STATE-ALL-REPOS/PAGES), repo FChecklist/projexa (CHANGELOG.md, KNOWLEDGE-MAP.md, README.md, AGENTS.md, CLAUDE.md, vercel.json, package.json, public/version.json via git; fresh blobless clone with full history at C:\ct\docs2\projexa), memory notes (projexa-*, vercel-projexa-only-decision, product-and-domain-architecture, market-focus). Live sites were NOT re-checked broadly: live facts are what STATE-PROJEXA recorded on 2 Dec 2026 ("STATE"). Anything not confirmed is "unchecked".

## 1. Identity
- **What it is.** "PROJEXA - Construction Intelligence AI OS": project management for construction and interior fit-out (BOQ, daily progress, RFIs, change orders, procurement, labour, finance, CRM, HR, GRC, meetings, the VERI assistant; "38 modules, one core"). Founder and face: Sumeet S Aggarwal (PMP, interior designer, Dubai). It is the "Sumeet project" in the owner's product list.
- **Who it is for.** Owner ruling 1 Dec 2026: market = UAE (AED, 5 percent VAT mentioned). Construction and interior fit-out firms.
- **IMPORTANT: PROJEXA is a SEPARATE app from Veridian/compliance-tracker.** Its own repo, own Vercel project, own dev port 3100. It has its own Supabase project (`evpckeuxgvahguwsaeul`, named "projexa") only for sign-in/tenant plumbing, while all construction data comes from compliance-tracker's `/api/v1/projexa/*` on the Vercel project `veridian-compliance-ai` (Supabase project `pcrjmlpuqsbocqfwoxod`). Never assume a change or migration on one reached the other (compliance-tracker CLAUDE.md).
- **Addresses.** Main: https://projects.projexa-ai.com. https://projexa-ai.com and https://www.projexa-ai.com answer 308 to it; https://projexa.vercel.app answers 200 with a nearly empty page; mom., facilities., helpdesk. under projexa-ai.com answer 404; projexa-smoky.vercel.app is a duplicate (STATE, STATE-ALL-PAGES). Older owner plan (29 Oct) named fitout.projexa.com and projexa.com: not used; projexa-ai.com is the real domain.
- **Repo.** FChecklist/projexa (PUBLIC), default branch `main`. 705 commits, first 2026-07-08.
- **Hosting.** **Vercel** project `projexa` (NOT Cloudflare), region bom1. projexa-ai.com is NOT in the Cloudflare account (STATE-CLOUDFLARE). Data API on Vercel project `veridian-compliance-ai`. Offline/local-first pieces exist (service worker `/sw.js` per deploy, `/local` offline page).
- **Local clones.** C:\ct\px-uae (branch `noindex-token-pages-2026-12-01`, commit 52c8c165, behind main only by the merge commit); C:\ct\projexa (old, branch `test/r92-diag`, 15 Oct: do not use); C:\ct\ct is compliance-tracker (the backend), a different repo. Fresh doc clone: C:\ct\docs2\projexa (read only, partial checkout).

## 2. Now
| Item | Value |
|---|---|
| Live version | **0.2.2** (live /version.json, released 2026-12-01 17:36Z = 23:06 IST) |
| Deploy id | dpl_5ANg9fCu797j1HhzyehSakjXpmLt (releases.csv) |
| Rollback id | dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG (the 0.2.1 deployment) |
| Commit | 1b22298 (merge of PR #505). The live version.json says `"commit": "see git history"` (no sha: fault). |
| Branch that deploys | `main`. `vercel.json` has `git.deploymentEnabled.main = true`, so **a merge to main starts a Vercel production build**; its `ignoreCommand` skips non-main branches and commits that touch only .md, .jsonl, .csv or .github files. |
| Switches and flags | No payment switch exists (no billing code at all). No Moneypenny. Vercel state is unreconciled: notes in compliance-tracker say Vercel is "paused and locked" (R76/R87) but both Vercel projects answer 200 and PROJEXA deployed three times on 1-2 Dec. Owner gate G7. |
| Honest status | Built + Audited + Live. NOT Proven: no signed-in journey, data proxy call or payment walked live (no login allowed to the session that wrote STATE). Release about 75 percent, commercial about 15 percent. |
| Data proxy | `https://veridian-compliance-ai.vercel.app/api/v1/projexa/dashboard`, `/projects`, `/reports/project-status` answered 401 (up, needs sign-in); `/api/health` there answered 200 `db up` (STATE). |

## 3. Version history
Version numbers started on 21 Nov 2026 (0.1.0 baseline = the version already in package.json). There are no git tags. Before that the CHANGELOG has dated, UNNUMBERED entries (27 headings in all, 2026-08-24 to 2026-09-08 and earlier). No gap in the numbered range 0.1.0 to 0.2.2.

| Version | Date | What changed | Why | PR / commit | Deploy (rollback) |
|---|---|---|---|---|---|
| 0.2.2 | 2026-12-01 | `robots noindex, nofollow` on the private-token pages under /share/, /shared/ and /invite/ (three layout files + test). robots.txt unchanged. | Private links should not appear in search. | PR #505, merge 1b22298 (a5307b4, 52c8c16) | dpl_5ANg9fCu797j1HhzyehSakjXpmLt (rb dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG) |
| 0.2.1 | 2026-12-01 | Adds /robots.txt (allow all, names the sitemap) and /sitemap.xml (2 pages: / and /how-it-works). | Both answered 404. | PR #504, merge 481bd36 (8898eab) | dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG (rb dpl_HYrMRqQtVuTfQA2U6h9XipEEQmVy) |
| 0.2.0 | 2026-12-01 | Public page example now UAE: sample project Villa 12, Jumeirah, AED figures (six text strings in `messages/en.json`); version.json added. No price, behaviour or data change. | Owner order 1 Dec: target market UAE. | PR #503, merge 0679a42 (395154c) | dpl_HYrMRqQtVuTfQA2U6h9XipEEQmVy (rb dpl_GYXZ1GZTWgJKzp7yMVjZhNJw3JiA) |
| 0.1.0 | 2026-11-21 | Version-numbering baseline: `public/version.json`, CHANGELOG entry, Version section in KNOWLEDGE-MAP.md. No behaviour change, no deploy. | Version numbering became mandatory. | commit 8c598f8 (describes main tip 4ffdca2) | none |

Unnumbered earlier milestones (CHANGELOG headings, memory):
| Date | Milestone |
|---|---|
| 2026-07-08/09 | First commits (9 on main, `318a036` to `b7888af`): Waves 3-4 interior design, visual design authoring. |
| 2026-08-24/25 | R43/R46 work: permits list from screen registry; /sw.js per-deploy route handler; BOQ delete proxy (PRs #116, #120, #122). |
| 2026-09-07/08 | R80: 22 stale E2E specs rewritten, 3 real product bugs fixed (labour roster empty state, duplicate "Mark Attendance" button, journal account picker "Loading" forever); composer and left panel redesigned to match the frozen mock; suite 4088/4088 isolated at that time. |
| 2026-09-29/30 | Go-live decisions; Vercel Hobby only for PROJEXA (memory projexa-go-live-2026-09-29, projexa-vercel-go-live-2026-09-30). |
| 2026-10-07 | Offline/sync train (PR #417, main 77fa9571) deployed once to Vercel production (dpl_H1KYMbPEFsZcXWUF62UqSSPqkaGC): offline creates, upload scheduler fix, scope headers. |
| 2026-10-14 | PR #452 (live specs) merged 32a7dcc8; R-47 "percent entries capped at 100" coded in compliance-tracker (status after that: unchecked). |

## 4. How it works
- **Public pages (STATE, 2 Dec, no login).** `/` marketing home (192 KB): VERI assistant, ten problems, "30-Day Proof" offer, price box (USD 100 per project per month, AED 365 quarterly in advance, excl. 5 percent VAT, "100 percent money back on day 60"), founder block, "Talk to an Engineer" form posting to `/api/contact`; `/how-it-works`; `/login` (e-mail, 6-digit code, no password); `/signup`, `/forgot-password`, `/reset-password` redirect (307) to /login. **No** terms, privacy, pricing, about or contact pages exist (they redirect to /login). `/version.json /robots.txt /sitemap.xml /manifest.webmanifest /sw.js /llms.txt (26 KB) /ai-manual.json (86 KB)` answer 200. Token pages `/invite/..`, `/share/report/..`, `/share/attendance/..`, `/shared/mom/..` are noindex. `/api/email/[token]` answers 500 with an empty body for a bad token (fault); two token API routes send no X-Robots-Tag.
- **Signed-in app.** Modules over the proxy: BOQ, progress, RFIs, change orders, procurement, labour, finance, CRM, HR, GRC, meetings, floor plans, mood boards, FF&E, VERI assistant (5 AI "modes", AI work link `window.projexa.ai`, MCP/WebMCP tools). Offline mode (local-first) and sync.
- **Data.** PROJEXA's own Drizzle schema holds only tenant/auth plumbing (organizations, memberships) and its own chat/todo/assistant tables. Everything else is read and written through `src/lib/veridian-client.ts`, which calls compliance-tracker's `/api/v1/projexa/*` with a Bearer API key plus acting-user headers (base URL default `https://veridian-compliance-ai.vercel.app/api/v1/projexa`, override env `VERIDIAN_API_BASE_URL`). About 302 route files on the compliance-tracker side; role gates were closed in R75.
- **Roles.** Owner/organisation members with project roles; E2E uses 11 seeded `*.meridian-construction.e2e-test` accounts. Exact role matrix: unchecked in this dossier (see CLAUDE.md of the repo).
- **Integrations.** IT Services / Razorpay: NONE (no payment code). Moneypenny credits and chat: NONE. API Hub: registered as "PROJEXA AI work link" (16 functions, status Testing; the Hub warns that a Level 1 link can change anything with no undo). Resend/Postmark inbound mail hand-offs are documented in HANDOFF_DNS_*.md (state unchecked).

## 5. How to build, test, deploy, roll back
- **Clone.** `gh repo clone FChecklist/projexa C:\ct\px-new` (short path). `bun install`.
- **Run.** `bun run dev` = `next dev -p 3100` (port 3100, not 3000). On Windows if `bun run dev` fails use `bunx next dev -p 3100`. A first hit on any route costs about 6 s in dev (Turbopack compile): retry once before calling it a bug.
- **Build.** `bun run build` (`next build`; postbuild runs `scripts/make-release.mjs --postbuild` and `publish-static-pages.mjs`). Needs a raised heap on this laptop: `NODE_OPTIONS=--max-old-space-size=6144`. Heavy: run on the partner laptop (`C:\dev\HEAVY.lock`), one heavy job at a time.
- **Test.** `bun test --isolate` (always `--isolate`; `bunfig.toml` scopes tests to `src`); lint `bun run lint`; Playwright specs live in `e2e/` and run with `playwright test` (not by bun). CI `.github/workflows/ci.yml` runs them; `claude.yml` and `claude-nightly-maintenance.yml` also exist.
- **Release rule.** In the same PR: `package.json` version, `public/version.json` (version, releasedAt, releasedAtIST, commit, new first item in `changes[]`), top entry in `CHANGELOG.md`, the "Current version" line in KNOWLEDGE-MAP.md (it still says 0.2.0 today). PR body: what changed, what NOT verified, exact rows for VERSIONS.csv/releases.csv.
- **Deploy.** **Vercel is never deployed by BOSS (owner ruling 2 Dec 2026): builders make PRs only.** But a merge to `main` starts a Vercel production build (vercel.json), and the last three releases were merged by the owner's GitHub account. So: do not merge a PROJEXA PR without the owner's yes (GATES Gate D item 4: anything touching Vercel needs the owner's yes in chat). Never click Deploy in the Vercel dashboard, never use a Vercel MCP/CLI deploy, never enable paid add-ons (`projexa-cost-001`: binding $20 per month ceiling; Speed Insights Plus cost $20 once by mistake in Sep).
- **Rollback.** Vercel dashboard, project `projexa`, Deployments, promote the previous deployment (current target dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG). Owner act. Record the id before any merge.
- **After a release:** `curl https://projects.projexa-ai.com/version.json`; GET /, /how-it-works, /login, /robots.txt, /sitemap.xml, token pages noindex check.
- **Gotchas.** (1) RAM about 1 GB: no builds on the boss laptop. (2) Windows long paths: short clone path; Turbopack panics on long paths. (3) `mock.module()` leakage: always `--isolate`; a mocked real module must spread the real exports (CLAUDE.md). (4) Stale clones: C:\ct\projexa is from October. (5) Owner rule 29 Oct: DISCUSS WITH THE OWNER BEFORE ANY WORK ON PROJEXA; read-only study is fine; do not merge, migrate or move anything (repo, Supabase project, domain). (6) The data API lives in compliance-tracker: nested `withTenantContext` gotcha, a ~21 s cold-path slowdown in the project-status report, and a BOQ-save timeout under load (R83) are documented there, not here. (7) AGENTS.md of this repo is stale: it says "no CI workflows"; ci.yml now exists.

## 6. Tests
- **Run:** see section 5.
- **Counts on file.** 0.2.0 release (releases.csv): "7942+ tests; one timing test re-run, all required checks green". Memory/CHANGELOG at 8 Sep (R80): full suite 4088/4088 isolated, 2 load flakes. The two numbers differ a lot (different counting or growth; unchecked which counts what). 0.2.1: "all required checks pass". 0.2.2: "CI green incl. offline e2e".
- **Known pre-existing failures / flakes.** `AttendanceSheetClient` roster-rate test timed out once at 5 s in CI and passed on re-run (pending.csv "projexa test timing"). A process-wide `mock.module()` export race produced "1 fail, 1 error" flakes (fixed 7 Sep). tests.csv has no PROJEXA rows. `FChecklist/projexa` has 7 open PRs (502, 500 DO NOT MERGE, 492, 469, 324, 251, 249) not related to the current work.

## 7. Audit history
| Date | Item | Verdict | Where |
|---|---|---|---|
| 2026-12-01 | 0.2.0 (PR503) | PASS (1 independent agent) | PR503 comment; audits.csv |
| 2026-12-01 | 0.2.1 (PR504) | PASS | PR504 comment |
| 2026-12-02 | 0.2.2 (PR505) | PASS x2 | PR505 comments |
| 2026-12-02 | COMPARE vs Tambola Standard | projexa 21 yes / 41 no / 23 not applicable / 14 unchecked | state/COMPARE-VERIDIAN-PROJEXA-2026-12-02.md |
| 2026-08 to 09 | Screen/architecture audits, R80 gap analysis, Sumeet screen audit | see files in repo root | PROJEXA_SCREEN_ARCHITECTURE_AUDIT_2026-08-30.md, PROJEXA_SUMEET_SCREEN_AUDIT_2026-08-30.md, R80_PART*.md |
Note: 0.2.0 had one audit only; the two-audit rule started being applied from 0.2.1/0.2.2. The sumeet requirement register lives in the compliance-tracker database (`platform.sumeet_requirements`; closure rule R74-RULING-03: a committed, re-runnable test is required): not read for this dossier.

## 8. Owner rulings that apply
| Date | Ruling |
|---|---|
| 2026-09-22 | PROJEXA-COST-001: Vercel bill never above the $20 floor; user-triggered work on the user's device. |
| 2026-10-01 | Vercel hosts ONLY PROJEXA (front end + its compliance-tracker backend); target bill about zero; users' own AI through the AI work link. |
| 2026-10-29 | Discuss with the owner before ANY PROJEXA work (still quoted 1 Dec in market-focus note). Payments only via IT Services + Razorpay. |
| 2026-11-07 | Sumeet review: 1000 smoke tests, normal flow without AI, simple UI/UX (USD 3 cap, done). |
| 2026-11-09 | PROJEXA has a 30-day return policy (partner payouts only after the return window). |
| 2026-12-01 | Market = UAE; "PROJEXA is with projects." (projects.projexa-ai.com). Least priority in the 20-segment scope. |
| 2026-12-02 (BOSS section 12) | Rupee sign for India, US$ for US (UAE wording: AED); no "Rs"; X1-X7 wording rules; payment switches OFF; SEO/AEO/GEO already built (do not redo); **Vercel (PROJEXA) is never deployed by BOSS: builders make PRs only.** |

## 9. Known faults and pending work
| Id | Item |
|---|---|
| checklist 31 / VP-1 | No Terms, Privacy, Refund, Pricing or Contact pages; seller not named. Needs owner G5 (what PROJEXA sells, seller identity). |
| checklist 32 / VP-5 | Price conflict (USD 100 per project per month vs AED 365 quarterly) and the unapproved "100 percent money back on day 60" promise. Owner price + refund wording. |
| checklist 33 / VP-7 | Remove over-claims and blunt lines ("Free AI assistant that does all your work", 10x/5x/2x, "We won't sweet-talk you"); fix 500 on `/api/email/[token]`; X-Robots-Tag on two token API routes. |
| checklist 34 | Payment route (none built; UAE needs AED/US$) and Vercel reconcile (G7). Owner. |
| "projexa 0.2.3 builder" | 0.2.3: 500 fix, X-Robots-Tag, canonical tag, JSON-LD, favicon, real commit sha in version.json. Builder B5 (queued, not started) + 2 audits. |
| "projexa owner decisions", "vercel state", "vercel still answering" | G5, G3/G4, G7. |
| "projexa pages" | no terms/privacy link; mom./facilities./helpdesk. 404; /how-it-works unlinked. |
| "projexa PR501" | Superseded by PR503; close. |
| F8-F11 (STATE) | No canonical/JSON-LD/favicon; version.json commit "see git history"; KNOWLEDGE-MAP says 0.2.0; server-side gaps in compliance-tracker (R74/R75/R83). |
| VP-9, VP-10, VP-11 | Footer version line, 139 mark, language dropdown; Moneypenny chat tag + credits payment (owner picks chat build and UAE payment path); full list of 20 PROJEXA fixes in the COMPARE note. |
In flight: nothing on PROJEXA. Builder B3 (Rajat Sir RS-1..10) is running on a different product. Owner decisions waiting: G5, G3, G4, G7, languages (Arabic?), whether the API split (study 27 Nov) happens.

## 10. Where to find more
- ops-register: state/STATE-PROJEXA-2026-12-02.md (full list, scores), state/COMPARE-VERIDIAN-PROJEXA-2026-12-02.md, checklist-50.csv rows 31-34, pending.csv, releases.csv, audits.csv.
- Repo FChecklist/projexa: CHANGELOG.md, KNOWLEDGE-MAP.md, README.md, AGENTS.md, CLAUDE.md (433 lines: Commands, test gotchas, R80), VERCEL_DEPLOY_OWNER_GUIDE.md, docs/ (ERROR_GUIDE, OWNER_RUNBOOKS_2026-09-09, local-first contracts), PROGRESS.md, PROJEXA_REAL_SCREEN_CONVERSION_TRACKER.md.
- compliance-tracker CLAUDE.md sections R72-R87 (Supabase project mix-up, Vercel lockdown, authz closure, nested-transaction gotcha) and its `ai-os/DOMAIN_OWNERSHIP.yaml`.
- Memory: projexa-go-live-2026-10-07, projexa-handover-session2-2026-10-14, vercel-projexa-only-decision-2026-10-01, projexa-cost-001-vercel-20-cap, product-and-domain-architecture-2026-10-29, market-focus-per-product-2026-12-01, owner-orders-7nov... (many other projexa-* notes from Oct).
- marketing-ledger boss/PLAN-projexa-api-split-2026-11-27.md; plans/VERSION-MAP.md.
- Contradictions found: products.csv still says "no /version.json (404), robots/sitemap 404" and websites.csv "no version.json; hosting unverified" (live is 0.2.2 on Vercel); KNOWLEDGE-MAP "Current version 0.2.0"; pending.csv "projexa noindex share pages" is stale (done in 0.2.2); the ruling "BOSS never deploys Vercel" versus merges that auto-build to production; compliance-tracker notes say Vercel paused while it answers 200; AGENTS.md says no CI while ci.yml exists; the 4088 vs 7942 test counts.

## 11. First 5 steps for a fresh session working on this product
1. `cd C:\ct\ops-register; git pull origin master`; answer GATE 0; read NOW.md, this file, state/STATE-PROJEXA-2026-12-02.md. Remember: discuss with the owner before real PROJEXA work; read-only study is always fine.
2. `curl https://projects.projexa-ai.com/version.json`; if it is not 0.2.2, read releases.csv and the repo CHANGELOG for what changed.
3. Fresh short-path clone of FChecklist/projexa (`main`), `bun install`; read AGENTS.md, the CHANGELOG top three entries, CLAUDE.md "Commands" and the `--isolate` section.
4. If building 0.2.3 (builder only, PR only): bump package.json + public/version.json + CHANGELOG + KNOWLEDGE-MAP together, run `bun test --isolate` and lint one command at a time on the partner laptop, open a PR with the NOT-verified list. Do not merge and do not deploy.
5. Two independent audits on the exact head; then ask the owner in chat before any merge (a merge deploys to Vercel production). Record rollback id first (read from Vercel by the owner or the Vercel read tools; BOSS does not deploy), then Gate R.
