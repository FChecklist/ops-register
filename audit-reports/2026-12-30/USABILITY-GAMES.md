# Games: human usability and adoption audit (30 Dec 2026)

Buyer: HR team. Users: employees. Read-only audit: nothing in any product was changed, no form was sent, no sign-in, no payment, no e-mail, no game was created.

**How it was checked.** Public pages fetched live and viewed in a headless browser at phone width (390 px). Signed-in screens, organiser set-up, payment, e-mails and PDF were judged **from code** (default branches of 29 Dec) plus the public scripts served live; those lines say "from code". Click counts and times are **estimates**, not walked.

**Live versions seen:** home 2.6.26, console 0.5.19, Corporate Housie 1.17.41, Corporate Bingo 1.13.6, Corporate Lucky Draw 1.7.20 (all match `VERSIONS.csv`).

**Private findings exist.** They are kept outside this public repository.

## 1. Executive snapshot

**Verdict: Not Ready.**

The public pages are clear and the player's side is light (no app, no OTP, no password). But an HR person cannot yet get proof of deletion, can lose set-up work, meets two different organiser screens, and reads instructions that no longer match the product.

**Time and clicks to publish** (first paid Housie game, simple defaults, from code, not walked): **about 21 taps and 4 typed entries** (e-mail, 6-digit code, ID list, mobile number), **about 10 minutes** plus the wait for the code. Paying adds about 4 to 6 taps (not walked). First result: after the game is played; the report e-mail is promised within 3 hours.

## 2. Scorecard

| Parameter | Score (1-10) | Key evidence / biggest friction | Status |
|---|---|---|---|
| Ease of use | 5 | One clear "Create" path and ready-made defaults. But the organiser screens change by game, by free or paid, and by the clock; a reopened draft shows blank answers. | PARTIAL |
| Ease of adoptability | 4 | One link to share is easy. But real games ask for an ID list that must be pasted (no file upload on the new Housie screens), the free trial uses other screens than the paid game, and the guide describes a different product. | PARTIAL |
| UI / UX | 6 | Public and player pages read well on a phone. Join screen is wordy; cookie box hides the sign-in button on a phone; small layout faults in the demo. | PARTIAL |
| Ease of payments | 5 | Prices are clear (INR and USD, no GST, UPI/card/net banking named). "Moneypenny Credits" is an extra idea to learn; no GST invoice; refunds come back as credits; no box for company name on the console pay screen. Checkout not walked. | PARTIAL (checkout NOT VERIFIED) |
| Ease of refer | 4 | Players get a WhatsApp share button when a game ends. The HR organiser gets no "tell a peer" prompt after a successful game; "Refer & earn" is only a footer/menu page. | PARTIAL |

## 3. Universal criteria

| # | Criterion | Status | Where the friction is |
|---|---|---|---|
| 1 | Self-explanatory end to end | PARTIAL | Housie organiser: a "Use the previous screens" link at top and bottom gives the buyer a choice they cannot judge. |
| 2 | Plain language | PARTIAL | "Moneypenny Credits needed / Credits to buy" at payment; "Bogey" in player rules; the Housie join screen also explains Bingo and Lucky Draw rules. |
| 3 | Selection-first inputs | PASS (from code) | Occasion, audience, size, prizes and time are buttons, ticks or drop-downs. |
| 4 | Minimal typing | PASS (from code) | E-mail, code, mobile number, ID list. Players type one ID (or a mobile number on older or demo games). |
| 5 | Back / Next and draft safety | FAIL (from code) | Housie new screens do not refill saved answers when a draft is reopened, so pressing Save again writes the defaults over them. After step 1 of a new game the address has no game number, so a refresh leaves the draft (it stays in My games). |
| 6 | Audit trail | PARTIAL (from code) | A detailed internal log exists (time, network, device). The organiser sees only "Who asked and who was let in", the game log and AI calls, with no full export. |
| 7 | Mobile and WhatsApp | PARTIAL | Player join needs no app, OTP or password, and warns about in-app browsers. A live join of a real game was NOT VERIFIED. |
| 8 | Completion, errors, deletion proof | FAIL | A bad game link explains itself very well. But there is no deletion certificate, reference number or count the organiser can download and file. |

