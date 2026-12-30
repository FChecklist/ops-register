# Townhall: human usability and adoption audit, 30 Dec 2026

Buyer looked at: a housing society committee. End users: society members. Product looked at: Townhall only. Read-only: nothing was changed, no form was sent, no e-mail, no payment, no sign-in.

**How to read the evidence.** `LIVE` = seen in the public pages or public read-only answers on 30 Dec 2026. `CODE` = read in the source; the screen was not clicked. The main screen scripts of the voter list app and of the meetings app are the same in the live site and in the repository, so `CODE` findings on those screens describe what is live. `NOT VERIFIED` = could not be looked at.

**Sources:** townhall-records `54bfc91`; voter-list `53520ea`; public sites 0.8.5; voter list 0.27.7; meetings app 0.4.1; attendance 0.20.1 (public page and its script only). Open voter-list pull requests 49 and 50 are not live and are not scored.

**Private findings exist** (security, privacy and money). They are kept outside this public repository and are not described here.

## 1. Executive snapshot

**Verdict: Not Ready.**

The voter list tool is carefully written and most screens say what to do next. But a committee cannot start on its own, the setup speaks to American homeowner associations, an existing Excel list cannot become a published list without every member signing in first, and meetings and elections cannot be run.

**Time and clicks to publish (default simple way).** These are estimates counted from the code, not timed on screen.

| What is published | Clicks / taps | Typed fields | Time for a person | Condition |
|---|---|---|---|---|
| Draft voter list with 1 person added by hand | about 13 (including copying the e-mail code) | 8 | about 5 minutes | Only after the company has added the Organizer's e-mail by hand. The wait for that step is unknown. |
| Final (frozen) list, after the draft | about 5 more | 2 more (event name, the word FREEZE) | 2 minutes | Final checks must be clear |
| Draft list for 100 flats, adding by hand | 200 or more | about 500 | 2 to 4 hours | One "Add a person" box per person |
| Draft list for 100 flats, by Excel upload | not possible on day one | | days | Uploaded people count only after each one signs in, confirms and is approved |
| A meeting or election | cannot be published today | | | See P0-6 |

## 2. Five-parameter scorecard

| Parameter | Score | Biggest friction (evidence) | Status |
|---|---|---|---|
| Ease of use | 3/10 | No self-start: the sign-in screen says the company sets up each Organizer first, and offers no button or contact to ask (`LIVE` script). Setup is US-only. | FAIL |
| Ease of adoption | 2/10 | An existing Excel list arrives only as "invited", and nobody is e-mailed (`CODE`). No reminders. No message to the committee when records are waiting. | FAIL |
| Ease of UI / UX | 5/10 | One page, numbered steps, plain helper text, confirm boxes (`CODE`). Layout on a laptop and a phone was not seen. | PARTIAL (visual NOT VERIFIED) |
| Ease of making payments | 2/10 | Nothing can be bought. Four different price sets are showing. "Moneypenny Credits" is not explained. No word on UPI, GST invoice or cancellation (`LIVE`). | FAIL |
| Ease of refer | 1/10 | No "recommend us" step anywhere. The only share button sends the voter link to members (`CODE`). | FAIL |

## 3. Universal criteria

| # | Criterion | Result | Where the friction is |
|---|---|---|---|
| 1 | Self-explanatory end to end | PARTIAL | Voter list steps explain "what happens next". Organizer sign-in is a dead end for a new buyer. The voter list screens have no link to Attendance, Meetings or Elections. |
| 2 | Plain language | PARTIAL | Voter screens are plain. "Fingerprint", "Ed25519", "Moneypenny Credits" appear unexplained. The activity log download uses lines such as `POST /api/lists/:sid/records/decide`. |
| 3 | Selection first | PARTIAL | Voter list setup: about 5 choice controls and 5 typed or picked fields. Meetings app: about 8 choices and 12 typed or picked fields. State is free text in the voter list. |
| 4 | Minimal typing | PARTIAL | Registration number is compulsory in the voter list with no "not yet registered" choice (the meetings app has one). Every correction needs a typed reason. |
| 5 | Back / Next and drafts | FAIL | Voter list has a step bar and "Change" buttons, no Back / Next. Typed but unsent form text is lost on refresh. The meetings app has Back / Next on five screens, but a refresh or closed tab loses all of it. |
| 6 | Audit trail | PARTIAL | Signed trail shows when, what and who (by role), and can be downloaded. The activity log download has technical action names. Other points are in the private file. |
| 7 | Mobile and WhatsApp | PARTIAL | `CODE` only: member must leave WhatsApp to fetch an e-mail code; documents over 400 KB are refused (most phone photos are bigger). Real phone behaviour NOT VERIFIED. |
| 8 | Completion and error states | PARTIAL | Many clear errors. But: "N people invited" when no e-mail goes; approving uploaded people says "0 approved ... changed meanwhile or are your own"; a person not yet added is told a code is on its way; meetings setup fails only at the last button. |

