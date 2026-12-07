# IT Services by Rajat Agarwal dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv rows 12, 28, 44, 45, BOSS-PROMPT, STATE-PLATFORM section 5, STATE-CLOUDFLARE, STATE-ALL-REPOS/PAGES), repo FChecklist/itservices-site (git log, branches, KNOWLEDGE-MAP.md, docs/CENTRAL_PAYMENT_SERVICE.md, LIVE_STEPS, CHANGELOG.md on branches, wrangler.toml, build.py; fresh blobless clone with full history at C:\ct\docs2\itservices-site), memory (payments-only-itservices-razorpay-2026-10-29, central-payment-ledger-rules-2026-11-01, payment-ledger-abc-and-reports-2026-10-13, payment-flow-razorpay-first-decisions-2026-11-02). Live facts are what STATE-PLATFORM recorded on 2 Dec 2026 ("STATE"). No live re-check was done for this dossier. Unconfirmed = "unchecked". No keys were read or copied; secrets are named only.

## 1. Identity
- **What it is.** Two things in one repo and one Pages project: (a) the public website of the business "IT Services by Rajat Agarwal", a sole proprietorship (GST not charged), built so that Razorpay can verify the seller (About, Contact, Terms, Privacy, Cancellation and Refund, Shipping pages, a generic site that names no product); (b) the **central payment service and ledger**: every Veridian/Corporate product takes money only through this one payee and one gateway (Razorpay), and every rupee in or out is one line in a single ledger for income tax. Plus the Rs 1 payment-test page and an owner console.
- **Who it is for.** Customers of every product see it as the seller on the payment window ("IT Services by Rajat Agarwal", owner rule 29 Oct 2026). Products' servers call its API. The owner reads the ledger.
- **Address.** https://itservices-rajat-agarwal.pages.dev (no own custom domain). Pay window page: `/payframe/` on that host. Test page `/paytest/`.
- **Repo.** FChecklist/itservices-site (PUBLIC; STATE-ALL-REPOS flags that the ledger functions and SITE_CODES are therefore public: owner decision on visibility open). Default branch `master`, 32 commits on master (first 2026-10-09, last 2026-11-14).
- **Hosting.** Cloudflare Pages project `itservices-rajat-agarwal` (Functions + D1 database `itservices-payments`, binding `DB`, free plan). Razorpay is the gateway (no repo). Mail: Resend first, a second route through Cloudflare Email built but dark (branch only).
- **Local clone.** C:\ct\itservices-site (branch `feat/game-id-ledger`, commit cf8c18a, 3 Nov: NOT the deployed tree and NOT master). Fresh doc clone: C:\ct\docs2\itservices-site (partial checkout; read only). Per-site keys live in a git-ignored `.site-keys.json` and the owner read key in `.ledger-key.txt` in the local folder; never print them.
- **Seller facts on the site.** Phone and e-mail are on the Contact page; a full postal address and the owner's personal Gmail are on the public pages (owner call open whether to keep them, "VP-8"); the repo had a 1 Nov commit that removed every place name, so check `test/no-address.test.js` before any wording change.

