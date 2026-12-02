# STATE: Rajat Sir = startup.rajatsir.com (read-only check, 2 Dec 2026)

Owner clarification (2 Dec): "rajat sir is with startup". So the RajatSir product is ONE site: https://startup.rajatsir.com. Other Rajat Sir addresses are listed only in a short section 1b.
Status words: Built / Audited / Live / Proven (Proven = real user journey walked live). Everything below was read on 2 Dec 2026 from the live site, the repo, the ops-register, the marketing-ledger and memory. Nothing was changed, bought, booked or paid.

## 1 What it is and where it is
One page for startup founders and college students of West Bengal, Odisha, Assam and Bangladesh. The visitor books a "1st discussion" (30-minute call, Rs 1972, 11:00 to 11:30 IST). Fees after that "as per project". No payment is taken on the page.
| Item | Value | Evidence |
|---|---|---|
| Live address | https://startup.rajatsir.com | page 200 |
| Live version | **1.3.1**, released 1 Dec 2026, status released | /version.json (200) = repo public/version.json = master a5c2ca7 (GitHub master a5c2ca7eb51e, no open PRs) |
| Deploy / rollback | deploy c2464dde, rollback 199eed0b-fd67-43e8-ac6d-4e3b07c75f84 (1.3.0) | ops-register releases.csv row 1.3.1; live deploy id not re-read from Cloudflare (unchecked) |
| Hosting | Cloudflare Pages project `rajat-agarwal-startup-coach` + Functions + D1 `rajat-startup-coach-ledger` | docs/KNOWLEDGE.md |
| Repo | FChecklist/rajatsir-site (React 19, pre-rendered); local `%TEMP%\rs-full` is at master a5c2ca7 | git log |
| Older repos | FChecklist/startup-coach-site (Oct coach site, superseded), proof-forge (levels tool, own project) | KNOWLEDGE.md, memory rajatsir-one-page-merge-2026-10-24 |

### 1b Other Rajat Sir addresses (brief)
| Address | Result 2 Dec |
|---|---|
| rajatsir.com, www.rajatsir.com | 301 to startup.rajatsir.com (good) |
| rajat-agarwal-startup-coach.pages.dev | 200 (same Pages project, old address still answers) |
| proof-forge.pages.dev | 200 (Proof Forge, separate project) |
| app.rajatsir.com | does not resolve (planned address for Proof Forge, never set up; owner DNS/choice) |

## 2 COMPLETED
| What | Status | Evidence |
|---|---|---|
| One-page rebuild 1.1.0 with 30-min booking | Audited, Live | audit PASS PR1 head 1af017ec (AUDIT-rajatsir-pr1-2026-11-29.md); deploy c5f57a30 |
| 1.1.1 /llms.txt; 1.1.2 version file made true; 1.1.3 one canonical origin | Audited, Live | audits PASS PR2, PR3, PR4 (marketing-ledger boss/AUDIT-rajatsir-site-pr2/pr3/pr4) |
| Test setup fixed (PR5, PR6 test-only) | Audited, merged | audits PASS PR5, PR6 |
| 1.2.0 redesign for founders and students, Rs 1972 first discussion, "Fees: as per project", photo unchanged, "For Existing Clients" slot label | Audited, Live | audit PASS PR7 (head 16d4ff3); deploy 4c2d03b4, rollback 92863d81 |
| 1.3.0 eastern markets text (Bengal, Odisha, Assam, Bangladesh), IST/Bangladesh time, build stops without the bot-check key | Audited (FAIL then PASS), Live | PR8 comments; deploy 199eed0b |
| 1.3.1 booking form takes Bangladesh numbers (+880, 01 forms) | Audited by two agents, Live | PR9 comments (2 x PASS); 215 pass 4 skip 0 fail; deploy c2464dde |
| Git version.json/CHANGELOG now say "released" (earlier fault "not deployed" is fixed) | Live | repo public/version.json |

