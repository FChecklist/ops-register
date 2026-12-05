# Housie (Corporate Tambola) 1.17.4 - independent audit D

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **5e302d4e145a81e5f42b4bf86864e32f46d1c3cf** (fix round 3 after audit C). Base origin/master 525e9c4.
- Auditor: independent (not the builder, not auditors A, B or C).
- I worked read-only in C:\ct\h1174:
  - no product code edited;
  - nothing committed or pushed;
  - no deploy;
  - node_modules and the junctions untouched.
- I wrote, ran and deleted one probe file, `apps/web/test/zz-probe-d-move.test.ts`. `git status` is clean again.
- Free RAM was 0.76 GB at the start and 0.77-1.16 GB during the runs. I ran one test file at a time with `bun test --isolate <file>`.

## Verdict in one line
- Audit C's findings are fixed:
  - C1: the new-flow dashboard;
  - C2: the free-game step 8;
  - C3/C7: the credit wording, now one switch;
  - C4: the AI Pay fact;
  - C5: one Completed per question.
- Occasions, the question marks and the records are right.
- **One Medium remains, on the 5 Dec refund ruling.** With the flag on, a cancelled game paid in the console shows two things in the same block:
  - the Moneypenny games credit sentence;
  - "You can move this game to a new date... Your payment then stays with this game and nothing more is due. If you use the credit for another game first, this game can no longer be moved."
- Housie's move route still accepts the move (200) for such a game. So once the console gives back the Moneypenny credit, the same payment can be used twice. This is a credit flow that no longer exists, and Housie cannot enforce it.
- **A second Medium:** the automatic "Payment pending" reminder e-mail still tells the Organizer to tap "Copy payment link" and send it to their finance team. With the flag on, that button exists on no screen and the route answers 410.

## Audit C findings at 5e302d4

| Finding | Status | Proof |
|---|---|---|
| C1 new-flow dashboard | **Fixed** | See C1 below. |
| C2 free game, step 8 | **Fixed** | See C2 below. |
| C3/C7 credit and refund wording | **Fixed for the places C listed** | See C3/C7 below. Other places remain: D1, D3, D4. |
| C4 AI Pay fact | **Fixed** | See C4 below. The "Cancel a game" and "Use credit" entries are not fixed (D3). |
| C5 two Completed pills | **Fixed** | `qMark` now draws one Completed per question key (`qShown[k+"/ok"]`). The r1 test (16/16) covers it. |
| A F0-F12, B1-B3, I3 | Still fixed | The r1, question-marks, zc-flow-marks, idiotproof 1-2 / 3-4 and no-internal-notes tests all pass. |

**C1 (new-flow dashboard), proof:**
- `pack/zc-flow.js` `loadPayMode()` reads `/api/payments/status` and `/api/whoami`.
- With `viaCon()`:
  - `paymentBlock` shows only `consolePay` ("The Organizer pays in the console." plus "Open my console" for the Organizer; the sentence only for a Host or Co-host);
  - there is no `zf-paynow`, no `zf-copypay` and no `PAY_PRINT`;
  - the rehearsal Pay now is replaced too.
- The MANIFEST "local" note and the zc-flow.js hash are updated, and the hash matches.
- `zc-flow-dashboard` passes 17/17, including the flag-1 cases.

**C2 (free game, step 8), proof:**
- `makeRealBlock` with `viaCon()` has no size chips and no `makerealgo` pay link.
- The Organizer gets the console button. A Host gets the sentence only.
- `pay-via-console-zc-1-17-4` passes 11/11.

**C3/C7 (credit wording), proof:**
- There is one switch, `CONSOLE_CREDIT_WORDS = "decided"`, and one sentence, `CON_CREDIT`.
- `CON_CREDIT` matches the ruling word for word: "If you cancel a paid game before it starts, your payment comes back as Moneypenny games credit, valid for 365 days. Unused credit ends at the end of the 365th day."
- It is used with the flag on in: help, About 7, the cancel 1st confirmation, the move line, Your credit, the free-game block and the cancelled line.
- About 8 and the step 8 (i) drop their credit line. With the flag off, everything is unchanged (tested).

