# Phase 1 gap analysis (read-only), 23 Dec 2026

Status key: **Verified** = read in code or live GET this session. **Registry** = stated in ops-register, not re-read here. **Unverified** = could not check.

Limits: GitHub token on this machine is invalid, so the audit used the unauthenticated API (public repos only) and raw.githubusercontent.com. Private repos (ledger-reports, marketing-ledger, rulecheck-harness) were not readable. Repos were not cloned. Live checks are plain GET only.

Product code mapping (P01 to P04) is **inferred** from registry file names (`audit-reports/2026-12-10/steps/P1-daily-marketing-100.csv`, `P2-infisuite-outlook-excel-100.csv`, `P3-partner-circle-api-hub-100.csv`, `P4-moneypenny-itservices-razorpay-100.csv`). OWNER TO CONFIRM.

Evidence paths: `ops-register/...` = file in FChecklist/ops-register (master). `src/code/...` = raw file downloaded for this audit (copies in `phase1-audit/src/`). URLs are live GETs.

---

## P01: Daily Marketing Activities (DMA), repo `daily-marketing-activities`

**Code gaps**
- Not deployed per the repo's own docs. `src/code/daily-marketing-activities/KNOWLEDGE.md` header: "v0.2.1, NOT deployed"; sections for v0.3.0 and v0.4.0 say "(step 2, not deployed)" and "(not deployed)". [Verified]
- No cron trigger. `src/code/daily-marketing-activities/wrangler.toml` has no `[triggers]` block; the only send path is an HTTP route `POST /api/send-run` (KNOWLEDGE.md v0.3.0). Nothing runs it daily. [Verified]
- Sending is dry-run unless `SEND_ENABLED === "1"` (exact string) (KNOWLEDGE.md v0.3.0). Good default; not live. [Verified]
- Send URL path for Cloudflare Email still unconfirmed (KNOWLEDGE.md v0.4.0). [Verified]
- Failed send keeps the reservation and is never auto-retried (KNOWLEDGE.md v0.3.0). Needs a manual release rule. [Verified]
- Domain filter in the import tool is a placeholder list (KNOWLEDGE.md "Known limits"). [Verified]
- Import capped at 100 rows per request (free-plan subrequest limit, KNOWLEDGE.md). [Verified]
- Dual-database sync: no sync code found in `functions/_lib/*` (`src/code/daily-marketing-activities/functions/_lib/`). `scripts/sync-public.mjs` exists in the tree but was not read. [Unverified]

**Logic gaps**
- Reply tagging exists: `recordReply()` in `functions/_lib/store.js:119` with `REPLY_KINDS`; STOP detection regex `STOP_RE` in `rules.js:39`. [Verified]
- Fatigue guard exists: terminal states (`stopped`, `bounced`, `invalid`) in `rules.js:4`; one follow-up per human reply inside the 6-month lock (`rules.js:56-57`). [Verified]
- No unsubscribe line in e-mails (`ops-register/dossier/daily-marketing.md` line 76: "no unsubscribe line"). This conflicts with the owner's compliance rule that outreach respects opt-outs. OWNER DECISION NEEDED (legal).
- Registry says live version 0.4.0 at deploy d94d0c39 (`ops-register/dossier/daily-marketing.md` line 17). Repo says NOT deployed. Conflict, see plan-vs-reality.md D-2.

**Go-to-market gaps**
- Senders: tina (Lucifertech), tia (Corporate Tambola), lisa (Townhall US HOAs), jia (DPDP). lisa and jia `from` address is null (unknown) in `config.js` defaults (KNOWLEDGE v0.4.0). [Registry + KNOWLEDGE]
- Per-product send URLs configured: `URL_GAMES`, `URL_TOWNHALL`, `URL_DPDP`, `URL_RAJATSIR` (KNOWLEDGE v0.3.0). **No URL_PROJEXA, URL_VDRW or URL_SUMV.** See dma-audit.md.

---

## P02: Infisuite via Outlook / Excel

