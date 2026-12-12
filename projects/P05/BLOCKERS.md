# P05 Games: owner sheet (blockers)

Date: 12 Dec 2026. Source: the 100-step games file (REL-GAMES-100-S-B2.csv, shared notes of session S-B2). Counts in that file: 17 YES, 11 NO, 13 LATER, 59 OWNER.

This sheet lists the 59 OWNER steps. Each one needs the owner, a real phone, a payment decision, legal text or a key. The builder cannot close them. Keep this list in sync with [CURRENT_STATUS.md](CURRENT_STATUS.md).

## Owner actions (grouped)

1. **Single console sign-in (steps 3, 4):** decide whether one account should cover every game. Recommended: keep per-game sign-in until the console login build (R2) is scheduled.
2. **Phone and laptop tests (steps 11, 15 to 21, and the other live journey steps):** owner runs the journey on own phone and laptop and types the sign-in code. Builder cannot do this.
3. **Payments (steps in Money flow):** payments stay OFF. Any switch-on needs owner approval (gate G2). Not part of this sheet's actions.
4. **Legal text (Data and legal steps):** owner approves the Terms, Privacy and DPDP wording before it goes live.
5. **Launch and keys:** first launch date, sign-in code, and any key rotation. Only the owner may rotate keys or change secrets.

## The 59 OWNER steps

