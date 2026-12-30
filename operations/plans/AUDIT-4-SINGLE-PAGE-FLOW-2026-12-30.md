# Audit 4: single-page, step-by-step flows (30 December 2026)

Project codes: DPDP, CORP_TAMBOLA (games), TOWNHALL, RAJATSIR, VASTUDRAW.
This is a plan and a review. It was made by **reading the code only**. Nobody signed in, sent an e-mail, opened a phone or changed anything in a product.

## The six rules (owner's specification)

| Rule | In plain words |
|---|---|
| R1 | The whole flow is on one continuous page. No reloads between steps. Each card asks one question. |
| R2 | Every flow and AI playbook is in numbered steps (1, 2, 3) and sub-steps (1.1, 1.2). |
| R3 | Each step offers 2 choices, 3 at most. |
| R4 | Controls in this order: radio buttons, then tick box, then drop-down list (only when space is tight or the list is standard). Typing is only for things that identify someone or something (name, e-mail, web address). |
| R5 | Choosing an answer, or pressing Next, scrolls smoothly to the next step. People can scroll back and change answers. |
| R6 | Every step has Back and Next. Answers are never cleared by going back. |

Build safeguards: only a radio click scrolls by itself (never a tick box). Finished steps stay on the page, folded or dimmed.

## Decided rule: what starts empty (owner answered A, 30 December 2026)

- **Consent, payment, delete, send and "confirm a fact" choices start empty or unticked.** The person must choose.
- **All other choices start with the recommended answer already selected.**

Examples of "confirm a fact": "Confirm North", "We do not have this", "Voting is open".

## How to read the marks

**Pass** = the rule is met. **Partial** = met in places. **Fail** = not met.
Priorities: **P0** stops a real customer, loses or exposes data, or takes money wrongly. **P1** confuses, breaks mobile or costs sign-ups. **P2** after release.
IDs such as DP-33 or G-06 are already in the action plans (register pull requests 592, 593, 594). They are **cited, not repeated**. New items start with **A4-**.

---

## 1. DPDP: a CA or CS firm sets itself up and adds a client

Code read at `veridian-dpdp` commit 14bf47b.

| Rule | Mark | Reason |
|---|---|---|
| R1 | Partial | One app with no page reloads, but sign-up, "add a client" and set-up are separate screens, and one card asks many questions. |
| R2 | Partial | The first-visit screen has two numbered tabs and the firm page lists five steps as text. There are no sub-steps and sign-up is not numbered. |
| R3 | Partial | Account type and client kind offer 2. "Kind of firm" offers six (DP-36). |
| R4 | Partial | Client kind uses radio buttons with a default. Account type uses large buttons. "Set it up for them" is a tick box. Terms and officer appointment correctly start empty. E-mails are typed again and again (DP-35). |
| R5 | Fail | No scroll to the next step. Screens replace each other. |
| R6 | Fail | The second set-up step has no Back (DP-09). The phone Back key can leave the app (DP-33). |

### Step map (proposed)

| Step | Question on the card | Choices |
|---|---|---|
| 1 | **Sign in** | |
| 1.1 | Your e-mail | Type it (identifier) |
| 1.2 | Account type | Professional firm (selected) / Organisation (only when that door is open) |
| 2 | **Your firm** | |
| 2.1 | Firm name | Type it |
| 2.2 | Kind of firm | CA firm (selected) / CS firm / Other, which opens a short list |
| 2.3 | City, tax number, billing contact | Add later (selected) / Add now |
| 2.4 | Terms | Tick box, empty |
| 3 | **First client** | |
| 3.1 | Client name | Type it |
| 3.2 | Kind of client | Company, NGO or firm (selected) / School |
| 3.3 | Client owner's e-mail | Type it |
| 3.4 | Who fills in the list | We do (selected) / The owner does |
| 3.5 | Invite the owner | Send now / Later (none selected: this sends e-mail) |
| 4 | **Who looks after what**, one area per card | |
| 4.1 | Does this apply | "We do not have this" tick box, empty |
| 4.2 | Who does it | Me (selected) / Someone already named / New person |
| 5 | **Check and save** | |
| 5.1 | Read the summary | Looks right / Change (goes back to that card) |
| 5.2 | First e-mails | Send / Save without sending (none selected) |