- Repo for this product not identified in the 57 visible repos. Closest: `infisuite-reverse-engineering` (PUBLIC; "Reverse-engineered documentation of infisuite CRM/Billstack/Contracts/Ticketing systems"). This is third-party system documentation public on GitHub: legal review needed. OWNER DECISION NEEDED.
- Registry steps file exists: `ops-register/audit-reports/2026-12-10/steps/P2-infisuite-outlook-excel-100.csv`. Not read in detail. [Unverified]
- Outlook and Excel code: not found. [Unverified]

---

## P03: Partner Circle and API Hub

- `partner-circle` (PUBLIC): "one dashboard over Moneypenny and Monopoly". Not read in detail. [Unverified]
- `api-hub` (PUBLIC, but description says "(private)"): "manifests and wiring for the Corporate suite's AI API". Visibility mismatch. OWNER DECISION NEEDED. [Verified via GitHub API]
- Plan H1 (API Hub owner decisions: portal name, 2nd product, deploy go) is still open in `ops-register/MASTER-PLAN-100-2026-12-02.md`. [Registry]

---

## P04: Moneypenny, IT Services, Razorpay (payment chain)

Full detail in payment-audit.md. Summary of gaps:
- Moneypenny credit **expiry never runs.** `expireLots()` is defined in `src/code/moneypenny/src/wallet.js:106` and no caller exists in `src/code/moneypenny/src/` (fixed-string grep). [Verified]
- Refunds do not reach credits automatically. `src/code/moneypenny/src/scheduled.js` `NOTICE_TYPES = ['game.paid']`: "money events (refunds, conversions) stay manual". `src/code/itservices-site/docs/REFUNDS.md`: a Razorpay refund "is NOT sent to Moneypenny". [Verified]
- Razorpay live webhook URL still points to the old address per `src/code/itservices-site/docs/CENTRAL_PAYMENT_SERVICE.md` line 48. Owner step. [Verified in doc; not checked live]
- IT Services repo `itservices-site` is PUBLIC; owner policy says billing repos are PRIVATE. OWNER DECISION NEEDED.
- Moneypenny Worker is on `workers_dev = true`, so the workers.dev URL stays live (`src/code/moneypenny/wrangler.toml` comment). Fine for server calls; a public address for a billing service. Note for owner.
- Moneypenny chat repo `moneypenny-chat` contains only `README.md`. The plan's chat items (F1 to F3) have no code. [Verified via tree]

---

## P05: Corporate Games (Housie, Bingo, Lucky Draw, home, console)

**Repos**: `corporate-tambola` (1,289 files; description "(private)" but PUBLIC), `corporate-console` (810 files, default branch `claude/master-console-complete-882589`), `corporate-home`, `corporate-bingo`, `corporate-luckydraw`, `corporate-game-core`, `corporate-push`, `games-testing`, `games-t99-cloud`, `corporate-internal-notes` (description "private, owner and maintainers only", but PUBLIC). [Verified]

**Live** (GET): `https://corporatetambola.com/` returns 200 after redirect to `https://home.corporatetambola.com/`. Title "Corporate Games | Online games for company events". Canonical present, og:image present, 2 JSON-LD blocks, privacy and refund links present. [Verified]

**Code gaps**
- Console payment screen exists on the default branch: `public/screens/billing.js`, `public/pay-link.html`, `public/pay-link.js` (corporate-console tree). Plan item A8 says "not started". Conflict. [Verified]
- `corporate-bingo`: no GitHub Actions per registry (`ops-register/products.csv`). No CI gate. [Registry]
- Hidden games (Tic Tac Toe, Snakes, Luck by Chance) still need a release decision (plan A10). [Registry]

**Logic gaps**
- Lucky Draw: 1 DONE point (PR 32, merge commit 449cebf) per `ops-register/project-1526/README.md`. Remaining P05 points: 36 OPEN (W2). [Registry]
- Owner decisions open for P05: vote cap and free allowance by name; payee sentence wording; refund flag and G8 wording; single sign-in (project-1526 README items 1 to 4). OWNER DECISION NEEDED.

