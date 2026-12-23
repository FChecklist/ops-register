# STATE NOTE: VERIDIAN (the DPDP app) - 2 Dec 2026, read-only check at about 09:30-10:00 IST

Owner's clarification, taken as the rule for this note: "Veridian is with DPDP." The Veridian product = **dpdp.veridian-aios.com**. The older Veridian AI OS / compliance-tracker app is background only (section 9).
Method: ops-register (products, websites, releases, audits, pending, NOW, MASTER-PLAN), memory index, marketing-ledger, repo FChecklist/compliance-tracker (`dpdp-app/`, read from origin/main f06af8911 and local C:\ct\dpdp-canon), gh (runs, PRs), and curl on every live page. Nothing was built, run, deployed or changed. Live-page evidence is saved under the session scratchpad `live/` folder.

## 1. What it is, live addresses, version, ids
| Item | Value | Evidence |
|---|---|---|
| What | Software for DPDP Act 2023 / Rules 2025 compliance. Sold through CA, CS, audit and law Firms (and Accountant Partners) who give it to their clients, weekly routine, dated record. Organisation-direct door is hidden behind `ORG_DIRECT_ENABLED` (off). | live home + /dpdp-firm/ text; CHANGELOG 0.2.0 |
| Main address | https://dpdp.veridian-aios.com (owner order 1 Dec) | 200 |
| Redirects | veridian-aios.com and www.veridian-aios.com -> 301 to dpdp. | curl 2 Dec |
| Old address | app.veridian-aios.com still answers 200 with the same home page (21743 bytes, identical size to dpdp. home). Repo guard says the "legacy app. host is refused everywhere" in links, but the host still serves. | curl 2 Dec |
| Hosting | Cloudflare Pages project `veridian-dpdp-app` (Server: cloudflare, CF-RAY ...SIN) | headers |
| **Live version** | **0.2.1**, released 2026-12-01 (live /version.json: "Canonical tags, sitemap, structured data, llms files ... name dpdp.veridian-aios.com") | curl 2 Dec |
| Deploy id / rollback id | 0.2.1: deploy 84a4c821-9510-48f7-a0ea-917f92bf8435, rollback 765b85ee-b15e-4995-9828-32782999d033 (releases.csv). Deploy workflow "dpdp-app deploy (Cloudflare Pages only)" success 2026-12-01 18:10Z on f06af8911 (gh run list). Earlier: 0.2.0 deploy 6c1dcee7, rollback 66d6ca7c | releases.csv, gh |
| Repo | FChecklist/compliance-tracker folder `dpdp-app/` (PUBLIC). FChecklist/veridian-dpdp is a 3 Nov copy, last push 25 Nov (not the live source). | gh repo list, memory dpdp-firm-first note |
| Backend | The signed-in app (/app/) talks straight to Supabase project pcrjmlpuqsbocqfwoxod (URL appears in the live JS bundle) and Edge Functions (`dpdp-pay`, `dpdp-ai-link`, `dpdp-monday-email`, `dpdp-auth-send-email`, `dpdp-inbound-mail`, `dpdp-invoice-email`, `dpdp-partner-email`, `dpdp-lifecycle-email`, `dpdp-audit*`, `dpdp-track`) | live JS; `git ls-tree` |
| Seller / payee | IT Services by Rajat Agarwal (sole proprietorship, not GST registered), online payment via Razorpay account of IT Services | live /pricing/ and /contact/ |

Register rows that are STALE (they disagree with live): products.csv says 0.1.0; websites.csv says 0.2.0 / rollback 66d6ca7c / deploy 6c1dcee7; FINAL-2dec.md says "0.2.0 live". Live is 0.2.1.

## 2. COMPLETED (Built / Audited / Live)
| Item | Status | Evidence |
|---|---|---|
| Home v0.1.0 for firms (hero, sections) | Built, Audited (FAIL then PASS at 1c52bdd), Live 28 Nov | PR2221; audits.csv; AUDIT-dpdp-hero-pr2221-2026-11-28.md; deploy 6c1dcee7 |
| 0.2.0 firm message + new shield logo + weekly Identify/Classify/Prove screens, org door closed | Built, Audited (2 PASS: comments 7268212291, 7268302243), Live 30 Nov | PR2222 merge adf1e7b5a, deploy run 46350130022 |
| 0.2.1 address change (canonical, sitemap, JSON-LD, llms, facts file name dpdp.) | Built, Audited (2 PASS), Live 1 Dec; live GET checks only | PR2223 merge f06af8911; audits.csv; live sitemap has 14 dpdp. links |
| Pricing: trial pack Rs 99 / 3 months, Rs 999 a month incl. 10 clients, Rs 50 per extra client, yearly = half | Live (DB functions + public page) | memory dpdp-pricing-0755; live /pricing/ text matches (999 / 5,994 / 2,999 / 17,994 ladder) |
| Payment through central pay service (site code DPD) -> IT Services -> Razorpay | Built, Live (edge function dpdp-pay v25), NOT Proven | memory dpdp-payment-live-v25: smoke 401/400 cases passed, `dpdp.account` and `dpdp.payment_attempt` empty on 17 Nov |
| Legal pages set (terms, privacy, disclaimer, refund, shipping, contact, subprocessors, partner terms) | Live | all 200 (section 3) |
| Search files: robots, sitemap, llms.txt, manifest, sw.js, JSON-LD | Live | all 200 |
| Free AI assistant link (AI work link, 1/7/30 days) | Built, Live (page); registered in API Hub as "Veridian DPDP AI link" [Testing], 12 functions | live /ai-assistant/; hub llms.txt |
| Cloudflare move off Vercel | Live | memory dpdp-off-vercel-cloudflare-pages-state; Server: cloudflare |

