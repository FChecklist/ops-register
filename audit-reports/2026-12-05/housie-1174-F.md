# Housie (Corporate Tambola) 1.17.4 - independent audit F

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **04c260fb51f590ee6f82aa648835c2fc1d535645** (fix round 5 after audit E). Round base 1da911a (wording commit). Live: 1.17.3 = 525e9c4 (origin/master).
- Auditor: independent (not the builder, not auditors A-E or G). Code reading plus falsify, medium effort.
- Where I worked:
  - Code reading on this laptop, in a detached worktree C:\ct\aud-hou-f (added from C:\ct\h1174; no builder folder touched).
  - All tests ran on the **partner laptop**, in a new folder C:\work\g3\aud-hou-F (clone through the boss proxy, detached at 04c260f, `bun install` there only). One file at a time, `bun test --isolate <file>`.
  - Two temporary worktrees inside aud-hou-F (zz-base at 1da911a, zz-live at 525e9c4) were used for base runs and then removed with `git worktree remove`. My runner script zz-run1.ps1 was deleted. `git status --porcelain` is clean at 04c260f.
- Nothing in the product repo was committed, pushed or deployed. No Vercel. No live DB calls.

## Verdict in one line
- E1/E9, E2, E3, E4, E5 and E6 are fixed. E7 was deliberately not touched, and it does not block.
- **One Medium finding (F1).** The PAY_TRY line, "We are still checking how this game is paid..." (the E8 change), breaks the house "no we/our" wording rule. The repo's own customer-strings guard is red on 3 files at head. It is green on live 525e9c4. The red started in round 4 (2 files, which audit E missed), and round 5 added pay.js.

## E1-E9 at 04c260f

| Finding | Status | Evidence at 04c260f |
|---|---|---|
| E1: reopen guard depends on the flag | **FIXED** | `cancel.ts:33` `hasConsolePayment` = any payment with `isConsolePayment`, with no flag. It is used in `reopenGame` (cancel.ts:109, 409 `console-credit`) and in `cancelPreview` (cancel.ts:69, `canReschedule:false`; the Moneypenny `creditLine` only with the flag on). The worker summary (worker.ts:2171) reads `cancelPreview`. The only `cancelled_ms=NULL` writer is still cancel.ts:136 inside `reopenGame`. Test: flag unset and flag "0" both give 409, `cancelled_ms` unchanged. A flag-0 own-checkout game (`pay_own1`) still moves (200). Falsified (see below). |
| E2: new dashboard shows pay buttons before status | **FIXED** | `pack/zc-flow.js:758` `dash = { viaConsole: null, ... }`, so `viaCon()` is true while unknown (line 768). The pay block (945-947) and rehearsal pay (899) draw only `consolePay`, which while unknown is the try line with no link (772-773). `loadPayMode` (778) has `Promise.race` with an 8 s limit (`window.ZC_STATUS_MS`). Tests "slow 0.4 s" and "hang" pass. Falsified: with `viaConsole: null` removed, both E2 tests go red. MANIFEST sha256 of zc-flow.js `09cd4827...` matches the file. |
| E3: front door margin with the real origin | **FIXED** | `console-words.ts:81-83`: short FACT8_CONSOLE and FACT9_CONSOLE. CONSOLE_FACT_RULE is said once in FACT_RULES (ai-facts.ts:29). The new test `console-words-ai-1-17-4` "E3" uses `https://housie.corporatetambola.com`: all 10 facts are within the first 7,000 characters, and `/start` is < 8,000. It passes on partner (7/7). The trust.html Money and AI items were regenerated to match. |
| E4: tickets-three-flow fixture | **FIXED** | `tickets-three-flow.test.ts:57` clicks `[data-occ="Office online party"]`. 9/9 pass on partner. KNOWLEDGE 20 and CHANGELOG corrected ("came from this release"). |
| E5: zc.js unknown-state text, hung status | **FIXED (one Low leftover, F2)** | zc.js:1392 `unknownWords()` drops payment-link and own-credit sentences from step 8 (i), its questions, HELP, ABOUT and ABOUT_COH while unknown. The status call has an 8 s `Promise.race` (zc.js:2478). With the flag on, the step 8 (i) questions are console-only (zc.js:1412). Tests "json503", "hang" and "(i) questions" pass. |
| E6: pay.js does not check r.ok | **FIXED** | pay.js:37 `readStatus()`: non-OK, a missing boolean `viaConsole`, or no answer in 8 s gives unknown. Signed out: neither line (pay.js:143). Signed in: `S.viaConsole=null` leads to the try-again card `#paycheck`, with no pay screen (pay.js:55, 151). Both 503 tests pass. |
| E7: legacy Housie credit with the flag on | **NOT TOUCHED (as declared)** | See check 5. Not a blocker. |
| E8: kind-words line | **PARTLY: the wording changed, but it breaks the "no we/our" rule** | "We are still checking how this game is paid. Please try again in a moment." is in zc.js:66, pack/zc-flow.js:766 and pay.js:38. The customer-strings guard flags all three. See **F1**. |
| E9: apps/edge/wrangler.toml has no flag | **FIXED (by E1)** | The guard no longer reads the flag, so a standalone worker without PAY_VIA_CONSOLE still refuses the move. pages/wrangler.toml:26 PAY_VIA_CONSOLE = "1". |

