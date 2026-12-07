# PRIORITY 1 GATE TO RELEASE: commercial release of the Corporate Games suite
Version 1.0, 6 Dec 2026. Owner accepted the gate on 6 Dec 2026 (his words: "Yes, accept this gate, write the checklist and make it part of Priority 1 gate to release").
Scope (all 10 items): home.corporatetambola.com, console.corporatetambola.com, bingo.corporatetambola.com, housie.corporatetambola.com, luckydraw.corporatetambola.com, Moneypenny Credits, IT Services by Rajat Agarwal, the complete game end to end, the ticket, the card.
Rule: testing never ends. A game is READY FOR COMMERCIAL RELEASE when every line below is DONE with evidence. Anything found after that goes to the backlog and follows the normal build, 2 audits, deploy flow. Mark a line DONE only with a file path or id as evidence. YES/NO only; any OPEN line = not ready.
No real payment is ever made by an AI session: lines G1 to G3 are the owner's step.

## G. The gate
| # | Line (YES/NO) | Evidence needed | Status |
|---|---|---|---|
| G1 | Owner paid ONE real INR payment through console -> Moneypenny Credits -> IT Services by Rajat Agarwal -> Razorpay; it shows once in the ledger and the webhook is recorded | payment id, ledger row, webhook row | OPEN |
| G2 | Owner paid ONE real US$ payment through the same chain; no GST; shows once; webhook recorded | same | OPEN |
| G3 | A paid game was cancelled before start: Moneypenny Credit in the SAME currency, valid 365 days, then used on a new game of the same currency; cross-currency use refused | ledger rows | OPEN |
| G4 | Replica test run (partner laptop + OnePlus): ALL cases in replica-tests\TEST-CASES-replica-2026-12-06.csv pass (48 cases incl. ticket and card cases R43-R48) in TWO full runs in a row on the CURRENT live versions | results CSVs for both runs | OPEN |
| G5 | Zero open serious bugs (serious = loses or double-charges money, blocks a payment, breaks a game mid-play, shows a wrong currency or price, leaks personal data) | pending.csv rows closed, each with audit ids | OPEN |
| G6 | Pilot: Housie, Bingo, Lucky Draw each run once LIVE with real phones (about 10 people) free, and once paid; tickets and cards work on real devices incl. the OnePlus; report delivered | pilot notes per game | OPEN |
| G7 | Live signed-in walk by the owner (Home, My games, Create with the mandatory game choice, Billing, copy payment link, handoff to the control room of all three games) | owner's confirmation | OPEN |
| G8 | Lucky Draw 1.6.6 released (razorpay hosts removed from the generated CSP; partner-terms line 51 no longer says "does not give refunds"; wording matches the Moneypenny Credit refund rule) | audits + deploy id | OPEN (held by owner until he says go) |
| G9 | Terms, privacy and refund text agree with each other on all sites; India only, no address, "US$" never "USD", no agree-checkboxes | legal-words test R41 + read-through | OPEN |
| G10 | Still unproven items closed: US$ for a foreign visitor, Housie bot-check nonce, browser CSP console check, signed-in handoff on Lucky Draw | test or live proof each | OPEN |
| G11 | Two replica oddities explained: Billing credit balance (INR 4,154 for a US$145 credit; INR 0 against games paid by Credits) and "Published and paid" on an unpaid game without the organizer key | note: by design, or bug fixed | OPEN |
| G12 | Home 2.6.5 live (Open Console label) after 2 audits; Bingo release-time placeholder fixed in its next audited release | deploy ids | OPEN |
| G13 | Every part has current version, date, notes and rollback id in the repo, GitHub, ops-register and memory (VERSIONS.csv, releases.csv, version-history.csv, dossier, NOW.md) | version-reconcile.md updated | PARTLY (reconciled 6 Dec; repeat after each release) |
| G14 | Safety net: each part has a rollback id, monitoring or a daily check is named, one person watches the first 7 days | NOW.md line | OPEN |
| G15 | Soft launch first: a few known companies for about 7 days with a daily check; if a payment fault appears, stop new sales, fix, re-audit | daily check log | OPEN |

## H. Does NOT block release (go to backlog)
Cosmetic items; audit low findings (3-item To do cap on Home, completed games one line without Details); hidden games (tic-tac-toe, snakes, luck by chance); og-image shows five games (pre-existing); the 0.4.2/0.5.0 Moneypenny CHANGELOG headings saying "not deployed"; Moneypenny stale fx rate; console consent.css/footer.css lacking ?v=; "Start from an earlier game" dropping ?currency=; the old Housie webhook endpoint.

