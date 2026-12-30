# DPDP: usability and adoption audit, 30 December 2026

Product: VERIDIAN DPDP. Buyer: a CA / CS firm. End users: client companies and their contact people (SPOCs).
Checked: live site (version.json says 0.6.2) and repository `veridian-dpdp` at commit `049bd96`.

How to read the evidence:
- **LIVE**: seen on the public site today (page text, or a screenshot at 390 px and 1366 px).
- **CODE**: read from the code. Nobody signed in, so this was not seen on a real screen.
- **REPRO**: the code's own layout styles copied into a test page and measured at 390 px.

No form was submitted, no e-mail was sent, no payment was made, nothing was changed. No build or test suite was run.
Separate private findings exist. They are not described here.

## 1. Executive snapshot

**Verdict: Not Ready.**

A CA firm can open an account and add a client. It cannot then get that client working without help:
the main button leads to the wrong page, the client is never told it was added, and the firm cannot give jobs to the client's people.

Time and clicks, simple default (estimates counted from the code, not timed on a real account; typing is not counted as a click):

| Milestone | Clicks | Time |
|---|---|---|
| Firm account open and first client added (starting at `/dpdp-firm/`) | about 17 (about 19 from the home page) | 8 to 12 minutes |
| Client owner has signed in, accepted, confirmed and given one job to one person | about 25 in all | 15 to 25 minutes of work, plus the firm telling the client by hand |
| That person gets the first weekly e-mail | no extra clicks | next Monday, so up to 7 days |
| Every job of a company client has a person (31 jobs, one at a time) | about 100 more | 20 to 30 more minutes |

## 2. Five-parameter scorecard

| Parameter | Score (1-10) | Key evidence / biggest friction | Status |
|---|---|---|---|
| 1. Ease of use | 3 | Home button "Become a partner firm" opens "Become a Sales Partner" (LIVE). Client is not told it was added (CODE). Only the client's owner can give jobs (CODE). | FAIL |
| 2. Ease of adoption | 3 | No import from Excel or a list; clients added one at a time, jobs given one at a time; no ready WhatsApp message to bring the client in (CODE). Weekly e-mail by itself is a good idea. | FAIL |
| 3. UI / UX | 4 | Public pages and sign-in are clean and fit a phone (LIVE). The signed-in page stacks many panels and two different "three steps"; some screens do not fit a phone (CODE, REPRO). | PARTIAL |
| 4. Ease of payment | 6 | Prices in rupees, GST position and refund rule are stated; UPI, cards, net banking named (LIVE). Three different "free" stories; no downloadable invoice. Checkout and receipt NOT VERIFIED. | PARTIAL |
| 5. Ease of referral | 5 | Signed-in "Share" gives Copy link, WhatsApp, e-mail (CODE). The public "Share VERIDIAN" link only reloads the home page (LIVE and CODE). No prompt after a success. | PARTIAL |

## 3. Universal criteria

| # | Criterion | Status | Where it breaks |
|---|---|---|---|
| 1 | Self-explanatory end to end | FAIL | Home page button; after "Add a client"; after the client presses "Looks right" (CODE). |
| 2 | Plain language | PARTIAL | Error messages are plain. "Controls" and "jobs" are mixed. The client page shows "Discover, Decide, Do", then "Identify, Classify, Prove", then a separate "Decide" button (CODE). |
| 3 | Selection-first inputs | PARTIAL | Kind of firm, kind of client, plan and many records use choices. Sign-up extras, people and links are typed (CODE). |
| 4 | Minimal typing | PARTIAL | The same e-mail address is typed again for each area or job; no pick list of people already named (CODE). |
| 5 | Back / Next and draft safety | FAIL | Owner wizard step 2 has no Back button. Sign-up, add-client and wizard entries are held only on screen and are lost on refresh or a closed tab (CODE). The CA's three-step screen does have Back. |
| 6 | Audit trail | PARTIAL | A History list, an owner's log download and a chain check exist (CODE). Gaps are in the private file. |
| 7 | Mobile and WhatsApp | FAIL | Public pages have no sideways scroll at 390 px (LIVE). Wizard e-mail boxes are about 38 px wide on a 390 px phone (CODE, REPRO). No WhatsApp route to invite a client. |
| 8 | Completion and error states | PARTIAL | Good guided errors. No "client added, now do this" message. The tiles "Last email" and "Next email" always show a dash, and "Emails sent so far" is a fixed zero (CODE). |

