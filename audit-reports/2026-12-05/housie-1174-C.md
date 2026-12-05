# Housie (Corporate Tambola) 1.17.4 - independent audit C

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **00ba211** (fix round 2 after audit B). Base origin/master 525e9c4 (1.17.3).
- Auditor: independent (not the builder, not auditor A or B). Worked read-only in C:\ct\h1174. Nothing edited in product code, nothing committed, nothing pushed, no deploy. node_modules / junctions untouched.
- Probe files `apps/web/test/zz-probe-c-pay.test.ts` and `zz-probe-c-marks.test.ts` were written, run, and deleted; `git status` is clean again at 00ba211.
- Free RAM checked before each run (0.53 GB at the start, 0.80-1.18 GB during runs). One test file at a time, `bun test --isolate <file>`.

## Verdict in one line
Occasions and the question marks are right. All of audit B's findings are fixed in the old screens (zc.js), but **pay-via-console is only half done**. The default organizer screens (the NEW flow, pack/zc-flow.js, which /zc opens by default) still show "Copy payment link" and "Pay now". The copy button meets a 410. The text under them still says the link can be shared. A free 10-person game's step 8 still has a "Choose N people and pay" button for a Host too.

## Audit A / B findings: are they fixed on 00ba211?

| Finding | Status | Proof |
|---|---|---|
| A F0-F12 | Still fixed | The r1, question-marks, zc-flow-marks and idiotproof 1-2 / 3-4 tests all pass (see the test table). My own probe agrees (table below). |
| B1 internal note in zc-flow-game.js | **Fixed** | Line 10 now reads "in the order given that day". `no-internal-notes.test.ts` 3/3 pass. |
| B2 pay step on the console page | **Fixed in zc.js only** | zc.js reads `/api/payments/status` at start into `S.viaConsole`. With the flag on, step 8 hides copy link, credit and Pay. Organizer sees "The Organizer pays in the console." with Open my console. Host and Co-host see the sentence only. Guide, help, About, role cards, pending strip, story, due alert, Next line and Co-host accept are all rewritten. Flag 0 leaves them unchanged. `pay-via-console-zc-1-17-4.test.ts` 5/5 pass. **Not done in the NEW flow (C1), nor in the free-10 "Need more than 10 people?" block (C2).** |
| B3 console credit | **Noted as a console item** | In CHANGELOG and KNOWLEDGE 20. The help "Can I get a refund?" answer and About 7 are reworded under flag on. Other credit promises are still on screen (C3). |
| B I3 zc-flow focus on >30 days | **Fixed** | goBad sends focus to `zf-date` when the line says 30 days. A test was added in zc-flow-marks (7/7 pass). MANIFEST hash updated. |

## What I checked

### Logic read
- The whole diff 525e9c4..00ba211 (30 files), the fix round 2 diff b6a1db1..00ba211 in detail, and these parts of zc.js:
  - `viaCon`, `consoleWords`, `payLinkBlock`, `creditOffer`, `payDueCard`, the step 8 body, Co-host step 3, `payNote`, the story lines, `roleAcceptView`
  - `makeRealBlock`, the cancel/move panels, `qMark`/`qWhy`/`qDone`/`lbl`/`grp`
- `pack/zc-flow.js`: `paymentBlock`, `PAY_PRINT`, `payLink`, and goBad (I3).
- `zc-mode.js`: which screens /zc opens by default.
- pay.js, the pay.ts status route, `console-adapter.ts` PAY_VIA_CONSOLE_BLOCKED, ai-go.ts, ai-functions.ts.

### Probe 1: question marks (zc.js through the harness)
Ran as Organizer with flag 0, Organizer with flag 1, and Host with flag 1. All three gave the same result:

| Combination | Result |
|---|---|
| Fresh game | No marks, no count. OK |
| Save with no occasion | Cross on occasion, "1 to recheck", focus on the first occasion chip. OK |
| Switch to step 2 and back to step 1 | Cross and count kept. OK |
| Pick "Others" | Cross clears at once. OK |
| Save "Others" with no name | Cross on the name: "Please type a name for your game." OK |
| Type the name | Clears at once. OK |
| Own date 45 days ahead, Save | Cross on the day with the 30-day line, focus `f-dayo`. OK |
| Retype the date as 10 days ahead | Clears at once. OK |
| Retype as a past date, no Save | No cross (no cross before trying). OK |
| Save with the past date | Cross on the day: "That day has already gone..." OK |
| Fix it and Save | "Saved.", server name "Diwali bash". OK |
| Reopen step 1 | Completed on occasion, name, day and time. OK |
| Change the occasion without saving | Occasion Completed goes, the others stay. OK |
| Page errors | 0 |

### Probe 2: paid path (flag 1 and flag 0)
- NEW flow dashboard (`zc.html?flow=new`) for the Organizer of an unpaid published game. Scripts: zgame, control, zc, zc-flow-game, pack/zc-flow, zc-flow-tambola.
- Old screens, step 8 of a free-10 game, as Host and as Organizer.
- The results are under C1 and C2.

