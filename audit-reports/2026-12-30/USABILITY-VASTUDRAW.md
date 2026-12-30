# Human usability and adoption audit: Vastu Draw (VDRW)

Date: 30 December 2026. Buyer looked at: an astrology and Vastu consultant working alone and with clients. Read-only audit: no product code or setting was changed.

## What was looked at, and how

- Live address https://vastu-draw.pages.dev, version 1.5.0 (`/version.json`, read 30 Dec 2026). Source read at `FChecklist/vastu-draw` commit `033dfba`.
- Walked in a separate headless browser with an empty profile, set to a 390x844 phone screen (also checked 360x640 and 1366x768). The plan used was a made-up 4-room drawing made for this audit. No one's real drawing was opened.
- This is one AI reviewer pretending to be a first-time user. It is not a test with a human and not a real phone.
- NOT VERIFIED: a real phone camera photo; a hand-drawn or messy plan; PDF upload; DXF upload; more than one floor; placing items and adding photos; the Android or iPhone print/save window; opening inside the WhatsApp browser; how long it takes a real consultant.
- There is no e-mail, sign-in, payment or server account in this product, so those surfaces do not exist to be checked.
- Security, privacy and money findings exist. They are not in this public file.

## 1. Executive snapshot

**Verdict: Not Ready** (for a consultant to run client work on it). The drawing and measuring flow itself works and is well guided; what stops adoption is handling many clients, sending the report, and trust in the report that goes to the client.

**Time and taps to a first report** (clean printed plan, landing page to report on screen):

| Path | Taps | Typing |
|---|---|---|
| Shortest: no size set, no names | about 22 | none |
| Usual: one real length, client, house number, consultant name, save as PDF | about 31 | 1 number, 3 text fields |

Time: **about 8 minutes for a first-time user (an estimate, not measured with a human)**. Reading the plan picture took between 30 seconds and 2 minutes on a slow laptop the first time. A messy plan that needs walls fixed: NOT VERIFIED.

## 2. Five-parameter scorecard

| Parameter | Score (1-10) | Key evidence / biggest friction | Status |
|---|---|---|---|
| Ease of use | 6 | Every step says "What to do now" and Next explains why it is off. But 10 steps, plus a 6-screen upload sub-wizard inside step 1, about 31 taps, and North is asked twice | PARTIAL |
| Ease of adoptability | 3 | One drawing per phone. "Start again" removes the last client. No client list, no share button, consultant name not remembered, phones only | FAIL |
| Ease of UI / UX | 7 | Clean, large buttons, fits 360 px. Weak spots are in the client report (codes, internal wording, blank areas) | PARTIAL |
| Ease of making payments | not scored | No price, checkout, invoice or refund exists. Terms and privacy pages say the app is free; the app screens themselves do not | NOT VERIFIED (nothing to inspect) |
| Ease of referring | 1 | No share or WhatsApp button, no "tell a colleague" link, and the report does not carry the app address | FAIL |

## 3. Universal criteria check

| # | Criterion | Result | Where the friction is |
|---|---|---|---|
| 1 | Self-explanatory end to end | PARTIAL | The first screen does not say what the app is for, who it is for, or that it is free. No help link (a user guide exists in the repo but is not linked) |
| 2 | Plain language | PARTIAL | "Gate S7", "padas", "Centre of gravity", "True north correction", "DXF", corner codes C1 to C10; "these details go at the top of the report" starts with a small letter |
| 3 | Selection-first inputs | PASS | Room names (read from the picture and offered in lists), property type, floor, door sizes and ceiling are lists |
| 4 | Minimal typing | PARTIAL | Step 6 offers 6 number boxes for compass readings; client details are asked in two places (step 10 fields and the "About this plan" pop-up); consultant name is typed again for every client |
| 5 | Back / Next and draft safety | PARTIAL | Back, Next and Undo on every step; drawing and details survive a reload. But reload returns to step 1 with the upload buttons showing again, progress inside the upload sub-wizard is lost, and the app adds no history, so the phone Back button leaves it |
| 6 | Audit trail | FAIL | No record of who did what and when, no export. The report shows a date only: no time or time zone. No IP or device ID (the app has no server; collecting these needs an owner decision and a privacy notice change) |
| 7 | Mobile and WhatsApp friendliness | PARTIAL | Phone layout works, no login or OTP, opens without internet after the first visit. No way to share to WhatsApp. WhatsApp in-app browser NOT VERIFIED |
| 8 | Completion and error states | PARTIAL | Very good: a broken file says what happened and what to do; deleting asks first and names what goes. Missing: nothing confirms that a report was saved |

## 4. Simple default setup audit

Proposed default for this product: client or property name, plot/room dimensions, North.

**Can it be published with only these? No.**

| What the app needs today | Comment |
|---|---|
| A drawing (photo, PDF, picture, DXF) or walls drawn by hand | There is no "rectangle: length x breadth" quick start |
| Confirm the walls | Reasonable check, one tap |
| At least one door | Required before step 4; not in the proposed default |
| Confirm the centre | One tap |
| Confirm North | One tap; it can be done with no North entered at all (see P0-1) |
| Passing through Items, Entrances, Areas, Photos | Four extra Next taps |