| Step | Section | Question (short) | Evidence today | Owner action |
|---|---|---|---|---|
| 3 | A Login and console | No product page keeps its own separate login or password store? | Each game keeps its own sign-in or key (bingo worker.ts ~L952; r1 evidence); single console login is not built | owner: decide single console login |
| 4 | A Login and console | One account works for every module without signing up twice? | One account across modules not in place (per-game sign-in); same decision as step 3 | owner: decide single console login |
| 11 | A Login and console | Sign-in works on a real phone and on a laptop? | Real-phone sign-in test must be done by owner on own phone | owner: test sign-in on a real phone and laptop |
| 15 | B Modules | Home: the main user journey works end to end? | Live Home journey needs approved test run; not walked in this pass | owner: approve a browser walk of the Home journey |
| 16 | B Modules | Home: the server rejects missing or bad input? | Home has no write endpoint (functions/ = _middleware.js, lang-country.js); nothing to reject; N/A ruling needed | owner: rule Home has no write (N/A) |
| 17 | B Modules | Home: permission is checked on every write? | Home has no write endpoint; permission-on-write is N/A unless owner rules otherwise | owner: rule Home has no write (N/A) |
| 18 | B Modules | Home: saved data is read back correctly in the games console? | No saved-data read-back path in home repo; N/A unless Home stores data | owner: rule whether Home stores data |
| 19 | B Modules | Home: errors show a plain message and do not lose typed data? | Error keeps page unchanged (home T24) but plain message and typed-data retention not run in a browser | owner: approve browser check |
| 20 | B Modules | Home: an automated test covers the main journey and passes? | home tests/run.mjs 31 cases 0 failed, but at head 97e1a37 (home-bar-qa); live is 896ba88 and was not re-run | owner: approve home test run at 896ba88 |
| 21 | B Modules | Home: works on a phone screen? | 360 px no-sideways-scroll test (tests/run.mjs T23) passed at 97e1a37 only; not re-run at live 896ba88 | owner: approve re-run at 896ba88 |
| 23 | B Modules | Bingo: uses the games console identity (no second sign-in)? | Bingo has both console-bridge (apps/edge/src/console-bridge/assertion.ts) and own e-mail-code sign-in (worker.ts ~L952); which path users take is not settled | owner: single console login decision |
| 24 | B Modules | Bingo: the main user journey works end to end? | Live Bingo journey not walked; needs an approved test run | owner: approve a Bingo journey test run |
| 25 | B Modules | Bingo: the server rejects missing or bad input? | bun test run did not complete (install stalled on partner 11 Dec); r1: bingo suite inconclusive | owner: approve a longer CI run for Bingo tests |
| 26 | B Modules | Bingo: permission is checked on every write? | Role gate at apps/edge/src/worker.ts:933,943 only; full write-route check not done; test run did not complete | owner: approve a longer CI run |
| 28 | B Modules | Bingo: errors show a plain message and do not lose typed data? | Not run in a browser | owner: approve browser check |
| 29 | B Modules | Bingo: an automated test covers the main journey and passes? | bun test on head 0641dd2 did not finish (r1: 18 fail, 16 are 5 s timeouts); head not live ba86860; 11 Dec job stalled on partner before tests | owner: approve a longer CI run at ba86860 |
| 30 | B Modules | Bingo: works on a phone screen? | No phone-screen run for Bingo | owner: check on a phone |
| 32 | B Modules | Housie: uses the games console identity (no second sign-in)? | Housie has console-bridge; browser sign-in flow not run | owner: single console login decision and test approval |
| 33 | B Modules | Housie: the main user journey works end to end? | Not run; needs approved test run | owner: approve a Housie journey test run |
| 34 | B Modules | Housie: the server rejects missing or bad input? | Not run; test job did not complete | owner: approve a longer CI run |
| 35 | B Modules | Housie: permission is checked on every write? | Not run; test job did not complete | owner: approve a longer CI run |
| 37 | B Modules | Housie: errors show a plain message and do not lose typed data? | Not run in a browser | owner: approve browser check |
| 38 | B Modules | Housie: an automated test covers the main journey and passes? | bun test on head 029da7b did not finish (r1: 8 fail, all 5 s timeouts); typecheck fails at tools/sim2/scenarios/matrix/run.ts:81 at that head; live head b4f6d09 | owner: approve CI run at b4f6d09 |
| 40 | B Modules | Lucky Draw: uses the games console identity (no second sign-in)? | Luckydraw has console-bridge (apps/edge/src/console-bridge/assertion.ts); browser flow not run | owner: single console login decision and test approval |
| 41 | B Modules | Lucky Draw: the main user journey works end to end? | Not run; needs approved test run | owner: approve a Lucky Draw journey test run |
| 42 | B Modules | Lucky Draw: the server rejects missing or bad input? | Only one route checked by code (admin.ts ~L222 returns 400 on non-boolean); test job did not complete | owner: approve a longer CI run |
| 43 | B Modules | Lucky Draw: permission is checked on every write? | Owner-desk gate admin.ts ~L199-203; console-bridge gate bridge.ts ~L120; full check not done | owner: approve a longer CI run |
| 45 | B Modules | Lucky Draw: errors show a plain message and do not lose typed data? | Not run in a browser | owner: approve browser check |
| 46 | B Modules | Lucky Draw: an automated test covers the main journey and passes? | bun test on head 960acd4 did not finish (r1: 12 fail, 9 are 5 s timeouts); 11 Dec job stalled on partner | owner: approve a longer CI run |
| 47 | C Money flow | The games console shows the Moneypenny Credits balance of the signed-in account? | Console credit balance is built in corporate-bingo apps/edge/src/console-adapter.ts:170 (balance from credit table). Live /api/payments/status (bingo, housie): viaConsole true, consoleOrigin console.corporatetambola.com. | owner: approve a signed-in console balance check |
| 48 | C Money flow | Buying credits starts from the games console? | Buy-credits path in corporate-bingo apps/edge/src/console-pay.ts; live status viaConsole true (bingo, housie). Signed-in purchase flow not run. no real payment proven; no payment made in this check. | owner: approve a signed-in buy-credits test |
| 53 | C Money flow | A verified payment adds credits exactly once (replayed webhook test)? | Webhook handling is idempotent by design (corporate-bingo apps/edge/src/pay.ts:620-646, ledgerc.ts:114), but a replayed-webhook credit test has not been run. no real payment proven; no payment made in this check. | owner: approve a replayed-webhook test in a test environment |
| 54 | C Money flow | A failed or cancelled payment adds no credits? | Credit is created by creditFromPayment (corporate-bingo apps/edge/src/credit.ts:75). The failed-payment path was not traced to the end and no failed-payment test has been run. no real payment proven; no payment made in t | owner: approve a failed-payment test |
| 55 | C Money flow | Spending credits deducts exactly once per purchase or use? | Credit use is recorded per game in credit_use via applyCreditToGame (corporate-bingo apps/edge/src/credit.ts:139). Exactly-once deduction under retry is not tested. no real payment proven; no payment made in this check. | owner: approve a credit-deduction test |
| 56 | C Money flow | Not enough credits blocks the action with a clear message? | No not-enough-credits message was located in the code reviewed (pay.ts:510 covers the opposite case, credit already covering the game). Test not run. no real payment proven; no payment made in this check. | owner: approve a not-enough-credits test |
| 58 | C Money flow | India (Rs) and outside-India (US$) prices and credits cannot be mixed? | US$ is refused unless the international flag is on (corporate-bingo apps/edge/src/pay.ts:502; housie payments.ts:66). Live status shows international true (bingo, housie). Mixed INR/US$ credit use is not tested. no real  | owner: approve a mixed-currency test |
| 62 | C Money flow | Ledger totals match Razorpay and IT Services records (reconciliation run)? | Ledger code exists (corporate-bingo apps/edge/src/ledgerc.ts:178, 266). A reconciliation run against Razorpay and IT Services records needs owner-approved access; not run. no real payment proven; no payment made in this  | owner: approve a reconciliation run |
| 63 | C Money flow | Exchange rate is fresh or the order is refused? | US$ prices are a fixed table (packages/shared/src/pricing.ts:6-8, USD column); no exchange-rate lookup found in pricing.ts. Owner to rule whether an FX freshness check applies. no real payment proven; no payment made in  | owner: rule whether FX freshness applies to the fixed US$ table |
| 64 | C Money flow | One real low-value payment by the owner passes end to end? | One real low-value payment must be approved and made by the owner. Payments are ON per owner rule for S-B2 (2026-12-11). Not made in this check. no real payment proven; no payment made in this check. | owner: decide and perform the one real low-value payment |
| 66 | D Data and legal | Privacy page lists exactly what is stored? | Privacy pages live (home, housie, luckydraw 200); text not compared with stored fields | owner: confirm privacy text matches stored fields |
| 67 | D Data and legal | Data retention period is decided and the deletion job is tested? | Retention documented: corporate-bingo/docs/RETENTION.md (20 h purge, lifecycle.ts:31; analytics 365 days). Deletion-job test not run (partner job stalled) | owner: approve deletion-job test run |
| 68 | D Data and legal | A user can ask for their data to be deleted and it is done? | Deletion of a live user's data is a live action; not tried | owner: approve a deletion test |
| 71 | D Data and legal | The 139 mark is on every page and e-mail? | 139 present on home, console, housie, luckydraw roots; bingo /terms 301; e-mails not checked (needs a test mail) | owner: approve one test e-mail to check the mark |
| 72 | D Data and legal | Grievance or support address is shown and receives mail? | Grievance address not extracted; receipt test needs an outbound mail | owner: approve sending a test mail to the grievance address |
| 73 | D Data and legal | Backup of the live database exists and one restore was tried? | Live database backup and restore is a live DB action; not run | owner: approve backup and one restore test |
| 74 | D Data and legal | Rate limits protect every open (no sign-in) write? | Rate-limit code exists (bingo worker.ts ~L1078; luckydraw analytics-core.ts:197); rate-limit tests failed locally; not every open write checked | owner: approve a longer CI run |
| 76 | E Quality | Type check and build pass on the release commit? | Housie typecheck fails at tools/sim2/scenarios/matrix/run.ts:81 (r1, head 029da7b); bingo/housie PASS per rel note; home, console, luckydraw not confirmed; partner job stalled | owner: approve a typecheck and build run at live heads |
| 78 | E Quality | Main pages load in under 3 seconds on mobile data? | Mobile-data timing not run (desktop curl only: home /terms 1.2 s, housie /terms 2.9 s) | owner: run on mobile data |
| 79 | E Quality | Keyboard and screen-reader basics pass on forms? | Keyboard and screen-reader check not run | owner: manual check |
| 80 | E Quality | Load test at the promised number of users passes (or no number is promised)? | Only synthetic engine timing; no platform load test; no capacity promise confirmed | owner: state the promised user count, or confirm none |
| 82 | E Quality | All major audit findings are fixed or accepted by the owner in writing? | Open audit items remain (status/S-B.md); owner acceptance needed | owner: accept or fix findings in writing |
| 88 | F Release | Product database version row is written (owner approval for live write)? | Product database version row needs owner approval for a live write | owner: approve the live DB write |
| 90 | F Release | Rollback has been tried once or its exact command is written? | Rollback procedure written (docs/CONTINUITY.md, dashboard steps; no CLI command); rollback not tried | owner: approve a rollback test or accept the written procedure |
| 91 | F Release | Owner has approved the deploy in chat? | Owner approvals recorded for bingo 1.8.7 and housie 1.17.12 (S-B2 notes); none found for home 2.6.5, console 0.4.16, luckydraw 1.6.7 | owner: confirm approval in chat for each live product |
| 92 | F Release | Release branch is merged to the default branch (live code = main)? | Bingo 1.8.7 deployed from its branch, not merged to master; housie merged (029da7b) | owner: approve merge of Bingo release branch |
| 94 | F Release | Error and uptime watch is on, with a named person who checks it? | No named watcher found | owner: name the person who checks errors and uptime |
| 97 | G Handover | Marketing page matches what the product really does? | Marketing page vs product not compared in this pass | owner: review marketing copy |
| 99 | G Handover | Handoff notes are updated so another session can continue? | Handoff notes not updated in this task; this CSV and reply are the handoff record | owner: confirm where handoff notes should live |
| 100 | G Handover | Owner has signed off: released? | Not released; owner sign-off required | owner: sign off release |