## 2. Now
| Item | Value |
|---|---|
| Live version | **No version number is published.** `/version.json` and `/llms.txt` answer 404 (STATE). Numbering exists only on unmerged branches (0.1.0, 0.2.0, 1.0.1; see section 3). |
| Live deployment | b533b4c2 (Pages deploy of 20 Nov 2026; releases/STATE-PLATFORM). Built from the tree of branch `deploy/mnp-credit-orders-2026-11-20` commit **704dc75** ("Moneypenny credit orders + live visitor dashboard"). audits.csv calls 704dc75 a "merge"; it is a branch commit that was never merged to master. |
| Rollback id | Not recorded in releases.csv for any IT Services release. The deployment before b533b4c2 is unchecked: read the Pages deployment list. Earlier central deploy: 5f9788da (1 Nov, Lucky Draw added). |
| Commit on GitHub master | 2a3dd8e (14 Nov, knowledge map). **GitHub master is BEHIND the live code** (the live code includes the game-id ledger, owner console, visitor dashboard and Moneypenny credit-order functions that are on other branches). |
| Branch that deploys | None automatic. BOSS (with the owner's yes: this is a live money site) builds `python build.py` and uploads `dist` by wrangler direct upload. |
| Switches and flags | Razorpay mode and any real captured payment: UNCHECKED (owner-only keys; memory note rajat-startup-coach-site says the keys are LIVE and nobody has paid; date of that note unchecked). Public `/paytest/` (real Rs 1 test, refuses without a ticked terms box) is LIVE. Moneypenny credit-order push: coded, flagged on the deploy tree (check before use). Second mail route via Cloudflare Email: shipped dark (needs `CF_EMAIL_TOKEN`, `CF_ACCOUNT_ID`). |
| Honest status | Built + Audited (20 Nov, merge/deploy tree 704dc75 PASS) + Live. NOT Proven: no real customer payment, refund, invoice or receipt flow walked. Release about 80 percent, commercial about 40 percent (STATE-PLATFORM). |
| In flight | itservices-site PR #5 "Pay frame: allow startup.rajatsir.com (RS-8)", branch `rs-8-payframe-allow-startup-rajatsir-2026-12-02`, commit e888d0d, built by B3, not audited, not deployed. Open older PRs: #4 Mark 139 (1.0.1), #3 second mail route (0.2.0), #2 version 0.1.0. |

## 3. Version history
There is NO version series on master (CHANGELOG, version.json and the knowledge-map version section exist only on side branches). Three different numberings were started in parallel on three branches, which conflict with each other: this is a documented contradiction. Nothing numbered was ever deployed as a numbered release.

| Version | Date | What changed | Why | PR / commit | Deploy |
|---|---|---|---|---|---|
| (PR #5, not numbered) | 2026-12-02 | Pay frame allow-list (and `frame-ancestors`) now names https://startup.rajatsir.com. | Rajat Sir RS-8: pay window would be refused from the new origin. | PR #5, e888d0d | not deployed |
| 1.0.1 | 2026-11-26 | Small "139" mark at top centre of every page; guard test. Notes say "NOT deployed, NOT merged". | Owner order 25 Nov. | PR #4, branch p1/mark-139-2026-11-25 (a034b7d) | none |
| 0.2.0 | 2026-11-25 | Second way to send mail (Cloudflare Email), built but switched off; Resend tried first with retries; 54 new mail tests. CHANGELOG also lists the history of this tree: 20 Nov Moneypenny credit orders; 3 Nov visitor dashboard, allow-list gains luckydraw. and rajatsir.com; 2 Nov game ID in the ledger; 1 Nov no postal place words. | Resend monthly quota exceeded 21 Nov; mail must not stop. | PR #3, branch local/pt27-2026-11-25 (dc165eb) | none ("not deployed") |
| 0.1.0 | 2026-11-21 | `static/version.json`, CHANGELOG.md, Version section in the knowledge map. No behaviour change. | Version numbering became mandatory. | PR #2, branch claude/trusting-feynman-6roe4i (ad2a7ef) | none |
| 1.0.0 | before 2026-11-25 | Stated in the 1.0.1 notes as "everything the site was before the mark". No numbered releases existed. | n/a | git history | n/a |
Live-deployed milestones with NO number (from git log and memory):
| Date | Milestone | Commit | Deploy |
|---|---|---|---|
| 2026-10-09 | Website created with Razorpay policy pages (generic site, no product named) | c4d8ac0 | first deploy (id not recorded) |
| 2026-10-10/11 | Webhook relay `/corporate-tambola`; pay frame page for Corporate Tambola; pay frame also serves veridian-aios.com and the coach page | 9e8612c, b17c856, a2d168d, 96d5d90 | not recorded |
| 2026-10-12 | Central payment ledger v1 and v2 (one Razorpay webhook for all sites, D1 `itservices-payments`, template website/stream/plan, payouts, central order + verify API, owner report); Bingo registered | b6ed379, cf8c18a, f5d10ed | not recorded |
| 2026-10-13/14 | Ledger B part 2 (failed attempts, bank refs, disputes, settlements); refund and cancellation wording; Rs 1 payment test; privacy views (LIVE_STEPS_2026-10-14: migrations 0011, 0012 and a purge of raw webhook messages: whether run is unchecked) | 8c70d41, ab4bfaa, dcc23d1 | not recorded |
| 2026-10-15 | New corporatetambola.com addresses allowed in the pay frame; owner mail address set | 22c5c5c, 0255cbc | not recorded |
| 2026-10-22/27 | Home page redesigned; owner console (lock-out, all-sites numbers, one-time Rs 0 prospect links, "make the next game" form); housie. and console. allowed | 5791666, 5783cf2, e9bd2c1, 788e279 | not recorded |
| 2026-10-29 | Generic site: no products or prices advertised | 94770b0, 9f0f800 | not recorded |
| 2026-11-01 | Lucky Draw (code LDR) registered | e936405 | 5f9788da |
| 2026-11-03 | Visitor dashboard; allow-list: luckydraw. and rajatsir.com | cf8c18a (game-id-ledger branch) | not recorded |
| 2026-11-20 | Moneypenny credit orders (credit-order, credit-verify, signed push of each paid credit order once, refunds never pushed) + live visitor dashboard; refund/dead-push procedure | 704dc75 on deploy/mnp-credit-orders-2026-11-20 | b533b4c2 |

## 4. How it works
- **Website pages (all 200 per STATE):** `/`, `/about/`, `/contact/`, `/shipping/`, `/refund/`, `/privacy/`, `/terms/`, `/paytest/`, `/offline`, `/console/` (owner console, locked), `/payframe/` (the secure payment window, only openable by approved parent sites); robots and sitemap 200; llms.txt and version.json 404.
- **API (Pages Functions, `functions/api/pay/*`, doc `docs/CENTRAL_PAYMENT_SERVICE.md`):** `GET /api/pay/ping` open (`{"ok":true,"service":"IT Services payments"}`); `POST /api/pay/order` (site header `x-site-key`): opens ONE Razorpay order tagged site / stream / product / plan; `POST /api/pay/verify`: checks the checkout signature, asks Razorpay, captures if only authorized, records, answers facts; `POST /api/pay/webhook` (and the old `/corporate-tambola`): checks signature, logs, records, passes the untouched message to the site's own webhook; `POST /api/pay/payout`: records payouts (never moves money); `GET /api/pay/ledger?view=master|tax|payments|payouts|webhooks` (owner bearer key; CSV possible); `POST /api/pay/paytest` and `/paytest-verify`; credit-order and credit-verify (Moneypenny key only); owner console routes under `functions/api/console`.
- **Ledger.** A = Razorpay, B = this service's D1, C = each product's own ledger. Transaction id = `<SITECODE>-<payment id>`. Template line: `razorpay / IT Services / <website> / <stream> / <plan>`; streams `sales`, `refer_and_earn`, `sales_team_commission`, `sales_team_salary`. D1 tables: `site`, `product_catalog`, `plan_catalog`, `stream`, `pay_order`, `payment`, `payout`, `webhook_log`, views `payment_ledger`, `master_ledger`, `tax_summary` (migrations 0001 to 0015+). A new website/plan is only new rows.
- **Site codes live:** TAM (Tambola), BNG (Bingo), TTT, SNL, LBC, LDR (Lucky Draw), DPD (DPDP), COA (Startup Coach, old pages.dev host), ITS (itself); HDT/HDP registered on branch `boss16/site-codes-registry` (not deployed). **Missing:** Townhall (TWN, SQL 0013 never applied), console, Housie/Bingo new hosts, Rajat Sir new origin, PROJEXA (STATE).
- **Pay-frame allow-list (`payframe/pay.js` ALLOWED + `frame-ancestors` in `_headers`).** Live: corporatetambola hosts incl. console and luckydraw, rajatsir.com and www, the coach pages.dev host, veridian-aios.com, dpdp. and app. **Missing: startup.rajatsir.com (PR #5), townhall-records.com, moneypenny, projexa.**
- **Secrets (names only, Pages):** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `LEDGER_KEY` (owner read key), Resend key, per-site keys (only the sha256 is in D1 `site.key_hash`); D1 writes from outside need the user env `CLOUDFLARE_D1_TOKEN`.
- **Integrations.** Callers: Corporate Tambola family (`apps/edge/src/pay.ts`), the coach / Rajat Sir (`functions/api/checkout.js`), DPDP (`supabase/functions/dpdp-pay`). Moneypenny credits: credit-order push exists on the deploy tree; the Moneypenny live build (0.1.0, 19-20 Nov) has no game-pay routes and its health is `ok:false`, so the chain is not usable. PayPal: not built. Roles: site (key), Moneypenny (own key), owner (ledger key and console sign-in), public (paytest).
- **Refunds/invoices.** Policy pages only; no invoice or refund flow built ("Invoices and refunds: none by decision" in the Townhall doc). docs/REFUNDS.md on the deploy branch holds the refund and dead-push procedure for credit orders.

## 5. How to build, test, deploy, roll back
- **Clone.** `gh repo clone FChecklist/itservices-site C:\ct\its-new`; check out the DEPLOYED tree for any real change: branch `origin/deploy/mnp-credit-orders-2026-11-20` (704dc75) or, once the owner agrees, a PR that merges the live code into master (open fault). Do not build a production deploy from `master` (it is behind) or from `C:\ct\itservices-site` (old branch).
- **Build.** `python build.py` writes `dist/` (plain HTML+CSS, no scripts, no cookies); optional `SITE_URL=https://...` for canonical tags; `ADDR` env sets a published street address (leave unset). Uses `tools/ufooter.py` (shared footer block for all Corporate/IT Services sites).
- **Deploy (BOSS only; owner's yes first because it is a LIVE MONEY SITE).** Per wrangler.toml: `python build.py`, then from the repo folder `npx wrangler@3 pages deploy dist --project-name itservices-rajat-agarwal --branch main --commit-dirty=true` (functions come from `functions/`; credentials from user environment variables, never print). Read and record the current Pages deployment id BEFORE deploying. D1 migrations (`migrations/`) must be applied BEFORE code that reads new columns (LIVE_STEPS_2026-10-14 step order); apply them with the owner's D1 token via `C:\ct\games-ops\mig_all.py` (tolerates duplicate-column) — never from a plain read token.
- **Tests.** `node --test test/*.test.js` (or `bun test`): `test/console.test.js`, `credit-order.test.js`, `game-id.test.js`, `no-address.test.js`, `paytest.test.js`, `privacy.test.js`, `visitors.test.js` (+ `mail-fallback.test.js` 54 tests and `mark139.test.js` on their branches). Counts and a recent green run: unchecked (no run for this dossier).
- **After deploy:** GET `/`, `/about/`, `/contact/`, `/shipping/`, `/refund/`, `/privacy/`, `/terms/`, `/paytest/`, `/api/pay/ping` (200), `/api/pay/order|ledger|report` plain GET (404), robots and sitemap (200); do NOT run a real payment without the owner. Then Gate R.
- **Rollback.** Cloudflare dashboard, Pages `itservices-rajat-agarwal`, Deployments, the recorded id, "Rollback to this deployment". D1 data is not rolled back by this.
- **Gotchas.** (1) A change to the pay frame or site codes touches every product's money path: owner yes + two audits. (2) Live code and GitHub differ (see above); a fresh clone of master will LOSE live features if deployed. (3) The Razorpay account is shared by every product, so the webhook also receives other products' payments (each site's function must answer 200 and record nothing for foreign events). (4) RAM: Python build is light, but one command at a time anyway. (5) Resend monthly quota was exceeded on 21 Nov: mail may fail until the dark Cloudflare route is switched on. (6) Public repo: never commit `.site-keys.json`, `.ledger-key.txt` or any key.

## 6. Tests
- Test files listed in section 5. Run with `node --test` (Node) or bun. Counts for the deploy tree at the 20 Nov audit: unchecked (audit file `marketing-ledger boss/AUDIT-its-merge-704dc75-2026-11-20.md` has them). tests.csv has no IT Services row. Known pre-existing failures: unchecked.

## 7. Audit history
| Date | Item | Verdict | File |
|---|---|---|---|
| 2026-11-20 | IT Services merge/deploy tree 704dc75 (Pages b533b4c2) | PASS (Auditor A) | C:\ct\marketing-ledger\boss\AUDIT-its-merge-704dc75-2026-11-20.md |
| 2026-11-20 | Per-game credit chain A: Moneypenny ea2469c, IT Services ba539e9 | PASS (both repos) | boss\AUDIT-gamepay-A-2026-11-20.md |
| 2026-11-20 | Per-game credit chain B: console 1015205 | FAIL for console (3 High); Moneypenny PASS | boss\AUDIT-gamepay-B-2026-11-20.md |
| 2026-10-13/14 | Privacy audit behind LIVE_STEPS_2026-10-14 (32 raw webhook rows found; purge written) | not re-read | docs/LIVE_STEPS_2026-10-14.md |
| 2026-11-25/26 | PR #4 (1.0.1): two audit rounds on the PR per its CHANGELOG; PR #3 (0.2.0): audit state unchecked | see PR comments | itservices-site PRs |
No audit exists for PR #5 (RS-8) yet. No IT Services audits since 20 Nov are in marketing-ledger (STATE-PLATFORM).

## 8. Owner rulings that apply
| Date | Ruling |
|---|---|
| 2026-10-12 | ONE Razorpay ledger for income tax: every rupee in or out is a line in the template (website / stream / plan). |
| 2026-10-29 | ALL payments for every product go through ONE payee site "IT Services by Rajat Agarwal" and ONE gateway Razorpay; no other gateway, payee or legal name (do not add Shobha Kamal Solutions as payee). |
| 2026-11-01 | Central ledger for every game, game console and master console; one payment link per game; no refunds on games; a second payment becomes a spare pack. |
| 2026-11-02 | Razorpay-first payment decisions. |
| 2026-11-09 | Payouts of Partner Circle only via IT Services through Razorpay, after the return window. |
| 2026-11-16 | Every product pays via IT Services + Razorpay; no lawyer; ledger yes. |
| 2026-11-24 | Moneypenny credits are common to all products; the PAYEE account is a pluggable setting (IT Services today, another possible later); payee name in text must come from the payee record. |
| 2026-12-02 (BOSS section 12) | Payment switches OFF until the owner says yes; rupee sign; money rules: payee "IT Services by Rajat Agarwal" only; refund = credit for 365 days (ruled; checklist 44). Any change touching Razorpay, keys, prices, payments or legal text needs the owner's yes in chat (Gate D item 4). |

## 9. Known faults and pending work
| Id | Item |
|---|---|
| STATE-PLATFORM I1 (High) | No invoice or refund flow built beyond policy pages. checklist 45: single payee statement and receipt/invoice text per product (owner yes, after the credits flow is proven). |
| STATE-PLATFORM I2 (High) / checklist 44 / RS-2, RS-8 | Allow-list and site-code gaps block each new product (startup.rajatsir.com = PR #5; Townhall, console, Housie/Bingo hosts, PROJEXA). Refund page wording must be kind (credit 365 days), not "no refund". |
| I3 (Medium) | GitHub master is behind the deployed code: the live tree must be pushed to GitHub through a PR (needs care). |
| I4 (Low) | No `version.json` and no `llms.txt` live; numbering conflict between branches (0.1.0 / 0.2.0 / 1.0.1). |
| P16 (STATE-ALL-PAGES) | Public `/paytest/` ("Test a payment (Rs 1)") is linked from DPDP and Rajat Sir footers: owner decides where test payments live (VP-2). |
| checklist 12 | Games payment path must go via Moneypenny credits + IT Services only; remove direct Razorpay fallbacks later; keep OFF. |
| Unchecked | Whether the LIVE_STEPS migrations 0011 and 0012 and the raw-message purge were run; whether any real payment was ever captured; Razorpay webhook entry for dpdp-pay (owner). |
| Owner decisions | Public repo visibility; whether to keep the full address and personal Gmail on pages; PayPal / international route (G4); invoice and GST statement with the CA; payee modular switch. |
In flight: builder B3's PR #5 (RS-8). Nothing else.

## 10. Where to find more
- ops-register: state/STATE-PLATFORM-2026-12-02.md section 5, VERSIONS.csv (no row for IT Services), checklist-50.csv rows 12, 28, 44, 45, pending.csv RS-2, RS-6, RS-8, VP-2.
- Repo: docs/CENTRAL_PAYMENT_SERVICE.md (API and ledger design), docs/LIVE_STEPS_2026-10-14.md, KNOWLEDGE-MAP.md; on the deploy branch also docs/REFUNDS.md, docs/SUITE_RULES.md, docs/STATE.md; on branches `local/pt27-2026-11-25` CHANGELOG.md and docs/MAIL-FALLBACK-2026-11-25.md.
- Memory: payments-only-itservices-razorpay-2026-10-29, central-payment-ledger-rules-2026-11-01, payment-ledger-abc-and-reports-2026-10-13, payment-flow-razorpay-first-decisions-2026-11-02, product-registry-codes-2026-11-12, moneypenny-and-monopoly-products-2026-11-17, suite-rules-version-1-1-2026-11-20.
- marketing-ledger boss/AUDIT-its-merge-704dc75-2026-11-20.md, AUDIT-gamepay-A/B-2026-11-20.md.
- Contradictions found: audits.csv calls 704dc75 a "merge" (it is the tip of an unmerged deploy branch); STATE-PLATFORM says local clone is on feat/game-id-ledger "ahead of GitHub main" while that branch actually has older code than the deploy branch; ops-register VERSIONS.csv has no IT Services row; STATE-PLATFORM says "llms.txt and version.json 404" while three branches define version numbers; website pages are described as "generic, no product named" but the earlier 11 Oct commit lists DPDP and the coaching program in pricing and the 29 Oct commits removed them (check live before quoting).

## 11. First 5 steps for a fresh session working on this product
1. `cd C:\ct\ops-register; git pull origin master`; answer GATE 0; read NOW.md, this file and STATE-PLATFORM section 5. This is a live money site: the owner's yes in chat is required for any deploy, key, site code, price or legal text.
2. Check the live pay service and tree: `curl https://itservices-rajat-agarwal.pages.dev/api/pay/ping` (expect `ok:true`); list Pages deployments through the Cloudflare API and confirm the live id is still b533b4c2 (if not, someone deployed: read releases.csv and NOW.md).
3. Fresh short-path clone; compare `origin/master` (2a3dd8e) with `origin/deploy/mnp-credit-orders-2026-11-20` (704dc75); do not build a production deploy from master.
4. Read docs/CENTRAL_PAYMENT_SERVICE.md and the PR #5 diff (`gh pr view 5 -R FChecklist/itservices-site`); if auditing PR #5, be a different session from B3, audit the exact head e888d0d, run `node --test test/*.test.js`, and check that only the allow-list and `frame-ancestors` lines for https://startup.rajatsir.com changed.
5. Only after two PASS and the owner's yes: read and record the current deployment id, `python build.py`, wrangler Pages deploy per section 5, run the GET checks (no real payment), Gate R, and add a VERSIONS.csv row for IT Services (none exists today). Agree one version number series with the owner before bumping anything.

## Update 2 Dec 2026 (0.2.0)
- Live 0.2.0 (PR6 squash 48434c1, deploy ab4db358, rollback 51fa2067). India only, no address; Devanagari 139 mark first in body of 11 pages and first in both e-mails (receipt, ledger report), not on /payframe/; privacy test follows real clock; test/site-rules.test.js (15). Audits: 4 PASS (8af32ca A+B, 29d65ea A2+B2). Edge cache served old pages for a few minutes after deploy: always re-check with a ?cache-buster. Pending: IT-0.2.1 (owner Qs, old wording, CI python3).

## Release 0.2.1 (3 Dec 2026)
PR7 ebf1411 (merge c54f910): pay frame Devanagari 139 mark, Terms s9 New Delhi seat, owner wording rules, mail mark CSS, tests use python3. Audit r1 A FAIL ("We could not match" in functions/_paytest.js) fixed with a test scanning every string literal in functions/; r2 2x PASS. Deployed 9b738fe0 by `python build.py` + `npx wrangler@3 pages deploy dist --project-name itservices-rajat-agarwal --branch main` from the repo root (Functions included). Rollback: ab4db358.

## 5 Dec 2026: owner payment SOP and refund ruling
- Chain: any site/product -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay. Refund = Moneypenny games credit, valid 365 days, ends at the end of the 365th day.
- Sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- IT Services by Rajat Agarwal: the payee in the chain console -> Moneypenny -> IT Services -> Razorpay (owner SOP 5 Dec).
- Status 5 Dec: the credit return on cancel is NOT built yet (see BOSS-PROMPT.md section 13); building in priority 1.

- 6 Dec 2026: 0.3.0 LIVE (PR 9 head 6aae551, 2x PASS audit-reports/2026-12-06/itservices-030-A.md and -B.md). Deploy 5e492f47, rollback 78019549 (0.2.2 a3c1464). Live checks, no payments: /version.json 0.3.0, / 200, credit-order without auth 401, webhook bad signature 400 (same as before), D1 webhook_log_safe present (142 rows). Secrets unchanged. US$ path live at IT Services; not proven until the first real US$ payment; Moneypenny 0.5.0 and console 0.4.9 still to go.

## 6 Dec 2026 version reconcile (append, audit-reports/2026-12-06/version-reconcile.md)
- Live: IT Services 0.3.0. Deploy 5e492f47 created 2026-12-05 19:29:11 UTC = 2026-12-06 00:59:11 IST; PR #9 merged 19:30:05Z (master head 0cdbe05b05a9 carries 0.3.0 in CHANGELOG and static/version.json). Rollback 78019549 = 0.2.2 a3c1464 (18:02:31Z = 23:32:31 IST).
- CORRECTION (append-only) to the 0.2.2 timing: Cloudflare shows 0.2.2 first went live 4 Dec 2026 23:27:34 IST = 17:57:34 UTC (deploy 681d0fae, 21 s after PR #8 merged 17:57:13Z), not 5 Dec 00:05 IST. The same commit was re-uploaded on 5 Dec (f692dde1, 5c0fd66d, ebfdd187, c729b01e, 028e0965, 2ccb7fce, 78019549). Rollback 9b738fe0 = 0.2.1 c54f910 (3 Dec 09:03:11Z = 14:33:11 IST).
- D1 itservices-payments (d1_migrations, product_catalog, plan_catalog, site, ...) has no app-version row; d1_migrations is the schema migration list, not a product version (table names only, not read).

## 7 Dec 2026 reconcile (append, audit-reports/2026-12-07/version-reconcile-2.md)
- LIVE: IT Services by Rajat Agarwal 0.3.0, PR 9, commit 6aae551900441e6d06237a051174dd02bf9af584. Deploy 5e492f47 (6 Dec 2026 00:59:11 IST). ROLLBACK 78019549 (0.2.2, a3c1464). Live version.json read 7 Dec 13:06 UTC: 0.3.0, released 2026-12-06 (no commit field on the live file, so the hash is recorded from the PR and deploy record).
- Audits: A PASS + B PASS on 6aae551 (itservices-030-A/B). No change today: it still takes both currencies through credit-order (INR or US$ only, amounts from the one price table, no GST line on a US$ receipt).
- Status words: Built YES, Audited YES, Live YES, Proven NO (first real INR and US$ payment through the full chain is the owner's step, G1 and G2).
- Open faults: owner report _report.js still says "USD" (decision e); a payee sentence on Housie partner.html (decision d); public pages once showed a postal address and personal email (owner call VP-8, 2 Dec): current state unchecked; no KNOWLEDGE.md found in the repo; live version.json lacks a commit.

## 7 Dec 2026 evening, reconcile 3 (append; docs-only repo PRs, no code change, no deploy)
- Live: IT Services 0.3.0, commit 6aae551 (PR 9), deploy 5e492f47, rollback 78019549 (0.2.2). Unchanged; the live static/version.json has no commit field.
- Repo docs fixed by itservices-site PR #10 (docs only): CHANGELOG 0.3.0 no longer says only 'Built (not yet deployed)'; 0.2.2 (deploy 681d0fae), 0.2.1 (9b738fe0), 0.2.0 (ab4db358) carry live status. PR state: OPEN; the repo has no CI workflow, so it was not merged by the rule 'merge only if CI is green'. No KNOWLEDGE.md exists in this repo (not created; decision for the owner). releases.csv gained BACKFILL rows for 0.2.2 and 0.2.1. Source: this pass; per-product ids in VERSIONS.csv canonical rows and version-history.csv RECONCILE 3 rows.