Extra screens in the upload sub-wizard that could be skipped for a clean picture: turn, straighten, pick floor, check text, size/walls/North, "ready to put into your drawing".

Client name, house number, consultant name and notes are optional (good). Dimensions are optional: one known length is set by tapping its two ends and typing it.

## 5. End-to-end surface audit

| Surface | What works | Friction |
|---|---|---|
| Landing and onboarding | Opens straight into step 1 with three big choices and a sample drawing | No introduction, no help, no contact inside the app |
| Upload sub-wizard | Room names read correctly; progress timer while reading | Second step bar inside step 1; size set by tapping points; "North arrow points: Up" is preselected; walls found on a clean plan still need confirming |
| Steps 2 to 5 | Rooms named and coloured automatically; door added with two taps; centre found by itself | Door is compulsory |
| Step 6 North | Chakra drawing is clear; checks that the two readings are opposite (from source) | Readings below the fold on a phone; no use of the phone compass; Confirm North works with nothing entered |
| Steps 7 to 9 | Door gate and zone table; area chart; photos optional | Tables need scrolling inside a small lower panel |
| Step 10 and report | One "Open report" button, "Print or save as PDF" | "Open report" sits above the fields it needs; no share |
| Report / PDF (5 pages for a 4-room home) | Plan, chakra, entrances, rooms, floor share chart and table, notes, signature line | "Astro layer: owner's Astro Vastu table (source not published)" is printed for the client; the 12-sign layer and table are on by default; sign ring is drawn without names (names only in a table after it); corner and wall codes on the client plan; "Items: No items here." and "Not counted: nothing"; "Facing in: not recorded"; ceiling 10 ft printed though never asked; no consultant phone or logo; a pale bar on page 1 and a pale block over much of page 5 (seen in Chromium print-to-PDF; phones NOT VERIFIED); the print file name does not include the client (page title is always "Vastu Draw") |
| Dashboards (consultant, client) | none | No consultant dashboard or client list. The client gets only a file the consultant sends by hand |
| Payments, invoicing, refund | none | Free; nothing to inspect |
| E-mails | none | Not part of the product |
| Audit log stamping | none | See criterion 6 |
| Data deletion | "Start again" warns first and says to download first; the privacy page explains deletion | No deletion proof (not required for this product) |
| Laptop or desktop | A clear one-line page | Dead end: no QR code or "copy link" to move to the phone. Phones-only is an owner decision of 23 Dec 2026 |
| Referral loop | none | See scorecard |
| Other pages | Privacy, terms and 404 load; only the app's own address was contacted during the walk | `/sample.html` still says "A sample plan is not part of this release", although step 1 has a sample button |

## 6. Prioritised action plan

### P0 blockers

| # | Exact issue | Plain fix |
|---|---|---|
| P0-1 | "Confirm North" works with no compass reading and no chosen direction. The report then prints gates and zones from the preset "top = North", and also prints "Compass at the main entrance ... not recorded" | Ask one clear question: "How do you know North?" (compass readings / North arrow on the plan / I set it by hand). Keep Confirm off until answered. Print that answer in the report; never say "Compass" when there were no readings |
| P0-2 | One client at a time. The next client means "Start again", which removes the last one unless a `.draw` file was downloaded | Add "My clients" on the phone: list, open, copy, delete; keep every job until the consultant deletes it |
| P0-3 | No way to send the report to the client from the app | Add "Share PDF" (phone share window, so WhatsApp works) with a file name such as `Vastu-report-ClientName-date.pdf` |
| P0-4 | Client report carries internal wording: "owner's Astro Vastu table (source not published)" | Replace with a client-safe line, or show it only on screen; let the consultant choose whether the 12-sign layer goes into the report |

### P1 adoption polish

1. A "client copy" report: hide corner and wall codes, empty sections, "not recorded" lines and unasked ceiling height; put the sign names on the ring; fix the blank areas.
2. Consultant profile (name, phone, logo) saved once and printed on every report.
3. One place for client details, and place "Open report" below them.
4. Fewer upload screens for a clean picture: one "Looks right" screen for turn, floor, text and size; do not ask North twice.
5. Quick start "length x breadth + North" so the simple default needs no drawing.
6. Resume on the last step after reload, keep upload progress, make the phone Back button go back one step.
7. First screen: one line on what it does, "free, no sign-in", and a Help link.
8. Share and referral: "Send Vastu Draw to a colleague" after a report, and a small app address in the report footer (owner to decide).

### P2 nice to have

1. Hide the "Sync" button until sync exists (today it opens "Sync is not available yet").
2. Update or remove `/sample.html`.
3. Desktop page: QR code and "copy link".
4. Hindi option.
5. Read the direction from the phone compass as a helper.
6. Records: the product `CHANGELOG.md` still says 1.5.0 "Not deployed" while 1.5.0 is live.
7. Text copied from the PDF plan comes out with doubled letters.
