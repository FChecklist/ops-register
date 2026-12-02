# STATE: TOWNHALL RECORDS (US HOA), read-only check, 2 Dec 2026 (about 09:35 IST)

Method: owner rule NO-FORGETTING followed. Searched memory index, ops-register, marketing-ledger, the repos (GitHub REST, local clone C:\ct\vl-deploy at main c3e8e77) and the live sites (curl and a small read-only crawler, results in C:\ct\state-read\). Only GET requests were sent. No sign-in code was requested, nothing was posted, nothing was changed. Words: Built / Audited / Live / Proven.
Voter-list PR33 (US wording) was NOT touched; its state is in section 0.

## 0. FAULTS FIRST (whole Townhall line)

| # | Sev | Fault | Evidence | Recorded where |
|---|---|---|---|---|
| 1 | HIGH | Only 2 of the owner's 5 addresses exist. voter-list., attendance., meetings., elections. do NOT exist in DNS (NXDOMAIN). | DoH answers rcode 3 for all four, plus meeting., election., voters. (all NXDOMAIN); curl "Could not resolve host" | ops-register pending.csv row townhall-subdomains (28 Nov), NOW.md P11 "not started" |
| 2 | HIGH | The live Voter List sits at **voterlist.** (no hyphen), not the owner's **voter-list.** Three spellings are in use: voterlist. (live), voter-list. (owner/registry rows), voters. (docs/SUBDOMAINS.md plan). | DNS: voterlist. answers (Cloudflare IPs 104.21.26.247, 172.67.139.174); voter-list. and voters. NXDOMAIN | this note |
| 3 | HIGH | Meetings, Elections, Attendance are not products anyone can open: no address, no payment, no sign-in tested. Repos `meeting` and `election` are empty stubs (README only, 1 "Initial commit" each, 28 Nov). | gh api: meeting 9ed094e1, election 85de0987; only README.md | TOWNHALL-FLOW-REVIEW-2026-12-01.md (correction section) |
| 4 | HIGH | No money path to Townhall. The central ledger (itservices-site SITE_CODES) has no Townhall host at all. The prepared registration file (docs/payments/0013_townhall_site.sql in townhall-records) names `townhall.pages.dev` (a host that returns a generic 404 and is not our Pages project; ownership unverified) with INR 499/1,499 and "US$5/US$15", not the US$19/19/39/59/99 prices on the site. voter-list's own payment code is INR-only (`currency: "INR"`, PRICE_INR unset = free). | itservices-site/functions/_lib.js SITE_CODES = TAM BNG TTT SNL LBC LDR DPD COA ITS only; voter-list src/orders.ts | pending.csv "rotate payment key_hash", MASTER-PLAN B2/G6 |
| 5 | MED | Payment key hash (sha256 of the site key, not the key) sits in a PUBLIC repo. All Townhall repos are public. | townhall-records docs/payments/0013_townhall_site.sql; gh api shows private=false for voter-list, townhall-records, attendance, meeting, election | MASTER-PLAN G6 (owner/ledger act) |
| 6 | MED | Live voter list still speaks India: page language `en-IN`, Terms say "society", "flat", "association" mixed, "Draft pending lawyer review" (owner declined a lawyer on 16 Nov), template headers "Flat / House / Member ID". PR33 (0.27.0) is the fix and has not passed audit. | live /terms/, /api/template.csv, `<html lang="en-IN">` | NOW.md P10; CHECKLIST-REWORK |
| 7 | MED | Live voter-list /version.json says `"releasedAt": null, "not deployed yet"`, commit ffcda23, though it was deployed 1 Dec (deploy 6321127e). | https://voterlist.townhall-records.com/version.json | CHECKLIST-REWORK line 22 ("live version.json wrong") |
| 8 | MED | Live voter-list answers HTTP 200 (the app shell) for any unknown path, incl. /robots.txt, /sitemap.xml, /llms.txt, /health, /favicon.ico, /404-test-xyz (soft 404). No real robots.txt. Page is marked `noindex,nofollow`, so it is not harmful today, but it will need real 404 and robots before opening. | crawl_vl.txt | new |
| 9 | MED | No bot protection on sign-in: `/api/config` returns `{"turnstileSiteKey":""}` (empty). | live GET | new (README says Turnstile keys are an owner step) |
| 10 | LOW | hoa site: /version.json notes still say "0.4.0 (not deployed) ... prices ... 302"; the forward is actually 301 now. /health lists all four products "not live yet" (true for the public, though Voter List is live invite-only). No JSON-LD / FAQ schema on home (canonical and og:title present). /favicon.ico is 404 (an svg icon is used). | live | CHECKLIST-REWORK, websites.csv |
| 11 | LOW | hoa Terms say "by using Townhall Records you agree to the following"; owner rule of 23 Nov is gentle words, no agree wording. Privacy page says "designed around India's DPDP Act and GDPR" on a US-only site. Phone shown is +91 only. A decorative Devanagari "139" mark sits at the top of every page (aria-hidden); this is the owner's own "Mark 139" order (voter-list PR8, 25 Nov), so probably intended. | live /terms, /privacy; PR8 | new, owner to confirm |
| 12 | LOW | Cloudflare returns 403 to the default Python-urllib user agent on hoa (fine for browsers, tools with that UA get blocked). | curl test | new |
| 13 | INFO | `meetings.pages.dev` and `elections.pages.dev` belong to other people (a "Meeting Analyzer" and a foreign site). Never use those as Townhall targets. | curl | new |

