AUDIT: PASS
Head audited: 3e474e4c1885f4d0ae093f2f37eeaf565ef96216 (independent session)

Repo FChecklist/corporate-tambola, PR 84, base master (merge base 1c2d10e0). Scope of this audit: test tooling only (tools/sim2). Nothing was installed, built or run by the auditor; judged from the diff, the product source in the worktree, the harness run log and CI.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
M1. The tick-box clean-up is not complete outside the 21 scenarios of batch1-ui. Files this PR did not touch still wait directly for a consent tick box that the product no longer has, so they will still time out or assert the wrong thing:
- tools/sim2/scenarios/ui/s01-auth.mjs:75-77 and :96-97 (waits for `#k2slot input[data-box]`; line 76 even asserts "shown the Terms box (unticked)", which contradicts the owner rule)
- tools/sim2/scenarios/ui/s03-team.mjs:224-225 (`[data-cbc='K6'] input[data-box]`)
- tools/sim2/family-smoke.mjs:31, tools/sim2/look-smoke.mjs:30 and :36, tools/sim2/pdf-shots.mjs:49
Not a regression (they were broken before), and none of them is in the 21-scenario batch. Needs a follow-up; the PR should not be read as "the kit no longer depends on tick boxes anywhere".

### Minor
m1. kit.mjs:100 the notice wording check takes the expected line from the page itself (`window.CBConsent.notice`) and only falls back to the kit's own NOTICE_LINE. If the product's notice text were changed, the check would follow it and still pass. The "any extra sentence must be in consent-text.json" half of the check is independent and sound. Stronger would be: compare against NOTICE_LINE always.
m2. kit.mjs:251-257 the new kit helper `checkInUi` returns false quietly when no check-in screen comes within 20 s (the older local copies in s20-hostcalls.mjs:46 and s25-release150.mjs:6 throw). If the check-in were ever removed by mistake, s07/s18/s21 would not notice. Not an assertion change; the next wait (`phase === "play"`) still fails if a required check-in was not done.
m3. kit.mjs:172 `openConsole` now always asks for `/zc?flow=old`. Correct for scenarios written for the previous screens, but it means none of these scenarios exercises the new default console (1.8.2). Coverage note, not a defect.
m4. Three copies of checkInUi now exist (kit.mjs, s20-hostcalls.mjs:46, s25-release150.mjs:6, plus s26-rehearsal.mjs:5). Duplication only.
m5. No VERSION / CHANGELOG entry. Acceptable for test tooling (no product version changes), stated here for the record.
m6. Product observation, outside this PR: the product still has tick boxes that are not consent boxes: the check-in confirmations `#ckokn` and `#ckokm` (apps/web/public/z.js:1003 and :1005) and the "I understand" tick in the console's "Are you sure?" dialog (`#zcsuretick`, apps/web/public/zc.js:442 askSure). The kit's "no tick box" check only looks at `input[data-box]`, so it does not flag these. Owner to say whether the "no tick boxes" rule covers them.

## Judgement of the six points asked

### (1) Only tools/sim2 changed: CONFIRMED
`git diff --name-only 1c2d10e0 3e474e4c` gives exactly 6 files: tools/sim2/lib/beacon.mjs, tools/sim2/scenarios/ui/kit.mjs, s07-play.mjs, s18-multiwin.mjs, s20-hostcalls.mjs, s21-realhousie.mjs (100 insertions, 31 deletions). Nothing under apps/ or packages/. No payment code, prices, legal text, TEST_MODE, secrets or personal data. Three commits, no force-push sign.

### (2) Assertions: none weakened or removed in any scenario file
No `t.check(` line was deleted or edited in s07, s18, s20 or s21. Every change there is an added step (check-in, pause answer) or an import. Changes that touch waits or checks:

| Where | Change | Verdict |
|---|---|---|
| kit.mjs:95 tickTerms wait | waited for a box; now waits for a box OR the notice block; a screen with neither still times out | neutral |
| kit.mjs:97 | NEW check "no tick box on the screen (owner rule)" | stronger |
| kit.mjs:103 | NEW check "the agreement notice is shown with the product's own words" (replaces the box-label wording check on the real page) | neutral, slightly soft (see m1) |
| kit.mjs:104 | NEW check "the button is not held back by a tick box (enabled)" replaces "enabled once every box is ticked" | neutral |
| kit.mjs:113-125 old checks "no box is ticked in advance", "words are the server's own wording", "button is disabled until every box is ticked", "every box can be ticked", "enabled once every box is ticked" | all five lines kept unchanged, but they now run only if a box is found | neutral: the product has no box, so they cannot apply; "disabled until ticked" is retired by the owner rule, not by the builder |
| kit.mjs:132-137 tickKind | waits for the notice block, not a box; never recorded checks | neutral |
| kit.mjs:139-143 tickIfAny | code unchanged, comment only | neutral |
| kit.mjs:229 joinForm wait | `[data-cbc='K4'] input[data-box]` became `[data-cbc='K4'], #go`; tickTerms on the next line still requires the K4 notice to be visible within 10 s | neutral |
| kit.mjs:172 openConsole | URL `/zc?e=` became `/zc?flow=old&e=`; the wait for `.zc-sech` / `#mk` unchanged | neutral (coverage note m3) |
| s20-hostcalls.mjs:107-110 | after the pause click, answers `#zcsure` if it appears; the check "the pause was signed and stored" is unchanged | neutral |
| s07:21, :58, :97; s18:13; s21:17; s20:103, :145, :167, :189 | added check-in step before the unchanged waits and checks | neutral |