### Existing tests
- One file at a time; results in the table below.

### Rules checked
- No new tick box. No new "Please tick". "Tick at least one prize" and "Tick the prizes" already existed (base 2/3 hits, head 3/4). They are about game prize checkboxes, not consent.
- India time only; no address.
- Money is shown through `money()` with the rupee sign. No "Rs" added.
- "Free" appears only in the existing "Free up to 10 people".
- Price table, packs and seller details are unchanged.
- No brand changes. The occasion lists match in zc.js, zc-flow-game.js and ai-go.ts.

### Records checked
- MANIFEST hashes (sha256 of LF bytes):
  - zc-flow.js, zc-flow.css, confirm.js and pack.css match.
  - gamelog.html, gamelog.js, polish.js and runbar.js differ. This was already so at 525e9c4 and is written in the "local" note.
- Versions: package.json, releases.json top entry, CHANGELOG `## 1.17.4 - 2026-12-05` and KNOWLEDGE 20 all say 1.17.4. releases.json still carries "time set at deploy" and "this release", to fill at deploy.
- `pages/wrangler.toml` has PAY_VIA_CONSOLE = "1". zsw cache is v50.

## Existing tests (bun test --isolate, one file at a time)

| File | Result |
|---|---|
| web: pay-via-console-zc-1-17-4 | 5 pass |
| web: question-marks-1-17-4-r1 / question-marks-1-17-4 / zc-flow-marks-1-17-4 | 15 / 2 / 7 pass |
| web: no-internal-notes | 3 pass (B1 gone) |
| web: zc-flow-dashboard | 14 pass. It *pins* "Pay now" and "Copy payment link" on the new dashboard, with no flag case. |
| web: idiotproof-steps-1-2 / 3-4 | 9 / 12 pass |
| web: zc-flow-step1 | 5 pass, 1 fail. This is the known "same moment ... clocks of other zones" failure, also seen by A and B. |
| web: console-free-path, wording-guard, cache-versioning, version-stamp | 6, 16, 3, 4 pass |
| web: pages.test | 143 pass |
| edge: occasion-menu-1-17-4, ai-go, pay-via-console, release-1-11-2 | 1, 12, 9, 15 pass |
| edge: ai-enablement | 11 pass, 1 fail. This is the known "public Trust page and llms.txt" failure (A and B). |

## Findings

**C1 - High - the default organizer screens still offer "Copy payment link", which is refused, and say the link can be shared.**
- /zc opens the NEW flow by default. `zc-mode.js` forces the old screens only for these:
  - demo/pass/quick/new/k/api links;
  - manual start or Host-called games;
  - a published demo draft;
  - a game near its start or live.
- An ordinary unpaid, published, auto-start game opens on the `pack/zc-flow.js` dashboard. That dashboard never reads `/api/payments/status`: there is no `viaConsole` anywhere in zc-flow.js or zc-flow-*.js.
- `paymentBlock` (`pack/zc-flow.js:919-924`) draws three things:
  - "Pay now" (`/pay.html?e=`)
  - "Copy payment link" (`zf-copypay`, POST `/api/z/<id>/paylink`)
  - `PAY_PRINT` (`:211`): "...You can also copy the payment link and share it with the person who will pay. The payment link works for 7 days."
- Reproduction (probe, flag 1, Organizer, unpaid published game PC-NEW1):
  - `#zf-paynow` goes to `/pay.html?e=PC-NEW1`.
  - `#zf-copypay` is present. The print text is as above. The word "console" does not appear in the pay section.
  - POST paylink returns **410** "Payments for this game are made in your console."
  - Tapping Copy payment link shows that 410 message, and the button and the "share the link, works for 7 days" text stay on screen.
  - With flag 0, the same probe gives a 200, a real link and "Payment link copied."
- This is the same dead end and untrue wording as B2. B2's own fix standard says "no Pay button that only meets a 410". It is still present on the screen most Organizers will see. B2's fix and its test cover only zc.js (the "previous screens"). `zc-flow-dashboard.test.ts` pins the old buttons with no flag-on case.
- "Pay now" does reach pay.html's "pay in your console" card, so the Organizer is not stuck. The copy-link button and the print text are the defects.
- Should be:
  - With `viaConsole`, the new dashboard hides `zf-copypay`.
  - It replaces `PAY_PRINT` with the console line and shows "Open my console" instead of (or as) Pay now.
  - The same applies to the rehearsal "Pay now" (`:877`).
  - Add a flag-1 case to zc-flow-dashboard.
- zc-flow.js is the vendored console pack, so the change must also be recorded in MANIFEST "local", as the 1.17.4 marks already are. Alternatively, do it in Housie's own `zc-flow-tambola.js` overlay.

**C2 - Medium - free-10 game, step 8: "Choose N people and pay" is still shown with the flag on, to Host and Organizer.**
- `makeRealBlock` (`zc.js:1123`) is not touched by the fix. It shows the size chips and an `<a id="makerealgo" href="/pay.html?e=<id>&pack=<n>">Choose <n> people and pay</a>`. It also carries "If you cancel a paid game before it starts, your payment stays as credit for your next game, valid for 365 days."
- Reproduction (probe, flag 1, summary/info answered with `demo: true`):
  - As **Host**: `#makerealgo` "Choose 100 people and pay" goes to `/pay.html?e=PC-FREE&pack=100`, and the credit sentence is present.
  - As Organizer: the same.
