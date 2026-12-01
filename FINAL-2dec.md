# Final report, 20 segments (order of 28 Nov to 2 Dec 12:00 IST)

**Status of this file: DRAFT, written 1 Dec, last updated about 18:40 IST. It will be updated before 2 Dec 12:00 IST.**

## Overall
About **44%** of work items in `pending.csv` are marked done (79 of 180, information-only rows left out). This counts list rows, not effort, and some open rows may be out of date. It is not a percent for any product.

## Faults and blocks first
| # | What | Needs |
|---|---|---|
| 1 | SMS not sent on 29 Nov, 30 Nov and 1 Dec: Motorola phone not connected | Cable the phone to the boss laptop, USB debugging on |
| 2 | Much Townhall work (voter-list, attendance, sign-in) is merged but not deployed | Database migrations first, then deploy; the register shows an owner go is pending |
| 3 | voterlist, attendance, meetings and elections subdomains of townhall-records.com do not resolve | DNS and Pages projects |
| 4 | lalkitabhorary.com does not answer | Site not built or pointed |
| 5 | Payment key in a Townhall file must be changed before that repo is made public | Key change |
| 6 | PayPal for international payments not shown to work; real money flow stays off | Money decision |

## By segment
| # | Segment | State | Done in this period | Not done |
|---|---|---|---|---|
| 1 | Corporate Games | Live | Live versions read 1 Dec: home 2.4.1, console 0.4.2, lucky draw 1.5.3; releases: housie 1.14.0 (up to 3 tickets), bingo 1.6.0; home CI repaired and merged 1 Dec | Pay-through-console switch off; remaining game gap list |
| 2 | Townhall Records | Home page live (0.3.3 at hoa.townhall-records.com); US HOA rebuild 0.4.0 in build; products not live | voter-list up to 0.26.1, attendance up to 0.19.0, sign-in package 0.1.2, merged after audit | Deploys, subdomains, later waves, phone-browser trial |
| 3 | DPDP Veridian | Live 0.2.0 | New home message released 30 Nov after two audits | Search-engine checklist |
| 4 | PROJEXA | Least priority | No release recorded | robots and sitemap missing (404) |
| 5 | Lal Kitab and Jyotish | Not live | No release recorded | lalkitabhorary.com |
| 6 | Rajat Sir | Live | startup.rajatsir.com 1.1.0 to 1.2.0; test suite repaired 1 Dec | Booking abuse limits, owner view of bookings |
| 7 | Lucifer | No change recorded | none | not reviewed |
| 8 | Veda Advisors | Skipped | none | Details not known |
| 9 | Partner Circle | No change recorded | none | not reviewed |
| 10 | Moneypenny Chat | Not evidenced | none | No chat code found in the register |
| 11 | Moneypenny Credits | Open follow-ups | none recorded | PR7 follow-ups, deploy state unverified |
| 12 | IT Services | No change recorded | none | not reviewed |
| 13 | Razorpay and PayPal | Money flow off | none | PayPal |
| 14 | API Hub | Waiting | none | Name, second product, deploy go |
| 15 | Infrastructure registry | Kept | Registers updated; stale rows closed 1 Dec | Some live versions and rollback ids unverified |
| 16 | Daily marketing | Running | Daily ad, e-mail and LinkedIn runs logged; sender releases 0.2.1 to 0.4.0 | SMS blocked; e-mail bounces about 17 to 26 percent |
| 17 | Inbox | No change recorded | none | not reviewed |
| 18 | Outreach | Partly running | LinkedIn and e-mail runs | SMS |
| 19 | Global web and country rules | Built, switched off | Language layer on home merged and live but off | Other sites, texts in other languages |
| 20 | Governance | Running | Builder and auditor kept separate; verdicts and registers recorded | none noted |

"No change recorded" and "not reviewed" mean the registers show no release in this period; the product itself was not checked.

## Evidence
`releases.csv`, `audits.csv`, `pending.csv` in this repo; audit texts in marketing-ledger `boss/`.