## I. How the gate is used
1. Every session: read this file with NOW.md; do not say "ready" or "complete" unless every G line is DONE with evidence.
2. Update a line only by appending a dated note under "Log" and changing its Status; never delete history.
3. Order of work: G12, G8 (on the owner's go), G4/G5/G10/G11 (replica), then G7, G1-G3 (owner), then G6, G9, G13, G14, then G15.

## Log
- 2026-12-06: gate written and accepted. Console 0.4.12 live (deploy 8a5b4cf6, rollback 0b7e2328). Replica built (partner laptop), 48 cases listed, automation being written. Home 2.6.5 audits running.

- 2026-12-06 (owner order): UAT stage added. All fixes are applied and tested FIRST in the UAT replica on the partner laptop; UAT is released for commercial release first; then the same changes are deployed live. See UAT-CHANGE-CHECKLIST-2026-12-06.md. Live deploys of console 0.4.13 and Home 2.6.5 are on hold until UAT is released.
- 2026-12-06 17:59 IST: G12 first half DONE: Home 2.6.5 live (deploy 2f1cd871-e4f3-49bd-8c5d-8d2bc15143f1, rollback de2a9f6b). Bingo placeholder fix still OPEN, so G12 stays OPEN.
- 2026-12-06 18:10 IST: Moneypenny 0.5.1 live (d72fc8e2, rollback 2ef05323) and console 0.4.14 live (c74efaba, rollback 8a5b4cf6). G10 US$ start for a foreign visitor still UNPROVEN live: an AI cannot start a payment without the owner's sign-in; R25 (503 in replica) open, see live-deploy-mnp051-con0414.md. G13 to repeat after merges.

- 2026-12-07 evening reconcile (append; status words Built / Audited / Live / Proven; nothing is DONE, 0 of 15 Proven; evidence = audit-reports/2026-12-07/version-reconcile-2.md, version-drift-run2.md, UAT-1M-2026-12-07/SUMMARY.md):
  - G1 OPEN (owner's real INR payment not made). G2 OPEN (owner's real US$ payment not made; Moneypenny 0.5.2 fixed the US$ path in code, Live, replica US$ PASS, NOT Proven). G3 OPEN (cancel-to-credit and reuse by the owner not done).
  - G4 OPEN: UAT 1M run on the replica done 7 Dec (19,737 UI steps: PASS 18,950, FAIL 713, BLOCKED 74; 10.7M logic checks, 3 FAIL = 1 finding, fixed in 1.17.11/1.8.5/1.6.6). The 48-case replica CSV is not green twice in a row (R33, R34, R44-R47 BLOCKED; R42 expected fail).
  - G5 OPEN: serious bugs known and fixed live (R25 US$ start, F1 currency, F4). Still open and not closed in pending.csv with audit ids: stale live FX rate; Bingo claim pause not on; Bingo report holds names and mobiles; Bingo winner override with no reason or notice.
  - G6 OPEN (no real-phone pilot). G7 OPEN (owner's signed-in walk). 
  - G8 OPEN (held by the owner). Note: live "Lucky Draw 1.6.6" is the 7 Dec bug-fix release, NOT this held content; razorpay hosts are still in the built CSP and partner-terms line 51 is unchanged.
  - G9 OPEN: wording owner items d (payee sentence on partner pages) and e (invoice "USD ($)") undecided.
  - G10 OPEN: US$ for a foreign visitor still not proven live; Lucky Draw cur.js/cups.js now ship (1.6.6), so the Lucky Draw switch can run (not Proven).
  - G11 PARTLY: both oddities traced and fixed live (console 0.4.14, Housie 1.17.11); "Billing INR 0 for credit-paid games" and "Published and paid on an unpaid game" not re-proven by a real journey.
  - G12 PARTLY: Home 2.6.5 LIVE (2f1cd871, rollback de2a9f6b; Audited, not Proven). Bingo release-time placeholder NOT fixed: live Bingo 1.8.5 still says releasedAtIST 2026-12-06T20:00:00+05:30.
  - G13 PARTLY (repeated 7 Dec): 7 of 12 version files MATCH the records, 1 MISMATCH (attendance, not part of this gate), 4 NO-HASH; Moneypenny live version not readable from outside; 66 audit rows, 7 releases rows, 6 version-history rows and 10 VERSIONS rows appended. Repo CHANGELOG/KNOWLEDGE stale in Home, console, Moneypenny (listed, not edited). Repeat after every release.
  - G14 OPEN: rollback id recorded for every part; monitoring and a named 7-day watcher not set. G15 OPEN (soft launch not started).
