# P05 Games: the full owner list (59 of 59 steps)

Source: the 100-step Games file (REL-GAMES-100-S-B2.csv, shared notes). Earlier this file listed only 18 of the 59. This is the complete list, in plain English, grouped.

Counts: A 15, B 4, C 21 (builder can do now), D 9, E 6, F 4. Total 59.

Only the builder can do group C now; the rest need you. Nothing in this list is a payment you have to switch on.

## A. Decide (you pick an answer; no test needed) (15)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 3 | Pick one login rule for all games: one console sign-in, or one per game (builder recommends one console sign-in later; keep per-game until R2). | Single sign-in for every game (R2 build) | OWNER decides |
| 4 | Same decision as step 3: does one account work for every game? | Same as step 3 | OWNER decides |
| 16 | Rule: Home takes no input that is saved, so the 'bad input' check does not apply (yes or no). | Closes step 16 as not applicable | OWNER decides |
| 17 | Rule: Home has no write, so the 'permission on every write' check does not apply (yes or no). | Closes step 17 as not applicable | OWNER decides |
| 18 | Rule: Home does not store data, so the read-back check does not apply (yes or no). | Closes step 18 as not applicable | OWNER decides |
| 23 | Same decision: Bingo uses the console sign-in or its own? | Bingo sign-in through the console | OWNER decides |
| 32 | Same decision for Housie, and approve its sign-in test. | Housie sign-in through the console | OWNER decides |
| 40 | Same decision for Lucky Draw. | Lucky Draw sign-in through the console | OWNER decides |
| 63 | Rule: does the exchange-rate freshness rule apply to the fixed US$ price table (yes or no)? | Closes step 63 one way or the other | OWNER decides |
| 80 | Tell us the user count you promise, or say none is promised. | Load-test target | OWNER decides |
| 82 | Accept the open audit findings in writing, or ask for them to be fixed first. | Release sign-off | OWNER decides |
| 91 | Approve each live release in chat (yes per product). | Each deploy | OWNER decides |
| 92 | Approve the merge of the Bingo release branch into its default branch. | Bingo code matches live | OWNER decides |
| 99 | Say where handoff notes should live (the registry or the repo). | Handover to the next session | OWNER decides |
| 100 | Sign off that the games are released (after the other steps are done). | Final release sign-off | OWNER decides |

## B. Test on your own phone or laptop (only you can do this) (4)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 11 | On your own phone and laptop, sign in to one game and confirm the code arrives and works. | Sign-in proof (step 11) | OWNER does on device |
| 30 | On your own phone, open Bingo and check it works on a small screen. | Phone check for Bingo | OWNER does on device |
| 78 | On your own mobile data, time the main pages (should load in under 3 seconds). | Speed on mobile data | OWNER does on device |
| 79 | Check forms with a real screen reader (keyboard and screen reader basics). | Accessibility sign-off | OWNER does on device |

## C. Test runs the builder can do now (no yes needed beyond this list) (21)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 15 | Browser walk of the Home journey (builder runs the browser test; owner approves the run). | Home journey proof | BUILDER can do now |
| 19 | Browser check of error messages on Home (builder runs it). | Home error messages | BUILDER can do now |
| 20 | Home automated test run on the live head (CI run). | Home test record | BUILDER can do now |
| 21 | Phone-size layout check for Home (viewport tests, no real phone). | Home layout proof | BUILDER can do now |
| 24 | Bingo journey test run (CI). | Bingo journey record | BUILDER can do now |
| 25 | Longer CI run for Bingo bad-input tests. | Bingo input checks | BUILDER can do now |
| 26 | Longer CI run for Bingo permission checks. | Bingo permission checks | BUILDER can do now |
| 28 | Browser check of Bingo error messages. | Bingo error messages | BUILDER can do now |
| 29 | Bingo automated test run on the release head (CI). | Bingo test record | BUILDER can do now |
| 33 | Housie journey test run (CI). | Housie journey record | BUILDER can do now |
| 34 | Longer CI run for Housie bad-input tests. | Housie input checks | BUILDER can do now |
| 35 | Longer CI run for Housie permission checks. | Housie permission checks | BUILDER can do now |
| 37 | Browser check of Housie error messages. | Housie error messages | BUILDER can do now |
| 38 | Housie automated test run on the release head (CI). | Housie test record | BUILDER can do now |
| 41 | Lucky Draw journey test run (CI). | Lucky Draw journey record | BUILDER can do now |
| 42 | Longer CI run for Lucky Draw bad-input tests. | Lucky Draw input checks | BUILDER can do now |
| 43 | Longer CI run for Lucky Draw permission checks. | Lucky Draw permission checks | BUILDER can do now |
| 45 | Browser check of Lucky Draw error messages. | Lucky Draw error messages | BUILDER can do now |
| 46 | Lucky Draw automated test run (CI). | Lucky Draw test record | BUILDER can do now |
| 74 | Longer CI run checking rate limits on open writes. | Rate-limit proof | BUILDER can do now |
| 76 | Typecheck and build run on the live heads (CI). | Build proof | BUILDER can do now |

