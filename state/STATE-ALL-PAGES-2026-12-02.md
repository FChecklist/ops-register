# STATE OF ALL WEBSITES AND WEBPAGES, 2 Dec 2026 (checked live between about 09:30 and 10:30 IST)

Prepared by a read-only investigator. Owner order: "check every webpage". Only GET requests, 0.5 s apart, no logins, no forms, no browser, nothing changed. Vercel addresses were read with plain GET (nothing touched in Vercel).
Address sources: ops-register websites.csv/products.csv (pages.csv is empty: header row only), domain-registry repo (26 Nov snapshot), marketing-ledger registry/PRODUCT-REGISTRY.md, memory notes domain-product-map-owner-2026-11-02 and market-focus-per-product-2026-12-01, plus the names the owner listed. Raw results: C:\ct\state-read\all\crawl.json and crawl2.json (script output, not secrets).
Method per address: GET /, /version.json, /robots.txt, /sitemap.xml, /llms.txt (status codes; "HTML fallback" = status 200 but the body is the web page, not the real file). Then for every site that answers 200: crawl of same-host links to depth 2 (max 60 pages), then every sitemap.xml URL was fetched too. Language checks looked for Rs/rupee/INR, India words (RWA, AOA, GST, lakh, crore, India, UPI), "Coming soon", "not deployed", links to terms and privacy, and the word "moneypenny" or a chat/widget script.
Limits: sites built as one-page apps show few links, so only the pages reachable by plain links and listed in sitemaps were counted. External links were not checked. Cloudflare's own "/cdn-cgi/l/email-protection" links answer 404 when the part after # is removed; that is a false alarm and was excluded from all counts.

## 1. Totals

| measure | number |
|---|---|
| addresses probed | 67 |
| answer 200 | 27 (of which 7 are mirrors/duplicates of another address: app.veridian-aios.com, www.lucifertech.com, rajat-agarwal-startup-coach.pages.dev, corporate-console.pages.dev, voter-list.pages.dev, veridian-ai-os.vercel.app, projexa-smoky.vercel.app; and 20 distinct sites) |
| redirect only (301/308, working as designed) | 18 (apex and www names, games., old corporate-*.pages.dev names) |
| 302 to a login page | 1 (dailymarketingactivities.pages.dev, expected) |
| 401 (API needs signed headers) | 1 (moneypenny.corporatetambola.com, expected) |
| host answers but every path 404 | 3 (mom., facilities., helpdesk. under projexa-ai.com) |
| DNS fail (name does not exist) | 14 |
| connection refused / timeout | 3 (lalkitabhorary.com + www, vedaadvisors.com) |
| pages fetched on crawled sites | 227 (some pages repeat across mirrors) |
| pages OK (200) | 180 |
| redirect hops that resolve fine (e.g. /terms.html to /terms) | 36 |
| BROKEN (dead end) | 11 (all on bingo.corporatetambola.com: legal links that end in 404) |
| plus sitemap-only pages found | 1 (projects.projexa-ai.com/how-it-works, 200, not linked from anywhere) |

## 2. FAULTS FIRST (websites and pages)