## 4. Simple default set-up (3 inputs: tickets, budget, players)

**Cannot be published with only these three.**

| Asked input | What the product does |
|---|---|
| Number of players | Drop-down "How big is your game?", smallest paid size already chosen. |
| Number of tickets | Buttons, default 1. |
| Budget | **Not asked anywhere.** The price follows the size. Each prize has an optional "worth up to" box; there is no prize budget or total. |

Everything else that stands between HR and a published game: e-mail and 6-digit code; choose the game; occasion (nothing pre-picked); date; time; (time zone pre-set); audience card (pre-picked); ID list, or approve each person by hand; save each step; e-mail and mobile number again on the publish step; tick the terms; Publish; then pay.

Suggested "Quick game": ask players and date/time only; pre-pick occasion, tickets, audience and prizes; make the ID list, brand and breaks optional and editable after publish.

## 5. End-to-end surface audit

### Landing pages and onboarding
- Home (`home.corporatetambola.com`) is clear: who it is for, three games, "Free up to 10 people", privacy promise, contact.
- "Free up to 10 people" goes to an e-mail sign-in first; nothing says so on the button.
- Phone, first visit to the console: the cookie box covers the "Get your code" button.
- Housie landing is out of date against the product: it says players "type their mobile number", "Mobile number only", "Paste or upload mobile numbers", and to open a number screen at "console, step 6". From code, new real games ask for an ID, the new screens take a pasted ID list only and have five steps, and the previous screens hide the number-screen link.
- Bingo landing says players "type their name"; from code, a new Bingo game asks for an ID. It also says "Made for HR and People teams in the USA" above a rupee price table.
- Set-up time is given as "about 2 minutes" (AI), "about 15 minutes" and, at the end of the video, "about five minutes".
- A test link meant for internal use is visible in the Housie footer.
- The price example on "Refer & earn" (₹4,999 for one large game) is not in the price list.

### Organiser steps (from code)
- Housie new screens: Date and time, Who is this game for, Tickets and prizes, Brand and Breaks (optional), Check and publish. Buttons and drop-downs, with a read-back before publish. Good.
- Which screens open depends on the path: free games open the previous screens; a paid Housie game opens the new ones; from 15 minutes before the start to 4 hours after it, and for host-called or press-Start games, the previous ones open. Bingo and Lucky Draw use the previous screens only.
- Console "Start from an earlier game" is a real time saver for repeat events.

### Player
- One ID box (or mobile number), a terms tick, "Ask to join the game". Light and private.
- Above the box: a bold rule about three games, a welcome line, a three-step strip and three tips. On a phone this pushes the box far down (from code).
- An ID not on the list waits for the organiser's yes, one person at a time.
- Video demo is good practice, but it is labelled "VIDEO" although it is playable; at 390 px the game name in the header is cut off; the prize reads ": Demo prize" on a new line; "still to win" is listed twice.

### Dashboards (from code, signed in: NOT VERIFIED live)
- Console: Home shows the next game and a short "To do" list; Billing has "To pay", "Paid", a payment link for the finance team and a CSV download. Good.
- Housie dashboard: share card with Copy link, Copy message and WhatsApp. Good.

### Payments, invoice, refunds
- Price list is public and simple; only the organiser pays; the game starts only when paid.
- Payee, Razorpay, "GST is not charged" and the refund rule are stated plainly. A cancelled paid game returns credits (valid at least 365 days), not money.
- HR finance has no GST invoice, purchase order or bank transfer route.
- Invoice numbering and an invoice link exist (from code). Invoice layout, checkout and instant confirmation: NOT VERIFIED.

