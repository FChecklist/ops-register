# Corporate Lucky Draw 1.6.1: question marks, second independent audit (auditor G), commit 89bc424

- Repo FChecklist/corporate-luckydraw, worktree `C:\ct\ldqm`, branch luckydraw-question-marks, head **89bc424913d5dc0385aa76d0bd3ee0bdff42396e**. Base feat/luckydraw-on-engine-2026-10-31 at d747ee4 (1.6.0). Six commits: 53da43b, 89b0689, 435d8f6, c27ee9b, 1b0107d, 89bc424.
- Auditor G is neither the builder nor an earlier auditor. F was read only after all of G's own checks were done (see the end). Nothing was edited, committed or pushed, and nothing was deployed. Throwaway probes `apps/web/test/zz-probe-g.test.ts` and `zz-probe-g2.test.ts` were deleted afterwards. `git status` is clean.
- Free RAM was 0.50 to 0.95 GB. Every test file was run alone with `bun test --isolate <file>`.

## What was checked (approach: the whole diff and the server's own rules, not a replay page by page)

1. **The whole diff d747ee4..89bc424, all 34 files.**
   - `zc.js` (+183): marks, `failSave`/`qSaved`/`keptOf`/`qDone`/`qField`/`qReason`, the checks the page runs before Save, and the colour row.
   - `zc.css` (+9).
   - `worker.ts`: the two Co-host K5 gate messages and the mobile-number line.
   - Tests: `consent.test.ts`, `cups-same-amounts.test.ts` and the new `question-marks.test.ts`.
   - 22 page footers plus `site-shell.gen.ts`: only "Version 1.6.0, released 2 Dec 2026" changes to "Version 1.6.1, released 5 Dec 2026". The India-only legal line is unchanged and there is no address.
   - Version records: `version.json`, `package.json`, `CHANGELOG.md`, `releases.json` and `docs/KNOWLEDGE.md` all say 1.6.1, 2026-12-05, with the same title.