Today the order is: sign in, one long account form, client list, "add a client" form, then for the owner a list preview and one long "who looks after what" screen.

### Gaps and new items

Already planned: DP-04, DP-06, DP-09, DP-33 (P0), DP-34 to DP-39 (P1).

| New ID | Priority | Gap | Fix |
|---|---|---|---|
| A4-DP-01 | P1 | Sign-up, first client and set-up are not one numbered journey. | One page, steps 1 to 5 above, one question per card. |
| A4-DP-02 | P1 | No automatic move to the next card and finished cards do not stay visible. | Smooth scroll on radio click or Next; fold finished cards with "Change". |
| A4-DP-03 | P2 | Account type is chosen with buttons, so it cannot show a recommended answer or a selected state. | Radio buttons, professional firm selected. |
| A4-DP-04 | P2 | Optional detail boxes sit in the middle of sign-up, before the terms tick. | Fold them under "Add later". |

---

## 2. Games: an HR host sets up a game

Code read: `corporate-tambola` d1b2fe9 (new organiser screens, the default), `corporate-bingo` 0c0ba71, `corporate-luckydraw` ebcc524 (spot check).

| Rule | Mark | Reason |
|---|---|---|
| R1 | Partial | Housie's five steps sit on one page without reloads. Lucky Draw shows one step at a time on separate screens, and the older screens are still reachable. |
| R2 | Partial | Five numbered steps (Lucky Draw six). No sub-steps. The AI playbook does use numbered sub-steps. |
| R3 | Fail | Seven occasions, long size and invite lists, many prize ticks (G-07). |
| R4 | Partial | Choice buttons act as radio buttons; size and invite counts are drop-down lists; some numbers and names are typed. |
| R5 | Partial | Scrolls to the next step after "Save and continue", not after a single choice. |
| R6 | Fail | New Housie screens have step names at the top but no Back and Next (G-06). A saved draft can reopen blank (G-02). Lucky Draw does have Back. |

### Step map (proposed)

| Step | Question on the card | Choices |
|---|---|---|
| 1 | **Date and time** | |
| 1.1 | Occasion | Team party (selected) / Family party / More |
| 1.2 | Day and time | Three days ahead at 4 pm (selected) / Pick another |
| 2 | **Who is it for** | |
| 2.1 | Group | Your people (selected) / With families / Extended family |
| 2.2 | Size | Two common sizes / More (list) |
| 2.3 | How people are identified | Employee or member ID (selected) / E-mail |
| 3 | **Tickets and prizes** | |
| 3.1 | Tickets each | 1 (selected) / 2 / 3 |
| 3.2 | Prizes | Recommended set from a budget (selected) / Choose myself |
| 3.3 | Start and numbers | Automatic (selected) / I control it |
| 4 | **Brand and breaks** | |
| 4.1 | Add a brand | Skip (selected) / Add name and colour |
| 5 | **Check and publish** | |
| 5.1 | Summary | Looks right / Change |
| 5.2 | Terms | Tick box, empty |
| 5.3 | Publish, then pay | Publish / Keep as draft (none selected) |

Lucky Draw uses the same map without tickets, with "number of winners: 1 / 3 / More" in step 3. Bingo already has a three-question "Quick start" (tickets, budget, people), which is the model for the others.

### Gaps and new items

Already planned: G-02 (P0), G-03, G-06, G-07, G-08 (P1).

| New ID | Priority | Gap | Fix |
|---|---|---|---|
| A4-CG-01 | P1 | Housie starts with no occasion selected. An earlier owner note (5 December) asked for that; the newer rule asks for a recommended default. | Pre-select "Team party". The newer rule applies. |
| A4-CG-02 | P1 | Choosing an answer does not move to the next question. | Smooth scroll on radio click only. |
| A4-CG-03 | P1 | Lucky Draw is not the one-page step flow. | Use the same page layout as Housie. |
| A4-CG-04 | P2 | Numbers are typed where two or three choices would do (size, winners). | Choices, with "More" for the typed number. |

---

## 3. TownHall: an organiser sets up a meeting and a voter list

