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