2. **The server's checks compared with what the page says.** G listed every refusal message the server can send to the six steps:
   - settings route `worker.ts:2200-2243`;
   - `validateCfg` for name, brand and opening (`packages/beacon/src/config.ts:234-260`);
   - drawset `checkDrawSettings` (`draw.ts:34-44`);
   - publish email and mobile.

   G then traced each message through `qField`:
   - Messages that map to a question: "Pick a start time in the future." and "Pick the day and time…" go to day or time. TOO_FAR and AFTER_PAID_WINDOW go to day. "Please enter the number of people…", "demo game is for up to", "pack allows up to" and "people already on the list" go to the size question. "A draw can have up to 1000 winners." and "more winners than the number of people" go to winners. "more prizes than winners" goes to prizes, because the prize check runs before the winner check. "The brand name is 1 to 40" goes to the brand name, and "short message or title" to the message. Email and mobile go to their own questions.
   - Messages that map to no question show only the top alert, which is correct: "Check the details.", "already started", "You already have people listed…" and K1 consent.
   - `keptOf` reads the same fields the server stores: `limit=e.cap`, `draw.winners/mode/prizes`, `drawMs=roundMs(drawRound)`, `brand`, `opening[0].title` and `name`. `roundOf` rounds up to a 3-second round, so a typed HH:MM always reads back as the same minute. The page rejects a line of prize signs alone because the server's `cleanPrize` would store it as "". The brand cleaner also removes `" ' & \`, and the note handles that.
3. **Probes as Organizer, Host and Co-host.** All used the real zc.js and control.js against the real Worker in the happy-dom harness.
   - **G2, Publish:**
     - Mobile "98765" gets a cross on Mobile, the line "Please confirm a valid mobile number. That is too short for a mobile number.", and the cursor in `f-phone`.
     - A bad e-mail gets a cross on E-mail, and the mobile cross goes away.
     - Fixing both publishes ("Published. Pay before the draw so it can happen.").
     - K1 shows 0 tick boxes. There were no JS errors.
   - **G6, mobile wording through the API, 9 inputs** (`+1 234 567 89`, empty, `abc`, 16 digits, a non-Indian landline and others): no reply contains "undefined". The worker.ts fix holds.
   - **G3, winners and prizes:**
     - Winners 1001 gets a cross with "A draw can have up to 1000 winners."
     - Two prizes with 1 winner gets a cross on Prizes.
     - Lowering the size to 10 with 50 winners gets a cross on Winners, and step 4 opens. The size save itself went through (a partial save), and no false Completed appears.
     - No JS errors.
   - **G4, a past date:** cross on Date, "Pick a start time in the future.", cursor in `f-day`.
   - **G5, Host link on a draft:** the steps show and the role label says "Host". A refused Save (200 winners) gets the cross. A corrected Save goes through ("Saved."). No JS errors.
   - **G5, Co-host before accepting:** the new words show with no "tick" and no "undefined". After accepting (K5 recorded), zc.html shows "A Co-host can invite people and pay. Ask the Organizer or a Host for anything else." This was already the behaviour at 1.6.0. See L1.
   - **G1, demo name:** a demo is published at once and opens the game-day view, not the steps, so the "Demo: " prefix the server adds never reaches the note. The note text cannot be wrong for a demo.
4. **Keyboard and focus.**
   - After a refusal, the page scrolls to the question and puts the cursor in it: the input for text, the first chip button for mode, the name field or a colour button for the colour row. Probes G2 and G4 checked this, along with the suite.
   - Marks are spans that cannot take focus. The ✓/✗ signs are `aria-hidden` and the words are always shown.
   - A wrong field gets `aria-invalid` and `aria-describedby`.
   - A cross clears on `input`/`change` without redrawing, so typing is not interrupted.
5. **Mobile widths.** Checked by reading the CSS only. With 0.5-0.9 GB free, a real browser was not run.
   - `.zc-lblrow` is a flex row that wraps. The badge is `white-space:nowrap` with `margin-left:auto`, so on a narrow screen it moves under the label and does not overflow.
   - The "N to recheck" chip in the step bar is nowrap inside the existing chips container, which already wraps.
   - Contrast: white on #0B2F6B is about 12:1 and white on #7A1F2B about 10:1. Maroon lines are 13 px.
6. **Owner rules in the added lines.**
   - No tick box or "Please tick": the only "tick box" in added lines is the comment that says there is none.
   - No address; the footers still say India only.
   - No price, refund or seller text changed, and there is no money text in the diff (Rs-pattern counts in edge source are the same at base and head).
   - Step 5 "There are no breaks in a Lucky Draw…" and the brand texts are unchanged.
7. **Regression, one file at a time.**
   - Web:
     - Passed: question-marks 33/33, version-stamp 4/4, version-standard 3/3, cups-same-amounts 11/11, wording-guard 8/8, mark139 48/48, no-address 4/4, console-tab-key 2/2, console-voice 5/5, stop-control 1/1, partner-notice 3/3, demo-pages 2/2, games-standard-1-6-0 17/17, brand-site 33/33, consent-pages 2/2.
     - With one failure each: customer-text-1-6-0 12/13 and id-invite-pages 11/12 (see Info).
   - Edge:
     - Passed: consent 23/23, releases 2/2, draw-fairness 14/14, draw-tail 3/3, draw-frozen-guards 12/12, roles 16/16, branding 30/30, demo-game 9/9, publish-mail-owed 2/2, legal 3/3, only12 4/4, clone 11/11, reopen 18/18, hostlink 3/3, cancel 27/27, console-paid 25/25, payfirst 26/26, worker 110/110, privacy-line 7/7, terms 13/13.
     - With one failure each: rupee-sign 1/2 and you-voice 4/5 (see Info).
   - Publishing, the draw, claims/cancel, reopen, clone, roles, branding and payment all pass. Nothing outside the marks feature regressed.

## Findings

No High or Medium.

- **L1 (Low): the Co-host start-up words promise something zc.html does not do and do not say how to accept.** "Welcome! Your Co-host role just needs to be accepted first. Once it is, this page opens for you." zc.html has no accept control.
  - Accepting happens through `POST /api/org/role/accept`, which zc.html never calls.
  - After accepting, zc.html still does not open for a Co-host: it shows the deny line. "Loading…" stays under both messages.
  - This is less harsh than 1.6.0's "Please tick the box to continue." (there was no box), and the same words are true on the Co-host's own pages (people list, pay link).
  - Reproduce: create a Co-host for a draft, then open `/zc.html?e=<id>` with its key, before and after K5. Optional fix: say where the role is accepted, and drop "Loading…" when an error is shown.
- **L2 (Low, pre-existing pattern, also noted by others):** each "Please recheck" line has `role="alert"` and is rebuilt on every repaint. A screen reader may announce it again on unrelated clicks, such as changing step. The chip groups carry `role="group"` with no accessible name.
- **L3 (Low, by design):** after a refused Publish or Save that had already saved some answers, those newly saved answers show no Completed until the next good Save. It is never a false Completed. G5/G3 saw this with the size question.

## Info (not counted)

These four failures are in files this release does not touch. They are not caused by 1.6.1.
- `you-voice` "what the server tells organizers and Hosts": it scans mails/pay/people/cancel/credit/hostsetup/lifecycle.ts, none of which changed.
- `rupee-sign` "no … server message writes an amount as Rs": the Rs-pattern match counts in worker/pay/payfirst/ledgerc.ts are the same at d747ee4 and 89bc424.
- `customer-text-1-6-0` "brochure source": the brochure sha256 does not match. `brochure-print.html` did not change.
- `id-invite-pages` "Log in …": the regex expects `\n`, but this worktree checks files out with CRLF (`core.autocrlf=true`). `site.js` did not change.

## After the checks: comparison with F

F reached PASS with no High or Medium. G agrees. G's L2 and L3 match F's Info items 2 and 4. L1 (Co-host words and page state on zc.html) is a new Low that F did not raise.

AUDIT: PASS