## 3. WORKING (checked live now with curl, no login)
| URL (dpdp.veridian-aios.com) | Code | What it shows |
|---|---|---|
| / | 200 | Home for firms: "Clients' DPDP data hygiene, confirmed every week"; Discover / Decide / Do; Become a partner firm; Sign in |
| /dpdp-firm/ | 200 | CA/CS firm page: "DPDP compliance for all your clients, in one place"; Start free; prices Rs 99 first 3 months, Rs 999/month, Rs 50 per further client |
| /about/ /ai-assistant/ /partner/ /partner/terms/ | 200 | About; free AI assistant explainer; Become a Sales Partner (commission when a referred organisation pays); partner terms |
| /pricing/ | 200 | Pricing v1.0 effective 1 Oct 2026, INR, no GST; Professional plan; pay by UPI/card/net banking/wallet via Razorpay or bank transfer |
| /terms/ /privacy/ /disclaimer/ /refund/ /shipping/ /contact/ /subprocessors/ | 200 | Legal set; contact dpdp@veridian-aios.com, [redacted phone]; grievance officer Rajat Agarwal |
| /app/ | 200 | Single-page app shell only (1678 bytes); sign-in screen is rendered by JS - **not walked** (no login allowed) |
| /dpdp-institution/ | 302 -> /partner/ | By design (organisation door off) |
| /version.json /robots.txt /sitemap.xml /llms.txt /manifest.webmanifest /sw.js | 200 | 0.2.1; named bots allowed, private prefixes disallowed; 14 urls; AI summary; PWA files |
| /api/mode | 200 | answers (not read further) |
| /api/telemetry (GET) | 404 | likely POST-only; unchecked |
| /api/health, /api/status/health, /login/, /app/login | 404 | These routes do not exist on this product; no health endpoint is published |
| https://veridian-aios.com , www | 301 -> dpdp. | redirect works |
| https://app.veridian-aios.com | 200 | still serves the home page (old host) |
| /ai/test (dummy token) | 404 | AI link refuses unknown token |
Every internal link found on home, /dpdp-firm/, /pricing/, /about/, /partner/ and the legal pages was fetched and answered 200 (or the 302 above). Every public page carries the same footer, which has the two faults below.

## 4. PENDING / BROKEN (faults first)
| # | Sev | Fault | Evidence | Recorded? |
|---|---|---|---|---|
| F1 | High | **Monitors are red.** "DPDP live smoke": last 6 runs all failed (28 Nov to 1 Dec 23:53Z). "DPDP site health": last 4 all failed, including on f06af8911. "Domain Ownership Drift Check": last 4 failed (30 Nov-1 Dec). Register says smoke fails 14 of 127 checks because it still expects the apex host. Nobody can see real breakage while these stay red. | gh run list | pending.csv "dpdp live monitors"; MASTER-PLAN C1 |
| F2 | High | **Public Rs 1 payment-test link in the footer of every page** ("Test a payment (Rs 1)" -> itservices-rajat-agarwal.pages.dev/paytest/?from=DPD, answers 200). A visitor can reach a payment test from a public page. | live /pricing/ links | PLAN-end-to-end 1 Dec #5 "remove the public payment-test link" (owner decision pending) |
| F3 | High | **Footer "More from us / All games" sends visitors to the old game sites** (corporate-tambola.pages.dev, corporate-bingo.pages.dev, ...-tic-tac-toe, snakes, luck-by-chance, corporate-games.pages.dev), not to console.corporatetambola.com. Owner rule: all games only through the console. | live footer links | not recorded |
| F4 | Med | Home says Discover / Decide / Do; the app uses Identify / Classify / Prove. | CHANGELOG 0.2.0; KNOWLEDGE file last line | PR2222 close-out open items |
| F5 | Med | "I agree" tick boxes at sign-up/payment/partner said to conflict with owner rule of 23 Nov (no agree boxes). Not visible in the public shell (0 hits in the live app entry bundle), could be in a lazy screen: **unchecked**. Public text only says "By continuing you accept the Terms". | pending.csv 30 Nov row; JS grep | open owner item G8 |
| F6 | Med | Partner button opens the sales-commission page; dashboard label issues; mail pass-through risks before `MARKETING_FORWARD_TO` is set (loop and silent-failure risk). | PR2222 audit rows | pending.csv |
| F7 | Med | **No real payment has ever been recorded** (as of 17 Nov: account and payment_attempt tables empty). I did not re-read the database this pass: **unchecked**. | memory dpdp-payment-live-v25 | MASTER-PLAN C2 |
| F8 | Low | Stale apex wording in comments, OPERATIONS.md telemetry curl, drafts; `/api/` missing from guard notes. | pending.csv | open |
| F9 | Low | 8 old DPDP PRs still open: 2198, 2206, 2205, 2202, 2187, 2214, 2204, and 2219 (superseded by 2222, to close). | gh pr list | pending.csv |
| F10 | Low | Schema drift: `schema.ts` missing 9 columns on `memory_records` etc (table has 0 rows today; fix before real writes). Applies to the shared compliance-tracker repo, not to DPDP pages. | CLAUDE.md R75 | MASTER-PLAN C4 |

