AUDIT: PASS
Head audited: 63c8c667a9afa6a4049febfaac82050d38170ce2 (independent session)

Repo FChecklist/townhall-records, PR 39, base `townhall-items-2026-11-02` at d3d3444 (merge base = base tip), head branch `feat/ux-od-2026-12-23-townhall`. `gh pr view` head = the SHA above; the local worktree C:\ct\build\w-townhall-od is at the same SHA and clean. Nothing was installed, built or run locally; judged from the diff, the files, the tests and CI. No file in the repo was changed, nothing was pushed or commented.

Diff: 8 files, +286 / -21. Changed: CHANGELOG.md, KNOWLEDGE-MAP.md, apps/api/public/assets/core.js, desk-setup.js, start.js, release.json, version.json. Added: apps/api/test/ux-od-townhall.test.ts. No server file, no engine file, no price, no payment code, no terms text, no TEST_MODE or switch, no secret, no personal data, no existing test file touched.

## Findings by severity

### Critical
None.

### Major
None.

### Medium

M1. Usual-reason wording for RULE changes asserts authority on the signed public record (needs the owner to approve the lists before deploy).
apps/api/public/assets/desk-setup.js:23 (`USUAL_REASONS.rules`), and one entry on line 22.
The chosen words go into the signed log as the reason (`rule_changed`, `schedule_set`, `roll_set`), and the error text says "It is shown on the public record". Four ready-made entries are statements of authority or law, not plain descriptions:
- "The value is corrected to match the law": a legal conclusion. This is the one with most legal weight; the app elsewhere says the society decides its own rules and Townhall is software only. Suggested: "The value is corrected".
- "The society's bye-laws say so": claims bye-law authority with no clause. The old placeholder nudged a specific citation ("bye-law 12 says 35 percent"); a one-tap entry loses it.
- "The general body decided this" and "The committee decided this": state that a resolution was passed.
- (schedule, line 22) "The committee asked for this change": same kind, milder.
These are still the Organizer's own statement, chosen by the Organizer, exactly as a typed reason was, and the builder said plainly in the PR body that the lists are the builder's wording. So this is not a defect in the build, but one tap now makes an unverified attestation easy, and the record cannot tell a picked reason from a typed one (same shape, by the decision). The other entries (hall not free, festival clash, typing mistake, flat missing, list twice, vote weight wrong, flats changed hands, newer list from the office) are plain factual descriptions and are fine. "The flat was sold to a new owner" is a factual ownership statement; acceptable, the Organizer picks it only when true.
No wording breaks the owner rules: no I / my / we / our / us (the test checks it), no "Rs", no address words, "India" not touched.

M2. Two of the four reason boxes have no behaviour test.
apps/api/test/ux-od-townhall.test.ts:188-198.
Schedule (2 tests) and one-flat (1 test) are driven through the real screen and the signed log is read. The rules reason (desk-setup.js:122, guard at :168, send at :169) and the list-replacement reason (desk-setup.js:268, guard at :271, send at :272, where the reason is optional unless `pv.replacesExisting`) are covered only by a source-text check (`reasonPick("rules-reason"` is present, no old `h("input", ...)` left). They use the same helper that the three behaviour tests exercise and the edit is a mechanical swap, so the risk is low, but the brief asks to call this out: WEAK for those two.

M3. Hindi is shipped and is now incomplete for the new wording.
apps/api/public/assets/ui-hi.json (not in the diff).
The repo ships one translation file, ui-hi.json (1,860 entries); `t()` in core.js:39 falls back to English. Before this PR the three touched files were almost fully covered (2 strings missing in each). The PR adds 10 fixed strings with no Hindi (start.js: 4; desk-setup.js: 4 error lines; core.js: "Choose a reason", "Other (write it)") and 19 distinct usual reasons (20 list entries; one sentence is in two lists), so 29 strings in all. In Hindi the Start step 2 hint, tick box and error, and all four reason dropdowns with their error lines, show English inside a Hindi screen. Two Hindi entries are now orphans (the old "type: not yet registered" hint and error). No test guards Hindi coverage for these strings, which is why CI is green. The builder disclosed this in the PR body and the CHANGELOG. The other languages in the picker (mr, bn, ta, te ...) have no file at all, so they were already English; nothing new there.
Side effect to know: a reason picked in Hindi today is stored in English; once the lists are translated, the stored words will be Hindi (the helper stores `t(value)`, "as shown on screen"). That matches how a typed Hindi reason is stored today.

### Minor

m1. apps/api/public/assets/start.js:11 and :114. The tick box always writes the English words "Not yet registered" into the field, whatever the language (deliberate, commented). After a translation the label will be Hindi and the locked field English. Harmless; the stored value keeps the old shape.

m2. apps/api/test/ux-od-townhall.test.ts:116-124. The test title says "the box is the only new tick box and it is not an agree box" but the body only reads the label out of the source and checks it has no agree / accept / consent word. It does not prove that the terms box is unchanged. I checked that by the diff instead (see row OD-9 below).

m3. KNOWLEDGE-MAP.md:18. The edited line still ends "The website above stays at 0.4.0" while the line above it says the website is at 0.8.0. Old text, not introduced here; with the app now also at 0.4.0 it reads oddly.

m4. apps/api/public/version.json: `"commit": "unverified until merge"`. Same as before this PR; honest, to be filled at merge.

m5. The server still words its own errors the old way ("Please write why (at least 5 letters)", handler.ts:432). Correct to leave: the server is unchanged by design, and the screen stops the save before the server is asked.