**C4 (AI Pay fact), proof:** the `ai-functions.ts` "pay" entry is now true in both states. `ai-functions-pay-1-17-4` passes.

## What I checked

### Logic read
- The whole fix round 3 diff (00ba211..5e302d4, 13 files), plus the 525e9c4..5e302d4 summary.
- In zc.js: `creditWords`, `moveBlock`, `cancelBlock`, `creditOffer`, `creditsBlock`, `makeRealBlock`, the step 8 body, the `consoleWords` block (HELP, ABOUT 7/8, INFOTXT step 8) and `qMark`/`qShown`.
- In pack/zc-flow.js: `loadPayMode`, `consolePay`, `paymentBlock` and the rehearsal card.
- pay.js.
- On the edge:
  - `cancel.ts`: `creditIfCancelled`, `reopenBlocker`, `reopenGame` and the cancel mail;
  - `console-adapter.ts`: the console paid record (amount 0) and `PAY_VIA_CONSOLE_BLOCKED`;
  - `worker.ts`: the reopen route, the reminder and lock mails;
  - `ai-functions.ts`, `ai-facts.ts` (Trust page / llms.txt) and `ai-link.ts`.

### Combinations
- **Organizer, Host and Co-host, with the flag on and off:**
  - step 8, the paid path, the free-10 path, the Co-host step 3, the new-flow dashboard and the rehearsal card;
  - covered by the existing pay-via-console-zc (11) and zc-flow-dashboard (17) tests, and by reading the code.
- **Free, unpaid, paid and cancelled games:**
  - the cancelled-paid case (console payment, amount 0) is probed below, with the flag on and off;
  - unpaid: payment block and status;
  - free: makereal.
- **Question marks** (step 1-4 inputs):
  - empty, wrong, partial, past date, more than 30 days, retyping, switching steps, a changed occasion, a game switch, mobile layout;
  - covered by question-marks r1 (16), question-marks (2), zc-flow-marks (7) and idiotproof 1-2 / 3-4 (9 / 12), all of which pass;
  - I spot-read the r1 cases against `qMark`/`qWhy`/`qDone` and found no gap beyond those already accepted (A F10 quick-make, B I1/I2).

### Probe `zz-probe-d-move` (deleted afterwards)
Setup:
- An Organizer publishes a 100-person game.
- I recorded a console payment exactly as `console-adapter.ts:189` writes it: payment amount 0, `via: "console"`, the entitlement, pack 100.
- I cancelled the game with 3 confirmations, opened /zc at step 7, then called reopen and paylink.

| | Flag 1 | Flag 0 |
|---|---|---|
| Cancel | 200, `credit: null` | 200, `credit: null` |
| #cancelled block | "...comes back as Moneypenny games credit, valid for 365 days... **You can move this game to a new date until 1 Oct 2027. Your payment then stays with this game and nothing more is due. If you use the credit for another game first, this game can no longer be moved.**" | "If you had paid, your payment stays as credit..." plus the same move text |
| POST /reopen | **200 reopened** | 200 reopened |
| POST /paylink | 410 | 409 |
| Page errors | 0 | 0 |

### Existing tests (bun test --isolate, one file at a time)
Web:

| File | Result |
|---|---|
| pay-via-console-zc-1-17-4 | 11 pass |
| zc-flow-dashboard | 17 pass |
| question-marks-1-17-4-r1 | 16 pass |
| question-marks-1-17-4 | 2 pass |
| zc-flow-marks-1-17-4 | 7 pass |
| idiotproof-steps-1-2 | 9 pass |
| idiotproof-steps-3-4 | 12 pass |
| console-free-path | 6 pass |
| no-internal-notes | 3 pass |
| wording-guard | 16 pass |
| cache-versioning | 3 pass |
| version-stamp | 4 pass |
| demo-pages | 8 pass |

Later batch:

| File | Result |
|---|---|
| web: pages | 143 pass |
| web: idiotproof-console-frame | 18 pass |
| web: zc-flow-step1 | 5 pass, 1 fail. This is the known "same moment ... clocks of other zones" failure, seen by A, B and C. |
| edge: ai-functions-pay-1-17-4 | 1 pass |
| edge: occasion-menu-1-17-4 | 1 pass |
| edge: ai-go | 12 pass |
| edge: pay-via-console | 9 pass |
| edge: ai-enablement | 11 pass, 1 fail. This is the known "public Trust page and llms.txt" failure, seen by A, B and C. |
| edge: release-1-11-2 | 1 fail in the batch run (A1, "no text file holds the owner's mailbox name"), then **0 fail on a re-run**. |

**Note on the release-1-11-2 result.** During this audit, uncommitted edits appeared in C:\ct\h1174 that I did not make. They were in `apps/edge/src/cancel.ts`, `credit.ts`, `worker.ts`, `pack/MANIFEST.json`, `pack/zc-flow.js` and `zc.js`, about 29 lines in all, and HEAD stayed at 5e302d4. Another session is evidently working in this folder. The one-off A1 failure most likely came from a file that session was writing while the test scanned the tree.

This audit judges **5e302d4 only**. Those working-tree edits are not audited here, and I did not touch them.

### Rules and records
- **Rules:**
  - No new tick box in the diff: only the existing prize "Tick the prizes" and the pre-existing Co-host / cancel K-boxes, which are not new.
  - India time only; no address.
  - Money shown through `money()` with the rupee sign; no "Rs" added.
  - Price table, packs and seller details unchanged.
  - No brand changes.
  - The occasion lists are the same in zc.js, zc-flow-game.js and ai-go.ts.
- **MANIFEST** (sha256 of LF bytes):
  - zc-flow.js, zc-flow.css, confirm.js and pack.css **match**;
  - gamelog.html, gamelog.js, polish.js and runbar.js differ, as already at 525e9c4 and as the "local" note says.
- **Versions:**
  - package.json, the releases.json top entry, CHANGELOG `## 1.17.4 - 2026-12-05` and KNOWLEDGE 20 all say 1.17.4;
  - releases.json has the 5 Dec ruling line, plus "time set at deploy" / "this release", to fill at deploy;
  - `pages/wrangler.toml` has PAY_VIA_CONSOLE = "1";
  - zsw cache is v50.

## Findings

**D1 - Medium - with the flag on, a cancelled game paid in the console promises Moneypenny credit and also a free move back, with a credit check Housie cannot do.**
- **Where:**
  - `zc.js:975` `moveBlock` is not flag-aware;
  - the edge: `cancel.ts reopenBlocker`.
- **Why it happens:**
  - A console payment is recorded with amount 0, so the cancel makes no Housie credit row.
  - `reopenBlocker` therefore finds nothing to check and always allows a move, until cancel + 365 days.
- **What the screen says:** the cancelled block (step 7) says, one under the other:
  - the ruling's sentence: the payment "comes back as Moneypenny games credit";
  - "Your payment then stays with this game and nothing more is due. If you use the credit for another game first, this game can no longer be moved."
- **Why it is wrong:** under the 5 Dec ruling the credit lives in Moneypenny. Housie cannot see whether it was used, so the last sentence describes a check that does not exist.
- **Reproduction:** see the probe above. Flag 1, console-paid game, cancel, then:
  - the block text is as quoted;
  - `POST /api/z/<id>/reopen` gives 200.
- **Effect:** once the console returns the credit (being built separately), the Organizer can spend the Moneypenny credit and still revive the cancelled game for free. That is one payment used twice.
- **The fix need not wait for the console.** With the flag on, Housie should either:
  - (a) not offer the move for a console-paid cancelled game, and reword the block; or
  - (b) gate reopen on a console/Moneypenny answer that the credit was not issued or used.
- The move text should also stop describing Housie's own credit.