## Tests (machine = partner laptop, bun 1.4.4, `--isolate`, one file at a time)

| File | Result at 04c260f |
|---|---|
| edge console-cancel-credit-1-17-4 (E1/E9) | 5 pass, 0 fail |
| edge console-words-ai-1-17-4 (E3) | 7 pass, 0 fail |
| edge ai-enablement | 12 pass, 0 fail |
| edge pay-via-console | 9 pass, 0 fail |
| edge pay-via-console-remind-1-17-4 | 2 pass, 0 fail |
| edge no-erase-words (wording guard) | 202 pass, 0 fail |
| edge **customer-strings** (wording guard) | **181 pass, 3 fail**: pay.js:38, zc.js:66 and pack/zc-flow.js:766, all `[we/our/us] ...We are still checking how this game...` (F1) |
| edge release-1-11-2 (release test; there is no file named release-1-17-4) | 1st run: 14 pass, 1 fail (A1 address scan, 36 s cold-cache slowness). A1 re-run alone: 2/2. Full re-run: **15 pass, 0 fail**. Flaky, not content (the same as audit E). |
| web console-cancel-move-zc-1-17-4 (E5) | 7 pass, 0 fail |
| web pay-signin-console-1-17-4 (E6) | 4 pass, 0 fail |
| web zc-flow-console-round4-1-17-4 (E2) | 7 pass, 0 fail |
| web tickets-three-flow (E4) | 9 pass, 0 fail |
| web pay-via-console-zc-1-17-4 | 11 pass, 0 fail |
| web zc-flow-dashboard | 17 pass, 0 fail |
| web wording-guard | 16 pass, 0 fail |
| web wp01-wording | 5 pass, 0 fail |
| web claim-window-wording | 3 pass, 0 fail |
| web id-waiting-words | 2 pass, 0 fail |
| web zc-flow-step1 | 5 pass, 1 fail ("the same moment is shown on the clocks of other zones") |

Base runs (partner):
- **zc-flow-step1 at live 525e9c4: 5 pass, 1 fail, the same "other zones" test. Confirmed pre-existing on live.**
- customer-strings at live 525e9c4: **183 pass, 0 fail.**
- customer-strings at 1da911a: 182 pass, 2 fail (zc.js:66 and zc-flow.js:766, "We could not check..."). So the red came in with round 4's D6 line, and round 5 added pay.js.

## Falsify (partner copy)

| Mutation | Test | Result | Revert |
|---|---|---|---|
| cancel.ts `reopenGame`: `hasConsolePayment` changed back to `consolePaidGame` (the flag-dependent guard) | console-cancel-credit-1-17-4 | **4 pass, 1 fail**: "flag off afterwards (the roll-back switch): the move stays refused" | `git checkout -- apps/edge/src/cancel.ts`. Re-run: 5/5. `git status` clean. |
| zc-flow.js: `viaConsole: null` removed from the `dash` start state | zc-flow-console-round4-1-17-4 | **5 pass, 2 fail**: both E2 tests (slow and hung status) | `git checkout`, clean |

## Check 4: wording

- **Refund sentence.** MONEYPENNY_CREDIT_LINE (console-words.ts:7) is exactly: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."
  - The same text, word for word, is in zc.js:74 (CON_CREDIT), zc-flow.js:265 (CANCELLED_CONSOLE), trust.html:24, fact 9, the cancel mail and the preview.
  - With the flag on, the console-paid paths show only this sentence.
  - The old "stays as credit" sentences remain only in flag-off or conditional texts: fact 9 and trust.html (both, labelled "With console payments ..."), ai-link.ts:166, zc.js HELP and ABOUT (replaced by consoleWords when the flag is true), and terms.html (see F3).
- **"within 365 days of payment":** only the MOVE (reschedule) policy for own-paid games (terms.html:54, ai-functions, ai-link, comments). It is unchanged from live. It is not a refund sentence.
- **"games credit":** 0 hits.
- **"Rs" in customer copy:** 0 hits. The hits in zc.js:132/511/968, pay.ts, payfirst.ts, price-adjust.ts and console-adapter.ts are code comments, and releases.json is a release note.
- **Address words** (Ghaziabad|Indirapuram|201014|Uttar Pradesh|Shipra): 0 hits in the repo, excluding node_modules and .git.
- **we/our: FAIL.** "We are still checking how this game is paid." is customer text in 3 files and is not an approved "We" line. customer-strings.test.ts:61 allows only the billing sentence. See F1.

