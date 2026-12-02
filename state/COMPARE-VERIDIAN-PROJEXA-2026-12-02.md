# COMPARE: VERIDIAN (DPDP) and PROJEXA against the Tambola Standard, 2 Dec 2026

Read-only check. Standard = `TAMBOLA-STANDARD-2026-12-02.md` (99 rules, 8 topics). Live sites fetched 2 Dec 2026 about 11:00 IST with curl (files kept in `C:\ct\state-read\cmp\d\` and `...\p\`; CSS/JS bundles in `...\assets\`). No login, no form, no payment, nothing changed.

| Site | Live version | Pages fetched |
|---|---|---|
| VERIDIAN = https://dpdp.veridian-aios.com (DPDP, Indian CA/CS/audit/law firms) | 0.2.1 (version.json) | 20 URLs, all 200: / /dpdp-firm/ /about/ /ai-assistant/ /partner/ /partner/terms/ /pricing/ /terms/ /privacy/ /disclaimer/ /refund/ /shipping/ /contact/ /subprocessors/ /app/ (shell only) /version.json /robots.txt /sitemap.xml /llms.txt /manifest.webmanifest; plus /offline 200, bad URL gives a branded 404 |
| PROJEXA = https://projects.projexa-ai.com (UAE construction) | 0.2.2 (version.json) | / /how-it-works /login /version.json /robots.txt /sitemap.xml /llms.txt /manifest.webmanifest = 200. /pricing /terms /privacy /refund /contact /about /signup /forgot-password = 307 to /login (pages do not exist) |

Answer key: **Y** = YES, **N** = NO, **NA** = not applicable (reason given), **U** = UNCHECKED (needs a browser/login/owner; reason given).
How the 99 rules were adapted: game-only rules (tickets, game link, family ID, claim time, prizes, fairness draw, pay link per game, console hand-off) = NA. Game wording rules were applied to each product's own audience: DPDP = Indian CA/CS/audit/law firms (rupee, British spelling); PROJEXA = UAE construction firms (AED). "Console" rules were read as "the product's own sign-in/app".

## 0. Counts per topic (rules in topic: Words 16, Flow 13, Console 11, UI/UX 14, Legal 13, English 10, Chat 10, Credits 12 = 99)

| Topic | VERIDIAN Y / N / NA / U | PROJEXA Y / N / NA / U |
|---|---|---|
| 1 Words (16) | 4 / 9 / 3 / 0 | 6 / 7 / 2 / 1 |
| 2 Flow (13) | 2 / 4 / 6 / 1 | 2 / 5 / 6 / 0 |
| 3 Console (11) | 1 / 5 / 5 / 0 | 2 / 1 / 5 / 3 |
| 4 UI/UX (14) | 2 / 5 / 1 / 6 | 4 / 4 / 1 / 5 |
| 5 Legal (13) | 9 / 4 / 0 / 0 | 2 / 9 / 1 / 1 |
| 6 English (10) | 4 / 4 / 2 / 0 | 4 / 4 / 2 / 0 |
| 7 Moneypenny Chat (10) | 1 / 2 / 2 / 5 | 1 / 3 / 2 / 4 |
| 8 Moneypenny Credits (12) | 1 / 5 / 3 / 3 | 0 / 8 / 4 / 0 |
| **TOTAL (99)** | **24 Y / 38 N / 22 NA / 15 U** | **21 Y / 41 N / 23 NA / 14 U** |

Of the rules that apply (99 minus NA): VERIDIAN passes 24 of 77 (31%), PROJEXA passes 21 of 76 (28%). Nothing here is "Proven" (no journey walked). VERIDIAN's strength = legal page set; PROJEXA's strength = clean sign-in and no tick boxes, but it has no legal pages, no seller, no payment.

Owner calls that decide several answers (BOSS must ask once; I did not guess): X1 "we/our/us" allowed or not (20 Nov billing line and 23 Nov retention line use "we", 29 Oct says never); X4 "Rs" or rupee sign; D-ADDR = the standard says "no address, city, state" but Indian e-commerce rules and Razorpay merchant checks normally want the seller address; P-REFUND = standard says "no money back, credit 365 days" but PROJEXA's own page promises "100% money back on day 60".

---
## 1. WORDS

### 1a VERIDIAN
| ID | Ans | Evidence (live text) |
|---|---|---|
| W1 kind words, no blunt "We do not" | N | /dpdp-firm/ block "We do not: Touch your systems, Keep your documents, Give legal advice, Certify you..., Promise that nobody will be fined"; FAQ "No. We do not connect..."; /refund/ "We do not refund for a change of mind"; /terms/ "IF YOU DO NOT AGREE, DO NOT USE THE SERVICE" |
| W2 no we/our/us | N | counts of we/our/us: home 7, /dpdp-firm/ 26, /pricing/ 14, /partner/ 29, /contact/ 13, /disclaimer/ 19; footer "We are not a law firm..." on every page |
| W3 no erase | NA | "erase/erasure" is the DPDP Act's own word (right to erasure, /contact/ "To see, correct or erase your personal data"; in-app status "Erased"). Keep; not a games word |
| W4 no "engagement/private" | Y | 0 "engagement"; "private" appears only for the AI work link ("private, time-limited link") |
| W5 no violation/penalty/banned/must/fraud... | N | home FAQ "No penalty order has been issued"; /disclaimer/ penalty, fraud; /terms/ "you must not"; /partner/terms "Do not invent..." (legal pages: owner/lawyer call; marketing pages are the fix target) |
| W6 money with the rupee sign, never "Rs" | N | 0 rupee signs on the site; "Rs 99, Rs 999, Rs 50, Rs 5,994, Rs 500, Rs 1" on home, /dpdp-firm/, /pricing/, /partner/, /partner/terms/; app code `Rs ${...}` (owner call X4) |
| W7 one product name on every title | N | titles say "VERIDIAN · VERy INDIAN" (home), "VERIDIAN DPDP" (legal pages), "DPDP Act Compliance..." (firm page); two spellings of the name, plus "VERy INDIAN" play |
| W8 one free offer line | N | "Start free" + "Rs 99 for your first 3 months" (/dpdp-firm/) + "Some features are free" (/pricing/) + "Free trial -- N days left" (app) + "Free AI assistant"; no single stated allowance |
| W9 no size boast | Y | no "100,000"/"thousands of firms"; pricing examples up to 1,000 clients are price rows, not claims |
| W10 identifier wording | NA | no game ID; sign-in is e-mail |
| W11 trust line exact and true | N | home "an uneditable record, held by a third party for 10 years" - /privacy/ gives no 10-year hold (account ends: export 30 days, then delete or de-identify). Unsupported claim |
| W12 no "100% secure/certified/major companies" | Y | 0 hits; page says "Not a certifier... No DPDP certification exists in India" (true). Small risk: "Safe online payment through Razorpay" |
| W13 payee text, no address/city/state/personal mail | N | /pricing/, /contact/, /terms/, /disclaimer/ print "B-1105, Shipra Krishna Vista, Indirapuram, Ghaziabad, Uttar Pradesh, 201014" and a personal Gmail address (see owner call D-ADDR). Payee text itself is right: "IT Services by Rajat Agarwal ... Razorpay" |
| W14 prizes line | NA | no prizes |
| W15 data line true, no "no data taken" | Y | "We keep no compliance documents" is backed by the fingerprint explanation; /privacy/ gives periods (90 days, 365 days, 24 months, 30 days) |
| W16 short sentences, short buttons | N | /pricing/ has 5 sentences over 25 words (longest 59: the plan row); /dpdp-firm/ 6 (49-word price line); buttons are fine ("Start free", "Sign in") |

### 1b PROJEXA
| ID | Ans | Evidence |
|---|---|---|
| W1 | N | "We're engineers, not a sales team. We won't sweet-talk you into a demo"; "Paid, not free - serious firms only"; "We won't hand you a fabricated statistic" |
| W2 | N | home 10 hits (We're, We won't, We figure out, Tell us); /login "we will send you a 6-digit code" |
| W3 | Y | 0 hits |
| W4 | Y | 0 hits |
| W5 | N | "Idle crews, penalties" and "penalty risk AED 40k" (construction terms; low severity) |
| W6 | Y | AED used for UAE figures (Villa 12 example); no "Rs". Minor: "USD 100" instead of "US$ 100" |
| W7 | Y | one name "PROJEXA - Construction Intelligence AI OS" on / /how-it-works /login |
| W8 | N | nav item "Free AI assistant that does all your work" vs section "Paid, not free"; "No card today. Paid from Day 31" |
| W9 | Y | no people-count boast (but see W12) |
| W10 | NA | no ID rule |
| W11 | U | claims "runs on the person's own laptop", "no AI can change the software" (/llms.txt) cannot be verified without the app |
| W12 | N | "Free AI assistant that does all your work"; "It pays for itself"; "10x Coordination, 5x Productivity, 2x Savings"; "100% money back on day 60"; "90% of rework" (marked "industry estimate") |
| W13 | N | no seller, payee or company named anywhere; footer "2026 PROJEXA" only |
| W14 | NA | no prizes |
| W15 | N | no data/retention line anywhere (no privacy page) |
| W16 | Y | 5 of 219 sentences over 25 words (longest 40); buttons short ("Log in", "Send me a code") |

---
## 2. FLOW

### 2a VERIDIAN
| ID | Ans | Evidence |
|---|---|---|
| F1 one e-mail sign-in, no password | Y | home "Sign in with an e-mail. No password."; every "Sign in" goes to /app/ (journey not walked) |
| F2 every Create/Free/Log-in button to the one sign-in | Y | Start free -> /app/?edition=firm; Sign in, Get your free AI assistant -> /app/. Fault: "Become a partner firm" goes to /partner/ which is the Sales Partner (commission) page |
| F3 one game link | NA | no games |
| F4 ID one field | NA | |
| F5 family invite | NA | |
| F6 free offer one clear limit | N | free list-building + Rs 99/3 months (up to 10 clients) + free AI link + "free trial N days left" = four statements |
| F7 paid starts after payment; unused money kept as credit | N | /refund/: "Fees already paid ... are not refunded" (no 365-day credit) |
| F8 tickets | NA | |
| F9 claim time | NA | |
| F10 only live products offered, no hidden products | N | every page footer lists Tambola, Bingo, Tic Tac Toe, Snakes and Ladders, Luck by Chance, Startup Coach on old pages.dev hosts (corporate-tambola.pages.dev ...) and "All games" |
| F11 retention stated the same everywhere | N | home "10 years" vs /privacy/ "export 30 days then delete"; privacy periods differ from the standard (not games) |
| F12 pay last step, never leave the product | U | app code: "Razorpay's window opens, you pay, and everything opens again" but also "You go to Razorpay's own page to pay"; not walked |
| F13 tab reads own key | NA | |

### 2b PROJEXA
| ID | Ans | Evidence |
|---|---|---|
| F1 | Y | /login = e-mail + 6-digit code; /signup, /forgot-password, /reset-password all 307 to /login |
| F2 | N | "Start the 30-Day Proof" -> #proof (same page); "Start the 30-day proof" and nav "Free AI assistant..." -> #contact (enquiry form). Only "Log in"/"Sign up" reach sign-in. No trial start step |
| F3-F5, F8, F9, F13 | NA | game rules |
| F6 | N | "30-Day Proof: paid, not free" - no free try, no stated free limit; no way to start it |
| F7 | N | no payment step exists; "refund in full" promised with nothing to refund from |
| F10 | Y | no cross-links to other products |
| F11 | N | no retention text anywhere |
| F12 | N | no pay step at all |

---
## 3. CONSOLE (read as: the product's own sign-in and app)

### 3a VERIDIAN
| ID | Ans | Evidence |
|---|---|---|
| C1 voice "you", no I/my/me | N | app bundle: "I have read the Sales Partner terms... and I accept them", "I am a practising CA / CS", "Let my AI also make small updates for me" |
| C2 no jargon | N | app text "adding a NOTE, changing when a control is due (SET_DUE)"; "fingerprint"; "token" in /ai/{token} |
| C3-C6 | NA | game console rules |
| C7 hide what is not offered | N | footer shows five retired games and "Startup Coach"; (organisation door is correctly hidden: /dpdp-institution/ 302 to /partner/) |
| C8 /api/status/health and capabilities | N | /api/health, /api/status/health, /api/me 404/none; only /version.json (200) exists |
| C9 no tick box on sign-in | Y | sign-in text is only "By continuing you accept the Terms of Service" (link); no box found at sign-in. (Boxes elsewhere in the app: see L2) |
| C10 product never touches Razorpay/card | N | app code handles `razorpay_order_id / payment_id / signature`; edge function dpdp-pay; footer link to the Rs 1 pay test |
| C11 only live products in header | NA | covered by F10 |

### 3b PROJEXA
| ID | Ans | Evidence |
|---|---|---|
| C1, C2 | U | signed-in app not reachable without a code |
| C3-C6, C11 | NA | |
| C7 | U | home lists 38 modules; not verifiable live |
| C8 | N | /api/health, /api/status/health 404; version.json only |
| C9 | Y | /login has only an e-mail box and "Send me a code"; contact form has no tick box |
| C10 | Y | no payment/Razorpay code in the repo (grep, state note); trivially true |

---
## 4. UI / UX

### 4a VERIDIAN
| ID | Ans | Evidence |
|---|---|---|
| U1 brand tokens/fonts | N | site CSS navy x9, saffron x3 but no heading serif font (Inter only); PWA manifest theme #3B3FB6 (indigo) differs from CSS navy |
| U2 AA contrast | U | needs browser measurement |
| U3 44 px taps | U | only 2 height rules of 44/48 px in site CSS; not measured |
| U4 viewport/phone/PWA | Y | viewport tag on every page; manifest with 4 PNG icons; /sw.js 200; /offline 200 (308 trailing-slash redirect, then 200). 320 px not tested; /favicon.ico 404 (a link-rel icon exists) |
| U5 plain, colourful, reduced motion | U | reduced-motion rule in the app CSS (1) but 0 in the marketing CSS; not seen in a browser |
| U6 same short top menu everywhere | N | marketing header (Free AI assistant, Sales Partner, Sign in) vs legal header (Terms, Privacy, ... Home) - no "Sign in/Start free" on /pricing/ or legal pages |
| U7 footer "Version X.Y.Z, released date" + /changes | N | no version text in any footer (0 matches for 0.2.1 in HTML); /changes and /changelog 404 |
| U8 one plain sentence per state | U | app screens not walked |
| U9 polite error with way out | Y | bad URL = branded "This page does not exist ... Nothing is wrong with your account or your data" + 5 links |
| U10 double-click safe, confirm | U | buttons show "Saving..." (disabled state) in code; not exercised |
| U11 private/hidden not indexed or shown | N | /app/ is noindex (good) but hidden games shown in the footer |
| U12 rules row | NA | |
| U13 language dropdown top right + "139" mark top centre | N | 0 language selector, 0 "139" on any page |
| U14 same look across products | U | no brand-kit checksum evidence for DPDP |

### 4b PROJEXA
| ID | Ans | Evidence |
|---|---|---|
| U1 | Y | CSS has DM Serif x9, Inter x92, navy x25, saffron x5; manifest theme #1C2B3A, background #FFFDF9 (Veridian token set) |
| U2, U3, U8, U10, U14 | U | browser/login needed |
| U4 | Y | viewport tag; manifest; /sw.js 200; /local offline page 200. Weak: manifest has only an SVG icon, /favicon.ico 404, no /offline.html |
| U5 | Y | colourful marketing page with a plain story ("You tell it. AI completes it. You decide."); reduced-motion rules in CSS (2) |
| U6 | N | top menu = 8 in-page anchors (AI System, It pays for itself, AI Coordination, Modules, VERI, Value, Who Built This, Free AI assistant) + Log in: too many, and one item is a mislabel |
| U7 | N | footer "2026 PROJEXA. Built on PROJEXA AI OS."; no version; /changes sends visitors to /login |
| U9 | N | the repo has not-found.tsx but unknown paths 307 to /login (no 404 page for visitors); /api/email/test answers 500 with empty body |
| U11 | Y | /share/, /shared/, /invite/ pages carry noindex (0.2.2). Gap: the two token API routes send no X-Robots-Tag |
| U12 | NA | |
| U13 | N | 0 language selector, 0 "139" |

---
## 5. TERMS / LEGAL

### 5a VERIDIAN
| ID | Ans | Evidence |
|---|---|---|
| L1 one common legal set linked everywhere | Y | Terms, Privacy, Disclaimer, Pricing, Cancellation & Refund, Delivery, Contact, Sub-processors in every footer, all 200 |
| L2 no tick box / I agree / Accept | N | app: "I have read the Sales Partner terms, version X, and I accept them" box that switches the button on (SalesPartner.tsx); control "not applicable" screen has "I understand it is recorded... can't be undone" box; /terms/ says "by ticking a box or clicking a button"; /partner/ says "accept them" |
| L3 terms only as a plain link | Y | home "By continuing you accept the Terms of Service" (text link, no box) |
| L4 no address/city/state/review-pending | N | full Ghaziabad address and a personal Gmail on /pricing/, /contact/, /terms/, /disclaimer/ (owner call D-ADDR) |
| L5 same retention everywhere | N | home "10 years" vs /privacy/ periods |
| L6 refund = credit 365 days, no money back | N | /refund/: not refunded except double/mistaken payment, written agreement, law; 7 working days to start |
| L7 seller IT Services by Rajat Agarwal, payee Razorpay, GST not applicable | Y | /pricing/, /contact/: "Not registered for GST. GST is not charged"; "Razorpay account of IT Services by Rajat Agarwal" |
| L8 Grievance Officer Rajat Agarwal, brand mailbox, subject Grievance | Y | /contact/ and footer: dpdp@veridian-aios.com (subject: Grievance) |
| L9 sub-processors page | Y | /subprocessors/ lists Supabase, Cloudflare, Resend, Razorpay, Google mailbox, with regions (no separate DPA page) |
| L10 first-party storage, GPC/DNT honoured | Y | /privacy/: "Do Not Track or Global Privacy Control is not measured"; no cookie on the first-party tracker; Cloudflare Web Analytics disclosed |
| L11 "designed to follow..." never "certified" | Y | "does not certify... No DPDP certification exists in India" on every page |
| L12 legal English only | Y | lang en-IN |
| L13 ownership line + cross-links | Y | footer "(c) 2026 IT SERVICES BY RAJAT AGARWAL" and cross-links (but to dead old hosts: see F10) |

### 5b PROJEXA
| ID | Ans | Evidence |
|---|---|---|
| L1 | N | no terms, privacy, refund, pricing, contact or about page (all 307 to /login) |
| L2 | Y | no tick box anywhere |
| L3 | N | no terms link at sign-in or under any button |
| L4 | Y | no address printed (because nothing is printed) |
| L5 | N | no retention text |
| L6 | N | page promises "100% money back on day 60" and "refunded in full"; no policy text behind it |
| L7 | N | no seller, no payee, no GST/VAT line (only "excl. 5% VAT" in the price box) |
| L8 | N | no grievance/contact officer; contact only via the "Talk to an Engineer" form |
| L9 | N | no sub-processors page (login uses Supabase; mail; hosting on Vercel - none disclosed) |
| L10 | U | cannot verify storage/cookies without a privacy text and browser |
| L11 | N | no privacy claim exists |
| L12 | NA | no legal papers exist |
| L13 | N | "2026 PROJEXA" only, no owner name |

---
## 6. ENGLISH

| ID | VERIDIAN | PROJEXA |
|---|---|---|
| E1 English default, legal English only | Y (lang en-IN) | Y (lang en) |
| E2 simple, short, no slang | N: sentences of 59, 49, 44 words on /pricing/ and /dpdp-firm/; "hygiene", "controls" jargon in the home page | N: idioms "sweet-talk", "bleeding time and money", "a Friday surprise", "Customised, free" |
| E3 ordinals correct | Y (no ordinals found) | Y (none found) |
| E4 language dropdown top right | N (none) | N (none) |
| E5 crawlers get English plain URL | Y (en-IN, no other languages) | Y (en) |
| E6 machine translation is draft | NA (no translations) | NA |
| E7 one word for one thing | N: "Partner" = firm AND Sales Partner (button "Become a partner firm" opens the commission page); "Accountant Partner" | N: "VERI" vs "Free AI assistant" for the same thing; "Proof" vs "pilot" |
| E8 market currency | N: "Rs", not the rupee sign | N: "USD 100 per project per month" next to "AED 365 billed quarterly" (AED 365 is about US$100, so the two lines disagree) |
| E9 market time zone | NA (no times shown) | NA |
| E10 one spelling per market | Y (British: organisation, consistent for India) | Y (British: Customised, consistent for UAE). No owner rule exists yet |

---
## 7. MONEYPENNY CHAT

| ID | VERIDIAN | PROJEXA |
|---|---|---|
| MC1 API only, no own chat code | Y (only an empty `MoneypennyChatMount`/data-moneypenny-product in the app bundle) | Y (no chat code; trivial) |
| MC2 exactly 3 options | N (no chat visible; /mpc/widget.js 404) | N (no chat; /mpc/widget.js 404) |
| MC3 Help from stored answers, AI off | N (nothing installed) | N |
| MC4 mounted only on organizer-type screens by one script tag, flag off | U (mount exists but renders nothing; screens not walked) | N (no mount, no script tag) |
| MC5 consent, DNT/GPC, no typed text stored | U (widget absent) | U |
| MC6 answers kind, payee named, prices from one list | U | U |
| MC7 never promises refund/price | U | U |
| MC8 product tag + ticket + e-mail confirmation | U | U |
| MC9 LUCIFER address not used | NA | NA |
| MC10 chat after the credit price screen | NA | NA |
Chat engine itself: worker https://moneypenny-chat.raajat-agarwal.workers.dev answers 405 to GET (alive, dark). Two builds exist (v1 deployed dark, v2 branch unmerged): owner/BOSS must pick one before any embed.

---
## 8. MONEYPENNY CREDITS

| ID | VERIDIAN | PROJEXA |
|---|---|---|
| MY1 every payment through Moneypenny Credits, no side door | N: app has its own Razorpay order/verify code and edge function dpdp-pay; public Rs 1 test link in every footer | N: no payment built (price and refund are printed only) |
| MY2 chain product > console > Moneypenny > IT Services > Razorpay | N: product > dpdp-pay > central pay service > IT Services > Razorpay (Moneypenny layer missing) | N |
| MY3 product sees credits, not rupees | N: rupee prices shown everywhere | N: USD/AED prices |
| MY4 100 credits = US$1, quote, 2 h hold | N | N |
| MY5 exact price block | N | N |
| MY6 three cups | NA (subscription plans, owner to decide pack shape) | NA |
| MY7 invoice by IT Services, "GST is not applicable", 139 mark | U: "We issue a receipt for every payment"; invoice mail function exists; unproven; no 139 mark | N: no invoice for the subscription |
| MY8 one pay link per game | NA | NA |
| MY9 idempotency key, three books, daily tally | U (pay service side; not read) | N (no money call) |
| MY10 India rupees, others US$ | Y (INR only, India market) | N (USD and AED both shown, no stated rule) |
| MY11 money switch off until owner test | U (Gate G2 open; but a public Rs 1 test link exists) | NA (nothing to switch) |
| MY12 payee link into the organizer's account | NA | NA |

---
## 9. FIX LIST: VERIDIAN (dpdp.veridian-aios.com). Repo: FChecklist/compliance-tracker, folder `dpdp-app/` (local copy `C:\ct\dpdp-canon`). Shared footer is built from `dpdp-app/src/lib/public-surface.mjs` (test `src/lib/company-footer.test.ts`), then written into each page's `index.html`. Every fix = version bump (0.2.2), CHANGELOG entry, 2 independent audits.

| # | Page / file | Wrong text now | Right text |
|---|---|---|---|
| D1 | footer on every page (`public-surface.mjs`) | "Payments: Safe online payment through Razorpay. **Test a payment (Rs 1)**" linking to itservices-rajat-agarwal.pages.dev/paytest/ | Remove the test link. Keep: "Payments: online by IT Services by Rajat Agarwal (via Razorpay)." (owner decision G2 from the state note) |
| D2 | same footer | "More from us: All games, Tambola, Bingo, Tic Tac Toe, Snakes and Ladders, Luck by Chance, Startup Coach" (old corporate-*.pages.dev hosts) | Remove the whole block from a compliance product. If the owner wants one line: "Also from IT Services by Rajat Agarwal: Corporate Housie (Tambola), Bingo, Lucky Draw" linking to https://console.corporatetambola.com only |
| D3 | `src/components/SalesPartner.tsx` | tick box "I have read the Sales Partner terms, version X, and I accept them." (button disabled until ticked) | No box. Button "Join as a Sales Partner" with this line under it: "By joining, you follow the Sales Partner terms (version X)" (link). Keep recording version and date on the server. Also replace the box "This control really doesn't apply. I understand it is recorded..." by a plain button "Mark as not applicable" and the sentence "This is recorded in the History with your name and reason." |
| D4 | `data/veridian-facts.yaml` -> /pricing/, /contact/, /terms/, /disclaimer/ ("Who we are") | "B-1105, Shipra Krishna Vista, Indirapuram, Ghaziabad, Uttar Pradesh, 201014, India. E-mail rajatsiroffice@gmail.com" | "IT Services by Rajat Agarwal, India. E-mail dpdp@veridian-aios.com". OWNER CALL first: Indian rules and Razorpay checks normally need the seller address; if the owner keeps it, record the exception in the standard. Personal Gmail goes in either case |
| D5 | /, /dpdp-firm/, /pricing/, /partner/, /partner/terms/, app code `Pa()`/`G()` | "Rs 99", "Rs 999", "Rs 50", "Rs 5,994", "Rs 500" | "₹99", "₹999", "₹50", "₹5,994", "₹500" (owner call X4 first) |
| D6 | footer (`public-surface.mjs`) | no version | "Version 0.2.1, released 1 Dec 2026" linking to a new /changes page built from /version.json |
| D7 | / (home, "Why it matters") | "Prove it — with an uneditable record, held by a third party for 10 years, that outlasts the person who set it up." | "Prove it — with a dated record that is added to and never edited, and stays readable and exportable." (the 10-year claim is not in /privacy/; add it there only if true) |
| D8 | /dpdp-firm/ block "What we do, and where we stop" | "We do not: Touch your systems · Keep your documents · Give legal advice · Certify you as compliant · Promise that nobody will be fined" | "What stays with you: your systems, your documents and your own legal adviser. No DPDP certification exists in India, so VERIDIAN helps you do the work and keep the record." FAQ "Do you touch our systems? No. We do not connect..." -> "VERIDIAN works beside your systems. It needs no connection to your software or files; it records what you tell it." FAQ "Has anyone been fined yet? No penalty order has been issued..." -> "Which date matters? 13 May 2027, when the DPDP duties begin." |
| D9 | footer line on every page, home "Talk to a person" | "We are not a law firm and this is not legal advice. No DPDP certification exists in India and we do not offer one." / "Tell us about the firm or the practice. We will help, and answer in plain words." | "VERIDIAN is software, not a law firm, so it gives no legal advice. No DPDP certification exists in India." / "Tell the team about your firm or practice. The team will reply in plain words." (owner call X1; legal pages keep their text unless owner asks) |
| D10 | /dpdp-firm/ price line, /pricing/, app trial banner | "Start free and build your list. Rs 99 for your first 3 months (up to 10 clients), then Rs 999 a month with 10 clients included and Rs 50 for each further client, or half price by the year (effectively about Rs 499 a month, under Rs 50 per client per month for 10 clients)." (49 words) and app "Free trial -- N days left" | "Build your client list free. Try everything for ₹99 for 3 months (up to 10 clients). Then ₹999 a month, with 10 clients included and ₹50 for each extra client. Pay by the year and pay half." and app banner "Trial -- N days left" |
| D11 | home "Discover. Decide. Do." vs app "Identify, Classify, Prove" | two sets of steps | one set on both (owner decides which) |
| D12 | / button "Become a partner firm" | goes to /partner/ (Sales Partner commission page) | goes to /dpdp-firm/ or /app/?edition=firm; keep "Sales Partner" only for the commission page |
| D13 | /pricing/ and legal pages header | no "Start free" or "Sign in" | same header as home (Start free, Free AI assistant, Sales Partner, Sign in) |
| D14 | /refund/ top line | "Fees already paid for a period are not refunded, except where a payment was taken twice..." and "We do not refund for a change of mind" | "You can cancel any time and keep access to the end of the period you paid for. If a payment was taken twice or by mistake, it goes back to you in full." (policy unchanged; owner may add 365-day credit) |
| D15 | /terms/ top banner | "IF YOU DO NOT AGREE, DO NOT USE THE SERVICE." (capitals) | "If these Terms do not suit you, please do not use the Service." (lawyer-free text: owner signs) |
| D16 | site-wide header | no language selector, no "139" mark | add language dropdown top right and the "139" mark top centre (owner 27 Nov) |
| D17 | app + all pages | no Moneypenny Chat script | add the one script tag for Moneypenny Chat on signed-in screens only, flag off; owner picks chat build first |
| D18 | payments (app code, `dpdp-pay`) | own Razorpay code in the app | route through Moneypenny Credits when the owner decides G4; until then keep as is and say nothing else about payment |
| D19 | new `/api/status/health` | 404 | answer `{ok, version, go_live}` so monitors (red: "DPDP site health", "DPDP live smoke") can pass |
| D20 | app.veridian-aios.com | still serves 200 | 301 to dpdp.veridian-aios.com (owner Cloudflare act); home "Share VERIDIAN" link points at veridian-aios.com (apex 301) -> point at dpdp. |
| D21 | /pricing/ plan row | one 59-word sentence | split: "Includes 10 clients." / "Each extra client adds ₹50 a month (₹300 a year)." / "Counted on the actual number of clients." |
| D22 | /ai-assistant/ and others | "You sign in with your email. We send you a link." | "You sign in with your e-mail. A link arrives in your inbox." |

## 10. FIX LIST: PROJEXA (projects.projexa-ai.com). Repo: FChecklist/projexa (local `C:\ct\px-uae`). Landing page = `src/components/marketing/LandingPage.tsx` with text in `messages/en.json`; sign-in = `src/app/login/page.tsx`; icons = `src/app/manifest.ts`; routes guarded by `src/middleware.ts`. Vercel project (do not deploy by hand; merge flow only, owner G7).

| # | Page / file | Wrong text now | Right text |
|---|---|---|---|
| P1 | NEW public pages /terms /privacy /refund /pricing /contact (add to public-route list in `middleware.ts` and `public-routes-static.test.ts`) | pages do not exist (307 to /login) | create them from the common legal set used by VERIDIAN, with seller and governing law chosen by the owner (G5, G8); link them in the footer |
| P2 | footer on / and /how-it-works | "2026 PROJEXA. Built on PROJEXA AI OS." | "© 2026 [seller name] · Terms · Privacy · Refund · Contact · Version 0.2.2" (version read from version.json) |
| P3 | / price box | "USD 100 per project per month" next to "AED 365 · billed quarterly in advance · excl. 5% VAT" | one clear line after the owner confirms: either "AED 365 per project per month, billed quarterly in advance (AED 1,095), excl. 5% VAT" or "AED 365 per project per quarter". Show US$ only if the owner wants a second currency, written "US$" |
| P4 | / "Day 60 Money back", "100% money back on day 60.", "refunded in full" | refund promise with no policy and no payment system | until the refund policy and payment exist, remove. Then: "If PROJEXA has not paid for itself by Day 60, your first quarter stays with you as credit for 365 days" (owner call P-REFUND; the standard says credit, no money back) |
| P5 | nav item "Free AI assistant that does all your work" (links to the enquiry form) | overclaim; clashes with "Paid, not free" | "VERI, your AI assistant" linking to #veri |
| P6 | banner "10x Coordination · 5x Productivity · 2x Savings" and "It pays for itself" | unsupported numbers | remove the numbers; say "Built to show your own figures on your own project" |
| P7 | "We're engineers, not a sales team. We won't sweet-talk you into a demo — we'll show you exactly how the system thinks, and you decide." | we/our, tone | "PROJEXA is built by engineers. See exactly how it works, then decide at your own pace." |
| P8 | "Engineer's Note: We're not going to sweet-talk you. Tell us where the project is bleeding time and money. We figure out the system that stops it." and the form heading "Tell us where the project is bleeding time and money." | idiom, we | "Tell the team where time and money slip on your project. The team will show how PROJEXA closes the gap." |
| P9 | "Proven on your own project in 30 days. Paid, not free — serious firms only." and "We won't hand you a fabricated statistic" | blunt | "A paid 30-day pilot on your own project, made for serious project teams." / "Every project is different, so PROJEXA measures your own figures." |
| P10 | /login (`login/page.tsx`) | "Type your email and we will send you a 6-digit code. This is also how you get back in if you forgot something." | "Type your e-mail. A 6-digit code will arrive in your inbox. The same step brings you back in any time." plus, once P1 exists, a tiny line under the button: "By continuing you follow the Terms and Privacy Notice" (links; no box) |
| P11 | CTAs "Start the 30-Day Proof" (#proof) and "Start the 30-day proof" (#contact) | do not start anything | one working path: button "Start the 30-day pilot" to /login (or to the enquiry form, but say so: "Ask for the 30-day pilot") |
| P12 | `middleware.ts` + `not-found.tsx` | any unknown address 307 to /login | let logged-out visitors reach the branded 404 (`NotFoundGuide`) for unknown paths |
| P13 | `/api/email/[token]` and `/api/shared/mom/[token]/pdf` | /api/email/test = 500 with empty body; both send no X-Robots-Tag | 404 JSON "This link has expired - ask the sender for a new one" and header `X-Robots-Tag: noindex, nofollow` (already in pending.csv) |
| P14 | `src/app/manifest.ts`, /favicon.ico | only `/logo-mark.svg`; /favicon.ico 404 | add 192 and 512 PNG icons and a favicon.ico |
| P15 | site-wide header | no language selector, no "139" mark | add (owner 27 Nov) |
| P16 | `public/version.json` | `"commit": "see git history"` | the real commit sha; add /changes page |
| P17 | long sentences, e.g. "What we will say plainly: the cost of PROJEXA is small next to the cost of a missed deadline, a disputed change order, or a week of rework..." (40 words) | long | split in two: "The cost of PROJEXA is small. A missed deadline, a disputed change order or a week of rework costs far more." |
| P18 | "VERI" and "Free AI assistant" | two names for one thing | one name: VERI |
| P19 | Moneypenny Chat / Credits / payment | none built | decide the UAE payment route (owner G4: AED, card/PayPal vs IT Services + Razorpay), then integrate Moneypenny Credits and add the chat tag (flag off) on signed-in screens only |
| P20 | home page / legal | no seller named | name the seller once the owner decides (G5) |

## 11. TOP 10 FIXES (both sites together, in order)
1. PROJEXA P1+P20: publish Terms, Privacy, Refund, Pricing, Contact with a named seller (a paid offer is advertised with no legal page).
2. VERIDIAN D1: remove the public "Test a payment (Rs 1)" link from every footer.
3. VERIDIAN D2: remove the retired-game links from the footer (go to console only, or drop the block).
4. VERIDIAN D3: remove the "I accept" tick box (SalesPartner.tsx) and the "I understand" box; use a plain button plus a link line.
5. PROJEXA P3+P4: fix the USD 100 / AED 365 price conflict; remove the "100% money back" promise until a refund policy and payment exist.
6. VERIDIAN D7: remove the unsupported "held by a third party for 10 years" claim (or put it in the privacy notice if true).
7. PROJEXA P5-P9: remove the over-claims and blunt/"we" lines ("Free AI assistant that does all your work", 10x/5x/2x, "We won't sweet-talk you").
8. VERIDIAN D4+D5: owner call on the address and Gmail on pricing/contact/terms; rupee sign instead of "Rs".
9. BOTH: footer with version (D6, P2) and the 139 mark plus language dropdown (D16, P15); VERIDIAN D19 health endpoint so monitors turn green.
10. BOTH: Moneypenny Chat tag and Moneypenny Credits route (D17-D18, P19) after the owner chooses the chat build and the UAE/India payment path.