### Voter-list PR33 (not touched, state only)
Open since 02:58 UTC 2 Dec (08:28 IST), title "voter-list 0.27.0: US wording for visitors (association, unit, bylaws, phone, US dates)", branch p10-us-wording, head 2a70b788, 2 commits (66d4bc32, 2a70b788), 88 files / +542 / -406 shown by API, mergeable "clean", 0 comments on GitHub. Ops-register says audit B FAILED (dates, time zone, leftovers) and builder is fixing; no audit file for PR33 exists yet in marketing-ledger boss/ (searched). Also open: PR8 "Mark 139" (since 25 Nov).

## 1. THE FIVE ADDRESSES (owner's list) - DNS, status, every page

| Owner address | DNS (Cloudflare DoH, 2 Dec) | Status | Serves what |
|---|---|---|---|
| hoa.townhall-records.com | A 104.21.26.247, 172.67.139.174 (proxied) | LIVE 200 | The US website (12 pages), Pages project `townhall-site` |
| voter-list.townhall-records.com | NXDOMAIN | DOES NOT EXIST | nothing. **Needs creating** (see below) |
| attendance.townhall-records.com | NXDOMAIN | DOES NOT EXIST | nothing |
| meetings.townhall-records.com | NXDOMAIN (also meeting.) | DOES NOT EXIST | nothing |
| elections.townhall-records.com | NXDOMAIN (also election.) | DOES NOT EXIST | nothing |
| (live, other spelling) voterlist.townhall-records.com | A same two Cloudflare IPs | LIVE 200, invite-only | the real Voter List app 0.26.1 |
| townhall-records.com / www | A same IPs | 301 to hoa (path kept: /pricing -> hoa/pricing) | forward (Page Rules, deploy 1 Dec) |
| voter-list.pages.dev | resolves | 200 | same app as voterlist. (Pages project `voter-list`) |
| townhall-site.pages.dev | resolves | 200 | same site as hoa. |

**Answer to the owner's question: voterlist. (no hyphen) is the one that exists and is live. voter-list. (with hyphen) does NOT exist and must be created if the owner wants that spelling.** How (BOSS, Cloudflare API only, same method as hoa. on 1 Dec, rollback = delete the CNAME and the Pages domain): add custom domain `voter-list.townhall-records.com` to Pages project `voter-list`, add proxied CNAME `voter-list` -> `voter-list.pages.dev`. Then decide: keep voterlist. as a 301 to it, or keep both. The registry (products.csv) already says "registry address voterlist." while the owner list says voter-list.; one spelling must win everywhere (site links, emails, ledger site code).
Other mail DNS seen for townhall-records.com: MX route1/2/3.mx.cloudflare.net (Cloudflare Email Routing), SPF cloudflare, google-site-verification TXT.

## 2. PRODUCT BY PRODUCT

