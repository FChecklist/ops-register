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