Data deletion with proof is mandatory only for Games, so it is not scored here. For information: a member can withdraw their own record before the list is final, and the public Terms say voter records are kept with no end date.

## 4. Simple default setup audit (society details + number of flats)

**Result: FAIL. A committee cannot publish with only these two things.** The voter list never asks for the number of flats. A list is built person by person: name, unit, mobile and e-mail for each.

| Field or step | Voter list | Meetings app | Needed for a simple default? |
|---|---|---|---|
| Organizer added by the company | required | not needed | No. This blocks the fast start. |
| Society name | required | required | Yes |
| Address | not asked | required | Can be later |
| Registration number | required, no skip | required or tick "Not yet registered" | Make optional |
| Kind of body | HOA / Others only | 8 kinds | Default by country |
| State, registering office | optional | | Fine |
| Who may vote, vote weight, public reasons | pre-selected | | Fine; put under "More options" |
| Closing date, document required | optional | | Fine |
| Event kind, type, title | | 3 inputs (pre-filled) | Fine |
| Rule pack | | must pick one from a long list | Pre-pick by state |
| Venue, time zone, 4 date-times | | required (times pre-filled) | Ask one date and time |
| Your name, e-mail, mobile, terms box | e-mail only | required (mobile optional) | Fine |
| Number of flats | never asked | asked later, only to make a blank sheet | Should be asked first and should create units 1 to N |

## 5. End-to-end surface audit

### Landing page and onboarding (`LIVE`)
- Every public page says "Not open to the public yet" and "there is nothing to buy". The same pages have a **Log in** link that opens a working sign-in page. The contact page says there is no sign-in page yet.
- The India page says Indian states, rupees and housing societies. Its **Log in** leads to a tool that speaks of HOAs, Texas and US documents.
- The India site has pages for three states only; the meetings app offers rules for many more.
- Contact is by phone, WhatsApp and e-mail. There is no "set me up" request form or button.

**Prices showing today**

| Where | Voter list | Meetings / elections |
|---|---|---|
| Home and pricing pages | US$19 | from US$33.50 / from US$48.50; all four US$68 |
| India pages | Rs 1,710 | packs from Rs 3,015; all four Rs 6,120 |
| Meetings app (live) | not sold | Rs 499 / Rs 1,499 (US$5 / US$15) |
| Price change of 29 Dec (open pull requests 58 and 61, not live) | US$49 | US$59 / US$69 |

The India page's "pricing page" link goes to a page in US dollars only.

### Core steps: committee (voter list, `CODE`)
1. Sign in by e-mail code. No contact link for a new buyer.
2. Set up: list is created as a **United States** list. Kinds are "HOA" and "Others". Example state "Texas". Dates are month/day/year.
3. Share: copy link and **Share on WhatsApp** are good. "Already have a list? Upload it" is folded shut. The button says "Invite N people", but uploading sends no e-mail. The committee must still share the link.
4. Team: add co-organizers; "Skip for now" is good.
5. Check records: bulk approve and Undo are good. Only records that members have **sent** can be approved. The "Invited" tab still shows Select and Approve, which then approves nothing and gives the wrong reason.
6. Draft and final: draft stays locked until someone is approved. Final needs typing FREEZE; clear enough.

### Core steps: member (voter link, `CODE`)
- Sign in, choose "I am the Owner / Co-owner / Tenant / Proxy", unit, name, mobile, send. About 5 taps and 4 typed fields plus the code. Good.
- English and Hindi are offered to members. The Organizer page and public sites are English only.
- Wording is American: "Social Security number", "Deed or title", "Lease", "HOA welcome letter".
- Approval sends no e-mail; only "send back" does, and in a bulk send-back only the first 10 people are e-mailed.
- New people who find the link themselves share 25 codes a day per list (the Organizer screen says so). A 100-flat society sharing one WhatsApp message would pass that on day one unless everyone was uploaded first. The live limit settings are NOT VERIFIED.

### Attendance (separate site)
- To use a voter list there, the screen asks the Organizer to get "a file of the final list" from the voter list. The voter list screens have **no button** that makes this file (`CODE`). The other way is to upload a second sheet, which is labelled "not verified".
- The script says an attendance mark "cannot be taken back" (`LIVE` script).

### Meetings and elections (switched off)
- Voter list app: meeting and election features are behind switches. Not scored as usable.
- Meetings app (a separate address with its own flat list and its own prices): the five-screen "Start" page opens and can be filled in, but the check that you are a person is not set up, so the last button cannot succeed (`LIVE` settings, `CODE` screen). It does not warn at the start.
- Before it is opened (`CODE`): the flat list must be typed into Excel, saved as **PDF**, and uploaded; adding one flat by hand needs a reason each time; members vote only after an officer gives each flat a code or checks them in face to face.
- There are two different meeting and election tools. A committee will not know which one is the product.

