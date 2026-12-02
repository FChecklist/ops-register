# STATE NOTE: PROJEXA - 2 Dec 2026, read-only check at about 09:30-10:00 IST

Owner's clarification, taken as the rule for this note: "PROJEXA is with projects." The product = **projects.projexa-ai.com** (UAE construction / interior fit-out project software).
Method: ops-register, memory index, marketing-ledger, repo FChecklist/projexa (origin/main 1b222982 read locally in C:\ct\px-uae, plus gh), compliance-tracker proxy files, and curl on every public page and route I could find. No login, no form submitted, nothing built, run, deployed or changed. Live evidence saved in the session scratchpad `live/` folder.

## 1. What it is, live addresses, version, ids
| Item | Value | Evidence |
|---|---|---|
| What | Construction and interior fit-out project management ("Construction Intelligence AI OS"): BOQ, progress, RFIs, change orders, procurement, labour, finance, CRM, HR, GRC, meetings, VERI assistant; 38 modules. Founder and face: Sumeet S Aggarwal, PMP and interior designer, Dubai. Target market UAE (owner order 1 Dec). | live home + /how-it-works |
| Live address (centre) | https://projects.projexa-ai.com | 200 |
| Other addresses | projexa-ai.com and www.projexa-ai.com -> **308** to projects.; projexa.vercel.app -> 200 with a nearly empty page (title "Projexa", 550 bytes) | curl 2 Dec |
| Hosting | **Vercel** (Server: Vercel, region bom1), project `projexa`. Builds on merge to main. (Not Cloudflare.) | headers; releases.csv "Vercel, builds on merge" |
| **Live version** | **0.2.2**, releasedAtIST 2026-12-01T23:06+05:30; "commit: see git history" (no commit sha in the file) | live /version.json |
| Deploy id / rollback id | 0.2.2 deploy dpl_5ANg9fCu797j1HhzyehSakjXpmLt, rollback dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG (0.2.1). 0.2.1 deploy dpl_HyMGZ5JnjpQBGATGmTWqewm1EkNG, rollback dpl_HYrMRqQtVuTfQA2U6h9XipEEQmVy (0.2.0). 0.2.0 deploy dpl_HYrMRqQtVuTfQA2U6h9XipEEQmVy, rollback dpl_GYXZ1GZTWgJKzp7yMVjZhNJw3JiA | releases.csv |
| Repo | FChecklist/projexa (PUBLIC, last push 1 Dec). Local: C:\ct\px-uae (branch noindex-token-pages-2026-12-01, behind main by the merge commit only), older clone C:\ct\projexa | gh, git |
| Data backend | Construction data comes through compliance-tracker's `/api/v1/projexa/*` on Vercel project `veridian-compliance-ai` (default base `https://veridian-compliance-ai.vercel.app/api/v1/projexa` in `src/lib/veridian-client.ts`, override env `VERIDIAN_API_BASE_URL`). 302 route files (study of 27 Nov). | repo; marketing-ledger boss/PLAN-projexa-api-split-2026-11-27.md |
| Own login | PROJEXA's own Supabase project evpckeuxgvahguwsaeul (memory: "projexa" project) for sign-in; not read this pass | CLAUDE.md of compliance-tracker |

