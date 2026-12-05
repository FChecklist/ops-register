AUDIT: FAIL

# Housie (Corporate Tambola) 1.17.4 - independent audit B

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **b6a1db1** (fix round e192cd6 + paid-path fold-in b6a1db1). Compared with 525e9c4 (1.17.3, live).
- Auditor: independent (not the builder, not auditor A). Own worktree C:\ct\h1174-audB (detached at b6a1db1), node_modules junctions to C:\ct\h1172, removed at the end. Nothing in C:\ct\h1174 was edited, committed or pushed.
- Method: read audit A, the fix diff (6118309..e192cd6), the paid-path diff (e192cd6..b6a1db1) and the code around it (saveStepWork, startOf, brandCheck, qKey/qClear/qMark/qWhy/goBad/serverTag, zc-flow step 1, pay.js, pay.ts status, console-adapter payInfo/markPaid, payViaConsoleBlock, zc.js step 8). Probe tests written only in my worktree (zz-audB-zc, zz-audB-flow, zz-audB-pay, zz-audB-freeflag1), run through apps/web/test/harness.ts (function) and a happy-dom page for zc-flow (logic). Free RAM checked before every run (lowest seen 646,056 KB).

## Verdict in one line
The release content 1 (occasions) and 2 (question marks) is right: every audit A finding is fixed and my own permutation probes found no wrong, missing or false mark. It fails on two things outside the marks: a **new test regression** (B1) and the **paid path switched on while the console page still offers three ways to pay that now dead-end, with words that are no longer true** (B2).

## Checks table

| # | Area / role / step | Combinations | Result |
|---|---|---|---|
| C1 | Org + Host / 1 | occasion, day, time all empty (the "like this one" state): Save | OK: 3 marks (occ, day, time), "3 to recheck", focus on the occasion chip, no "Saved.", no duplicate ids; each fix lowers the count 3->2->1->0 at once, typing keeps focus in the date box |
| C2 | Org + Host / 1 | right answers, Save; reopen; Save twice unchanged; change occasion unsaved | OK: Completed on the saved answers; same after a second Save; occasion Completed goes on an unsaved change, the others stay; name saved on the server |
| C3 | Org + Host / 1 | Others + blank / spaces-only name | OK: refused on the name ("Please type a name for your game."), focus in the name box, nothing saved, old "no name yet" note gone; picking a listed occasion clears the cross and saves |
| C4 | Org + Host / 1 | server 409, 500, then 400 about the name | OK: 409/500 message only, no cross, no Completed on the unsaved answers; 400 marks the name; typing clears it; then saves |
| C5 | Org + Host / 1 | older names "Diwali party", "Team party", "Annual day 2026" | OK: Others on, name in the box, re-save keeps the name; game named exactly "Other" keeps its name (builder test, re-run) |
| C6 | Org + Host / 1 | time passed today, then tap Tomorrow | cross stays on time until Save (another answer changed, not the time); next Save passes - per the written rule (Info I1) |
| C7 | Org / 1 | past date, 45 days ahead, empty typed date/time | OK (builder tests re-run: F1/F3/F4 cases) |
| C8 | Org / 2 | own number "", "abc", "-5", "12.5", "10001", "0" | OK: each refused on "How many people at most?" (visible), nothing saved, no duplicate ids; "180" clears at once and saves |
| C9 | Org / 2 | invites on, no kind of guest; then invites off | OK: cats marked, focus on a cats chip; switching invites off clears it; Save passes |
| C10 | Org / 2 | paid pack 100, chip 500 | OK (builder test): mark visible on the size question, focus on the chosen chip |
| C11 | Org / 3 | no prize ticked; tick one; bundle; "Choose myself" | OK: mark on "Tick the prizes", never on "How many winners?"; ticking clears; "Choose myself" (nothing ticked) clears the cross, next Save refuses again (Info I2) |
| C12 | Org / 4 | vimeo link as YouTube; http link; 1 letter; 5 s; openings 180 s; 4 things during the game | OK: each marks that moment (mid.0 / opN / midN), focus in the box to fix; the right link clears at once; good Save no cross |
| C13 | Org / cross-step | cross on step 1, good Save of step 2 | OK: step 1 keeps its cross and "1 to recheck", step 2 Completed; an unsaved chip change removes that Completed |
| C14 | Org / clone | cross on game A, then "Create a new game like this one", Save step 1 on the new game | OK: no cross from A; day and time marked, "2 to recheck" |
| C15 | Org / game change | cross on A, back, open B | OK (builder F5 test re-run) |
| C16 | Co-host | open the console for the game | OK: no organizer marks, no Save in steps 1-4, no errors |
| C17 | zc-flow / 1 | empty; Others; spaces name; listed after Others; 45 days; past; bad zone; 409; 400 name; good Save; Save twice; zone changed | OK: marks on occ/when, heading "N to recheck", focus to the wrong control, nothing sent while wrong, 409 no mark, 400 name marks occ, Completed only after a real save and only while unchanged, ids unique. Focus note I3 |
| C18 | AI link | menu, old keys | OK: "Others (you can name it)" for `other`; old keys accepted (edge tests pass) |
| C19 | Paid / API | /api/payments/status with the real wrangler.toml vars | OK: `viaConsole: true`, `consoleOrigin: https://console.corporatetambola.com` |
| C20 | Paid / pay.html | draft/unpaid/demo with flag 1 | OK: "Payment for this game is made in your console" + "Open my console", no Pay button; flag 0 = old screen |
| C21 | Paid / server | pay twice, wrong size, stranger, cancelled, unsigned / forged / reused / wrong-act notice, old routes | OK: pay-via-console.test.ts 9/9 - second payment refused, same order id is a safe repeat, every bad assertion 401, old pay/credit/proforma/paylink routes 410, no Razorpay call |
| C22 | Free game with flag 1 | console hand-off -> free game made, published, joined, not held at start | OK (console-free-path run with PAY_VIA_CONSOLE "1") |
| C23 | Paid / console page step 8 (zc.js) with flag 1 | what the organizer, Host, Co-host see | **FAIL (B2)**: "Copy payment link", "Use my credit" and "a Host or a Co-host can pay" all dead-end |
| C24 | Wording | added lines | "free" only in "Free up to 10 people"; no address, no Rs, no tick boxes added; dark-mode line #F4B6BF |
| C25 | Version | package.json, releases.json, CHANGELOG, KNOWLEDGE 20, README row | all 1.17.4; releases.json still "time set at deploy" / "this release" (fill at deploy) |
| C26 | Pack MANIFEST | zc-flow.js / zc-flow.css hashes | match the committed (LF) files; "local" note present |
| C27 | Shipped-file scan | no-internal-notes.test.ts | **FAIL (B1)** |

