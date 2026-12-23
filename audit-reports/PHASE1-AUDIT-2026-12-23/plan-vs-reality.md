# Plan vs reality (Phase 1, read-only), 23 Dec 2026

Plans read:
- `ops-register/MASTER-PLAN-100-2026-12-02.md` (the "100-point" plan). Note: it lists about 50 item IDs (A1 to K), not 100. Counted as written.
- `ops-register/project-1526/PHASE1-1526-TRACKER.csv` and `README.md` (the "1455-point" plan). The README gives 1,526 points: DONE 1, EXCLUDED 1, PARKED 71, OPEN 1,455. The "1455" in the brief is the OPEN count.
- `ops-register/operations/PLAN-NEXT-24H-2026-12-12.md`, `portfolio/PLAN-100-PERCENT-2026-12-17.md`, `plans/P8..P11` commercial plans, `projects/P08/BLOCKERS.md`, `projects/P13/NEXT_ACTIONS.md`.

Status key: **Completed** / **Partial** / **Pending** / **Unverified** (could not check with the evidence available). Evidence is a file path or URL.

Note: `ops-register/HANDOFF.md` does not exist in the registry (root tree listing). It was not available to read.

---

## A. Games (MASTER-PLAN-100 section 2A)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| A1 | Console header: remove "Lucky Draw coming soon" | Unverified | corporate-console file not read |
| A2 | Game-site bars to console; bar source into git | Unverified | not read |
| A3 | Sign-in agree box decision (G8) | Pending | owner gate, project-1526 decision 6 |
| A4 | Bridge hardening in console packages/bridge | Unverified | packages/ not in console tree listing read |
| A5 | Lucky Draw one-game key scoping | Unverified | not read |
| A6 | Housie small items and console limits | Pending | plan open; no evidence |
| A7 | Bingo US follow-ups and CI for Bingo | Pending | `ops-register/products.csv`: "repo has no GitHub Actions" |
| A8 | Console payment screen (Moneypenny credits, IT Services payee, US$/INR, order, result, invoice) | **Partial. Plan says "not started"; code exists on default branch** | `corporate-console` tree: `public/screens/billing.js`, `public/pay-link.html`, `public/pay-link.js`, `tests/pay-core.test.ts` (~50 KB) |
| A9 | Telemetry on home/bingo/ttt/snakes/luck | Unverified | not read |
| A10 | Hidden games: release or keep hidden | Pending | owner decision |
| A11 | Walk live journey per game | Pending | blocked on G1/G2 |

## B. Townhall (section 2B)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| B1 | Voter list 0.27.0 US wording and deploy | Partial | repo `voter-list` pushed 2026-12-17; version not read |
| B2 | Apps US wording, US$ prices | Pending | G3 |
| B3 | Subdomains DNS and Pages projects | Unverified | not probed (only apex and home) |
| B4 | Public opening (sign-up, payment US cards, signed walk) | Pending | G1/G2/G3 |
| B5 | Rotate payment key_hash (G6) | Pending | owner/ledger act |
| B6 | Site hoa.townhall-records.com polish, canonical, SEO | Partial | `townhall-records.com` home has canonical, no og:image (live GET) |

## C. Veridian / DPDP (section 2C)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| C1 | DPDP monitors fix, close PR 2219 | Unverified | `scheduler` has uptime.yml (every 15 min) and reconcile.yml; DPDP-specific monitor not read |
| C2 | DPDP commercial: plan/price, signup, pay, invoice | Partial | dpdp-pay and dpdp-invoice-email function files named in `ai-prompts/DPDP/GEMINI-DPDP-REVIEW-PROMPT.md`; not read. Prices G3 open |
| C3 | Veridian AI main app: decision G7 | Pending | Vercel paused (`PROJECTS.json`) |
| C4 | Pre-deploy gate and R72 ritual | Unverified | not read |
| C5 | Moneypenny chat, credits, API hub wiring | Partial | credits code exists (`src/code/moneypenny/src/wallet.js`); chat repo `moneypenny-chat` has README only; API hub repo exists |

## D. PROJEXA (section 2D)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| D1 | G5 answer; identity, privacy, terms pages | Pending | live landing has 0 privacy links (live GET) |
| D2 | noindex gaps | Unverified | headers not read |
| D3 | Data proxy depends on Veridian API (paused Vercel) | Unverified | plan says UNVERIFIED |
| D4 | Commercial: pricing, signup, pay, invoice | Pending | `ops-register/dossier/projexa.md` line 22: "no billing code at all" |
| D5 | Close PR 501, CI timing test fix | Unverified | registry PR status not read |

## E. RajatSir (section 2E)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| E1 | Startup 1.3.1 follow-ups; price Rs 1972 vs 19,999; Rs 1 test button | Pending | G3 open; no code read |
| E2 | East-India text, Bengali/Odia/Assamese, WhatsApp | Pending | no evidence |
| E3 | Real booking test and payment via Moneypenny | Pending | G1/G2 |
| E4 | llms.txt, SEO | Unverified | not checked |

