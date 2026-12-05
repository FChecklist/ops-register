# Housie (Corporate Tambola) 1.17.4 - independent audit E

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **80e7a390384bb4b470854cfad6aab892009767f9** (fix round 4 after audit D). Base origin/master 525e9c4 (the live line).
- Auditor: independent. I am not the builder and not auditor A, B, C or D.
- How I worked:
  - Read-only in C:\ct\h1174: no product code edited, nothing committed or pushed, no deploy.
  - node_modules and the junctions in C:\ct\h1174 were not touched.
  - For base comparisons I made a temporary worktree, C:\ct\h1174-baseE, at 525e9c4, with its own junctions to C:\ct\h1172. Afterwards I removed only those junction links (`rmdir`) and the worktree. I checked that C:\ct\h1172\node_modules is still intact.
  - I wrote, ran and deleted these probe files: `zz-probe-e-tix`, `zz-probe-e-slow`, `zz-probe-e-zcslow` (web) and `zz-probe-e-reopen`, `zz-probe-e-margin`, `zz-probe-e-origin` (edge). `git status` is clean at 80e7a39.
- Free RAM was 0.81 GB at the start and 0.9 GB during the runs. I ran one test file at a time with `bun test --isolate <file>`. Nothing needed the partner laptop.
- I ran one read-only query (counts only, no personal data) on the live D1 `corporate-tambola`, to judge how many people the legacy-credit path could affect (see E7).

## Verdict in one line
- Audit D's findings D1-D6 are fixed as D asked, for as long as PAY_VIA_CONSOLE stays "1".
- **Two Medium findings remain:**
  - **E1:** the reopen guard depends on the flag. If the flag is set back to "0" (the documented rollback lever), a console-paid cancelled game is revived again (200), and a committed test pins this as intended.
  - **E2:** the new-flow dashboard still draws "Pay now", "Copy payment link" and the "share the link, works for 7 days" text until `/api/payments/status` answers. If that call hangs, they stay on screen with no time limit.
- The tickets-three-flow red tests were introduced by 1.17.4 (fixture), not inherited from live (E4).

## Audit D findings at 80e7a39

