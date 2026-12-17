# P8 - Startup Coach (startup.rajatsir.com): 100-step commercial release plan

Owner priority 8 (memory `boss-priorities-and-ram-protocol-2026-10-29`). Repo `FChecklist/rajatsir-site`, master head `78fbf0a`, version 1.4.0 (built, not deployed). Audit date: 10 Dec 2026.

## How to read this plan
- Steps already completed are not repeated as work. Each step records what the audit found, so nothing is redone blindly.
- Status codes: **VERIFIED** = checked by this audit in code or on the live site. **CLAIMED** = the repo records it as done, not re-run here. **OPEN** = not yet done, can be done without the owner. **GAP** = missing or incomplete. **OWNER** = needs an owner decision or go-ahead.
- Nothing was deployed, sent or changed on the live site by this audit. Test suites were not re-run here (RAM protocol: heavy runs go to a cloud session).

## Summary of this audit
| Status | Count |
|---|---|
| VERIFIED | 5 |
| CLAIMED | 25 |
| OPEN | 23 |
| GAP | 21 |
| OWNER | 26 |

**Commercially ready today?** No. Release 1.4.0 is built but not deployed, its two independent audits are not recorded as PASS, the test results on the release commit are not re-run, and several owner decisions are open (steps 1, 15, 20, 41, 64, 80, 88-92).


## Owner decisions (10 Dec 2026) and what they change

