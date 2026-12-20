# Phase 1 payment chain: road to 100% (reworked 20 Dec 2026 after six AI reviews)

Scope: the Games console, MoneyPenny credits, and IT Services by Rajat Agarwal. Townhall 0.3.4 is code only (it removes the committed TEST_MODE). Chain: site, brand console, MoneyPenny credits, IT Services, Razorpay (design in `portfolio/PAYMENT-ARCHITECTURE.md`; wiring audit in `portfolio/PAY-W1-WIRING-AUDIT-2026-12-18.md`; reply analysis in `portfolio/P1CHAIN-REPLIES-ANALYSIS-2026-12-20.md`).

All percentages are PM estimates, not proof. Nothing here counts as done until two independent audits pass on the exact head and the deploy is seen working.

## Where it stands: about 55% (was 60%; the reviews added seven items of scope)

| Part | Version | State |
|---|---|---|
| MoneyPenny credits worker | 0.5.7 | Merged 27eeccd, two audits PASS, NOT DEPLOYED |
| IT Services (itservices-site) | 0.3.2 | Merged a11a5ec, two audits PASS, NOT DEPLOYED |
| Townhall records (apps/api) | 0.3.4 | Merged d3d3444, two audits PASS, NOT DEPLOYED |
| Games console (corporate-console) PR 35 | 0.4.18 | OPEN. Audit rounds 10 to 14 failed or were incomplete. Round 15 in build (status poll must not show the payment-claim words before a finished window) |
| New items N1 to N7 | n/a | Not started |
| Live state (triggers, TEST_MODE, key names) | n/a | Not read yet |

## Scope decisions (PM, from the reviews)
- IN Phase 1: Games console, MoneyPenny 0.5.7, IT Services 0.3.2, Townhall 0.3.4 as code only, test-mode end to end, records.
- OUT of Phase 1 (move to Phase 2): bypass paths in Townhall, voter-list and DPDP (M8); the missing brand consoles; real-money tests; legal wording approval.
- Key-to-product binding stays OFF until a key inventory exists (the console uses one shared key across games). Two AIs said turn it ON; ChatGPT and Gemini said keep it OFF with evidence.
- Refunds in Phase 1: manual refund hold. A person reverses credits by a written runbook. Automatic reversal is a Phase 2 build once the owner decides the spent-credit rule.

## Work list (each code item needs a builder, two independent audits on the exact head, green CI)

| ID | Work | Repo | Gate | Depends on |
|---|---|---|---|---|
| W1 | Console PR 35 round 15: server returns status codes only on /pay/check, the client chooses words from the finished-window flag; PR body corrections (docs/PAYMENTS.md was already on base; window routes stay 503) | corporate-console | 2 audits PASS, CI | none (in progress) |
| W2 | N3 payer text: remove "Moneypenny", GSTIN input and "TAX INVOICE" wording from payer screens (PAY-W1 L1 to L5). PM first confirms each in current code | corporate-console, corporate-tambola | 2 audits | W1 merged |
| W3 | N1 credit-order race: unique index on (site, site_payment_ref) plus safe order creation | itservices-site | 2 audits | none |
| W4 | N2 dead-row alert: owner notice when credit_outbox holds dead rows; actionable report | itservices-site | 2 audits | W3 |
| W5 | N4 end-to-end duplicate-credit test (webhook, return page, console, outbox, sweep) plus the Copilot test spec re-pointed to the real routes; add tests for second payment on a paid order and refund-before-delivery | itservices-site, moneypenny | 2 audits | none |
| W6 | N5 manual refund hold runbook (docs only) | itservices-site docs | 1 audit | owner decision D5 |
| W7 | N6 secret names reconciled against wrangler.toml and code (architecture note says MNP_KEY and MNP_SECRET; another review lists MNP_KEY_ID, MNP_KEY_SECRET, CRON_SWEEP_TOKEN) | read-only | PM check | none |
| W8 | Read live state: MoneyPenny cron triggers and version, Townhall TEST_MODE, presence by name of PAY_SERVICE_KEY and PAY_SITE, live inr_packs and catalogue_item | read-only | PM check | W7 |
| W9 | Keys: fresh RECONCILE_KEY (same value on both workers) and ITS_SITE_KEY; names only in every record | Cloudflare | PM | W7, W8 |
| W10 | Deploy IT Services, then MoneyPenny (keep the live FX cron), observe the 5-minute sweep succeed, then console; record deploy and rollback ids | all | gate passed on each | W1 to W5, W8, W9 |
| W11 | Test-mode end to end with Razorpay test keys: pay, credit, game start, duplicate webhook, captured-but-uncredited recovery, refund (manual hold) | Games site | tests.csv | W10 |
| W12 | N7 refresh PAYMENT-ARCHITECTURE.md (it still shows MoneyPenny 0.5.4 and 0.5.5); triple sync of VERSIONS, version-history, releases, tests, repo VERSION and CHANGELOG, product databases | registry, repos | PM | W10 |
| W13 | Third-party read-only chain review on the deployed versions; close the gate in GATES.md | registry | no open Major | W11, W12 |

