# COMPARE: Rajat Sir (startup.rajatsir.com) against the Tambola Standard TS-1 (99 rules), 2 Dec 2026
Read-only. Nothing booked, paid, posted or changed. Live pages fetched with curl on 2 Dec 2026 (saved in C:\ct\state-read\rs\*.txt, converted to text and scanned with python); repo = %TEMP%\rs-full at master a5c2ca7 (= live 1.3.1, version.json 200, released 1 Dec 2026).
Pages read: / , /pricing, /terms, /privacy, /legal-position, /thank-you, /llms.txt, /robots.txt, /sitemap.xml, /version.json, /manifest.webmanifest, /api/booking, 404 page, IT Services /refund/ and /terms/, /mpc/widget.js (404), chat Worker (405 = alive, dark).
Verdict words: YES = rule met live; NO = rule broken live; N/A = game-only rule (reason given); UNCHECKED = could not check (reason given). "(adapted)" = rule re-worded for a startup coach whose readers are founders and students in West Bengal, Odisha, Assam and Bangladesh.

## 0. Score and the one big finding
| Topic | Rules | YES | NO | N/A | UNCHECKED |
|---|---|---|---|---|---|
| 1 Words | 16 | 2 | 8 | 6 | 0 |
| 2 Flow | 13 | 0 | 4 | 9 | 0 |
| 3 Console | 11 | 0 | 0 | 11 | 0 |
| 4 UI/UX | 14 | 6 | 3 | 4 | 1 |
| 5 Terms/Legal | 13 | 4 | 8 | 1 | 0 |
| 6 English | 10 | 3 | 4 | 3 | 0 |
| 7 Moneypenny Chat | 10 | 0 | 4 | 1 | 5 |
| 8 Moneypenny Credits | 12 | 1 | 9 | 2 | 0 |
| **Total** | **99** | **16** | **40** | **37** | **6** |
Plus 7 extra Rajat Sir flow checks (section 2b): 3 YES, 2 NO, 2 UNCHECKED.

**The one big finding: the site has TWO products on it.** The home page and /llms.txt sell the new owner offer ("1st 30 minutes call - Rs 1972", "Fees: as per project", no payment). /pricing, /terms (clauses 1.2, 4, 8, 13), /legal-position (statements 1, 6, 7), /privacy, the page title/description of /pricing and /llms.txt still sell the old product (12-step programme + Proof Forge tool, Rs 19,999 per startup, "only 10 seats a month", fee-back targets, tick boxes, "private access link"). Owner words, 1 Dec: "no place may say it is free"; the page does not say "free" anywhere (0 hits, YES) but it also cannot take the Rs 1972.