| Finding | Status | Proof |
|---|---|---|
| D1: reopen of a console-paid cancelled game | **Fixed with the flag on** | `reopenGame` returns 409 `console-credit` before `reopenBlocker`. `cancelPreview` and the summary give `canReschedule:false`, `consoleCredit`, `rescheduleReason`. zc.js `moveBlock` shows only the reason, with no date box. Probe (Organizer, platform key, 3 retries): all 409, `cancelled_ms` unchanged. Not fixed when the flag is off: see E1. |
| D2: reminder mail | Fixed | With the flag on, `remindUnpaid` sends "The Organizer pays in the console: <console>", with no pay page link, no copy link and no 7 days. `pay-via-console-remind-1-17-4` 2/2. |
| D3: AI facts, Trust page, llms.txt, function map, manual, prompt, manifest | Fixed (conditional wording) | `console-words.ts`: CONSOLE_NO_PAYLINK and CONSOLE_PAY_NOTE ("If GET /api/payments/status says viaConsole: true ...", then the ruling's sentence word for word). This is appended to fact 8, fact 9, the cancel and credit functions, manual section 6, AI_MANIFEST and the paste prompt. trust.html was updated. `console-words-ai` 6/6 and `ai-enablement` 12/12 (with the test origin; see E3). |
| D4: cancel mail, and no Housie credit from a console payment | Fixed | `creditFromPayment` returns null for `isConsolePayment`. With the flag on, the cancel mail is "Your game is cancelled. <ruling sentence>". `console-cancel-credit` 4/4. |
| D5: pay.html sign-in card | Fixed | Flag on: "The Organizer pays for this game in the console, so there is no payment link to pass on." Before the answer: neither line. `pay-signin-console` 2/2. Gap for a non-OK JSON answer: E6. |
| D6: fail closed | **Partly fixed** | zc.js and zc-flow.js treat a thrown or non-OK status call as unknown: no pay buttons, plus the "please try again" line. **Not fixed for a slow or hung status call on the new dashboard (E2).** Not done in pay.js (E6). |

## What I checked

### Can a console-paid cancelled game be revived by any route?
- **Code:** the only statement that clears `cancelled_ms` is `cancel.ts:133` inside `reopenGame`. I grepped every `cancelled_ms` in apps/edge/src.
  - `POST /api/z/<id>/reopen` (worker.ts:1791) is the only caller: Organizer, Host or platform, through `can(a,e,true)`. AI keys and Co-hosts are denied.
  - Every other POST on a cancelled game answers 409, except erase, forget, person, cancel, clone, leave and datareq.
- **Clone:** makes a new draft with pack 0. Probe: the new id has pack 0, and the cancelled original stays cancelled with pack 100. Payment is not copied.
- **Console bridge:** `markPaid` refuses a cancelled or closed game, and its UPDATE also requires `cancelled_ms IS NULL`. Console-scoped keys stop on a cancelled game (`keyGameEnded`). The console entitlement is written with the game's eid, never NULL, so it cannot be reused for a new game.
- **Own pay routes on a cancelled game:** they answer 409, and with the flag on the pay, paylink and credit routes answer 410.
- **Retries:** the same 409 each time, and nothing changes.
- **Flag off ("0") after a console refund: revived (200).** See E1.

### Is "console-paid" detection reliable?
- The only place a console payment is recorded is `console-adapter.ts:189` markPaid. It writes id = Moneypenny orderRef, `meta.via:"console"`, amount 0, and an entitlement with the eid. `paymentsOfGame` finds it through that entitlement.
- `isConsolePayment` uses GAME- or `meta.via=="console"`. That is reliable for that one writer.
- Housie's own payments use the ids `pay_<hex>`, built in pay.ts:655/720. Their meta is built on the server and has no `via` key, and the client cannot inject one. So detection is never true for an own payment, with the flag on or off.
- `consolePaidGame` also requires the flag to be "1". That is the cause of E1.

### Fail-closed (probes)

| Case | zc.js (old screens) | pack/zc-flow.js (new dashboard) |
|---|---|---|
| status throws, or 500 non-JSON | Closed, with the try line (builder test) | Closed, with the try line (builder test) |
| status 503 with a JSON body | Closed: try line, no pay.html, no copy button. **But the step 8 (i) text still says "'Copy payment link' makes a link anyone can open..." and "your payment stays as credit for 365 days"** (E5) | Closed (`!r.ok`) |
| status slow (1.5 s) | Screen waits ("Loading..."), then the console line. No pay buttons at any moment. | **At 300 ms: `#zf-paynow`, `#zf-copypay` and the PAY_PRINT "copy the payment link and share it... works for 7 days". The console line only after the answer** (E2) |
| status hangs | The whole console stays at "Loading..." with no time limit. Closed, but unusable (E5). | **Pay now, Copy payment link and the share print stay with no time limit** (E2) |

### Permutations
- Organizer, Host and Co-host, with the flag on and off:
  - step 8, the free-10 block, the new dashboard, rehearsal and cancel/move;
  - covered by builder tests I re-ran: pay-via-console-zc 11, zc-flow-dashboard 17, console-cancel-move-zc 4 and zc-flow-console-round4 5;
  - plus my probes above.
- Free, unpaid, paid by console, paid by Housie (flag off) and cancelled: as above, plus the edge probes.
- Desktop and mobile: no layout change in round 4 beyond text lines. The earlier audits' nowrap pill checks still hold, because zc.css and zc-flow.css are unchanged since C.

### AI front door (first-screen margin)
- The guard exists: `ai-enablement.test.ts:50` checks that `first = full.slice(0,7000)` contains every FACTS `say`. `/start` must also be under 8,000 characters.
- Fact 10 is unchanged from live and still true.
- The two moved rules (the "ONE exception" rule and the 308 rule) now sit under "MORE RULES", after the facts. They are still in /start, and the wording is unchanged. Moving them is fail-safe: an AI that misses them only builds fewer addresses.
- **The margin is about 40 characters only with the test origin `https://tambola.test`. With the real origin it is negative** (E3).

### Tests (bun test --isolate, one file at a time)

| File | Result |
|---|---|
| web: console-cancel-move-zc-1-17-4 | 4 pass |
| web: pay-signin-console-1-17-4 | 2 pass |
| web: zc-flow-console-round4-1-17-4 | 5 pass |
| web: pay-via-console-zc-1-17-4 | 11 pass |
| web: zc-flow-dashboard | 17 pass |
| web: zc-flow-step1 | 5 pass, 1 fail ("clocks of other zones"). It **also fails on 525e9c4**, so it was already there. |
| web: tickets-three-flow | **2 pass, 7 fail at head**. On 525e9c4: 7 pass, 2 fail (different tests, different error). See E4. |
| edge: console-cancel-credit-1-17-4 | 4 pass |
| edge: console-words-ai-1-17-4 | 6 pass |
| edge: pay-via-console-remind-1-17-4 | 2 pass |
| edge: ai-enablement | 12 pass |
| edge: ai-functions-pay-1-17-4 | 1 pass |
| edge: pay-via-console | 9 pass |
| edge: occasion-menu-1-17-4 | 1 pass |
| edge: ai-go | 12 pass |
| edge: release-1-11-2 | The first run had 1 fail: A1 mailbox scan, 84.9 s, a timeout-like run. The re-run had 15 pass in 5.6 s. My worktree was outside C:\ct\h1174, so this is flaky slowness, not content. Info. |

### Rules and records
- No new tick box: the round-4 diff adds no checkbox or "tick".
- No address added; India time only.
- Rupee sign through `money()`/`rs()`. "Rs 500" appears only in a test comment.
- Price table, packs and seller details unchanged. No brand changes.
- **MANIFEST** (sha256 of LF bytes): zc-flow.js `881df099...`, zc-flow.css, confirm.js and pack.css all match.
- **Versions:**
  - package.json, the releases.json top entry, CHANGELOG `## 1.17.4 - 2026-12-05` (with "Fix round 4") and KNOWLEDGE 20 (round 4) all say 1.17.4;
  - `pages/wrangler.toml` PAY_VIA_CONSOLE = "1" (live is "0");
  - zsw cache is v50.
- KNOWLEDGE and CHANGELOG wrongly call the tickets-three-flow failures "known, not from this round" (E4).

## Findings

**E1 - Medium - the go-live gate (no revival of a console-paid cancelled game) holds only while PAY_VIA_CONSOLE is "1". Setting the flag back to "0" revives such games, and a committed test pins this.**
- **Where:** `cancel.ts:31-32`. `consolePaidGame = viaConsoleOn(env) && ...isConsolePayment`.
- **Why it matters:** `isConsolePayment` alone is already unique. GAME- ids and `via:"console"` are written only by the console bridge, never by Housie's own payments, so the flag adds no safety. It only turns the guard off.
- **Reproduction:**
  - Probe `zz-probe-e-reopen`: a console-paid game (GAME-..., pack 100) is cancelled with the flag on.
  - Then `env.PAY_VIA_CONSOLE="0"` and `POST /reopen` give **200 reopened**: `cancelled_ms` NULL, pack 100. The mail says "Your payment stays with this game, so nothing more is due."
  - The builder's own `console-cancel-credit-1-17-4.test.ts:76-84` ("flag off afterwards ... can be moved as before") asserts the 200.
- **Effect:** the console (0.4.7) will already have given the Moneypenny games credit back. "0" is the documented rollback lever: console-adapter.ts:243 says "flag off = as before", and console-origin.ts says the same. Any switch back to "0" after a console-paid cancel lets the same payment be used twice: once as Moneypenny credit, once as the revived game.
- **Should be:**
  - in `reopenGame` (and in `cancelPreview` and the summary), refuse a game that has any `isConsolePayment` payment, whatever the flag says;
  - change the test to assert 409 with the flag off too;
  - keep only the wording flag-dependent.

**E2 - Medium - new-flow dashboard: before `/api/payments/status` answers, and with no time limit if it hangs, the Organizer sees "Pay now", "Copy payment link" and the "copy the payment link and share it ... works for 7 days" print.**
- **Where:** `pack/zc-flow.js`. `dash.viaConsole` starts as `undefined` (line 758), and `viaCon()` treats undefined as "not console".
- **The order of events:**
  - line 1055 (and the pill handlers at 374 and 392) call `draw()` first, then `refreshDash()`;
  - only `refreshDash()` awaits `loadPayMode()`;
  - so the first dashboard frame is drawn with the flag-off pay block;
  - `fetch` has no timeout.
- **Reproduction (probe `zz-probe-e-slow`, unpaid published game, flag on, Organizer):**
  - status delayed 1.5 s: at 300 ms paynow=true and copypay=true, with the PAY_PRINT text; at 2.1 s the console line;
  - status that never answers: still paynow=true and copypay=true at 2.1 s and later.
- **Effect:** this is the C1 / D6 defect (untrue "share the link, works 7 days", and a copy button that meets a 410) on every first open of the default organizer screen, for one network round trip. On a slow or hung status call it stays indefinitely. Money is still safe (410, and pay.html shows the console card), so this is not High.
- **Should be:**
  - start with `dash.viaConsole = null` (unknown, so fail closed), or do not draw the pay block until `dash.payMode` has resolved;
  - give the status fetch a time limit;
  - add a test with a slow status.

**E3 - Low (made worse at /start, and inherited for the first screen) - with the production origin, the 7,000-character first screen cuts fact 10, and /start is longer than the test's 8,000 limit.**
- **Why the test passes:** the guard test uses `ORIGIN = "https://tambola.test"` (20 characters). Production serves `https://housie.corporatetambola.com` (35 characters; PUBLIC_ORIGIN is not set, so the request origin is used). The origin and the key-bearing base repeat many times in the front door.
- **Reproduction:** the same test with the real origin (probe `zz-probe-e-origin`):

  | | fact 10 ends at | margin | /start length |
  |---|---|---|---|
  | head | 7,053 | **-53** | **8,037 (> 8,000)** |
  | live 525e9c4 | 7,076 | -76 | 7,622 |

- **What changed in round 4:** it improved the cut-off by 23 characters by moving the two rules. But the CONSOLE_* sentences pushed /start over 8,000.
- **Effect:** a first-screen-only chatbot misses the end of fact 10, the Co-host/guest e-mail clause. The "about 40 characters margin" holds only in the test.
- **Should be:**
  - run the guard with the production origin (or the longest likely one);
  - shorten something above fact 10, for example drop the `WHEN_CONSOLE` repetition from facts 8 and 9 and state it once in FACT_RULES.

**E4 - Low - `tickets-three-flow.test.ts` has 7 red tests introduced by 1.17.4. The release notes call them pre-existing.**
- **At head:** 7 fail. Each fails at `made()` (`expect(state.eid.length) > 3`, received 0).
- **Cause:** the step-1 helper picks no occasion. Since 1.17.4 "nothing is picked", so Save is refused, as designed.
- **Proof:**
  - a probe copy that clicks `[data-occ="Office online party"]` before Save gives **9/9 pass** at head;
  - on live 525e9c4 the file gives 7 pass, 2 fail, with different tests and a different error (`no element [data-tix="1"]`, toBe), and those two pass at head with the fixture fix.
- **What is wrong in the records:** KNOWLEDGE 20 and CHANGELOG round 4 say these are "Known, not from this round ... on 5e302d4 too". That is true of 5e302d4, but they are not live failures; they come from this release.
- **Effect:** while the file is red, the 3-ticket flow has no working guard.
- **Should be:** update the fixture (pick an occasion) and correct the note.

**E5 - Low - fail-closed text gaps in zc.js when the status is unknown.**
- (a) **Text still shown:** with a non-OK answer (503 JSON), the screen correctly shows the try line and no pay link or button. But step 8's info text is still the flag-off version, because `consoleWords()` runs only on a definite `true`. It still says "'Copy payment link' makes a link anyone can open to pay for this game." and "your payment stays as credit for 365 days" (probe `zz-probe-e-zcslow`, json503). The About and help texts are the same.
  - **Severity:** Low. It appears only while the status is unknown, there is no button to act on, and money is safe. But it contradicts the try line on the same screen.
  - **Suggestion:** while unknown, use neutral wording (drop the copy-link and credit sentences) rather than the flag-off text.
- (b) **Hung status call:** zc.js waits for the status call before the first redraw, with no time limit. A hung call leaves the whole old console at "Loading..." (probe, hang case). This is closed but unusable. Add a time limit; after it, the existing `null` (try line) path applies.

**E6 - Low - pay.js does not check `r.ok` on `/api/payments/status`.** This applies to both the signed-out card (line 142) and the signed-in path (line 149).
- **What happens:** a JSON error answer (for example a 503 `{error}`) parses, so `viaConsole` becomes false.
  - Signed out: the flag-off line "Ask the organizer for the payment link" appears.
  - Signed in: the own Razorpay pay screen is drawn. Checkout then answers 410.
- **Severity:** low, because no money can move. But it is the same fail-open pattern that D6 fixed in zc.js and zc-flow.js.
- **Should be:** use the same `!r.ok → unknown` handling.

**E7 - Info - legacy Housie-paid games and Housie credit with the flag on.**
- **What happens with the flag on:**
  - a game paid through Housie's own checkout (`pay_...`, amount > 0) that is cancelled still makes Housie credit;
  - its mail says "Use it for your next game" (credit.ts:169 also says "Use my credit");
  - the screen shows the Moneypenny sentence (creditWords "cancelled");
  - but `/pay-with-credit` answers 410, and `creditTick` (lapse mails) is off.
- **Who it affects:** a read-only count on live D1 today shows **0 active credits, 0 future live-paid games, 2 live paid payments in total, and 0 console payments**. So nobody is affected now.
- **What to do:**
  - make sure no own-checkout payment lands between now and the switch to "1";
  - or decide the wording for legacy credit;
  - re-check the count just before deploy.

**E8 - Info - kind-words rule: "We could not check how this game is paid. Please try again in a moment."**
- It is polite and true, with no blame and no "We do not".
- It is still a plain failure line. A warmer form in the house tone would be, for example: "We are still checking how this game is paid. Please try again in a moment."
- This is for the owner's taste. It is not a defect.

**E9 - Info.**
- `apps/edge/wrangler.toml` does not write PAY_VIA_CONSOLE. If that standalone worker were ever deployed:
  - `payOff()` would be false, so the console could mark payments;
  - `viaConsoleOn()` would also be false, so there would be no reopen guard.
  - Only `pages/wrangler.toml` (the live Pages Functions) matters today. Fixing E1 also removes this.
- Carried over from earlier audits:
  - C6: the "Employee and their family online party" wording;
  - C8 / K5: the pre-existing Co-host consent tick box;
  - A F10: the quick-make screen;
  - the zc-flow-step1 "other zones" failure, which also fails on live.
- `release-1-11-2` A1 is a one-off slow run (see Tests).

## What has to change for a PASS
1. **E1:** refuse reopen and move for any game with a console payment (GAME- or `via:"console"`), whatever the flag says. Change `console-cancel-credit` "flag off afterwards" to expect 409.
2. **E2:** the new dashboard must draw no Pay now, Copy payment link or PAY_PRINT before the status is known. Start as unknown (null), or wait for `loadPayMode`. Give the status call a time limit, and add a slow-status test.
3. Recommended, not blocking:
   - E3: run the front-door guard with the production origin, and trim;
   - E4: fix the tickets-three-flow fixture, and correct the KNOWLEDGE/CHANGELOG note;
   - E5 and E6: neutral words while unknown, a time limit in zc.js, and `r.ok` in pay.js;
   - E7: re-count legacy credit before deploy.

AUDIT: FAIL