| # | severity | fault | evidence |
|---|---|---|---|
| P1 | HIGH | Bingo legal links are dead. On bingo.corporatetambola.com the footer/legal links /terms, /privacy, /subprocessors, /dpa, /refund-policy, /legal-position (and their .html twins, 11 links in all) answer 301 to https://home.corporatetambola.com/terms#..., and that page is 404. No working terms or privacy page can be reached from Bingo. (Home itself links its legal pages to housie.corporatetambola.com/terms, /privacy etc., which are 200.) | GET bingo /terms = 301 Location home/terms#terms; GET home/terms = 404 (curl 2 Dec) |
| P2 | HIGH | Moneypenny Chat is on NO website. Searched the HTML of 15 key pages (home, console, housie, bingo, luckydraw, 3 coming-soon games, hoa, voterlist, projects, dpdp, startup, itservices, lucifertech) and every crawled page for "moneypenny" and chat/widget scripts: the only hits are a comment on home ("no own login/payment/chat; pay only via Moneypenny") and moneypenny.pages.dev itself. Console, PROJEXA and startup do show the words "need help / stuck" (own help text), not Moneypenny Chat. The chat repo main branch is empty (see repos report R1). | scripts in deep.out; "C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- gh api |
| P3 | HIGH | Moneypenny credits are not wired on any page the customer sees: moneypenny.pages.dev is a single marketing-style page ("Connect with Moneypenny / The Financial Diplomat", no terms/privacy link, no version.json); the API host answers 401. No game, Townhall or DPDP page offers "pay with Moneypenny credits" (pricing pages talk about Razorpay through IT Services). | crawl of pricing pages |
| P4 | MEDIUM | Three of six games are only a "Coming soon" page: tictactoe., snakes., luck.corporatetambola.com (title "Coming soon", 1 page each, no terms/privacy links, no sitemap, no llms.txt) although version.json shows builds 1.3.2 / 1.3.1 / 1.5.6 from 27 Nov. Consistent with the owner's order (Tambola, Bingo, Lucky Draw first) and the console lists only those three, but home/registry wording must not promise them. | titles; version.json |
| P5 | MEDIUM | voterlist.townhall-records.com is a live Voter List app whose own version.json says version 0.26.1, releasedAt null, "not deployed yet": the live build cannot be identified. The two pages have no privacy link; robots, sitemap and llms.txt return the web page instead of the file. An identical copy lives at voter-list.pages.dev. The registry name voter-list.townhall-records.com (hyphen) does not exist. | version.json bodies; DNS |
| P6 | MEDIUM | Townhall addresses promised in the registry do not exist: attendance., meetings., elections., mom., helpdesk.townhall-records.com have no DNS (the 1 Dec plan P11 "meetings, elections, attendance live + DNS" is not started). On hoa.townhall-records.com the pages /voter-list, /attendance, /meetings, /elections exist as 200 text pages ("not open to the public yet", no payment button). | DNS fail; crawl |
| P7 | MEDIUM | PROJEXA (projects.projexa-ai.com 0.2.2): no terms or privacy link on any page (/, /login); mom., facilities., helpdesk.projexa-ai.com answer 404 for every path; /how-it-works exists (200, in the sitemap) but nothing links to it; /signup bounces to /login (307). Owner point P13 (identity, privacy, terms) is waiting on him. | crawl; sitemap |
| P8 | MEDIUM | Vercel addresses still answer although Vercel is meant to be locked/paused: veridian-compliance-ai.vercel.app and veridian-ai-os.vercel.app (200, 18 pages each, "VERIDIAN COGNITIVE AI OS", /pricing, /login, /signup) and projexa-smoky.vercel.app (200, same as PROJEXA 0.2.2). Only read; check with the owner whether this is the approved state. | crawl |
| P9 | MEDIUM | India wording on the US HOA site (hoa.townhall-records.com): no Rs/INR anywhere (good; prices are in US dollars), but every page footer says "a sole proprietorship in India", /contact says "the number is in India, so the country code is +91", /privacy is "designed around India's Digital Personal Data Protection Act", and payment text names Razorpay. Owner to decide if this is acceptable for a US buyer. | page text scan (deep.out) |
| P10 | MEDIUM | India wording on the Bingo (USA) site: /guide says "In India, prizes above Rs 10,000 may carry tax deducted" (rupee sign), /pricing has a column "If you pay from India (Indian rupees)", /partner mentions UPI in India, footer says "GST is not charged". The rupee column is probably intended; the prize-tax sentence and UPI are India-only. | deep.out |
| P11 | MEDIUM | Old names still serve content: corporate-console.pages.dev answers 200 with a full copy of the console (no redirect); rajat-agarwal-startup-coach.pages.dev is a full copy of startup.rajatsir.com; app.veridian-aios.com (not in any registry) is a full copy of dpdp.veridian-aios.com; corporate-tambola/-bingo/-luckydraw.pages.dev redirect only the root path while /version.json, /robots.txt and /llms.txt still answer 200 there. Search engines may see duplicates. | crawl |
| P12 | MEDIUM | sitemap.xml is 404 on housie., bingo. and luckydraw.corporatetambola.com (the three live games); llms.txt is 404 on the three coming-soon games and on itservices-rajat-agarwal.pages.dev. | status table |
| P13 | MEDIUM | mom-app.pages.dev (registry: "the real MOM site") serves an unrelated Chinese page titled "AI rehabilitation integrated system". Either the Pages name is not ours or the wrong build is deployed. | title in crawl |
| P14 | LOW | console.corporatetambola.com pages (/, /games/, /changes) have no terms or privacy links (the sign-in point of all games). | crawl legal flags |
| P15 | LOW | lalkitabhorary.com and www: connection refused (A record 127.0.0.1 placeholder, as registry said: no website yet). vedaadvisors.com: timed out (domain on Wix; 404 on 26 Nov). vedaadvisors.pages.dev answers 200 (lang en-IN, 1 page, no terms/privacy). | curl |
| P16 | LOW | itservices-rajat-agarwal.pages.dev (the payee site): /paytest "Test a payment (Rs 1)" is public and linked; no version.json (404); no llms.txt. | crawl |
| P17 | LOW | proof-forge.pages.dev is live (build 1.0.0+769aba6, 15 Oct), page "Step 1, Your Rs 1 cycle", not on any product list. | crawl |
| P18 | LOW | version.json returns the web page instead of a file on lucifertech.com, moneypenny.pages.dev, mom-app.pages.dev, vedaadvisors.pages.dev: monitors cannot read a version there. | status table |
| P19 | INFO | townhall-records.com is now 301 to hoa. (memory note of 1 Dec evening said 302; the plan was to make it 301 after the US site is live). corporatetambola.com and projexa-ai.com 308, veridian-aios.com and rajatsir.com 301: all as the owner's domain map says. | headers |
| P20 | INFO | home.corporatetambola.com/robots.txt disallows 15 named AI-training bots (GPTBot, ClaudeBot, CCBot ...) on purpose; allows everyone else. Good for copyright, but it also blocks those crawlers from the answer-engine (AEO) benefit. Owner decision. | robots body |

## 3. Per-site totals

