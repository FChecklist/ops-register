# Digital marketing audit (Phase 1, read-only), 23 Dec 2026

Scope: the `daily-marketing-activities` repo (cron, dual-database sync, reply tagging, fatigue guard); remaining marketing work per product (P05, P06, P07, P09, P10, Infisuite via Outlook); and whether P08 or P13 have digital marketing queued.

Evidence paths: `src/code/daily-marketing-activities/...` (downloaded raw files, `phase1-audit/src/`), `ops-register/...` (registry), `src/code/scheduler-README.md`.

---

## 1. The daily marketing repo (`FChecklist/daily-marketing-activities`, branch `main`)

**Status**: NOT deployed per the repo's own docs. Registry dossier says otherwise. See section 1.5.

### 1.1 Cron
- **No cron trigger.** `wrangler.toml` has no `[triggers]` block. [Verified]
- The send run is an HTTP route, `POST /api/send-run`, described in `KNOWLEDGE.md` v0.3.0. Nothing calls it on a schedule in this repo. [Verified]
- The `scheduler` repo (`FChecklist/scheduler`) runs ticks for games, uptime checks and Razorpay reconcile. It does **not** call the DMA send route. [Verified: `src/code/scheduler-README.md`]
- Result: the "daily" send cadence has no trigger. OWNER DECISION NEEDED before any cron is added (it would start outbound mail).

### 1.2 Dual-database sync
- Repo design (v0.2.0 in `KNOWLEDGE.md`): ONE marketing database, `dailymarketing` (D1, `wrangler.toml` `database_name`). [Verified]
- Registry `dossier/daily-marketing.md` line 59 mentions `sync-p...` as a deploy step. Repo has `scripts/sync-public.mjs` (268 bytes) and `scripts/import.mjs`. The dual-database sync code was **not found** in `functions/_lib/*`. [Unverified: sync-public.mjs not read]
- The owner's "dual-database sync" claim cannot be confirmed from code read here. Needs owner statement of which two databases.

### 1.3 Reply tagging
- `functions/_lib/store.js` line 119: `recordReply(db, input, now)` with `REPLY_KINDS` (human, bounce, auto, stop, ...). [Verified]
- `functions/_lib/rules.js` line 39: `STOP_RE` detects a stop request from a human reply, and the stop must mark the address. [Verified]
- Reply count and last reply time update on each reply (`store.js` lines 127-137). [Verified]

### 1.4 Fatigue guard
- `rules.js` line 4: terminal statuses `stopped`, `bounced`, `invalid`; a terminal contact gets no send (line 51). [Verified]
- Lock: one mail per address per 6 months (`ops-register/dossier/daily-marketing.md` line 46, owner rule 27 Nov). [Registry]
- A second mail is allowed only after a human reply, and only from the same sender (`rules.js` lines 56-57: `repliedSince` check). [Verified]
- Reservation before send (KNOWLEDGE v0.2.1): the sender calls `POST /api/sends` first; 409/422 means do not send. [Verified in KNOWLEDGE]
- Unsubscribe line: **none** (`dossier/daily-marketing.md` line 76 "no unsubscribe line"). A stop request is honoured, but there is no unsubscribe link in the mail. This conflicts with the owner's rule that outreach respects opt-outs and with usual anti-spam rules. OWNER DECISION NEEDED (legal). [Verified in registry]

### 1.5 Live state conflict
- `ops-register/dossier/daily-marketing.md` line 17: "Live version: 0.4.0 plus segments and the tia sender made live (deploy d94d0c39, rollback e4f9f273)."
- Repo `KNOWLEDGE.md` header: "v0.2.1, NOT deployed"; v0.3.0 and v0.4.0 sections say "not deployed". [Verified]
- Live GET `https://dailymarketingactivities.pages.dev/` returns **302 to `/login`** (no content). Consistent with a deployed login wall, but says nothing about the send state. [Verified]
- Action: owner or registry check to reconcile. Not resolved here.

### 1.6 Sender safety
- Dry-run unless `SEND_ENABLED === "1"` (exact string). [Verified]
- Daily cap 1 to 50, default 10 (`DAILY_CAP`). [Verified in KNOWLEDGE]
- Failed send keeps the reservation; never auto-retried. A manual release rule is needed (KNOWLEDGE v0.3.0). [Verified]
- Sender `from` addresses: `tina@lucifertech.com` (google), `tia@corporatetambola.com` (cloudflare); `lisa` and `jia` are `null` (unknown). [Verified in KNOWLEDGE v0.4.0]
- Cloudflare Email send path unconfirmed. [Verified in KNOWLEDGE]

### 1.7 Known limits (repo's own list)
- Import capped at 100 rows per request. [Verified]
- Domain filter in the import tool is a placeholder. [Verified]
- Dashboard "Today" uses UTC; the IST day boundary is 5.5 hours off. [Verified]
- Daily register counts 17 tasks, not 13 (owner list to confirm). [Verified]