## 4. Simple default set-up audit

Wanted inputs: client details; CA / CS firm contact names and e-mails; client contact names and e-mails.

**Can it be published with only these? No.**

| Wanted input | What the product does (CODE) |
|---|---|
| Client details | Name and one of two kinds ("A company, NGO or firm" or "A school"). Good and short. |
| Firm contact names and e-mails | Only the signed-in person. There is no place for the firm to add a manager or partner colleague to a client; only the client's owner can name one. |
| Client contact names | No name field anywhere in set-up, only e-mail addresses. |
| Client contact e-mails | One owner e-mail, optional. If left empty there is no later button to add an owner. Other people can be given jobs only by the client owner. |

Extra steps or fields that slow the first publish:
1. The firm must finish its **own** firm's DPDP wizard before "My clients" can be used to add a client.
2. Kind of firm (required). It does not change the price.
3. Membership number, "More about your firm" fields, billing contact (all optional but on the same screen).
4. A Grievance Officer form under the first-visit screens.
5. For every client the firm opens, a three-step "Welcome" (its wording says the client "named you", though the firm created it).
6. A tick box "Set it up for them" before the owner e-mail box appears.

## 5. End-to-end friction log

### Landing page and onboarding
- LIVE: all three "Become a partner firm" buttons on the home page go to `/partner/`, a page about earning commission. The firm page `/dpdp-firm/` is not linked from the home page. The code pins this link (`src/lib/home-copy.mjs`), so changing it needs an owner decision.
- LIVE: the home page is about 10,000 px tall on a phone (about 12 screens). Three unlabelled colour dots sit in the header.
- LIVE: `/dpdp-firm/` is clear: one headline, price, "Start free", 390 px friendly.
- LIVE: the sign-in screen is labelled "For the business owner or compliance lead" and does not mention CA or CS firms.
- LIVE: a "Payment test" link sits in public footers. It looks unfinished to a buyer.
- LIVE: footers carry "More from the same maker" links that take a compliance buyer elsewhere.
- CODE: the client owner who accepts an invite sees the heading "Waiting for approval", although the client is the one who must press Accept.

### Core steps (Back / Next, choices)
- CODE: "Add a client" closes with no confirmation and no next step. The row then says "Owner invite: Not sent yet" and stays that way, because the invite e-mail is built as a dry run only (`supabase/functions/dpdp-lifecycle-email/index.ts`). The invite ends after 14 days.
- LIVE and CODE: `/dpdp-firm/` says "Invite the owner by email". No invite e-mail is sent.
- CODE: the firm's "How to" says "Open the client, then give every job to the right person." The "Give to someone" and "Change the date" actions are offered only to the client's owner (`src/lib/dpdp-onepage/job-actions.ts`, and the database function says the same).
- CODE: a client set up by its CA sees "Looks right, confirm" and never gets the bulk "Who looks after what?" screen. Jobs are then given one by one from "More".
- CODE: the wizard button says "Save and send the first emails", but no immediate send was found; e-mail goes with the weekly run.
- Choices versus typing (CODE): sign-up has 1 dropdown and 1 tick box against 1 required and several optional typed fields; add-client has 2 radios and 1 tick box against 2 typed fields; the wizard is typed e-mail boxes with a "We don't have this" tick.

### Dashboards
- CODE, firm: two summary blocks ("Client by client" and "All your clients at a glance") repeat the same counts, then a five-step guide, then the table, then "Add a client" at the bottom. The title "My CA clients" and the empty text "No client has named you yet" are wrong for a firm that adds its own clients.
- CODE, firm: "files with the certificate ready" and "the certificate is ready" are shown, but no certificate screen or file was found, and the public site says no certification exists.
- CODE, client owner: before the job list come summary tiles, notices, answers, the weekly routine with the records panel, Decide, Data map, history and an AI panel. The actual jobs are far down.
- CODE, phone: the owner's job page uses a fixed 236 px left column, leaving about 96 px for "Do this now" at 390 px (REPRO).
- CODE, staff: the simplest view (their jobs and a "Yes" button, with "This isn't me"). This is the best screen in the flow.
- Existing phone tests cover public pages only.