## 5. RELEASE to-do (to reach 100% release)
| Step | Who |
|---|---|
| 1. Fix the two monitors to probe dpdp. (not the apex) and make "site health" use a route that exists (there is no /api/health); re-run until green; then also ask why Domain Ownership Drift Check is red | Builder, then Auditor (2 independent) |
| 2. Remove the public Rs 1 test link from the footer or hide it behind a flag (owner decides where test payments live) | Owner decision, then Builder + 2 audits |
| 3. Replace the footer game links with console.corporatetambola.com (or remove the "More from us" block from a compliance product) | Owner decision, Builder + 2 audits |
| 4. Decide wording: Discover/Decide/Do vs Identify/Classify/Prove; make home and app say the same | Owner decides, Builder |
| 5. Decide fate of app.veridian-aios.com (redirect to dpdp. like the apex, or leave) - a Cloudflare setting, owner act | Owner |
| 6. Close PR2219 and the other stale PRs; update stale register rows (section 8) | BOSS |
| 7. Real journey walk on live: sign in with e-mail link, add a client, weekly routine, partner sign-up (needs the owner to open the mailbox/type code) | Owner (G1) + Builder with Chrome |
| 8. Release audit: live site vs checklist, versions, rollback id, knowledge file | Independent Auditor |

## 6. COMMERCIAL to-do
| Topic | State | Owner / action |
|---|---|---|
| Sign-in | E-mail link, no password. Built, Live; not walked by me | Owner types/opens the mail for the walk (G1) |
| Pricing | Rs 99 trial / Rs 999 month / Rs 50 per extra client / yearly half. Live on /pricing/ and /dpdp-firm/. Owner approved 2 Nov | Owner confirms still current (G3); US$ not needed (India) |
| Payment path | Built: dpdp-pay -> central pay service (site code DPD, header x-site-key, secrets PAY_SERVICE_URL/KEY) -> IT Services -> Razorpay. Public text names IT Services by Rajat Agarwal | Needs first small real payment + refund (owner), Razorpay webhook entry for dpdp-pay/webhook (owner, 17 Nov wait), delete unused RAZORPAY_KEY_ID/SECRET after |
| Moneypenny credits | **NOT integrated for the DPDP customer payment** (it pays via the central pay service directly, not by Moneypenny credits). Design: partner commission to be paid in Moneypenny credits (memory 24 Nov). Memory says DPDP "later moves to the Moneypenny gate; do not change the path before it is live" | Owner decision G4 (who invoices); then Builder |
| Invoice | `dpdp-invoice-email` edge function exists; invoice by bank transfer line on pricing page is "lawyer-gated". Receipt promised for every payment. **Unproven** | Walk a paid test |
| Support / legal | Contact page, grievance officer named, refund policy, 7 legal pages live. Lawyer declined 16 Nov; owner signs the text (G8) | Owner |
| Switches that are OFF | `ORG_DIRECT_ENABLED` (organisation door), `MARKETING_FORWARD_TO` (mail forward), internal AI (memory dpdp-internal-ai-switched-off), Moneypenny Chat mount (renders nothing) | Owner decides each |
| Market | India, CA/CS firms (owner 1 Dec). Home speaks to firms; no US$ | - |
| Search accounts | Search Console / Bing set-up (owner act, pending.csv) | Owner |
| Money switch-on | Gate G2: explicit yes after Rs 1 test | Owner |