## What was checked, point by point

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| OD-8 schedule reason | BUILT | CONFIRMED | desk-setup.js:78 uses `reasonPick`; typed box hidden until Other (core.js:194-199); save stopped with no choice and the dropdown is marked; log holds the chosen words and, for Other, the typed words (2 behaviour tests, real handler). Server PUT /schedule unchanged (3 to 300 letters). |
| OD-8 one-flat reason | BUILT | CONFIRMED | desk-setup.js:234, guard :239 (5 letters, unchanged), body :240; behaviour test reads the log. Bonus: the control is now marked on error (before, it was not). |
| OD-8 rules reason | BUILT | WEAK TEST | Code is right (desk-setup.js:122, :168, :169; only asked when a rule value changed, as before) but only a source-text test covers it (M2). |
| OD-8 list-replacement reason | BUILT | WEAK TEST | Code is right (desk-setup.js:268, :271, :272; `reason.value() || undefined` keeps the first-upload path) but only a source-text test covers it (M2). |
| OD-8 record shape and server | BUILT | CONFIRMED | `reason` is still one string in the same request body field on the same four routes; no file under apps/api/src or packages changed; length checks 3 / 5 unchanged; every usual reason is 5 to 300 letters (tested). Older records load as before (nothing reads the reason differently). |
| OD-8 usual-reason wording | BUILT | NEEDS OWNER | Lists are the builder's wording; four entries state authority or law (M1). Owner should approve or edit the lists before deploy. |
| OD-9 tick box | BUILT | CONFIRMED | ONE tick box (start.js:113, `checks("unreg", ...)` with a single option). Ticking fills "Not yet registered" and disables the field; unticking empties it only if it held that phrase, and re-opens it (:114); the kept answer is updated (:115). Next passes with no typing. 3 behaviour tests. |
| OD-9 Back and copy | BUILT | CONFIRMED (copy by reading only) | The step is rebuilt from `v.registrationNo`; `unregOn()` (:112, case-insensitive) ticks the box and locks the field (:117). Back is tested. "Copy an old event" fills `S.society` from the template (start.js:85, unchanged) and then renders the same code, so it works by the same path, but no test drives the copy flow. |
| OD-9 not a consent box; terms box unchanged | BUILT | CONFIRMED | The new box only fills a field; label and description have no agree / accept / consent wording. The terms box and "I agree to these terms" (start.js:218-231) and `acceptTerms` (:267) are outside every diff hunk, byte for byte as on the base; hide-agree-box.test.ts is untouched. The PR does not decide the open agree-box question. |
| OD-7 | OWNER-DECISION | CONFIRMED | The builder's reading is right. handler.ts:189 refuses any kind but meeting or election ("bad_kind"); packages/engine/src/pricing.ts has `EventKind = "meeting" | "election"` and prices only for those two (India 499 / 1499, elsewhere USD 5 / 15). The website lists "Voter List $19, Attendance and Quorum $19, Meetings $39, Elections $59" (site/pricing.html). Four cards need two new kinds and prices the owner must give; option B would charge a meeting price for a $19 product. Correctly not built. No price, kind or step-1 card changed (start.js:67 untouched; pricing.ts and handler.ts not in the diff). |
| Tests: 8 new, fail on base | claimed | CONFIRMED (by reading, not by running) | All 8 need things absent on the base: `[data-test=society-unreg]` (OD-9 tests 1-3 would throw on null), the old hint string present on base (test 4), `select[data-test=...-pick]` (OD-8 tests 1-3), `reasonPick(` in the source (test 4). The file is new; `git diff --name-status` shows no other test file changed, so no existing assertion was changed, weakened or deleted. Existing timezone-first.test.ts still types "not yet registered" into the field and passes (typing still works). |
| Version 0.4.0, not deployed | claimed | CONFIRMED | CHANGELOG.md ("App 0.4.0 ... 2026-12-23 (not deployed)"), version.json (0.4.0, 2026-12-23, "not deployed"), release.json (0.4.0, stage "not deployed", note added), KNOWLEDGE-MAP.md line 18. Minor bump is right (new way to answer on two screens). |
| CI on the exact head | claimed | CONFIRMED | Workflow `test`, job `suite` (full `bun test --isolate packages apps` plus `tsc --noEmit`): run 51311513841 (push) success and run 51311849896 (pull_request) success, both on 63c8c667. The pull_request log shows the 8 new tests as pass and "1458 pass, 0 fail, 63 files". It is the only workflow; no other check exists or was skipped. The base branch has no branch protection, so no check is formally "required". |
| Hindi | disclosed | CONFIRMED incomplete | See M3: the repo ships ui-hi.json and 29 new strings have no Hindi. |

Other things looked for and not found: force-push (4 commits on top of d3d3444, linear); seller identity or legal text changes; "Rs" in new wording (the existing "Rs 499" fallback in start.js:51 and pricing.ts is old and untouched); new "I / my"; address words; payment code; secrets.

Owner rule "no tick boxes or Accept buttons": OD-9 adds a tick box because the owner's decision OD-9 orders exactly that one. It is a field-filling choice, not an Accept or agree control.

## Not verified
- Nothing was run locally (brief: no installs or builds). "8 fail on the base" is from reading the code, plus the builder's statement; "8 pass on the head" is from the CI log.
- No real browser or phone: tap size, focus moving into the typed box, how a disabled field looks, and screen-reader behaviour were not seen. The dropdown uses the shared `select` style.
- The "copy an old event" path with the box ticked has no test; confirmed by reading only.
- The rules-reason and list-replacement paths have no behaviour test (M2); confirmed by reading only.
- The push run's log was not read line by line (its result and head SHA were); the pull_request run's log was.
- Whether the usual-reason lists suit real societies, and their legal effect in any one place: an owner judgement (M1), not a code check.
- The PR body on GitHub was not compared word for word with pr-body-townhall-2.md.