## Decisions the owner has already delegated
See [../../operations/DECISION_REGISTER.md](../../operations/DECISION_REGISTER.md). Recommended options were taken under the owner's standing approval for: console test (a), Bingo Terms wording (b), pricing page (c).

## Owner choice needed: Home Terms wording (DEC-P05-002)

Owner delegated the wording to "similar wording as in housie". Two independent audits on corporate-home commit 2e1a82d (12 Dec) found the wording still differs from live Housie in ways the builder should not decide alone. The deploy of Home 2.6.6 is stopped (PR corporate-home#22 open, not merged, not deployed; rollback 2f1cd871 verified).

Exact choices for the owner:

1. **Cancelled before start (Home terms.html line 38).** Current: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." Live Housie 2.3: the payment "stays with the Organizer as Moneypenny Credits for a new game of the same kind", with an e-mail before it lapses. Choose A: keep the current Home wording (the coordinator's rule). Or choose B: use the live Housie wording, adapted to Bingo.
2. **Stopped after start.** Verbatim Housie sentence, with a link to the Housie Terms for section 8. Choose A: keep as now. Or choose B: add one plain line that this is the same as Housie, with no new expiry.
3. **Line 40 (not in this change, pre-existing):** "You (the company) give the prizes directly to the winners." Live Housie 1.1 and 8.3 say IT Services is the software provider only, and 8.4 says prizes are the Organizer's own. Choose A: fix Home line 40 to match Housie. Or choose B: leave it, owner confirms.

Builder recommendation: A for 1, A for 2, A for 3, since the owner's rule was "as similar as possible". This is legal text, so the owner decides.

Next steps once chosen: edit on the Home branch, two fresh audits, CI on the new head, deploy 2.6.6 with rollback 2f1cd871, live check of /terms and the Bingo checkout sentence.

## Owner asks from the Products flowchart gaps (12 Dec 2026)

Rows and one-line asks. Full table: [NEXT_ACTIONS.md](NEXT_ACTIONS.md).

- G13 / G23: Pick the exact checkout consent wording (legal), so it matches Terms 2.4.
- G06 / G05: Decide single console sign-in (same as steps 3-4 above).
- G17: Approve a replayed-webhook test in a test environment.
- G07 / G20: Approve a signed-in Moneypenny balance check.
- G08: Give the wording for the not-enough-credits message.
- G09: Approve a credit-deduction retry test.
- G12: Approve reading the central Moneypenny service (no real payment).
- G19: Approve one test invoice e-mail.
- G33: Approve a deletion-job test run.
- G44: Name the person who watches errors and uptime.
- G11 / G21: Give the mixed-currency and US$ rule, then approve the test.
- G30: Approve one test e-mail for the mark.
- G43: Approve a rollback test or accept the written procedure.

## Owner item: Bingo checkout sentence vs Housie 2.3 (DEC-P05-005, 12 Dec 2026)

The Home terms now use only live Housie text. The Bingo checkout sentence is different, and it is a Bingo change, not a Home change.

| Source | Sentence |
|---|---|
| Bingo checkout (repo `corporate-bingo`, `apps/edge/src/credit.ts:67`, constant `NO_REFUND_LINE`; live check not done) | "We do not give refunds. If you cancel a paid game before it starts, your payment stays as credit for your next game for 365 days. Unused credit lapses at the end of day 365." |
| Housie 2.3 (live, `housie.corporatetambola.com/terms`) | "A paid game can be cancelled until its start time. It then stays with the Organizer as Moneypenny Credits for a new game of the same kind, in the same currency, within the same 365 days from the date of payment. Unused Moneypenny Credits lapse at the end of day 365, and an e-mail is sent before it lapses." |

Options for the owner:
- **A.** Approve an explicit Bingo sentence (the owner writes or approves the wording, and it is shown on Bingo checkout). Bingo stays at 1.8.8 until then.
- **B.** Change the Bingo checkout sentence to match Housie 2.3 word for word. This is a Bingo code change and needs its own gate: CI, two audits, base check, rollback id, and the coordinator's diff check before deploy.

Builder recommendation: B, because the owner rule is "use similar wording as in housie". No Bingo change has been made.

## Owner decision: Home 2.6.6 text points left after audit A (12 Dec 2026)

Head 87541b7 on corporate-home branch fix/home-266-on-265 (PR corporate-home#23, rebased onto live 2.6.5). Audit A (wording) FAILED on this head. Per the coordinator's rule (list new points after the third wording round, then move on), these are listed here. Home 2.6.6 is NOT deployed. Rollback 2f1cd871 is verified.

1. **Explanatory section 8 sentence.** Current line: "The section 8 there is section 8 of the Housie Terms, the same wording as Corporate Housie (Tambola)." It is not Housie text and "the same wording" is not accurate. Choose A: delete it, keep only the link text "Housie Terms, section 8" (recommended). Choose B: keep as now.
2. **Game rules line, truncated quote.** Current: "It does not organize, conduct or take part in any game." Live Housie 1.1 continues ", and it is not a party to any arrangement between an Organizer and a participant." Choose A: quote the full sentence (recommended). Choose B: keep the short form.
3. **"The same applies to Bingo."** (twice, Payments paragraph). Requested by the coordinator. Live Housie 2.3 and 8.2 do not name Bingo; 1.1 covers "its sister games". Choose A: keep, as requested (owner's rule was to adapt where the game differs). Choose B: remove both sentences until Bingo's own terms are checked.

Recommendation: 1A, 2A, 3A. After the owner's choice, the builder makes one commit, runs CI, and takes two fresh audits on the new head before asking for deploy.

## Owner decision: scope of the strict Housie-text rule on Home terms (12 Dec 2026)

Head 7e873b1 (corporate-home, branch fix/home-266-on-265, PR corporate-home#23): audit A FAILED on a NEW point. The cancel, stop and game-rules sentences now match live Housie text. Other sentences on the same page are not Housie text. The coordinator's rule: list and stop for good. Home 2.6.6 is NOT deployed. Rollback 7b6aebbf (2.6.5 build of 896ba88) is the current Production code.

Sentences on Terms line 38 and line 40 that are not live Housie text (all unchanged by 2.6.6 except where noted):
- Line 38: "A game of up to 10 people needs no payment: Free up to 10 people." / "Bigger games are paid in the console with Moneypenny Credits." / "Payment is received by IT Services by Rajat Agarwal through Razorpay (UPI, card, net banking)." (owner-approved pay line; kept as before)
- Line 38: "The game starts only when it is paid for." / "The only payee is IT Services by Rajat Agarwal." / "The only way to pay is Razorpay." / "No GST is charged." (existing Home wording)
- Line 40: "The organizer decides the game, the day, the time, who joins and the prizes." / "Only the people invited can join, by ID." / "The software draws the numbers and finds every winner." (existing Home wording)

Options for the owner:
- **A.** Apply the strict rule to the cancel, stop and game-rules clauses only (as now). The other sentences stay as Home wording the owner already approved. Recommended.
- **B.** Apply the strict rule to the whole Terms page. Then each sentence above needs a Housie match or removal, and the pay line needs owner approval. Longer, and a bigger change than 2.6.6.

After the owner picks A or B, the builder makes one commit, runs CI, and takes two fresh audits on the new head before asking the coordinator to check the diff.

## Owner item: Lucky Draw cancel wording on two pages (DEC-P05-011, 12 Dec 2026)

Lucky Draw 1.6.8 (corporate-luckydraw PR 25) puts the Corporate Housie (Tambola) cancel sentence on the Terms page only. Twelve other Lucky Draw pages still carry the owner sentence. Two different promises on one site.

| Page | Cancel sentence |
|---|---|
| Terms (1.6.8) | "A paid game can be cancelled until its start time. It then stays with the Organizer as Moneypenny Credits for a new game of the same kind, in the same currency, within the same 365 days from the date of payment. Unused Moneypenny Credits lapse at the end of day 365, and an e-mail is sent before it lapses." |
| 12 other pages (unchanged) | "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." |

Options for the owner:
- **A.** Align all Lucky Draw pages to the Housie 2.3 wording in release 1.6.9 (recommended under the owner rule "use similar wording as in housie").
- **B.** Keep the owner sentence and revert the Terms page to it.