**D2 - Medium - with the flag on, the automatic "Payment pending" e-mail still sends the Organizer to "Copy payment link".**
- **Where:** `worker.ts:562`, the reminder sent about 36 hours before the start of every unpaid published game.
- **What it says:** "Does your finance team pay? Open your console, go to the step 'Last step: pay before the start', tap 'Copy payment link' and send them that link. They need no account and no sign-in. It works ... for 7 days".
- **Why it is wrong:**
  - With PAY_VIA_CONSOLE=1 that button is gone from both zc.js and the new flow (the C1/B2 fixes).
  - `POST /paylink` answers 410 (probe).
  - It is the same untrue "share the link, works 7 days" promise that C1 was failed for, now arriving by e-mail.
- **Also:** the "Pay now" link in the same mail (and in the lock mail, `:1842`) goes to pay.html, which with the flag on shows "Open my console". That part is not a dead end for the Organizer.
- **Should be:** with the flag on, the mail says the Organizer pays in the console, with no copy-link paragraph.

**D3 - Low - AI and public facts with the flag on still describe Housie's own credit flow.**
- **`ai-functions.ts:44` "Use credit from a cancelled game":**
  - it tells the AI to have the Organizer, a Host or a Co-host "tap Use my credit on the Pay step";
  - with the flag on, `creditOffer()` returns nothing, pay.html shows the console card, and `/pay-with-credit` and `/org/credit` answer 410;
  - so this instruction is **wrong with the flag on**.
- **`ai-functions.ts:43` "Cancel a game":**
  - it says a cancelled paid game "becomes credit for the next game for 365 days (unused credit lapses at the end of day 365)";
  - this is not false in substance, but it is not the ruling's sentence (no "Moneypenny games credit");
  - **wrong wording with the flag on.**
- **`ai-facts.ts` n 9:** this is the **public Trust page and llms.txt**. It still says "your payment stays as credit for your next game ... lapses at the end of day 365", not the ruling's sentence.
- **`ai-facts.ts` n 8** ("make a pay link") and **`ai-link.ts:25`** ("Give me the pay link too") offer a pay link that answers 410 with the flag on.
- **Severity:** Low, because these are not organizer screens. But they reach customers through the AI and the public Trust page. Each should be flag-aware, or set to the ruling's sentence.

**D4 - Low - the cancel e-mail contradicts the screen with the flag on.**
- **Where:** `cancel.ts:166`.
- **What happens:** for a console-paid game (amount 0, so `credit` is null), the "Game cancelled" mail says "Nothing was paid for this game through this service, so there is no credit."
- **The conflict:** the screen in the same moment says the payment "comes back as Moneypenny games credit".
- **Should be:** with the flag on, the mail should use the ruling's sentence.

**D5 - Low (from before 1.17.4, now untrue with the flag on) - the pay.html sign-in card.**
- **Where:** `pay.js:37`.
- **What it says:** "Paying for someone else, for example from a finance team? Ask the organizer for the payment link. It needs no sign-in."
- **When it shows:** before the flag is checked, to anyone not signed in.
- **Why it is wrong:** with the flag on, no payment link can be made.

**D6 - Info - the pay mode fails open.**
- **Where:** zc.js and zc-flow.js `loadPayMode`.
- **What happens:** if `/api/payments/status` fails, `viaConsole` is false and the old Pay now / Copy payment link come back. Those then meet 410s.
- **Severity:** this is acceptable as a fallback, and it is the same pattern as pay.js. Noted only.

**D7 - Info - carried over.**
- C6: "Employee and their family online party" wording, to be confirmed by the owner.
- C8 / K5: the pre-existing Co-host consent tick box.
- A F10: quick-make screen.
- Known failures outside this release: zc-flow-step1 "clocks of other zones" and ai-enablement "Trust page and llms.txt", if they show in the batch above.

## What has to change for a PASS
1. **D1:** with the flag on, a console-paid cancelled game is either not movable in Housie, or the move is checked against the console/Moneypenny credit. The move block must not describe Housie's own credit.
2. **D2:** with the flag on, the payment reminder mail has no "Copy payment link" paragraph and says the Organizer pays in the console.
3. Recommended, not blocking:
   - D3: make the AI "Use credit" and "Cancel a game" facts and the Trust/llms fact n 9 flag-aware, or set them to the ruling's sentence;
   - D4: the cancel mail;
   - D5: the pay.js sign-in card.

AUDIT: FAIL
