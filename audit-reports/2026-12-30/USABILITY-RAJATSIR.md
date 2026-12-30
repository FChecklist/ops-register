# Usability and adoption audit: Rajat Sir (30 Dec 2026)

**Product:** startup.rajatsir.com (rajatsir.com and www.rajatsir.com send you there). **Buyer in scope:** college startup incubation cell. **End audience:** students and founders.
**Live version audited:** 1.7.9 (public `/version.json`). **Code read:** `FChecklist/rajatsir-site` master `2e1d2bb`.
**Change made:** none to product code or settings.

**How it was inspected**
- Public pages and public read-only addresses.
- A private headless browser at phone size (390 x 844) and desktop size (1366 x 768). Every request that could write or send was blocked or answered inside that browser. The "code sent", "signed in" and "booking done" screens are therefore **simulated screens of the real live page**. No e-mail, booking or payment was made.
- Anything about e-mails, the owner's side or switched-off payment is **from code** and labelled so.

**Private findings exist.** They are kept in a private file and are not described here.

## 1. Executive snapshot

**Verdict: Not Ready** for an incubation cell. The founder's own 30-minute booking works as a screen flow but needs polish.

| Question | Answer |
|---|---|
| Time and clicks for a coordinator to publish a batch or event (default simple mode) | **Cannot be done on the site.** There is no set-up, batch, event or student list. The only route is writing an e-mail, then waiting for a reply. No published result ever appears on the site. |
| College e-mail route | 2 taps to open the mail app, then type 4 facts. Estimate 3 to 5 minutes (not timed with a person). |
| Founder booking one call (phone) | About 12 taps and 5 typed entries (e-mail, code, name, mobile, e-mail again). Estimate 3 to 5 minutes plus waiting for the code. |
| How soon the call can happen | **31 days away at the earliest.** On 30 Dec 2026 the first day offered was 30 Jan 2027. |

## 2. Scorecard

| Parameter | Score | Key evidence and biggest friction | Status |
|---|---|---|---|
| Ease of use | 4/10 | Founder booking is one page with a tap calendar. A coordinator has nothing to "use": only an e-mail link. First free day is a month away with no explanation on the booking section. | PARTIAL |
| Ease of adoptability | 2/10 | A cell cannot replace its Excel or WhatsApp routine: no batch, no student invite, no list of who booked, no results. Only one founder call can be booked per day. | FAIL |
| Ease of UI / UX | 6/10 | Clean, readable, no sideways scrolling on phone. But 31 day tiles take almost a whole phone screen, month reads "Jan," with a stray comma, and the college e-mail button text is hard to read (contrast 2.0 to 1). | PARTIAL |
| Ease of making payments | 3/10 | No page says whether the call or seminar is free or charged, or how a college pays. Terms 4.4 says no payment is taken on the website. Online payment exists in code but is switched off (public status address says off). | NOT VERIFIED (checkout), FAIL (price clarity) |
| Ease of refer | 1/10 | No share, WhatsApp or "tell a friend" button anywhere, including after booking. Only the owner's social links and a link preview card (preview inside WhatsApp NOT VERIFIED). | FAIL |

## 3. Universal criteria

| # | Criterion | Result | Where the friction is |
|---|---|---|---|
| 1 | Self-explanatory end to end | PARTIAL | "Book your call" lists 3 steps and leaves out verifying the e-mail. No reason given for the month's wait. Free or paid is not said. |
| 2 | Plain language | PARTIAL | Three of four time slots say "For Existing Clients". One thing is called "call", "1st discussion" and "Consultation". Error messages are plain and good. |
| 3 | Selection-first inputs | PARTIAL | Day tiles and one topic dropdown. 0 radios, 0 checkboxes. 5 required typed entries plus 1 optional note. College route is 100 percent free typing in an e-mail. |
| 4 | Minimal typing | FAIL | The e-mail is typed to get the code and typed **again** under "Your details", although the site already knows it. |
| 5 | Back / Next and draft safety | FAIL | No saving. Tested: name, mobile and topic were typed, the page was refreshed, all were empty. The chosen day goes back to the first free day, which also happens when the sign-in link reloads the page. No Back or Next (single page). |
| 6 | Complete audit trail | FAIL | No screen lets a coordinator, student or founder see or export who did what and when. Details are in the private file. |
| 7 | Mobile and WhatsApp | PARTIAL | Layout fits the phone. Booking needs a jump to the mail app and back. The page only notices the sign-in link if it opens in the same browser. A real phone and the WhatsApp in-app browser are NOT VERIFIED. |
| 8 | Completion and error states | PARTIAL | Good: clear "request is received" card with date, time and booking number; clear sign-in errors. Weak: the college e-mail link gives no confirmation and does nothing visible on a computer with no mail app; change, cancel and deletion are by e-mail only. |

## 4. Simple default set-up

Proposed default in the brief: college or cell name, coordinator name and e-mail, batch or event details.

**Can it be published with only those? No. It cannot be published at all.**

| What the site asks today | Extra or blocking |
|---|---|
| College route: an e-mail with college, **city**, **who will attend**, **which seminar** | City, attendees and seminar choice are extra. Coordinator name and e-mail are not asked but come with the e-mail. Default "full series" would remove one choice. |
| Founder route: day, e-mail, 6-digit code or link, name, mobile, e-mail again, topic (optional), note (optional) | The second e-mail box is unnecessary. Name and mobile are needed. Topic and note are rightly optional. |

**Suggested default:** one short form with College / cell name, Your name, Your e-mail, Batch or event (month dropdown, approximate number of students dropdown, seminar dropdown already set to "Full series"). Then an on-screen reference number and a confirmation e-mail.