### Payments, invoice and refunds
- LIVE: firm price is ₹4,999 a year with 20 clients, ₹499 each extra, ₹99 trial pack for 3 months. GST not charged (not registered). Payments non-refundable once confirmed; cancel by e-mail. These are clear.
- LIVE and CODE: three stories about "free": "₹99 for your first 3 months" (firm page); "Nothing to pay now. You get 30 days with everything switched on" (sign-up screen); "Free to start. Pay only when you agree a price" (sign-in screen).
- CODE: payment is a "Billing" pill at the bottom left, plan radios, a Terms tick, then Razorpay's window. The receipt is an e-mail with no receipt number, no buyer address or tax ID field, and no PDF download in the app.
- NOT VERIFIED: that online payment works today, what Razorpay shows, instant confirmation, and the receipt as received. Missing: a permitted test payment and the mailbox.

### E-mails, results and PDFs
- CODE: the weekly e-mail opens with a long warning and several AI choices before the person's own jobs.
- CODE: a CA partner is a member of each client, so would get one weekly e-mail per client.
- CODE and repository notes: the weekly run is documented as Monday 06:00 IST; a change to 09:05 IST is a proposal file. The live time is NOT VERIFIED (needs the live scheduler).
- CODE: the "Evidence pack" opens as a web page to print (save as PDF by hand) or downloads as a JSON file. There is no one-tap PDF. JSON is not useful to a client.
- NOT VERIFIED: how any e-mail or printed pack looks in a real inbox or printer.

### Audit log
- CODE: download is in the app, needs a second e-mailed code, and can be checked with "Verify chain". Details and gaps are in the private file.

### Data deletion and proof
- Not mandatory for DPDP in the brief. CODE: "My data" offers copy, correction and deletion requests with a reference number and a reply date. NOT VERIFIED on a live account.

### Referral loop
- CODE: in-app Share gives a link with a code, WhatsApp and e-mail. A Sales Partner scheme pays 20% with a monthly statement.
- LIVE: the public share link is not a share action.

## 6. Prioritised action plan

### P0 blockers
1. **Wrong main button.** Point "Become a partner firm" to `/dpdp-firm/` (or straight to firm sign-up). Keep "Sales Partner" as its own small link. Owner decision needed.
2. **Client is never told.** Send the invite e-mail (wording is already drafted; owner approves it), and after "Add a client" show "Copy message" and "Send on WhatsApp" with the sign-in link.
3. **Firm cannot set up its client.** Let the firm fill "Who looks after what" while adding the client, or show that bulk screen to the client owner after "Looks right". Correct the "How to" text to match.
4. **Dead end without an owner e-mail.** Require it, or add "Add or change client owner" on the client row, with resend.
5. **Phones.** Stack the wizard and owner page into one column below about 640 px. Add phone checks for signed-in screens.
6. **One price story.** Use one sentence on the firm page, sign-in, sign-up and Terms-linked pages.

### P1 adoption polish
- Do not force the firm's own wizard before the first client.
- Show a success message with the next step after every save.
- Keep typed entries after a refresh; add Back on wizard step 2.
- One set of step names and one word ("jobs") across site, e-mail and app.
- Put "Do this now" and the job list at the top; fold the other panels.
- One firm dashboard, with titles written for a firm. Remove "certificate" wording unless a document exists.
- Fill or remove the "Last email", "Next email" and "Emails sent" tiles.
- Weekly e-mail: own jobs first; one combined e-mail for a CA with many clients.
- Invoice: numbered, downloadable PDF with the firm's name, address and tax ID.
- Rename "Waiting for approval" to "Accept your invitation".

### P2 nice to have
- Import clients and contacts from Excel.
- One-tap PDF for the evidence pack.
- Share prompt after a client is fully set up; make the public share link open the phone's share sheet.
- Shorter phone home page; label or drop the colour dots; remove the test link and unrelated links from footers.
- Repository `CHANGELOG.md` says 0.6.2 is not released while the live version file says released 28 December: make them agree.

## What was not verified

| Item | What is missing |
|---|---|
| Every signed-in screen as it really looks and behaves | A test account or a permitted mock build |
| All e-mails (sign-in, weekly, receipt, reminders) and delivery | A test mailbox and permission to send |
| Checkout, UPI / card / net banking, confirmation | A permitted test payment |
| Live weekly schedule time and which database steps are live | Read access to the live database |
| Printed evidence pack, downloaded audit log | A signed-in test account |
| Real time to publish with a first-time user | A timed trial with a CA firm |

Method note: the shared built-in browser was at its tab limit, so screenshots came from a separate headless browser with an empty profile, public pages only.