Code read: `townhall-records` 54bfc91 ("Start a meeting or election") and `voter-list` 53520ea (voter list set-up).

| Rule | Mark | Reason |
|---|---|---|
| R1 | Partial | No reloads. The voter list is one page with step cards. "Start a meeting" shows one screen at a time and jumps to the top. |
| R2 | Partial | Both number their main steps (five and seven). No sub-steps. |
| R3 | Fail | Long country, kind and rule-pack lists; members get four roles (TH-07). |
| R4 | Partial | Radio buttons are used well for meeting type and voting rule. State and "kind of body" are typed. |
| R5 | Partial | The voter list scrolls smoothly to the next card after saving. "Start a meeting" does not. A radio click does not scroll in either. |
| R6 | Partial | "Start a meeting" has Back and Next. The voter list only has "Change" (TH-06). |

### Step map (proposed)

| Step | Question on the card | Choices |
|---|---|---|
| 1 | **What are you running** | |
| 1.1 | Type | Meeting (selected) / Election |
| 1.2 | Which meeting | Annual (selected) / Special / Other |
| 2 | **Your society** | |
| 2.1 | Name and address | Type them |
| 2.2 | Registration number | Type it / "Not yet registered" (empty) |
| 2.3 | Kind | Apartment association (selected) / Cooperative society / Other |
| 2.4 | Country | List |
| 3 | **Rules** | |
| 3.1 | Rules to use | Ready pack (selected) / My own |
| 3.2 | Who may vote | Two or three rules from the bylaws (none selected: confirm a fact) |
| 4 | **When and where** | |
| 4.1 | Venue | In person (type the place) / Online |
| 4.2 | Times | Recommended times (selected) / Change |
| 5 | **You and the terms** | |
| 5.1 | Name and e-mail | Type them |
| 5.2 | Terms | Tick box, empty |
| 6 | **Voter list** (society details carried over from step 2) | |
| 6.1 | Share the link | Copy / Send (none selected) |
| 6.2 | Helpers | Skip (selected) / Add one |
| 6.3 | Check records, one at a time | Approve / Refuse (none selected) |
| 6.4 | Publish | Draft, then final (none selected) |

### Gaps and new items

Already planned: TH-02, TH-05 (P0), TH-06, TH-07 (P1).

| New ID | Priority | Gap | Fix |
|---|---|---|---|
| A4-TH-01 | P1 | "Who may vote?" starts with a rule already selected, although the person must confirm what the bylaws say. | Start empty. |
| A4-TH-02 | P1 | Society details are asked in "Start a meeting" and again for the voter list. | Ask once and carry them over. |
| A4-TH-03 | P1 | "Start a meeting" loses answers on refresh (TH-05 covers only the voter list). | Keep a draft until sent. |
| A4-TH-04 | P1 | One card asks up to nine things (society, voter-list set-up). | One question per card, numbered sub-steps. |

---

## 4. Rajat Sir: a visitor or college books the first discussion

Code read: `rajatsir-site` 2e1d2bb (`CallBooking.tsx`).

| Rule | Mark | Reason |
|---|---|---|
| R1 | Pass | One page, no reload. |
| R2 | Partial | Headings 1, 2, 3; the e-mail check has no number (RS-09); no sub-steps. |
| R3 | Fail | Up to 31 day tiles (RS-07) and a topic list. |
| R4 | Partial | No radio buttons; day tiles and a drop-down. Name, mobile number and e-mail are identifiers. An optional note is typed. |
| R5 | Fail | Picking a day does not move on. |
| R6 | Fail | No Back and Next (RS-08). |

### Step map (proposed)

| Step | Question on the card | Choices |
|---|---|---|
| 1 | **Pick a day** | |
| 1.1 | Day | Earliest open day (selected) / Next open day / More dates |
| 2 | **Confirm your e-mail** | |
| 2.1 | Sign in | Google / E-mail code |
| 3 | **Your details** | |
| 3.1 | Name and mobile number | Type them (e-mail filled from step 2) |
| 3.2 | Topic | Two common topics (first selected) / Other |
| 4 | **Check and book** | |
| 4.1 | Summary | Book / Change (none selected: this sends) |

### Gaps and new items

Already planned: RS-02 (P0), RS-06, RS-07, RS-08 (P1).