## F. Moneypenny chat (section 2F)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| F1 | Verify what exists; PR 7 follow-ups | **Pending. Discrepancy: repo has no chat code** | `moneypenny-chat` tree = `README.md` only |
| F2 | Chat embed per product | Pending | as F1 |
| F3 | Smoke test: chat opens and answers | Pending | as F1 |

## G. Moneypenny credits (section 2G)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| G1m | Verify credits API live; fix PR 7 follow-ups | Partial | `src/code/moneypenny/contract/v1/openapi.json`, `src/wallet.js`, `src/spend.js`; live not checked |
| G2m | Each product charges credits; payee IT Services; US$/INR; invoice | Pending | G2 owner gate; invoice path `src/invoice/engine.js` exists |

## H. API Hub (section 2H)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| H1 | Owner decisions (portal name, 2nd product, deploy go) | Pending | owner |
| H2 | Inventory of APIs per product; keys, usage, limits | Partial | `api-hub` repo exists ("manifests and wiring"); content not read |

## I. Smoke testing (section 2I)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| I1 | Matrix: product x environment x journey x device x market x state x role | Pending. The plan itself says the smoke suite is "paper-only (0 PASS cases)" | MASTER-PLAN-100 section 2I; `ops-register/products.csv` |
| I2 | Browser walks | Pending | G1 |
| I3 | Fault rows and evidence | Pending | none |

## J. Audits (section 2J)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| J1 Completion audit | Pending | this file is a Phase 1 read, not J1 |
| J2 Release audit | Pending | |
| J3 Commercial audit | Pending | no paid journey walked (rule) |

## K. Versions and records (section 2K)

| ID | Plan item | Status | Evidence |
|---|---|---|---|
| K | Version, changelog, registry, knowledge sync per change | Partial | `VERSIONS.csv`, `version-history.csv`, `releases.csv` exist; P08 `app_versions` table missing (`projects/P08/BLOCKERS.md` item 3) |

## 1526-point tracker (project-1526)

| Wave | Scope | Open (per README) | Status |
|---|---|---|---|
| W1 | Payment chain | 30 | Pending |
| W2 | Games P05 | 36 | Pending (1 DONE: Lucky Draw PR 32, merge 449cebf) |
| W3 | Townhall P06 | 16 | Pending |
| W4 | DPDP P07 | 7 | Pending |
| W5 | PROJEXA P08 | 7 | Pending |
| W6 | Rajat Sir P09 | 14 | Pending |
| W7 | Vastu Draw P10 and Sumeet P13 | 4 | Pending |
| W8 | Games step register | 1,320 | Pending |
| W9 | Gates, records, registry | 21 | Pending |

Totals per README: 1,526 points; DONE 1; EXCLUDED 1; PARKED 71; OPEN 1,455. Row-level status was not audited (the CSV tracker is about 550 KB and was not read in full).

---

## Discrepancies: plan says done, but code or other records show otherwise

| # | Plan or claim | Reality | Evidence |
|---|---|---|---|
| D-1 | P08 release 0.3.0 "went live on 12 Dec 2026" | Three sources disagree. `PROJECTS.json` says release "CONFIRMED by owner 14 Dec" but Vercel "still paused; not deployed"; `dossier/projexa.md` says live 0.2.2 (1 Dec) | `ops-register/projects/P08/BLOCKERS.md` item 4; `PROJECTS.json` projexa `live_url`; `dossier/projexa.md` line 17 |
| D-2 | DMA "live version 0.4.0, deploy d94d0c39" | Repo says NOT deployed; wrangler has no cron; send route is dry-run by default | `src/code/daily-marketing-activities/KNOWLEDGE.md` header; `dossier/daily-marketing.md` line 17 |
| D-3 | Moneypenny credit expiry (in plan G1m as verified) | `expireLots()` defined but no caller in src | `src/code/moneypenny/src/wallet.js:106` (only hit) |
| D-4 | Moneypenny IT Services credit sweep | Code exists (`callItsCreditSweep`, `scheduled.js:99`); IT Services doc says the cron exists "only once moneypenny PR #20 is merged" | `src/code/itservices-site/functions/api/pay/credit-outbox-run.js` header; PR state not checked |
| D-5 | Razorpay live webhook moved to the new address | Doc says still points to old address; owner step | `src/code/itservices-site/docs/CENTRAL_PAYMENT_SERVICE.md` line 48 |
| D-6 | A8 console payment screen "not started" | Files exist on default branch | corporate-console tree (see A8) |
| D-7 | "57 of 60 repos PUBLIC; PRIVATE = ledger-reports, marketing-ledger, rulecheck-harness" | Only 57 repos visible; the three are not visible to the unauthenticated API, so their visibility is unverified | repo list via unauthenticated API |
| D-8 | Repo descriptions say "(private)" or "private" | Repos are PUBLIC: corporate-tambola, corporate-internal-notes, api-hub, games-ai-gateway, domain-registry | GitHub API list |
| D-9 | Owner brief: `vastudraw.pages.dev` | Does not resolve; registry name `vastu-draw.pages.dev` returns 200 | live GET |
| D-10 | Owner brief: `projects.projexa-aios.com` | Does not resolve; registry name `projects.projexa-ai.com` returns 200 | live GET |
| D-11 | Owner brief: read `HANDOFF.md` and `CLAUDE.md` from ops-register | Neither file exists in the registry | registry tree listing |
| D-12 | P08 release "app_versions" recorded (triple-sync) | Table missing in PROJEXA database | `projects/P08/BLOCKERS.md` item 3 |
| D-13 | Moneypenny cron set live | wrangler comment says trigger set UNVERIFIED | `src/code/moneypenny/wrangler.toml` lines near `[triggers]` |
| D-14 | Moneypenny chat built (PR 7 follow-ups) | Chat repo has README only | `moneypenny-chat` tree |