## Existing tests (bun test --isolate, a few files at a time)

| Files | Result |
|---|---|
| question-marks-1-17-4-r1, question-marks-1-17-4, zc-flow-marks-1-17-4 | 23 pass, 0 fail |
| idiotproof-steps-1-2, idiotproof-steps-3-4, zc-flow-step1, zc-flow-step2, zc-flow-scenarios, idiotproof-console-frame | 54 pass, 1 fail = known "the same moment is shown on the clocks of other zones" (audit A's 4 regressions are gone) |
| console-free-path, pay-persist, pay-country, edge occasion-menu-1-17-4, edge ai-go | 38 pass, 0 fail |
| edge pay-via-console, console-audit-fixes, edge ai-enablement, edge release-1-11-2 | 42 pass, 2 fail = known "public Trust page and llms.txt" and "owner's mailbox name" (16.3 s, load timeout) |
| wording-guard, no-internal-notes, cache-versioning, version-stamp, pwa, wp01-wording | 36 pass, **1 fail = B1 (new)** |
| pages.test.ts | 143 pass, 0 fail |
| my probes (zz-audB-*) | zc.js 17 tests (Org + Host step 1 x5 each, steps 2-4, cross-step, clone, Co-host), zc-flow 1 matrix, pay step 1, free path with flag 1 x2: all observed as described above |

## Findings

**B1 - High - new test regression: a shipped file carries an internal note.** `apps/web/public/zc-flow-game.js:10` (added in e192cd6): the comment says "...Housie's own occasions, in the owner's order." `apps/web/test/no-internal-notes.test.ts` ("no file of the website or the Pages functions matches") fails with `apps\web\public\zc-flow-game.js: owner's order`; the same file on 525e9c4 has no such line (`git show 525e9c4:apps/web/public/zc-flow-game.js | grep -c owner` = 0). The guard's pattern `owner'?s?\s+(...|order|...)` exists so that notes like this never reach a page a visitor can open (zc-flow-game.js is served as-is). Should be: reword the comment (for example "in the order given on 5 Dec 2026"), and the test passes. Proof: run above.

**B2 - High - paid path: the console page still offers three ways to pay that the flag now shuts, and says they work.** With PAY_VIA_CONSOLE = "1" (b6a1db1) the game's own pay link, credit and pay routes answer 410 (`console-adapter.ts:245-248`), and the console accepts a payment only from the Organizer's own e-mail (`console-adapter.ts:165-167`, `organizer_email` lookup: a Host or Co-host is `owner: false`). pay.html was updated (`pay.js:52`), but the console page (zc.js) was not. Probe zz-audB-pay (flag 1, published unpaid game, step 8):
- Step 8 shows **"Copy payment link"** (`zc.js:590`) with the line '"Copy payment link" makes a link anyone can open to pay for this game'; the guide says "Anyone can pay with the payment link" (`zc.js:316`). Tapping it gives only "Payments for this game are made in your console." (`zc.js:2232-2233`, 410). A link sent earlier opens paylink.html, which now shows the same refusal.
- **"Use my credit"** (`zc.js:1067-1072`, shown when the account has credit) calls `/pay-with-credit`, which is now 410; credit kept from a cancelled paid game ("your payment stays as credit ... 365 days", `zc.js:1302`) can no longer be used here, and nothing on the page says where it can be.
- The page says **"One payment is enough, from the Organizer, a Host or a Co-host"** (`zc.js:945`), "Who pays? Any one of the Organizer, a Host or a Co-host" (`zc.js:1291`), step 8 help "The Organizer, a Host or a Co-host can pay" (`zc.js:1365`), and the Co-host's own Payment step "Pay once, from any one of you" with a Pay button (`zc.js:1285`). A Host or Co-host who taps Pay lands on "Payment for this game is made in your console ... Open my console", but the console refuses them as not the owner. In live 1.17.3 (flag "0", old routes open) these three ways worked; in 1.17.4 they are a dead end with words that are not true.
- Money stays safe (no double charge, no unsigned "paid", no Razorpay call - C21). This is a truth and journey regression on the paid path the release switches on, and the builder's own test sets the standard ("no Pay button that only meets a 410", `console-free-path.test.ts:158`).
- Should be: when `/api/payments/status` says `viaConsole`, the console page hides "Copy payment link" and "Use my credit", and the pay words say the Organizer pays in the console (Hosts and Co-hosts: ask the Organizer); or the owner decides in writing that Hosts/Co-hosts/credit are out of scope for now and the words are changed to match.

**B3 - Low - credit promise with console payments not shown to be kept here.** `cancel.ts:155` turns a paid game's payments into credit, but a console payment is recorded with amount 0 (`pay-via-console.test.ts:59`), so cancelling a console-paid game makes no usable credit in this game; the words "your payment stays as credit for your next game, valid for 365 days" (`zc.js:1116`, `:1302`, cancel panel) depend on the console/Moneypenny doing it. Not checked across repos; flag for the console side.

**I1 - Info - a fixed problem can keep its cross until Save.** A passed time today marks "time"; tapping Tomorrow (the day question) fixes the problem but leaves the time cross and "1 to recheck" until the next Save (which then passes). This follows the written rule (the cross clears when THAT answer changes) and never blocks a save.

**I2 - Info - "Choose myself" clears the prizes cross with nothing ticked.** Any bundle change clears "Tick at least one prize."; with "Choose myself" nothing is ticked, so the cross goes and comes back on the next Save. Never saves silently.

**I3 - Low - zc-flow focus on a date too far.** For "A game can start at most 30 days from today." the keyboard goes to the time list (`pack/zc-flow.js:451`: date box only when the date is empty), though the date is what to change.

**I4 - Info (carried from audit A F10, accepted by the builder)** - quick-make screen (`?quickform=1`, no link leads there) keeps one error box. `/api/payments/status` also still reports `freeCap: 100` (the old free-launch figure, `freeLaunch: false`); not shown to anyone.

## Audit A findings: fixed / not fixed

| A | What | Status on b6a1db1 | Proof |
|---|---|---|---|
| F0 | 4 test regressions (idiotproof 1-2 x3, 3-4 x1) | Fixed | 6-file run: only the known clock test fails |
| F1 | startOf / brandCheck / server 400 with no question | Fixed | C1, C7, C12, C4; r1 tests |
| F2 | prizes refusal on no question / wrong question / not clearing | Fixed | C11; r1 HS test; idiotproof 3-4 passes |
| F2b | paid-size mark inside a hidden box | Fixed | C10 |
| F3 | typed date/time not clearing | Fixed | C1 (typing clears at once, focus kept); r1 FAR/TIME tests |
| F3b | zc-flow false Completed | Fixed | C17; zc-flow-marks tests |
| F4 | past date marks time | Fixed | r1 PAST test, QM-PAST test |
| F5 | crosses follow into another game | Fixed (`S.bad = {}` at every game change, incl. clone) | C14, C15 |
| F6 | cross stays while typing (zc.js and zc-flow) | Fixed | C1, C8, C17 |
| F7 | focus lost after a failed Save | Fixed (zc.js after the last redraw; zc-flow goBad) | C1, C9, C17 |
| F8 | duplicate ids | Fixed | no duplicate ids in C1, C8, C11, C17 |
| F9 | Others with no name saved silently; game "Other" loses its name | Fixed | C3, C5 |
| F10 | quick-make screen | Not changed (accepted, Low) | - |
| F11 | zc-flow heading count | Fixed | C17 |
| F12 | AI link "Corporate event" label | Fixed (menu label only; saved name/code unchanged) | C18 |

## What has to change for a PASS
1. B1: reword the comment in `apps/web/public/zc-flow-game.js:10` so no-internal-notes passes.
2. B2: with `viaConsole`, hide "Copy payment link" and "Use my credit" on the console page and make the pay words say who can pay now (or record an owner decision that keeps them and change the words). Add a test like the pay.html one for the console page's step 8.