## 3 WORKING (checked live 2 Dec 2026)
| Check | Result |
|---|---|
| / (home) | 200, 30.6 KB: heading, 1st discussion Rs 1972, "Fees: as per project", east-market section, booking section, quick answers, contact, footer with Razorpay line and IT Services address |
| /pricing, /terms, /privacy, /legal-position, /thank-you | 200 each (see faults: pricing/terms/legal still say Rs 19,999) |
| /version.json, /llms.txt, /robots.txt, /sitemap.xml, /manifest.webmanifest | 200. Sitemap lists 5 URLs (home, pricing, terms, legal-position, privacy) all on startup.rajatsir.com. robots: Allow /, Disallow /api/ |
| GET /api/booking | 200 JSON: 31 days, 2027-01-02 to 2027-02-01. Only the 11:00 slot is "available" on every day (31 of 31 free); 11:30, 14:00, 14:30 always "booked" (shown as "For Existing Clients"). **No real booking exists in the calendar** |
| GET /api/auth/me | 200 `{"ok":true,"email":null}` |
| POST /api/auth/start with empty body | 422 bad_email (validation works, no mail sent) |
| POST /api/checkout empty body | 400 "too-fast" (bot guard works; no order made). GET /api/checkout, /api/verify, /api/webhook, /api/owner/ledger: 404 (owner ledger hidden by design) |
| GET /api/enquiry | 405 method_not_allowed (POST only) |
| Old PHP URLs | /contact 301 to /#contact; other old URLs 301-mapped by public/_redirects (unchecked each) |
| Headers | CSP, X-Frame-Options DENY, nosniff, strict referrer policy present |
| Footer link "Test a payment (Rs 1)" | goes to itservices-rajat-agarwal.pages.dev/paytest/?from=COA : 200 |
| Footer links to IT Services about, contact, shipping, refund, privacy, terms | 200 each (the old /policies/startup-coach/ 301s to /refund/) |
| Not run | real booking, real e-mail sign-in code, real Rs 1 / Rs 1972 payment, phone view, Playwright e2e (needs owner/typed codes; brief forbids) |

## 4 PENDING / BROKEN (faults first)
| # | Severity | Fault | Evidence | Recorded |
|---|---|---|---|---|
| F1 | **High** (legal/commercial) | **Two prices on one site.** Home says first 30-min call Rs 1972, fees per project, no payment on page. /pricing, /terms (clause 4/9) and /legal-position (statement 6) still say "Rs 19,999 per startup, 1 to 5 startups, only 10 seats a month" and /pricing says the visitor pays "on the booking form", which takes no payment. /llms.txt carries both prices | live page text 2 Dec | pending.csv ("/pricing still shows Rs 19,999, owner to decide"); gate G3 |
| F2 | **High** | **Nothing can be paid or invoiced.** Home has no payment; the only live payment code (`/api/checkout`, `/api/verify`, e-mail sign-in gate) is hidden behind `LEGACY_HOME`; Rs 1972 is not collected by any route | KNOWLEDGE.md, home text | memory rajatsir-redesign-order-2026-12-01 ("no payment collection was asked for") |
| F3 | High | **No confirmation and no owner view.** A booking sends no e-mail/SMS/WhatsApp to the person or the owner; the owner must read D1 in the Cloudflare console (`SELECT ... FROM call_bookings`). A booker has no proof the slot is theirs | KNOWLEDGE.md "Nothing is e-mailed" | MASTER-PLAN E1 |
| F4 | Medium | **Pay-frame allow-list on IT Services does not name https://startup.rajatsir.com** (it lists rajatsir.com, www.rajatsir.com, the old pages.dev address). Any pay window opened from the new origin would be refused. Also ledger site code COA is keyed to the old pages.dev host | live itservices .../payframe/pay.js ALLOWED list; functions/_lib.js SITE_CODES | not recorded (new finding) |
| F5 | Medium | Bangladesh: form takes numbers but no payment route, no BDT/US$, no Bengali/Odia/Assamese text, WhatsApp line still says "startup fund raising" (wa.me link text) | live home links | pending.csv "rajatsir bangladesh" |
| F6 | Medium | Booking abuse limits: limits count per IP per day only (not per phone); no CAPTCHA on the booking form itself (bot check is on "E-mail me the code") | CHANGELOG 1.3.1 "Not changed" | MASTER-PLAN E1 |
| F7 | Medium | First live e-mail-code sign-in and any real payment never run (owner-only, G1/G2) | docs/CHECKLIST.md unticked boxes | MASTER-PLAN E3 |
| F8 | Low | llms.txt gives no contact; FAQ schema not rechecked; sitemap omits /thank-you | llms.txt text | MASTER-PLAN E4 |
| F9 | Low | 4 tests skip/err on a clean checkout without sibling proof-forge; Playwright e2e not run by bun and no GitHub CI evidence for this repo (unchecked: no .github folder in local clone) | KNOWLEDGE.md | pending.csv (closed as test-setup) |
| F10 | Low | Payment code falls back to direct Razorpay if the central IT Services call fails (`checkout.js` line 20-72). Owner rule 26 Nov: no product may call Razorpay itself, report it | functions/api/checkout.js | not recorded (new finding) |

