# Final report, 20 segments (order of 28 Nov to 2 Dec 12:00 IST)

**Status of this file: DRAFT, written 1 Dec, last updated about 22:15 IST. It will be updated before 2 Dec 12:00 IST.**

## Overall
About **38%** of work items in `pending.csv` are marked done (82 of 213, information-only rows left out). This counts list rows, not effort, and some open rows may be out of date. It is not a percent for any product.

## Faults and blocks first
| # | What | Needs |
|---|---|---|
| 1 | SMS not sent on 29 Nov, 30 Nov and 1 Dec: Motorola phone not connected | Cable the phone to the boss laptop, USB debugging on |
| 2 | Lucky Draw: a new organizer has no way to sign in or create a draw on the live site, so "Coming soon" stays (audit FAIL) | Owner choice: finish the console sign-in test with owner codes, or allow login on the Lucky Draw site itself |
| 3 | Townhall apps are not open to the public: voter-list is invite-only, app prices and wording are still Indian, no signed-in test on live | Build work, then an owner code for the test |
| 4 | Home "Try a free game" and creating games from home or console do not work | Console sign-in keys and a signed-in test |
| 5 | Payment key hash sits in a Townhall file in a public repo | Rotate the key |
| 6 | US card and PayPal payments not shown to work; no real US$ payment tested | Money decision |
| 7 | Free test account end date passed on 1 Dec; one test fails because of it | Owner decision on a new date |
| 8 | lalkitabhorary.com does not answer | Site not built or pointed |

## The five domains of the 1 Dec order
| Domain | State | Not done |
|---|---|---|
| hoa.townhall-records.com (USA) | New US site 0.4.0 live; voter-list 0.26.1 live, invite-only; old addresses forward | Other three apps not open to the public |
| home.corporatetambola.com | Bingo US pages 1.6.1 live; Housie India 1.15.0 live | Lucky Draw sign-in; game sites are private from search by the 1 Nov order |
| dpdp.veridian-aios.com (India) | 0.2.0 live, nothing left unshipped, CA/CS page exists | Search checklist |
| startup.rajatsir.com | Eastern-market 1.3.0 live | Booking form takes Indian numbers only; Bangladesh payment; local languages |
| projects.projexa-ai.com (UAE) | 0.2.1 live: UAE example and search files | Token pages need noindex |

## By segment
| # | Segment | State | Done in this period | Not done |
|---|---|---|---|---|
| 1 | Corporate Games | Live | home 2.4.1, console 0.4.2, lucky draw 1.5.3, Bingo 1.6.1 (US pages), Housie 1.15.0 (India, up to 3 tickets) | Lucky Draw sign-in, creating games from home or console, pay-through-console switch off |
| 2 | Townhall Records | US HOA site live | Site 0.4.0 and voter-list 0.26.1 released 1 Dec; attendance 0.19.0 and sign-in 0.1.2 merged | Public opening, other three apps, signed-in test, phone-browser trial |
| 3 | DPDP Veridian | Live 0.2.0 | New home message released 30 Nov after two audits | Search-engine checklist |
| 4 | PROJEXA | Live | 0.2.1: UAE example and search files, released 1 Dec | Token pages need noindex |
| 5 | Lal Kitab and Jyotish | Not live | No release recorded | lalkitabhorary.com |
| 6 | Rajat Sir | Live | 1.2.0 and 1.3.0 (eastern markets) released 1 Dec | Bangladesh numbers and payment, local languages, booking limits, owner view of bookings |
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
