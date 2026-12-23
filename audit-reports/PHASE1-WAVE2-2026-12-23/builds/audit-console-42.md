AUDIT: FAIL 7c7797917160afbb50f0046e86b308b08db4cc1d
Head audited: 7c7797917160afbb50f0046e86b308b08db4cc1d (independent session)

Repository FChecklist/corporate-console, pull request 42, branch fix/decision-pay-audit-fixes-2026-12-23, base claude/master-console-complete-882589 at c6db367f4f (merge base confirmed). Project CORP_TAMBOLA, console payment path, work order WO-07, version 0.5.3, not deployed. Audit date 24 Dec 2026. Read-only: nothing was pushed, merged, commented or deployed.

Counts: Critical 0, Major 1, Medium 3, Minor 6.

Why FAIL in one line: the code fixes hold and no double charge was found, but the pull request silently switched off four money assertions in the existing smoke payment test (they now sit behind a comment), and a mutation that gives away a game for free passes that test file as shipped. One small fix round should clear it.

## Critical

None.

## Major

**MAJ-1. Four money assertions in an existing payment test were switched off, not disclosed.**
`tests/smoke-pay.test.ts` lines 94, 259 and 281. The builder added a `// WO-07 ...` comment in the middle of each line, so everything after it on the line is now a comment:
- line 94: `expect(w.state().pay_state).toBe("waiting"); expect(w.bal()).toBe(have);` (credits short: the game is not paid, no credits taken)
- line 259: `expect(w.bal()).toBe(costOf(w.size) + 100);` (price moved: no credits taken)
- line 281: `expect(w.state().pay_state).toBe("waiting");` (wrong size: the game is not paid)

On the base these four assertions ran. The PR body says only "Older pay tests moved to the owner rule".
Proof it matters (run on a fresh copy, see "Tests run"):
- Restored (comment moved to the end of the line), the file passes on the head: 438 pass, 0 fail. So the code is right; only the test is weakened.
- Mutation M15 (credits short after the start call, but the console tells the game it is paid, a free game): `tests/smoke-pay.test.ts` as shipped: 438 pass, 0 fail (NOT caught). With the four assertions restored: 96 fail. Across all the pay test files only one test (`tests/pay-core.test.ts`, one game, one size) still catches it.
Fix: put each comment at the end of its line (or on its own line) so the four assertions run again. No code change needed.

## Medium

**MED-1. After "Pay with your credits" is answered with the owner sentence, the pay screen keeps the old figures and the same button (side effect of the CON-01 fix).**
`functions/_lib/pay-core.ts:431-433`, `packages/game-pack/zc-flow.js:899-901`.
Before this PR a shortfall answered 402 and the page asked for a new quote (`if (r.status === 402) pay.loaded = false;`), so the payer saw "Buy now" with the amount to buy. Now the answer is 503 with the owner sentence; the 402 branch can never run (dead code); the page does not ask for a new quote. Probe A: quote calls before the click 1, after 1; the note is the owner sentence; the "Pay with your credits" button is still shown and enabled; pressing it again gives the same sentence (probe D: twice 503, balance unchanged 2,000, game still unpaid). The comment at pay-core.ts:431-432 says "the client reloads the figures": it does not. No money is at risk (nothing is taken), but the payer is told "do not pay again" with no way forward until the page is reloaded. The same holds for a moved price. Fix: after any unpaid answer to pay or buy, ask for a new quote (keep the owner sentence as the note), and add a test.

**MED-2. CON-06 is closed for the payee's look and its 20-second watch, but a press on "Pay" in the same state shows a different untrue sentence.**
`functions/_lib/pay-core.ts:340-341` (the new `pending` answer is also returned on `/pay/link/start`), `public/pay-link.js:71` (not changed: handles `covered` without `pending`).
Probe C (Moneypenny says the link is paid, the game refused to be told, the payee page was open from before and the payee presses Pay): the server answers `{ok:true, covered:true, paid:false, pending:true}`; the page shows "Nothing is due on this link yet. Please ask the organizer to press Pay in their console.", keeps "Amount due: ₹3,499" on screen and keeps the Pay button. Before this PR the same press said "paid and ready" (the CON-06 fault). No new order is made (start calls to Moneypenny stayed at 1), so no double charge; the organizer's own quote then says "The game's status cannot be shown just now. Please contact support". Fix: in the start handler of pay-link.js treat `pending === true` like the look does (owner sentence, clear the amount, keep checking), with a test through `tests/support/run-pay-link.mjs` scenario mode.

