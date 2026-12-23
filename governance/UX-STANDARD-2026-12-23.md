# UX standard and review brief: owner rules for all products (23 Dec 2026)

Source: owner instruction in chat, 23 Dec 2026 ("IMPORTANT - IN ALL PRODUCTS, PLACES THE USER TO HAVE OPTION TO CHOOSE" and rules 1 to 9).
Reviewer: a Fable 5.1 session, as the owner asked. This file is the brief. It is not a product change.
Gate: every change goes on a branch with a PR. One independent audit PASS and green required checks on the exact head, then owner approval. No live deploys, no live database writes, no real e-mail, no real payments, no merges without owner A acceptance.

## Global rules (apply to every product)

- **R1. Simple work and flow.** Every flow must be finishable in few taps.
- **R2. Input types.** Use checkbox, radio button, dropdown, or tap controls. Use free text only where it cannot be avoided (a name, an amount, a count of people).
- **R3. The user chooses.** Wherever the user can pick between options (a mode, a product, a setting), the choice is on screen as a radio button or checkbox, so the user can pick it.
- **R4. Prefill.** Prefill every step that can be prefilled. The user edits only what they need to change.
- **R5. Finger first.** Tap targets are large enough for a finger. No hover-only actions. Works at 360 px wide.
- **R6. Publish last.** Publishing is the final visible step. The user can edit any prefilled step before publishing.

## Product rules

| Row | Product (ID) | Device priority | Flow | Owner rule |
|---|---|---|---|---|
| G1 | Games, traditional (P05) | Mobile first, laptop second | Quick start. Organizer enters only: number of tickets, budget amount, number of participants (radio, checkbox, dropdown; text only where needed). All steps are completed automatically. Organizer may edit any step, then publishes. | Rule 1 |
| G2 | Games, customized (P05) | Mobile first, laptop second | Step by step. Organizer completes each step with radio, checkbox, dropdown, and text where needed. Most steps are prefilled. Organizer may edit any step, then publishes. | Rule 2 |
| T1 | Townhall (P06): voter list, attendance, meetings, elections | Mobile first, laptop second | Mostly prefilled. Organizer uses radio, checkbox, dropdown, and text where needed. All steps are completed automatically. Organizer publishes the product they choose: voter list, attendance, meetings or elections. | Rule 3 |
| D1 | DPDP (P07) | Laptop first, mobile second | Checkbox, radio, dropdown, and text only where needed. | Rule 4 |
| J1 | Projects Projexa (P08) | Laptop first, mobile second | Checkbox, radio, dropdown, and text only where needed. | Rule 5 |
| S1 | Startup Rajatsir (P09) | Mobile first, laptop second | Checkbox, radio, dropdown, and text only where needed. | Rule 6 |
| V1 | Vastu Draw (P10) | Mobile only, finger operated | Checkbox, radio, dropdown, and text only where needed. | Rule 7 |
| SV1 | Sumeet Vastu Project (P13) | Mobile only, finger operated | Checkbox, radio, dropdown, and text only where needed. | Rule 8 |
| ALL | Every product | Finger operated | All work and flow simple; checkbox, radio, dropdown, and text only where needed. | Rule 9 |

Repositories to read (FChecklist, from the repo list of 23 Dec 2026):
- P05 Games: corporate-tambola (housie), corporate-bingo, corporate-luckydraw, corporate-console, corporate-home
- P06 Townhall: townhall-records
- P07 DPDP: veridian-dpdp
- P08 Projects Projexa: projexa
- P09 Startup Rajatsir: rajatsir-site, startup-coach-site
- P10 Vastu Draw: vastu-draw
- P13 Sumeet Vastu Project: sumeet-vastu

Live sites (read-only GET only, no form submit): corporatetambola.com, townhall-records.com, veridian-aios.com, projexa-ai.com, rajatsir.com, vastu-draw.pages.dev.
Note: the owner-named host vastudraw.pages.dev does not resolve; the registry name is vastu-draw.pages.dev.

## Reviewer task (Fable session)

For each row above:

1. Read the code and the UI in the default branch of the repo. Check the screens at 360 px and 1280 px wide (read-only).
2. Inventory every screen and every input: type (checkbox, radio, dropdown, text, other), prefilled yes or no, and taps to publish.
3. Write a gap list covering:
   - free text that could be a choice
   - steps that are not prefilled
   - flows needing more taps than the rule allows
   - device-priority misses
   - places where the user has no visible choice (R3)
4. Give evidence for every finding: file path and line, or URL.
5. Propose each change on a branch with a PR, one PR per product. Do not merge. Do not deploy. Cite the rule (R1 to R9, or G1 to SV1) in each PR.
6. If a change alters an existing specification or flow, do not implement it. Mark it OWNER DECISION NEEDED, with option A (recommended) and option B.

## Owner-facing output

- One review file per product, saved in `audit-reports/UX-REVIEW-2026-12-23/`, on a branch with a PR.
- One summary table: product, total inputs, free-text inputs, prefilled steps (%), taps to publish, gaps, PR links.

## Not allowed

- Live deploys, live database writes, real e-mail, real payments.
- Any change to Vercel, to TEST_MODE in production, or to checklist-50.csv.
- Merging any PR without owner A acceptance.
- Changing product rules beyond what this file states.