## 1. WORDS (16)
| Rule | Verdict | Evidence (live text) |
|---|---|---|
| W1 kind words, no blunt "We do not/never" | NO | /terms 2.2 "We do not promise...", 9.3 "We do not sell your data", 8.3 "no other refund is given"; /privacy "We do not sell personal data". Home and /thank-you are kind (YES there). |
| W2 no we/our/us | NO | Home 7 hits ("write to us on WhatsApp ... and we will gladly help you" x3, "message us", "Where we focus"); /thank-you "We will reply by e-mail"; /terms 34, /privacy 23, llms.txt 2. Owner call X1 (personal brand). |
| W3 no erase | NO | /privacy "erased", /terms 9.4 "erasure", /legal-position stmt 5 (DPDP section 8(7) wording). Home and /pricing clean. Owner call X2. |
| W4 no "engagement/private" on player screens | N/A | Game player screens only. (Note: /pricing says "private access link" - old product.) |
| W5 none of the hard words | NO | Home clean. /terms "You must be 18", "fraud", "misuse", "unlawfully"; /privacy "You must be 18 or older to book". |
| W6 rupee sign, never "Rs" | NO | Home x4 "Rs 1972" and footer "Test a payment (Rs 1)"; /pricing title "Rs 19,999"; llms.txt x9. Same site also uses the rupee sign on /pricing body. Written "1972" without comma. Owner's own 1 Dec order wrote "Rs 1972" and tests/dist.test.ts + tests/llms.test.ts pin "Rs 1972" (owner call X4). |
| W7 title "Corporate Housie (Tambola)" | N/A | Game name. (Adapted check: the coach's name is written 4 ways: "Rajat Sir", "Rajat Sir, Startup Coach", "Rajat Agarwal, Startup Coach", "Rajat Sir | Startup Coach and Student Success Workshop" - LOW, left as N/A.) |
| W8 free offer wording (adapted: owner says no "free", no wait list) | YES | 0 hits of "free" and 0 of "wait list" on all 7 text pages; "Fees: as per project" present. Outreach mails/posts elsewhere: UNCHECKED (searched marketing-ledger md/csv/txt for "free call": none). |
| W9 no size boast | NO | /pricing, llms.txt "Only 10 seats a month" (a count claim that is no longer true for the Rs 1972 call: 31 days are open). No "100,000" anywhere. |
| W10 "Employee, Associate, Vendor or Member ID" | N/A | No ID join. |
| W11 fairness line | N/A | No draw. |
| W12 no "100% secure/certified/major companies" | YES | Scan 0 hits on all pages. (/pricing "locked so only you can read" is old-product wording.) |
| W13 payee text only "IT Services by Rajat Agarwal (via Razorpay)", no address/city/state | NO | Footer of EVERY page: "B-1105, Shipra Krishna Vista, Indirapuram, Ghaziabad, Uttar Pradesh, 201014"; /terms, /legal-position repeat it. Payee line itself is right ("Payments are collected by IT Services by Rajat Agarwal"). Owner call X8: Razorpay merchant registration may need the address (conflicts with 1 Nov rule). |
| W14 prizes line | N/A | No prizes. |
| W15 data line "deleted within 24 hours" | N/A | Game data line. Retention is checked under L5. |
| W16 short sentences, short verb buttons | NO | Buttons fine ("Book your 1st discussion", "Book my 1st discussion"). Home sentences are short; the Bangladesh paragraph is repeated 3 times (section, quick answer, llms.txt). /terms 8.2 is about 110 words, /privacy and /legal-position similar. |

## 2. FLOW (13)
| Rule | Verdict | Evidence |
|---|---|---|
| F1 console only sign-in | N/A | Games only. Home needs no sign-in (right for this page). Dormant e-mail sign-in code exists behind LEGACY_HOME. |
| F2 every button leads to the one entry (adapted: every Book button leads to the one booking form) | NO | Home buttons all go to /#book (YES). /pricing "Book your seat" also goes to /#book, which is the Rs 1972 call form, not a seat purchase. |
| F3 one game link | N/A | No game. |
| F4 ID cleaning | N/A | No ID. (Mobile cleaning +880/880/01 is in 1.3.1, see 2b.) |
| F5 family invite | N/A | Game rule. |
| F6 free game up to 10 | N/A | Game rule. |
| F7 paid thing starts only after payment (adapted) | NO | Home sells "1st 30 minutes call - Rs 1972" but no route collects it; the call is booked with no payment step (home: "No payment is taken on this page"). Fee collection undecided (owner G4). |
| F8 tickets | N/A | Game rule. |
| F9 claim time | N/A | Game rule. |
| F10 only chosen offers shown, stale ones hidden (adapted) | NO | Stale Rs 19,999 programme is still live on /pricing (in sitemap, footer, 404 page "see the pricing"), /terms, /legal-position, llms.txt. |
| F11 retention stated and enforced (adapted) | NO | Bookings (name, mobile, e-mail, project line) go to D1 table call_bookings (functions/_lib/booking.ts line 83). No purge for it (functions/api/_retention.js covers only payment, consent, event, counter rows) and /privacy has no row for it. |
| F12 pay is last step in the console | N/A | No payment, no console. |
| F13 console tab key | N/A | Game console. |

### 2b Extra Rajat Sir flow checks (not part of the 99)
| Check | Verdict | Evidence |
|---|---|---|
| RS1 booking shows a confirmation on screen (date, time, booking number) | UNCHECKED | Code only (CallBooking.tsx "Your 1st discussion is booked", ref). Not run: a test booking would write a real row. |
| RS2 booker gets a confirmation e-mail | NO | functions/_lib/booking.ts header "Nothing is e-mailed"; docs/KNOWLEDGE.md. |
| RS3 owner gets an alert / booking list | NO | Owner must query D1 `call_bookings` in the Cloudflare console. |
| RS4 Bangladesh time shown | YES | Home: "11:00 AM IST is at 11:30 AM in Bangladesh" (correct, +30 min). |
| RS5 calendar served | YES | GET /api/booking 200: 31 days, 2027-01-02 to 2027-02-01, only 11:00 open each day, other three slots "booked" (page shows "For Existing Clients"). Friction: first day is 31 days away (src/shared/booking.ts offset) although the wait-list wording was removed; a founder cannot talk before 2 Jan 2027. Owner question. |
| RS6 Bangladesh numbers accepted live | UNCHECKED | Built and audited (PR9, version.json 1.3.1); needs a form submit to prove. |
| RS7 no-JavaScript fallback | YES | Home: "The calendar needs JavaScript. Please message us on WhatsApp or write to rajatsiroffice@gmail.com" ("us" is a W2 hit). |

## 3. CONSOLE (11) - all N/A
Rajat Sir is not a game and has no console; owner fact: games only via console.corporatetambola.com. C1-C11 N/A. Adapted notes: /version.json answers 200 (the analogue of C8); /api/status/health and /api/console/capabilities answer 404 (no health endpoint, not required). If the dormant e-mail sign-in is ever revived, the console's single sign-in must be used (rule C9: no tick box).

## 4. UI / UX (14)
| Rule | Verdict | Evidence |
|---|---|---|
| U1 brand tokens (adapted: own brand used the same everywhere) | YES | One inline stylesheet; theme-color #0E7C6E; teal/saffron/cream; Rajdhani + Rubik fonts preloaded; all pages share it. (Tambola blue #0B3D91 not expected here.) |
| U2 AA contrast | YES | Computed: ink/cream 14.6, muted/cream 7.1, button text/saffron 6.6, teal-dark/cream 8.5, saffron-ink/cream 5.8, error/white 7.3, white/teal 6.4, white/blue 6.1 (all >= 4.5). No dark theme exists (0 prefers-color-scheme), so "dark" not applicable. |
| U3 tap targets >= 44 px | NO | styles.css line 205 `.uf a` min-height 36 px (footer links), line 54 `.btn.small` 42 px. Others 44-48. |
| U4 viewport, 320-430 no sideways scroll, PWA | UNCHECKED | viewport meta YES, manifest 200, sw.js 200, icons 200; real phone-width view needs a browser (not allowed). |
| U5 say what to do and earn, colourful, reduced motion | YES | Plain "Pick a day / Write your name / Press the book button"; 1 prefers-reduced-motion rule. |
| U6 Tambola top menu | N/A | Menu is Home, Programme, Book + "Book your 1st discussion" as the owner ordered. |
| U7 footer "Version X.Y.Z, released date" + /changes | NO | Footer has no version; /changes is 404. Version lives only in /version.json and CHANGELOG. |
| U8 each screen says what is happening and what to do | YES | "Loading the calendar...", "Please fix the highlighted boxes", "Sorry, that day was just taken", no-JS fallback. |
| U9 polite error, take-me-there button | YES | 404: "That page is not here ... Home / Pricing" (noindex). Note it points to the stale Pricing page. |
| U10 double-click safe, confirm first | YES | Submit disabled while sending (CallBooking.tsx); no money step. |
| U11 game sites noindex | N/A | This site is the indexable one (sitemap 5 URLs, canonical, robots allow). |
| U12 rules row | N/A | Game screen. |
| U13 language dropdown top right + "139" mark top centre | NO | Neither on any page (grep 139 = 0; no select/dropdown). Owner 27 Nov rule. Moneypenny PR #6 "Mark 139" still open. |
| U14 same look as games/home/console | N/A | Separate brand (domain-product-map: Rajat Sir is its own product). |

## 5. TERMS AND CONDITIONS / LEGAL (13)
| Rule | Verdict | Evidence |
|---|---|---|
| L1 one common legal document | NO | Own legal set (Terms v2026-10-13, Privacy v2026-10-14, Legal Position v2026-10-13) describing the old product, plus separate IT Services terms/refund; they contradict the home page. (3 Nov rule allows one document per site; the issue is the content.) |
| L2 no checkbox / "I agree" / Accept | NO | Live booking form has none (YES), but /terms 13.1 "You accept them only by ticking the box at checkout ... you cannot pay without it", 13.3 box text; /privacy "the three boxes"; /legal-position stmt 7; dormant BookingForm.tsx has 3 checkboxes (consent_a/b/c) and checkout.js stores them. Text describes a checkout that does not exist. |
| L3 terms/privacy only as a plain link under buttons | YES | Booking form: "as in the privacy notice" link under the button. (No terms link there; not required.) |
| L4 no address/city/state, no 18+ line, no "review pending" | NO | Address in footer and /terms 1.1, 12; "You must be 18 or older" in /terms 3 and /privacy; "Governing... Ghaziabad" courts in 15.2. Owner call X8. |
| L5 same retention everywhere | NO | /privacy table covers paid bookings (30 days unpaid), enquiries (18 months), sign-in; the actual 1st-discussion booking data has no row and no deletion job. |
| L6 refund = credit 365 days, no money-back promise | NO | /terms 8.1-8.2 promise up to the whole Rs 19,999 back if targets are hit; 8.3 "no other refund"; /pricing "Rs 9,999 back at Step 9"; IT Services /refund/ says "there is no refund after payment" (blunt) and credit 365 days. No refund/credit text exists for the Rs 1972 call. |
| L7 seller IT Services by Rajat Agarwal, payee via Razorpay, invoice "GST is not applicable" | NO | Seller and payee lines are right on every page. No invoice can be produced because no payment route exists for Rs 1972; footer says "GST is not charged" (wording differs from the pinned invoice line). |
| L8 Grievance Officer Rajat Agarwal, brand mailbox grievance@, subject "Grievance" | NO | Officer and subject right; mailbox is the personal Gmail rajatsiroffice@gmail.com. No grievance@ brand mailbox for Rajat Sir (memory grievance-officer-contacts lists four brands, none for rajatsir.com; rajatsir.com is already in Cloudflare so routing is possible). |
| L9 sub-processors listed (adapted: in the privacy notice) | YES | /privacy "Who receives it": Cloudflare, Razorpay, Resend, Google, IT Services ledger, private GitHub nightly copy. No separate page (not required here). |
| L10 first-party storage only, nothing before choice | YES | Home loads one script (own bundle), no analytics/ads; /privacy: one essential cookie only after e-mail verification. |
| L11 exact claim "designed to follow US privacy laws, EU/UK GDPR and India's DPDP", never "certified" | NO | Standard sentence absent; privacy names only India's DPDP. No "certified" anywhere. Bangladesh readers: nothing said (owner call). |
| L12 legal papers English only | YES | All English. |
| L13 footer ownership line + cross-links | N/A | Ownership line "(c) 2026 Rajat Agarwal. All rights reserved." present (YES); cross-links are a Corporate-family rule, Rajat Sir stands alone (owner call). |

## 6. ENGLISH (10)
| Rule | Verdict | Evidence |
|---|---|---|
| E1 English default, legal English only | YES | lang="en-IN", all pages English. |
| E2 simple short words, no slang/idiom | NO | Home mostly plain. "Be a sceptic" and "Still you are struggling" are Indian-English idiom; legal pages use long legal sentences. |
| E3 ordinals | YES | "1st" used; no wrong ordinals. |
| E4 dropdown top right, visitor choice kept | NO | No dropdown. The 1 Dec order was wording only ("no local-language claims", site.ts line 10), so Bengali/Odia/Assamese/Bangla were never ordered. Owner decision. |
| E5 hreflang | N/A | No second language exists. |
| E6 machine translation = draft | N/A | No translations. |
| E7 "participant"/"game link" | N/A | Game words. |
| E8 money in the market's currency | NO | Only Rs for everyone; a Bangladesh reader sees no US$ or BDT amount (rule: India rupee first, others US$ first). |
| E9 times in the market's zone | YES | IST plus Bangladesh time given. |
| E10 one spelling | NO | Same home page uses "Focussed" (owner heading, schema) and "focused" ("The programme is focused on...", HomeSimple.tsx line 101); British style elsewhere (Programme, sceptic, licence). |

## 7. MONEYPENNY CHAT (10)
| Rule | Verdict | Evidence |
|---|---|---|
| MC1 chat by API only, no own chat code | NO | No chat of any kind on the site (home HTML and JS: 0 hits "mpc/chat/moneypenny"). No own chat code (good) but not integrated. |
| MC2 exactly three options | NO | No chat. Two builds unresolved: v1 Worker deployed dark, v2 (0.4.6, Need help / Suggest / Stuck) unmerged, no audit PASS (STATE-PLATFORM 2.2). |
| MC3 Help from stored answers, AI off | UNCHECKED | Worker answers 405 (alive, dark); kb.src.json has no Rajat Sir section (4 loose word hits only, content not verified). |
| MC4 widget only on organizer/host screens by one script tag, flag off | NO | embed/mpc-embed.js starts only for roles host/cohost/organizer/helpdesk; a Rajat Sir visitor has no role, so it would never load. Also /_headers CSP `connect-src` allows only self and Turnstile. Needs a "visitor" role (audit) and a CSP line. |
| MC5 nothing recorded before OK; DNT/GPC | UNCHECKED | Built in the widget per STATE-PLATFORM; not mounted here, cannot test. |
| MC6 answers kind, third person, prices from {{PRICES}} | UNCHECKED | Needs Rajat Sir entries and a price list (Rs 1972 once chosen). |
| MC7 chat never promises refund/price/credit | UNCHECKED | Not mounted. Risk: /terms and /pricing still promise a Rs 19,999 refund-back. |
| MC8 product tag + ticket no, e-mail confirmation | UNCHECKED | v2 only, 0.4.4-0.4.6 browser tests not rerun. |
| MC9 Lucifer address never on a Corporate chat | N/A | Chat would use rajatsiroffice@gmail.com; no Lucifer link. |
| MC10 chat comes after the credit price screen | NO | There is no credit price screen on this site yet, so the order cannot hold. |

## 8. MONEYPENNY CREDITS (12)
| Rule | Verdict | Evidence |
|---|---|---|
| MY1 every payment through Moneypenny Credits, no Razorpay code in the product | NO | functions/api/checkout.js lines 20-72: central IT Services order, but falls back to a direct call to api.razorpay.com when the central call fails; routes /api/checkout, /api/verify, /api/webhook still exist live (POST empty body = 400 "too-fast"). Dormant (LEGACY_HOME=false) but present. |
| MY2 chain product > console > Moneypenny Credits > IT Services > Razorpay | NO | Actual: product > IT Services central ledger (site code COA) > Razorpay. No Moneypenny step. |
| MY3 product sees only credits and yes/no | NO | PRICE_INR = 19999 in src/content/site.ts; price decided in checkout.js in rupees. |
| MY4 100 credits = US$1, /v1/quote, 00:00 GMT rate, 24 h, 5%, 2 h hold | NO | No quote call. Moneypenny live /health ok:false (rail not ok, no FX rate), 0.2.0 FX and game-pay routes not deployed (STATE-PLATFORM M1). |
| MY5 exact price block | NO | None on any page ("No payment is taken on this page"). |
| MY6 three cups packs | N/A | Credit packs are bought in the wallet, not on a product page. |
| MY7 invoice by IT Services "GST is not applicable" + 139 mark | NO | No payment, so no invoice; no 139 mark. |
| MY8 one pay link per item, second payment a spare pack | NO | No pay link for the Rs 1972 call. |
| MY9 Idempotency-Key, one transaction id through three books | NO | checkout.js uses its own txn id COA-<payment id> through Razorpay notes and the IT Services ledger (two books); no Moneypenny key/book. |
| MY10 India rupees, others US$ (USD refused unless RAZORPAY_INTERNATIONAL=1) | NO | No US$ path; a Bangladesh visitor cannot pay at all. |
| MY11 money switch off until the owner tests and says yes | YES | Payment code hidden; no payment taken; footer "Test a payment (Rs 1)" is an owner test link to IT Services (200). |
| MY12 payee pays through a console link | N/A | Game console rule. |

## 9. FIX LIST (a builder can execute; owner answer flagged)
Repo = FChecklist/rajatsir-site. Release as 1.3.2 (fresh worktree, real bot-check key, `wrangler pages deploy`, different session audits, record rollback = c2464dde). Tests that pin old text must be changed in the same PR.

### A. Price: Rs 1972 vs Rs 19,999 (owner answer G3 first; nothing here ships before it)
| # | Where (file / live page) | Wrong text now | Right text (draft, owner to approve) |
|---|---|---|---|
| A1 | /pricing = legal/pricing.frag.html lines 2-8 and src/routes.tsx lines 29-30 (title/description) | "Pricing: Rs 19,999 per startup", "One simple price: ₹19,999 per startup ... Only 10 seats a month", 12 steps list, seat table 1-5 startups, "₹9,999 back at Step 9", "How you pay ... on the booking form" | Title "Pricing: ₹1,972 for your 1st discussion | Rajat Sir, Startup Coach". Body: "Your 1st discussion: 30 minutes, ₹1,972. Review your project, your deck and where you are stuck. After that, the fee is set for your project, as agreed with Rajat Sir before you pay." Delete seat table, "Win it back", 10 seats, private access link, and the "Book your seat" button (use "Book your 1st discussion"). Keep "Test a payment" off the page. |
| A2 | /terms = legal/terms.frag.html: summary, 1.2-1.4, 2, 3, 4.1-4.3, 5, 6, 8.1-8.6, 13 | "The fee is ₹19,999 per startup", Proof Forge, startup seats, private access link, performance refund up to the whole fee, tick box | Rewrite for the 1st discussion: service = 30-minute call with Rajat Sir; fee ₹1,972 (US$ for Bangladesh once owner gives it); later work "fee as per project, agreed in writing before you pay"; cancel/reschedule and credit wording per L6 (A5); remove clauses 5, 6.1 Proof Forge, 8.1-8.2. New version date. |
| A3 | /legal-position = legal/legal-position.frag.html statements 1, 4, 5, 6, 7 | "twelve steps ... Proof Forge", "The fee is ₹19,999 per startup, for one to five startups", "A Buyer accepts the Terms only by ticking the box at checkout" | Statement 6: "The fee for the 1st discussion is ₹1,972. Later fees are as per project and agreed before payment." Statement 7: "These Terms apply when a visitor uses the site or books a discussion; a link to them sits under each button." |
| A4 | /llms.txt = public/llms.txt, "Price" section (lines ~17-22) | "Rs 19,999 per startup ... Only 10 seats a month ... Up to 5 seats ... Rs 9,999 at Step 9" | Replace the whole section by: "- The 1st discussion (30 minutes) costs ₹1,972. Fees after that are as per project." Add a "Contact" line: "rajatsiroffice@gmail.com, WhatsApp (+91) 96503 97480". Update tests/llms.test.ts lines 36-48 (they require ₹19,999 and "Only 10 seats a month"). |
| A5 | IT Services /refund/ (repo itservices-site, live money site: owner yes needed) | "there is no refund after payment" | "After payment the amount stays with your order as credit for 365 days." (rule L6). Rajat Sir /terms must point to the same wording. |
| A6 | Home currency: src/pages/HomeSimple.tsx lines 27, 128, 166; public/llms.txt line 11; src/routes.tsx line 23; tests/dist.test.ts line 104 | "1st 30 minutes call - Rs 1972" | "1st 30 minutes call - ₹1,972" (owner call X4: his typed form is "Rs 1972"; rule says ₹). Update the two tests in the same PR. |

### B. Money path (owner answer G4: collect on page or invoice after the call)
| # | Where | Wrong now | Right |
|---|---|---|---|
| B1 | Home/pricing/terms text | "No payment is taken on this page" while the price is Rs 1972 | Until B2 is live, add one honest line under the price: "Rajat Sir sends the payment link after you book." (only if owner chooses invoice-after-call; builder must not invent a payment). |
| B2 | New: functions/api/booking.ts + new pay step | No payment route | Stage 1 (works today): after booking, show IT Services pay link with txn COA-<booking ref> (central order exists in checkout.js). Stage 2 (blocked until Moneypenny /health ok:true and game-pay merged): call Moneypenny by signed API: GET /v1/quote?credits=&currency=INR (and USD for Bangladesh), POST /v1/spend/reserve_item then capture after the call; show the price block exactly: "Moneypenny Credits needed = N", "You need to pay = US$ a", "You need to pay = ₹ b", "Payment Link (copy and share)", "Pay Now", rate date, "Rates by Exchange Rate API", "Price held for 2 hours."; Idempotency-Key on every call. Flag PAY_VIA_MONEYPENNY default off. |
| B3 | functions/api/checkout.js lines 20-72 | Falls back to direct api.razorpay.com | Remove the direct fallback (owner rule 26 Nov: no product calls Razorpay itself); if the central call fails answer "try again shortly". |
| B4 | itservices-site payframe/pay.js ALLOWED list + _headers | https://startup.rajatsir.com not listed (only rajatsir.com, www, old pages.dev) | Add `https://startup.rajatsir.com`; site code COA mapping in functions/_lib.js. Needs owner yes (live money site) + audit. |
| B5 | Bangladesh | No US$/BDT price, USD refused unless RAZORPAY_INTERNATIONAL=1 | Owner gives the US$ figure and says yes to RAZORPAY_INTERNATIONAL=1; show "US$ x" first for Bangladesh on home, quick answer, llms.txt. |
| B6 | Footer, src/components/Layout.tsx lines 96-98 | Public "Test a payment (Rs 1)" link and "Safe online payment through Razorpay." | After the owner's Rs 1 test is recorded (G2), remove the test link; change the second line to "Payments are collected by IT Services by Rajat Agarwal through Razorpay." |

### C. Booking confirmation and owner view
| # | Where | Wrong now | Right |
|---|---|---|---|
| C1 | functions/_lib/booking.ts after the INSERT (line ~83), reuse functions/_lib/mail.ts sendMail | No e-mail to the booker (header "Nothing is e-mailed") | Send: Subject "Your 1st discussion with Rajat Sir is booked". Body: "Dear {name}, your 1st discussion (30 minutes) is booked for {weekday, date}, 11:00 to 11:30 AM India time (11:30 AM in Bangladesh). Rajat Sir will call you on {mobile}. Your booking number is {ref}. Please keep your phone with you. Questions: reply to this e-mail or write on WhatsApp (+91) 96503 97480." (No "we"). Check Resend quota first (memory 21 Nov: quota exceeded; outbox_emails fallback exists in mail.ts line 18). |
| C2 | Same function, to env.OWNER_EMAIL (default rajatsiroffice@gmail.com) | Owner reads D1 by hand | Send: Subject "New 1st discussion: {date} - {name}"; body name, mobile, e-mail, project line, ref. |
| C3 | src/components/CallBooking.tsx "done" block | Says only "booking number" | Add "A confirmation is on its way to {email}." after C1 is live. |
| C4 | src/shared/booking.ts (first day = today+31) | A founder cannot talk before 2 Jan 2027 | Owner question: keep 31 days or bring the first day forward (the "4 weeks wait list" wording was already removed on 1 Dec). |
| C5 | /thank-you = src/pages/Misc.tsx line 30 | "We will reply by e-mail." | "You will get a reply by e-mail." |

### D. Legal wording (rules L2, L4-L8, L11)
| # | Where | Wrong now | Right |
|---|---|---|---|
| D1 | legal/terms.frag.html clause 13.1-13.3 | "You accept them only by ticking the box at checkout ... you cannot pay without it" / box text | "13. These Terms are an electronic contract. When you use this site or book a discussion, these Terms apply (Information Technology Act, 2000, section 10A). A link to the Terms and the Privacy Notice sits under each button." Delete 13.2-13.3. |
| D2 | legal/privacy.frag.html row "What you accepted: ... the three boxes" | Describes ticking | Delete the row. |
| D3 | legal/privacy.frag.html: new row + functions/api/_retention.js | 1st-discussion bookings not listed, never deleted | Row: "Your name, mobile number, e-mail and project line from the booking form. To call you at the time you chose. Kept N days after the call, then deleted." Add `DELETE FROM call_bookings WHERE slot_date < date(now - N days)`. Owner picks N. |
| D4 | legal/privacy.frag.html, "Other points" | No standard claim | Add: "This site is designed to follow US privacy laws, EU/UK GDPR and India's DPDP." (owner says whether Bangladesh is named). |
| D5 | legal/terms.frag.html 2.2, 8.3, 9.3; privacy "We do not sell personal data" | "We do not promise...", "We do not sell your data", "no other refund is given" | "Rajat Sir's coaching is education. It does not promise funding or any result." / "Your data is never sold." / "A paid order that is not used stays as credit for 365 days." |
| D6 | Terms 3, privacy "You must be 18 or older" | W5/L4 | "This service is for adults." (or remove; owner call). |
| D7 | Footer address (Layout.tsx line 104, terms 1.1/12) | Full Ghaziabad address on every page | Owner call X8: keep (Razorpay registration) or replace by "India" per 1 Nov rule. |
| D8 | Grievance mailbox (terms 12, privacy, contact) | rajatsiroffice@gmail.com | Create grievance@rajatsir.com (Cloudflare route to the owner's Gmail, same method as corporatetambola.com) and show it; subject stays "Grievance". Owner yes. |

### E. Words and English on the live home page
| # | Where | Wrong now | Right |
|---|---|---|---|
| E1 | HomeSimple.tsx "Where we focus" block, quick answer (line 172), no-JS line (line 152); public/llms.txt | "please write to us on WhatsApp or by e-mail, and we will gladly help you arrange your 1st discussion"; "Please message us on WhatsApp"; heading "Where we focus" | "please write on WhatsApp or by e-mail. Rajat Sir's office will gladly help you arrange your 1st discussion."; "Please message Rajat Sir's office on WhatsApp"; heading "Who the programme is for" (owner call X1 on "we"). |
| E2 | HomeSimple.tsx line 101 | "The programme is focused on startup founders ..." | "The programme is focussed on ..." (same spelling as the owner's heading "Focussed work on Start-up Success"). |
| E3 | src/content/site.ts line 20 whatsappHref | prefilled text "Hi, I am interested in startup fund raising" | "Hi, I am interested in the 1st discussion with Rajat Sir" (old "fund raising" line was replaced on 1 Dec). |
| E4 | Bangladesh paragraph (3 copies) | one 4-sentence block repeated | Keep once in "Who the programme is for"; quick answer says "Bangladesh time is 30 minutes ahead; the 11:00 AM IST call is at 11:30 AM." |
| E5 | src/routes.tsx 404 page | "see the pricing" | Keep only after A1; otherwise "or book your 1st discussion". |

### F. UI/UX and platform pieces
| # | Where | Wrong now | Right |
|---|---|---|---|
| F1 | src/styles.css line 205 `.uf a`, line 54 `.btn.small` | min-height 36 px / 42 px | min-height 44 px both. |
| F2 | src/components/Layout.tsx footer | No version | "Version 1.3.2, released {date IST}" read from public/version.json; link to /version.json (or add /changes). |
| F3 | Every page header | No "139" mark, no language dropdown | After Moneypenny PR #6 (Mark 139) merges, add the mark top centre. Dropdown only after owner says whether Bengali/Odia/Assamese/Bangla pages are wanted (E4). |
| F4 | Moneypenny Chat embed (rules MC1-MC10) | No chat; embed loader accepts only host roles; CSP blocks the Worker | Blocked until owner/BOSS picks v1 or v2 and 2 audits PASS. Then: add `<script src="{chat base}/mpc-embed.js">` plus `window.MPC_CONFIG={enabled:false, site:'RSC', role:'visitor', base:'{chat base}'}` to the layout; extend the loader's ROLES with "visitor" (audit); add the chat Worker origin to `connect-src` and widget origin to `script-src` in public/_headers; write Rajat Sir answers (booking, ₹1,972, Bangladesh time, no refund promise) with {{PRICES}}; flag stays off until owner yes. |
| F5 | docs/KNOWLEDGE.md title "(v1.1.0)" | stale | "(v1.3.2)"; add this compare note's decisions. |

### G. Owner questions (the only things a builder cannot decide)
G3 Is the Rs 19,999 programme finished (delete) or kept as a later "as per project" price? G4 Rs 1972: collect on the page through Moneypenny credits, or send a pay link/invoice after booking? X4 "Rs 1972" or "₹1,972"? X1 "we" allowed for a one-person coach? X8 Keep the Ghaziabad address in the footer? Bangladesh US$ price and RAZORPAY_INTERNATIONAL yes/no? First bookable day: +31 days or sooner? Booking-data retention N days? Grievance mailbox grievance@rajatsir.com yes? Languages: any of Bengali/Odia/Assamese/Bangla wanted?

## 10. Top 10 fixes (order of value)
1. A1-A4: make /pricing, /terms, /legal-position, llms.txt say ₹1,972 for the 1st discussion and "as per project" afterwards (needs owner G3).
2. B1-B2: decide and build how ₹1,972 is paid (IT Services link now; Moneypenny credits price block when Moneypenny health is ok).
3. C1-C2: booking confirmation e-mail to the booker and a new-booking e-mail to the owner.
4. D1-D2: delete all "tick the box / three boxes" text (Terms 13, Privacy row, Legal Position 7).
5. D3: add a privacy row and a deletion job for call_bookings.
6. A2/A5/D5: remove the ₹19,999 refund-back promise; use "credit for 365 days" and kind wording.
7. A6, E1-E3: ₹ sign, no "we/us", one spelling, WhatsApp prefilled text.
8. B3-B5: remove direct Razorpay fallback, allow-list startup.rajatsir.com in IT Services, give Bangladesh a US$ price.
9. F4: Moneypenny Chat embed (after owner picks the chat build; needs "visitor" role and CSP).
10. F1-F3, D7-D8: 44 px taps, footer version, "139" mark, grievance@ mailbox, address decision.