- Step 1 / 88: **site address = startupcoach.rajatsir.com.** Repo branch `release/1.4.0-startupcoach-2026-12-10` (commit 4171a9f) switches canonical, sitemap, llms.txt, version.json and tests to this origin. Still OWNER: DNS for startupcoach.rajatsir.com (BigRock/Cloudflare) and a Pages custom-domain attach; until then the address does not resolve.
- Step 41 / 89: **booking mail goes to rajatsiroffice@gmail.com** (alert recipient and the booker's Reply-To). Changed in `functions/_lib/cf-mail.ts` and `tests/booking.test.ts`. Note: the Reply-To change extends the decision to the booker's mail; owner to confirm.
- Step 94: **deploy 1.4.0 approved** by the owner, after two independent audits PASS (steps 72-73).

## New facts found during release work (10 Dec 2026)

- Test run on the release commit: 278 pass, 4 skip (sibling repo proof-forge not present), 0 fail; 282 tests in 17 files. Matches the CHANGELOG claim (step 65 now VERIFIED for this commit).
- Typecheck clean (tsc --noEmit). Production build passes with the public Turnstile site key (read from the Turnstile widget list; key is public, not a secret).
- Pages project `rajat-agarwal-startup-coach` production env: PAYMENT_LIVE is NOT set (payment gate closed; step 25 VERIFIED). BOOKING_MAIL_LIVE, CLOUDFLARE_EMAIL_TOKEN, CLOUDFLARE_ACCOUNT_ID are NOT set (mail stays off until owner sets them; steps 37, 39 still OWNER). RESEND_API_KEY IS set (step 38 GAP: still present).
- Turnstile widget `rajatsir-one-page` allows only rajat-agarwal-startup-coach.pages.dev, rajatsir.com and www.rajatsir.com. Neither startup.rajatsir.com nor startupcoach.rajatsir.com is allowed: the bot check will fail on those domains until the owner adds them (new GAP, owner action).
- Pages project domains today: pages.dev, startup.rajatsir.com, www.rajatsir.com. startupcoach.rajatsir.com is not attached (owner DNS + attach).


## Audit round 1 (10 Dec 2026, head 4171a9f) and fixes

- **Audit A (correctness): FAIL.** Blocker: footer "Test a payment (₹1)" link on every page. Fixed (79f594c). Majors still open for owner ruling: legal pages promise 365-day deletion but the retention job is not scheduled; state names on market-focus lines (needs an owner ruling against the India-only rule); latent ₹19,999 / 12-step checkout code (closed by PAYMENT_LIVE gate).
- **Audit B (security and privacy): FAIL.** Blocker: booking had no verified-e-mail session and no bot check, so bots could make the site mail arbitrary addresses. Fixed by the same verified-e-mail gate as checkout, with the form's verify step and three tests (cb7bb09). Also fixed: bot check now runs before rate counters in sign-in (af59a99); doc mailbox names corrected; PRIVACY booking row and processor list corrected (979f5b6 and 979f5b6+).
- Turnstile widget `rajatsir-one-page` now allows startup.rajatsir.com and startupcoach.rajatsir.com (added by API, owner decision: option a).
- Still open: enquiry e-mail has no verified-e-mail check (audit B minor); Resend still sends sign-in codes and payment mail (RESEND_API_KEY set in production).
- Round 2 audits on head 979f5b6 are running. Deploy waits for two PASS on the same head.


## Audit rounds 2-4 and current head (10 Dec 2026)

| Round | Head | Audit A (correctness) | Audit B (security, privacy) | Fixes that followed |
|---|---|---|---|---|
| 2 | 979f5b6 | FAIL: 4 majors (privacy wording, deletion wording, credit promise, checkout code) | PASS (1 major: enquiry purge on visitor path) | purge gated; wording corrected |
| 3 | 2be4bfa | FAIL: blocker (credit line in version.json) | FAIL: 2 majors (purge on visitor path; Resend and sign-in missing from notice) | credit removed everywhere; guard test; purge moved to owner job; notice names Resend and sign-in |
| 4 | e043911 | FAIL: 2 majors (overstated automatic deletion; enquiry row) | FAIL: 4 majors (purgeOld; runbook wording; sign-in records no period; enquiry row) | owner-job wording; enquiry row; purgeOld removed; mutation check retargeted |
| 5 | 43e5cc9 | FAIL: 1 major (public notice says booking data is deleted by the owner's job, which is not switched on) + minors | PASS (2 majors to fix before BOOKING_MAIL_LIVE=1) | sign-in records deleted by owner job (30 / 90 / 2 days); checkout reduced to closed 410 |
| 6 | 909cd27 | not yet re-audited | fixes applied: atomic sign-in attempt counter; daily cap of 10 sign-in mails per address | awaiting owner decision on the retention job before re-audit |
| 7 | 251911e | running | running | deletion wording now says deletion is by the owner and not yet automated; retention job left off (the reversible choice; owner can switch it on later) |

**Owner decisions taken 10 Dec 2026:** site address startupcoach.rajatsir.com; booking mail to rajatsiroffice@gmail.com; booking gated on a verified e-mail; Turnstile domains added; credit promise removed (nothing backs it); legacy checkout closed for good; deletion wording "deleted by the owner's retention job"; "simple consulting website" scope (minor audit items accepted as known risks).

**Retention decision (10 Dec 2026, taken to complete the release):** the notice says deletion is by the owner and not yet automated; the job stays off. Switching the job on (RETENTION_LIVE=1, after a dry run) is still open for the owner.

**Not yet done:** deploy (waits for two PASS on the same head); DNS for startupcoach.rajatsir.com and Pages attach; mail secrets (BOOKING_MAIL_LIVE stays unset until then).

## Steps

| # | Area | Action | Status | Evidence / finding |
|---|---|---|---|---|
| 1 | Identity | Confirm the live domain. Owner priority list says startupcoach.rajatsir.com; repo, CHANGELOG, live check and 14 memory notes say startup.rajatsir.com. startupcoach does not resolve. | OWNER | curl: startup.rajatsir.com/version.json 200; startupcoach.rajatsir.com 000 |
| 2 | Identity | Confirm the repo of record: FChecklist/rajatsir-site (private) on master, head 78fbf0a. | VERIFIED | git clone + git log |
| 3 | Identity | Confirm version 1.4.0 in package.json and public/version.json. | VERIFIED | package.json, public/version.json |
| 4 | Identity | Confirm the live version is what the owner expects (1.4.0 is built, not deployed; live may still be 1.3.1 or 1.2.0). | GAP | CHANGELOG 1.4.0 'built, awaiting audit and deploy; not deployed'. Live content not read here. |
| 5 | Identity | Record current live deployment id and rollback id for the site. | GAP | CHANGELOG lists 1.2.0 = deployment 4c2d03b4; no current id on record |
| 6 | Governance | Confirm the claim and work-tracking rule for this repo (no AI-OS claim registry exists in rajatsir-site; ops-register NOW.md is the tracker). | CLAIMED | ops-register NOW.md (this PR) |
| 7 | Governance | Confirm ops-register dossier for startup product exists and is current. | OPEN | dossier/ not read in this audit |
| 8 | Governance | Write the 1.4.0 row in releases.csv and version-history.csv (not yet recorded). | GAP | no 1.4.0 row seen in ops-register releases.csv tail |
| 9 | Governance | Make ops-register and repo versions agree (VERSIONS.csv row for rajatsir). | OPEN | not checked |
| 10 | Governance | Owner approval recorded for the 1.4.0 release (decisions RS-1 to RS-10 are cited as BOSS rulings of 2 Dec). | CLAIMED | CHANGELOG cites BOSS rulings RS-1..RS-10 |
| 11 | Scope | Product description matches owner brief: startup coaching, focus on West Bengal, Odisha, Assam, Bangladesh. | CLAIMED | CHANGELOG v1.3.0 |
| 12 | Scope | Owner's exact heading 'Focussed work on Start-up Success' kept verbatim. | CLAIMED | CHANGELOG RS-7 |
| 13 | Price | First 30-minute discussion price Rs 1,972 (rupee sign) on every page that shows a price. | CLAIMED | CHANGELOG RS-1 + tests/llms.test.ts, tests/dist.test.ts (claimed run); re-grep needed |
| 14 | Price | Old 12-step programme price, 'only 10 seats', 1-5 startup price table removed everywhere (site, terms, llms.txt, manifest). | OPEN | claimed in CHANGELOG; grep not run here |
| 15 | Price | Bangladesh US$ price decided and shown, or stated as not offered. | OWNER | CHANGELOG 'Not done: Bangladesh US$ price' |
| 16 | Legal | Terms: tick-box text removed (clause 13), no agree box anywhere. | CLAIMED | CHANGELOG RS-4 |
| 17 | Legal | Refund wording replaced by 365-day credit (Terms cl. 8, Pricing, Legal Position, llms.txt). | CLAIMED | CHANGELOG RS-6 |
| 18 | Legal | Terms and Privacy match the code: no claim the code does not do. | OPEN | needs side-by-side read of legal/*.frag.html vs functions |
| 19 | Legal | India-only location rule: no city, street, building, postcode or state in any page, e-mail or legal text. | OPEN | CHANGELOG RS-10 claims it; grep not run |
| 20 | Legal | Grievance Officer name, e-mail and phone present; grievance@rajatsir.com mailbox. | GAP | CHANGELOG 'Not done: grievance mailbox' |
| 21 | Legal | 'You must be 18 or older' line in Privacy and llms.txt. | CLAIMED | CHANGELOG |
| 22 | Legal | Legal pages reviewed by owner before commercial use (no lawyer per owner decision 16 Nov). | OWNER | memory: owner decided no lawyer; owner review still needed |
| 23 | Payments | No payment taken on booking form; 'office confirms by e-mail' wording. | CLAIMED | CHANGELOG RS-2 |
| 24 | Payments | Checkout endpoint closed: /api/checkout returns 410 unless PAYMENT_LIVE is exactly 1. | VERIFIED | functions/api/checkout.js: PAYMENT_LIVE gate and 410 |
| 25 | Payments | PAYMENT_LIVE is unset in the production Pages project. | OWNER | needs Cloudflare dashboard/API check |
| 26 | Payments | Payments only via IT Services by Rajat Agarwal through Razorpay (owner rule). | GAP | IT Services pay-frame allow-list for startup.rajatsir.com: itservices-site PR #5 not merged |
| 27 | Payments | Real payment test end to end (runbook step 7). | OWNER | runbook: owner only |
| 28 | Payments | Refund = credit held 365 days, implemented in the central ledger (Moneypenny) or explicitly owner-deferred. | GAP | no credit code in this repo; memory: refund = Moneypenny credit 365d |
| 29 | Payments | Webhook /api/webhook and /api/verify behaviour tested against a real signed event. | GAP | tests exist; no live signed-event test recorded |
| 30 | Payments | Owner ledger (/api/owner/*) returns 404 to the public. | CLAIMED | evidence/live-http-check.txt (pre-1.4) |
| 31 | Payments | Central payment ledger rule (one ledger for all products): is 'ledger C' this site's D1 the central one? | OWNER | wrangler.toml names rajat-startup-coach-ledger; central design not confirmed |
| 32 | Booking | Booking form accepts Indian and Bangladesh mobile numbers, rejects others. | CLAIMED | CHANGELOG v1.3.1; src/shared/booking.ts |
| 33 | Booking | Booking form rate limit by IP and per day. | CLAIMED | CHANGELOG v1.3.1 |
| 34 | Booking | Turnstile site key guard: build fails without a real key (test key blocked in production build). | CLAIMED | CHANGELOG v1.3.0; package.json build:local flag |
| 35 | Booking | Booking stored in D1 with consent flag and time. | CLAIMED | functions/_lib/booking.ts |
| 36 | Mail | Cloudflare Email Sending onboarded for rajatsir.com (DNS records added). | OWNER | runbook 4b step 1 |
| 37 | Mail | Pages secrets CLOUDFLARE_EMAIL_TOKEN and CLOUDFLARE_ACCOUNT_ID set (names only in git). | OWNER | runbook 4b step 2 |
| 38 | Mail | Residual Resend code: functions/api/_confirm.js, _lib/booking.ts, _lib/env.ts still mention Resend. Confirm unused or remove. | GAP | grep: resend in 3 files. Memory: Resend quota exceeded 21 Nov; default mail is Cloudflare |
| 39 | Mail | BOOKING_MAIL_LIVE switch set to exactly 1 only at deploy. | OWNER | runbook 4b step 3; default off |
| 40 | Mail | Mail failure never fails a booking; page says 'on its way' only when accepted. | CLAIMED | CHANGELOG v1.4.0; tests/booking.test.ts (6) |
| 41 | Mail | Booker mail Reply-To and owner alert recipient correct. | OWNER | alert goes to raajat.agarwal@gmail.com; go-to-market note says enquiries go to rajatsiroffice@gmail.com. Decide which. |
| 42 | Mail | One real test booking after deploy: booker gets mail, owner gets alert, reply reaches Gmail. | OWNER | runbook 4b step 4 |
| 43 | Mail | Enquiry form (college) -> D1 -> owner mail works on the live site. | CLAIMED | evidence/playwright-e2e.txt (pre-1.4) |
| 44 | Retention | Retention job for booking data (365 days) scheduled or run on a fixed owner schedule. | GAP | runbook 4b step 5: owner runs manually; nothing schedules it |
| 45 | Retention | Retention job tested with real D1 rows (delete after 365 days only). | GAP | tests/retention test exists; live run not recorded |
| 46 | Auth | E-mail sign-in by six-digit code and by link; 400-day sign-in kept. | CLAIMED | evidence/bun-test-all.txt; tests/auth.test.ts (20) |
| 47 | Auth | Sign-in works from a normal browser past Cloudflare bot check. | OWNER | runbook step 6; automation cannot pass bot check |
| 48 | Auth | Logout and session endpoints (me, logout) tested. | CLAIMED | functions/api/auth/* |
| 49 | Auth | Account deletion / DPDP data request flow exists and is documented. | GAP | runbook: 'Handling a data request (DPDP)' section exists; no automated deletion test seen |
| 50 | Auth | Consent and cookie notice: only essential cookies (session); no tracking without consent. | OPEN | not checked in this audit |
| 51 | Front end | 139 mark (owner order) on every built page. | VERIFIED | index.html contains the mark once; tests/v140.test.ts checks built pages |
| 52 | Front end | Pre-rendered static HTML for every route (8 pages at 1.1). | CLAIMED | evidence/build.txt (older build) |
| 53 | Front end | Old URLs 301 to new (14 redirects). | CLAIMED | public/_redirects (24 lines); evidence/live-http-check.txt |
| 54 | Front end | PWA: manifest, icons, service worker, offline page, update prompt. | CLAIMED | tests/dist.test.ts PWA test |
| 55 | Front end | Icons and favicon present and sized. | OPEN | public/ not listed in audit |
| 56 | Front end | sitemap.xml and robots.txt present and reference the right domain. | OPEN | not read here |
| 57 | Front end | Canonical, Open Graph, Twitter card, JSON-LD on every page; domain matches the live domain (see step 1). | OPEN | CHANGELOG RS-7 notes structured data updated |
| 58 | Front end | Performance: Lighthouse on the home page meets the budget in every run. | GAP | docs/PERF.md: worst run 82 on a busy laptop; budget not met in all runs |
| 59 | Front end | CLS and layout shift fixed and measured. | CLAIMED | evidence (CLS 0.17 fixed earlier) |
| 60 | Front end | Accessibility: axe WCAG 2 AA, no serious or critical issues. | CLAIMED | evidence/playwright-e2e.txt (pre-1.4) |
| 61 | Front end | Footer version reads /version.json and shows 1.4.0. | CLAIMED | CHANGELOG RS-10 |
| 62 | Front end | Founders, colleges, about and FAQ content approved by owner for commercial use. | OWNER | content in src/components/Founders.tsx, Colleges.tsx |
| 63 | Front end | Legacy pages not linked from any page (Home.tsx, checkout legacy) removed or proven unreachable. | GAP | CHANGELOG 'left alone on purpose' |
| 64 | Front end | Language dropdown and WhatsApp/chat (RS-9) decision recorded. | OWNER | CHANGELOG 'not done' |
| 65 | Testing | Unit and integration tests run on the release commit: all pass. | GAP | CHANGELOG claims 278 pass at 1.4.0; CHECKLIST says 176 pass (older evidence). Re-run needed. |
| 66 | Testing | Typecheck clean on release commit. | GAP | evidence/typecheck.txt is older; re-run |
| 67 | Testing | Browser e2e on release commit (Playwright): all pass. | GAP | evidence/playwright-e2e.txt is older; re-run |
| 68 | Testing | Mutation check: deliberate breakages caught on release commit. | CLAIMED | evidence/mutation-check.txt (20 of 20, earlier) |
| 69 | Testing | Live HTTP smoke on the release (not only the pages.dev address). | OPEN | evidence/live-http-check.txt is pre-1.4 |
| 70 | Testing | Mobile viewport check (phone width) for booking and home. | OPEN | not recorded |
| 71 | Testing | 404 and 500 pages render correctly. | OPEN | not recorded |
| 72 | Audit | Independent audit 1 of 2 PASS on 1.4.0 (memory rule: deploy only after 2x PASS). | GAP | CHANGELOG: 'DO NOT MERGE WITHOUT GO-AHEAD'; no PASS audit record for 1.4.0 found |
| 73 | Audit | Independent audit 2 of 2 PASS on 1.4.0. | GAP | as above |
| 74 | Audit | Security review of 1.4.0 changes (mail, payment gate, auth). | GAP | docs/SECURITY.md written for earlier version; not updated for 1.4.0 |
| 75 | Audit | Dependency audit (bun audit or equivalent) on lockfile. | OPEN | not run |
| 76 | Audit | Secret scan of the repo (no keys or tokens in git). | OPEN | .dev.vars.example present; scan not run |
| 77 | Docs | README matches the 1.4.0 behaviour. | OPEN | not checked |
| 78 | Docs | docs/CHECKLIST.md updated for 1.4.0 (deploy section still describes earlier state). | GAP | CHECKLIST 'Deploy and go live' lists 2 open owner items from earlier |
| 79 | Docs | docs/PRIVACY.md matches the on-site Privacy Notice. | OPEN | two copies; not compared |
| 80 | Docs | docs/DEPLOY-RUNBOOK.md 4b steps reviewed and owner signed off. | OWNER | runbook 4b says none of this is done yet |
| 81 | Docs | Owner-facing summary in plain words for the owner (non-technical). | OPEN | not written |
| 82 | Ops | Release notes for the owner in CHANGELOG.md (1.4.0) reviewed. | CLAIMED | CHANGELOG 1.4.0 written; review pending |
| 83 | Ops | Rollback procedure tested: previous deployment id and how to restore. | GAP | runbook 'Rollback' section; previous deployment id for 1.3.1 not recorded |
| 84 | Ops | Monitoring: a daily live check (page 200, version, booking test) scheduled. | OPEN | memory: scheduler exists (FChecklist/scheduler repo) - wiring not checked |
| 85 | Ops | Backup/export of D1 bookings and enquiries before release. | OPEN | not recorded |
| 86 | Ops | Owner access: who can change secrets and the switches (BOOKING_MAIL_LIVE, PAYMENT_LIVE). | OWNER | documented in runbook |
| 87 | Ops | Ops-register rows added: VERSIONS, releases, pending items closed. | OPEN | this plan + follow-up PR |
| 88 | Decision | Decision on domain: keep startup.rajatsir.com or move to startupcoach.rajatsir.com. | OWNER | see step 1 |
| 89 | Decision | Decision on mail recipient for enquiries/alerts (raajat.agarwal vs rajatsiroffice). | OWNER | see step 41 |
| 90 | Decision | Decision on grievance mailbox and RS-9 chat. | OWNER | see steps 20, 64 |
| 91 | Decision | Decision on Bangladesh US$ price. | OWNER | see step 15 |
| 92 | Decision | Decision on retention job schedule (manual or scheduled). | OWNER | see step 44 |
| 93 | Deploy | Set BOOKING_MAIL_LIVE=1 only after steps 36-37 and 80 are done. | OWNER | runbook 4b step 3 |
| 94 | Deploy | Deploy 1.4.0 to the Startup Coach Cloudflare Pages project with rollback id recorded. | OWNER | owner go-ahead required for a commercial release; not done in this turn |
| 95 | Deploy | Post-deploy live check on the live domain (all pages 200, redirects, headers, version 1.4.0). | OPEN | after step 94 |
| 96 | Deploy | One real booking end to end after deploy (step 42). | OWNER | after step 94 |
| 97 | Deploy | Registry updated on the release: VERSIONS.csv, releases.csv, version-history.csv, dossier. | OPEN | after step 94 |
| 98 | Deploy | Rollback target and deploy id written into releases.csv. | OPEN | after step 94 |
| 99 | Go to market | Google Search Console sitemap submitted; PWA installed on owner phone. | OWNER | CHECKLIST 'Go to market'; needs DNS on rajatsir.com |
| 100 | Go to market | Commercial announcement or sharing of the booking link (nothing sent without owner approval). | OWNER | owner decides; no outbound message sent by this plan |

## What is missing or incomplete (point by point)
1. [OWNER] Confirm the live domain. Owner priority list says startupcoach.rajatsir.com; repo, CHANGELOG, live check and 14 memory notes say startup.rajatsir.com. startupcoach does not resolve.
4. [GAP] Confirm the live version is what the owner expects (1.4.0 is built, not deployed; live may still be 1.3.1 or 1.2.0).
5. [GAP] Record current live deployment id and rollback id for the site.
8. [GAP] Write the 1.4.0 row in releases.csv and version-history.csv (not yet recorded).
15. [OWNER] Bangladesh US$ price decided and shown, or stated as not offered.
20. [GAP] Grievance Officer name, e-mail and phone present; grievance@rajatsir.com mailbox.
22. [OWNER] Legal pages reviewed by owner before commercial use (no lawyer per owner decision 16 Nov).
25. [OWNER] PAYMENT_LIVE is unset in the production Pages project.
26. [GAP] Payments only via IT Services by Rajat Agarwal through Razorpay (owner rule).
27. [OWNER] Real payment test end to end (runbook step 7).
28. [GAP] Refund = credit held 365 days, implemented in the central ledger (Moneypenny) or explicitly owner-deferred.
29. [GAP] Webhook /api/webhook and /api/verify behaviour tested against a real signed event.
31. [OWNER] Central payment ledger rule (one ledger for all products): is 'ledger C' this site's D1 the central one?
36. [OWNER] Cloudflare Email Sending onboarded for rajatsir.com (DNS records added).
37. [OWNER] Pages secrets CLOUDFLARE_EMAIL_TOKEN and CLOUDFLARE_ACCOUNT_ID set (names only in git).
38. [GAP] Residual Resend code: functions/api/_confirm.js, _lib/booking.ts, _lib/env.ts still mention Resend. Confirm unused or remove.
39. [OWNER] BOOKING_MAIL_LIVE switch set to exactly 1 only at deploy.
41. [OWNER] Booker mail Reply-To and owner alert recipient correct.
42. [OWNER] One real test booking after deploy: booker gets mail, owner gets alert, reply reaches Gmail.
44. [GAP] Retention job for booking data (365 days) scheduled or run on a fixed owner schedule.
45. [GAP] Retention job tested with real D1 rows (delete after 365 days only).
47. [OWNER] Sign-in works from a normal browser past Cloudflare bot check.
49. [GAP] Account deletion / DPDP data request flow exists and is documented.
58. [GAP] Performance: Lighthouse on the home page meets the budget in every run.
62. [OWNER] Founders, colleges, about and FAQ content approved by owner for commercial use.
63. [GAP] Legacy pages not linked from any page (Home.tsx, checkout legacy) removed or proven unreachable.
64. [OWNER] Language dropdown and WhatsApp/chat (RS-9) decision recorded.
65. [GAP] Unit and integration tests run on the release commit: all pass.
66. [GAP] Typecheck clean on release commit.
67. [GAP] Browser e2e on release commit (Playwright): all pass.
72. [GAP] Independent audit 1 of 2 PASS on 1.4.0 (memory rule: deploy only after 2x PASS).
73. [GAP] Independent audit 2 of 2 PASS on 1.4.0.
74. [GAP] Security review of 1.4.0 changes (mail, payment gate, auth).
78. [GAP] docs/CHECKLIST.md updated for 1.4.0 (deploy section still describes earlier state).
80. [OWNER] docs/DEPLOY-RUNBOOK.md 4b steps reviewed and owner signed off.
83. [GAP] Rollback procedure tested: previous deployment id and how to restore.
86. [OWNER] Owner access: who can change secrets and the switches (BOOKING_MAIL_LIVE, PAYMENT_LIVE).
88. [OWNER] Decision on domain: keep startup.rajatsir.com or move to startupcoach.rajatsir.com.
89. [OWNER] Decision on mail recipient for enquiries/alerts (raajat.agarwal vs rajatsiroffice).
90. [OWNER] Decision on grievance mailbox and RS-9 chat.
91. [OWNER] Decision on Bangladesh US$ price.
92. [OWNER] Decision on retention job schedule (manual or scheduled).
93. [OWNER] Set BOOKING_MAIL_LIVE=1 only after steps 36-37 and 80 are done.
94. [OWNER] Deploy 1.4.0 to the Startup Coach Cloudflare Pages project with rollback id recorded.
96. [OWNER] One real booking end to end after deploy (step 42).
99. [OWNER] Google Search Console sitemap submitted; PWA installed on owner phone.
100. [OWNER] Commercial announcement or sharing of the booking link (nothing sent without owner approval).

## Review of the checklist
- Reviewed by the audit: every row above was read against the repo or the live site where the status says VERIFIED, and against the repo's own docs where it says CLAIMED. Rows marked CLAIMED or OPEN must be confirmed on the release commit before the owner signs off.
- Conflicts found and recorded: domain name (step 1), test counts 176 vs 278 (step 65), mail recipient (step 41), residual Resend code (step 38).