### E-mails, results, PDF (from code; no mail received, no PDF built)
- The report goes to Organiser and Hosts as a link; the PDF is built on the reader's own device.
- **The link works 19 hours after the game.** A Friday-evening game can be lost by Saturday afternoon. A reminder is sent before it ends, and the e-mail states the exact time.
- The report e-mail shows other games; it has no "tell a colleague" line.

### Data deletion and proof (mandatory for Games)
| Step | What HR gets (from code) | Gap |
|---|---|---|
| Automatic deletion (about 20 hours after the end; promise is 24) | E-mail "Your guests' personal data has been deleted" with game name, game number and time | No count, no reference number, nothing to download |
| "Delete all participant data" on the previous screens | Confirm question, then "N participants deleted" on screen | No e-mail, no record to keep |
| "Delete all participant data" on the Housie new dashboard | One line "Participant data deleted." | **Green button, deletes on one tap, no "are you sure?"** (confirmed in the live script; not pressed) |
| Delete by replying to the report e-mail from the registered address | Code, reply, then an e-mail "Deleted" | Best of the routes, still no certificate |
| What is kept | Public table on the privacy page, 365 days for winners and records | Clear. Good |

Actual removal from the database: NOT VERIFIED.

### Referral loop
Player finish screen: share and WhatsApp buttons. Footer and menu: "Refer & earn" (mobile number to join, commission explained). Nothing at the organiser's success moment.

## 6. Action plan

### P0 blockers
| # | Problem | Plain fix |
|---|---|---|
| P0-1 | No proof of deletion an HR team can file. | After every deletion (automatic or by button) e-mail and show a downloadable "Deletion certificate": game name and number, date and time with time zone, how many records, who or what deleted, what is kept and until when, reference number. Keep it available in the console. |
| P0-2 | Housie new dashboard deletes all participant data on one tap. | Add a confirm step that says what is lost and offers the report download first. Make the button red. |
| P0-3 | Reopened Housie draft shows blank answers and can overwrite them. | Fill every step from the saved game; put the game number in the address after step 1. |
| P0-4 | Landing pages and guides describe mobile numbers, upload and a number screen the product no longer shows. | Make the words match today's screens, or restore the feature. |
| P0-5 | Organiser screens differ by game, price and time of day. | One set of screens for set-up and game day in all three games. |
| P0 | Private findings. | See the private file; treat its top item first. |

### P1 adoption polish
- A "Quick game" path: players, date and time, Publish.
- ID list from an Excel or CSV file on the new screens, with a sample file.
- Say "Pay ₹X by UPI, card or net banking"; move "credits" into small print. Add company name and tax number boxes for the invoice.
- After a good game: "Tell another HR team" with WhatsApp and e-mail, in the console and report e-mail.
- Stop the cookie box covering the main button on phones.
- Shorten the join screen; show only that game's rule; put the ID box near the top.
- Give the organiser an exportable activity record.
- Tell HR on the publish screen that the report link ends 19 hours after the game.

### P2 nice to have
- Rename "VIDEO" to "Try it"; fix the cut-off header, the stray colon and the double prize list in the demo.
- One set-up time claim; one price example that matches the price list.
- Remove the internal test link from the footer.
- Fix the Bingo "USA" line or show US dollars with it.

## NOT VERIFIED, and what is missing
- Signed-in console and organiser screens live: needs a signed-in session (none used).
- Payment, Razorpay window, invoice: needs a real or test payment.
- Every e-mail as received, and the report PDF: needs a played game and a mailbox.
- A real player join, waiting room, claim and results on a phone and inside WhatsApp's browser: needs a running game.
- Actual deletion of data: needs database read access on a finished game.
- Owner demo links: not used, because opening a game writes data.
- Lucky Draw and Bingo organiser set-up were only spot-checked in code.
- Screen reader and keyboard use: not tested.