| site | pages fetched | OK 200 | redirect hops | broken | note |
|---|---|---|---|---|---|
| home.corporatetambola.com | 8 | 8 | 0 | 0 |  |
| console.corporatetambola.com | 3 | 3 | 0 | 0 |  |
| housie.corporatetambola.com | 40 | 21 | 19 | 0 |  |
| bingo.corporatetambola.com | 26 | 10 | 5 | 11 | dead legal links |
| luckydraw.corporatetambola.com | 28 | 18 | 10 | 0 |  |
| tictactoe.corporatetambola.com | 1 | 1 | 0 | 0 |  |
| snakes.corporatetambola.com | 1 | 1 | 0 | 0 |  |
| luck.corporatetambola.com | 1 | 1 | 0 | 0 |  |
| hoa.townhall-records.com | 11 | 11 | 0 | 0 |  |
| voterlist.townhall-records.com | 2 | 2 | 0 | 0 |  |
| projects.projexa-ai.com | 3 | 2 | 1 | 0 |  |
| dpdp.veridian-aios.com | 15 | 15 | 0 | 0 |  |
| app.veridian-aios.com | 15 | 15 | 0 | 0 | mirror of another site |
| startup.rajatsir.com | 5 | 5 | 0 | 0 |  |
| lucifertech.com | 3 | 3 | 0 | 0 |  |
| www.lucifertech.com | 3 | 3 | 0 | 0 |  |
| itservices-rajat-agarwal.pages.dev | 9 | 9 | 0 | 0 |  |
| rajat-agarwal-startup-coach.pages.dev | 5 | 5 | 0 | 0 | mirror of another site |
| moneypenny.pages.dev | 1 | 1 | 0 | 0 |  |
| mom-app.pages.dev | 1 | 1 | 0 | 0 | wrong content |
| voter-list.pages.dev | 2 | 2 | 0 | 0 |  |
| proof-forge.pages.dev | 1 | 1 | 0 | 0 |  |
| vedaadvisors.pages.dev | 1 | 1 | 0 | 0 |  |
| corporate-console.pages.dev | 3 | 3 | 0 | 0 |  |
| veridian-compliance-ai.vercel.app | 18 | 18 | 0 | 0 | duplicate / Vercel |
| veridian-ai-os.vercel.app | 18 | 18 | 0 | 0 | duplicate / Vercel |
| projexa-smoky.vercel.app | 3 | 2 | 1 | 0 | duplicate / Vercel |
| TOTAL | 227 | 180 | 36 | 11 | |

## 4. Address table (every address probed)
"redirects to" is filled for 301/308/302. For redirect-only rows the later columns repeat the redirect status.