---

## 2. Remaining marketing work per product

Status is from the registry (not re-verified in code unless stated). The DMA sender config only covers `URL_GAMES`, `URL_TOWNHALL`, `URL_DPDP`, `URL_RAJATSIR` (`KNOWLEDGE.md` v0.3.0). Products without a URL variable cannot be sent to.

| Product | Live site (GET) | Marketing work remaining | Evidence |
|---|---|---|---|
| **P05 Games** (Corporate Tambola) | `corporatetambola.com` to `home.corporatetambola.com` 200 | Tia sender live per registry (CT-02); "home" SEO and AEO baseline 0 of 98 boxes ticked (27 Nov); `llms.txt` 404 at baseline; telemetry (A9) open | `ops-register/products.csv` home row; `dossier/daily-marketing.md` sender list |
| **P06 Townhall** | `townhall-records.com` to `home.townhall-records.com` 200 | Lisa sender (US HOAs) has no `from` address; US wording (B2); no og:image on home | `KNOWLEDGE.md` v0.4.0 (`lisa` from null); live HTML |
| **P07 DPDP** | `veridian-aios.com` to `dpdp.veridian-aios.com` 200 | Jia sender (DPDP) `from` null; pricing (G3) and legal text (G8) open | `KNOWLEDGE.md` v0.4.0; plan C2 |
| **P09 RajatSir** | `rajatsir.com` to `startup.rajatsir.com` 200 | `URL_RAJATSIR` set in KNOWLEDGE; no RajatSir persona confirmed; refund text missing on site | `KNOWLEDGE.md` v0.3.0; live HTML |
| **P10 Vastu Draw** | `vastu-draw.pages.dev` 200 (the owner's `vastudraw.pages.dev` does not resolve) | No DMA URL variable; no canonical, og:image or JSON-LD on the live page | `KNOWLEDGE.md` v0.3.0; live HTML |
| **Infisuite via Outlook (P02)** | No live site found in the owner list | Step register exists (`audit-reports/2026-12-10/steps/P2-infisuite-outlook-excel-100.csv`), not read; no repo for the product in the visible list | registry; GitHub list |

---

## 3. P08 and P13: is digital marketing queued?

**Answer: no.** Confirmed from the files below.

- DMA sender URL variables cover only games, Townhall, DPDP and RajatSir. There is **no `URL_PROJEXA` and no `URL_VDRW` / `URL_SUMV`**. [Verified: `KNOWLEDGE.md` v0.3.0]
- DMA sender list (registry): tina (Lucifertech), tia (Corporate Tambola), lisa (Townhall US HOAs), jia (DPDP). No PROJEXA or Sumeet sender. [Verified: `dossier/daily-marketing.md` line 25]
- P08 scope: owner rule says PROJEXA scope is Sumeet's 111 requirements only; generic marketing and release items are out of scope and need an owner decision (`projects/P08/BLOCKERS.md` "Out of scope"). [Verified]
- P13 next actions: Stage 1 build only, preview deploy; "Approval to promote anything beyond preview (none requested)". No marketing step. [Verified: `projects/P13/NEXT_ACTIONS.md`]
- P08 live landing page has no canonical, no og:image and no JSON-LD (live GET), so SEO is not in place. [Verified]

Recommendation (planning default, option A): do not queue marketing for P08 or P13 until the release is live and the owner has approved the pricing and the site's legal text. OWNER DECISION NEEDED for any outbound mail.

---

## 4. Outbound marketing: owner decisions

1. **Turn on the daily send cron (OWNER DECISION NEEDED: outbound mail).**
   - A: keep manual sends (`POST /api/send-run` by hand) until the unsubscribe line and sender addresses are set.
   - B: add a cron now, with `SEND_ENABLED` unset (dry run) until the owner says go.
2. **Add an unsubscribe line to outbound mail (OWNER DECISION NEEDED: legal).**
   - A: add a one-click unsubscribe line to every mail (matches the stop rule already in code).
   - B: keep no unsubscribe line (current; needs a legal basis recorded).
3. **Confirm sender `from` addresses for lisa and jia (OWNER DECISION NEEDED: sender identity).**
   - A: owner sets `SENDER_CONFIG` for lisa and jia.
   - B: remove those senders until the addresses are set.
4. **Which two databases must sync (owner statement needed).** A: `dailymarketing` D1 and the registry export. B: other. No default.
5. **Live state of DMA (registry check needed).** A: 0.4.0 is live (registry). B: repo is right and nothing is sending. Reconcile before any send.
6. **Send-cap and daily send limit.** A: keep `DAILY_CAP` 10 until the first live run is reviewed. B: 50. (Planning default A, owner default rule; gates still apply.)

## 5. Not verified
- Live send state, cron trigger state, and whether any mail went out.
- `sync-public.mjs` content and the dual-database sync.
- Infisuite step register content.
- CI and test results for the DMA repo.
