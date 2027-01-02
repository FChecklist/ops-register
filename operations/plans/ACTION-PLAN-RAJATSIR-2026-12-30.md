# Action plan: Rajat Sir (30 Dec 2026)

Product: rajatsir.com (sends you to startup.rajatsir.com). Buyer: college startup incubation cell. Plan only: no product code, setting or data was changed.
Checked against: live 1.7.9 (public pages and read-only addresses, 30 Dec) and `rajatsir-site` commit `2e1d2bb`.
Inputs: pull requests 581 (usability), 587 (AI operator playbook), 588 (SEO and tracking), and the owner's Audit 4 addition. Security, privacy and legal-wording items are kept in a private file and are not listed here.

P0 = stops a real customer, loses data, exposes data or takes money wrongly. P1 = confuses, breaks mobile or costs sign-ups. P2 = after release.

## First: how the operator learns of a new booking

- **Code (read, not run):** the only alert is a booking e-mail to the operator. It is sent only when the setting `BOOKING_MAIL_LIVE` is exactly `1`. With it off, the booking is saved and nothing else tells anyone. The booking screen then does not promise a call, but the steps and questions on the home page still do.
- **Not verified:** whether the setting is on today (this needs a real booking or a look at the settings). The register last recorded it as off.
- **Today, no change at all:** the operator reads the coming bookings with the owner key (`GET /api/owner/bookings`, steps in `docs/DEPLOY-RUNBOOK.md`) or in the database console. The first open day is 31 days ahead, so a fixed weekly check misses no new call. Whether the key is set was not verified.
- **Smallest lasting fix, owner setting only, no code:** set `CLOUDFLARE_EMAIL_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `BOOKING_MAIL_LIVE=1`. The register says a test reached the operator's verified mailbox; mail to bookers also needs the sending domain set up first.

## P0

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| RS-01 | The operator may not be told of a new booking (see above) | Turn on the booking alert; until then, a weekly check of the bookings list | One approved test booking to a test address; the alert arrives; the screen text matches | Yes. **A (recommended):** turn booking e-mail on after the sending domain is set up, then one test booking. **B:** keep it off and name who checks the list every week | rajatsir-site: Cloudflare settings; `functions/_lib/booking.ts` |
| RS-02 (Audit 4) | Typed details are lost on refresh, and the chosen day jumps back without notice | Keep day and fields in the browser until booked; show the date on the button | Fill, refresh, switch tabs: everything stays | No | rajatsir-site: `src/components/CallBooking.tsx` |
| RS-03 | A college cannot send an invitation on the site; the e-mail link may do nothing on a lab computer | Put the existing enquiry form on the page (college, name, e-mail, month, number of students, seminar), with a reference number and a "Copy address" button | Submit a test enquiry on a preview; reference shown; operator sees it | Yes. The form collects personal data. **A (recommended):** show it after the privacy line for it is approved. **B:** e-mail link plus "Copy address" only | rajatsir-site: `src/pages/HomeSimple.tsx`, `src/components/EnquiryForm.tsx` |

## P1

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| RS-04 | First call is a month away with no explanation where people book | "Earliest call: (date). There is a 4-week wait list." | Text shows the same date as the calendar | No | `CallBooking.tsx` |
| RS-05 | No page says if the call or seminar is free or charged | One plain line beside each offer | Line on home page and terms agree | Yes. **A (recommended):** "No payment is taken on this website. Any fee is agreed with you first." **B:** leave as now | `src/content/site.ts`, `HomeSimple.tsx` |
| RS-06 (Audit 4) | E-mail is typed twice | Fill it from the verified address | One entry only | No | `CallBooking.tsx` |
| RS-07 (Audit 4) | 31 day tiles (more than 3 choices) fill a phone screen; month reads "Jan," | Offer the next 3 open days, with "More dates" | 390 px phone: form visible without long scrolling | No | `CallBooking.tsx`, styles |
| RS-08 (Audit 4) | No Back and Next; one long page with several decisions | Three short steps: day, verify, details; a summary with "Change" | Back and Next repeatedly keeps all answers | No | `CallBooking.tsx` |
| RS-09 | The verify step has no number; the button says "step 3" | Number it and list it in the steps at the top | Read-through on phone | No | `CallBooking.tsx`, `VerifyEmail.tsx`, `HomeSimple.tsx` |
| RS-10 | Booker's e-mail promises a call even if the operator alert failed | Promise a call only when the alert went out | Unit test with a failed alert | No | `functions/_lib/booking.ts` |
| RS-11 | Times never open show as "booked" / "For Existing Clients" | Hide them, or say "Not open" | Only real bookings read as booked | No | `src/shared/booking.ts`, `CallBooking.tsx` |
| RS-12 | College button text is hard to read; "Invite" jumps above the button on phones | Dark text on orange; point "Invite" at the form | Contrast 4.5:1; one tap reaches the form | No | styles, `Layout.tsx` |
| RS-13 | Nothing to forward or share | One-page seminar PDF, ready WhatsApp message, share button after booking or enquiry | Open both on a phone | No | `HomeSimple.tsx`, `public/` |
| RS-14 | No "add to calendar", booking slip or clear change/cancel link | Add all three | File opens in a phone calendar | No | `CallBooking.tsx` |
| RS-15 | Real e-mails never checked on a phone | One test of each e-mail, record the result | Inbox, not spam; readable | Yes. **A (recommended):** allow one test of each to an owner test address. **B:** skip | rajatsir-site: `docs/` |

## P2

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| RS-16 | No college admin area, student list, attendance or group booking (playbook, not built) | Build after release, if colleges ask | Per feature | Yes (database). **A (recommended):** after release. **B:** now | new pages, `migrations/` |
| RS-17 | No screen for the operator's bookings list | Simple owner page over the existing list | Key required; list matches | No | `functions/api/owner/` |
| RS-18 | Missing `favicon.ico`; unused Thank you page; three names for the same call | Add icon, remove page, use one name | No 404; one name | No | `public/`, `src/` |
| RS-19 | No visit measurement; FAQ and search data incomplete | Use the drafts in pull request 588 | Checks in that report | Yes (privacy wording). **A (recommended):** wording first. **B:** skip tracking | rajatsir-site: `index.html`, `public/` |

Not verified: real phone and WhatsApp browser, real e-mail delivery, a real booking, the live settings.