| address | status | redirects to | title | /version.json | robots | sitemap | llms.txt |
|---|---|---|---|---|---|---|---|
| corporatetambola.com | 308 | home.corporatetambola.com/ |  | - | 308 | 308 | 308 |
| www.corporatetambola.com | 308 | home.corporatetambola.com/ |  | - | 308 | 308 | 308 |
| home.corporatetambola.com | 200 |  | Corporate Games / Online games for company events | 2.5.0 (2026-12-02T01:16) | 200 | 200 | 200 |
| console.corporatetambola.com | 200 |  | Corporate Games console: set up and run your team game | 0.4.3 (2026-12-01T17:45) | 200 | 200 | 200 |
| housie.corporatetambola.com | 200 |  | Corporate Tambola / Online Housie game for companies in Indi | 1.16.0 (2026-12-01T21:41) | 200 | 404 | 200 |
| bingo.corporatetambola.com | 200 |  | Corporate Bingo / Online games for company events | 1.7.0 (2026-12-01T23:55) | 200 | 404 | 200 |
| luckydraw.corporatetambola.com | 200 |  | Corporate Lucky Draw / Online games for company events | 1.5.5 (2026-12-01T19:59) | 200 | 404 | 200 |
| tictactoe.corporatetambola.com | 200 |  | Corporate Tic Tac Toe / Coming soon | 1.3.2 (2026-11-27T18:58) | 200 | 404 | 404 |
| snakes.corporatetambola.com | 200 |  | Corporate Snakes and Ladders / Coming soon | 1.3.1 (2026-11-27T19:03) | 200 | 404 | 404 |
| luck.corporatetambola.com | 200 |  | Corporate Luck by Chance / Coming soon | 1.5.6 (2026-11-27T19:07) | 200 | 404 | 404 |
| games.corporatetambola.com | 301 | home.corporatetambola.com/ |  | - | 301 | 301 | 301 |
| moneypenny.corporatetambola.com | 401 |  |  | - | 401 | 401 | 401 |
| tambola.corporatetambola.com | NO ANSWER |  |  | - | - | - | - |
| townhall-records.com | 301 | hoa.townhall-records.com/ |  | - | 301 | 301 | 301 |
| www.townhall-records.com | 301 | hoa.townhall-records.com/ |  | - | 301 | 301 | 301 |
| hoa.townhall-records.com | 200 |  | Townhall Records / Voter list, quorum, meetings and board el | 0.4.0 (2026-12-01) | 200 | 200 | 200 |
| voterlist.townhall-records.com | 200 |  | Voter List / Townhall Records | 0.26.1 (null) | 200 (HTML fallback) | 200 (HTML fallback) | 200 (HTML fallback) |
| voter-list.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| attendance.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| meetings.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| elections.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| mom.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| helpdesk.townhall-records.com | NO ANSWER |  |  | - | - | - | - |
| projexa-ai.com | 308 | projects.projexa-ai.com/ |  | - | 308 | 308 | 308 |
| www.projexa-ai.com | 308 | projects.projexa-ai.com/ |  | - | 308 | 308 | 308 |
| projects.projexa-ai.com | 200 |  | PROJEXA — Construction Intelligence AI OS | 0.2.2 (2026-12-01T17:36) | 200 | 200 | 200 |
| mom.projexa-ai.com | 404 |  |  | - | 404 | 404 | 404 |
| facilities.projexa-ai.com | 404 |  |  | - | 404 | 404 | 404 |
| helpdesk.projexa-ai.com | 404 |  |  | - | 404 | 404 | 404 |
| veridian-aios.com | 301 | dpdp.veridian-aios.com/ |  | - | 301 | 301 | 301 |
| www.veridian-aios.com | 301 | dpdp.veridian-aios.com/ |  | - | 301 | 301 | 301 |
| dpdp.veridian-aios.com | 200 |  | VERIDIAN · VERy INDIAN — DPDP Compliance Management Software | 0.2.1 (2026-12-01) | 200 | 200 | 200 |
| mom.veridian-aios.com | NO ANSWER |  |  | - | - | - | - |
| app.veridian-aios.com | 200 |  | VERIDIAN · VERy INDIAN — DPDP Compliance Management Software | 0.2.1 (2026-12-01) | 200 | 200 | 200 |
| api.veridian-aios.com | NO ANSWER |  |  | - | - | - | - |
| rajatsir.com | 301 | startup.rajatsir.com/ |  | - | 301 | 301 | 301 |
| www.rajatsir.com | 301 | startup.rajatsir.com/ |  | - | 301 | 301 | 301 |
| startup.rajatsir.com | 200 |  | Rajat Sir / Startup Coach and Student Success Workshop | 1.3.1 (2026-12-01) | 200 | 200 | 200 |
| lalkitabhorary.com | NO ANSWER |  |  | - | - | - | - |
| www.lalkitabhorary.com | NO ANSWER |  |  | - | - | - | - |
| lucifertech.com | 200 |  | LUCIFER Technologies / Small workflows for HR and Admin team | HTML fallback, no real file | 200 | 200 | 200 (HTML fallback) |
| www.lucifertech.com | 200 |  | LUCIFER Technologies / Small workflows for HR and Admin team | HTML fallback, no real file | 200 | 200 | 200 (HTML fallback) |
| vedaadvisors.com | NO ANSWER |  |  | - | - | - | - |
| itservices-rajat-agarwal.pages.dev | 200 |  | IT Services by Rajat Agarwal: 30 years of end-to-end softwar | - | 200 | 200 | 404 |
| dailymarketingactivities.pages.dev | 302 | dailymarketingactivities.pages.dev/login.html |  | - | 302 | 302 | 302 |
| rajat-agarwal-startup-coach.pages.dev | 200 |  | Rajat Sir / Startup Coach and Student Success Workshop | 1.3.1 (2026-12-01) | 200 | 200 | 200 |
| moneypenny.pages.dev | 200 |  | Connect with Moneypenny / The Financial Diplomat | HTML fallback, no real file | 200 (HTML fallback) | 200 (HTML fallback) | 200 (HTML fallback) |
| moneypennychat.pages.dev | NO ANSWER |  |  | - | - | - | - |
| moneypennycredits.pages.dev | NO ANSWER |  |  | - | - | - | - |
| partnercircle.pages.dev | NO ANSWER |  |  | - | - | - | - |
| partner-circle.pages.dev | NO ANSWER |  |  | - | - | - | - |
| mom-app.pages.dev | 200 |  | AI 復健整合系統 (模組化版) | HTML fallback, no real file | 200 (HTML fallback) | 200 (HTML fallback) | 200 (HTML fallback) |
| voter-list.pages.dev | 200 |  | Voter List / Townhall Records | 0.26.1 (null) | 200 (HTML fallback) | 200 (HTML fallback) | 200 (HTML fallback) |
| proof-forge.pages.dev | 200 |  | Proof Forge: Step 1, Your ₹1 cycle | file w/o version | 200 | 200 (HTML fallback) | 200 (HTML fallback) |
| townhall-records.pages.dev | NO ANSWER |  |  | - | - | - | - |
| vedaadvisors.pages.dev | 200 |  | VEDA ADVISORS / Business Consulting for Growth, Funding and  | HTML fallback, no real file | 200 | 200 | 200 (HTML fallback) |
| corporate-console.pages.dev | 200 |  | Corporate Games console: set up and run your team game | 0.4.3 (2026-12-01T17:45) | 200 | 200 | 200 |
| corporate-games.pages.dev | 301 | home.corporatetambola.com/ |  | - | 301 | 301 | 301 |
| corporate-tambola.pages.dev | 301 | housie.corporatetambola.com/ |  | 1.16.0 (2026-12-01T21:41) | 200 | 404 | 200 |
| corporate-bingo.pages.dev | 301 | bingo.corporatetambola.com/ |  | 1.7.0 (2026-12-01T23:55) | 200 | 404 | 200 |
| corporate-luckydraw.pages.dev | 301 | luckydraw.corporatetambola.com/ |  | 1.5.5 (2026-12-01T19:59) | 200 | 404 | 200 |
| corporate-tic-tac-toe.pages.dev | 301 | tictactoe.corporatetambola.com/ |  | 1.3.2 (2026-11-27T18:58) | 200 | 301 | 301 |
| corporate-snakes-and-ladders.pages.dev | 301 | snakes.corporatetambola.com/ |  | 1.3.1 (2026-11-27T19:03) | 200 | 301 | 301 |
| corporate-luck-by-chance.pages.dev | 301 | luck.corporatetambola.com/ |  | 1.5.6 (2026-11-27T19:07) | 200 | 301 | 301 |
| veridian-compliance-ai.vercel.app | 200 |  | VERIDIAN COGNITIVE AI OS — AI Cognitive Research | - | 200 | 200 | 404 |
| veridian-ai-os.vercel.app | 200 |  | VERIDIAN COGNITIVE AI OS — AI Cognitive Research | - | 200 | 200 | 404 |
| projexa-smoky.vercel.app | 200 |  | PROJEXA — Construction Intelligence AI OS | 0.2.2 (2026-12-01T17:36) | 200 | 200 | 200 |