### (3) tickTerms when a tick box comes back: CONFIRMED by reading
kit.mjs:96-97: the boxes are counted and `t.check("...: no tick box on the screen (owner rule, consent 2026-11-01)", n === 0, ...)` records a FAILED check when n > 0. kit.mjs:107 calls `boxFound`, which (kit.mjs:78-82) prints `        !! TICK BOX FOUND: ...` to the run console and adds the same text to the scenario notes. kit.mjs:108-126 then ticks the boxes with the old checks so the scenario carries on. tickIfAny routes a found box through tickTerms (same failed check). tickKind (no `t`) ticks and logs the same `!! TICK BOX FOUND` line through CUR. The run log has 0 "TICK BOX" lines, as expected on the real page.

### (4) The three extra kit fixes are test-kit gaps, not product changes: CONFIRMED
- Beacon relay (tools/sim2/lib/beacon.mjs:45-52): a Playwright route in the test browser only. The product route is real: apps/edge/src/worker.ts:287-290 (beaconRelay) and :1124 (`/api/beacon/<64 hex>/public/<latest|round>`). Only the one quicknet CHAIN is answered with the same fake rounds as the direct drand routes; any other chain goes on to the server. The 404 for a future or bad round is kept.
- `/zc?flow=old` is a real product page: apps/web/public/zc-mode.js:1-2 ("?flow=old opens the previous ones and is remembered on this browser"), linked from apps/web/public/zc.html:7 ("Use the previous screens") and described in organizer-guide.html:60. The product itself forces the previous screens for host-called, manual-start, live and free-draft games (zc-mode.js:12-24).
- checkInUi does what a player does: the product screen at apps/web/public/z.js:1003-1011 has two confirmations (name `#ckokn`, mobile `#ckokm`), the person's own 4-digit code shown in `#ckshow`, a box `#ckcode` to type it and `#cksubmit`. The helper confirms both, reads the code off the page, types it and presses Submit. Same steps as the existing helper in s20-hostcalls.mjs:46-49.
- The pause question: apps/web/public/zc.js:2382 (`action === "pause" && !(await askSure("Are you sure? Numbers stop for everybody...`). Real product dialog; the scenario answers Yes.

### (5) The run: counts CONFIRMED (14 PASS, 4 FAIL, 3 ERROR of 21)
Run 51305895369 (FChecklist/rulecheck-harness, branch fix/actions-quota-playwright-2026-12-23, job "ui" 158492366899, conclusion failure). The log shows the tested checkout `FChecklist/corporate-tambola` at ref 3e474e4c1885f4d0ae093f2f37eeaf565ef96216. Summary line in the log: "14/21 scenarios passed in 1484 s; failed: S18-01, S18-02, S18-05, S21-03, S21-05, S21-06, S25-01".
PASS: S07-01, -02, -04, -05, -06; S18-03; S20-01, -02, -03, -05; S21-01, -02, -04, -07.
FAIL: S18-02, S21-03, S21-05, S25-01. ERROR: S18-01, S18-05, S21-06.
The log also says "the sim stack was restarted 2 time(s) during the run".

Builder's reading of the 7:
| Scenario | Builder's reading | Auditor |
|---|---|---|
| S18-01, S18-05 | typed winners box hidden on purpose | CONFIRMED. apps/web/public/zc.js:33 `HIDE_ADVANCED = true` ("the typed winners box ... hidden"), wrapped by hideWrap at zc.js:41. Scenario out of date. |
| S18-02 | wording change, tag is "Won by Ticket N" | CONFIRMED. apps/web/public/z.js:919 prints "Won by Ticket ..." / "Already won". Owner to confirm the wording, then update the scenario. |
| S25-01 | wording change in the claim timer | CONFIRMED. z.js:853 prints "Claim now in N seconds"; the comment on z.js:852 and s25-release150.mjs:42 still say "Claim in the next N s". |
| S21-05 | rule change, a late press is refused on the phone | CONFIRMED. packages/beacon/src/phone-runtime.ts:282 returns `late: true` and sends nothing ("No penalty, nothing is sent"). Owner to confirm, then update the scenario. |
| S21-06 | grey button, needs a check | PLAUSIBLE, NOT PROVEN. z.js:899-906: when the prize is not truly complete the side button is grey (`data-grey="1"`) and "a press asks first, because it would count as a wrong claim". The runtime's Bogey path still exists (phone-runtime.ts:283-287). Most likely the scenario must answer the new question; why the click itself timed out for 30 s could not be established from the cut log. Needs a rerun with the full error text. |
| S21-03 | possible real finding: the rule is not on the phone page | PARTLY RIGHT, see below. |

