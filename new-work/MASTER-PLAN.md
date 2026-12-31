# New work: the one master plan (30 December 2026)

The owner named this body of work **"new work"** and asked for it to be completed together with the earlier pending work.
This is the only plan for it. It now includes the outline from Gemini's version, with nothing listed twice. Where the two differed, the owner's decisions apply.
Status words: **[DONE]**, **[IN PROGRESS]**, **[BLOCKED]** (waits for someone), **[NOT STARTED]**. "Done" for an audit or plan means written, not that the product has changed.
Statuses of work that was already listed this morning were carried over and not re-checked.

## 1. Decided by the owner (30 December 2026)

- **Order of work and release:** 1 DPDP, 2 Games, 3 TownHall, 4 Rajat Sir, 5 Vastu Draw. Gemini's other order was not chosen.
- **What starts empty:** consent, payment, delete, send and "confirm a fact" choices start empty or unticked. All other choices start with the recommended answer selected.
- **Vastu Draw** draws and measures only. It gives no astrology reading.

## 2. Sources

| Source | Where |
|---|---|
| Usability audits (DPDP, Rajat Sir, Vastu Draw, Games, TownHall) | PRs 582, 581, 595 (merged) |
| Action plan, DPDP | PR 592 (open) |
| Action plan, Games | PR 593 (open) |
| Action plans, Rajat Sir, Vastu Draw, TownHall | PR 594 (open) |
| Visitor tracking, audit log, SEO/AEO/GEO and legal-sync audit | PR 588 (open, conflicting) |
| AI operator playbooks | PRs 586 (Vastu Draw), 587 (Rajat Sir), 589 (DPDP), 590 (TownHall), 591 (Games), all open |
| Audit 4: single-page step flows | `operations/plans/AUDIT-4-SINGLE-PAGE-FLOW-2026-12-30.md` |

## 3. Size (item IDs in the action plans plus new Audit 4 items)

| Product | P0 | P1 | P2 | Total | Of which new in Audit 4 |
|---|---|---|---|---|---|
| DPDP | 6 | 21 | 16 | 43 | 4 |
| Games | 2 | 13 | 11 | 26 | 4 |
| TownHall | 5 | 15 | 6 | 26 | 4 |
| Rajat Sir | 3 | 13 | 5 | 21 | 2 |
| Vastu Draw | 4 | 12 | 7 | 23 | 2 |
| **All** | **20** | **74** | **45** | **139** | **16** |

P0 = stops a real customer, loses data, exposes data or takes money wrongly. P1 = confuses, breaks mobile or costs sign-ups. P2 = after release.
This morning's table counted DPDP's one urgent and six important Audit 4 items (DP-33 to DP-39) as "later". They are now counted as P0 and P1.
The tracking/SEO audit and the playbooks are not in these counts.

## 4. Steps

**Count (30 December): 495 work points in 13 main steps. 7 done, 488 to complete.** A work point is a numbered line with nothing under it.

| Step | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Work points | 3 | 3 | 4 | 6 | 3 | 139 | 5 | 2 | 11 | 5 | 4 | 4 | 306 |

**1. Setup**
- 1.1 One master plan (this file, PR 598). [IN PROGRESS]
- 1.2 Owner accepts the three action-plan pull requests (592, 593, 594). [BLOCKED]
- 1.3 Logo: Vastu Draw (PR 81), Rajat Sir (PR 57), DPDP, TownHall Records. Done when audited, checks green and live. [DONE] All five live 30 December; not tested on a real phone.

**2. Usability audit** [DONE]
- 2.1 DPDP (PR 582). [DONE]
- 2.2 Rajat Sir (PR 581). [DONE]
- 2.3 Vastu Draw, Games, TownHall (PR 595). [DONE]

**3. Tracking, SEO/AEO/GEO and legal sync** [DONE] as an audit (PR 588)
- 3.1 Audit and drafts written. [DONE]
- 3.2 Legal page sync check: Terms, Privacy, Contact, Subprocessors and Refunds against what each live product does. PR 588 lists a "legal sync" column but states that it is not rated in the public report, so it cannot be confirmed as covered. Use the private rating if it covers these pages; otherwise check them. [NOT STARTED]
- 3.3 Apply the tracking and SEO changes after the owner's decisions and access. [BLOCKED]
- 3.4 Resolve the conflict on PR 588. [NOT STARTED]

**4. AI operator playbooks** (written in numbered sub-steps; pull requests open; not audited) [IN PROGRESS]
- 4.1 DPDP (PR 589). [IN PROGRESS]
- 4.2 Games (PR 591). [IN PROGRESS]
- 4.3 TownHall (PR 590). [IN PROGRESS]
- 4.4 Rajat Sir (PR 587). [IN PROGRESS]
- 4.5 Vastu Draw (PR 586). [IN PROGRESS]
- 4.6 Independent check, then owner accepts. [NOT STARTED]

**5. Audit 4: one page, numbered steps** [DONE] as a code review
- 5.1 Review of the main set-up flow of all five products, with step maps. [DONE]
- 5.2 Six rules: one page; numbered steps; 2 or 3 choices; radio, tick, list, then typing only for names, e-mails and web addresses; smooth scroll on radio click; Back and Next that keep answers. [DONE] as the target
- 5.3 Walk the flows on a real phone. [NOT STARTED]