## 5 RELEASE to-do (to 100% release)
| Step | Who |
|---|---|
| R1 Make pricing, terms, legal-position and llms.txt match the owner's chosen price model (after G3 answer); patch release 1.3.2 (build with real bot-check key, fresh worktree, `wrangler pages deploy`), audit by a different session, record rollback | builder, auditor, BOSS |
| R2 Add contact line to llms.txt, `/thank-you` to sitemap, change WhatsApp prefilled text | builder |
| R3 Run Playwright e2e and one live phone-width check, save evidence | builder on M2 |
| R4 Write ops-register rows for 1.3.0 and 1.3.1 deploy ids (releases.csv has them; websites.csv still says 1.1.3 and pages.csv unchecked) | BOSS |
| R5 Decide the old pages.dev address and app.rajatsir.com (redirect or keep) | owner |
Release now about 85 percent (site live, audited, versioned; missing the price-consistency fix and e2e proof).

## 6 COMMERCIAL to-do
| Need | State | Owner/build action |
|---|---|---|
| Sign-in | e-mail code or link built (hidden from home; booking needs none) | owner decide if booking needs it; G1 live code test |
| Price | Rs 1972 first call vs Rs 19,999 programme: contradictory | **owner answer G3** (one price for each, in Rs and for Bangladesh in US$/BDT) |
| Payment | Built but hidden: central order via IT Services, Razorpay window in IT Services frame; Rs 1 test button live in footer. Not through Moneypenny credits | owner decision G4: collect Rs 1972 on the page (via Moneypenny credits then IT Services then Razorpay) or by invoice after the call; then builder adds it, auditor checks, owner does Rs 1 test, owner says yes (G2) |
| Allow-list | startup.rajatsir.com missing in IT Services pay-frame (F4) | builder edit `payframe/pay.js` + `_headers` in itservices-site, audit, deploy (needs owner yes: touches live money site) |
| Invoice | none; IT Services is sole proprietorship, GST not charged | owner/CA decision G4 |
| Refund and support | refund page on IT Services (200); support = e-mail rajatsiroffice@gmail.com and +91 96503 97480 | wording must match the final price (F1) |
| Legal pages | terms, privacy, legal-position, refund exist and answer 200; they must be rewritten for Rs 1972 | builder, owner approves |
| Switched off | hidden payment flow `LEGACY_HOME=false` (src/content/site.ts); central key `PAY_SERVICE_KEY` env on Pages; no flag for credits | owner yes needed to switch on |
Commercial now about 35 percent (a visitor can book a free-slot call, but cannot pay, get a confirmation or an invoice).

## 7 Integration status
| Platform piece | RajatSir state |
|---|---|
| Moneypenny Chat | **Not embedded** (no /mpc script on the live page; CSP connect-src allows only self and Cloudflare Turnstile, so adding chat also needs a CSP change). Built elsewhere, see STATE-PLATFORM |
| Moneypenny Credits | **Not wired.** Payment code goes to IT Services directly (ledger site code COA), not through the wallet |
| API Hub | **Not registered** (live hub has no RajatSir entry; its 9 products are games, compliance, dpdp, projexa, partner) |
| IT Services ledger | Registered as COA on the old host; allow-list gap F4 |

## 8 Knowledge and versioning gaps
- Repo: docs/KNOWLEDGE.md is current (1.3.1, deploy rules, booking rules). CHANGELOG.md and public/version.json current and match the live file. Title line of KNOWLEDGE.md still says "(v1.1.0)".
- ops-register: releases.csv has 1.1.0 to 1.3.1; websites.csv row still shows 1.1.3 and rollback 92863d81; products.csv row for startup.rajatsir.com still says "no /version.json (404)", "repo unverified", live version unverified: out of date (version.json is 200 and repo is FChecklist/rajatsir-site). tests.csv has no startup row.
- Audits for PR7, PR8, PR9 live only in GitHub PR comments, not in marketing-ledger boss/ files (PR1 to PR6 have files).
- Sources read: memory (rajatsir-redesign-order, rajatsir-one-page-merge, rajat-startup-coach-site, startup-coach-approved-lines), ops-register (products, releases, pending, audits, websites, MASTER-PLAN E1-E4), marketing-ledger boss/AUDIT-rajatsir-pr1, repo docs, live curl.

## Summary table
| Release % | Commercial % |
|---|---|
| about 85 | about 35 |

Top 5 next actions
1. Owner answers G3: one clear price (Rs 1972 first call; what is the programme price, in Rs and for Bangladesh).
2. Builder: make /pricing, /terms, /legal-position, /llms.txt match that answer (1.3.2) and audit it.
3. Owner decides how the Rs 1972 is collected (page via Moneypenny credits + IT Services, or invoice after the call).
4. Builder: add startup.rajatsir.com to the IT Services pay-frame allow-list and send a confirmation e-mail plus an owner booking list.
5. Owner does the first live sign-in code and the Rs 1 test payment (G1/G2); BOSS then records "Proven".