## D. Money and payments tests (payments stay OFF; test accounts only) (9)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 47 | Approve one check that the console shows the credit balance for a test account (test account only, no real money). | Balance check | OWNER approves test |
| 48 | Approve a buy-credits test in a test environment (no real payment). | Buy-credits proof | OWNER approves test |
| 53 | Approve a replayed-webhook test in a test environment (no real payment). | Credits added exactly once | OWNER approves test |
| 54 | Approve a failed-payment test in a test environment. | No credit on failure | OWNER approves test |
| 55 | Approve a credit-deduction test in a test environment. | Credits used once | OWNER approves test |
| 56 | Approve a not-enough-credits test, and give the wording for the message. | Clear message when credits are short | OWNER approves test |
| 58 | Approve a mixed-currency test (Rs and US$ cannot mix). | Currency separation proof | OWNER approves test |
| 62 | Approve a reconciliation run against Razorpay and IT Services records. | Money matches records | OWNER approves test |
| 64 | Decide and do one real low-value payment yourself. Payments stay OFF until you say so. | Live payment proof (not before G2) | OWNER only (payments OFF) |

## E. Data, mail and backup (you approve, because real mail or live data is involved) (6)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 66 | Confirm the privacy text lists exactly what is stored. | Privacy page is accurate | OWNER reads and confirms |
| 67 | Decide the data retention period, and approve a test run of the deletion job. | Deletion job proof | OWNER decides and approves |
| 68 | Approve a test deletion request (your own test data). | Deletion works | OWNER approves test |
| 71 | Approve one test e-mail to check the 139 mark. | Mark proof | OWNER approves mail |
| 72 | Approve one test mail to the grievance address. | Grievance mail works | OWNER approves mail |
| 73 | Approve a backup of the live database and one restore test. | Restore proof | OWNER approves live action |

## F. Live writes, rollback, names and copy (you approve or name) (4)

| Step | What you do (plain) | What it unblocks | Who |
|---|---|---|---|
| 88 | Approve the live database version-row write. | Version row in the database | OWNER approves live write |
| 90 | Approve a rollback test, or accept the written procedure. | Rollback proof | OWNER decides |
| 94 | Name the person who watches errors and uptime. | Error and uptime watch | OWNER names |
| 97 | Review the marketing copy against what the product really does. | Copy is accurate | OWNER reviews |

## Owner decision: Home console error from Cloudflare bot detection (12 Dec 2026)

The Home site shows a browser console error on every page (Content Security Policy blocks Cloudflare's JavaScript detection script). No visible feature is broken. Step 77 stays NO until it is clean.

Options for the owner (both are Cloudflare zone settings, so only the owner can change them):
- **A.** Turn off Cloudflare "JavaScript detections" for home.corporatetambola.com. The console error goes away. Bot protection on that zone is reduced; the owner accepts that trade-off.
- **B.** Keep the bot protection and accept the console error. Step 77 stays NO in writing.

Builder recommendation: B until the owner has looked at the trade-off, because option A lowers bot protection.

## Owner decision: Housie money wording discrepancy (12 Dec 2026)
- Live Housie Terms clause 2.3 (housie.corporatetambola.com/terms) is the source of truth for the cancel and stopped-game wording.
- The Housie source constant MONEYPENNY_CREDIT_LINE (console-words.ts) differs from that live text.
- Builder recommendation: keep the live Terms text as the source of truth; align the constant to it in a later Housie release (its own gate, tests and audits).
- Owner: approve this recommendation, or name another source of truth.