## Check 5: E7, legacy Housie own credit with PAY_VIA_CONSOLE=1 (code reading only)

Paths still reachable with the flag on, for a game paid through Housie's own checkout (`pay_...`, amount > 0):
1. **Cancel.** `cancelGame` calls `creditFromPayment` (cancel.ts:167), which makes a Housie credit row. The mail then says "Your payment of ₹... stays as credit until ..." (cancel.ts:179), because `con` is false for an own payment.
2. **Move (reopen).** Allowed for a cancelled own-paid game (correct by design, and tested in the `pay_own1` test).
3. **Summary.** `activeCreditSummary` (worker.ts:2170) is still computed. The screens hide "Use my credit" when viaConsole is true.

Paths blocked with the flag on:
- `/api/org/credit`, `/api/z/<id>/pay-with-credit`, `apply-credit` and `paylink` answer 410 (console-adapter.ts:245).
- Checkout is blocked (pay.ts:73).
- The credit lapse and lapse-mail tick are off (lifecycle.ts:529).

So 2 legacy write or announce paths remain (credit creation plus its mail on cancel, and the move). The credit they make cannot be spent while the flag is on.

Who it affects:
- It applies only to games already paid through Housie's own checkout.
- Audit E's read-only count on live D1 found 0 active credits, 0 future live-paid games and 2 paid payments in total. I made no DB call, so I could not recount.
- If that count still holds at deploy time, 0 games and organizers are affected.

**Not a deploy blocker (Low/Info).** Recount just before deploy. If any own-paid future game exists then, the owner decides the wording.

## Findings

**F1 - Medium - the "we/our" wording rule is broken, and the customer-strings guard is red at head.**
- **Where:** PAY_TRY "We are still checking how this game is paid. Please try again in a moment." in `apps/web/public/zc.js:66`, `apps/web/public/pack/zc-flow.js:766` and `apps/web/public/pay.js:38`.
- **Why it matters:** this is customer-visible text (the fail-closed line on the console, the new dashboard and the pay page). The repo's own guard `apps/edge/test/customer-strings.test.ts` fails on all 3 files. Its only allowed "We" line is the owner-approved billing sentence (line 61).
- **History:**
  - live 525e9c4: green (183/0);
  - 1da911a: red on 2 files ("We could not check...", round 4 D6, missed by audit E);
  - 04c260f: red on 3 files (round 5 added pay.js).
- **Effect:** the release ships with a red wording guard, and with customer copy that breaks the house no-we rule (check 4 of this brief).
- **Should be:**
  - reword without "we" in all three files, and keep them identical. A suggestion in the house tone: "Still checking how this game is paid. Please try again in a moment."
  - update the TRY constants in the 3 test files that match on the text;
  - re-run customer-strings (expect 184/0) and the E2/E5/E6 tests.

**F2 - Low - zc.js `unknownWords()` leaves a stray own-credit fragment while the switch is unknown.**
- **Where:** HELP "Can I get a refund?" (zc.js:1322) is two sentences. `keep()` drops the first ("...stays as credit for your next game...") and leaves only "Unused credit lapses at the end of day 365." under the refund question.
- **Also:** ABOUT[8] keeps "The Organizer, a Host or a Co-host can pay.", which may be untrue when the flag is on.
- **Why it is Low:** it appears only in the unknown state, there is no button to act on, and money is safe. The E5 test regex does not look for "lapses" or "Unused credit".
- **Should be:** add `lapses|Unused credit|can pay` to RX, or give the refund answer a neutral replacement.

**F3 - Info - terms.html refund paragraph (unchanged from live).**
- It still describes Housie's own credit ("stays with the game as credit for 365 days").
- With the flag on, the console-paid refund is Moneypenny Credits.
- This is outside round 5 and is a legal page. It is listed for the owner and BOSS, as audit G also noted.

**F4 - Info.**
- release-1-11-2 A1 is a one-off cold-cache slow run (it passes on re-run).
- zc-flow-step1 "other zones" fails on live too. That is now confirmed.
- E7 recount before deploy.
- Carry-overs from earlier audits (C6, C8/K5, A F10) are unchanged.

## New High/Medium from round 5
- No new logic or money bug was found:
  - the reopen guard is flag-free and correct;
  - every fail-closed path was checked in code and tests;
  - there is no new route.
- The only Medium is F1 (wording guard / we-rule), which round 5 widened to pay.js.

AUDIT: FAIL F1 Head audited: 04c260fb51f590ee6f82aa648835c2fc1d535645