**Go-to-market gaps**
- Pricing (G3) not approved; payments not proven live. [Registry, MASTER-PLAN-100 section 1]
- Rs 1 payment test not run (not allowed here; owner gate G2). [Registry]
- No DMA sender with a Corporate Games URL is confirmed except tia (`CT-02`). [KNOWLEDGE v0.4.0]

---

## P06: Townhall Records

**Repos**: `townhall-records` (737 files; default branch `townhall-items-2026-11-02`), `voter-list`, `attendance`, `meeting`, `election` (separate repos by design, per `PLAN-townhall-five-repos` reference). [Verified list; GitHub API]

**Live** (GET): `https://townhall-records.com/` returns 200 after redirect to `https://home.townhall-records.com/`. Title "Townhall Records | Voter list, quorum, meetings and elections for associations". `lang="en-US"`. Canonical present. **No og:image.** 2 JSON-LD blocks. [Verified]

**Code gaps**
- Subdomains (voter-list, meeting, election, attendance) DNS and Pages projects not verified (plan B3). [Unverified]
- Payment key_hash rotation at the central ledger (plan G6, B5) still open. [Registry]
- Voter list 0.27.0 US wording (plan B1) in progress per plan. [Registry; not re-read]

**Logic gaps**
- Townhall agree tick box vs no-agree-checkbox rule. OWNER DECISION NEEDED.
- Relay/hold owner decisions. [project-1526 README]

**Go-to-market gaps**
- US$ prices unset until owner approves G3 (plan B1, B2). OWNER DECISION NEEDED.
- Missing og:image on home page: weak share preview. [Verified]
- 16 OPEN points in W3 (project-1526 README). [Registry]

---

## P07: DPDP (Veridian DPDP app, dpdp.veridian-aios.com)

**Repos**: `veridian-dpdp` (740 files; README says it is a copy of compliance-tracker dated 3 Nov 2026), `compliance-tracker` (5,947 files). [Verified]

**Live** (GET): `https://veridian-aios.com/` redirects to `https://dpdp.veridian-aios.com/` (200). Title "VERIDIAN · VERy INDIAN — DPDP Compliance Management Software for India". 4 og:image tags, 1 JSON-LD, canonical, `lang="en-IN"`, privacy and terms links present. [Verified]

**Code gaps**
- PR 55 vs PR 56 merge order (project-1526 open decision 11). OWNER DECISION NEEDED.
- DPDP pay route and invoice email exist as files named in `ai-prompts/DPDP/GEMINI-DPDP-REVIEW-PROMPT.md`: `supabase/functions/dpdp-pay/index.ts`, `supabase/functions/dpdp-invoice-email/index.ts`. Not read. [Unverified]
- Vercel project paused by owner (`PROJECTS.json` CMPL `live_url`; plan G7). Any deploy needs owner's own act. OWNER DECISION NEEDED.
- Monday digest function `dpdp-monday-email` exists per the prompt file. Not read. [Unverified]

**Logic gaps**
- Personal contact data on pages: owner decision (project-1526 decision 9). OWNER DECISION NEEDED.

**Go-to-market gaps**
- Plan prices and legal text (G3, G8) open. [Registry]
- 7 points OPEN (W4). [Registry]
- DMA sender jia (DPDP) still has no `from` address confirmed (KNOWLEDGE v0.4.0). [Verified]

---

## P08: PROJEXA (projexa-ai.com, projects.projexa-ai.com)

**Repo**: `projexa` (2,738 files, default `main`). [Verified]

**Live** (GET):
- `https://projexa-ai.com/` redirects to `https://projects.projexa-ai.com/` (200, 193 KB). Title "PROJEXA — Construction Intelligence AI OS". meta description present. **No canonical, no og:image, no JSON-LD. Privacy link count 0 on the landing HTML; terms link 1.** [Verified]
- `https://projects.projexa-aios.com/` (name given in the owner brief): **DNS does not resolve** (curl error 000). The registry uses `projects.projexa-ai.com`. [Verified]