- pay.html with the flag on sends both to "Open my console". The console takes a payment only from the Organizer's own e-mail (audit B, `console-adapter.ts:165-167`), so for a Host this is the B2 dead end again.
- The step 7 line "Want more than 10 people? Choose a bigger size in step 8" leads here. It contradicts the builder's claim "no Pay button for anyone" and the flag-on About 8 text "A Host or a Co-host does not pay".
- Should be:
  - Under `viaCon()`, the block says the Organizer chooses the size and pays in the console.
  - The Organizer gets the console button; a Host gets the sentence only.
  - Under flag on, the credit sentence goes or is reworded like the help answer.

**C3 - Low - credit promises still shown under flag on (B3 is open on the console side).**
- The builder reworded only the help "Can I get a refund?" answer and About 7. These still promise credit "for your next game, valid for 365 days" with the flag on:
  - the cancel panel's first confirmation, `#norefund` (`zc.js:984`), shown when `C.preview.paid`, which is the case for a console-paid game;
  - `#movecant` (`:967`);
  - the "Your credit" block (`:1087`);
  - `makeRealBlock` (`:1123`, C2).
- Per audit B, a console payment is recorded here with amount 0, so cancelling gives no credit on this side. Whether the console or Moneypenny keeps the promise was not checked across repos.
- The owner should decide one wording and use it everywhere.

**C4 - Low - the AI-facing facts still say a Host or Co-host can pay.** `apps/edge/src/ai-functions.ts:39` says "Only the organizer, a Host or a Co-host ... credit from a cancelled game pays first". Under flag on this is untrue for Host, Co-host and credit. It is not shown on the organizer screens.

**C5 - Low (cosmetic) - two "Completed" pills on the day question.**
- After a good save with "Pick another date", reopening step 1 shows `day: Completed` twice: once on "Which day? (India time)" (`grp("day")`) and once on "Pick the date" (`lbl("f-dayo")`). `qKey` maps `dayo` to `day`, and `qShown` dedupes only the red cross, not the blue pill.
- No duplicate ids, so this is cosmetic.
- Reproduction: probe 1, line "reopened step 1: occ:OK,oname:OK,day:OK,day:OK,time:OK".

**C6 - Info - wording to confirm with the owner.**
- The brief lists "Employee & family online party". Code, releases.json and CHANGELOG say "Employee and their family online party". Audits A and B took the code's form as the owner's.
- AI link "Others (you can name it)" still saves as "Corporate event" with code EVENT (by design, F12).

**C7 - Info, for the owner to decide - refund-help wording changed under flag on.**
- With PAY_VIA_CONSOLE=1, `consoleWords()` (`zc.js:1385-1390`) replaces the answer to "Can I get a refund?". The old answer was "If you cancel a paid game before it starts, your payment stays as credit for your next game, valid for 365 days. Unused credit lapses at the end of day 365." The new answer is "Payments are made in the console: what happens to a payment when a game is cancelled is shown there."
- About 7's credit line becomes "You can cancel before the start time, or change the date instead. " followed by the same sentence.
- With flag 0, nothing changes.
- Price table, packs and seller details are not touched.

**C8 - Info - pre-existing, not new.** The Co-host role accept screen still uses a consent tick box ("Tick the box to take the Co-host role", K5). The builder only branched its sentence under flag on. This was already in 1.17.3, but it conflicts with the "no agree / tick box" rule. Flag for a later release.

## Checked and fine
- Occasions: the same 7 in the same order in zc.js, zc-flow-game.js and the ai-go menu. Nothing is picked for a new game. Old ai-go keys are still accepted; an unknown key falls back to other (edge tests pass).
- Question marks:
  - Organizer and Host behave the same, with the flag on or off.
  - A Co-host sees no organizer marks (audit B C16 and this release's Co-host pay test, 0 errors).
  - Colours: dark blue #0B2F6B "Completed", maroon #7A1F2B "Please recheck". Words come with an aria-hidden symbol.
  - On mobile, the pill is nowrap inside a flex row and the label text wraps, so nothing overflows.
- Flag off: every zc.js screen is as before (two flag-0 tests, plus my flag-0 probe of the new flow).
- Money safety (audit B C21): `pay-via-console.test.ts` 9/9 pass.

## What has to change for a PASS
1. C1: with `viaConsole`, the new flow dashboard (pack/zc-flow.js or Housie's overlay) must have no "Copy payment link" and no "share the link" print. Show the console line and button instead. Add a flag-1 dashboard test.
2. C2: with `viaConsole`, `makeRealBlock` must have no pay.html button for a Host, and the Organizer is sent to the console. Add a test.
3. Owner to decide C3 and C7 (credit/refund wording under flag on).

AUDIT: FAIL