## 5. Every page found, site by site
Flags: coming_soon = page says "Coming soon"; rupee = rupee/Rs/INR wording (shown only for the US-wording sites hoa, bingo, voterlist). Legal links: T = a link to terms found, P = a link to privacy found. "DEAD" = the redirect ends in a 404 page.

#### home.corporatetambola.com  (9 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Games / Online games for company events |  | Ty Py |
| /games | 200 | The games / Corporate Games |  | Ty Py |
| /how-it-works | 200 | How it works / Corporate Games |  | Ty Py |
| /for-hr | 200 | For HR teams / Corporate Games |  | Ty Py |
| /privacy | 200 | Data and privacy / Corporate Games |  | Ty Py |
| /contact | 200 | Contact / Corporate Games |  | Ty Py |
| /pricing | 200 | Prices and credit packs / Corporate Games |  | Ty Py |
| /changes | 200 | What’s new / Corporate Games |  | Ty Py |

#### console.corporatetambola.com  (3 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Games console: set up and run your team game |  | T- P- |
| /games/ | 200 | Games for your team: Tambola, Bingo and Lucky Draw |  | T- P- |
| /changes | 200 | What's new in the Corporate Games console |  | T- P- |

#### housie.corporatetambola.com  (41 fetched; 19 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Tambola / Online Housie game for companies in India |  | Ty Py |
| /zc?demo=1 | 200 | Organizer console / Corporate Tambola |  | T- P- |
| /organizer-guide | 200 | Organizer guide / Corporate Tambola |  | Ty Py |
| /partner | 200 | Refer & Earn / Corporate Tambola |  | Ty Py |
| /demo | 200 | Video / Corporate Tambola |  | T- P- |
| /legal | 200 | Terms and Conditions / Corporate Tambola |  | Ty Py |
| /ai-prompt | 200 | Set up your game with ChatGPT, Gemini or Claude / Corporate Ta |  | Ty Py |
| /pricing | 200 | Pricing / Corporate Tambola |  | Ty Py |
| /terms | 200 | Terms, Policies and Game Rules / Corporate Tambola |  | Ty Py |
| /legal-position | 200 | Acceptable use and Legal Disclaimer / Corporate Tambola |  | Ty Py |
| /privacy | 200 | Privacy and Data / Corporate Tambola |  | Ty Py |
| /subprocessors | 200 | Companies that help run the service / Corporate Tambola |  | Ty Py |
| /refund-policy | 200 | Payments and Credit / Corporate Tambola |  | Ty Py |
| /dpa | 200 | Companies that help run the service / Corporate Tambola |  | Ty Py |
| /about | 200 | About / Corporate Tambola |  | Ty Py |
| /contact | 200 | Contact us / Corporate Tambola |  | Ty Py |
| / | 200 | Corporate Tambola / Online Housie game for companies in India |  | Ty Py |
| /zc?flow=old | 200 | Organizer console / Corporate Tambola |  | T- P- |
| /fair | 200 | How we keep it fair / Corporate Tambola |  | T- P- |
| /helpdesk | 200 | Help Desk: prepare games for Organizers / Corporate Tambola |  | Ty Py |
| /partner-terms | 200 | Partner terms / Corporate Tambola |  | Ty Py |

#### bingo.corporatetambola.com  (27 fetched; 5 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Bingo / Online games for company events |  | Ty Py |
| /how-it-works | 200 | How Corporate Bingo works / Corporate Bingo |  | Ty Py |
| /zc?demo=1 | 200 | Organizer console / Corporate Bingo |  | T- P- |
| /guide | 200 | Organizer guide / Corporate Bingo | rupee | Ty Py |
| /brochure | 200 | Brochure / Corporate Bingo |  | Ty Py |
| /partner | 200 | Refer & Earn / Corporate Bingo | rupee | Ty Py |
| /pricing | 200 | Pricing / Corporate Bingo | rupee | Ty Py |
| /terms | 301 -> home.corporatetambola.com/terms#terms | DEAD: target answers 404 | | |
| /privacy | 301 -> home.corporatetambola.com/terms#privacy | DEAD: target answers 404 | | |
| /subprocessors | 301 -> home.corporatetambola.com/terms#processors | DEAD: target answers 404 | | |
| /dpa | 301 -> home.corporatetambola.com/terms#processors | DEAD: target answers 404 | | |
| /refund-policy | 301 -> home.corporatetambola.com/terms#payments | DEAD: target answers 404 | | |
| /legal-position | 301 -> home.corporatetambola.com/terms#acceptable-use | DEAD: target answers 404 | | |
| /about | 200 | About / Corporate Bingo |  | Ty Py |
| /contact | 200 | Contact us / Corporate Bingo |  | Ty Py |
| /helpdesk | 200 | Help Desk: prepare games for Organizers / Corporate Bingo |  | Ty Py |
| /privacy.html | 301 -> home.corporatetambola.com/terms#privacy | DEAD: target answers 404 | | |
| /partner-terms.html | 301 -> home.corporatetambola.com/terms#terms | DEAD: target answers 404 | | |
| /refund-policy.html | 301 -> home.corporatetambola.com/terms#payments | DEAD: target answers 404 | | |
| /terms.html | 301 -> home.corporatetambola.com/terms#terms | DEAD: target answers 404 | | |
| /legal.html | 301 -> home.corporatetambola.com/terms#terms | DEAD: target answers 404 | | |

