AUDIT: FAIL
# Corporate Bingo 1.8.1, question marks: independent audit A on c1f7dd2

- Repo FChecklist/corporate-bingo, branch bingo-question-marks, commit c1f7dd2 (base 1e7fb7e = origin/master, live 1.8.0).
- Auditor worktree: C:\ct\bg-audA (detached). It is removed at the end. Nothing was committed or pushed.
- Method: I read the full diff and then ran 2 probe test files in my own worktree. The probes used the repo's real page harness, the real Worker and an in-memory DB, the same way as apps/web/test/question-marks.test.ts. Probe files: apps/web/test/audit-qm-probe.test.ts (zc.js) and apps/web/test/audit-qm-flow-probe.test.ts (pack/zc-flow.js). They were not committed and are deleted with the worktree. I also smoke-tested the helper logic (qMark/qDone/qWhy/badIn/setP, whenProblems/mark in zc-flow) by reading the code against each probe result.
- Roles: the Organizer was run live in the harness. The Host uses the same stepBody/saveStep code (role() only branches on "cohost"), so every Organizer result below applies to the Host. The Co-host gets cohStep(). It has no grp/lbl/qMark and its save is markDone only, so no marks show and none are needed. Verdict for Co-host: N/A, no marks, no regression.

## Table: sub-step × combination (zc.js steps 1-4, Organizer/Host)

| # | Step / question | Combination | Mark on right question? | Line under it | Cross clears on change? | Result |
|---|---|---|---|---|---|---|
| 1 | All steps | Open, before any Save | no cross anywhere | - | - | PASS |
| 2 | S1 day | "Pick another date", date box empty, Save | NO mark at all. Toast "Pick the day and the time." only | none | - | **FAIL (F1)** |
| 3 | S1 time | "Other" time, time box empty, Save | NO new mark. Toast only | none | - | **FAIL (F1)** |
| 4 | S1 cloned game (date and time blank by design) | Save without picking | same code path as #2/#3 (startOf throws a plain Error): no mark | none | - | **FAIL (F1)** |
| 5 | S1 day | other date > 30 days, Save | day marked, "1 to recheck" | yes | NO: typing a new date in the date box leaves the cross | **FAIL (F2)** |
| 6 | S1 time | other time in the past, Save | time marked | yes | NO: typing a new time in the time box leaves the cross. It goes only if the "Other" chip is clicked again | **FAIL (F2)** |
| 7 | S1 time | preset time chip in the past (today), Save | time marked | yes | yes (chip click uses setP) | PASS |
| 8 | S1 occasion | "Other" with an empty name, Save | NO mark. "Saved." The game is saved with NO name (config.ts:244 deletes an empty name) | none | - | **FAIL (F3)** |
| 9 | S1 after a good Save, reopen | Completed | shown on dayo/time/timeo only. occ/oname/day show no Completed | - | - | finding (F9) |
| 10 | S2 cap | "", "0", "-5", "1.5", "10001", Save | cap marked, "1 to recheck", focus #f-cap | yes, right words | yes (typed box and chip) | PASS |
| 11 | S2 cats | invites on, no category, Save | cats marked, focus on first category chip | yes | yes on chip click | PASS |
| 12 | S2 cats then invites switched off | - | heading still "1 to recheck" with NO question on screen to fix | - | no | finding (F6) |
| 13 | S2 good Save | Completed on cap (and hidden tix/spd/rnd) | yes | - | - | PASS |
| 14 | S3 hs | all prizes unticked, Save | hs marked, focus first prize box | yes | yes on a prize tick | PASS |
| 15 | S3 hs then a bundle (Classic) | 4 prizes now ticked | cross STAYS. It is now shown TWICE (also on "How many winners?"), with duplicate id="qbad-hs" | stays | NO | **FAIL (F4)** |
| 16 | S3 good Save | Completed | NO Completed on the prizes question after a real save | - | - | finding (F9) |
| 17 | S4 brand | colour only, no name, Save | brand marked on "Company name" | yes | yes (name, colour, logo, remove logo) | PASS |
| 18 | S4 brand | name only, no colour, Save | mark lands on "Company name". The question that is wrong, "Accent colour", has no mark. Focus goes to the name box | wrong question | yes on colour chip | **FAIL (F5)** |
| 19 | S4 moment link | YouTube link `http://...`, Save | server 400 "The link must start with https://" shown as toast only. No mark on the link question | none | - | finding (F7) |
| 20 | Any step, server refusal 409 / 500 | Save | toast only, no mark, no false Completed | - | - | finding (F7) |
| 21 | Switch game (Back, open another game) | game A had a cap cross | game B's step 2 shows "Please recheck" and A's line BEFORE any Save on B | wrong game | - | **FAIL (F8)** |
| 22 | Saved twice | second good Save | S.bad of the step cleared, Completed | - | - | PASS |

## Table: pack/zc-flow.js step 1 (optional new flow, ?flow=new)

