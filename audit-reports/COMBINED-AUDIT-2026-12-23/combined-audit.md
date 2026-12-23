# Combined audit: ChatGPT and Fable (23 Dec 2026)

Gemini is missing. Its review never returned a reply. Only two input packs exist (DPDP and Games), not answers. The Chrome tabs froze during typing, and two are still open. This file is therefore ChatGPT plus Fable only.

## Sources
| Audit | Status | Where | What it covers |
|---|---|---|---|
| ChatGPT | Done (reply received) | audit-reports/EXTERNAL-AUDIT-2026-12-23/ (audit-packet.md, chatgpt-reply.md) | Methodology, the three top payment risks, completion plans, release gates |
| Fable UX and code review | Done (read-only) | audit-reports/WAVE1-2026-12-24/fable-review.md | UX against the owner standard rules R1 to R9, for 12 product repos; 14 owner decisions |
| Gemini | Missing | none (prompt packs only) | not covered |

Not part of this combined audit, to avoid confusion: the independent re-audit of 80 tambola rows on master 1c2d10e0 (59 PASS, 15 FAIL, 6 NOT_VERIFIABLE; audit-reports/RULECHECK-LANES-2026-12-22/reaudit-master-1c2d10e0.md). It was done by a fresh session, not by Fable.

## ChatGPT: verdict and key points
- Verdict: CONDITIONAL PASS for the proposed method. NOT READY for commercial release.
- Zero tracker rows are proven. The 86 AUDITED and 2 DONE rows (as of its review) are activity, not proof.
- Three high risks in the live payment path:
  1. Circular dependency between MoneyPenny and IT Services. Failure cascades are possible, and ownership of credit finalisation is unclear.
  2. Payment-to-credit reconciliation. A browser success must never count as credited. Needs idempotency, webhook signature, retry and reconciliation evidence.
  3. Credit lifecycle and refunds. The expiry function has no identified caller, and refunds do not reduce credits automatically.
- Recommendation: no billing migration until those three are independently verified.
- Completion plans it asked for: reconcile 1,455 against 1,528 rows and the 100 DPDP steps; classify work; repo KEEP, MERGE or DELETE one by one with owner approval; close points only with test evidence, commit SHA, reviewer PASS and deployment evidence.
- Release gates: G1 engineering (green CI), G2 independent audit (it asked for two PASS; the owner rule is one), G3 commercial release (owner approval, rollback, live verification).
- Principle it stated: no owner approval, no irreversible change; no independent PASS, no merge; no production evidence, no DONE.

## Fable: UX review of 12 product repos (read-only)
| # | Product | Total inputs | Free text | Main gap |
|---|---|---|---|---|
| 1 | Housie (corporate-tambola) | 182 | 103 | No quick start; date and time start empty |
| 2 | Bingo | 124 | 81 | No quick start; no budget field |
| 3 | Lucky Draw | 64 | 47 | Prizes one free-text box |
| 4 | Games console | 10 | 5 | Game choice not prefilled; seven steps before pay |
| 5 | Townhall | 125 | 87 | Only 2 of 4 products selectable |
| 6 | DPDP | 98 | 53 | Free text where a list would do |
| 7 | Projexa | 667 | 314 | 314 text fields against 4 radio groups |
| 8 | Rajat Sir site | 18 | 13 | Nothing prefilled |
| 9 | Startup Coach | 9 | 5 | Three separate consent ticks |
| 10 | Vastu Draw | 49 | 11 | A laptop layout exists; the rule says mobile only |
| 11 | Sumeet Vastu | 49 | 1 | Closest to the standard |
| 12 | Games home | 1 | 0 | Games chosen again in the console |

Counts come from a script, and "prefilled" and "taps" are estimates from code. Nothing was run on a live site.

## Owner decisions from Fable (OD-1 to OD-14)
Each one changes a product spec or flow, so none was implemented. The recommended option is A, and the full A and B wording is in fable-review.md section (c).
- OD-1 Housie, Bingo, Lucky Draw: add a quick start (A) or keep the step flow (B).
- OD-2 Console: prefill the game radio (A) or keep it empty as ruled on 29 Oct (B).
- OD-3 Housie, Bingo: prefill date and time (A) or keep them empty (B).
- OD-4 Bingo: bring the budget planner to Bingo (A) or keep the prize tick list (B).
- OD-5 Lucky Draw: one row per winner with a dropdown (A) or keep the text box (B).
- OD-6 Housie, Bingo, Lucky Draw: prefill the e-mail from sign-in (A) or keep both typed (B).
- OD-7 Townhall: four product cards at step 1 (A) or two kinds with reworded T1 (B).
- OD-8 Townhall: dropdown of reasons plus Other (A) or free text (B).
- OD-9 Townhall: a "Not yet registered" tick box (A) or keep typing (B).
- OD-10 DPDP: dropdowns plus Other (A) or free text (B).
- OD-11 Projexa: dropdowns from a master list (A) or free text (B).
- OD-12 Rajat Sir: topic dropdown and no default role (A) or keep as is (B).
- OD-13 Vastu Draw: keep the laptop layout and fix phone first (A) or hide at laptop width (B).
- OD-14 Sumeet Vastu: keep the six confirm ticks empty as an exception to R4 (A) or prefill them (B).

## Where the two audits meet and differ
- Both say the flows ask too much typed input. ChatGPT asks for a common design system and owner-approved wireframes. Fable gives concrete fields to change.
- ChatGPT's release gates and the owner's one-PASS rule disagree on how many independent audits are needed. ChatGPT asked for two; the owner's standing rule is one.
- Fable did not review any payment code. The three payment risks ChatGPT raised have no independent audit here.
- Fable found two rule questions in its own review: the Vastu Draw laptop layout (V1, rule says mobile only) and Startup Coach's three consent ticks (SC1). ChatGPT did not review UX. The separate 80-row re-audit found, on master, tick boxes and agree checkboxes in the tambola console (REG-S0299) and console text using "I" and "my" (REG-S0209). Those findings are not Fable's.

## Not verified
- Live behaviour, and the rendered layout at 360 px and 1280 px.
- Whether the four feature-branch default repos match what is deployed.
- Payment behaviour in production.
- Gemini's view of anything.

## Owner question
Use option A (recommended) to take this combined file as the working audit record. Gemini stays marked missing until a reply exists.