#### luckydraw.corporatetambola.com  (29 fetched; 10 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Lucky Draw / Online games for company events |  | Ty Py |
| /how-it-works | 200 | How Corporate Lucky Draw works / Corporate Lucky Draw |  | Ty Py |
| /zc?demo=1 | 200 | Organizer console / Corporate Lucky Draw |  | T- P- |
| /guide | 200 | Organizer guide / Corporate Lucky Draw |  | Ty Py |
| /brochure | 200 | Brochure / Corporate Lucky Draw |  | Ty Py |
| /partner | 200 | Refer & Earn / Corporate Lucky Draw |  | Ty Py |
| /pricing | 200 | Pricing / Corporate Lucky Draw |  | Ty Py |
| /terms | 200 | Terms, Policies and Game Rules / Corporate Lucky Draw |  | Ty Py |
| /privacy | 200 | Privacy and Data / Corporate Lucky Draw |  | Ty Py |
| /subprocessors | 200 | Companies that help run the service / Corporate Lucky Draw |  | Ty Py |
| /dpa | 200 | Companies that help run the service / Corporate Lucky Draw |  | Ty Py |
| /refund-policy | 200 | Payments and Credit / Corporate Lucky Draw |  | Ty Py |
| /legal-position | 200 | Acceptable use and Legal Disclaimer / Corporate Lucky Draw |  | Ty Py |
| /about | 200 | About / Corporate Lucky Draw |  | Ty Py |
| /contact | 200 | Contact / Corporate Lucky Draw |  | Ty Py |
| /helpdesk | 200 | Help Desk: prepare games for Organizers / Corporate Lucky Draw |  | Ty Py |
| /partner-terms | 200 | Partner terms / Corporate Lucky Draw |  | Ty Py |
| /legal | 200 | Terms and Conditions / Corporate Lucky Draw |  | Ty Py |

#### tictactoe.corporatetambola.com  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Tic Tac Toe / Coming soon | coming_soon | T- P- |

#### snakes.corporatetambola.com  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Snakes and Ladders / Coming soon | coming_soon | T- P- |

#### luck.corporatetambola.com  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Luck by Chance / Coming soon | coming_soon | T- P- |

#### hoa.townhall-records.com  (12 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Townhall Records / Voter list, quorum, meetings and board elec |  | Ty Py |
| /how-it-works | 200 | How it works / Townhall Records for HOAs |  | Ty Py |
| /for-hoa-boards | 200 | For HOA boards / Townhall Records |  | Ty Py |
| /pricing | 200 | Pricing in US dollars / Townhall Records for HOAs |  | Ty Py |
| /contact | 200 | Talk to us / Townhall Records for HOAs |  | Ty Py |
| /voter-list | 200 | Voter List / Townhall Records for HOAs |  | Ty Py |
| /attendance | 200 | Attendance and Quorum / Townhall Records for HOAs |  | Ty Py |
| /meetings | 200 | Meetings / Townhall Records for HOAs |  | Ty Py |
| /elections | 200 | Elections / Townhall Records for HOAs |  | Ty Py |
| /privacy | 200 | Data and privacy / Townhall Records |  | Ty Py |
| /terms | 200 | Terms / Townhall Records |  | Ty Py |

#### voterlist.townhall-records.com  (2 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Voter List / Townhall Records |  | Ty P- |
| /terms/ | 200 | Terms and Conditions / Voter List / Townhall Records |  | Ty P- |

#### projects.projexa-ai.com  (3 fetched; 1 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | PROJEXA — Construction Intelligence AI OS |  | T- P- |
| /login | 200 | PROJEXA — Construction Intelligence AI OS |  | T- P- |

#### dpdp.veridian-aios.com  (15 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | VERIDIAN · VERy INDIAN — DPDP Compliance Management Software f |  | Ty Py |
| /ai-assistant/ | 200 | VERIDIAN · VERy INDIAN — Your DPDP AI Assistant |  | Ty Py |
| /partner/ | 200 | VERIDIAN · VERy INDIAN — Become a Sales Partner |  | Ty Py |
| /app/ | 200 | VERIDIAN DPDP |  | T- P- |
| /terms/ | 200 | Terms of Service — VERIDIAN DPDP |  | Ty Py |
| /pricing/ | 200 | Pricing — VERIDIAN DPDP |  | Ty Py |
| /about/ | 200 | VERIDIAN · VERy INDIAN — About VERIDIAN |  | Ty Py |
| /privacy/ | 200 | Privacy Notice — VERIDIAN DPDP |  | Ty Py |
| /disclaimer/ | 200 | Disclaimer — VERIDIAN DPDP |  | Ty Py |
| /refund/ | 200 | Cancellation and Refund Policy — VERIDIAN DPDP |  | Ty Py |
| /shipping/ | 200 | Delivery Policy — VERIDIAN DPDP |  | Ty Py |
| /contact/ | 200 | Contact Us — VERIDIAN DPDP |  | Ty Py |
| /subprocessors/ | 200 | Sub-processors — VERIDIAN DPDP |  | Ty Py |
| /dpdp-firm/ | 200 | VERIDIAN · VERy INDIAN — DPDP Act Compliance for CA, CS, Audit |  | Ty Py |
| /partner/terms/ | 200 | VERIDIAN · VERy INDIAN — Sales Partner terms |  | Ty Py |

