# Console 0.4.12 (clubbed with 0.4.11): independent audit A (6 Dec 2026)
Verdict: **PASS**, with 1 medium finding (M1, display claim not true on real data) and 4 low findings. None moves money or breaks Pay.
PR https://github.com/FChecklist/corporate-console/pull/24, branch release/0.4.12, exact head 21aebdc8fdbc9ef09304e1bea742eaf2d4ff400f (verified with git rev-parse HEAD in a fresh clone, core.autocrlf false set before checkout).
Where it ran: this laptop, C:\ct\aud-console-a0412 (RAM about 0.5 GB free, so the partner laptop was not needed; one file at a time). bun install --frozen-lockfile clean. No deploy, no payment, no Vercel.
Scope read in full: the whole non-test delta vs 61187d2 (create.js, nextgame.js new, mygames.js, home.js, billing.js, ui.js, steps.js, errors.js, api.js, auth-core.ts, app.css, en.json, sw.js). Mutation files and tests read as needed. 0.4.11 itself was already audited PASS at 61187d2; I checked only that its Pay path is intact.

## Tests (one file at a time, bun test --isolate)
- 89 files, 1539 pass, 0 fail. One file (tests/cancel-credit.test.ts, H1) timed out at 5 s while the laptop was loaded; run alone it is 14 pass / 0 fail, 3.2 s. It is a 0.4.12-untouched test (flaky under load, not a finding about the release).

## Falsification
- The 7 c0411-* and the 39 c0412-* mutations of the repo (tools/falsify-run.mjs, clean copy of the commit, bun.exe put on PATH): **45 of 46 caught**. The 46th, `c0412-home-next-no-pay`, is "MUTATION NOT APPLICABLE": its find text (`if (mine && (st === "pending" || st === "overdue")) btns.push`) occurs 0 times in nextgame.js because the real line has `{ btns.push`. So that mutation is stale (L1). I re-ran the intent with a corrected find (my x9): CAUGHT.
- My own 9 mutations (store outside the repo, C:\ct\a0412-mut), all run against tests/release-0-4-12.test.ts only:
  - x1 next game = furthest instead of nearest: CAUGHT
  - x3 server /auth/begin accepts any non-empty game id (unknown game): CAUGHT
  - x4 credit ignores its own currency word: CAUGHT
  - x5 Home "To do" repeats the next game: CAUGHT
  - x6 "Live now" word removed: CAUGHT
  - x7 api.startNew drops the unknown-game check: CAUGHT
  - x8 live game no longer first: CAUGHT
  - x9 big card loses Pay when payment waits (fixed text of the stale mutation): CAUGHT
  - x2 `not_started` removed from the "completed" set: **NOT CAUGHT** by release-0-4-12; no other test notices either (status-matrix passes). See L2.
- Tree restored after every run: `git status --porcelain` empty at the end.

