# Final report, 20 segments (order of 28 Nov to 2 Dec 12:00 IST)

**Status of this file: DRAFT, written 1 Dec, last updated about 21:45 IST. It will be updated before 2 Dec 12:00 IST.**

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
| home.corporatetambola.com | Bingo US pages 1.6.1 live; Housie India 1.15.0 live | Lucky Draw sign-in |
| dpdp.veridian-aios.com (India) | 0.2.0 live, nothing left unshipped, CA/CS page exists | Search checklist |
| startup.rajatsir.com | Eastern-market 1.3.0 live | Booking form takes Indian numbers only; Bangladesh payment; local languages |
| projects.projexa-ai.com (UAE) | 0.2.0 live with UAE example | robots and sitemap |

## Evidence
`releases.csv`, `audits.csv`, `pending.csv` in this repo; audit texts in marketing-ledger `boss/`.
