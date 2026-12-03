# Townhall sites plan (owner approved 3 Dec 2026)

Version 1.0.0, 3 Dec 2026. Source: owner chat with BOSS, 3 Dec 2026. Rows 53-59 of checklist-50.csv.

## The simple flow

1. A visitor finds one page (search or AI answer): a country page or a state page.
2. Every Login button on every page goes to **console.townhall-records.com**.
3. The user works in the console (voter lists, meetings, elections, records).
4. Every payment is in **Moneypenny Credits**. Credits are paid to **IT Services by Rajat Agarwal** through its **Razorpay** account (money three layers: Credits, payee, gateway; payee and gateway can be swapped later without touching the pages).

## Addresses

| Address | Role |
|---|---|
| townhall-records.com, www | permanent redirect to home.townhall-records.com (today they go to hoa.) |
| home.townhall-records.com | main site: one product for every country, the four markets, pricing, terms, links to each country site |
| hoa.townhall-records.com | USA and Canada (not BC): country page + one single page per state/province |
| strata.townhall-records.com | Australia (one page per state/territory), Singapore (one page), British Columbia |
| rwa.townhall-records.com | India: country page + one page per state (RWA / AOA / society on every page) |
| console.townhall-records.com | the one login and work place for everyone |

## Page rule (every country/state page)

- One single page per state, written for that state: its law named correctly (for example Davis-Stirling for California, Chapter 720 for Florida, Strata Schemes Management Act 2015 for NSW, BMSMA for Singapore), its local word (HOA, owners corporation, body corporate, MCST, RWA/AOA), and sections for software, voting, records, meetings and a short FAQ (3-5 questions).
- Title and headings in the words people search ("California HOA software for voting and records").
- Local currency; structured data (Organization, SoftwareApplication, FAQPage); hreflang; sitemap; llms.txt.
- Every legal fact checked against the official source before the page goes live; a gentle "general information, not legal advice" line.
- No copy-paste pages with only the name changed.
- Separate topic pages (for example /california/voting) only later, where search data shows demand.

## Order of work (each step: build on partner, 2 audits on OnePlus, merge only on 2x PASS same head, deploy with rollback id, live check, records)

| Step | What | Done means |
|---|---|---|
| T0 | console.townhall-records.com works | address answers 200 with the Townhall sign-in (reuse the existing voter-list app sign-in, sessions and team; no new console code) |
| T1 | home.townhall-records.com main site | live, 4 markets, pricing in Credits, Login to console, payment wording: Moneypenny Credits via IT Services by Rajat Agarwal (Razorpay) |
| T2 | redirect change | townhall-records.com and www go to home. (same day as T1; hoa. stays live) |
| T3 | wave 1 USA (hoa.) | California, Florida, Texas, Arizona, Colorado pages live |
| T4 | wave 1 Australia + Singapore (strata.) | NSW, Victoria, Queensland, Singapore pages live |
| T5 | wave 1 India (rwa.) | Maharashtra, Karnataka, Delhi pages live |
| T6 | after 6-8 weeks | check search and AI mentions; then the rest of the states/provinces |

## Open items for the owner

- None to start. Prices per country are shown in Credits; local currency amounts follow the Moneypenny rules.
