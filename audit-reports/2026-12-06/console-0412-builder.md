# Console 0.4.12 builder report (6 Dec 2026)

- Repo FChecklist/corporate-console, folder C:\ct\b-console-0412. Branch release/0.4.12, cut from release/0.4.11 (61187d2, PR 23). Clubbing: a NEW PR (24) against PR 23's base (claude/master-console-complete-882589); the branch contains the 0.4.11 commits, so one deploy at version 0.4.12 carries both. Nothing deployed or merged.
- Head: 54ad95cd4ee8363efa6cc50f56689fdf0382ae82. PR: https://github.com/FChecklist/corporate-console/pull/24
- Built: Create step 1 radio cards (order Housie, Bingo, Lucky Draw; logos are copies of the Games bar badges as public/icons/game-*.svg, no new art; none missing); nothing preselected; Continue/free off until chosen; kind line + focus; aria radiogroup/required; server POST /auth/begin refuses no/unknown game (400 choose_game). Seven-step banner on Create only; game screens untouched. My games / Home / Billing slim pattern (Your next game, Details, Open control room, completed collapsed, filter chips All / Next and Current / Completed / Draft); "Copy Payment Link" button and small "copy payment link" beside every Pay (same POST /pay/link path, double-tap guard, currency kept, clipboard fallback); Pay double-tap test; credit in own currency + same-currency sentence; sw.js cache console-shell-v4 and stale v2 comment fixed. Games bar ?v= not bumped (bar unchanged; build stamps ?v=commit anyway). Billing Pay stays on the 0.4.11 payment page in the same tab (owner decision).
- Notes: "View report" opens the game's own results page via the existing hand-over (the console has no report download); cancelled / not-started games show "Open". "Start from an earlier game" keeps six-step wording. Home's three doors were replaced by Your next game, To do (max 3) and one big Create button.
- Tests: full suite one file at a time, 89 files, 1540 pass 0 fail (run before the last added test; tests/release-0-4-12.test.ts is 23 pass).
- Mutations (repo "."): 449 run. 421 caught. 28 not caught, identical at 0.4.11 (checked on a clean 61187d2 copy: stale not-applicable, baseline-red dist/secrets/stamp/runbook, flow-pack-idkind-not-saved), so not caused by this release. 39 new c0412-* all caught; 9 older mutations re-pointed at the new Create/Home code and caught. 33 mutations aimed at other repos (bingo-* etc.) not run here.
- Not done / open: live overlay payment window (owner chose same tab); the four sites' start buttons (later); game screens still count 1 to 6.

## Fix round (audit A/B findings)
- Old words "Copy link for finance" removed from public/ comments, CHANGELOG, KNOWLEDGE, releases.json (0.4.11 note); test no longer requires them.
- Create hint now "Choose one game to go on."
- Credit: real server sends only {credits, usd, inrMinor}, no currency word. Removed the invented currency; the credit shows rupees with US$ beside it, sentence now "The amount is shown in rupees and in US$." Test mock matches the real shape; CHANGELOG corrected; known limits (3-item To do, completed one-liner) listed.
- not_started is no longer grouped as Completed (groupOf); test G1 + mutation c0412-notstarted-completed; screens.test updated.
- c0412-home-next-no-pay applies and is caught.
- Results: full suite 89 files, 1542 pass / 0 fail; c0411+c0412 mutations 47 of 47 caught.
- Branch release/0.4.12, head 46d79d17212acbdc83b88f7244385ac311056848, PR 24.