| # | Combination | What shows | Result |
|---|---|---|---|
| 23 | Before Save | no marks | PASS |
| 24 | Save with no day/time | "when" cross + line. Occasion shows **"✓ Completed" although nothing is saved** | **FAIL (F10)** |
| 25 | Choose Other, name empty, Save | occ cross "Please type a name for your game." | PASS |
| 26 | Then type the name | occ cross STAYS (the name box has no redraw) | **FAIL (F11)** |
| 27 | Pick a valid day+time, do NOT press Save | both questions show "✓ Completed" | **FAIL (F10)** |
| 28 | Server refuses (409) | both still "✓ Completed", msg "Refused." | **FAIL (F10)** |
| 29 | After a good Save, change the time, no Save | still "✓ Completed" | **FAIL (F10)** |
| 30 | Focus on the wrong question | scroll only, focus does not move | finding (F12) |

## Tests run (bun test --isolate, a few files at a time, free RAM 0.6-1.2 GB)

- question-marks, edge version, version-stamp: 7 pass, 0 fail
- setup-choices, console-voice: 29 pass, 0 fail
- wording-guard, wording-1-5-2, customer-words: 22 pass, 0 fail
- mark139, no-address, games-standard-1-8-0: 77 pass, 0 fail
- price-table, owner-text, cache-versioning: 20 pass, 0 fail
- console-bingo, publish-blank: 14 pass, 0 fail
- Total: 169 pass, 0 fail. No test regressed. (room-mode/id-invite-pages/pages did not finish inside the audit window. They are not counted, and the verdict does not depend on them.)

## Version, wording, pack

- Version 1.8.1 is the same in version.json, package.json, apps/edge/package.json, releases.json (top entry), CHANGELOG, KNOWLEDGE, site-shell.gen.ts and 22 page footers. I re-ran `python -I apps/web/tools/make_site.py` in the audit worktree. No footer or version line differs from the commit. The only drift is newline/script-tag layout in helpdesk/partner/pricing/signin.html, which is not about the version (restored after).
- pack/MANIFEST.json: the sha256 of zc-flow.js (04cafb29…) and zc-flow.css (c4f825e7…) match the files.
- The occasion list is unchanged in zc.js and zc-flow.js. Prices, refund wording and the "Free up to 10 people" chip are unchanged. The new words ("Completed", "Please recheck", "N to recheck") have no address, no tick-box wording and no new "free" wording. They do not use colour alone: the word plus a ✓/✗ (aria-hidden in zc.js).

## Findings