### Dashboards
- Organizer: one page with counts, step states and a signed trail. Reasonably clear (`CODE`). No "who has not responded" reminder action.
- Member: "Where things stand" step with status, reason if sent back, and history. Good (`CODE`).

### Payments, invoicing, refunds
- No pay screen exists in the voter list app. Payment pages of the meetings app: NOT VERIFIED live.
- Public wording: payments are in "Moneypenny Credits" through Razorpay. It does not say how to get credits, or whether UPI, cards or net banking work.
- Refund wording covers only a wrong or double charge. No cancellation or postponement refund rule was found on the public Terms. No GST invoice wording.
- Instant confirmation and receipt: a receipt screen exists in the meetings app (`CODE`); not seen live.

### E-mails, results, PDFs
- Sign-in e-mail text is short and clear (`CODE`). Real delivery, inbox or spam: NOT VERIFIED.
- Public list: masked table, search by unit, PDF, CSV and "Check the proof". Good idea (`CODE`). No live public list link was available, so the page and PDF were NOT VERIFIED on screen.
- The voter list PDF uses a basic English font: names typed in Hindi or another Indian script would print as question marks (`CODE`).
- The proof box shows "Ed25519", a fingerprint and a public key. A member will not know what to do with them.

### Referral loop
- None. After freezing a list there is no "tell another society" message, link or offer.

### Small record points (`LIVE`)
- The voter list's public version file says "not deployed yet" while it is live.

## 6. Prioritised action plan

### P0 (blockers)
| # | Problem | Plain fix |
|---|---|---|
| P0-1 | A committee cannot start by itself and is not told how to ask. | On the sign-in screen add "Ask us to set up my society" (WhatsApp and e-mail, pre-filled), or open sign-up. Show this to every visitor on the code screen too, so a new buyer is never left waiting. |
| P0-2 | Setup is made for US homeowner associations. | Choose country first (India pre-selected from the India site). Offer Co-operative housing society, AOA, RWA. Use Indian examples, date order and document names. Let registration number be skipped. |
| P0-3 | An existing Excel list cannot become a published list. | Ask for number of flats and/or accept the sheet. Let the Organizer "Approve all uploaded" (recorded as such) or send everyone an invitation with their link. Rename "Invite" if nothing is sent. Hide Approve on the "Invited" tab or fix its message. |
| P0-4 | New members can get stuck waiting for a code once the day's limit for new people is reached. | Size the limit for a whole society before opening, and tell members on screen what to do if no code arrives. |
| P0-5 | Four price sets, and "Not open" beside a "Log in" link. | One approved price list on every page and in every app, in rupees for India. Until opening, hide Log in or label it "For invited societies". |
| P0-6 | Meetings setup takes five screens and then cannot finish. | While switched off, show "Not open yet" on the first screen. Before opening, finish the setup and test it end to end on a phone. |

### P1 (adoption)
- Put "Who has not responded" with a one-tap WhatsApp reminder on the committee page.
- E-mail the committee when records are waiting, and the member when approved.
- Accept phone photos (shrink them in the browser) instead of refusing above 400 KB.
- Keep form drafts on refresh and add Back / Next on every step.
- Accept Excel directly for the flat list in the meetings app (no "save as PDF"); add units 1 to N in one go.
- Join Attendance to the voter list with one button; allow a wrong mark to be corrected with a reason.
- Decide which meeting and election tool is the product and remove the other from view.
- Explain payment in one line: price in rupees, UPI / cards / net banking, receipt, GST invoice, refund and cancellation.
- Print Indian-language names correctly in PDFs.
- Plain names in the activity log download, with the time zone in the heading.

### P2 (nice to have)
- A sample society and sample public list that anyone can look at without signing in.
- After freezing: "Tell another society" with a WhatsApp link.
- Put the proof details behind "Technical details".
- Fix the "not deployed yet" wording in the public version file.

## 7. What was not verified, and what is missing

| Not verified | What was missing |
|---|---|
| Look and layout on laptop and phone, tap sizes, WhatsApp in-app browser | The shared browser had no free tab for the whole session, and memory was too low for a second browser. No screenshots were taken. |
| Signed-in committee, member and owner screens | No sign-in was allowed. Judged from code. |
| Real e-mails and their delivery | None were sent. |
| Public list page and PDFs with data | No public list link was available. |
| Payment, receipt, invoice, refund | Nothing is on sale and no payment was made. |
| Live settings: daily e-mail limit, sign-up switch, database migrations applied, price setting | No access was used to read them. |
| Attendance source code | It is outside the two repositories in scope; only its public page and script were read. |
| Tests | None run (audit only; low memory). |