**Code / release gaps**
- Registry conflict: `ops-register/projects/P08/BLOCKERS.md` says release 0.3.0 went live on 12 Dec 2026; `ops-register/PROJECTS.json` says the Vercel project is paused and not deployed; `ops-register/dossier/projexa.md` says live version 0.2.2 (1 Dec 2026). Three sources, three answers. OWNER DECISION NEEDED (confirm state).
- `app_versions` table missing in the PROJEXA database (P08 BLOCKERS item 3). Triple-sync cannot finish. Creating the table is a live database write, so needs owner OK.
- Edge redeploy of `projexa-api` (from v24) needed for the PM gate (BLOCKERS item 1). OWNER-NEEDED (deploy access).
- Role mapping "manager and above" not in code (BLOCKERS item 2). OWNER-NEEDED.
- CI test job failing on PR 509 (BLOCKERS item 5). [Registry]

**Logic / scope gaps**
- Owner scope rule: PROJEXA = Sumeet's 111 requirements only. Generic release items (terms, privacy, deletion, rate limit on every write, uptime watch, support steps) are **out of scope** for this product and need owner decisions (BLOCKERS "Out of scope" table). OWNER DECISION NEEDED for each row.
- "No payment switch exists (no billing code at all)" (`ops-register/dossier/projexa.md` line 22). So plan item D4 is Pending. [Registry]

**Go-to-market gaps**
- What the site sells: owner answer needed (G5). OWNER DECISION NEEDED.
- Identity, privacy and terms pages (plan D1): blocked on G5. The live landing HTML has no privacy link. [Verified]
- No DMA sender or URL for PROJEXA (see dma-audit.md). [Verified]

---

## P09: Rajat Sir Startup Coach (rajatsir.com, startup.rajatsir.com)

**Repos**: `rajatsir-site` (189 files), `startup-coach-site` (88 files; registry says COA source is `rajat-agarwal-startup-coach.pages.dev`). [Verified]

**Live** (GET): `https://rajatsir.com/` redirects to `https://startup.rajatsir.com/` (200). Title "Rajat Sir | Startup Coach and Student Success Workshop". `lang="en-IN"`, canonical, 3 og:image tags, 1 JSON-LD, privacy and terms links present. **No refund text found on the landing HTML (refund link count 0).** [Verified]

**Code gaps**
- E1 items open: landline edge cases, non-Indian phone in payment form, booking abuse limits, owner view of bookings, Rs 1 test-payment button. [Registry: MASTER-PLAN-100 E1]
- Live booking and payment via Moneypenny not proven (E3). Blocked on G1 and G2. [Registry]

**Logic gaps**
- Price: Rs 1972 vs Rs 19,999 unresolved (G3). OWNER DECISION NEEDED.
- Booking mail switch (project-1526 decision 8). OWNER DECISION NEEDED.

**Go-to-market gaps**
- East-India text and WhatsApp line (E2). Pending. [Registry]
- No refund policy text on the site although payments are planned. [Verified]
- DMA sender for RajatSir: URL_RAJATSIR is configured in KNOWLEDGE v0.3.0; no RajatSir sender persona confirmed. [KNOWLEDGE]

---

## P10: Vastu Draw (VDRW; vastu-draw.pages.dev)

**Repo**: `vastu-draw` (129 files). Registry: `ops-register/PROJECTS.json` VDRW `live_url` `https://vastu-draw.pages.dev`. [Verified]

**Live** (GET):
- `https://vastudraw.pages.dev/` (name in the owner brief): **DNS does not resolve** (curl error 000). [Verified]
- `https://vastu-draw.pages.dev/` returns 200 (3 KB). Title "Vastu Draw". meta description present. **No canonical, no og:image, no JSON-LD.** Privacy link present. [Verified]