1. **F1 High: an empty day or time gives no mark.** zc.js:1351 `startOf()` throws a plain `new Error("Pick the day and the time.")` with no field, so the catch at :1387 adds no S.bad entry. This happens with "Pick another date" and an empty date box, "Other" time and an empty time box, and every cloned game (formFromServer :182/:186 blanks day and time on purpose). The person sees only the toast. Should: tag it as `fieldErr(f.day === "other" ? "dayo" : !date ? "day" : …, …)`, or tag day and time separately, so the empty question shows "Please recheck". Proof: probes s1.a.dayOtherBlank and s1.c.timeOtherBlank: `marks: []`, toast "Pick the day and the time."
2. **F2 High: the cross does not clear when the typed date or time is changed.** The error is filed under `day` / `time` (:1374), but the box the person types in is `dayo` / `timeo`. setP (:203) deletes only `S.bad["dayo"]`/`["timeo"]`, and onField (:1453) checks `had` on the same wrong key, so nothing redraws. The focus also lands on the first chip ("Today", "9 am"), not the date or time box. Should: tag the error `dayo`/`timeo` when "other" is chosen, or clear `day`/`time` when `dayo`/`timeo` changes. Proof: s1.b2.afterEditingDayo and s1.c3.afterEditingTimeo still show `day:✗ Please recheck` / `time:✗ Please recheck` after a new value.
3. **F3 High: occasion "Other" with an empty name saves silently.** zc.js:1374 sends `name: ""`. packages/beacon/src/config.ts:244 deletes the name and the step says "Saved." There is no mark and the game has no name. This is the Bingo step-1 entry that can be empty and still save. Should: `if (f.occ === "Other" && !name) throw fieldErr("oname", "Please write a name for your game.")` (the occasion list itself stays unchanged). Proof: s1.d.otherEmptyName.saved `marks: []`, toast "Saved.", and the read-back afterwards shows "Your game".
4. **F4 High: choosing a bundle after "Tick at least one prize" does not clear the cross, and the cross is then shown twice with a duplicate id.** chipClick :1465 calls `setP("bundle")`, which clears `S.bad.bundle`, not `S.bad.hs`, and applyBundle ticks prizes without touching S.bad. Each now-active prize box renders `grp("hs.<k>.n")`, whose qMark/qWhy read top `hs`. So a second "Please recheck" and a second `<span id="qbad-hs" role="alert">` appear under "How many winners?". Should: clear `S.bad.hs` in applyBundle, and show qMark/qWhy only on the top "Tick the prizes" row (not for `hs.*` sub-paths). Proof: s3.bundleAfterBad `ticked: 4`, marks `["HEAD:✗ 1 to recheck","hs:✗ Please recheck","hs:✗ Please recheck"]`, whys has `qbad-hs` twice.
5. **F5 Medium: "Pick an accent colour" is marked on the wrong question.** zc.js:1380 tags it `brand`. The only place for `brand` is lbl("f-brand-name") (:343), so the cross sits beside "Company name" and focus goes to the name box. The "Accent colour" row (:344, a plain span) never gets a mark. Should: give the colour row its own key (for example `brandcolor`), or place qMark/qWhy for this message beside "Accent colour" and focus its first chip. Proof: s4.nameNoColour `markBesideLabel: "Company name✗ Please recheck"`, focus `f-brand-name`.
6. **F6 Low: the heading shows "1 to recheck" with nothing on screen to recheck.** After the cats cross, switching "family and friends" off hides the cats group, but `S.bad.cats` stays, so the heading keeps "✗ 1 to recheck" (:991 badIn). Should: clear `cats` and `per` when `inv` turns off. Proof: s2.invOffAfterCatsBad marks `["HEAD:✗ 1 to recheck"]`, whys `[]`.
7. **F7 Medium: server refusals give no mark.** The moment link check (server 400 "The link must start with https://…"), any 409, and 500 all end as a toast only (catch :1387 has no field). The local link note `data-lk` already shows the words, but there is no "Please recheck" pill and no heading count. Should: map the known server refusals for step 4 (link, seconds) to the moment's question, or say so in the release notes as a known limit. Proof: m4.httpLink `marks: []`, toast "The link must start with https:// and have no spaces.", and sr.409 / sr.500 `marks: []`.
8. **F8 High: a cross from one game shows on another game before any Save.** `S.bad` is never reset on Back (:1488), leaveGame (:1477), Open (:1750), or clone/new game (afterCreate :1399). Should: set `S.bad = {}` wherever `S.f = null` is set for a new eid. Proof: sw.gameB.step2 shows game A's `cap:✗ Please recheck` and line "Please give the number of participants…" on game B with no Save pressed.
9. **F9 Low: Completed is missing after a real save.** qDone (:209) compares S.f to the server's fresh form. After a save, refreshEng (:1203) keeps the edited S.f, and keys the server reshapes never match, so the saved question shows no Completed: `hs` (dirty/per flags), `day` = "other" vs a date, `occ` "Other" vs a named occasion. This is not a false Completed, but the owner's "Completed once saved" does not hold for prizes or some step-1 answers. Proof: s3.afterGoodSave `marks: []`, and s1.e.afterSaveReopen has no occ/day Completed.
10. **F10 High: zc-flow.js shows a false "Completed".** pack/zc-flow.js:427-428 shows "✓ Completed" for any question whose current answer has no problem, once `form.tried` is true (:448, set even when Save fails). It does not check whether the answer was saved. So the occasion shows Completed after a failed Save, both questions show Completed before Save, after a 409 refusal, and after a saved answer is changed but not re-saved. Should: show Completed only when `state.done[1]` and the answer equals the last saved values (keep a saved copy at `done(1)`, and clear `tried` on success). Proof: f.a.saveBlank, f.c.validNotSaved, f.d.after409, f.h.changedAfterSave. (The Housie 1.17.4 pack, C:\ct\h1174 apps/web/public/pack/zc-flow.js:420-421, has the same logic and so the same defect.)
11. **F11 Medium: in zc-flow.js, typing the game name does not clear the occasion cross.** :432's `oninput` only sets `form.oname` and does not redraw. Proof: f.b3.typedName still shows `occ:✗ Please recheck` after "Diwali party" was typed.
12. **F12 Low: zc-flow.js does not move focus to the wrong question.** It scrolls only (:449). The order asks for scroll/focus, and zc.js focuses. A related low item: in dark mode the `.zc-qbad` line is #7A1F2B on #101a30 (zc-flow.css:156 vs :18), contrast about 1.6:1, below WCAG AA. The pack's own `.tb-err` gets a light dark-mode colour (:133), but `.zc-qbad` does not.
13. **F13 Medium (process risk): pack/zc-flow.js and zc-flow.css were edited in this repo.** MANIFEST.json's own note says "Copied from the console repo (packages/game-pack). Do not edit here: change it there, then run tools/vendor-pack.mjs". The hashes were updated by hand. The next vendor-pack run from the console repo will overwrite both files and silently remove the step-1 marks unless the same change lands in packages/game-pack. Bingo's and Housie's pack copies also now differ (Housie's occBad regex includes "occasion"). Should: land the change in the console repo's packages/game-pack and re-vendor, or record the divergence in MANIFEST/TEST_HANDOFF.

## Why FAIL

Per the order's own bar, each of these alone is a FAIL:
- A wrong or incomplete entry saves with no mark (F3).
- A mark lands on the wrong question (F5) or on the wrong game (F8).
- A cross does not clear when the answer changes (F2, F4, F11).
- A false Completed shows (F10).
- Incomplete entries give no mark at all (F1).

No existing test regressed.