### 2.1 Townhall site, hoa.townhall-records.com (repo FChecklist/townhall-records, default branch townhall-items-2026-11-02, head 91802fbb, merge of PR19, 1 Dec 13:24 UTC)
1. What / live: US-only HOA website, 12 pages, US$ prices, four product logos. Live version 0.4.0 (live /version.json), Cloudflare Pages `townhall-site`, deploy 55a0a135, rollback bbff5cd6-ea79-4e69-98b3-db5f4ed66dc0 (releases.csv; websites.csv still says 0.3.3 / 7ec81b81, stale).
2. COMPLETED: 0.4.0 Audited PASS (audits.csv townhall-site 0.4.0, 1 Dec) and Live; earlier 0.3.0 hero PASS (PR6), 0.3.1 to 0.3.4 PASS (PR12, 13, 14, 18); apex and www forward 301.
3. WORKING (live now, all status 200): / (title "Voter list, quorum, meetings and board elections for HOAs"), /voter-list, /attendance, /meetings, /elections, /how-it-works, /for-hoa-boards, /pricing, /contact, /privacy, /terms, /health (JSON), /version.json, /robots.txt (Allow all + sitemap), /sitemap.xml (11 urls), /llms.txt (3.4 KB), /site.css, /logo-mark.svg. 404: /favicon.ico, /.well-known/security.txt, /api/status/health, any unknown path gives a real branded 404 page. Every page says "Not open to the public yet"; no sign-in, sign-up or payment link anywhere (honest). Prices shown: Voter List $19/list, Attendance $19/meeting, Meetings $39/meeting, Elections $59/election, all four $99; 301 to 1,000 homes double. No chat widget, no Moneypenny, no API Hub on any page.
4. PENDING: faults 10, 11, 12 above; footer phone is +91 (no US number); "Talk to us" is phone/e-mail only (no form); SEO checklist in marketing-ledger (CHECKLIST-SEO-AEO-GEO 0 of 98 boxes ticked on 27 Nov, not rechecked); no FAQ schema.
5. RELEASE to-do: builder: fix version.json notes and /health text, add favicon.ico, JSON-LD, security.txt, gentle wording in Terms (owner OK first); auditor: 2 audits; BOSS: deploy with rollback id recorded; owner: confirm "139" mark and +91 phone are intended for US visitors.
6. COMMERCIAL to-do: nothing to sell until at least one product is open; then a "Start" button that goes to the product address, price confirmation by owner (suggested prices already on site, owner said yes on 1 Dec per memory market-focus note, G3 formally open), US$ payment via IT Services/Razorpay needs an international-card decision (G4: PayPal?), invoice, refund/support path text, final Terms/Privacy sign-off (G8).
7. Integration: Moneypenny chat NOT embedded; Moneypenny credits NOT used (site says payment via IT Services through Razorpay); API Hub not registered. All three: not wired, not live, not proven.
8. Knowledge/versioning: CHANGELOG 0.4.0 yes; KNOWLEDGE-MAP.md says "not deployed yet" for 0.4.0 (stale, it is live); version.json live yes (but notes stale); ops-register products.csv still shows 0.3.0/860075a4 for this site and websites.csv 0.3.3, releases.csv has the 0.4.0 row; marketing-ledger VERSION-MAP "done to 2 Dec" per CHECKLIST-REWORK.

