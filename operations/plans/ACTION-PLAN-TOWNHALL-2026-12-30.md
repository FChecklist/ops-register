# Action plan: Townhall and Voter List (30 Dec 2026)

Product: townhall-records.com and the Voter List. Buyer: a housing society committee. Plan only: no product code, setting or data was changed.
Checked against: public pages and read-only addresses (30 Dec), `voter-list` commit `53520ea`, `townhall-records` commit `54bfc91`.
Inputs: pull requests 584 (usability), 590 (AI operator playbook), 588 (SEO and tracking), the 29 Dec specification check, and the owner's Audit 4 addition. Security, privacy and legal-wording items are kept in a private file.
Owner decisions kept: voting, meetings and elections stay off until approved; voter records are kept always; secret ballot; co-organizers count as host.

Waiting for owner wording approval (both already passed audit): `voter-list` pull requests 49 (members-only publishing) and 50 (member types, proxy order, attendance team). Neither closes the usability items below. What they close is listed in the private file.
A separate helper is adding a bot check; see it for that item.

P0 = stops a real customer, loses data, exposes data or takes money wrongly. P1 = confuses, breaks mobile or costs sign-ups. P2 = after release.

## P0

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| TH-01 | A committee cannot start on its own and is not told how to ask | "Ask us to set up my society" (WhatsApp and e-mail) on the sign-in and code screens | New visitor reaches the request in one tap | No | voter-list: `public/assets/organizer.js` |
| TH-02 | Set-up speaks to US associations; registration number is compulsory | Country first; Indian society kinds, examples and date order; registration number optional | Create an Indian society with no number | No | voter-list: `organizer.js`, `src/lists.ts` |
| TH-03 | A list cannot be built from society details plus number of flats; uploaded people do not count until each signs in | Ask number of flats and create units; accept the sheet; bulk approval by the Organizer | 100-flat sample reaches a draft list the same day | Yes. **A (recommended):** Organizer may "Approve all uploaded", recorded as such. **B:** each person must confirm first | voter-list: `src/importer.ts`, `src/review.ts`, `organizer.js` |
| TH-04 | New members may not get a sign-in code once the day's e-mail allowance is used | Size the allowance for a whole society; tell the person what to do when no code comes | Test at the limit on a preview | Yes. **A (recommended):** paid mail plan and higher limits before the first society. **B:** stay free and open only to small societies | voter-list: settings, `src/auth.ts` |
| TH-05 (Audit 4) | Typed but unsent details are lost on refresh or "Change" | Keep drafts until sent | Fill, refresh, switch tabs | No | voter-list: `organizer.js`, `voter.js` |

## P1

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| TH-06 (Audit 4) | No Back and Next; summary editing is uneven | Back and Next on every step; one "Change" per answer | Back and forth keeps all data | No | voter-list: `organizer.js`, `voter.js` |
| TH-07 (Audit 4) | Members face four role choices plus free text | At most three: Owner or co-owner, Tenant, Proxy; choose unit from a list | Phone walk-through | No | voter-list: `voter.js` |
| TH-08 | "Invite" sends nothing; "Approve" on the Invited tab approves nothing and gives a wrong reason | Rename or send the invitation; hide Approve there | Counts and messages match | No (sending e-mail: yes, **A** send one invitation each, **B** share the link only) | voter-list: `organizer.js` |
| TH-09 | No notice when records wait or are approved; no reminder | E-mail the committee and member; "Who has not responded" with WhatsApp reminder | Preview test to test addresses | Yes. **A (recommended):** one daily summary to the committee. **B:** none | voter-list: `src/` |
| TH-10 | Phone photos over 400 KB are refused | Shrink in the browser | 3 MB photo uploads | No | voter-list: `voter.js` |
| TH-11 | Names in Indian scripts print as question marks in PDFs | Embed a suitable font | Hindi name in PDF | No | voter-list: PDF code |
| TH-12 | Attendance needs a "final list file" that no button gives | One button from the Voter List | File loads in Attendance | No | voter-list: `organizer.js` |
| TH-13 | Live prices are the old set; owner's newer prices are waiting in pull requests 58 and 61; India pages differ; "Not open" sits beside "Log in" | Release one price list everywhere; label the sign-in "For invited societies" | All pages and apps agree | Yes. **A (recommended):** release the 29 Dec prices (US$49 / 59 / 69, rupee list to match). **B:** hide prices until opening | townhall-records: PRs 58, 61; `site/` |
| TH-14 | Meetings set-up takes five screens and cannot finish while switched off | Say "Not open yet" on its first screen; choose one meetings tool | Visitor sees it at once | Yes. **A (recommended):** show "Not open yet" and keep the meetings app as the one tool. **B:** keep the Voter List's own tool | townhall-records: `apps/api/public/` |
| TH-15 | Activity download uses technical names and no time zone | Plain names; UTC and local time | Open the file | No | voter-list: `src/activity.ts` |
| TH-16 | Payment is not explained (UPI or card, receipt, GST invoice, cancellation) | One plain block beside prices | Read-through | Yes (terms wording). **A (recommended):** draft for approval before sales open. **B:** later | townhall-records: `site/` |

## P2

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| TH-17 | Before a price is switched on: there is no pay screen in the Voter List | Build and test the pay screen first | Test-mode payment only | Yes. **A (recommended):** no price setting until tested. **B:** none | voter-list: `src/orders.ts`, `public/` |
| TH-18 | Before voting opens: e-mailed personal links, two-hour limit, printed ballot by the voter, one vote per flat, full logging | Build to the specification, never linking a person to a choice | Separate audit | Yes. **A (recommended):** use the meetings app as the base. **B:** use the Voter List tool | both repos |
| TH-19 | No sample society, no "tell another society", technical proof details in view | Add sample and share link; fold details away | Read-through | No | voter-list, `site/` |
| TH-20 | An attendance mark cannot be corrected | Correct with a reason | Trail shows both | No | attendance service |
| TH-21 | Playbook items not built (operator screen and log) | After release | Per playbook | No | new |
| TH-22 | Version files say "not deployed" while live | Correct in next release | Matches live | No | `version.json` in both repos |

Not verified: signed-in screens, real e-mail delivery, live settings, phone layout.