**MED-3. CON-05 is closed for the words only; for four refusals no Moneypenny confirm call is made and the page does not try again (disclosed by the builder).**
`functions/_lib/pay-core.ts:382-384, 440, 443`; `packages/game-pack/zc-flow.js:838`.
After a payment window, a confirm that is refused for sign-in (401), page not ours (403), incomplete (400) or not the organizer (403) now shows the owner sentence (correct), but no confirm call goes to Moneypenny. The page shows no sign-in link on this path (the answer carries `signIn`, the page ignores it here) and never sends the confirm again; the watch's status look then fails the same way. Probe F with the fake Moneypenny: confirm calls 0; a later look after signing in again says not paid and the quote says an order is waiting; only Moneypenny's signed notice settled the game. So "a later status check settles it" is true only if Moneypenny learned of the payment by its own route (the payment provider's notice). The 21 Dec audit lists a fault on that notice chain in another repo (ITS-17), so this path can leave a paid payment unconfirmed until support acts. The payer is told the right thing (do not pay again, contact support), which is why this is Medium and not Major. The size-edited case IS closed (the confirm call is made: test and mutation M9). Owner or next round: either keep the window's answer in the page and send the confirm again after sign-in, or accept the gap in writing.

## Minor

**MIN-1. A game the game itself says is paid can now show the owner sentence instead of "This game is already paid. Thank you."**
`packages/game-pack/zc-flow.js:894-896`. When the kept flag is set (it now survives reloads and is set by a waiting quote) and the console refuses a pay or buy click before any call as "already paid", the page replaces the console's words with the owner sentence (probe B: with the flag "Your payment could not be confirmed. Please do not pay again..."; without it "This game is already paid. Thank you."). Before this PR the "already paid" words were shown. It needs an old pay screen on a game paid elsewhere; the words stay on the safe side (they never invite a second payment).

**MIN-2. CON-07: the rule for the short case is not pinned by any test, and two edge cases read oddly.**
`functions/_lib/pay-core.ts:138-141`; `tests/wo07-pay-audit.test.ts:176-181`. Mutation M4b (always show Moneypenny's whole `balance`, drop "price less short_by") passes the new file (18 pass) and all pay tests (588 pass): in the only fixture the two figures are both 2,000. Probe G: when the credits cover the game the line shows Moneypenny's whole balance (if that mixes currencies, so does the line); when `short_by` is missing and the credits are short, the line shows the full price as "existing credits" (5,000 of 5,000) beside "you need to buy". Disclosed in part ("no per-currency balance field in the contract").

**MIN-3. The CON-03 test reads source text only.** `tests/wo07-pay-audit.test.ts:108-118`. It checks that certain strings are (or are not) in zc-flow.js and pay-link.js; no window "paid" or "failed" message is sent through the page and no 20-minute end is run. The code was read and is right; mutation M10 is caught, but only by the text match.

**MIN-4. The kept flag is cleared only when the game is paid or on a `noCapture` answer; not every refusal before a call says `noCapture`.**
`packages/game-pack/zc-flow.js:781-782, 795, 895`; `functions/_lib/pay-core.ts:382-384, 484-487`. A payer who opens the payment window and closes it without paying keeps the flag for that game for good in that browser: a later failed status look and the 20-minute end then show the owner sentence although nothing was paid (safe side, owner rule "once a capture may have been made"). A pay or buy click refused for sign-in, page not ours, or because the game did not answer carries no `noCapture` although nothing was sent to Moneypenny; CHANGELOG.md and KNOWLEDGE.md say every pay or buy refused before any call carries it.

**MIN-5. Comments and code left out of step.**
- `functions/_lib/pay-core.ts:431-432`: "the client reloads the figures" is not true (see MED-1).
- `functions/_lib/pay-core.ts:54, 83`: `MSG.noCredit` and the `noCredit` kind can no longer be reached; `:243-247` still describes the old route rules; `:267` exports a list nothing uses.
- `packages/game-pack/zc-flow.js:788-789, 891-892`: comments still describe the removed list; `:901` dead 402 branch.
- `public/pay-link.js:19, 40, 45`: `windowDone` is set and never read; line 45 carries two comments.

**MIN-6. The builder's summary overstates the D-10 tests.** The summary handed to this audit says the D-10 tests pin "daily rate +5%" and "order held 2 hours". No test does; the test file's own header (lines 2-3) and the PR body say these are Moneypenny's and not verified here. The PR body is the accurate one.

Commit trailer: both commits (ccb22b3, 7c77979) end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. 0 commits with another trailer.

## Check by check

### (a) CON-01 to CON-08: finding, old code, new code, verdict

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| AUD-CON-01 | FIX | CONFIRMED | pay-core.ts:272-275, 428-435: every answer after the start call is the owner sentence; pre-call refusals carry `noCapture` (`before`, :304, :420-424); the client list is gone (zc-flow.js:894). Mutations M1, M7, M8, M12, M13 caught. Side effect MED-1. |
| AUD-CON-02 | FIX | CONFIRMED | pay-core.ts:272-275: start and window routes give only the owner sentence; read routes keep their words. M1 caught. |
| AUD-CON-03 | FIX | WEAK TEST | zc-flow.js:838, 841, 855, 957 and pay-link.js:40, 45 are right by reading; the test matches text only (MIN-3). |
| AUD-CON-04 | FIX | CONFIRMED | zc-flow.js:780-782, 795, 819, 879: flag kept per game in localStorage, set by a waiting quote, removed when paid. M6a, M6b caught. Holds only "1" and the game id. |
| AUD-CON-05 | FIX | CONFIRMED (words); gap stays | pay-core.ts:300-301, 324, 370, 382-384, 440-443. M2, M9 caught. No confirm call on four refusals: MED-3. |
| AUD-CON-06 | FIX | CONFIRMED for the look and the watch; start press not covered | pay-core.ts:340-342, pay-link.js:54. M3, M11 caught. MED-2. |
| AUD-CON-07 | FIX | WEAK TEST | pay-core.ts:138-141, 415; zc-flow.js:246. Credits only, nothing converted (M4a caught); short-case rule not pinned (M4b survives): MIN-2. |
| AUD-CON-08 | FIX | CONFIRMED | zc-flow.js:449-450: `?api=` only on localhost or 127.0.0.1 and only for a local http address; same rule as the existing `consoleBase`. M5 caught. No other reader of `?api=` in packages, public or apps. |
| REG-S0467 | ALREADY-OK | CONFIRMED | Step 6 is last; the window opens as a frame on the page; `window.open` not called (test D-10 F12). |
| REG-S0530 | NEEDS-OWNER-WORDS | NEEDS OWNER | Console part pinned (figures from Moneypenny, no rate in the console); the "try again shortly" sentence is not built; +5% and 2-hour hold are Moneypenny's. |
| REG-S0531 | NEEDS-OWNER-WORDS | NEEDS OWNER | Not built; draft only in the PR body. Right call: no exact words exist. |
| REG-S0534 | ALREADY-OK | CONFIRMED (console part) | A new link stops the old one (404); a paid link asks for nothing. Spare pack is Moneypenny's. |
| REG-S0538 | ALREADY-OK | CONFIRMED | The link order sent to Moneypenny names the game and the organizer's own account. |
| REG-S1367 | OWNER-DECISION | NEEDS OWNER | Correctly an owner question, not a fix: the X-01 refusal is unchanged (pay-core.ts:392, 357-360) and removing it would change payment logic. Option A (keep) matches the settled 23 Dec answer on double charges. 15 older tests fail if the refusal is removed (M14). |
| REG-S1368 | ALREADY-OK | CONFIRMED | Quote and start name this game id, size and price. |
| REG-S1423 | NEEDS-OWNER-WORDS | NEEDS OWNER | Both banners pinned as written (text match); the 7-day and reimburse lines are not built. |

Money safety, as run against the fake Moneypenny (probes D, E, F):
- Double charge: none found. Pay, then pay and buy again on a paid game: paid answer each time, balance 1,000 after the first and unchanged after the second and third. The X-01 refusal is untouched and guarded by older tests (M14: 15 fail).
- Lost payment: only the MED-3 path (no confirm call after a refused confirm); the payer sees the owner sentence.
- Paid shown as failed: the owner sentence can show on a game that is in fact paid (already_paid after a window; MIN-1; a confirm whose game refused the size). The page's 5-second look at the game replaces it with the paid screen once the game is told.
- Stuck order: the size-edited case (probe E) ends with credits taken (balance 0), the game not paid, and "contact support" words on every later look. This is the fail-closed design from before this PR (Moneypenny's notice gave the same end); it is not introduced here, but it needs support action each time.

### (b) The two disclosed gaps

- CON-05 (rated Medium, MED-3). What the payer sees: the owner sentence, with status 401/403/400 underneath. What can go wrong: the payment was taken at the payment window, the console never tells Moneypenny, and the page does not retry; settlement then depends on Moneypenny's own notice chain.
- CON-07 (rated Minor, MIN-2). What the payer sees: one line "N Moneypenny credits", no rupee or dollar figure. What can go wrong: the figure is Moneypenny's whole balance when the credits cover the game, and price less `short_by` when they do not; if Moneypenny's contract differs from the fake, the line can be off. It cannot charge anybody: it is a display line; Moneypenny decides what is spent.

### (c) Every message and when it shows (after this PR)

| When | Message |
|---|---|
| Pay or buy refused before any call: request incomplete / no price | "The request is not complete." (+ noCapture) |
| same: bad currency | "Payment is in Indian rupees or US dollars. Please pick one of the two." (+ noCapture) |
| same: not the organizer / size edited | "This game is not in your account..." / "The size of this game has changed..." (+ noCapture) |
| same: the game says it is paid and Moneypenny holds no matching order | "This game is already paid. Thank you." (+ noCapture); with the kept flag the page shows the owner sentence instead (MIN-1) |
| same: not signed in / page not ours / game did not answer | "Please sign in..." / "This request did not come from..." / "Payment is not available just now..." (no noCapture) |
| After the start call: any Moneypenny refusal, credits short, price moved, no window details, review | the owner sentence (503 busy, or 409 review) |
| Confirm after a window: any refusal or failure, pending, review | the owner sentence (own status kept) |
| Payee look: bad link, expired, price changed (before a window) | own words ("This payment link is not valid any more." / price words) |
| Payee look or watch: Moneypenny paid, game not told | owner sentence on the page (`pending`) |
| Payee presses Pay in that state | "Nothing is due on this link yet..." (MED-2: untrue) |
| Game page: window says paid or failed; waiting banner after a window; 20-minute end after a call or window | owner sentence |
| Game page: status look fails, no call or window ever | "The payment status could not be checked just now." |
| Quote, link create, status look (read routes) | own words; never the owner sentence |

Misleading cases found: MED-2 (untrue), MED-1 (true but leaves the payer with no next step), MIN-1 and the already_paid-after-window case (says "could not be confirmed" for a game that is paid; safe side, replaced once the game is told). None tells a payer who paid that nothing was paid, and none invites a second payment.

### (d) Switches, prices, contract, secrets

Non-test, non-doc files changed (5): `functions/_lib/pay-core.ts`, `packages/game-pack/zc-flow.js`, `public/pay-link.js`, `package.json` (version only), `releases.json` (one new entry at the top). Docs: `CHANGELOG.md`, `docs/KNOWLEDGE.md`. No change in `wrangler.toml`, `config`, `contract`, `migrations`, `vendor`, `packages/bridge`, `apps`, `tools`, `.github` (diff is empty there). `PAY_VIA_MONEYPENNY` gate at pay-core.ts:291 unchanged; `PAY_VIA_CONSOLE`, `TEST_MODE`, `CLAIM_HOLD`, `PRICE_TABLE` appear in the diff only inside the two "nothing changed" sentences. Calls to Moneypenny (paths, bodies, signing) unchanged; the one new behaviour is that `/v1/game_pay/confirm` is now also called for the organizer of a size-edited game. No hand-off code touched.

### (e) Version shifts in older tests

Read line by line (release-0-2-2, 0-4-2 to 0-4-19, 0-5-0, bridge-d23, wording-wo03, sitemap-content, payfix12-release). Only version numbers and list positions moved (0.5.2 to 0.5.3, index n to n+1); several files gained a `releasedAt` null check. No assertion loosened there. `tests/bridge-d23.test.ts`: positions shifted by one and one check added; nothing in `packages/bridge` changed.
The loosened assertions are in a pay test, not a version test: MAJ-1.
Other pay-test changes follow the disclosed rule change (402/409 to 503 with the owner sentence; refusal tables; the count of `captureIssued = true` lines 1 to 3; the old list guard replaced by a noCapture guard plus five new cases). `tests/payfix1-refusal-table.test.ts:214` now skips the confirm / size_changed row; that case is covered by the new CON-05 test.

### (f) Release files

`package.json` 0.5.3; `releases.json` top entry 0.5.3 with `releasedAt: null`, older entries untouched (pure 6-line addition); `CHANGELOG.md` "## 0.5.3 - 23 Dec 2026 ... NOT deployed" above 0.5.2; `docs/KNOWLEDGE.md` "## 0.5.3 (23 Dec 2026 ... NOT deployed" above 0.5.2. All list AUD-CON-01 to 08, the four pinned ids, the three wording ids and the decision id. The user note has no we/our/us/I/my. Consistent.

### (g) Secrets and personal data (counts only, added lines)

Secrets or keys: 0. Phone numbers: 0. E-mail addresses: 1 distinct, used twice, a `.invalid` test address in the new test file. "Rs": 0.

### (h) Tests: run by this audit vs read from CI

Run by this audit, on the partner laptop (bun 1.4.4), on a fresh clone of the exact head made from a bundle of the local fresh clone `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\console-42` (no installs on this laptop; dependencies copied from the partner's existing folder; one process at a time; never from inside the clone):
- `tests/wo07-pay-audit.test.ts` on head: 18 pass, 0 fail.
- Same file with the three payment files from the base: 7 pass, 11 fail (the 11 CON tests), as the builder said.
- Eleven pay test files on head (pay-core, smoke-pay, pay-step, payfix1 x2, payfix5, payfix6, payfix12, payfix21, payfix22, plain-errors): 588 pass, 0 fail.
- Full suite `bun test --isolate tests` on head: 1810 pass, 0 fail, 115 files.
- `tests/smoke-pay.test.ts` with the four assertions restored: 438 pass, 0 fail.
- Mutations on the fresh copy against the new file (16): caught M1, M2, M3, M4a, M5, M6a, M6b, M7, M8, M9, M10, M11, M12, M13 (14); survived M4b (CON-07 short rule, MIN-2) and M14 (X-01 refusal, not this file's subject; caught by 15 older tests). M15 (free game on a shortfall): caught by 1 test in the pay set; passes smoke-pay as shipped; 96 fail once the assertions are restored (MAJ-1).
- Seven probes printing what a payer sees (A to G), quoted above.
Scripts kept at `C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\console-42-notes\` (mutate.mjs, probe-tail.ts, run.sh).

Read from CI, not run here: run 51414281063 (event pull_request, head 7c7797917160afbb50f0046e86b308b08db4cc1d): "bun test --isolate" success; "pay proof (tsc, targeted tests, status dump, mutations)" success. The type check ran only in CI. The pay-proof mutation step runs only on a manual dispatch with ids: it did not run.

### (i) Commit trailer

2 commits, both with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

## Not verified

- No live site, live database, real Moneypenny, real payment window, real e-mail or real browser. Every Moneypenny rule (100 credits = US$1, daily rate +5%, order held 2 hours, spare pack, link life, which codes come back on confirm, whether `short_by` and `balance` mean what the fake says) was seen only against the fake Moneypenny in this repo.
- Whether the real Moneypenny answers a confirm for an order its own notice already settled with `already_paid` (the payer would then see the owner sentence until the page's next look at the game).
- The type check (tsc) was not run here; CI result only.
- The three games use copies of `packages/game-pack/zc-flow.js`; this PR changes the console's copy only. The games get CON-01, 03, 04, 07 and 08 only when they take the new pack (not in this PR, not checked).
- Whether the new browser storage key `zf-cap:<game id>` needs a line in any privacy or storage list (the file already keeps `zf-shared-<game id>` the same way; no list was checked).
- The private 21 Dec audit was read for the CON-01 to CON-08 entries only.
- The registry rows the PR body proposes (VERSIONS.csv, releases.csv) were not checked; they are not part of this PR.
- Owner questions, not defects: REG-S1367 (keep the paid-game refusal: A keep, B allow as a spare pack) and the wording for REG-S0530, REG-S0531, REG-S1423 (drafts are in the PR body only; none is built).

---

# Round 2 audit on 0346496f

AUDIT ROUND 2: FAIL 0346496fb78b8229d3781e472c91416038776d30
Head audited: 0346496fb78b8229d3781e472c91416038776d30 (independent session, 24 Dec 2026; the round 1 head 7c779791 is an ancestor, no force-push; base still c6db367f4f)

Counts for the whole PR at this head: Critical 0, Major 1 (new, from the MED-1 fix), Medium 0 open (MED-1 and MED-2 fixed apart from the new Major; MED-3 accepted by the owner in writing), Minor 6 (the round 1 Minors, unchanged; MIN-5 partly fixed).

Why FAIL in one line: the round 1 Major is fixed and proven, but the MED-1 fix (ask for a new quote after every unpaid pay or buy answer) wipes the owner sentence off the screen whenever that new quote does not succeed, which is the normal case when the payment service is down; the payer then reads "Payment is not available just now. The game stays as it is." straight after a start call that may have taken credits.

## Major

**R2-MAJ-1. After a pay or buy answered with the owner sentence, a failed follow-up quote replaces the owner sentence with no-claim words (new in this delta).**
`packages/game-pack/zc-flow.js:901` and `:905` (`pay.loaded = false` after every unpaid answer), with `:820` (`pay.q = null; pay.err = r.j.message || PAY.notNow`) and `:921-936` (with no quote the screen shows only `pay.err`; the note is not drawn).
Run on the head (probe H, both "pay" and "buy"; first quote good, the click answered 503 with the owner sentence, then the page's automatic second quote):
- second quote 503 "not now", or a reply that is not JSON (an edge error page): the screen shows "Payment is not available just now. The game stays as it is." and a "Check again" button. Owner sentence on screen: no. The capture flag is still set.
- second quote 409 review: the screen shows "The game's status cannot be shown just now. Please contact support and say which game." Owner sentence on screen: no.
- second quote good: the owner sentence stays as the note (this is the only case the new MED-1 test covers).
Why it matters: a start call that times out or fails because Moneypenny or the network is down is the commonest way to reach the owner sentence, and in that same moment the follow-up quote fails too. So within a second the payer loses "Please do not pay again" and is told the game "stays as it is", after a call that may have captured credits. This is the fault class of CON-01 and CON-04 (a non-owner sentence after a start call), which the 21 Dec audit rated Major; it did not exist on the round 1 head (the note stayed). No double charge follows by itself (a later good quote shows paid or waiting, and the X-01 refusal is untouched), which is why it is not Critical. The PR body and CHANGELOG say the owner sentence is "kept as the note": true only when the new quote succeeds.
Fix (small): when a capture may have been made (`pay.captureIssued` or `pay.windowDone`) and the quote fails or says review, show the owner sentence (for example draw `pay.note` in the no-quote branch, or make the failed-quote words the owner sentence in that state), and add a test with a failing second quote for pay and for buy. The same rule then also covers a reload with the kept flag (`zf-cap`) and a failing quote, which shows the "not now" words today (that part was already so on the round 1 head).

## Medium

None open.
- MED-1 (round 1): fixed as asked for the good-quote case: quote calls 1 before the click, 2 after, for pay and for buy; the note keeps the owner sentence (new test "MED-1", and probe H "quote-ok"). Mutations M16 (undo on pay) and M17 (undo on buy) are caught. The comment at `functions/_lib/pay-core.ts:432-434` is corrected. The failed-quote case is R2-MAJ-1.
- MED-2 (round 1): fixed. `public/pay-link.js:71`: a `pending` answer to the Pay press shows the owner sentence, clears the amount, hides the Pay button and starts the watch (probe I: msg = owner sentence, due empty, button hidden). New test "MED-2" runs the shipped page; mutation M18 (line removed) is caught. Server comment added at `pay-core.ts:340`.
- MED-3 (round 1): nothing built, as asked. Written as a known gap accepted by the owner (answer A, 23 Dec 2026) and open for a later pull request, in the PR body (line 46) and in the CHANGELOG 0.5.3 entry. The wording matches what the code does (four refusals, no confirm call, settlement by Moneypenny's signed notice). This audit did not see the owner's answer itself; it is taken from the coordinator's message.

## Minor

The six round 1 Minors stand (MIN-1 kept flag turns "already paid" into the owner sentence; MIN-2 CON-07 short rule not pinned; MIN-3 CON-03 test reads text only; MIN-4 flag cleared only on paid or noCapture; MIN-5 stale comments and dead code, of which the false pay-core comment and the dead 402 branch are now gone; MIN-6 summary overstated the D-10 tests). One addition under MIN-5: `docs/KNOWLEDGE.md` 0.5.3 does not mention the round 2 changes or the accepted gap (CHANGELOG does).

## Checks asked for

1. MAJ-1 (round 1): FIXED. `tests/smoke-pay.test.ts:94, 259, 281`: each comment now ends its line and the four assertions run. Mutation M15 (credits short after the start call, the console tells the game it is paid) against the test file as shipped: 342 pass, 96 fail (caught; on the round 1 head it passed 438 of 438). Scan of every added test line in the whole PR (base to head) for a `//` comment followed by code on the same line: 0 hits. `tests/pay-step.test.ts:49`: the semicolon is now before the comment.
2. MED-1: see above and R2-MAJ-1.
3. MED-2: fixed, see above.
4. MED-3: written as accepted, nothing built.
5. Files changed since 7c779791 (8): `CHANGELOG.md` (+3), `functions/_lib/pay-core.ts` (comments only, +4 -2), `packages/game-pack/zc-flow.js` (2 lines), `public/pay-link.js` (+1), `tests/pay-step.test.ts` (1 line), `tests/payfix1-words-scan.test.ts` (+2 -1), `tests/smoke-pay.test.ts` (3 lines), `tests/wo07-pay-audit.test.ts` (+24). No other file. `package.json`, `releases.json`, `docs/KNOWLEDGE.md` untouched: still 0.5.3, `releasedAt` null. No payment switch, price, TEST_MODE, hand-off or Moneypenny call changed (0 matching lines in the delta). Added lines: secrets 0, phone numbers 0, e-mail addresses 0. Commits since round 1: 2 (fcf23fd, 0346496), both with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`; all 4 commits of the PR carry it.

## Tests

Run by this audit on the partner laptop (bun 1.4.4), fresh clone moved to the exact head 0346496f, one process at a time:
- `tests/wo07-pay-audit.test.ts`: 20 pass, 0 fail.
- The eleven pay test files: 588 pass, 0 fail.
- Full suite: 1812 pass, 0 fail, 115 files.
- Mutations against the new file: M1, M2, M3, M4a, M5, M6a, M7, M8, M9, M11, M12, M13, M16, M17, M18 all caught (15 of 15). M15 against smoke-pay as shipped: caught (96 fail).
- Probes H (failed follow-up quote) and I (payee pending), quoted above.
Read from CI, not run here: run 51420654113 on head 0346496fb78b8229d3781e472c91416038776d30: "bun test --isolate" success, "pay proof" success (type check ran there only; the pay-proof mutation step runs only on manual dispatch and did not run).

## Not verified (round 2)

- Everything in the round 1 "Not verified" list still applies (no live site, real Moneypenny, real payment window or real browser; fake Moneypenny only; the games' own copies of the pack).
- The owner's acceptance of MED-3 was not seen first hand.
- Probe I's "watch then sees paid" step: the page runner makes one watch look only, so the switch from the owner sentence to "Paid" after a pending Pay press was read in the code (`pay-link.js:25`, unchanged), not run.

---

# Round 3 audit on a223cbd4

AUDIT ROUND 3: PASS a223cbd468af68d4638ec67625998983edd90175
Head audited: a223cbd468af68d4638ec67625998983edd90175 (independent session, 24 Dec 2026; the round 2 head 0346496f is an ancestor, no force-push; base still c6db367f4f)

Counts for the whole PR at this head: Critical 0, Major 0, Medium 0 open (MED-3 of round 1 is an owner-accepted known gap, written in the PR body and CHANGELOG, nothing built), Minor 7 (the six from round 1, plus one small one below).

## Critical

None.

## Major

None. R2-MAJ-1 is fixed and proven (below).

## Medium

None open. Standing, accepted by the owner (answer A, as relayed by the coordinator; not seen first hand): after a payment window, four refusals of `/pay/confirm` make no confirm call to Moneypenny; the payer sees the owner sentence; settlement depends on Moneypenny's signed notice. Open for a later pull request.

## Minor

- MIN-1 to MIN-6 of round 1 stand unchanged (kept flag turns "already paid" into the owner sentence; CON-07 short rule not pinned; CON-03 test reads text only; flag cleared only on paid or noCapture; stale comments; summary overstated the D-10 tests).
- Note under MIN-4: because the kept flag is never cleared for a game that was not paid, the round 3 change now also applies to it: a payer who once opened the payment window and closed it sees the owner sentence, not "Please sign in..." or "not available just now", whenever a later quote fails (probe J). The sign-in button is still shown. Safe side; follows the owner rule "once a capture may have been made".
- R3-MIN-1: the PR body's test line still says "On this head: 18 of 18 pass" for `tests/wo07-pay-audit.test.ts`; the file now has 22 tests (22 pass).

## Checks asked for

1. R2-MAJ-1: FIXED. `packages/game-pack/zc-flow.js:820-823` (`payLoad`): `mayHaveCaptured = pay.captureIssued || pay.windowDone`, read after the quote answer; a failed quote then sets the no-quote screen's words to the owner sentence. Probe H re-run on this head, pay and buy, second quote 503 / not JSON / 409 review: owner sentence on screen in all six cases (round 2: none). Good second quote: the owner sentence stays as the note, 2 quote calls (both). Reload with the kept flag and a failing quote (503, not JSON, 409 review, 401): owner sentence each time; with 401 the sign-in button is still shown. Without a possible capture the usual words show: "Payment is not available just now...", "The game's status cannot be shown just now...", "Please sign in...". A click the console refuses before any call (`noCapture`) followed by a failing quote: the usual words, flag back to false (correct: nothing was sent).
   Mutations on a copy against `tests/wo07-pay-audit.test.ts`: M19 (fix removed) 2 fail; M20 (owner sentence on every failed quote, also with no capture) 1 fail; M21 (only `windowDone` counted, the kept flag and sent calls ignored) 2 fail. All caught.
2. Words-scan allow-list (`tests/payfix1-words-scan.test.ts:125-126`, commit a223cbd): one entry, an exact match of the single new line `pay.err = mayHaveCaptured ? PAY.claim : r.j.message || PAY.notNow;`. It allows only that use; `mayHaveCaptured` appears twice in zc-flow.js (its definition and this line). No other entry changed.
3. Wording: `functions/_lib/pay-core.ts:432-435` now says the owner sentence is kept as the note and, if that quote fails, shown in its place. CHANGELOG 0.5.3 says the same (good quote: kept as the note; failed or review quote, or any failed quote after a possible capture: the owner sentence instead of the other words). PR body lines 43 and 49-51 say "when that quote succeeds" and describe the failed case. None claims it is always the note.
4. Files changed since 0346496f (5): `CHANGELOG.md` (1 line), `functions/_lib/pay-core.ts` (comment only, +2 -1), `packages/game-pack/zc-flow.js` (+4 -1), `tests/payfix1-words-scan.test.ts` (+2), `tests/wo07-pay-audit.test.ts` (+28). No other file; `package.json`, `releases.json`, `docs/KNOWLEDGE.md`, `public/pay-link.js` untouched (0.5.3, `releasedAt` null). No payment switch, price, TEST_MODE, hand-off, secret or Moneypenny call in the delta (0 matching lines). Mid-line `//` scan over every added line of the whole PR (base to head, code and tests): 1 hit, a trailing comment with no code after it (`zc-flow.js:904`); in the delta every `//` is a whole-line comment. Added phone numbers 0, e-mail addresses 0. Commits since round 2: 2 (47e2e52, a223cbd), both with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`; all 6 commits of the PR carry it.

Whole-PR re-check at this head: the round 1 and round 2 fixes are still in place (M15 against `tests/smoke-pay.test.ts` as shipped: 96 fail, caught; M16, M17, M18, M1, M7, M12, M13 caught). The verdict table of round 1 stands, with AUD-CON-01 and AUD-CON-06 now CONFIRMED without the Medium caveats.

## Tests

Run by this audit on this laptop this round (the partner laptop stopped answering during the round; no install was done: the clone's dependencies folder was linked to an existing console audit folder with the same happy-dom 20.14.6, and the link was removed afterwards; local bun 1.3.14, CI uses 1.4.4), on the fresh clone at the exact head, one process at a time, never from inside the clone:
- `tests/wo07-pay-audit.test.ts`: 22 pass, 0 fail.
- The eleven pay test files: 588 pass, 0 fail.
- Ten mutations against the new file: 10 of 10 caught. M15 against smoke-pay as shipped: caught.
- Probes H, I and J, quoted above.
Read from CI, not run here: run 51424027285 on head a223cbd468af68d4638ec67625998983edd90175: "bun test --isolate" success, "pay proof" success. The full suite (builder: 1814 pass, 0 fail) and the type check were NOT run by this audit at this head; CI only. (Rounds 1 and 2 ran the full suite on the partner laptop: 1810 and 1812 pass.)

## Not verified (round 3)

- The full suite and the type check at this head (CI result only, see above).
- Everything in the round 1 and round 2 "Not verified" lists still applies: no live site, real Moneypenny, real payment window or real browser; Moneypenny rules seen only against the fake; the three games' own copies of the pack are not in this PR; the owner's acceptance of the CON-05 gap was not seen first hand.
- Owner questions still open, not defects: REG-S1367 (A keep the paid-game refusal, B allow as a spare pack) and the words for REG-S0530, REG-S0531, REG-S1423.