### 2.2 Voter List, today at voterlist.townhall-records.com (repo FChecklist/voter-list, main c3e8e77, 1 Dec; D1 database id 61171e0a-0cf7-4ef8-99ee-d239dad583a7)
1. What / live: list of who may vote for an association. Live 0.26.1, Pages `voter-list`, deploy 6321127e, rollback 56add392-8076-4122-9991-376a0856aff7, D1 bookmark 00000006-00000000-00005134-ea109551b9d240e64e20ab97f87ddafd (ops-register releases.csv; migrations 0009 to 0031 applied 1 Dec). Because this one repo also holds the older Attendance chunk, Meetings, Elections and Results code, it is the whole "four product" monolith.
2. COMPLETED (Audited PASS, from audits.csv): v0.7.0 snapshot, 0.8.0 proxies, 0.9.0 snapshot v3, 0.10.0 safe uploads, V2 reading attendance service, EL-5/2/3 (0.12 to 0.14), MT-4/2/5/3, MT-8 signing (0.19, 0.20), EL-7 (0.21), MT-13 and EL-6 screens (0.22, 0.23), MT-7 minutes (0.24), 0.25.0, 0.26.0, 0.26.1 (PR32 PASS 1 Dec). 45 entries in live /version.json.
3. WORKING (live now): `/` shell 200 (text "Voter List | Townhall Records"; JS app, sign-in screens), /terms/ 200 (draft Terms 2026-11-24), /v/<link>, /attend/<link>, /sign/<link> 200 (shell), /meeting/, /election/, /attendance/ 200 (shell pages), /assets/app.css, /assets/lang/hi.js 200, /version.json 200, /api/health 200 `{"ok":true,"service":"voter-list"}`, /api/config 200 (turnstile key empty), /api/public-key 200 (Ed25519 public key for signed lists), /api/template.csv and .xlsx 200 (blank upload template). API without sign-in: /api/me, /api/lists/x/records, /api/attendance/lists, /api/attendance-service all 401 `signed_out` (correct); /api/v/demo 404 "This link is not valid" (correct). Test mode appears OFF: the "Test mode" strip text exists in the HTML but is hidden, and /dev/code is not served (returns the shell). Invite-only (new Organizer must be on the owner's ORGANIZERS list, auth.ts) is by code reading only, NOT proven live (needs a sign-in attempt = owner code step G1).
   Dark flags, from live probes: Meetings API answers 404 generic (dark, MEETINGS_ENABLED off); Results 404 (dark); **Elections addresses answer 401 and "link is not valid", which means ELECTIONS_ENABLED may be ON in live. Unconfirmed (cannot read env); BOSS to check**, because KNOWLEDGE says Elections is dark and fault 1 of the flow review says election voter screens are missing.
4. PENDING / BROKEN: faults 6 to 9 above; PR33 (US wording, 0.27.0) failing audit and being fixed; 3 failing scan tests on old base (pending.csv "voter-list 3 failing scan tests"); mail caps MAIL_DAILY_CAP 80 / MAIL_LIST_CAP 25 too low for a real election (KNOWLEDGE); count-time limit for a big election untested on the real plan; Hindi lines need a native reader; Terms say "draft pending lawyer review".
5. RELEASE to-do: (a) builder finishes PR33 fixes; auditor 1 and 2 re-audit; BOSS merges, records rollback, deploys 0.27.0; (b) create DNS voter-list. (section 1) and decide the spelling; (c) real 404 + robots.txt + sitemap + llms.txt for the app host; (d) set a true releasedAt in version.json; (e) Turnstile keys (owner step); (f) a signed-in walk on live: owner types code (G1); (g) phone-browser trial; (h) update ops-register and KNOWLEDGE.
6. COMMERCIAL to-do: owner decides price (site says US$19 per list; app has no US$ price, `PRICE_INR` unset = free); builder adds US$ currency to src/orders.ts (hard-coded INR) and registers the host in the central ledger (new SITE_CODES entry + `site` row + plan_catalog; owner approval needed per registry) and puts `PAY_SITE`, `PAY_SERVICE_KEY` as Pages secrets; rotate the exposed key_hash (G6); invoice and refund text; invite-only to be opened (OPEN_SIGNUP/ORGANIZERS decision); G2 money switch-on only after a Rs 1 / US$ test. Moneypenny credits is the owner's one wallet, but the code pays through IT Services order/verify only.
7. Integration: Moneypenny chat none (grep of code: only a test asserting the attendance pages must NOT show payee/Moneypenny); Moneypenny credits none; API Hub none; central ledger code present (orders.ts, migration 0008_central_pay) but not connected (no host registered). Built partly / not wired / not live / not proven.
8. Knowledge: KNOWLEDGE.md and CHANGELOG.md are current to 0.26.1; version.json live but with null release date; ops-register products.csv row for voter-list is stale ("not live: host does not answer (28 Nov read)", live_version unverified) and websites.csv rows for all four apps say "unverified" - need a refresh with the live data above.

### 2.3 Attendance (attendance.townhall-records.com does not exist)
1. What: check-in, quorum, proxies. Two copies: (A) an older chunk INSIDE voter-list (live, signed-in only: /attendance/, /attend/<link>, /api/v/<slug>/attendance...), and (B) the new separate repo FChecklist/attendance (public), default branch main, head 7771a9a6 (PR18 merge, 1 Dec 00:12 UTC), version 0.19.0, releaseDate blank, 18 PRs all merged. Repo has no wrangler.toml, no Pages project, no D1 database, no DNS: "Nothing here is deployed" (its own KNOWLEDGE.md).
2. COMPLETED (Audited): PRs 1 to 18 all PASS (some after 1 to 5 failed rounds), e.g. PR8 round 4, PR10 round 6, PR18 round 2; schema, sign-in, sessions, marks, upload lists, Hindi, stepwise team screen, live count page. Built and Audited, not Live.
3. WORKING live: nothing at attendance.townhall-records.com. In voter-list live only the shell page /attendance/ 200 and 401 on its API (not signed in, so not walked).
4. PENDING: not deployed; no terms page in the repo ("No terms yet"); Hindi needs native reader; flow review faults: attendance-only organizer cannot turn the list into a Voter List, no button for hand-over to Voter List, upload skips a person without e-mail ID; **switching on the separate Attendance service would break the Meetings and Elections pages** (voter-list handler.ts about lines 66 and 266): keep that switch off until fixed.
5. RELEASE to-do: owner/BOSS decide whether Attendance ships as its own app (repo B) or as part of the voter-list app; if own app: builder adds wrangler.toml + Pages project + D1, BOSS creates DNS and domain, two audits, deploy, rollback id, US wording + US$ (as PR33), smoke walk; fix the Meetings/Elections coupling first.
6. COMMERCIAL to-do: as 2.2 (site says US$19 per meeting; no price in the app; the repo's own tests forbid any payment text on attendance pages, so the pay step must live elsewhere, e.g. the console/ledger).
7. Integration: none of the three.
8. Knowledge: KNOWLEDGE.md, CHANGELOG.md, version.json exist in repo (release date blank); ops-register releases.csv has rows 0.5.0 to 0.19.0 "not deployed"; products.csv row says "branch cloud/attendance-chunk1" (stale: main has everything since 29 Nov).

### 2.4 Meetings (meetings.townhall-records.com does not exist)
1. What: agenda, quorum, votes, minutes, signing. Code lives in TWO places: (A) voter-list repo, dark behind `MEETINGS_ENABLED` (0.15.0 to 0.26.1: notice window, named votes, adjourn/resume, quorum rules, result signing, minutes circulation); (B) the older combined Meetings and Elections app in townhall-records `apps/api` (version.json 0.3.0, "AOA, RWA and HOA societies", not deployed, never run on real Cloudflare, prices INR 499 / US$5). Repo FChecklist/meeting is an EMPTY STUB (README only).
2. COMPLETED (Audited, not Live): voter-list PR15 to PR32 PASS (PR18, 19, 20, 21, 24, 25, 27, 28, 29, 30, 31, 32 each after fix rounds); the line A app walk-through on 1 Dec (824 tests pass, 0 fail, made-up data): meeting alone worked.
3. WORKING live: nothing (no address; in voter-list live the API is dark, 404, and the /meeting/ page is only a shell).
4. PENDING: both apps incomplete as a product (flow review of 1 Dec: Meetings cannot start alone, needs a Voter List; no internet mode fails; "flat" wording; line A faults: stray "null" in paper area, time shown in browser time zone, etc.). Owner decision open: which of A and B is THE Meetings product (flow review recommendation now: keep townhall-records apps/ for Meetings and Elections, the voter-list copy being unfinished on screen).
5. RELEASE to-do: owner/BOSS decide A vs B; then builder moves it into `meeting` repo (or enables flag) with US wording, wrangler + D1, DNS meetings., audits x2, walk-through on live with owner code, rollback id.
6. COMMERCIAL to-do: price US$39 per meeting on site vs US$5 in app: align (owner G3); register host in central ledger; invoice; same payment items as 2.2.
7. Integration: none.
8. Knowledge: repo `meeting` has no KNOWLEDGE.md, CHANGELOG, version.json; products.csv row says "branch only; needs audit" (stale).

### 2.5 Elections (elections.townhall-records.com does not exist)
1. What: board elections, secret ballot, count, declared result, signing. Same two-copy situation: voter-list `ELECTIONS_ENABLED` code (0.12.0 to 0.26.1, tag election-pre-split-0.6.0 for the old branch) and the line A app. Repo FChecklist/election is an EMPTY STUB (README only).
2. COMPLETED (Audited, not Live as a product): voter-list PR15 (EL-5), 16 (EL-2), 17 (EL-3), 21/26 (EL-7), 28 (EL-6 screens) PASS; line A app walk-through: election alone worked (secret ballot, count, result) in local test mode.
3. WORKING live: nothing at an Elections address. voter-list live: /election/ shell 200; APIs answer 401/not valid link (see section 2.2 flag question).
4. PENDING / BROKEN: flow review fault 1: voter screens for nominations, online voting and challenges are missing in the voter-list copy, so it cannot be finished on screen; hosting decision; the closed-meeting/null/time-zone faults in line A; the daily mail cap too low for a real vote.
5. RELEASE to-do: as 2.4; plus confirm ELECTIONS_ENABLED is not accidentally on in live.
6. COMMERCIAL to-do: US$59 per election (site) vs US$15 (app) vs INR 1,499 (ledger SQL): owner to confirm one US$ figure.
7. Integration: none.
8. Knowledge: same as 2.4.

## 3. WHERE EVERYTHING SITS (the question "what is where")
| Repo (all public) | What is really there | Last push |
|---|---|---|
| voter-list | the live app AND the code of Voter List, older Attendance chunk, Meetings, Elections, Results (monolith); 31 migrations; PR33 and PR8 open | 2 Dec 02:58 UTC |
| townhall-records | the website (`site/`, live), line A combined Meetings+Elections app (`apps/`), packages engine/signin/signoff, rule packs (338, 4,137 entries), payments doc | 1 Dec 13:24 UTC |
| attendance | standalone Attendance 0.19.0, not deployed | 1 Dec 00:12 UTC |
| meeting | README only | 28 Nov |
| election | README only | 28 Nov |
Payments link: docs/payments in townhall-records (PAYMENTS-VIA-IT-SERVICES.md, 0013_townhall_site.sql). Chain is ready as design (order/verify/webhook/summary through IT Services to Razorpay), NOT switched on, nothing run (doc says "NOTHING below has been run"), no Townhall site in the live ledger.

## 4. INTEGRATIONS SUMMARY (Moneypenny chat / credits / API Hub)
| | Townhall code | Live | Proven |
|---|---|---|---|
| Moneypenny chat (repo moneypenny-chat, pushed 25 Nov) | no reference in any Townhall repo (GitHub code search 0 hits in townhall-records, voter-list, attendance) | no | no |
| Moneypenny credits (repo moneypenny, pushed 27 Nov; ops-register: PR7 follow-ups open, deploy unverified) | none | no | no |
| API Hub (repo api-hub, private, pushed 21 Nov) | none; owner decisions (name, 2nd product, deploy go) pending | no | no |
| IT Services ledger + Razorpay | code ready, host not registered | no | no |

## 5. EVIDENCE FILES AND COMMANDS (all in C:\ct\state-read\)
crawl_hoa.txt and crawl_vl.txt (every page status), th\*.html (saved pages), crawl.py, txt.py. DNS: Cloudflare DoH `cloudflare-dns.com/dns-query` for each name, 2 Dec about 09:20 IST. Repos via `gh api repos/FChecklist/<repo>`. Not checked: signed-in screens of any app (need owner codes, G1), Cloudflare Pages dashboard (settings left untouched), env flags of the live Pages project, mobile browsers, real payment.
Unrelated note: C:\ct\vl-deploy has an uncommitted 2-line wrangler.toml change (I did not touch it; BOSS may want to look before the next deploy).

## 6. SUMMARY TABLE
| Part | Release % | Commercial % | Why |
|---|---|---|---|
| hoa site | 85 | 15 | live, audited; small fixes; no way to buy yet |
| Voter List | 55 | 10 | live invite-only, wording still India, US$ and ledger missing |
| Attendance | 30 | 5 | built and audited, no host, no DNS, not deployed as own app |
| Meetings | 20 | 0 | dark code, 2 competing copies, empty repo |
| Elections | 20 | 0 | dark code, voter screens missing, empty repo |
| **Townhall line** | **35** | **8** | no product open to the public |

## 7. TOP 5 NEXT ACTIONS
1. Owner: decide the one spelling (voter-list. vs voterlist.) and the hosting model for Attendance/Meetings/Elections (one app or separate Pages each); BOSS then creates the DNS + Pages domains by Cloudflare API (voter-list. first, it is a 2-record job).
2. Builder + 2 auditors: finish PR33 (US wording 0.27.0), deploy with rollback id, set a true releasedAt, add real 404/robots on the app host.
3. BOSS/builder: connect payment: register the real Townhall host(s) in the central ledger (US$ plans 19/19/39/59/99), add US$ to voter-list orders.ts, rotate the exposed key_hash (G6), only then G2 money test (owner yes).
4. Owner + BOSS: pick the Meetings/Elections base (line A `apps/` vs voter-list), move code into the empty `meeting` and `election` repos, confirm ELECTIONS_ENABLED is OFF in live, fix the Attendance/Meetings coupling.
5. BOSS: refresh ops-register (products.csv, websites.csv, releases.csv, tests.csv have stale or "unverified" Townhall rows), update townhall-records KNOWLEDGE-MAP (0.4.0 is live) and hoa version.json notes; owner types sign-in codes (G1) for the first signed walk of voterlist. on live.