## 7. Integration status
| Integration | Built? | Wired into DPDP? | Live? | Proven? |
|---|---|---|---|---|
| Moneypenny Chat | Built 19 Nov in FChecklist/moneypenny-chat (README: "built, NOT deployed, NOT public", 9 audit rounds, many FAIL then fixes; last push 25 Nov) | Only an empty mount point `MoneypennyChatMount` (productId `veridian-aios-dpdp`) on every Partner/client screen; renders nothing (CHANGELOG 0.2.0, source MoneypennyChatMount.tsx). I did not find DPDP in the embed site-id list I read (9 names, list truncated in my read) | No | No |
| Moneypenny Credits | Built (FChecklist/moneypenny, PR7 audited PASS x2; live API at moneypenny.corporatetambola.com answers 401 "Signed headers are missing", so it is up) | No for customers; planned for partner commission | Service up | No |
| API Hub | Built, live at https://veridian-api-hub.pages.dev (200), status "Testing" | Yes: "Veridian DPDP AI link" registered, 12 functions, API `https://dpdp.veridian-aios.com/ai/{token}`; also "Veridian AI OS" API registered | Yes (Testing) | No |
| Central pay service / IT Services | Built, Live | Yes (site code DPD) | Yes | No real payment |
| Razorpay | external | via IT Services account | webhook entry pending (owner) | No |

## 8. Knowledge / versioning gaps
- dpdp-app/CHANGELOG.md has the 0.2.1 entry. version.json 0.2.1 = package.json (per release rule). Good.
- `dpdp-app/docs/knowledge/KNOWLEDGE-home-firms-hero.md` is dated 0.2.0 and still says "canonical tags still name the apex (open owner decision)": **stale after 0.2.1**; no knowledge note for the address change. No single KNOWLEDGE.md at the product root.
- ops-register: products.csv (0.1.0), websites.csv (0.2.0, rollback 66d6ca7c), FINAL-2dec.md (0.2.0) need 0.2.1 / rollback 765b85ee. releases.csv fine. audits.csv fine. tests.csv has no DPDP rows (no real-test evidence on file). pages.csv has no DPDP rows.
- Open owner item in pending.csv: "DPDP canonical and public Rs 1 test link, waiting on owner" (1 Dec). Canonical is now fixed by 0.2.1; the Rs 1 link is not.

## 9. Background only: Veridian AI OS / compliance-tracker main app and the retired repos
- Repo FChecklist/compliance-tracker (PUBLIC, active, last push 1 Dec). Its notes say Vercel production is "paused and locked" (R76; MASTER-PLAN G7).
- **Live fact that contradicts the notes:** https://veridian-compliance-ai.vercel.app answers **200** (title "VERIDIAN COGNITIVE AI OS - AI Cognitive Research", Server: Vercel, region bom1) and /api/health returns `{"ok":true,"db":"up","latencyMs":582}`. So the project is not paused right now (or serves a cached/older deployment). I did not touch Vercel; only read public URLs. Owner/BOSS should reconcile G7 against the Vercel dashboard (owner act). https://compliance-tracker.vercel.app also answers 200 with a 648 KB JavaScript file (odd, unexplained).
- Status words: Built, Audited, not Proven. No gate-free release path is planned for it until G7 is decided.
- Retired repos: veridian-ai-os, -scripts, -brain, -bridge (last push Aug-Sep 2026) and -ui-kit (28 Aug) all show as active, **not archived**, PUBLIC. Archiving is an owner decision; nothing done.
- Domain ownership: veridian-aios.com is on Cloudflare (zone since 28 Sep); the Drift Check workflow is red (see F1).

## 10. Scores and next actions
| Measure | Value | Reason |
|---|---|---|
| Release % | **about 80%** | Live, versioned, audited twice, rollback id exists; monitors red, footer faults, stale register, knowledge stale |
| Commercial % | **about 40%** | Prices, legal pages, payment path built; no real payment, no invoice walk, no Moneypenny credits or chat wired, owner gates G1/G2/G3/G8 open |

Top 5 next actions:
1. Builder: fix the two red monitors (probe dpdp., no /api/health) and find why the Domain Drift check is red.
2. Owner: decide on the public Rs 1 test link and the footer game links (F2, F3); Builder + 2 audits then ship 0.2.2.
3. Owner + Builder: one live journey walk (sign in by e-mail link, add client, weekly routine, partner sign-up); then Rs 1 real payment test and refund (G1, G2).
4. BOSS: fix stale register rows (0.2.1 / rollback 765b85ee), update the knowledge file for 0.2.1, close PR2219 and the 7 old PRs.
5. Owner: decide Moneypenny route (G4): DPDP stays on central pay service or moves to Moneypenny credits; then mount Moneypenny Chat for DPDP.