#### app.veridian-aios.com  (15 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | VERIDIAN · VERy INDIAN — DPDP Compliance Management Software f |  | Ty Py |
| /ai-assistant/ | 200 | VERIDIAN · VERy INDIAN — Your DPDP AI Assistant |  | Ty Py |
| /partner/ | 200 | VERIDIAN · VERy INDIAN — Become a Sales Partner |  | Ty Py |
| /app/ | 200 | VERIDIAN DPDP |  | T- P- |
| /terms/ | 200 | Terms of Service — VERIDIAN DPDP |  | Ty Py |
| /pricing/ | 200 | Pricing — VERIDIAN DPDP |  | Ty Py |
| /about/ | 200 | VERIDIAN · VERy INDIAN — About VERIDIAN |  | Ty Py |
| /privacy/ | 200 | Privacy Notice — VERIDIAN DPDP |  | Ty Py |
| /disclaimer/ | 200 | Disclaimer — VERIDIAN DPDP |  | Ty Py |
| /refund/ | 200 | Cancellation and Refund Policy — VERIDIAN DPDP |  | Ty Py |
| /shipping/ | 200 | Delivery Policy — VERIDIAN DPDP |  | Ty Py |
| /contact/ | 200 | Contact Us — VERIDIAN DPDP |  | Ty Py |
| /subprocessors/ | 200 | Sub-processors — VERIDIAN DPDP |  | Ty Py |
| /dpdp-firm/ | 200 | VERIDIAN · VERy INDIAN — DPDP Act Compliance for CA, CS, Audit |  | Ty Py |
| /partner/terms/ | 200 | VERIDIAN · VERy INDIAN — Sales Partner terms |  | Ty Py |

#### startup.rajatsir.com  (5 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Rajat Sir / Startup Coach and Student Success Workshop |  | Ty Py |
| /pricing | 200 | Pricing: Rs 19,999 per startup / Rajat Sir, Startup Coach |  | Ty Py |
| /terms | 200 | Terms and Conditions / Rajat Sir, Startup Coach |  | Ty Py |
| /legal-position | 200 | Legal Position Statement / Rajat Sir, Startup Coach |  | Ty Py |
| /privacy | 200 | Privacy Notice / Rajat Sir, Startup Coach |  | Ty Py |

#### lucifertech.com  (3 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | LUCIFER Technologies / Small workflows for HR and Admin teams |  | Ty Py |
| /privacy | 200 | Privacy and unsubscribe / LUCIFER |  | Ty Py |
| /terms | 200 | Terms / LUCIFER |  | Ty Py |

#### www.lucifertech.com  (3 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | LUCIFER Technologies / Small workflows for HR and Admin teams |  | Ty Py |
| /privacy | 200 | Privacy and unsubscribe / LUCIFER |  | Ty Py |
| /terms | 200 | Terms / LUCIFER |  | Ty Py |

#### itservices-rajat-agarwal.pages.dev  (9 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | IT Services by Rajat Agarwal: 30 years of end-to-end software, |  | Ty Py |
| /about/ | 200 | About Us · IT Services by Rajat Agarwal |  | Ty Py |
| /paytest/ | 200 | Test a payment (Rs 1) · IT Services by Rajat Agarwal |  | Ty Py |
| /contact/ | 200 | Contact Us · IT Services by Rajat Agarwal |  | Ty Py |
| /terms/ | 200 | Terms and Conditions · IT Services by Rajat Agarwal |  | Ty Py |
| /privacy/ | 200 | Privacy Policy · IT Services by Rajat Agarwal |  | Ty Py |
| /refund/ | 200 | Cancellation and Refund Policy · IT Services by Rajat Agarwal |  | Ty Py |
| /shipping/ | 200 | Shipping and Delivery Policy · IT Services by Rajat Agarwal |  | Ty Py |
| /paytest/?from=ITS | 200 | Test a payment (Rs 1) · IT Services by Rajat Agarwal |  | Ty Py |

#### rajat-agarwal-startup-coach.pages.dev  (5 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Rajat Sir / Startup Coach and Student Success Workshop |  | Ty Py |
| /pricing | 200 | Pricing: Rs 19,999 per startup / Rajat Sir, Startup Coach |  | Ty Py |
| /terms | 200 | Terms and Conditions / Rajat Sir, Startup Coach |  | Ty Py |
| /legal-position | 200 | Legal Position Statement / Rajat Sir, Startup Coach |  | Ty Py |
| /privacy | 200 | Privacy Notice / Rajat Sir, Startup Coach |  | Ty Py |

#### moneypenny.pages.dev  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Connect with Moneypenny / The Financial Diplomat |  | T- P- |

#### mom-app.pages.dev  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | AI 復健整合系統 (模組化版) |  | T- P- |

#### voter-list.pages.dev  (2 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Voter List / Townhall Records |  | Ty P- |
| /terms/ | 200 | Terms and Conditions / Voter List / Townhall Records |  | Ty P- |