## Realistic timeline (estimate)
- Nothing here fits in one 24-hour day: each PR so far needed several audit rounds (PR 35 needed more than five). One test process may run at a time on this laptop, so builds queue.
- Next 24 hours (no or little code): W7, W8, W6 draft, W12 architecture refresh, PR 35 round 15 audit pair, W3 builder started.
- Days 2 to 3: W3, W4, W5, W2 builds and audits in sequence; W9 keys.
- Days 3 to 5: W10 deploy in order, W11 test run, W12 and W13.
- Estimate 3 to 5 working days if no PR needs more than two audit rounds. A PR that fails again moves the dates.

## Owner decisions still open
- D1 shared wallet or one wallet per brand; D2 who may create a second tenant; D3 the one authoritative price source (one AI recommends the Games pricing file; owner decides); D4 keep or hide "IT Services" in the Razorpay checkout; D5 refund rule when credits are partly spent; D6 deploy Townhall 0.3.4 in Phase 1 (PM proposal: yes, code only); D7 Razorpay origin allow-list; D8 lawyer and CA for prepaid credits as stored value, export of services, no-GST invoice wording.

## Exit test for 100%
All of W1 to W13 done; two independent audit passes on each deployed head; live versions match the registry; one test-mode run with duplicate-webhook and recovery cases recorded; third-party review finds no Major; owner decisions D1 to D7 written down.

## Milestones, phases and waves to 100% (added 20 Dec 2026, 11:30 IST)

Completion now: **55%** (console + MoneyPenny credits + IT Services by Rajat Agarwal). Nothing in this chain is deployed yet; the 55% is merged or PR-ready code plus the plan.

| Phase | Wave | Work (roadmap id) | Weight | State |
|---|---|---|---|---|
| A. Code ready | A1 | MoneyPenny 0.5.7, IT Services 0.3.2, Townhall 0.3.4 merged (not deployed) | 20% | DONE |
| A. Code ready | A2 | Console PR 35 (0.4.18) round 15, head 5da94be: tests 1706 pass / 1 timing flake (passes alone), tsc clean; audit pair PAY1-A15/B15 next (W1) | 8% | IN AUDIT QUEUE |
| A. Code ready | A3 | IT Services PR 14 (0.3.3) credit-order race + dead-row alert; audits PAY3-A1/B1 running (W3, W4) | 7% | IN AUDIT |
| A. Code ready | A4 | Remove payer-visible "Moneypenny", GSTIN, TAX INVOICE (W2) | 4% | NOT STARTED |
| B. Proof | B1 | Duplicate-credit end-to-end tests (W5) | 6% | NOT STARTED |
| B. Proof | B2 | Refund-hold runbook (W6); secret-name reconcile (W7, done, not yet filed) | 3% | W7 DONE |
| C. Live state and keys | C1 | Read live state: MoneyPenny triggers/version, Townhall TEST_MODE, key presence by name (W8) | 4% | BLOCKED on free disk + test lock |
| C. Live state and keys | C2 | Fresh random keys: RECONCILE_KEY both workers, ITS_SITE_KEY + ITS-side registration (W9). Values never printed | 5% | NOT STARTED |
| D. Release | D1 | Deploy IT Services, then MoneyPenny (keep FX cron), then console (W10) | 10% | NOT STARTED |
| D. Release | D2 | Test-mode end-to-end run (W11) | 8% | NOT STARTED |
| E. Close | E1 | Architecture refresh + triple sync of versions (W12) | 5% | NOT STARTED |
| E. Close | E2 | Third-party review + close gate in GATES.md (W13) | 5% | NOT STARTED |

Milestones: M1 all code PRs merged (A2-A4) = 70%; M2 proof written (B) = 79%; M3 keys + live state ready (C) = 88%; M4 deployed and test-mode passed (D) = 100% of build; M5 registry synced and review closed (E). Percent shown counts E inside the 100%.

Fastest order: finish audits (A2, A3) while A4 and B1 are built in parallel; C1 as soon as C: has 3 GB free; then D in one sitting. Estimate: 3-5 working days if no PR needs more than two further audit rounds.

Blockers right now: C: has about 1.4 GB free (below the 1.5 GB working limit); the safe-to-delete repo list is still empty, so no clean repos could be removed yet. Owner decisions D1-D8 stay parked to the end; PM defaults apply.
