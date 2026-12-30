# DPDP: unified action plan, 30 December 2026

Product: VERIDIAN DPDP (https://dpdp.veridian-aios.com, repository `veridian-dpdp`). Plan stage approved by the owner on 30 December 2026. Nothing has been changed, deployed or switched on.

**Inputs:** ops-register pull requests 582 (usability), 588 (tracking, legal and search; DPDP rows only) and 589 (AI operator playbook), plus private notes kept outside this repository.
**Checked against:** code at commit `049bd96` and public pages of the live site (version 0.6.2) on 30 December 2026. No sign-in, no e-mail, no database write. Signed-in screens were read from code only, so each test below must be run on a test account before the item is closed.

**Priority:** P0 = stops a real customer, loses data, or takes money wrongly. P1 = confuses users, breaks on a phone, or costs sign-ups. P2 = after release.

Some further items, including further P0 items, are kept in a separate private plan.
A bot check is being added by separate work and is not planned here.
Open pull requests 112 and 113 in `veridian-dpdp` hold database changes that are not applied; applying them needs the owner's yes. They are covered in the private plan.

Short paths: `app/` means `dpdp-app/`.

## P0

| ID | Problem | Fix | Test | Needs owner? | Files likely touched |
|---|---|---|---|---|---|
| DP-01 | "Become a partner firm" on the home page opens the Sales Partner (commission) page, not the firm page. | Point the button to the firm page and keep Sales Partner as its own small link. | Live: all three buttons open the chosen page; home page tests pass. | Yes. "Where should 'Become a partner firm' go?" **A (recommended):** to `/dpdp-firm/`, with a separate small "Become a Sales Partner" link to `/partner/`. **B:** stay on `/partner/`, and rename the button to "Earn as a Sales Partner" with a new "For CA / CS firms" button. | `app/index.html`, `app/src/lib/home-copy.mjs`, its test |
| DP-02 | After "Add a client" the form just closes. The firm is not told that no invitation has gone, or what to do next. | Show "Client added. Now tell them" with the sign-in link, "Copy message" and "Send on WhatsApp". Change the row label to "Not told yet: copy the message". | Add a test client; both buttons produce a message with the client name and sign-in link; phone width 390 px. | No | `app/src/components/CaClients.tsx`, `CaPartnerFirstVisit.tsx` |
| DP-03 | The invitation e-mail to a client is never sent, although the firm page says "Invite the owner by email". | Switch the invitation on, with resend, and show "Sent" on the row. Until then, change that sentence to "Send the owner the sign-in message". | Invite a test address you control: one e-mail arrives, a repeat does not send twice, the row shows Sent. | Yes. "May the product send the client invitation e-mail?" **A (recommended):** yes, send it, after you approve the drafted wording shown to you with the change. **B:** no; keep copy and WhatsApp only and change the firm page. Page wording old: "Invite the owner by email." New under B: "Send the owner the sign-in message." | `supabase/functions/dpdp-lifecycle-email/`, `_shared/owner-invite.ts`, `app/dpdp-firm/index.html` |
| DP-04 | A client can be added without an owner e-mail. Nobody can then enter for that client, and there is no later way to add one. | Make the owner e-mail required when adding a client. (Adding or changing it later is DP-12.) | Submit without an e-mail: a clear message and no client created. | No | `app/src/components/CaClients.tsx`, `CaPartnerFirstVisit.tsx` |
| DP-05 | The firm guide says "give every job to the right person", but only the client's owner can do that; a client set up by its firm never gets the one-screen "Who looks after what?". | Show that screen to the client's owner as part of "Looks right, confirm". Correct the guide text to say the client's owner gives the jobs. | On a test database: a firm-created client confirms, fills the screen, jobs show the named people; a skipped screen still works. | No | `app/src/App.tsx`, `components/onepage/FirstVisitWizard.tsx`, `components/Screens.tsx`, `components/CaClients.tsx` |

## P1

| ID | Problem | Fix | Test | Needs owner? | Files likely touched |
|---|---|---|---|---|---|
| DP-06 | On a phone the set-up screen and the owner's job page keep a wide fixed left column, so boxes are tiny. | One column below about 640 px. Add phone checks for signed-in screens. | 390 px: e-mail boxes use the full width; no sideways scroll. | No | `FirstVisitWizard.tsx`, `onepage/OnePageView.tsx`, `app/e2e/` |
| DP-07 | Three different "free" messages: firm page, sign-up screen and sign-in screen. | One sentence in all places. | All three screens show the same sentence; price tests pass; trial length matches the account settings. | Yes. "Which price sentence is true?" Old: "Start free and build your list. ₹99 for your first 3 months..." / "Nothing to pay now. You get 30 days with everything switched on." / "Free to start. Pay only when you agree a price." **A (recommended)**, new: "Free for 30 days. Then ₹99 for your first 3 months (up to 10 clients), then ₹4,999 a year with 20 clients included and ₹499 a year for each further client." **B:** there are no 30 free days; keep the firm page sentence everywhere. | `app/src/lib/price-config.mjs`, `components/Screens.tsx`, `app/dpdp-firm/index.html` |
| DP-08 | The firm's own set-up screen comes before it can add its first client. | Let the firm reach "My clients" first and finish its own list later. | New test firm adds a client straight after opening the account. | No | `app/src/App.tsx` |
| DP-09 | Set-up entries are lost on refresh, and the second set-up step has no Back button. | Keep a draft on the device; add Back. | Fill, refresh: entries stay; Back and Next keep them; sign-out clears the draft. | No | `FirstVisitWizard.tsx`, `Screens.tsx`, `CaClients.tsx` |
| DP-10 | No clear "done, now do this" after saving. | A short success line with the next step after every save. | Each save path shows it. | No | same components as above |
| DP-11 | "Last email" and "Next email" always show a dash and "Emails sent so far" may stay at zero. | Remove the three tiles until real figures exist. | Tiles gone; layout holds on a phone. | No | `onepage/OnePageView.tsx` |
| DP-12 | A firm cannot add or change a client's owner later, or send a fresh invitation after it expires. | Add "Add or change client owner" on the client row. | On a test database: only the firm that set the client up can do it; the old invitation stops working. | Yes (database change). "May we add this database change?" **A (recommended):** yes, prepare it, test it and ask again before applying. **B:** no; the firm writes to support. | new migration in `db/pending-migrations/`, `CaClients.tsx` |
| DP-13 | The firm pages promise a "certificate", but no certificate exists. | Change the two sentences. | Text updated; no other "certificate" promise in the signed-in app. | Yes. "Change the wording?" **A (recommended):** yes. Old: "files with the certificate ready" New: "files signed off". Old: "When every job is done, the file is signed off and the certificate is ready." New: "When every job is done, the file can be signed off and the report pack downloaded." **B:** keep, and build a certificate first (see DP-24). | `CaClients.tsx` |
| DP-14 | The firm page is titled "My CA clients" and says "No client has named you yet"; it repeats the same counts twice. | "My clients", "No clients yet. Add your first one."; one summary block. | Firm with none and with two clients. | No | `CaClients.tsx`, `FirmDashboard.tsx` |
| DP-15 | The actual jobs are far down the owner's page; several sets of step names; "controls" and "jobs" are mixed. | "Do this now" and the job list at the top, other panels folded; use "jobs" and one set of step names. | Owner test account at 390 and 1366 px; e-mail and page use the same words. | No | `App.tsx`, `IcpWeek.tsx`, `FirstVisitWizard.tsx` |
| DP-16 | The button "Save and send the first emails" does not send at once. | Label it "Save. E-mails go with the weekly run." | Text test. | No | `FirstVisitWizard.tsx` |
| DP-17 | The invited client owner sees the heading "Waiting for approval". | "Accept your invitation". | Invited test account. | No | `AwaitingApproval.tsx` |
| DP-18 | A "Payment test" link shows in public footers and looks unfinished. | Remove the public links; keep the owner panel link. | Live pages show no link; the owner panel link works. | Yes. "Remove the public 'Payment test' link?" **A (recommended):** yes, keep it only in the owner panel. **B:** keep it until your payment test is finished. | `app/src/lib/public-surface.mjs`, public pages |

## P2 (after release)

| ID | Problem | Fix | Test | Needs owner? | Files likely touched |
|---|---|---|---|---|---|
| DP-19 | Clients and contacts are added one by one; the same e-mail is typed again. | Import from a sheet; pick from people already named. | Import a test sheet with good and bad rows. | No for the pick list. Yes for import if it needs a database change: **A (recommended):** prepare and ask before applying. **B:** leave out. | `CaClients.tsx`, `FirstVisitWizard.tsx` |
| DP-20 | A firm cannot give jobs for a client itself. | Allow the firm that set the client up to assign. | Permission tests. | Yes. "Should the firm be able to give jobs to a client's people?" **A (recommended):** yes, with each change shown to the client's owner. **B:** no, owner only. | new migration, `job-actions.ts` |
| DP-21 | No numbered, downloadable invoice. | PDF invoice with number and buyer details. | Test invoice checked by the owner. | Yes (database change for numbers and buyer details). **A (recommended):** build and ask before applying. **B:** keep the e-mail receipt. | `dpdp-invoice-email/`, new migration |
| DP-22 | Weekly e-mail shows long notes before the person's jobs; a CA partner can get one e-mail per client. | Jobs first; one combined e-mail for a CA with many clients. | Dry-run output for a test firm. | Yes (switch-over of a live e-mail). **A (recommended):** show a sample first. **B:** leave as is. | `dpdp-monday-email/` |
| DP-23 | The report pack has no one-tap PDF. | Add a PDF download. | Open the file on a phone. | No | `ProvePanel.tsx`, `lib/icp-prove.ts` |
| DP-24 | No sign-off certificate (playbook item). | Build only if wanted. | Wording shown to the owner first. | Yes. **A (recommended):** do not build; keep the report pack. **B:** build, with approved wording that claims no certification. | `app/src/lib/certificate.ts` (new) |
| DP-25 | Public share link does not share; no prompt to share after a success. | Open the phone's share sheet; one quiet prompt after a client is set up. | Phone and desktop. | No | `BrandLine.tsx`, public pages |
| DP-26 | Home page is very long on a phone, has unlabelled colour dots and unrelated footer links. | Shorten, label or drop the dots, trim links. | 390 px screenshot. | Yes (approved home page text). **A (recommended):** show a draft first. **B:** leave. | `app/index.html`, `home-copy.mjs` |
| DP-27 | Sign-in screen mentions owners and compliance leads, not CA / CS firms. | Add CA / CS firms to the line. | Text test. | No | `SignInPage.tsx`, `Screens.tsx` |
| DP-28 | No ready weekly summary for the client contact (playbook item). | Draft summary the firm can copy and send. | No personal names in the draft. | Yes (switching a feature on). **A (recommended):** copy-and-send draft only. **B:** automatic e-mail. | new function or component |
| DP-29 | Playbook items not built: operator approval log and weekly operator start. | Build only when the AI operator is used with real firms. | Log entry per approval. | Yes (database change and switching on). **A (recommended):** later. **B:** now. | new migration and functions |
| DP-30 | A firm cannot close its own account in the app (playbook item). | Keep the written request for now; build later. | Request path works. | Yes (database change). **A (recommended):** later. **B:** now. | new migration, new component |
| DP-31 | Search and answer-engine listing can be better (long title and description; no FAQ, breadcrumb or how-to data). | Apply the drafts in pull request 588 after review. | Schema validator; sitemap and llms.txt open. | Yes. "May the drafted FAQ text be published?" **A (recommended):** yes, after you read it. **B:** title and description only. | `app/index.html`, `app/public/` |
| DP-32 | The change log says 0.6.2 is not released; the live version file says it is. | Make them agree. | Compare the two. | No | `CHANGELOG.md`, `app/CHANGELOG.md` |

## Order of work

1. P0 items that need no owner: DP-02, DP-04, DP-05.
2. P1 items that need no owner: DP-06, DP-08 to DP-11, DP-14 to DP-17.
3. The owner's answers: DP-01, DP-03, DP-07, DP-12, DP-13, DP-18.

Each release needs the usual tests, an independent audit and the owner's approval.

## Dropped as outdated or not needed

- "Check whether live e-mail is in test mode": the live site reports live mode.
- The invitation and weekly e-mail timing change to 09:05 was not verified and is not planned here.

## Not verified

Signed-in screens as they look, e-mail delivery, checkout and receipts, and the running database. A test account, a test mailbox and a permitted test payment are needed.

## Audit 4: closed-ended screens (added 30 December 2026)

Rule checked: 2 or at most 3 choices per step, Back and Next on every screen, nothing typed twice, easy editing, one main decision per screen, desktop and phone. The finger-drawing checks apply to Vastu Draw only.

**How checked:** code at `049bd96` and public pages. **Not seen without signing in:** every signed-in screen (first-visit steps, firm dashboard, owner and staff job pages, classify and prove forms, billing), real phone behaviour including the Back key, keyboard and tab switching, and whether entries survive on a real account. Each item below needs that test.

New rule applied: losing data on Back/Next is P0; forced typing and 4 or more competing choices are P1. So the pick-list part of DP-19 moves to P1.

| ID | Priority | Problem (Audit 4) | Fix | Test | Needs owner? | Files likely touched |
|---|---|---|---|---|---|---|
| DP-33 | P0 | The set-up steps are not tied to the phone or browser Back key, so pressing Back is likely to leave the app and lose what was typed. Do this with DP-09. | Make Back move one step inside the app and keep the entries. | Test account on a phone: Back, Next, refresh and tab switch several times; nothing is lost. | No | `app/src/App.tsx`, `FirstVisitWizard.tsx`, `CaPartnerFirstVisit.tsx`, `CaClients.tsx` |
| DP-34 | P1 | No summary with one-tap editing: sign-up and set-up go straight to saving, and "Looks right, confirm" has no way to change an answer. | One summary step with "Edit" beside each answer, and Back and Next in the same place on every step. | Each answer can be changed from the summary without retyping the rest. | No | `FirstVisitWizard.tsx`, `OwnerReview.tsx`, `Screens.tsx` |
| DP-35 | P1 | E-mail addresses are typed again for each area and job (forced typing). | Offer "Me", "Someone already named" (list) or "New person". | Name one person once, pick them for other areas. | No | `FirstVisitWizard.tsx`, `onepage/JobActions.tsx` |
| DP-36 | P1 | "What kind of firm is it?" offers six choices. | Three: CA firm, CS firm, Other professional practice; "Other" opens the short list. | Every current kind can still be recorded. | No | `Screens.tsx` |
| DP-37 | P1 | A job card can show "Yes" plus four more actions, and the page header several more buttons. | Keep "Yes" and "More" on the card; group header items under one menu. | At most 3 competing choices on each card at 390 px. | No | `onepage/MyJobs.tsx`, `onepage/JobActions.tsx`, `App.tsx` |
| DP-38 | P1 | The classify form asks about six things at once, several with long lists. | One question at a time with up to 3 common answers and "Something else"; Next stays off until chosen. | Classify one line on a phone; Back keeps earlier answers. | No | `IcpWeek.tsx` |
| DP-39 | P1 | Set-up cannot be finished from client details plus names and e-mails of the firm contacts and the client contacts: there are no name fields and no place to add a firm colleague to a client. | Add names and a firm contact to "Add a client", then publish with the standard job list. | From those inputs only, a client is ready and both contacts can sign in. | Yes (database change). "May we add contact names and a firm contact?" **A (recommended):** yes, prepare and test it, and ask again before applying. **B:** e-mail addresses only, as now. | `CaClients.tsx`, `lib/api.ts`, new migration |