## 2. COMPLETED (Built / Audited / Live)
| Item | Status | Evidence |
|---|---|---|
| 0.1.0 baseline: version.json + CHANGELOG | Built, Live (21 Nov) | commit 8c598f8c |
| 0.2.0 UAE example on public page (Villa 12, Jumeirah, AED) | Built, Audited (1 PASS), Live 1 Dec; 7942+ tests, one timing test re-run | PR503 merge 0679a42; audits.csv |
| 0.2.1 /robots.txt and /sitemap.xml (were 404) | Built, Audited PASS, Live; both now 200 | PR504 merge 481bd36; curl 2 Dec |
| 0.2.2 noindex, nofollow on /share/, /shared/, /invite/ token pages | Built, Audited 2 PASS, Live; I confirmed the meta tag on /invite/test, /share/report/test, /share/attendance/test, /shared/mom/test (and not on home or how-it-works) | PR505 merge 1b22298; curl 2 Dec |
| Offline / sync train, go-live to Vercel prod | Live since 7 Oct (#417, dpl_H1KYMb...) | memory projexa-go-live-2026-10-07 |
| AI work link (external AI, "window.projexa.ai") | Built, Live: /ai-manual.json 200 (86 KB); registered in API Hub [Testing] | curl; hub llms.txt |
| Sumeet requirement register (R-xx) with closure rule | Partly closed; some rows BLOCKED on live login | compliance-tracker CLAUDE.md R74/R75; platform.sumeet_requirements (not read) |

## 3. WORKING (checked live now with curl, no login)
| URL (projects.projexa-ai.com) | Code | What it shows |
|---|---|---|
| / | 200 | Marketing home (192 KB): "PROJEXA - Construction Intelligence AI OS", VERI assistant, ten problems, 30-Day Proof offer, price box, founder block, "Talk to an Engineer" form, Log in / Sign up. UAE example (Villa 12 Jumeirah, AED). |
| /how-it-works | 200 | "38 modules. One core." change-order example through five modules |
| /login | 200 | "Sign in to PROJEXA": e-mail, "we will send you a 6-digit code" (no password) |
| /signup | 307 -> /login | sign-up is the same e-mail-code form |
| /forgot-password, /reset-password | 307 -> /login | no passwords exist; notice=no-password |
| /pricing /terms /privacy /about /contact /signin /sign-in /dashboard /projects | 307 -> /login?redirectTo=... | **None of these public pages exist**; there is no privacy, terms, pricing, about or contact page (fault F2) |
| /version.json /robots.txt /sitemap.xml /manifest.webmanifest /sw.js | 200 | 0.2.2; robots: allow all + sitemap; sitemap = 2 urls (/, /how-it-works) |
| /llms.txt | 200 (26 KB) | AI usage notes: software cannot be changed by an AI, WebMCP tools, manual |
| /ai-manual.json | 200 | JSON manual for the AI work link |
| /local, /auth/callback | 200 | offline-mode page and sign-in callback shell |
| /invite/test | 200 | "Checking this invitation..." shell, noindex |
| /share/report/test, /share/attendance/test, /shared/mom/test | 200 | token pages shell, noindex |
| /share/test, /shared/test | 404 | no such path |
| /api/shared/mom/test/pdf | 404 JSON | "This link has expired - ask the sender for a new one" (works; **no X-Robots-Tag header**, see F4) |
| /api/email/test (GET, dummy token) | **500, empty body** | Server error on a bad token; **no X-Robots-Tag**. Should answer 404/400 (F3) |
| /api/contact (GET) | 405 | POST-only. The contact form submit itself was **not tested** (it would create a real lead) |
| /api/health, /api/status/health, /api/auth/session, /favicon.ico | 404 | no published health route and no /favicon.ico (browser tabs may show no icon) |
| /api/v1/projexa/* on projects. | 404 | this host does not serve the data routes (by design: they live on veridian-compliance-ai) |
| **Data proxy (test requested):** https://veridian-compliance-ai.vercel.app/api/v1/projexa/dashboard, /projects, /reports/project-status | **401** `{"error":"Unauthorized"}` | The data API **is up and answering** (app running; auth needed). /api/health on that host: 200 `{"ok":true,"db":"up","storageConfigured":true,"region":"bom1","latencyMs":582}` |
So the proxy answers today even though repo notes say Vercel production is "paused and locked" (see F1 and section 9 of the Veridian note). A signed-in data call was **not** made (no login allowed): "proxy returns real project data" stays **unchecked**.

Pages have no `<link rel="canonical">` tag and no JSON-LD (checked on /, /how-it-works, /login).

## 4. PENDING / BROKEN (faults first)
| # | Sev | Fault | Evidence | Recorded? |
|---|---|---|---|---|
| F1 | High | **Status of Vercel contradicts the written rules.** Notes say Veridian/PROJEXA production is paused/locked and "no deploy" (R76, MASTER-PLAN G7), but PROJEXA itself deployed three times on 1-2 Dec (merge builds, dpl ids above), and the data API on veridian-compliance-ai answers with db "up". Either the lock is not in force or credits were restored. Owner must reconcile. | curl; releases.csv | MASTER-PLAN G7 / D3 (D3 "UNVERIFIED": now verified answering with 401) |
| F2 | High | **No privacy, terms, pricing, about or contact page** on the public site, yet the home page states a price (USD 100 per project per month, AED 365 quarterly in advance, excl. 5% VAT) and a "100% money back on day 60" guarantee. No legal text backs a paid offer; no seller/company name shown (footer: "2026 PROJEXA"). | curl all paths; home text | NOW.md P13 "waits on owner: what the site sells" |
| F3 | Med | `/api/email/[token]` returns 500 with an empty body for a bad token (and sends no X-Robots-Tag). | curl 2 Dec | pending.csv "projexa noindex gaps" mentions the header only, not the 500 |
| F4 | Med | `/api/email/[token]` and `/api/shared/mom/[token]/pdf` send no X-Robots-Tag. | curl headers | pending.csv 2 Dec (OPEN) |
| F5 | Med | No payment or billing code exists in the repo (grep for razorpay, moneypenny, itservices, stripe in `src/` found nothing). The "30-day proof / paid from Day 31 / refund Day 60" offer has no way to take or refund money. | git grep | not recorded as such |
| F6 | Med | Public page asks people to "Start the 30-day proof" but sign-up is the same e-mail-code login as existing users; no trial/order step is evidenced. Unchecked beyond the pages. | live /signup, repo | - |
| F7 | Med | The home page never names the seller, company or UAE legal entity (footer only "2026 PROJEXA. Built on PROJEXA AI OS."), and carries strong claims ("pays for itself", "Free AI assistant that does all your work"). Wording review is part of G5/G8. | home text | Owner question G5 |
| F8 | Low | No canonical tag, no JSON-LD, no /favicon.ico; sitemap lists only 2 pages. | curl | search checklist (0 of 98 boxes ticked) |
| F9 | Low | Open PRs: 502 (Mark 139), 500 (DO NOT MERGE), 492, 469, 324, 251, 249 (PR501 now gone from the list). A roster-rate test timed out once at 5 s in CI. | gh pr list; pending.csv | PR501 + timing in pending.csv |
| F10 | Low | version.json says commit "see git history" (no sha); the CHANGELOG and KNOWLEDGE-MAP say current version 0.2.0 while live is 0.2.2. | files | - |
| F11 | Info | Known server-side gaps from R74/R75 audits (nested transaction pattern in some construction report routes, one slow cold path ~21 s in the project-status report, BOQ-save timeout under load R83). These live in compliance-tracker, can hit PROJEXA data screens, and are unchecked live (no login). | compliance-tracker CLAUDE.md | its own notes |

## 5. RELEASE to-do (to reach 100% release)
| Step | Who |
|---|---|
| 1. Reconcile Vercel: confirm in the Vercel dashboard whether `projexa` and `veridian-compliance-ai` are active, what plan, what credits; write the answer in DOMAIN_OWNERSHIP/ops-register. I did not touch Vercel. | Owner (G7) |
| 2. Fix 500 on `/api/email/[token]` (bad token -> 404/400) and add X-Robots-Tag noindex on both token API routes (0.2.3) | Builder, then 2 independent Auditors |
| 3. Add canonical tag, JSON-LD (Organization/SoftwareApplication), favicon, sitemap entries for the new legal pages | Builder + 2 audits |
| 4. Put the real commit sha in version.json; bring KNOWLEDGE-MAP "Current version" to 0.2.2; add a root KNOWLEDGE file for the repo | Builder / BOSS |
| 5. Close PR501 (gone), triage PRs 502, 500, 492, 469, 324, 251, 249; fix the flaky roster-rate test timeout | BOSS / Builder |
| 6. Walk the live journey with a real e-mail code: sign in, open a project, BOQ, daily progress, share link, report; confirm the data proxy returns real data | Owner types code (G1) + Builder with Chrome |
| 7. Release audit: live vs checklist, versions, rollback id | Independent Auditor |
| 8. Before any real customer: decide whether the API split (study 27 Nov) happens; until then PROJEXA depends on the Veridian Vercel app being up | Owner / BOSS |

## 6. COMMERCIAL to-do
| Topic | State | Owner / action |
|---|---|---|
| What the site sells | Home says: USD 100 per project per month (AED 365 quarterly in advance, excl. 5% VAT), unlimited users, 30-day proof, money back on day 60 if not paid for itself ("15 minutes a day per project"). Owner has not said what PROJEXA sells now (construction software vs startup consulting) | Owner G5: one answer |
| Sign-in | E-mail 6-digit code, no password. Built, Live. Not walked by me | Owner types code (G1) |
| Pricing page | None. Prices appear only inside the home page | Owner G3, then Builder |
| Payment | **None built.** No Razorpay, Moneypenny credits or IT Services route in the repo. UAE customers would need AED/US$ and likely a card/PayPal route; IT Services + Razorpay is INR-first. | Owner G4 (who invoices, international route); Builder |
| Invoice | Not built for the subscription (the product has invoice features for customers' own projects only) | - |
| Support / legal | No privacy, terms, refund text; contact only via the "Talk to an Engineer" form (posts to /api/contact -> contact-service). Grievance/DPDP-style contact for UAE not present. | Owner signs text (G8) |
| Moneypenny Chat | Not embedded (no reference in src) | Decide with F2 of the master plan |
| Moneypenny Credits | Not integrated | G4 |
| API Hub | Registered: "PROJEXA AI work link" [Testing]; hub warns that a Level 1 link can change anything with no undo | Review hub warning before wider use |
| Money switch-on | Gate G2: explicit yes after test | Owner |
| Market | UAE (owner 1 Dec). Home is already AED; no Arabic; VAT 5% mentioned | Owner: languages question open |

## 7. Integration status
| Integration | Built? | Wired into PROJEXA? | Live? | Proven? |
|---|---|---|---|---|
| Veridian data API (compliance-tracker `/api/v1/projexa/*`) | Built, 302 route files, authz closed R75 | Yes, `veridian-client.ts` (bearer API key + acting-user headers) | **Answers 401 / health ok (2 Dec)** | Signed-in data **unchecked** |
| Moneypenny Chat (FChecklist/moneypenny-chat; "built, NOT deployed, NOT public" per its README 19 Nov) | Built | No | No | No |
| Moneypenny Credits (FChecklist/moneypenny; live API 401 "signed headers required") | Built | No | Service up | No |
| API Hub (veridian-api-hub.pages.dev, Testing) | Built | Registered (projexa manifest, harness projexa-agent.mjs) | Yes, Testing | No |
| IT Services + Razorpay | Built (other products) | **No** | n/a | No |

## 8. Knowledge / versioning gaps
- Has: CHANGELOG.md (0.2.2 newest), public/version.json, KNOWLEDGE-MAP.md, hand-over docs. **No KNOWLEDGE.md.**
- KNOWLEDGE-MAP.md "Current version: 0.2.0" is stale (live 0.2.2); version.json commit field is "see git history".
- ops-register: products.csv row still says "no /version.json (404)", robots/sitemap 404 and llms.txt baseline (all stale); websites.csv row says "no version.json; site up" and hosting unverified (should be Vercel project projexa, 0.2.2). releases.csv and audits.csv rows for 0.2.0, 0.2.1, 0.2.2 are present and correct. tests.csv and pages.csv have no PROJEXA rows. pending.csv "projexa noindex share pages" row (1 Dec) is stale: done in 0.2.2.
- Marketing-ledger: SEO/AEO/GEO checklist 0 of 98 ticked for this site; its baseline says robots/sitemap 404 (now 200).
- FINAL-2dec.md says "0.2.1 live ... Token pages need noindex" (now 0.2.2 and done, except two API routes).

## 9. Scores and next actions
| Measure | Value | Reason |
|---|---|---|
| Release % | **about 75%** | Live, versioned, three audited releases, rollback ids, noindex done; 500 on a route, no canonical/JSON-LD, stale knowledge, Vercel status unreconciled |
| Commercial % | **about 15%** | Price is printed but no legal pages, no seller name, no payment, no invoice, no Moneypenny; owner gate G5 (what it sells) unanswered |

Top 5 next actions:
1. Owner: answer G5 (what PROJEXA sells) and G3 (price) so legal pages and a pricing page can be written; sign terms/privacy text (G8).
2. Owner: reconcile Vercel status for `projexa` and `veridian-compliance-ai` (G7); both are serving now.
3. Builder + 2 audits: 0.2.3 = fix 500 on /api/email/[token], X-Robots-Tag on the two token API routes, canonical + JSON-LD + favicon, commit sha in version.json.
4. Owner + Builder: live journey walk with a real e-mail code (sign in, project, BOQ, progress, share link), including a signed-in call through the data proxy.
5. Owner (G4) then Builder: choose the payment route for UAE (AED/US$, PayPal or card) and integrate Moneypenny credits/IT Services; until then do not advertise the money-back offer.