**6. Fixes** (all P0, then all P1, then P2; inside each, in the decided product order)
- 6.1 P0 fixes, 20 points.
  - 6.1.1 DPDP, 6 points.
    - 6.1.1.1 DP-01: "Become a partner firm" on the home page opens the Sales Partner (commission) page, not the firm page. [DONE] live in 0.6.3 (PR 117); signed-in screens not tried live
    - 6.1.1.2 DP-02: After "Add a client" the form just closes. The firm is not told that no invitation has gone, or what to do next. [DONE] live in 0.6.3 (PR 117); signed-in screens not tried live
    - 6.1.1.3 DP-03: The invitation e-mail to a client is never sent, although the firm page says "Invite the owner by email". [BLOCKED] built and switched off; owner approves the wording, then migration 0810 and PR 119
    - 6.1.1.4 DP-04: A client can be added without an owner e-mail. Nobody can then enter for that client, and there is no later way to add one. [DONE] live in 0.6.3 (PR 117); signed-in screens not tried live
    - 6.1.1.5 DP-05: The firm guide says "give every job to the right person", but only the client's owner can do that; a client set up by its firm never gets the one-screen "Who looks after what?". [DONE] live in 0.6.3 (PR 117); signed-in screens not tried live
    - 6.1.1.6 DP-33: P0 [DONE] live in 0.6.3 (PR 117); signed-in screens not tried live
  - 6.1.2 Games, 2 points.
    - 6.1.2.1 G-01: HR cannot download proof that participant data was deleted (Audit 1, Audit 4). [IN PROGRESS]
    - 6.1.2.2 G-02: A saved Housie draft, reopened or refreshed on the new screens, shows default or blank answers; saving again can overwrite what was saved. Answers not yet saved are lost on refresh (Audit … [IN PROGRESS]
  - 6.1.3 TownHall, 5 points.
    - 6.1.3.1 TH-01: A committee cannot start on its own and is not told how to ask [IN PROGRESS]
    - 6.1.3.2 TH-02: Set-up speaks to US associations; registration number is compulsory [IN PROGRESS]
    - 6.1.3.3 TH-03: A list cannot be built from society details plus number of flats; uploaded people do not count until each signs in [IN PROGRESS]
    - 6.1.3.4 TH-04: Item held in the private file [IN PROGRESS]
    - 6.1.3.5 TH-05: Typed but unsent details are lost on refresh or "Change" [IN PROGRESS]
  - 6.1.4 Rajat Sir, 3 points.
    - 6.1.4.1 RS-01: The operator may not be told of a new booking (see above) [NOT STARTED]
    - 6.1.4.2 RS-02: Typed details are lost on refresh, and the chosen day jumps back without notice [NOT STARTED]
    - 6.1.4.3 RS-03: A college cannot send an invitation on the site; the e-mail link may do nothing on a lab computer [NOT STARTED]
  - 6.1.5 Vastu Draw, 4 points.
    - 6.1.5.1 VD-01: "Confirm North" works with no reading and no direction chosen; the report then prints zones from a preset North [IN PROGRESS] vastu-draw PR 83, not audited.
    - 6.1.5.2 VD-02: One client at a time: "New drawing" or "Start again" removes the last job unless a file was saved [IN PROGRESS] vastu-draw PR 84 (stacked on 83), CI green, not audited, not deployed.
    - 6.1.5.3 VD-03: Items cannot be resized or rotated by finger; the handles look like resize handles but move [IN PROGRESS] vastu-draw PR 84 (stacked on 83), CI green, not audited, not deployed. Not tried on a real phone.
    - 6.1.5.4 VD-04: Back, reload or the phone Back button can lose upload-step progress or leave the app [IN PROGRESS] vastu-draw PR 84 (stacked on 83), CI green, not audited, not deployed. Partly: answers inside the plan reader are not kept after a reload.
- 6.2 P1 fixes, 74 points.
  - 6.2.1 DPDP, 21 points.
    - 6.2.1.1 DP-06: On a phone the set-up screen and the owner's job page keep a wide fixed left column, so boxes are tiny. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.2 DP-07: Three different "free" messages: firm page, sign-up screen and sign-in screen. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.3 DP-08: The firm's own set-up screen comes before it can add its first client. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.4 DP-09: Set-up entries are lost on refresh, and the second set-up step has no Back button. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.5 DP-10: No clear "done, now do this" after saving. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.6 DP-11: "Last email" and "Next email" always show a dash and "Emails sent so far" may stay at zero. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.7 DP-12: A firm cannot add or change a client's owner later, or send a fresh invitation after it expires. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.8 DP-13: The firm pages promise a "certificate", but no certificate exists. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.9 DP-14: The firm page is titled "My CA clients" and says "No client has named you yet"; it repeats the same counts twice. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.10 DP-15: The actual jobs are far down the owner's page; several sets of step names; "controls" and "jobs" are mixed. [IN PROGRESS] jobs moved to the top (live 0.7.0); folding panels and one wording ("controls" or "jobs") not done
    - 6.2.1.11 DP-16: The button "Save and send the first emails" does not send at once. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.12 DP-17: The invited client owner sees the heading "Waiting for approval". [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.13 DP-18: A "Payment test" link shows in public footers and looks unfinished. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.14 DP-34: P1 [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.15 DP-35: P1 [IN PROGRESS] set-up screen live 0.7.0; the give-a-job panel is in PR 123, not merged
    - 6.2.1.16 DP-36: P1 [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.17 DP-37: P1 [IN PROGRESS] job cards live 0.7.0; header menu in PR 123, not merged
    - 6.2.1.18 DP-38: P1 [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.19 DP-39: P1 [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.2.1.20 A4-DP-01: Sign-up, first client and set-up are not one numbered journey. [IN PROGRESS] PR 127, not merged
    - 6.2.1.21 A4-DP-02: No automatic move to the next card and finished cards do not stay visible. [IN PROGRESS] PR 127, not merged
  - 6.2.2 Games, 13 points.
    - 6.2.2.1 G-03: Organiser screens differ by game, by free or paid, and by time of day; the buyer is offered "previous screens". [NOT STARTED]
    - 6.2.2.2 G-04: Housie public pages and guide say "mobile number", "paste or upload", and a step number that the product no longer shows. Seen live on 30 Dec. [NOT STARTED]
    - 6.2.2.3 G-05: Bingo page says players "type their name" (a new game asks for an ID) and "Made for HR and People teams in the USA". Seen live on 30 Dec. [NOT STARTED]
    - 6.2.2.4 G-06: New organiser screens have no Back and Next buttons; only step names at the top (Audit 4). [NOT STARTED]
    - 6.2.2.5 G-07: Several choices show 4 or more competing options (occasion has 7; size and invite-count lists are long) (Audit 4). Occasion and ID list also need typing. [NOT STARTED]
    - 6.2.2.6 G-08: A game cannot be published from three answers (tickets, budget, players). Budget is not asked at all (Audit 1, Audit 4). [NOT STARTED]
    - 6.2.2.7 G-09: The join screen puts the ID box far down under text about all three games. [NOT STARTED]
    - 6.2.2.8 G-10: On a phone the cookie box covers the "Get your code" button (seen by the usability audit; not re-checked here). [NOT STARTED]
    - 6.2.2.9 G-11: The report link stops 19 hours after the game and HR learns this late. [NOT STARTED]
    - 6.2.2.10 G-12: Payment screen leads with "Moneypenny Credits", which is one more idea to learn. [NOT STARTED]
    - 6.2.2.11 A4-CG-01: Housie starts with no occasion selected. An earlier owner note (5 December) asked for that; the newer rule asks for a recommended default. [NOT STARTED]
    - 6.2.2.12 A4-CG-02: Choosing an answer does not move to the next question. [NOT STARTED]
    - 6.2.2.13 A4-CG-03: Lucky Draw is not the one-page step flow. [NOT STARTED]
  - 6.2.3 TownHall, 15 points.
    - 6.2.3.1 TH-06: No Back and Next; summary editing is uneven [NOT STARTED]
    - 6.2.3.2 TH-07: Members face four role choices plus free text [NOT STARTED]
    - 6.2.3.3 TH-08: "Invite" sends nothing; "Approve" on the Invited tab approves nothing and gives a wrong reason [NOT STARTED]
    - 6.2.3.4 TH-09: No notice when records wait or are approved; no reminder [NOT STARTED]
    - 6.2.3.5 TH-10: Phone photos over 400 KB are refused [NOT STARTED]
    - 6.2.3.6 TH-11: Names in Indian scripts print as question marks in PDFs [NOT STARTED]
    - 6.2.3.7 TH-12: Attendance needs a "final list file" that no button gives [NOT STARTED]
    - 6.2.3.8 TH-13: Live prices are the old set; owner's newer prices are waiting in pull requests 58 and 61; India pages differ; "Not open" sits beside "Log in" [NOT STARTED]
    - 6.2.3.9 TH-14: Meetings set-up takes five screens and cannot finish while switched off [NOT STARTED]
    - 6.2.3.10 TH-15: Activity download uses technical names and no time zone [NOT STARTED]
    - 6.2.3.11 TH-16: Payment is not explained (UPI or card, receipt, GST invoice, cancellation) [NOT STARTED]
    - 6.2.3.12 A4-TH-01: "Who may vote?" starts with a rule already selected, although the person must confirm what the bylaws say. [NOT STARTED]
    - 6.2.3.13 A4-TH-02: Society details are asked in "Start a meeting" and again for the voter list. [NOT STARTED]
    - 6.2.3.14 A4-TH-03: "Start a meeting" loses answers on refresh (TH-05 covers only the voter list). [NOT STARTED]
    - 6.2.3.15 A4-TH-04: One card asks up to nine things (society, voter-list set-up). [NOT STARTED]
  - 6.2.4 Rajat Sir, 13 points.
    - 6.2.4.1 RS-04: First call is a month away with no explanation where people book [NOT STARTED]
    - 6.2.4.2 RS-05: No page says if the call or seminar is free or charged [NOT STARTED]
    - 6.2.4.3 RS-06: E-mail is typed twice [NOT STARTED]
    - 6.2.4.4 RS-07: 31 day tiles (more than 3 choices) fill a phone screen; month reads "Jan," [NOT STARTED]
    - 6.2.4.5 RS-08: No Back and Next; one long page with several decisions [NOT STARTED]
    - 6.2.4.6 RS-09: The verify step has no number; the button says "step 3" [NOT STARTED]
    - 6.2.4.7 RS-10: Booker's e-mail promises a call even if the operator alert failed [NOT STARTED]
    - 6.2.4.8 RS-11: Times never open show as "booked" / "For Existing Clients" [NOT STARTED]
    - 6.2.4.9 RS-12: College button text is hard to read; "Invite" jumps above the button on phones [NOT STARTED]
    - 6.2.4.10 RS-13: Nothing to forward or share [NOT STARTED]
    - 6.2.4.11 RS-14: No "add to calendar", booking slip or clear change/cancel link [NOT STARTED]
    - 6.2.4.12 RS-15: Real e-mails never checked on a phone [NOT STARTED]
    - 6.2.4.13 A4-RS-01: Picking a day or finishing the e-mail check does not move to the next step. [NOT STARTED]
  - 6.2.5 Vastu Draw, 12 points.
    - 6.2.5.1 VD-05: No drag-to-draw and no rectangle tool [NOT STARTED]
    - 6.2.5.2 VD-06: No way to send the report from the app [NOT STARTED]
    - 6.2.5.3 VD-07: Client report shows internal wording ("source not published") [NOT STARTED]
    - 6.2.5.4 VD-08: Report shows codes, empty sections, blank blocks, a ceiling height never asked [NOT STARTED]
    - 6.2.5.5 VD-09: Consultant name retyped per client; client details asked in two places [NOT STARTED]
    - 6.2.5.6 VD-10: Step 1 shows six choices; ten steps with extra screens [NOT STARTED]
    - 6.2.5.7 VD-11: Door is compulsory and the next-step reason is easy to miss [NOT STARTED]
    - 6.2.5.8 VD-12: No free labels on the drawing [NOT STARTED]
    - 6.2.5.9 VD-13: Tool row cuts off; Delete shown twice [NOT STARTED]
    - 6.2.5.10 VD-14: First screen does not say what the app is, or that it is free; no help [NOT STARTED]
    - 6.2.5.11 VD-15: Not tried on a real phone [NOT STARTED]
    - 6.2.5.12 A4-VD-01: An answered step does not lead on to the next one. [NOT STARTED]
- 6.3 P2 fixes, 45 points.
  - 6.3.1 DPDP, 16 points.
    - 6.3.1.1 DP-19: Clients and contacts are added one by one; the same e-mail is typed again. [IN PROGRESS] pick list live 0.7.0; sheet import in PR 124, not merged
    - 6.3.1.2 DP-20: A firm cannot give jobs for a client itself. [IN PROGRESS] PR 125, not merged; owner says yes to migration 0813
    - 6.3.1.3 DP-21: No numbered, downloadable invoice. [BLOCKED] needs the owner: seller name, address and number series for the invoice
    - 6.3.1.4 DP-22: Weekly e-mail shows long notes before the person's jobs; a CA partner can get one e-mail per client. [IN PROGRESS] jobs-first order in PR 126, switched off; one combined e-mail for a CA not built
    - 6.3.1.5 DP-23: The report pack has no one-tap PDF. [IN PROGRESS] PR 123, not merged
    - 6.3.1.6 DP-24: No sign-off certificate (playbook item). [DONE] not built, as recommended (the report pack stays)
    - 6.3.1.7 DP-25: Public share link does not share; no prompt to share after a success. [IN PROGRESS] prompt live 0.7.0; public share link in PR 123, not merged
    - 6.3.1.8 DP-26: Home page is very long on a phone, has unlabelled colour dots and unrelated footer links. [BLOCKED] approved home page text; needs the owner to ask for a draft change
    - 6.3.1.9 DP-27: Sign-in screen mentions owners and compliance leads, not CA / CS firms. [DONE] live in 0.7.0 (PRs 118, 120); signed-in screens not tried live
    - 6.3.1.10 DP-28: No ready weekly summary for the client contact (playbook item). [IN PROGRESS] copy-and-send weekly summary in PR 123, not merged
    - 6.3.1.11 DP-29: Playbook items not built: operator approval log and weekly operator start. [BLOCKED] later, as recommended
    - 6.3.1.12 DP-30: A firm cannot close its own account in the app (playbook item). [BLOCKED] later, as recommended
    - 6.3.1.13 DP-31: Search and answer-engine listing can be better (long title and description; no FAQ, breadcrumb or how-to data). [BLOCKED] owner reads the drafted FAQ text (PR 588)
    - 6.3.1.14 DP-32: The change log says 0.6.2 is not released; the live version file says it is. [IN PROGRESS] app change log done; root change log in PR 128, not merged
    - 6.3.1.15 A4-DP-03: Account type is chosen with buttons, so it cannot show a recommended answer or a selected state. [DONE] does not arise on the live site: only the firm account is offered (organisation door hidden)
    - 6.3.1.16 A4-DP-04: Optional detail boxes sit in the middle of sign-up, before the terms tick. [IN PROGRESS] PR 123, not merged
  - 6.3.2 Games, 11 points.
    - 6.3.2.1 G-13: AI operator playbook: the operator runtime and approval log do not exist yet (14 of 47 sub-steps have a missing part). [NOT STARTED]
    - 6.3.2.2 G-14: Lucky Draw and Bingo lack several organiser controls Housie has (AI link, retire Host, reuse list, message, handed-over, cancel, move date, delete draft, activity view). [NOT STARTED]
    - 6.3.2.3 G-15: Organiser cannot download an activity record (who, what, when in UTC and IST). [NOT STARTED]
    - 6.3.2.4 G-16: ID list cannot be loaded from an Excel or CSV file on the new screens. [NOT STARTED]
    - 6.3.2.5 G-17: No "tell another HR team" prompt after a good game. [NOT STARTED]
    - 6.3.2.6 G-18: No company name or tax number for the invoice; no purchase-order route. [NOT STARTED]
    - 6.3.2.7 G-19: Small demo and page faults from the usability audit (not re-checked): "VIDEO" label, cut-off header, stray colon, prize listed twice, different set-up time claims, a price example not in … [NOT STARTED]
    - 6.3.2.8 G-20: Search and AI-answer basics are thin (FAQ and product data, breadcrumbs, llms.txt). Drafts are in PR 588. AI crawler pages answered 200 on 30 Dec, so no unblock item. [NOT STARTED]
    - 6.3.2.9 G-21: Home and console have no visit measurement; the home privacy page says the home site does no visit counting. [NOT STARTED]
    - 6.3.2.10 G-22: Bingo's server-side funnel counter is switched off in code (audit, not re-checked). [NOT STARTED]
    - 6.3.2.11 A4-CG-04: Numbers are typed where two or three choices would do (size, winners). [NOT STARTED]
  - 6.3.3 TownHall, 6 points.
    - 6.3.3.1 TH-17: Before a price is switched on: there is no pay screen in the Voter List [NOT STARTED]
    - 6.3.3.2 TH-18: Before voting opens: e-mailed personal links, two-hour limit, printed ballot by the voter, one vote per flat, full logging [NOT STARTED]
    - 6.3.3.3 TH-19: No sample society, no "tell another society", technical proof details in view [NOT STARTED]
    - 6.3.3.4 TH-20: An attendance mark cannot be corrected [NOT STARTED]
    - 6.3.3.5 TH-21: Playbook items not built (operator screen and log) [NOT STARTED]
    - 6.3.3.6 TH-22: Version files say "not deployed" while live [NOT STARTED]
  - 6.3.4 Rajat Sir, 5 points.
    - 6.3.4.1 RS-16: No college admin area, student list, attendance or group booking (playbook, not built) [NOT STARTED]
    - 6.3.4.2 RS-17: No screen for the operator's bookings list [NOT STARTED]
    - 6.3.4.3 RS-18: Missing `favicon.ico`; unused Thank you page; three names for the same call [NOT STARTED]
    - 6.3.4.4 RS-19: No visit measurement; FAQ and search data incomplete [NOT STARTED]
    - 6.3.4.5 A4-RS-02: The topic is a drop-down with nothing selected. An earlier owner rule asked for no pre-chosen topic; the newer rule asks for a default. [NOT STARTED]
  - 6.3.5 Vastu Draw, 7 points.
    - 6.3.5.1 VD-16: No way to tell a colleague; desktop page is a dead end [NOT STARTED]
    - 6.3.5.2 VD-17: "Sync" button says not available; old sample page says no sample [NOT STARTED]
    - 6.3.5.3 VD-18: No Hindi; no compass helper [NOT STARTED]
    - 6.3.5.4 VD-19: Playbook items not built (operator log and others) [NOT STARTED]
    - 6.3.5.5 VD-20: Little search and share data [NOT STARTED]
    - 6.3.5.6 VD-21: Change log still says 1.5.0 not deployed [NOT STARTED]
    - 6.3.5.7 A4-VD-02: Steps have no numbered sub-steps and some ask several things. [NOT STARTED]

**7. Release gates, one product at a time** [NOT STARTED]
Each product passes these before the next one is released: fixes tested; one independent PASS on the exact version; required checks green; owner's yes for anything on the list in section 6; live and checked.
- 7.1 DPDP. [NOT STARTED]
- 7.2 Games. [NOT STARTED]
- 7.3 TownHall. [NOT STARTED]
- 7.4 Rajat Sir. [NOT STARTED]
- 7.5 Vastu Draw. [NOT STARTED]

**8. Earlier pending work** (runs alongside step 6)
- 8.1 Bot check pull requests: audit, then owner keys. [BLOCKED]
- 8.2 DPDP PR 115: owner applies the database change. [BLOCKED]
Phase 1 open points moved to step 13.
The unfinished DPDP 100 steps are inside step 13.1.

**9. Internal operations playbook for recurring tasks** (kept here; no new file) [NOT STARTED]
Each sub-step is one choice. Confirmations and anything that sends or publishes start empty.
- 9.1 Deploy
  - 9.1.1 Where: Preview first (recommended) / Production.
  - 9.1.2 Before production: independent check passed / Stop (none selected).
  - 9.1.3 After: live check passed / Roll back (none selected).
- 9.2 Test
  - 9.2.1 How much: changed flow plus smoke test (recommended) / Full run.
  - 9.2.2 Screen: phone and desktop (recommended) / One only.
  - 9.2.3 Record the result: Pass / Fail (none selected).
- 9.3 Bug triage
  - 9.3.1 Priority: P0 now / P1 next wave (recommended) / P2 later.
  - 9.3.2 Action: fix (recommended) / Ask the owner.
- 9.4 Marketing check
  - 9.4.1 When: weekly (recommended) / After each release.
  - 9.4.2 What: links and tracking (recommended) / Page wording and prices.
  - 9.4.3 Publish or send anything: Yes, owner approved / No (none selected).

**10. Final end-to-end check**, including signed-in screens the audits did not test. [NOT STARTED]
- 10.1 DPDP. [NOT STARTED]
- 10.2 Games. [NOT STARTED]
- 10.3 TownHall. [NOT STARTED]
- 10.4 Rajat Sir. [NOT STARTED]
- 10.5 Vastu Draw. [NOT STARTED]

**11. Mobile number field, one format in every product** (owner, 30 December) [IN PROGRESS]
- 11.1 Two boxes: a country code list, then the mobile number. [IN PROGRESS] Lucky Draw: PR 65. Housie join page already has it. 31 Dec: Housie PR 129, Bingo PR 83, TownHall voter-list PR 55 and townhall-records PR 70, Rajat Sir PR 59. Built, not audited, not deployed.
- 11.2 The country code is pre-selected from the visitor's country (worked out from their internet address; the address is not stored). The visitor can change it. If the country is unknown, India (+91). [IN PROGRESS] Lucky Draw: PR 65. Same pull requests on 31 December. Owner or lawyer to say whether Privacy needs a sentence about the country look-up.
- 11.3 Where a mobile number is required, say so before the button is pressed (found on Lucky Draw Check and publish). [NOT STARTED]
- 11.4 List every mobile number box in all five products, build one shared design, then apply it in the order DPDP, Games, TownHall, Rajat Sir, Vastu Draw, each with its audit. Numbers already saved must keep working. [IN PROGRESS] Shared file phonefield.js (PR 65). DPDP has no mobile-number box. Left: Housie, Bingo, TownHall, Rajat Sir; Vastu Draw has none. 31 Dec: Games, TownHall and Rajat Sir built (PRs above). Boxes that fix a pasted list row, or also take a ticket or card number, are left as they were. The Lucky Draw shared file needs the same saved-number and short-number rules before the copies match. Also (DPDP): : the "Phone" boxes at sign-up and in the profile are done in PR 129, not merged. Left: Housie, Bingo, TownHall, Rajat Sir; Vastu Draw has none.

**12. Faults from the owner's signed-in walk, 30 December** (owner: "it is complicated") [IN PROGRESS]
- 12.1 Say what is required before the button is pressed. [IN PROGRESS] Mobile number at Publish: Lucky Draw PR 62, Housie PR 128, Bingo PR 82. Not audited.
- 12.2 Show that a button is working, and do not redraw it under the click. [IN PROGRESS] Lucky Draw PR 62, Housie PR 128, Bingo PR 82. Not audited.
- 12.3 When sign-in has run out, say so and offer one button to sign in again; a reload must not sign the organiser out. [IN PROGRESS] Lucky Draw PR 62, Housie PR 128, Bingo PR 82. A sign-out on reload was not reproduced. Not audited, not tried on a phone.
- 12.4 Lucky Draw wording after the draw ("winners appear in a few seconds", "1 entries", "1 winners"); Housie "More tools" button covers a heading. [IN PROGRESS] Lucky Draw PR 64 (stacked on 62); Housie button PR 126.

**13. Phase 1: every open and unfinished point, merged in on 30 December** [NOT STARTED]
Source: the Phase 1 tracker (including the updates on PR 598 and PR 599) and the DPDP 100 steps of 27 December. 306 open rows; identical wordings are one point, so 306 points. Points the tracker marks as audited or done are not repeated; many are not yet proven on the live site (step 10).
- 13.1 DPDP, 14 points.
  - 13.1.1 Needs your decision or action, 12.
    - 13.1.1.1 P1-DPDP-P7: DPDP: Rs in 3 mail templates to rupee; 139 mark in 8 senders; address/Gmail decision; chat and payment decision; journey walk; monitors 14 of 127 fix
    - 13.1.1.2 DPDP-001: Give the text of points 19-37, or accept the proposed sentences
    - 13.1.1.3 DPDP-005: Record the e-mail rule for test sends
    - 13.1.1.4 DPDP-035: Approve the starter policy wording
    - 13.1.1.5 DPDP-045: Approve the public page wording (per-client approval already decided)
    - 13.1.1.6 DPDP-069: Approve the wording of the four e-mails
    - 13.1.1.7 DPDP-078: Answer the open points 19-37 questions: requirement sentences, sender name, firm copy at client exit
    - 13.1.1.8 DPDP-087: Close or keep the draft compliance-tracker PR 2241
    - 13.1.1.9 DPDP-095: Do the live walk-through with one test client
    - 13.1.1.10 DPDP-096: Approve running the starter-list back-fill (scripts merged, not run)
    - 13.1.1.11 DPDP-097: Watch the first Monday run (28 Dec 2026)
    - 13.1.1.12 DPDP-098: Approve the app_versions database record
  - 13.1.2 Needs a live test, 2.
    - 13.1.2.1 DPDP-057: Unit and CI tests exist; no run on a test environment (none exists)
    - 13.1.2.2 DPDP-083: Browser tests pass in CI; no run on a test environment (none exists)
- 13.2 Games, 195 points.
  - 13.2.1 Needs your decision or action, 62.
    - 13.2.1.1 REG-S0177: Housie 1.17.1 (PAY_VIA_CONSOLE=1) 2x PASS + deploy [paid path; real money Rs 1 (owner)]
    - 13.2.1.2 REG-S0178: temporary Rs 1 pack set (owner OK) [paid path; real money Rs 1 (owner)]
    - 13.2.1.3 REG-S0182: Rs 1 pack removed, prices restored [paid path; real money Rs 1 (owner)]
    - 13.2.1.4 REG-S0201: R1: Every game is reached ONLY through console.corporatetambola.com; home and the housie site send organizers there; no own sign-in or checkout (CL-RULES-MONEY-PROCESS-14) [housie; rule …
    - 13.2.1.5 REG-S0229: R29: Organizer, host and payer never leave console.corporatetambola.com; the payframe is an overlay [housie; rule check; browser/code]
    - 13.2.1.6 REG-S0234: R34: Money switches stay OFF until the owner tests and says yes (CL-RULES-MONEY-PROCESS-03) [housie; rule check; API/D1]
    - 13.2.1.7 REG-S0326: B1: All game work is through the console only: no own login or checkout for any game, ever again (CL-RULES-MONEY-PROCESS row 14) [bingo (USA market); rule check]
    - 13.2.1.8 REG-S0327: B2: One login (home), one console, Moneypenny for pay and chat (docs/CONSOLE_PAY:3) [bingo (USA market); rule check]
    - 13.2.1.9 REG-S0398: B73: Bingo sender is `[redacted e-mail]`. Code still uses `[redacted e-mail]` (`pw:28`, edge wrangler MAIL_FROM) [bingo (USA market); rule check]
    - 13.2.1.10 REG-S0427: X7: Start/call modes. Terms §9.1 says a game starts "when the Organizer or a Host presses Start, as the Organizer chose". Bingo has only auto start + auto call (docs/BINGO_GAME:15). It was …
    - 13.2.1.11 REG-S0431: X11: Sender address. Memory says [redacted e-mail] (4 Dec); code uses [redacted e-mail]. [bingo; owner decision or D1 read]
    - 13.2.1.12 REG-S0455: W16: Are sentences short (one idea) and buttons short verbs ("Pay now", "Let in", "Copy link")? [sites=home,console,housie,bingo,luckydraw; H:Y C:Y Ho:N B:N L:N]
    - 13.2.1.13 REG-S0492: U13: Does every page show the language dropdown top right and the "139" mark top centre (owner 27 Nov)? [sites=home,console,housie,bingo,luckydraw; H:N C:N Ho:N B:N L:N]
    - 13.2.1.14 REG-S0493: U14: Is the same look used on every game, home and console (brand kit vendored, checksum tests)? [sites=home,console,housie,bingo,luckydraw; H:N C:N Ho:Y B:Y L:Y]
    - 13.2.1.15 REG-S0508: E2: Is every sentence simple, short (one idea, plain words) and grammatical, with no slang or local idiom (R3 "simple global English")? [sites=home,console,housie,bingo,luckydraw; H:Y C:Y …
    - 13.2.1.16 REG-S0510: E4: Does the dropdown sit top right of every page and keep the visitor's choice above country default above English? [sites=home,console,housie,bingo,luckydraw; H:N C:N Ho:U B:N L:N]
    - 13.2.1.17 REG-S0512: E6: Is machine translation treated as a draft until a native reader checks it? [sites=home,console,housie,bingo,luckydraw; H:U C:U Ho:U B:U L:U]
    - 13.2.1.18 REG-S0515: E9: Are times shown in the market's own time zone (US pages not IST)? [sites=home,console,housie,bingo,luckydraw; H:U C:N Ho:Y B:U L:U]
    - 13.2.1.19 REG-S0516: E10: Is one spelling used per market (decision open, see D)? [sites=home,console,housie,bingo,luckydraw; H:U C:Y Ho:N B:Y L:N]
    - 13.2.1.20 REG-S0529: MY3: Does a game see only credits and yes/no, never rupees; only Moneypenny holds balances? [sites=home,console,housie,bingo,luckydraw; H:- C:- Ho:N B:N L:N]
    - 13.2.1.21 REG-S0563: CL-BINGO-12: Bingo journey Proven: console to game to result, US$ payment path only after owner yes [product=bingo; status word=Open]
    - 13.2.1.22 REG-S0619: CL-RULES-MONEY-PROCESS-02: Rajat Sir: first 30-minute discussion Rs 1,972 (rupee sign), then "as per project"; no 19,999; photo as is; no "free" in redesign [product=rules; status word=Live]
    - 13.2.1.23 REG-S0620: CL-RULES-MONEY-PROCESS-03: All payments only via IT Services + Razorpay, through Moneypenny credits; one payee, one gateway; payment switches OFF until the owner says yes [product=rules; …
    - 13.2.1.24 REG-S0643: CL-RULES-WORDS-11: Flowery, favour-the-user text everywhere; no blunt "We do not"; short customer-facing copy [product=rules; status word=Built]
    - 13.2.1.25 REG-S0940: housie owner questions: (1) game of 10 or fewer not marked free is shown free to console but held until paid; (2) free try is labelled DEMO GAME, 3 a day, Start a new game smallest size …
    - 13.2.1.26 REG-S1171: Games all three: fix "Try a free game" on home; one price list; USD wording for USA; port Housie ticket fixes to console; walk create/join/play/result/e-mail/invoice with owner codes; one …
    - 13.2.1.27 REG-S1236: Open decision: zgame.js not rebuilt (would cut "more games" list 6 -> 3); left for its own change [live event]
    - 13.2.1.28 REG-S1288: 2: Whole flow is identical in all 6 games (organizer, Host, Co-host, participant, family pass, rules, UI/UX, retro/modern, claim, prizes, golden button); only game rules differ …
    - 13.2.1.29 REG-S1292: 6: Pause and Resume in every game, by Organizer or Host only; logged by role; clocks and auto calls freeze and resume with nothing skipped; all players see Paused [products=All 6; date=31 …
    - 13.2.1.30 REG-S1302: 16: Cross-game identity: one organizer account runs many games, one participant identity across games; "My games" hub and shared sign-in come later [products=All 6; date=31 Oct]
    - 13.2.1.31 REG-S1319: 33: Family: "Bring your family" adds members by name under the joiner's ID, joiner confirms; OWNER DECIDED 1 Nov ~19:45: FAMILY LIMIT IS 4 (SELF + 4); the earlier "up to 10" wording is …
    - 13.2.1.32 REG-S1321: 35: Line below the buttons: "No mobile number or e-mail address is taken or kept for taking part. What is typed is deleted within 24 hours after the game." Never write "no personal …
    - 13.2.1.33 REG-S1324: 38: Old legal, privacy, refund, cookie, retention, DPA, sub-processor and trust pages answer 301 to anchors of the one document; nothing deleted without a redirect [products=All, Home; …
    - 13.2.1.34 REG-S1334: 48: No lines about age/18+, adults, gambling or stakes, taking consent, or deciding who plays (organizer's matter) [products=All, Home; date=1 Nov]
    - 13.2.1.35 REG-S1341: 55: On-screen line stays unchanged: "No personal details needed. All participant information is deleted within 24 hours of the game." Everything else (winners 365 d, held PDF, e-mails, tax, …
    - 13.2.1.36 REG-S1348: 62: PDF has NO per-participant rows: statistics, game log (date + time stamp, 3-4 small columns), how it was played, WINNERS in full (name, ID, e-mail, mobile, who invited/let in, prize, …
    - 13.2.1.37 REG-S1358: 72: Fairness text: "No one knows the next number. Not the organizer, Host, Co-host, AI assistant, not us. Each number comes from a public random value, digitally signed, unique to that game …
    - 13.2.1.38 REG-S1361: 76: Language guide: "the system" (later third person), no "invite" / "private" (say "close group"), "participants", "in any location", prizes are gifts never cash, buttons are short verbs, …
    - 13.2.1.39 REG-S1367: 82: One payment link per game; link expires after confirmed payment; a second real payment becomes a spare pack for the next game (never refused, no refunds); the 409 refusal is TEST mode …
    - 13.2.1.40 REG-S1375: 90: Demo sits behind flag DEMO_GAME (OFF by default) until Boss audits; "Up to 10 people - free demo" listed FIRST in the size step [products=All 6; date=1 Nov]
    - 13.2.1.41 REG-S1378: 93: Roles: CODER writes product code only and never tests; TEST AUTHOR is a separate session; TEST RUNNER runs and reports; BOSS certifies and approves go-live [products=All; date=30 Oct]
    - 13.2.1.42 REG-S1382: 97: Standing go: "once 1.9.0 is tested and completed, deploy it" and "complete priorities 1-9... go live of all" = go for each release once its gates are green [products=All; date=31 Oct]
    - 13.2.1.43 REG-S1383: 98: Owner deadline 01:00 IST 1 Nov (3 machines + API credits, do not ask); then NEW deadline: everything live and committed by 21:00 IST 1 Nov [products=All; date=31 Oct]
    - 13.2.1.44 REG-S1397: 112: Scope: only Corporate Games work; DPDP, Townhall, CA/CS, startup, Projexa, compliance, facilities paused; Projexa needs a talk with the owner first [products=All; date=29 Oct]
    - 13.2.1.45 REG-S1418: 133: Lucky Draw prize: 1-3 draws (end / middle + end / 1/3, 2/3, end), lowest value first; Organizer, Host, Co-host seats never drawn [products=Tambola; date=29 Oct]
    - 13.2.1.46 REG-S1423: 138: Banners: unpaid "Published, payment is pending. Don't worry..." / paid "Congratulations, your game is on!... change up to 5 minutes before"; payment link works 7 days; "claim …
    - 13.2.1.47 REG-S1427: 142: Hard rules: UI/UX layer only, no engine change, unsupported items hidden, "Corporate Tambola" never "Tambola", z.js not edited [products=Tambola; date=30 Oct]
    - 13.2.1.48 REG-S1445: 160: Top strip approved: "No personal details needed. All game and participant information is deleted within 24 hours..."; truth fix: "no email to your PARTICIPANTS" (passcode mails go to …
    - 13.2.1.49 REG-S1461: 208: [open] Prize default proposal 40/25/15 + ten consolation of 2 each NOT approved [products=Luck, Lucky Draw; date=30 Oct]
    - 13.2.1.50 REG-S1464: 211: Up to 100,000 people; Organizer sets winners and prizes; winners shown to all and e-mailed [products=Lucky Draw; date=31 Oct]
    - 13.2.1.51 REG-S1508: 255: [open] Cloudflare Email Address Obfuscation is ON for the zone (owner action); Web Analytics must stay OFF for the home project [products=Home; date=31 Oct]
    - 13.2.1.52 REG-S1670: Paid Housie game (size >10) bought in console with Moneypenny credits, then played in mode 1 [mode=1 (auto start + auto calls); paid; role=organizer+player; size=100]
    - 13.2.1.53 REG-S1671: Paid Housie game (size >10) bought in console with Moneypenny credits, then played in mode 2 [mode=2 (manual start + auto calls); paid; role=organizer+player; size=100]
    - 13.2.1.54 REG-S1672: Paid Housie game (size >10) bought in console with Moneypenny credits, then played in mode 3 [mode=3 (manual start + host calls); paid; role=organizer+player; size=100]
    - 13.2.1.55 REG-S1673: Paid Housie game (size >10) bought in console with Moneypenny credits, then played in mode 4 [mode=4 (auto start + host calls); paid; role=organizer+player; size=100]
    - 13.2.1.56 REG-S1675: Live game with 3 ticket(s) per player in mode 1 (4-mode tests used 2 tickets only) [mode=1; tickets=3; free <=10]
    - 13.2.1.57 REG-S1677: Live game with 3 ticket(s) per player in mode 2 (4-mode tests used 2 tickets only) [mode=2; tickets=3; free <=10]
    - 13.2.1.58 REG-S1679: Live game with 3 ticket(s) per player in mode 3 (4-mode tests used 2 tickets only) [mode=3; tickets=3; free <=10]
    - 13.2.1.59 REG-S1681: Live game with 3 ticket(s) per player in mode 4 (4-mode tests used 2 tickets only) [mode=4; tickets=3; free <=10]
    - 13.2.1.60 REG-S1704: Lucky Draw paid draw (>10) through console credits [luckydraw; paid]
    - 13.2.1.61 P1-PAYFIX1: PAY-FIX-1 console PR 35 (0.4.18): audit pair on current head 229035a6, merge and deploy on owner go
    - 13.2.1.62 P1-RZP-LEGACY: Legacy Housie Razorpay webhook (corporate-tambola.pages.dev/api/payments/webhook): disable after paid test
  - 13.2.2 Needs a live test, 55.
    - 13.2.2.1 REG-S0176: console 0.4.6 2x PASS + deploy [paid path; real money Rs 1 (owner)]
    - 13.2.2.2 REG-S0181: paid game plays end to end [paid path; real money Rs 1 (owner)]
    - 13.2.2.3 REG-S0185: owner report: % table, findings, evidence links [after game; data retention]
    - 13.2.2.4 REG-S0438: M3: 0 `chold/` rows: the claim pause never ran (X1). 0 `override/` rows: never used. [bingo; owner decision or D1 read]
    - 13.2.2.5 REG-S0481: U2: Does every text pair pass WCAG AA contrast (4.5:1) in light and dark? [sites=home,console,housie,bingo,luckydraw; H:U C:U Ho:U B:U L:U]
    - 13.2.2.6 REG-S0484: U5: Does each screen say plainly what to do and what you earn, colourful, with animation that respects prefers-reduced-motion? [sites=home,console,housie,bingo,luckydraw; H:Y C:Y Ho:U B:U …
    - 13.2.2.7 REG-S0487: U8: Does every screen say in one plain sentence what is happening now and what to do (before publish, waiting, countdown, running, paused, finished, cancelled)? …
    - 13.2.2.8 REG-S0488: U9: Does every error give a polite title, steps and a take-me-there-and-back button; no raw error? [sites=home,console,housie,bingo,luckydraw; H:- C:Y Ho:U B:U L:U]
    - 13.2.2.9 REG-S0489: U10: Is every button safe to double-click and does Pay / Start / Publish confirm first? [sites=home,console,housie,bingo,luckydraw; H:- C:Y Ho:U B:U L:U]
    - 13.2.2.10 REG-S0518: MC2: Does chat offer exactly three options: Help, Current Issue, Suggest Improvement? [sites=home,console,housie,bingo,luckydraw; H:- C:- Ho:U B:U L:U]
    - 13.2.2.11 REG-S0519: MC3: Is Help answered from stored answers (no AI cost), and Layer 2 AI off unless the owner switches it on (daily USD cap, 5 answers per visitor per day)? …
    - 13.2.2.12 REG-S0521: MC5: Is nothing recorded before the visitor taps OK; do DNT and GPC stop all recording; is typed text never stored; is the id random with no name/e-mail/phone; retention 90 days? …
    - 13.2.2.13 REG-S0523: MC7: Does the chat never promise a refund, price or credit; does a person decide on suggestions? [sites=home,console,housie,bingo,luckydraw; H:- C:- Ho:U B:U L:U]
    - 13.2.2.14 REG-S0549: CL-HOUSIE-11: Housie journey Proven: real 3-ticket game on phones, console sign-in walk, result and report [product=housie; status word=Open]
    - 13.2.2.15 REG-S0581: CL-CONSOLE-06: Console journey Proven: sign-in code, create game, set up, play, result [product=console; status word=Open]
    - 13.2.2.16 REG-S0592: CL-GAMES-COMMON-06: Smoke permutations: home -> console -> each game, phone width, signed-in, free path [product=home; status word=Open]
    - 13.2.2.17 REG-S0659: CL-HOME-12: Home journey Proven: first visit and repeat visit on a phone, free path to console, no error [product=home; status word=Open]
    - 13.2.2.18 REG-S0910: bingo US follow-ups: Game console and AI helper still show rupees and Diwali examples; brochure.pdf not rebuilt; partner page rupees only; footer says version 1.4.0; times in IST; real …
    - 13.2.2.19 REG-S0951: housie.corporatetambola.com: PAY_VIA_CONSOLE flag still off; turn on together with console pay switch only after verification; migration 0034 not applied by hand [priority=P2; …
    - 13.2.2.20 REG-S1162: A8: Console payment screen (P7): Moneypenny credits, IT Services payee, US$ and INR, order, result, invoice [workstream]
    - 13.2.2.21 REG-S1165: A11: Walk live journey per game (create free ≤10, publish, join by phone, play, result) then paid journey [workstream]
    - 13.2.2.22 REG-S1202: Findings F1-F6: ID add "Adding..." ~15 s; F2 confusing second-add message; F3 "Saved as a draft" after publish; F4 brand colours refused; F5 "Waiting for payment" after waiver; F6 "Use this …
    - 13.2.2.23 REG-S1210: F11 (LOW): copied game published as code "E6hf4cm-MTTK"; old screen shows "Could not refresh. Retrying..." and redraws [live event]
    - 13.2.2.24 REG-S1211: F12 (small): right after publish page shows "Payment pending" for a few seconds, then "Free up to 10 people" [live event]
    - 13.2.2.25 REG-S1227: Paid Housie game end to end through the console: Housie live 1.17.3 has no pay-on; pay-on build bfa4aa8 (1.17.1) must be merged onto 1.17.3 and re-audited [live event]
    - 13.2.2.26 REG-S1231: Owner order 5 Dec: certify home, housie, bingo, console end to end, ticket/card, all features, claim, pause, all 4 ways to play; do not retest PASS; do not work on checklist-50 [live event]
    - 13.2.2.27 REG-S1232: Owner order 5 Dec 12:15: occasions + question marks for Housie/Bingo/Lucky Draw, all via console, full sub-step audit with all combinations, smoke, fix, re-audit, re-test until clean [live …
    - 13.2.2.28 REG-S1304: 18: SUPER SIMPLE organizer flow: make, publish, play [products=All 6; date=31 Oct]
    - 13.2.2.29 REG-S1308: 22: Common game shape: 2 min waiting room, about 7-8 min play, result (about 10 min); elimination games finish within 15 min of play [products=All 6; date=31 Oct]
    - 13.2.2.30 REG-S1349: 63: PDF layout standard for all games: fixed section order, page count free (more than 2 fine), log overflow as annexure never cut, professional look [products=All; date=31 Oct]
    - 13.2.2.31 REG-S1369: 84: Cancelled paid game stays as credit 365 days, unused credit lapses end of day 365; wrong/double charge refunded in full; test payment kept not refunded [products=All; date=1 Nov]
    - 13.2.2.32 REG-S1387: 102: Join links, organizer links, payment return, e-mail links, PDF/report links and cron ticks must keep working through the game address [products=All; date=1 Nov]
    - 13.2.2.33 REG-S1391: 106: Real-site scenario tests: 100 each for Bingo, TTT, Snakes, Luck, Lucky Draw + 1,000 Tambola + console about 200; life cycles Organizer/Host/Co-host/Participant x new/existing …
    - 13.2.2.34 REG-S1449: 164: Bingo gets Tambola's rules, language and UI/UX first on the engine (then TTT/Snakes/Luck, then Lucky Draw) [products=Bingo; date=31 Oct]
    - 13.2.2.35 REG-S1674: Live game with 1 ticket(s) per player in mode 1 (4-mode tests used 2 tickets only) [mode=1; tickets=1; free <=10]
    - 13.2.2.36 REG-S1676: Live game with 1 ticket(s) per player in mode 2 (4-mode tests used 2 tickets only) [mode=2; tickets=1; free <=10]
    - 13.2.2.37 REG-S1678: Live game with 1 ticket(s) per player in mode 3 (4-mode tests used 2 tickets only) [mode=3; tickets=1; free <=10]
    - 13.2.2.38 REG-S1680: Live game with 1 ticket(s) per player in mode 4 (4-mode tests used 2 tickets only) [mode=4; tickets=1; free <=10]
    - 13.2.2.39 REG-S1684: Host calls numbers from a phone (not desktop) in mode 3; tab kept in front (F9) [mode=3; role=host; device=phone]
    - 13.2.2.40 REG-S1686: Host calls numbers from a phone (not desktop) in mode 4; tab kept in front (F9) [mode=4; role=host; device=phone]
    - 13.2.2.41 REG-S1691: Claim time option claimWindow 2..10 (1.13.0) played live in any mode [claimWindow=2..10]
    - 13.2.2.42 REG-S1697: Bingo claim pause + false-claim live run (CLAIM_HOLD not set on Bingo; NOW.md:239 "Bingo pause/false-claim run next") [bingo; mode=1; false claimers]
    - 13.2.2.43 REG-S1698: Bingo host and co-host views during a live game [bingo; role=host|cohost]
    - 13.2.2.44 REG-S1699: Bingo organizer report e-mail after the 100-player game (link vs PDF, X6) [bingo; role=organizer]
    - 13.2.2.45 REG-S1703: Lucky Draw free draw (<=10) created in console, published, joined by phones, drawn, result shown - walked live [luckydraw; free; role=organizer+player]
    - 13.2.2.46 REG-S1706: Lucky Draw: one link for everybody; link opened on a second phone [luckydraw; device=2 phones]
    - 13.2.2.47 REG-S1707: Bingo: one link for everybody; link opened on a second phone [bingo; device=2 phones]
    - 13.2.2.48 REG-S1708: Housie: game link opened inside WhatsApp / Teams / Outlook in-app browser [housie; device=phone in-app browser]
    - 13.2.2.49 REG-S1710: Late joiner (R21: counts numbers from 90 s after joining) in a live game [mode=1..4; role=player]
    - 13.2.2.50 REG-S1712: Game with "keep calling after prizes" setting (afterPrizes keep) played live [afterPrizes=keep]
    - 13.2.2.51 REG-S1713: Ties set to "next" (new default) vs "share" (Emggrz9 used share, M3) played live [ties=next|share]
    - 13.2.2.52 REG-S1715: Paid sizes 500, 1,000, 2,000, 5,000, 10,000 (cap 10,000 owner ruling) bought and opened [paid; size=500..10000]
    - 13.2.2.53 REG-S1718: Organizer creates and publishes a game from a phone (console on mobile) [role=organizer; device=phone]
    - 13.2.2.54 P1-BINGO-CLAIM: Bingo claim pause: separate release (fix big.js:24 and zc.js:1297 readers plus guard test), then switch CLAIM_HOLD on
    - 13.2.2.55 P1-HOU-UX: Housie defects: "Adding..." ~15 s (F1), host calls stop in background tab (F9), "Use this game" does nothing (F15), publish box wording (F10-F12), report e-mail is link not PDF (C4)
  - 13.2.3 Needs a code change, 17.
    - 13.2.3.1 REG-S0449: W10: Is the identifier always "Employee, Associate, Vendor or Member ID" (never "ID" alone, except "Game ID")? [sites=home,console,housie,bingo,luckydraw; H:N C:N Ho:N B:N L:N]
    - 13.2.3.2 REG-S0517: MC1: Does the product call Moneypenny Chat by API only, with no chat code of its own? [sites=home,console,housie,bingo,luckydraw; H:N C:N Ho:N B:N L:N]
    - 13.2.3.3 REG-S0520: MC4: Is the widget mounted only on organizer, host, co-host and help-desk screens, never on player screens, by one script tag with flag off by default? …
    - 13.2.3.4 REG-S0524: MC8: Does every message carry a product tag and ticket number; is an e-mail confirmation link sent before any reply; are screenshots size-limited and deleted after a set time? …
    - 13.2.3.5 REG-S0526: MC10: Does the chat come after the credit price screen (27 Nov order)? [sites=home,console,housie,bingo,luckydraw; H:- C:N Ho:- B:- L:-]
    - 13.2.3.6 REG-S0531: MY5: Does every checkout show the exact price block: "Moneypenny Credits needed = N", "You need to pay = US$ a", "You need to pay = Rs/₹ b", "Payment Link (copy and share)", "Pay Now", rate …
    - 13.2.3.7 REG-S0942: tambola standard gaps: Game still named "Corporate Tambola" in title/capabilities/page titles (rule: "Corporate Housie (Tambola)"); free offer wording ("Try a free game with 10 people", …
    - 13.2.3.8 REG-S1151: F11 (LOW): Home repo CHANGELOG/KNOWLEDGE say "2.5.0 NOT deployed, live is 2.4.1": stale, live is 2.5.0 (deploy 1953cc6f). Home /version.json notes show `"pr":"pending"`. Home sitemap …
    - 13.2.3.9 REG-S1161: A7: Bingo US follow-ups (rupees, Diwali examples, brochure, footer version), CI for Bingo [workstream]
    - 13.2.3.10 REG-S1316: 30: ID label everywhere: "Employee, Associate, Vendor or Member ID" [products=All 6; date=1 Nov]
    - 13.2.3.11 REG-S1322: 36: "Who can play" panel: only the people you invite; unique link per game; IDs recommended but optional; short HR/IT/Legal answers; no account or app needed [products=All 6; date=1 Nov]
    - 13.2.3.12 REG-S1327: 41: Proof without boxes: server stores document versions + sha256 of shown text + timestamp at sign-in and publish; no extra personal data [products=All, Console; date=1 Nov]
    - 13.2.3.13 REG-S1337: 51: Privacy, Terms, storage notice, report-PDF line and grievance = ONE identical text for home + all games (core single source + drift test); only game rules differ [products=Home, All; …
    - 13.2.3.14 REG-S1346: 60: Good-to-know lines (third person): "Players' data is not shown to other players", "Personal data is never sold", "Players are never e-mailed", no ad trackers; "train an AI" line removed …
    - 13.2.3.15 REG-S1381: 96: Master go-live checklist rows A-N need evidence; each repo keeps docs/GO_LIVE_CHECKLIST.md and docs/PARITY_MAP.md [products=All; date=30 Oct]
    - 13.2.3.16 REG-S1389: 104: SEO programme (note 380: titles, OG, JSON-LD, llms.txt, IndexNow, AI crawlers allowed) now applies to HOME only because 1 Nov made game sites noindex [products=All; date=30 Oct]
    - 13.2.3.17 REG-S1505: 252: Analytics rules: no personal details, GPC/DNT respected, only the user sentence "Navigation data is collected to improve the games.", analytics rows kept (not participant data), funnel …
  - 13.2.4 Needs an independent check, 6.
    - 13.2.4.1 REG-S0591: CL-GAMES-COMMON-05: Corporate Games standard (99 YES/NO rules) applied: words, flow, console, UI/UX, terms, English, chat, credits [product=home; status word=Open]
    - 13.2.4.2 REG-S0647: CL-RULES-WORDS-15: US sites use US wording and US$ (Townhall focus USA HOA); India-only wording only for India products [product=rules; status word=Built]
    - 13.2.4.3 REG-S1293: 7: [open] Pause gaps to close: Host path in Bingo and Snakes, Pause button in Luck, old caps removed [products=Bingo, Snakes, Luck; date=31 Oct]
    - 13.2.4.4 REG-S1331: 45: Independent water-tight review: every sentence TRUE to code, no contradictions, no gaps (refunds, cancellation, failed payment, data rights, under-18, prize disputes, outages, misuse, …
    - 13.2.4.5 REG-S1355: 69: Wording pass over EVERY user-visible sentence (sites, screens, e-mails, terms, privacy, PDFs, errors, AI manual, brochure.pdf payment paragraph); list blunt lines with rewrite; update …
    - 13.2.4.6 REG-S1407: 122: [open] Still failing on live too: TT-15 (second LIVE order while first unpaid), TT-24 (sealed organizer e-mail left after 400 days), CRD-10, CRD-11, no-flags timing [products=Tambola; …
  - 13.2.5 Needs publishing, 1.
    - 13.2.5.1 P1-139-MARK: Devanagari mark on every host and e-mail (12 of 16 on 4 Dec); rule M139-ALL
  - 13.2.6 Parked (waits for a key, secret or lawyer), 51.
    - 13.2.6.1 REG-S0274: R74: Organizer has the final say after the game: "Change winner" can give a prize to another claimant or to nobody; every change kept (releases.json:612); Host key keeps `override` too …
    - 13.2.6.2 REG-S0277: R77: Roles: Organizer, Host (at most 5 per account; game-only Host keys do not use them up; at most 5 per game), Co-host (OWNER-NOTE:48) [housie; rule check; API/D1]
    - 13.2.6.3 REG-S0282: R82: Host key without personal data: limited rights, ends with the game, keeps `override` (OWNER-NOTE:21,44,56) [housie; rule check; API/D1]
    - 13.2.6.4 REG-S0283: R83: An AI key never sees names or mobiles, cannot publish, pay, approve claims, erase (OWNER-NOTE:38) [housie; rule check; API/D1]
    - 13.2.6.5 REG-S0330: B5: Console hand-off opens that one game only, short-lived, tab-only key; after the end, read-only results until the report period ends (CHANGELOG 1.7.0) [bingo (USA market); rule check]
    - 13.2.6.6 REG-S0390: B65: The Host can pause and resume with their own key, after the organizer approves it (W:1385-1408). Co-hosts help but do not start or pause (terms §9.1) [bingo (USA market); rule check]
    - 13.2.6.7 REG-S0456: F1: Is console.corporatetambola.com the only sign-in (e-mail + 6-digit code, no password); does Housie have no sign-in or checkout of its own? [sites=home,console,housie,bingo,luckydraw; …
    - 13.2.6.8 REG-S0468: F13: Does a console tab read only its own key (no old key from the device)? [sites=home,console,housie,bingo,luckydraw; H:- C:U Ho:U B:U L:U]
    - 13.2.6.9 REG-S0470: C2: Is there no jargon (payload, token, endpoint, hash, bridge) in any screen? [sites=home,console,housie,bingo,luckydraw; H:- C:Y Ho:U B:U L:U]
    - 13.2.6.10 REG-S0473: C5: Does a game accept only a key made by the console (creator c:person or r:role), never a Host, Co-host, Help Desk or organizer key? [sites=home,console,housie,bingo,luckydraw; H:- C:- …
    - 13.2.6.11 REG-S0480: U1: Are colours the brand tokens (blue #0B3D91 primary, gold #E0B872, one theme-color) and fonts the kit's (Fraunces headings, Inter body)? [sites=home,console,housie,bingo,luckydraw; H:N …
    - 13.2.6.12 REG-S0535: MY9: Does every money call carry an Idempotency-Key, one transaction id through the three books, and a daily three-way tally? [sites=home,console,housie,bingo,luckydraw; H:U C:U Ho:U B:U …
    - 13.2.6.13 REG-S0545: CL-HOUSIE-07: Console limits and bridge faults: pause/resume buttons shown but unsupported; console routes skip audit log; report-link key too wide [product=housie; status word=Open]
    - 13.2.6.14 REG-S0566: CL-LUCKYDRAW-02: Free path via console and helper key limited (1.5.4, 1.5.5) [product=luckydraw; status word=Live]
    - 13.2.6.15 REG-S0568: CL-LUCKYDRAW-04: One-game keys: a key tied to one game must not work account-wide [product=luckydraw; status word=Open]
    - 13.2.6.16 REG-S0580: CL-CONSOLE-05: Console public key on each game (CONSOLE_PUBKEYS) and key limits [product=console; status word=Live]
    - 13.2.6.17 REG-S0585: CL-CONSOLE-10: Notify-me block on the organizer Home (Console 0.5.0): built, switched OFF [product=console; status word=Built]
    - 13.2.6.18 REG-S0667: merge corporate-tambola : Security: a Host's AI link no longer gets the report address; the Help Desk approval key only publishes the ap [type=merge; who=unrecorded (GitHub merge)]
    - 13.2.6.19 REG-S0670: merge corporate-tambola : RUNNER_KEY: test sign-in, owner-test price and join-guard skip only with X-Runner-Key [type=merge; who=unrecorded (GitHub merge)]
    - 13.2.6.20 REG-S0806: merge corporate-bingo : 1.6.2: tighter limits on the helper key [type=merge; who=unrecorded (GitHub merge)]
    - 13.2.6.21 REG-S0810: merge corporate-luckydraw : 1.5.5: tighter limits on helper and console keys [type=merge; who=unrecorded (GitHub merge)]
    - 13.2.6.22 REG-S0860: deploy various (see line) : DONE 2 Dec: key-limit fix live (Lucky Draw 1.5.5, Bingo 1.6.2); Housie 1.16.0 live. NEXT: P5 Bingo via console, P6 home links, P10, P11. [type=deploy; who=BOSS …
    - 13.2.6.23 REG-S0911: lucky draw and bingo helper/console key limits: Live: key limits too wide (found by independent audit, local tests only). Fix in build; two audits, deploy, revoke old keys if needed …
    - 13.2.6.24 REG-S0965: luckydraw one-game keys: A key tied to one game still works account-wide in Lucky Draw; port Housie scopedKeyMayCall [priority=P2; owner_needed=N]
    - 13.2.6.25 REG-S0966: housie console limits: Pause/Resume and earlier not supported (console shows buttons); console routes skip audit log; results key can read report link and participant list; console invitees …
    - 13.2.6.26 REG-S1059: version housie.corporatetambola.com 0.9.0: Manual games in every browser; The organizer control key now works in browsers without WebCrypto Ed25519 (pure-JS fallback), so Host-mode games …
    - 13.2.6.27 REG-S1062: version housie.corporatetambola.com 1.1.1: Second browser and kept typing; The organizer signed in on a second browser or phone can add that browser's own signing key, so Next number and …
    - 13.2.6.28 REG-S1064: version housie.corporatetambola.com 1.1.3: Review fixes: Host AI key, cash edit, people list; Security: the 24-hour Host AI-link key can no longer finish a Host setup and turn itself into a …
    - 13.2.6.29 REG-S1069: version housie.corporatetambola.com 1.1.8: Demo pass links; Owner tool: a secret link (zc.html?pass=...) gives the account that opens it ONE free game (Rs 0) of up to 100 or 250 people, one …
    - 13.2.6.30 REG-S1074: version housie.corporatetambola.com 1.3.2: A Host's AI work link and an unaccepted Co-host can do less; A Host's narrow AI work link can no longer register control keys or file pause, stop …
    - 13.2.6.31 REG-S1148: F8 (MED): Bridge security items live in Housie 1.16.0 and Lucky Draw 1.5.5: role-invite mail uncapped, null createdBy fallback, payable/paid not flag-gated, ended-game hand-off, Lucky Draw …
    - 13.2.6.32 REG-S1152: F12 (LOW): Housie ticket-count edge cases, Housie 3 owner questions, console limits (Pause/Resume, audit log, results key scope), CI red on Housie and no CI on Bingo, test-account end date …
    - 13.2.6.33 REG-S1159: A5: Lucky Draw one-game key scoping (port scopedKeyMayCall) [workstream]
    - 13.2.6.34 REG-S1160: A6: Housie small items + console limits (Pause/Resume, audit log, results key scope), Housie 3 owner questions, 10-player free labelling [workstream]
    - 13.2.6.35 REG-S1172: Console chain: console keys, PAY_VIA_CONSOLE, Moneypenny game_pay, console USD fix [plan step]
    - 13.2.6.36 REG-S1332: 46: Published text never says awaiting review/approval (owner, lawyer, CA); no draft or "to be confirmed"; date + version only; lawyer reads final wording once before go-live (pending, not …
    - 13.2.6.37 REG-S1352: 66: [open] Console report e-mails are OFF until owner secrets are set, so the PDF promise runs ahead of the console [products=All; date=31 Oct]
    - 13.2.6.38 REG-S1451: 166: Claim mirror button, Host key (organizer-registered) and Reactions are built but flag OFF until audited; flip order: settle compare -> new flow -> Claim button, Reactions -> Host key …
    - 13.2.6.39 REG-S1458: 173: "Try the new screens" link hidden (vendored pack key mismatch ctz-org) [products=Bingo, Snakes, Luck; date=31 Oct]
    - 13.2.6.40 REG-S1467: 214: Draw ticks every 5 min (GitHub Actions + pg_cron) because no Workers token; minute precision needs an owner token [products=Lucky Draw; date=1 Nov]
    - 13.2.6.41 REG-S1477: 224: [open] Report e-mails, bounce webhooks and 15-min tick OFF until owner sets REPORT_SECRETS, BOUNCE_TOKEN, TICK_SECRET, OWNER_NOTICE_EMAIL (+ GitHub tick secrets, Resend webhooks) …
    - 13.2.6.42 REG-S1478: 225: [open] Owner Funnel page needs STATS_OWNER_KEY and FUNNEL_KEYS; until then games show "Not connected yet" [products=Console; date=1 Nov]
    - 13.2.6.43 REG-S1482: 229: Google and Microsoft sign-in built on wording branch e6725e8; owner has not created the keys yet [products=Console; date=1 Nov]
    - 13.2.6.44 REG-S1485: 232: Owner reads everything in the console (owner key): live visitors, funnel with drop-off, per-page time, per-game stats, per-source, CSV export [products=Console; date=1 Nov]
    - 13.2.6.45 REG-S1490: 237: Console shows demo / test counts later [products=Console; date=1 Nov]
    - 13.2.6.46 REG-S1492: 239: home.corporatetambola.com is the ONE public site; apex, www and typo host 301 to it; [open] token lacks Zone > Single Redirect > Edit, typo domain not in the account [products=Home; …
    - 13.2.6.47 REG-S1506: 253: Internal funnel (created, published, payment page reached/opened, link copied, paid): first-party, owner-key report + CSV; Lucky Draw FUNNEL=1; payment_link_copied needs a copy button …
    - 13.2.6.48 REG-S1630: gamification-ideas-parked-[redacted number].md: Owner's parked ideas (30 Oct 2026): step challenge, KPI/achievement gamification, HR/admin habit points (stairs, on-time) with anti-cheat …
    - 13.2.6.49 REG-S1648: push-notify-decision-[redacted number].md: Owner order 22 Nov for \"notify me when game begins\" web push on home, console and every game link; BOSS decisions on retention, consent, what is …
    - 13.2.6.50 REG-S1656: team-games-engine-[redacted number].md: Owner's silent team-building games engine (Ali Baba, 3 Musketeers, 4 Wise Men + library); rules and design notes 330/340/350/360 saved, planning …
    - 13.2.6.51 REG-S1657: ten-claims-9999-sampling-plan-[redacted number].md: Owner 8 Nov: ten separate 99.99% claims for the games, reach them by stratified sampling not all tests; use more weekly tokens, partner …
  - 13.2.7 Next action not recorded, 3.
    - 13.2.7.1 REG-S0572: CL-LUCKYDRAW-08: Lucky Draw proof: owner signs in at console, creates a free draw, publishes, joins and draws [product=luckydraw; status word=Open]
    - 13.2.7.2 REG-S0948: UAT-HOUSIE: UAT 2 Dec in owner signed-in console: free Tambola game opens Housie organizer (works on 2nd try; 1st try said link has run out); Housie step 1 text says Rs 0 (X4 rupee sign) …
    - 13.2.7.3 REG-S0988: lucky draw console proof: Owner signs in at console, creates a free draw, publishes, joins and draws; until then Live, not Proven [priority=P1; owner_needed=Y]
- 13.3 TownHall, 6 points.
  - 13.3.1 Needs your decision or action, 2.
    - 13.3.1.1 AUD-TWN-10: Fix audit finding TWN-10 (townhall-records); place: handler.ts:75; CHANGELOG 0.3.3; details in the private 21 Dec audit
    - 13.3.1.2 AUD-VTR-02: Fix audit finding VTR-02 (voter-list); place: public/terms/index.html:12-31; details in the private 21 Dec audit
  - 13.3.2 Needs a code change, 3.
    - 13.3.2.1 AUD-TWN-02: Fix audit finding TWN-02 (townhall-records); place: handler.ts:148-156,181,639; render.ts:100; model.ts:131; details in the private 21 Dec audit
    - 13.3.2.2 AUD-TWN-11: Fix audit finding TWN-11 (townhall-records); place: site/pricing.html:4,23; pricing.ts:6-9; REQUIREMENT_TRACEABILITY_MATRIX.md:13; details in the private 21 Dec audit
    - 13.3.2.3 AUD-VTR-03: Fix audit finding VTR-03 (voter-list); place: src/erase.ts:13-28; details in the private 21 Dec audit
  - 13.3.3 Parked (waits for a key, secret or lawyer), 1.
    - 13.3.3.1 P1-TOWN-T0: Sign-in walk (needs an Organizer e-mail from owner); meetings and elections go-live; DNS for other product names; Townhall app hosting decision
- 13.4 Rajat Sir, 4 points.
  - 13.4.1 Needs your decision or action, 3.
    - 13.4.1.1 P1-RJS-24: Rajat Sir PR 24 (release 1.4.6, audit P09-A1 fixes): 4 checks skipped; run them, two audits, merge and deploy on owner go
    - 13.4.1.2 P1-P09-LEGAL: P09 legal PR: serve master legal text (commit 989aeda) and add Razorpay payee sentence
    - 13.4.1.3 P1-RJS-P9: Rajat Sir: booking mail switch (owner Cloudflare sign-in for rajatsir.com mail); payment yes; grievance mailbox; chat
  - 13.4.2 Needs an independent check, 1.
    - 13.4.2.1 AUD-RJS-03: Fix audit finding RJS-03 (rajatsir-site); place: CallBooking.tsx:110; booking.ts:39,69; details in the private 21 Dec audit
- 13.5 Payments, 55 points.
  - 13.5.1 Needs your decision or action, 13.
    - 13.5.1.1 REG-S0179: owner pays Rs 1: payer sees only Pay + IT Services by Rajat Agarwal [paid path; real money Rs 1 (owner)]
    - 13.5.1.2 REG-S0180: Razorpay capture -> credits -> game marked paid [paid path; real money Rs 1 (owner)]
    - 13.5.1.3 REG-S0998: rajatsir bangladesh: Form takes Indian numbers only; Bangladesh payment route; Bengali/Odia/Assamese text; WhatsApp ready line still says fund raising; llms.txt gives no contact …
    - 13.5.1.4 REG-S1012: rajatsir-followup: Live 1.1.0. Open: footer Rs 1 test-payment button and pricing link; booking abuse limits; owner view of bookings; 32-days wording; owner to confirm photo [priority=P2; …
    - 13.5.1.5 REG-S1168: I1: Matrix: product × environment (live) × journey (visit→sign-in→create→pay→use→result→invoice→support) × device (phone, desktop) × market (India INR, US US$, UAE, BD) × state (free, paid, …
    - 13.5.1.6 REG-S1177: Owner actions: e-mail codes for signed-in tests; real INR and USD test payments; Razorpay international and webhook checks [plan step]
    - 13.5.1.7 REG-S1215: Invoice spec: one seller, ITS/IN and ITS/EX series by FY, gapless; MPC-<CODE>-<YYYYMMDD>-<NNNNNN> per game; foreign shows INR equivalent + rate; no GST line yet (INVOICE-SPEC.md) [live …
    - 13.5.1.8 REG-S1371: 86: Rs 1 payment-test page on every game (like Tambola /paytest), owner-only; row must appear in game ledger, central ledger (product_type payment_test, txn SITECODE-...) and Razorpay; the …
    - 13.5.1.9 REG-S1701: Bingo paid game in US$ (USA market): console -> Moneypenny -> IT Services -> Razorpay international [bingo; paid; currency=USD; device=desktop]
    - 13.5.1.10 REG-S1720: Real INR paid game end to end (not the Rs 1 test pack): credits bought, spent on a Housie game, statement shows opening/purchased/applied/closing [housie; paid; INR]
    - 13.5.1.11 AUD-MNP-01: Fix audit finding MNP-01 (moneypenny); place: src/invoice/render.js:45,111,132,160,175-176; settings.js:8-10; details in the private 21 Dec audit
    - 13.5.1.12 P1-MNP-CHAT: Moneypenny chat: pick one build (OWNER), embed once per site; fix chat widget 401
    - 13.5.1.13 P1-RZP-WH: Razorpay webhook: next real event must show signature ok in IT Services webhook log
  - 13.5.2 Needs a live test, 11.
    - 13.5.2.1 REG-S0607: CL-MONEYPENNY-PAYMENTS-11: Moneypenny chat/credits journey Proven (buy credits, chat asks, answer) [product=moneypenny; status word=Blocked]
    - 13.5.2.2 REG-S0617: CL-ITSERVICES-10: IT Services journey Proven: pay frame inside a product, receipt [product=itservices; status word=Blocked]
    - 13.5.2.3 REG-S1011: live versions and rollback ids: live-version cells marked unverified (townhall family, projexa, dpdp, startup, partner circle, api hub, luckydraw rollback, moneypenny) need a live …
    - 13.5.2.4 REG-S1167: G2m: Each product charges credits via Moneypenny; payee IT Services; Razorpay; US$ and INR; invoice [workstream]
    - 13.5.2.5 REG-S1169: I2: Browser walks in Chrome via Claude in Chrome (entering details; owner submits/types codes) [workstream]
    - 13.5.2.6 REG-S1192: Razorpay is the only gateway, behind Moneypenny and IT Services [payment gateway]
    - 13.5.2.7 REG-S1221: Go-live step 9: scheduler reconcile.yml also calls credit-outbox-run (23d52d8); GitHub runs it only a few times a day, not every 30 min [live event]
    - 13.5.2.8 REG-S1364: 79: All payments only via IT Services by Rajat Agarwal through Razorpay (one payee, one gateway); no other entity; Razorpay knows no product/site [products=All; date=29 Oct]
    - 13.5.2.9 REG-S1723: Failed or abandoned Razorpay payment leaves no credits and no invoice [paid; failed payment]
    - 13.5.2.10 REG-S1726: Credit outbox / reconcile runs every 30 min (today GitHub runs it a few times a day, NOW.md:226) [scheduler]
    - 13.5.2.11 P1-G10: Prove remaining items: US$ for foreign visitor; Housie bot-check nonce; browser CSP console check; signed-in handoff on Lucky Draw
  - 13.5.3 Needs a code change, 9.
    - 13.5.3.1 REG-S0353: B28: Payee is only IT Services by Rajat Agarwal via Razorpay. Payee and gateway can be swapped and are never hard-coded; credits are kept for 365 days (owner default A, 28 Dec 2026) [bingo …
    - 13.5.3.2 REG-S0528: MY2: Is the chain product > console > Moneypenny Credits > payee (IT Services by Rajat Agarwal) > gateway (Razorpay), each swappable behind an adapter? …
    - 13.5.3.3 REG-S0600: CL-MONEYPENNY-PAYMENTS-04: Chat embedded once on each site with role rules (visitor, organizer); CSP allows it [product=moneypenny; status word=Open]
    - 13.5.3.4 REG-S0602: CL-MONEYPENNY-PAYMENTS-06: Payment chain only via IT Services + Razorpay, through Moneypenny credits (one payee, one gateway) [product=moneypenny; status word=Built, OFF]
    - 13.5.3.5 REG-S1001: RS-2: Rajat Sir: no payment path for 1,972 (IT Services pay link first) [priority=P1; owner_needed=Y]
    - 13.5.3.6 REG-S1003: RS-9: Rajat Sir: Moneypenny chat not on site [priority=P1; owner_needed=Y]
    - 13.5.3.7 REG-S1004: VP-10: Both: Moneypenny chat tag + credits payment route (/mpc/widget.js 404) [priority=P1; owner_needed=Y]
    - 13.5.3.8 REG-S1005: G-10: Games: old 8-pack prices, 'Rs' vs rupee sign, Moneypenny rail.ok false, chat on no page, own Razorpay checkout in games [priority=P1; owner_needed=N]
    - 13.5.3.9 REG-S1216: Owner order: ONE invoice engine in Moneypenny for hoa, rwa, bingo, housie, projects, startup, dpdp; products receive by webhook/pull [live event]
  - 13.5.4 Needs an independent check, 2.
    - 13.5.4.1 REG-S1010: moneypenny credits: PR7 follow-ups (2+4 Medium, 3+3 Low) and PR7 deploy state unverified; Moneypenny Chat build not evidenced [priority=P2; owner_needed=N]
    - 13.5.4.2 REG-S1166: G1m: Verify ledger/credits API live; fix PR7 follow-ups (2 Medium, 3 Low…) [workstream]
  - 13.5.5 Parked (waits for a key, secret or lawyer), 20.
    - 13.5.5.1 REG-S0174: IT Services deploy + site key active [paid path; real money Rs 1 (owner)]
    - 13.5.5.2 REG-S0175: Moneypenny/console/IT Services secrets set [paid path; real money Rs 1 (owner)]
    - 13.5.5.3 REG-S0527: MY1: Does every payment pass through Moneypenny Credits (no side door), with no Razorpay key or wallet code in a game or the console? [sites=home,console,housie,bingo,luckydraw; H:- C:Y …
    - 13.5.5.4 REG-S0604: CL-MONEYPENNY-PAYMENTS-08: Central payment ledger: one ledger for all games and consoles; secrets pattern; site codes; D1 token [product=moneypenny; status word=Built]
    - 13.5.5.5 REG-S0606: CL-MONEYPENNY-PAYMENTS-10: Townhall and Partner payment key_hash rotation (G6) and key hygiene [product=moneypenny; status word=Open]
    - 13.5.5.6 REG-S0616: CL-ITSERVICES-09: Public repo: repo contents visible; secret scan; visibility decision [product=itservices; status word=Open]
    - 13.5.5.7 REG-S1009: townhall-records.com: rotate payment key_hash in docs/payments/0013_townhall_site.sql before any repo goes public [priority=P2; owner_needed=N]
    - 13.5.5.8 REG-S1013: MT-2 follow-ups: Secret ballots, proxy and offline votes not built; a vote with about 9,600+ voters cannot close (one trail entry, D1 row limit): cap or split before release; raw message …
    - 13.5.5.9 REG-S1014: townhall-records: signin not built: D1 store, HTTP routes, key-set address, real mail sender, refresh, Organizer hand-over, key rotation, pruning, audit trail, Hindi [priority=P2; …
    - 13.5.5.10 REG-S1016: townhall-records repo is public: payment key_hash in docs/payments/0013 is already visible in a public repo; rotate the key at the ledger [priority=P2; owner_needed=N]
    - 13.5.5.11 REG-S1124: version itservices-rajat-agarwal.pages.dev 0.2.2: Credit orders for Moneypenny (server price list, site key, signature check, outbox to Moneypenny); test fixes. Commit a3c1464, 2 audits …
    - 13.5.5.12 REG-S1130: version moneypenny (credits worker) 0.4.1 rail on: Go-live steps 6-8: purchase key mk_ef5c5a1fbb9743bdbe issued for IT Services call-back; IT Services MNP_BASE_URL/MNP_KEY_ID/MNP_KEY_SECRET …
    - 13.5.5.13 REG-S1131: version itservices-rajat-agarwal.pages.dev 0.2.2 (same code): Redeployed a3c1464 so new MNP_* Pages secrets apply (go-live step 6) [version history]
    - 13.5.5.14 REG-S1218: Invoice engine e14a87c audits A+B FAIL (view link no expiry; Rajat Sir COA code missing; unbound keys read other products) -> fix 1a1cec7 (0.3.1) [live event]
    - 13.5.5.15 REG-S1220: Go-live steps 6-8: purchase key -> IT Services secrets (redeploy f692dde1, rb 681d0fae); packs/catalogue/rate 73.50 set; ITS_SITE_KEY + site row active; Worker aacd1fab (rb a635e129) …
    - 13.5.5.16 REG-S1223: Razorpay webhook signature: IT Services secret never matched (117/117 real events failed since 12 Oct); new secret set on IT Services (deploy 2ccb7fce, rb c729b01e), signed probe PASS; …
    - 13.5.5.17 REG-S1370: 85: Per-game secret pattern copied from Luck: RESEND_API_KEY, RAZORPAY_KEY_ID/SECRET/WEBHOOK_SECRET, PAY_SERVICE_KEY (own per site), OWNER_NOTIFY_EMAIL; vars MAIL_FROM, OWNER_EMAIL, …
    - 13.5.5.18 REG-S1398: 113: [open] Owner steps pending: Resend + Razorpay for new hosts, Workers token, console secrets, Search Console/Bing sign-in, redirect-rule token, zone cache TTL [products=All; date=31 Oct]
    - 13.5.5.19 REG-S1470: 217: [open] Owner steps: Resend sending domain + webhook for the new host, Razorpay for the new host, optional Workers token [products=Lucky Draw; date=1 Nov]
    - 13.5.5.20 REG-S1728: Razorpay webhook: after owner pastes the new secret, a real payment event verifies (signature ok) on IT Services [paid; webhook]
- 13.6 Shared and other, 32 points.
  - 13.6.1 Needs your decision or action, 9.
    - 13.6.1.1 REG-S1256: S19: Report promised ~3 min; actual 5 min sent, 13 min delivered; guest data deleted ~20 h [organizer=Sneha Patil (prospect); games Ex9mvd7 (27 Oct) and Ex9mvd7-B5U7 (28 Oct); Housie …
    - 13.6.1.2 REG-S1459: 174: [open] Bingo prize default proposal (Early 5 10, 1st line 15, 2nd 10, corners 10, 1st full card 30, 2nd 15, 3rd 10) NOT approved [products=Bingo; date=30 Oct]
    - 13.6.1.3 AUD-PRJ-03: Fix audit finding PRJ-03 (projexa); place: src/app (no route); login/page.tsx; contact-service.ts; messages/en.json:557-569; details in the private 21 Dec audit
    - 13.6.1.4 AUD-XPD-01: Fix audit finding XPD-01 (cross); place: contact details in public source, legal pages and PROJECTS.json; details in the private 21 Dec audit
    - 13.6.1.5 P1-G9: Terms, privacy and refund text agree on all sites; India only; US$ never USD; legal-words test R41 read-through. CONFLICT TO RESOLVE: rule says no agree-checkboxes, owner approved …
    - 13.6.1.6 P1-G14: Safety net: rollback id per part (recorded), monitoring or daily check named, one person watches first 7 days
    - 13.6.1.7 P1-G15: Soft launch: a few known companies for about 7 days with daily check; stop new sales if a payment fault appears
    - 13.6.1.8 P1-CONTACT: Per-product contact e-mails: one address per product from marketing (Games = one address, Townhall = one address, etc.); show on contact pages with WhatsApp link; owner mobile only on …
    - 13.6.1.9 P1-MKTG: Bounce 22.7% (target under 10%); LinkedIn 100 a day; read owner mailbox daily; SMS decision
  - 13.6.2 Needs a live test, 9.
    - 13.6.2.1 REG-S0030: console sign-in by e-mail code on UAT only (never live codes) [smoke; desktop+mobile UA; no money]
    - 13.6.2.2 REG-S1257: S20: Numbers 72 and 88 came 6.7 s and 10.9 s late (public beacon late) [organizer=Sneha Patil (prospect); games Ex9mvd7 (27 Oct) and Ex9mvd7-B5U7 (28 Oct); Housie 1.4.3/1.4.4]
    - 13.6.2.3 REG-S1692: Brand break seen on a real phone (not the kit) in each of the 4 modes (rows 89/123/142/157 NOT-CHECKED) [mode=1..4; device=phone]
    - 13.6.2.4 REG-S1693: Bingo brand break shown on phones during a live game [bingo; device=phone]
    - 13.6.2.5 REG-S1702: Bingo with more than one card per player (if allowed) played live [bingo; cards=2+]
    - 13.6.2.6 REG-S1733: Each game marked Proven only after a real live journey walked with evidence (Gate F, CHECKLIST-REWORK) [housie, bingo, luckydraw, console, home]
    - 13.6.2.7 P1-G4: Replica run on partner laptop + OnePlus: all 48 cases in replica-tests/TEST-CASES-replica-[redacted number].csv pass, two full runs in a row on current live versions
    - 13.6.2.8 P1-G6: Pilot in UAT: Housie, Bingo, Lucky Draw each once free and once paid, ~10 phones each incl. OnePlus; tickets and cards work on devices; report delivered
    - 13.6.2.9 P1-G7: Signed-in walk in UAT: Home, My games, Create (mandatory game choice), Billing, copy payment link, handoff to control room of all three games
  - 13.6.3 Needs a code change, 6.
    - 13.6.3.1 AUD-CTK-01: Fix audit finding CTK-01 (compliance-tracker); place: CI run [redacted number]; details in the private 21 Dec audit
    - 13.6.3.2 P1-G5: Zero open serious bugs (money lost or double-charged, payment blocked, game broken mid-play, wrong currency/price, personal data leak); pending.csv rows closed with audit ids
    - 13.6.3.3 P1-G13: Every part has current version, date, notes and rollback id in repo, GitHub, registry and memory (VERSIONS.csv, releases.csv, version-history.csv, dossier, NOW.md)
    - 13.6.3.4 P1-REFUND-8: Apply approved refund wording to 8 repos: corporate-tambola, corporate-bingo, corporate-luckydraw, corporate-console, townhall-records, voter-list, rajatsir-site, vastu-draw (open PRs, CI …
    - 13.6.3.5 P1-REFUND-ONE: One refund sentence everywhere (Housie says "within 365 days of payment"; others "credit for 365 days"; IT Services /refund says "no refund is given")
    - 13.6.3.6 P1-MINOR-ALL: Minor findings: 139 in first pass + 37 in second pass (not in table above) to fix or close
  - 13.6.4 Needs an independent check, 1.
    - 13.6.4.1 REG-S1379: 94: Test standard: unit + logic + wire + smoke + regression; 100,000+ option-combination scenarios; one deliberate-break (red then green) per new rule; browser 360/768/1280 light + dark; …
  - 13.6.5 Parked (waits for a key, secret or lawyer), 7.
    - 13.6.5.1 REG-S0365: B40: Pause and resume by the Organizer or a Host only, signed by their own key. Phones show "Paused by the Host/Organizer… Your card is safe." (W:1342-1420; web/z.js:679) [bingo (USA …
    - 13.6.5.2 REG-S1015: townhall apps open to public: Voter-list app 0.26.1 is invite-only; public opening needs sign-up, payment (US cards unconfirmed), and a signed-in walk on live with owner's code …
    - 13.6.5.3 REG-S1179: GATE B: builder: fresh clone, version bump + notes, tests not weakened, no secrets/agree boxes/"free", PR body, no merge/deploy, 139 mark [every session]
    - 13.6.5.4 REG-S1307: 21: One look for all games and console: same tokens, header, footer, buttons, pills, messages; each game keeps own name, logo and board/card [products=All 6; date=30 Oct]
    - 13.6.5.5 P1-G11: Explain two replica oddities: Billing credit balance (INR 4,154 for US$145 credit; INR 0 for games paid by Credits) and "Published and paid" on an unpaid game without organizer key
    - 13.6.5.6 P1-UAT-PUBLISH: Publish UAT results on the live ops site/DB (creates live table, uses ops token, deploys page)
    - 13.6.5.7 P1-PRJ-P8: PROJEXA: seller identity and price/refund (owner); legal pages; X-Robots-Tag on token routes; 139 mark; 0.2.3 release (owner deploys on Vercel)

## 5. Gantt chart

Dates are planning estimates, not measured. They will be re-set after the first fix wave. They assume the weekly AI limit resets on 31 December at 07:30 IST and that owner answers arrive the same day.

```mermaid
gantt
    title New work and earlier pending work
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section 1 Setup and logo
    Logo on four products (open PRs)        :active, l1, 2026-12-30, 1d
    Independent check, then publish logo    :l2, after l1, 1d
    section 6.1 P0 fixes
    DPDP P0                                 :a1, 2026-12-31, 1d
    Games P0                                :a2, after a1, 1d
    TownHall P0                             :a3, after a2, 1d
    Rajat Sir P0                            :a4, after a3, 1d
    Vastu Draw P0                           :a5, after a4, 1d
    section 6.2 P1 fixes
    DPDP P1                                 :b1, after a1, 3d
    Games P1                                :b2, after b1, 2d
    TownHall P1                             :b3, after b2, 2d
    Rajat Sir P1                            :b4, after b3, 2d
    Vastu Draw P1                           :b5, after b4, 2d
    section 7 Release gates
    DPDP release                            :g1, after b1, 1d
    Games release                           :g2, after b2, 1d
    TownHall release                        :g3, after b3, 1d
    Rajat Sir release                       :g4, after b4, 1d
    Vastu Draw release                      :g5, after b5, 1d
    section 8 Earlier pending
    Bot check PRs, audit then keys          :e1, 2027-01-01, 2d
    DPDP PR 115 (owner applies migration)   :e2, 2027-01-01, 1d
    Phase 1 tracker and DPDP 100 steps      :e3, 2027-01-01, 2d
    section 3, 4 and 9
    Legal page sync check                   :t0, 2027-01-02, 2d
    Tracking and SEO (after owner access)   :t1, 2027-01-05, 3d
    Playbook check and merge                :t2, 2027-01-05, 2d
    Operations playbook first use           :t3, after g1, 1d
    section 6.3 and 10
    P2 items, product by product            :c1, after g5, 7d
    Final end-to-end check                  :c2, after c1, 2d
```

## 6. Rules for this work

- Branch and pull request only; nothing merged in this register without the owner's acceptance.
- One independent audit PASS on the exact head and green required checks before a release.
- No payment, price, real e-mail send or live database change without the owner.
- Owner questions are asked with two choices, A recommended.