---

## Open owner decisions (planning and gates)

Format: question; recommended answer. Items that change visibility, deploy, touch payments, or need legal/CA sign-off are **OWNER DECISION NEEDED** with option A (recommended) and option B. Nothing here is marked approved.

1. **Repo visibility, billing and admin repos (OWNER DECISION NEEDED).** Make `itservices-site`, `moneypenny`, `corporate-console` PRIVATE? A: yes, PRIVATE (owner policy). B: keep PUBLIC after moving billing and admin code out.
2. **Repo visibility, "(private)" descriptions (OWNER DECISION NEEDED).** Make `corporate-tambola`, `corporate-internal-notes`, `api-hub`, `games-ai-gateway`, `domain-registry`, `ops-register` PRIVATE? A: yes. B: fix descriptions and keep PUBLIC after scrub.
3. **Delete `cg-journey-tmp` (OWNER DECISION NEEDED: deletion).** A: delete now (owner said delete after its run). B: keep until the owner confirms the run is finished.
4. **Legal reverse-engineering repos (OWNER DECISION NEEDED: legal).** `infisuite-reverse-engineering`, `odoo-reverse-engineering`, `zoho-reverse-engineering`: A: PRIVATE pending legal review. B: keep PUBLIC after legal sign-off.
5. **Merge proposals (OWNER DECISION NEEDED).** `veridian-dpdp` into `compliance-tracker`; `jyotish-code` into `jyotish-engine`; `Corporate-Games` into `corporate-games-site`; `startup-coach-site` into `rajatsir-site`. A: merge as listed. B: keep separate.
6. **Archive historical snapshots (OWNER DECISION NEEDED).** `veridian-ai-os`, `veridian-scripts`: A: keep read-only. B: archive the repos.
7. **Delete no repo in this phase.** No deletion has been done.
8. **Relay deploy or hold (VDRW).** A: hold until device tests pass. B: deploy `vastu-draw-sync` now. (OWNER DECISION NEEDED: deploy.)
9. **Booking mail switch (P09).** A: keep off until the booking test passes. B: switch on now. (OWNER DECISION NEEDED: outbound mail.)
10. **Refund of spent credits (payment chain).** A: refund only unspent credits; spent credits stay until a person acts (matches `REFUNDS.md`). B: automatic reversal of spent credits on Razorpay refund. (OWNER DECISION NEEDED: payments.)
11. **Prices (G3, all products).** A: approve the suggested tiers (Townhall 149/299/599 suggested; RajatSir Rs 1972 vs 19,999 needs choice). B: owner gives numbers. (OWNER DECISION NEEDED: payments.)
12. **Invoicing entity (G4).** A: IT Services invoices all console payments. B: each product invoices separately. (OWNER DECISION NEEDED: payments, CA sign-off.)
13. **What PROJEXA sells (G5).** A: SaaS subscription for construction firms. B: project services. (OWNER DECISION NEEDED: legal text.)
14. **Vercel state for PROJEXA and Veridian (G7).** A: stay paused; move to Cloudflare. B: unpause Vercel (owner pays). (OWNER DECISION NEEDED: deploy and cost.)
15. **Legal text sign-off (G8).** A: owner signs final terms and privacy text after a lawyer review. B: owner signs as-is. (OWNER DECISION NEEDED: legal and CA sign-off.)
16. **Townhall agree tick box.** A: keep the no-agree-checkbox rule. B: add the tick box. (OWNER DECISION NEEDED: legal wording.)
17. **Personal contact data on pages (P07).** A: remove. B: keep with notice. (OWNER DECISION NEEDED: privacy.)
18. **Merge order of DPDP PRs 55 and 56.** A: merge 55 then 56. B: 56 then 55. Merging is an action, so this is **not** marked approved; owner to pick (recommended A).
19. **Sumeet 12-zone definition (P13).** A: owner supplies zone angles and names. B: builder proposes, owner approves. (Owner input needed; not a planning default.)
20. **P08 app_versions table.** A: owner approves creating the table (live DB write). B: keep triple-sync incomplete until the owner acts. (OWNER DECISION NEEDED: live database.)
21. **P08 "manager and above" role mapping.** A: owner confirms the mapping. B: keep the outbox path off. (Owner input needed.)

Planning defaults the owner approved earlier (per the auto-memory "Owner default: option A"): where a planning choice is not in the list above and does not change visibility, deploy, payments or legal text, option A is the default. No such choice was made in this audit without marking it.