**Code gaps**
- Device tests open (registry P10 "device tests"). [Registry]
- Sync relay `vastu-draw-sync` deploy or hold: owner decision (project-1526 decision 7). OWNER DECISION NEEDED.

**Logic gaps**
- Drawings stay in the browser (`PROJECTS.json` VDRW `database_config`). No server database to audit.

**Go-to-market gaps**
- Free browser tool; no pricing and no payment path. The commercial gap is distribution and SEO basics (canonical, og:image, JSON-LD all missing on the live page). [Verified]
- No DMA sender or URL for VDRW (see dma-audit.md). [Verified]

---

## P13: Sumeet Vastu (SUMV; sumeet-vastu.pages.dev preview only)

**Repo**: `sumeet-vastu` (57 files, default `main`, PUBLIC). [Verified]

**Live**: preview only, no production, no custom domain (`PROJECTS.json` SUMV). Not probed (not in the owner live list; preview address not confirmed by GET). [Unverified]

**Code gaps**
- Stage 1 only. v0.1.0 planned, not live (`ops-register/projects/P13/NEXT_ACTIONS.md`). Checklist CL-SUMV has 19 points, all NO at start. [Registry]
- Tests for the two average formulas and red/green logic not yet run (NEXT_ACTIONS). [Registry]

**Logic gaps**
- 12-zone Sumeet Vastu chakra definition (zone angles and names) not defined. OWNER DECISION NEEDED. The builder must not invent it (NEXT_ACTIONS).
- Scope source: `platform.sumeet_requirements` (P08 BLOCKERS item 8). OWNER-NEEDED (confirm).

**Go-to-market gaps**
- No marketing queued (see dma-audit.md). No pricing. Preview only.

---

## lucifertech.com (USA HOA marketing site)

**Repo**: `lucifer-site` (PUBLIC; files: index.html, privacy.html, terms.html, sitemap.xml, robots.txt, _headers, _redirects, version.json, tests/site.test.mjs). [Verified]

**Live** (GET): `https://lucifertech.com/` returns 200 (7 KB). Title "Lucifertech | Custom HOA Management Processes and Tools". Meta description present, canonical present, 1 JSON-LD, privacy and terms links present. **No og:image. No refund text (refund link count 0).** [Verified]

**Code gaps**
- No og:image (social share preview). [Verified]
- Test file exists (`tests/site.test.mjs`); CI status not read. [Unverified]

**Logic gaps**
- The sender for DMA persona tina uses `tina@lucifertech.com` (KNOWLEDGE v0.4.0 defaults). Outbound mail from this domain has no unsubscribe line (dossier line 76). OWNER DECISION NEEDED (legal and deliverability).

**Go-to-market gaps**
- Lead capture and pricing not visible in the landing HTML read. [Unverified]
- Contact emails listed in PROJECTS.json `emails`. Not reproduced here.

---

## Cross-cutting gaps (all products)

1. **Visibility policy vs reality.** 57 visible repos are all PUBLIC. Repos whose own description says "private" are PUBLIC: `corporate-tambola`, `corporate-internal-notes`, `api-hub`, `games-ai-gateway`, `domain-registry`. See repo-classification.csv. OWNER DECISION NEEDED.
2. **Registry files named in the owner brief are missing.** `HANDOFF.md` and `CLAUDE.md` do not exist in `ops-register` (root file list). Global `CLAUDE.md` is user-level, not in the registry. [Verified by tree listing]
3. **Owner emails in a PUBLIC repo.** `ops-register/PROJECTS.json` lists five contact addresses; the repo is PUBLIC. Not reproduced here. OWNER DECISION NEEDED (visibility or scrub).
4. **Hostnames in owner brief do not match registry.** `vastudraw.pages.dev` and `projects.projexa-aios.com` do not resolve. Use `vastu-draw.pages.dev` and `projects.projexa-ai.com`. Confirm with owner.
5. **Test status unknown.** The GitHub token is invalid; no CI results were read for any repo. All test_status entries are "unverified".