## 5. End-to-end surface audit

**Landing page and first steps**
- Two clear cards, "For colleges" and "For founders". This is the best part of the page.
- The header button "Invite Rajat Sir" lands at the top of the college section. On a phone the actual invite button is below five seminar cards.
- A college committee finds no seminar length, format or platform, group size, language, fee or coach background to approve the invitation with. No one-page PDF to forward.
- The headline asks "WHY?" and offers "Choice 1: Be a sceptic". A first-time coordinator may not see what is being offered to the college from these lines. Wording is the owner's call.

**Founder booking, step by step**
1. Pick a day: 31 tiles, a day already selected. On a phone they take almost a whole screen and push the e-mail check and details far down.
2. The time: fixed at 11:00 to 11:30 AM India time. Three greyed slots add height and questions.
3. Verify e-mail: the box has no step number, sits above "3. Your details", while the disabled button says "Verify your e-mail first (step 3)".
4. Code screen: two options explained clearly, with "send a new code". Good.
5. Details: labels are clear. The book button does not repeat the chosen date, so the user cannot see it at the moment of pressing.
6. Done: clear card. No "add to calendar", no download, no share, no change or cancel button (cancel is in Terms 4.5, by e-mail).

**Dashboards**
- Coordinator: none. Student or founder: none, no "my booking" view.
- Owner (from code): a list of coming bookings for the owner only, with no screen made for it.

**Payments, invoice and refunds**
- No live checkout: NOT VERIFIED. From code, a payment step after booking is built and switched off.
- No quotation, GST invoice or receipt route for a college. Refund wording: none, as no payment is taken.

**E-mails, results and PDFs**
- Sign-in e-mail (from code): subject carries the code, short text, 15-minute life, plain. The Privacy Notice says it can come from a different domain (veridian-aios.com), which may look unfamiliar to a student.
- Booking confirmation to the booker (from code): date, time, mobile, booking number. It is sent only when an owner switch is on. Whether it is on: NOT VERIFIED (missing: a real test booking to a test mailbox).
- If Rajat Sir is not alerted, the done card drops the promise of a call and asks the user to follow up by e-mail, while the steps above and the FAQ still promise a call. Seen on the simulated screen; which version real users get is NOT VERIFIED.
- From code, the booker's e-mail still says Rajat Sir will call even when the alert to him failed.
- Results, certificates, attendance, PDFs: none exist.
- Delivery to inbox or spam, and how e-mails look on a phone: NOT VERIFIED. Whether mail to with@rajatsir.com arrives: NOT VERIFIED (public mail records point to a forwarding service; no test mail sent).

**Audit log:** see criterion 6. **Data deletion:** not mandatory for this product; by e-mail to with@rajatsir.com only, with no on-screen proof.

**Referral loop:** none.

**Small items:** `/favicon.ico` answers 404. A "Thank you" page is still published although no form on the current page leads to it.

## 6. Prioritised action plan

**P0 blockers**

| # | Issue | Plain fix |
|---|---|---|
| P0-1 | A college cannot invite or set up anything on the site; the only route is an e-mail link that may do nothing on a lab computer. | Put a short invite form on the page (fields in section 4) with a reference number and confirmation e-mail. Keep the e-mail address beside it with a "Copy address" button. An enquiry form already exists in the code but is not on the page. |
| P0-2 | Earliest call is 31 days away and the booking section does not say so or why. | Write "Earliest call: (date). There is a 4-week wait list." above the calendar. Whether to open nearer days is the owner's decision. |
| P0-3 | Nobody can tell if the call or seminar is free or charged. | One plain line beside each offer. Owner's decision, as price lines were removed on his order on 14 Dec. |
| P0-4 | Typing is lost on refresh, and the chosen day can change without the user noticing. | Keep the day and fields in the browser until booked; show the chosen date on the button: "Book 30 Jan, 11:00 AM". |

**P1 adoption polish**
1. Do not ask the e-mail twice: fill it from the verified address and show "Verified: name@...". Today a difference between the two is reported only after pressing Book.
2. Coordinator pack: a ready WhatsApp message and link to invite founders, and a one-page seminar PDF for approval.
3. Share button after booking and after a college enquiry.
4. "Add to calendar" and a downloadable booking slip; a clear change or cancel link.
5. Phone calendar: show one week or month at a time, or a date dropdown; fix "Jan,".
6. Make the college e-mail button text dark on orange (now pale yellow on orange).
7. Number the verify step and list it in the 3 steps at the top.
8. Point "Invite Rajat Sir" straight at the invite box.
9. If a cell needs many founders: a way to reserve several days or a group session, plus a simple list of who booked (owner decision).
10. Send one real test of each e-mail on a phone and record the result.

**P2 nice to have**
- Replace "For Existing Clients" with "Not open" or hide those slots.
- Use one name for the founder call everywhere.
- Before payment is ever switched on, show the rupee sign instead of "Rs" and add invoice and refund wording.
- Add a favicon.ico and remove or reuse the Thank you page.

## Not verified

| What | What is missing |
|---|---|
| Real e-mails, their look and delivery | A test mailbox and permission to send |
| A real booking and the owner alert | Permission to book; owner's view of the switch |
| Real phone, WhatsApp in-app browser, screen reader | A device test |
| Payment, invoice, refund | Payment is switched off |
| Owner side and server logs | No sign-in was made |

**Register note:** `NOW.md` still says 1.7.9 is built and not live; the public `/version.json` shows 1.7.9 on 30 Dec 2026. Not edited here.