## Spec walk
1. Create: radio cards, order Housie, Bingo, Lucky Draw, nothing preselected (also with #/create/<id>, which only marks the card and focuses its radio), Continue and free button disabled until a choice, fieldset role=radiogroup aria-required, kind line "Please choose a game to go on." plus focus on the first radio when forced, banner "Seven steps to run your game" (choose stage only; other screens keep six). Server: POST /auth/begin requires a session, is rate limited, refuses empty/unknown game with 400 choose_game; api.startNew asks it and also refuses a missing game itself; existing-game opens use handoff and never touch it. Game screens untouched. PASS.
2. My games: chips All | Next and Current | Completed | Draft; "Your next game" big card first (live first, else nearest, never an unanswered invitation); Other coming-up, Drafts, Completed collapsed in a details; slim cards with Details; "Open control room" on the big card and every slim live/upcoming card, "Open" on drafts. Status word table covers every rowStatus value (no wrong fallback). PASS.
3. Home: next-game card, "To do" max 3, big "Create a new game". PASS (see L3).
4. Billing: To pay rows with status word, Pay (same tab, ui.js payGame -> location.assign, unchanged from 0.4.11), "Copy Payment Link" in Details, paid list collapsed. PASS.
5. "copy payment link" text beside Pay on Home, My games (slim card) and Billing, and on the big card: all go through copyPayLink -> api.payLink with the saved currency, WeakSet double-tap guard keyed on the row object, toast, and the manual box when the clipboard is blocked (copyText). PASS.
6. Credit currency: see M1.
7. sw.js CACHE = console-shell-v4. PASS. No razorpay in CSP/_headers, no new "USD" shown to a person (only the internal code), no GST text, prices untouched, no address, no inline style or innerHTML in the new files, console voice kept.

## Findings
- **M1 (medium, display only): the credit is NOT shown "in its own currency" on real data.** `creditShown` reads `credit.currency`, and api.js passes that word through, but the console server never sends one: `creditView` in functions/_lib/cancel-credit.ts builds `credit = { credits, usd, inrMinor }` from Moneypenny's balance and quote, and pay_refund (migrations/0005) stores no currency. So in production `mc.currency` is always undefined and the figure follows the page's INR/US$ switch (session value), else rupees. A person who paid in US$ and never touched the switch sees rupees; the new sentence "A credit comes back in the same currency you paid in" then sits next to a figure that may not be that currency. The tests pass only because they hand the mock a `currency` field the server never produces. Money is not wrong (one balance, two Moneypenny quotes) but the claim in CHANGELOG ("shown in its own currency") is not true end to end. Fix later: have creditView/pay_refund carry the paid currency, or soften the line. I do not treat this as a blocker for a UI-only release, but it must not be described as done and Proven.
- **L1:** `c0412-home-next-no-pay` is a stale mutation (0 matches), so one claimed proof does not run. Corrected find given above.
- **L2:** nothing tests that a `not_started` game is grouped as Completed. If it were dropped from the set, such a game would sit under "Other coming-up" with "Open control room" and the word "Payment waiting" (rowStatus gives overdue). Current code is right; the test is missing.
- **L3:** Home silently drops what is beyond 3 "To do" items (no "see all" line), and the old "Playing now" list is gone, so a second live game shows nowhere on Home (still in My games). Spec says max 3 and one next card, so this is as specified, but a person with two live games may not see the second from Home.
- **L4:** completed games are one line (date, game, name, View report/Open) with no Details fold-out, although the code comment says details wait inside Details. Role, Game ID and "Make a copy" / "See what players see" are no longer on that row. "Make a copy" is still reachable through "Start from an earlier game" (#/create/from), so no function is lost, but it is a small functional move away from "UI only". Also the copy "Press Create to start your first game" in the empty My games state still says "Create" while the nav now says "Create New".

## Gaps hunted, results
- Mandatory-choice bypass: direct URL (#/create/<id>) ticks nothing; Enter/forced submit with nothing chosen shows the kind line and focuses the group; arrow keys select natively and enable Continue; browser back after the hand-over returns to a freshly built page (elements are created by script, nothing is restored). A disabled submit button means real users cannot press it at all, which is the point; the kind line is only for forced/assistive submits, as the spec words it. Note: /auth/begin is an advisory check, not the only door; the game account is really made by the signed assertion path (/auth/assert with `em`/create), which does not require /auth/begin. Spec asked exactly for begin, so not a fail, but "server refuses" is true only for that route.
- Next-game order: live first (earliest start among live), else nearest future, undated last, late unpaid game still chosen if nothing is ahead, none -> no card and no error. Ties keep list order (stable sort). Empty states for no games, nothing in a filter, and failed games are kept.
- Pay/handoff: payGame/openGameOnce unchanged; Pay is the same tab; c0411-* all caught.
- Accessibility: fieldset/legend with aria-labelledby, radio inputs visible 26 px, focus ring on the card, error is role=alert, details/summary 44 px, forced-colors rule. The small "copy payment link" text is 13 px with a 24 px target: meets WCAG 2.2 minimum, but is small on a phone.
- Phone layout: one card per row under 600 px, buttons wrap; I read the CSS, I did not render it on a phone.
- Stale cache: sw v4 drops v3; network-first from 0.4.10 stays.

## Verdict
CONSOLE0412-A PASS