| New ID | Priority | Gap | Fix |
|---|---|---|---|
| A4-RS-01 | P1 | Picking a day or finishing the e-mail check does not move to the next step. | Smooth scroll on the choice. |
| A4-RS-02 | P2 | The topic is a drop-down with nothing selected. An earlier owner rule asked for no pre-chosen topic; the newer rule asks for a default. | Radio buttons with a default; keep it optional. The newer rule applies. |

---

## 5. Vastu Draw: a consultant draws and measures a plan

Vastu Draw draws and measures a floor plan. It gives no astrology reading.
Code read: `vastu-draw` 033dfba.

| Rule | Mark | Reason |
|---|---|---|
| R1 | Partial | One screen, no reloads, but some step panels ask several things. |
| R2 | Partial | Ten numbered steps, no sub-steps. The AI playbook does use numbered sub-steps. |
| R3 | Fail | Step 1 shows six choices (VD-10). |
| R4 | Partial | Ticks, drop-down lists and typed numbers; degrees for North can be typed. |
| R5 | Fail | An answer does not move to the next step by itself. |
| R6 | Partial | A Back button exists, but reload or phone Back loses the step (VD-04). |

### Step map (proposed)

| Step | Question on the card | Choices |
|---|---|---|
| 1 | **Add the plan** | |
| 1.1 | How | Photo or PDF (selected) / Draw it myself / More |
| 2 | **Confirm the walls** | |
| 2.1 | Are these walls right | These walls are right / Fix them (none selected) |
| 2.2 | One real length | Set it now (selected) / Later |
| 3 | **Rooms, doors, items** | |
| 3.1 | Name each room | Two likely names / More |
| 3.2 | Main door | Add door / No door yet |
| 3.3 | Items | Add / Skip (selected) |
| 4 | **Centre** | |
| 4.1 | Counted areas | Recommended (selected) / Change |
| 4.2 | Centre | Confirm / Move it (none selected) |
| 5 | **North** | |
| 5.1 | How do you know North | Compass / Arrow on the plan / By hand (none selected) |
| 5.2 | North | Confirm / Change (none selected) |
| 6 | **Check and report** | |
| 6.1 | Entrances and area chart | Looks right / Change |
| 6.2 | Photos | Skip (selected) / Add |
| 6.3 | Report | Save PDF (selected) / Share |

### Finger drawing and page scrolling

Already covered. The Vastu action plan records that no conflict between finger drawing and page scrolling was seen, and the drawing area blocks page scrolling in the code. Only a real phone can confirm it (VD-15). No new item.

### Gaps and new items

Already planned: VD-01, VD-04 (P0), VD-10, VD-11 (P1).

| New ID | Priority | Gap | Fix |
|---|---|---|---|
| A4-VD-01 | P1 | An answered step does not lead on to the next one. | Move on after a radio choice; keep Back. |
| A4-VD-02 | P2 | Steps have no numbered sub-steps and some ask several things. | One question per card, numbered as above. |

---

## Summary

| Product | R1 | R2 | R3 | R4 | R5 | R6 | New P0 | New P1 | New P2 |
|---|---|---|---|---|---|---|---|---|---|
| DPDP | Partial | Partial | Partial | Partial | Fail | Fail | 0 | 2 | 2 |
| Games | Partial | Partial | Fail | Partial | Partial | Fail | 0 | 3 | 1 |
| TownHall | Partial | Partial | Fail | Partial | Partial | Partial | 0 | 4 | 0 |
| Rajat Sir | Pass | Partial | Fail | Partial | Fail | Fail | 0 | 1 | 1 |
| Vastu Draw | Partial | Partial | Fail | Partial | Fail | Partial | 0 | 1 | 1 |
| **All** | | | | | | | **0** | **11** | **5** |

## Not checked

- No screen was opened; nothing was tried on a phone, with a finger or with a screen reader.
- Only the main set-up flow of each product was read. Join, voting, payment, console and report screens were not.
- Bingo and Lucky Draw were spot-checked; the older games screens were not read.
- Whether the games terms ticks and every payment control start empty was not checked.
- TownHall role lists, rule packs and the college invitation form on Rajat Sir were not read in detail.