#### proof-forge.pages.dev  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Proof Forge: Step 1, Your ₹1 cycle |  | T- P- |

#### vedaadvisors.pages.dev  (1 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | VEDA ADVISORS / Business Consulting for Growth, Funding and Sc |  | T- P- |

#### corporate-console.pages.dev  (3 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | Corporate Games console: set up and run your team game |  | T- P- |
| /games/ | 200 | Games for your team: Tambola, Bingo and Lucky Draw |  | T- P- |
| /changes | 200 | What's new in the Corporate Games console |  | T- P- |

#### veridian-compliance-ai.vercel.app  (18 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /join-us | 200 | Join Us — VERIDIAN AI |  | T- P- |
| /contact | 200 | Contact Us — VERIDIAN AI |  | T- P- |
| /office | 200 | VERIDIAN OFFICE AI OS — Your Complete Business, Run by Your AI |  | Ty Py |
| /the-firm | 200 | THE FIRM AI OS — Practice Management for CA, CS, Legal & Audit |  | Ty Py |
| /veri-fm-cs | 200 | VERI FM & CS AI OS — Facilities Management, Built for Ground S |  | Ty Py |
| /forge | 200 | FORGE — Custom AI Systems, Engineered to Order / VERIDIAN |  | Ty Py |
| /terms | 200 | Terms & Conditions — VERIDIAN AI OS |  | Ty Py |
| /privacy | 200 | Privacy Policy — VERIDIAN AI OS |  | Ty Py |
| /data-policy | 200 | Data Policy — VERIDIAN AI OS |  | Ty Py |
| /disclaimer | 200 | Disclaimer — VERIDIAN AI OS |  | Ty Py |
| /pricing | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | T- P- |
| /login | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | T- P- |
| /?from=office | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /signup | 200 | Sign up — VERIDIAN AI |  | T- P- |
| /?from=the-firm | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /?from=veri-fm-cs | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /?from=forge | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |

#### veridian-ai-os.vercel.app  (18 fetched; 0 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /join-us | 200 | Join Us — VERIDIAN AI |  | T- P- |
| /contact | 200 | Contact Us — VERIDIAN AI |  | T- P- |
| /office | 200 | VERIDIAN OFFICE AI OS — Your Complete Business, Run by Your AI |  | Ty Py |
| /the-firm | 200 | THE FIRM AI OS — Practice Management for CA, CS, Legal & Audit |  | Ty Py |
| /veri-fm-cs | 200 | VERI FM & CS AI OS — Facilities Management, Built for Ground S |  | Ty Py |
| /forge | 200 | FORGE — Custom AI Systems, Engineered to Order / VERIDIAN |  | Ty Py |
| /terms | 200 | Terms & Conditions — VERIDIAN AI OS |  | Ty Py |
| /privacy | 200 | Privacy Policy — VERIDIAN AI OS |  | Ty Py |
| /data-policy | 200 | Data Policy — VERIDIAN AI OS |  | Ty Py |
| /disclaimer | 200 | Disclaimer — VERIDIAN AI OS |  | Ty Py |
| /pricing | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | T- P- |
| /login | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | T- P- |
| /?from=office | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /signup | 200 | Sign up — VERIDIAN AI |  | T- P- |
| /?from=the-firm | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /?from=veri-fm-cs | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |
| /?from=forge | 200 | VERIDIAN COGNITIVE AI OS — AI Cognitive Research |  | Ty Py |

#### projexa-smoky.vercel.app  (3 fetched; 1 harmless redirect hops folded)

| page | status | title | flags | legal links |
|---|---|---|---|---|
| / | 200 | PROJEXA — Construction Intelligence AI OS |  | T- P- |
| /login | 200 | PROJEXA — Construction Intelligence AI OS |  | T- P- |

## 6. Addresses that did not answer (kept separate as asked)

| address | result | meaning |
|---|---|---|
| tambola.corporatetambola.com | DNS fail | never existed; the real name is housie. (registry already says "pick one word") |
| voter-list.townhall-records.com | DNS fail | hyphen name used by ops-register; live host is voterlist. |
| attendance., meetings., elections., mom., helpdesk.townhall-records.com | DNS fail | Townhall products not given addresses yet (plan point P11) |
| mom.veridian-aios.com, api.veridian-aios.com | DNS fail | named in repos, never set up |
| moneypennychat.pages.dev, moneypennycredits.pages.dev, partnercircle.pages.dev, partner-circle.pages.dev, townhall-records.pages.dev | DNS fail | not deployed under these names; chat is a Worker (address unknown), credits sit inside the moneypenny site |
| lalkitabhorary.com, www.lalkitabhorary.com | connection refused | A record is 127.0.0.1: no website yet |
| vedaadvisors.com | timed out | Wix-hosted domain, not renewed here |
| mom., facilities., helpdesk.projexa-ai.com | 404 on every path | host exists, nothing deployed |

## 7. Not checked (and why)
- Worker addresses (moneypenny-chat, corporate-push, games-ai-gateway, api-hub): none known in any of the five places searched; no address found to test.
- Pages behind a login (console after sign-in, PROJEXA app, DPDP app, daily-marketing dashboard): no sign-in was made.
- External links on pages; mail addresses; images/fonts.
- A real Moneypenny chat widget cannot be proven absent on pages behind login.
