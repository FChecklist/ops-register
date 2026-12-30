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
- 6.1 P0, 20 items. [NOT STARTED]
  - 6.1.1 DPDP: DP-01 to DP-05, DP-33.
  - 6.1.2 Games: G-01, G-02.
  - 6.1.3 TownHall: TH-01 to TH-05.
  - 6.1.4 Rajat Sir: RS-01 to RS-03.
  - 6.1.5 Vastu Draw: VD-01 to VD-04.
- 6.2 P1, 74 items. [NOT STARTED]
  - 6.2.1 DPDP: DP-06 to DP-18, DP-34 to DP-39, A4-DP-01, A4-DP-02.
  - 6.2.2 Games: G-03 to G-12, A4-CG-01 to A4-CG-03.
  - 6.2.3 TownHall: TH-06 to TH-16, A4-TH-01 to A4-TH-04.
  - 6.2.4 Rajat Sir: RS-04 to RS-15, A4-RS-01.
  - 6.2.5 Vastu Draw: VD-05 to VD-15, A4-VD-01.
- 6.3 P2, 45 items, after release. [NOT STARTED]
  - 6.3.1 DPDP: DP-19 to DP-32, A4-DP-03, A4-DP-04.
  - 6.3.2 Games: G-13 to G-22, A4-CG-04.
  - 6.3.3 TownHall: TH-17 to TH-22.
  - 6.3.4 Rajat Sir: RS-16 to RS-19, A4-RS-02.
  - 6.3.5 Vastu Draw: VD-16 to VD-21, A4-VD-02.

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
- 8.3 Phase 1 tracker (665 rows open when last updated on 24 December; the count is old): re-read against what is live and re-plan. [NOT STARTED]
- 8.4 The DPDP 100 steps: re-read against what is live. [NOT STARTED]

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

**11. Mobile number field, one format in every product** (owner, 30 December) [NOT STARTED]
- 11.1 Two boxes: a country code list, then the mobile number. [NOT STARTED]
- 11.2 The country code is pre-selected from the visitor's country (worked out from their internet address; the address is not stored). The visitor can change it. If the country is unknown, India (+91). [NOT STARTED]
- 11.3 Where a mobile number is required, say so before the button is pressed (found on Lucky Draw Check and publish). [NOT STARTED]
- 11.4 List every mobile number box in all five products, build one shared design, then apply it in the order DPDP, Games, TownHall, Rajat Sir, Vastu Draw, each with its audit. Numbers already saved must keep working. [NOT STARTED]

**12. Faults from the owner's signed-in walk, 30 December** (owner: "it is complicated") [NOT STARTED]
- 12.1 Say what is required before the button is pressed. [NOT STARTED]
- 12.2 Show that a button is working, and do not redraw it under the click. [NOT STARTED]
- 12.3 When sign-in has run out, say so and offer one button to sign in again; a reload must not sign the organiser out. [NOT STARTED]
- 12.4 Lucky Draw wording after the draw ("winners appear in a few seconds", "1 entries", "1 winners"); Housie "More tools" button covers a heading. [NOT STARTED]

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