S21-03 in detail. The scenario (s21-realhousie.mjs:100) looks for the exact sentence "Press Claim before the next number is called." The product does show the rule, in other words: apps/web/public/z.js:893 renders `<p class="zsmall zrule" id="claimhint">The Claim button turns gold when you complete a prize. Press it before the next number is called.</p>`. So the rule is NOT missing from the phone page; the scenario fails on wording ("Press it" in place of "Press Claim"). The builder is right that `RULE` at z.js:313 (`ZG.CLAIM_RULE_TEXT || "Press Claim before the next number is called."`) is defined and never used: it is dead code.
Is it a product defect worth the owner's attention? A small one, yes, for two reasons:
1. z.js:313: dead constant; the one shared rule text (packages/beacon/src/config.ts:155 CLAIM_RULE_TEXT) is not what the phone page prints, so the page wording can drift from the rule text used elsewhere.
2. More important: z.js:893 (the hint) and z.js:885 (the "time to claim has passed ... before the next number is called" note) are hard-coded and do NOT go through `claimBy()` (z.js:37), which since 1.13.0 changes the words to "within N numbers of the winning number" when the game's claim time is above 1. In a game with a longer claim time these two lines would tell the player the wrong rule. Read from source only, not run. Severity for the product: Minor to Medium; it is outside this PR and does not affect its verdict.

### (6) CI on the exact head
`gh pr checks 84` at the time of this audit: typecheck pass (15 s), each-file pass (13 m 29 s). Both belong to run 51311613044, head 3e474e4c1885f4d0ae093f2f37eeaf565ef96216, event pull_request, conclusion success. No other checks ran. The master branch has no branch protection ("Branch not protected"), so no check is formally required; both that ran are green. The repo CI does not run the tools/sim2 Chrome scenarios; the only evidence for them is the harness run above.

## Table

| point_id | builder outcome | auditor verdict | one-line reason |
|---|---|---|---|
| Kit fix 1: no tick box (tickTerms, tickKind, tickIfAny, joinForm) | FIX | CONFIRMED | kit.mjs:92-126; 14 scenarios now pass on the exact head; a returning box fails a check and logs loudly |
| Kit fix 2: beacon relay | FIX | CONFIRMED | test-browser route only; mirrors the real worker route (worker.ts:1124) |
| Kit fix 3: openConsole asks for flow=old | FIX | CONFIRMED | real product page (zc-mode.js, zc.html:7); coverage note m3 |
| Kit fix 4: checkInUi + pause question | FIX | CONFIRMED | matches z.js:1003-1011 and zc.js:2382; soft return noted (m2) |
| S07-01, -02, -04, -05, -06 | PASS | CONFIRMED | PASS lines in the run log |
| S18-03 | PASS | CONFIRMED | PASS in the log |
| S20-01, -02, -03, -05 | PASS | CONFIRMED | PASS in the log |
| S21-01, -02, -04, -07 | PASS | CONFIRMED | PASS in the log |
| S18-01 | ERROR (test drift) | CONFIRMED | zc.js:33 hides the typed winners box; NEEDS OWNER on rewrite or retire |
| S18-05 | ERROR (test drift) | CONFIRMED | same cause as S18-01 |
| S18-02 | FAIL (wording) | NEEDS OWNER | z.js:919 "Won by Ticket N"; owner confirms wording |
| S25-01 | FAIL (wording) | NEEDS OWNER | z.js:853 "Claim now in N seconds"; stale comment z.js:852 |
| S21-05 | FAIL (rule change) | NEEDS OWNER | phone-runtime.ts:282 refuses a late claim and sends nothing |
| S21-06 | ERROR (needs check) | NEEDS OWNER | grey button asks first (z.js:899-906); cause of the click timeout not proven |
| S21-03 | FAIL (possible real finding) | NEEDS OWNER | rule IS shown in other words (z.js:893); RULE at z.js:313 is dead; z.js:885 and :893 bypass claimBy() |

## Not verified
- The per-scenario check counts in the builder's CSV (16/16, 20/20 and so on): the log lines are cut and the results artifact was not uploaded ("Artifact storage quota has been hit"). Only PASS / FAIL / ERROR per scenario and the 14/21 summary were read.
- Whether the two sim-stack restarts during the run affected any outcome.
- The exact cause of the S21-06 click timeout.
- The claimBy() observation (z.js:885, :893) at run time with a claim time above 1.
- The scenarios and smoke scripts named in M1 were not run by anyone on this head.
- That each fix "fails before, passes after" was not rerun; the "before" state rests on the task statement (all 21 failed) and on reading the old waits.
- Nothing was installed, built or executed locally (per the brief).
