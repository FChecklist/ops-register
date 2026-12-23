AUDIT: PASS
Head audited: 3046e6bd6b1d9e8246a0470916e761572492bf7e (independent session)

Repo FChecklist/projexa, pull request 527, branch feat/ux-od-2026-12-23-projexa into main. Version 0.4.0. Audited 23 Dec 2026 from the full diff (18 files, +613 / -29, 2 commits), the local worktree at the same head (read only), and the CI run. Nothing was installed, built or run locally.

PASS means: no Critical or Major finding. There are 5 Medium and 8 Minor findings below; the Medium ones should be read before merge.

## Head and merge state
- `gh pr view 527 --json headRefOid` returns 3046e6bd6b1d9e8246a0470916e761572492bf7e: equal to the SHA given. State OPEN, not draft, MERGEABLE, merge state CLEAN.
- Base of the branch is main head 60423e99 (merge of PR 526), so the branch is up to date with main (the branch rule is "strict").

## Findings

### Critical
None.

### Major
None.

### Medium
1. `src/components/VendorObjectClient.tsx:113` (vendor Edit save, line not changed by this PR). The PATCH body sends `draft.vendorType || undefined` and `draft.trade || undefined` with no trim. Through "+ Add new…" on vendor Edit a spaces-only value is therefore sent as typed (`"   "` is truthy), and leading or trailing spaces are saved. The other three screens trim: `VendorCreateClient.tsx:42` (trim added by this PR), `DrawingCreateClient.tsx:254`, `DrawingObjectClient.tsx:196`. In `MasterListField.tsx:61` the blur handler leaves the spaces in the value and only closes the typed box, so the list then shows a blank entry selected. Same behaviour as the old typed box on this screen (not a regression), but the PR fixed it on create and left Edit. Whether the backend trims is not verified.
2. `src/components/MasterListField.tsx:53-62` and `src/lib/master-lists.ts:106-109`. "+ Add new…" has no check against the existing list. Typing `electrical` or ` Electrical` when `Electrical` exists saves the new spelling as-is (after trim on three screens, untrimmed on vendor Edit). The dropdown hides case-only and space-only repeats when it builds the list (`master-lists.ts:81-88`, tested), so the list itself does not split, but the stored text does differ between records, which is what the dropdown was meant to stop. Not worse than before (free text), so Medium, not Major.
3. `src/components/VendorObjectClient.tsx:113` with the new "Not set" entry on vendor Edit (`VendorObjectClient.tsx:328-329`). Choosing "Not set" sends `undefined`, so the field is left out of the PATCH. If the backend treats a missing field as "no change" (not verified, backend repo not read), Save reports "Vendor saved" and the old Type or Trade stays. The old typed box had the same limit when emptied, but "Not set" is now an explicit, offered answer on this screen. Drawing Edit is correct: it sends `null` (`DrawingObjectClient.tsx:196`).
4. `public/version.json:3-12`. The served version file now says 0.4.0 with `releasedAt` 2026-12-23T00:00:00Z, a placeholder time, while the change is "documented, not deployed". The CHANGELOG 0.3.1 entry (`CHANGELOG.md:21`) states the opposite rule: version.json stays at the live release until deploy "so the served file never claims an undeployed release". KNOWLEDGE-MAP's bump steps do say to update version.json in the same PR, so the two documents disagree and this PR picked one. `changes[]` also has no 0.3.1 item (0.3.0 then 0.4.0). The note inside the entry says to set the real time at deploy; that step must not be missed. `commit` 60423e99 is the main commit the branch builds on, which matches the KNOWLEDGE-MAP rule.
5. Test coverage gaps (weak, not wrong):
   - Vendor Edit (`VendorObjectClient.tsx`) has no test at all; no `VendorObjectClient.test.tsx` exists. Its wiring is covered only indirectly by `MasterListField.test.tsx`.
   - The "+ Add new…" path is tested only through the pure function `applyMasterListChoice` (`master-lists.test.ts`). No test clicks "+ Add new…", types, blurs, or presses "Choose from the list" in the DOM, and no test checks what is sent on save from any of the four screens. The builder says this in the PR body.
   - `e2e/04-vendors.spec.ts` was changed and not run (see CI section).

### Minor
1. `src/components/MasterListField.tsx:68-72`. On an Edit screen, picking "+ Add new…" sets the value to empty at once. "Choose from the list" or leaving the box empty returns to the list on "Not set", not on the value the record had. It is visible and Cancel restores it, and the old value is normally still in the list to pick again, so no silent loss; but one stray pick followed by Save clears Discipline on a drawing.
2. `src/app/api/vendors/route.ts:17` (not changed) serves the vendor list with `Cache-Control: private, max-age=600`, and `src/hooks/use-master-lists.ts:20` reads it with a plain fetch. A Type or Trade added with "+ Add new…" may not appear in the list on the next vendor screen for up to 10 minutes in the same browser. The CHANGELOG and code comments say it joins the list "from then on".
3. `src/hooks/use-master-lists.ts:20,37`. The hooks run on mount of the vendor page and the drawing page even in display mode, so every vendor page open reads the whole vendor list and every drawing page open reads the whole project drawing list. Whether those lists are paged or capped by the backend (which would make "every answer already saved" incomplete) is not verified.
4. `src/components/MasterListField.tsx:63-78` uses a native `<select>`; other dropdowns on the same screens use the app's own Select component (`DrawingCreateClient.tsx:35`). Look and feel may differ. Not seen in a browser.
5. `src/lib/master-lists.ts:74-99,113-129`. The `current` argument of `masterListOptions`, `vendorMasterLists` and `disciplineOptions` is tested but never passed by production code; the component does its own check (`MasterListField.tsx:47`). Dead parameter, and two places hold the same rule.
6. `CHANGELOG.md:3-13`. The 0.4.0 entry sits above an "Unreleased" entry of 21 Dec, and 0.4.0 is stacked on 0.3.1, whose entry says the owner had not yet chosen PATCH or MINOR for it. Version, CHANGELOG, package.json, version.json and KNOWLEDGE-MAP do all say 0.4.0. KNOWLEDGE-MAP moved from a stale 0.2.0 straight to 0.4.0.
7. Wording: the typed-box hint "Type the new vendor type" (`VendorCreateClient.tsx:74`, `VendorObjectClient.tsx:328`) reads awkwardly (Type / type). Within the owner rules.
8. `src/lib/master-lists.ts:18`. The marker value `__add_new__` is not reserved: text typed as exactly that would be saved and then clash with the "+ Add new…" entry. Very unlikely.

## The eight checks asked for
1. Head equals the given SHA: yes.
2. Old typed value on Edit: confirmed. `MasterListField.tsx:47` puts a value that is not in the list first in the options, exactly as stored (including case and spaces), so the `<select>` shows it selected. Edit never rewrites it unless the person changes the field. Tests: `MasterListField.test.tsx` ("an old typed value ... still shows, selected") and `DrawingObjectClient.test.tsx` (Edit opens with "Facade works (old)" selected). Old values on other records are offered as entries (`VendorCreateClient.test.tsx`, `DrawingCreateClient.test.tsx`). No silent change of stored text found.
3. "+ Add new…":
   - Empty value: cannot be saved as a value; all four screens turn empty into "not sent" or null.
   - Spaces only: blocked on New Vendor, New Drawing and drawing Edit (trim). NOT blocked on vendor Edit (Medium 1).
   - Duplicate that differs only by case or spacing: NOT blocked on any screen; only hidden when the list is drawn (Medium 2).
   - Markup injection: safe. Options and values are rendered by React as text and attribute values; nothing uses raw HTML. The project id goes through `encodeURIComponent` (`use-master-lists.ts:37`).
4. The two Edit screens: justified, not scope creep. The same three fields exist on vendor Edit and drawing Edit; leaving them as typed boxes would let Edit put free text back in and would show one field two ways. The change there is small (swap the control, add the hook), stored values and request bodies are unchanged, and the PR body states it openly. The owner should still be told the review named only the two New screens. The trim added on New Vendor (`VendorCreateClient.tsx:42`) is a small behaviour change outside the row, and harmless.
5. Version test: not weakened. `src/lib/pr492-audit-fixes.test.ts:46-53` still reads package.json and the top CHANGELOG heading and requires both to equal one number; the number moved from 0.3.1 to 0.4.0 and one assertion was added (the 0.3.1 heading must still exist). No assertion removed. No other existing assertion was changed or deleted anywhere in the diff; the two existing component test files only gained imports and new cases. Version, CHANGELOG and docs agree on 0.4.0 (see Medium 4 and Minor 6 for the caveats).
6. Playwright vendor test: updated, NOT run by the builder and NOT run by CI (the CI e2e job runs only the local-first configs; `e2e/04-vendors.spec.ts` is not in them). From the diff it should work: `fieldInput` (`e2e/helpers.ts:35-37`) takes the element right after the label, `MasterListField` puts the `<select>` right after the `<Label>` (asserted in `MasterListField.test.tsx`), and `selectOption("Subcontractor")` / `selectOption("Electrical")` are both in the starter lists, so they do not depend on the vendor read. The stored values the spec asserts later are unchanged. No other e2e spec fills these three fields (searched `e2e/`; `08-labour.spec.ts` "Trade" is the labour screen, a different field).
7. CI: see next section. The flakiness is not caused by this PR.
8. Owner wording rules on every new label ("Not set", "+ Add new…", "Choose from the list", "Type the new vendor type", "Type the new trade", "Type the new discipline", and the starter lists): no "I / my", no "Rs" or money text, no tick boxes or Accept buttons, no use of India except as a place (none added). The Devanagari mark and its test are not touched. Pass.

## CI on the exact head
Run 51312045298 (pull_request), head SHA 3046e6bd6b1d9e8246a0470916e761572492bf7e, attempt 3, conclusion success.

Required checks on main (branch protection, strict): Lint, Type Check, Test, Build, Secret Scanning. All five pass on this head (`gh pr checks 527 --required`).

| Check | Required | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|---|
| Lint | yes | pass | pass | pass |
| Type Check | yes | pass | pass | pass |
| Test | yes | FAIL (1 of 8215) | FAIL (1 of 8215) | pass |
| Build | yes | skipped (needs Test) | skipped | pass |
| Secret Scanning | yes | pass | pass | pass |
| Migration guard (additive-only) | no | pass | pass | pass |
| Browser Bundle Service-Role Scan | no | pass | pass | pass |
| Local-first wire conformance (non-required) | no | pass | pass | pass |
| Offline e2e (local-first) | no | FAIL | pass | pass |
| Perf budget | no | skipped | skipped | skipped (did not run) |

The green result came from re-running failed jobs on the same head; no code changed between attempts.

Is the flakiness caused by this PR? No, on the evidence:
- Attempt 1 Test: 8155 pass, 1 fail, in `src/components/AttendanceSheetClient.test.tsx` ("the foot carries a subtotal per ..."). Attempt 2 Test: 8155 pass, 1 fail, same file, a different test ("marking a row prices it from the ..."). On main, run 50340877484 (push, commit b26fb49a, 18 Dec) failed in the same file on a third test ("P / H / A mark the row the keyboard is in", 10 s timeout). Three different tests in one file, one of them on main before this PR: a timing flake in that file.
- `AttendanceSheetClient.tsx` and its test import nothing this PR changed (imports read line by line: ui/button, ui/card, ui/input, ui/table, DataLoadError, SkeletonTable, PageHeading, fetch-json, format-date, GuidedError, error-guide, guided-form, use-submit, use-org-money, attendance-sheet). None of the 18 changed files is among them, and no changed file is under attendance. Builder's statement verified.
- Tests run with `bun test --isolate`, so the new test files cannot leak mocks into that file.
- All OD-11 tests passed in both failed attempts (MasterListField 4, VendorCreateClient 3, DrawingCreateClient OD-11 2, DrawingObjectClient OD-11 1, master-lists file ran).
- Offline e2e attempt 1: `e2e/lf-lifecycle-laptop-safety.spec.ts:185` (B24) failed on `page.reload: net::ERR_ABORTED` and failed its retry; `e2e/lf-dubai-user.spec.ts:126` was flaky; 98 passed. Neither spec touches vendor Type, Trade or drawing Discipline. Passed on attempts 2 and 3.

The flaky AttendanceSheetClient file is a standing risk on main and should be fixed separately; it needed two reruns here.

## Builder outcomes

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| OD-11 vendor type | BUILT | WEAK TEST | Dropdown built on New Vendor and vendor Edit, old values kept and offered; create screen tested, but vendor Edit has no test, the "+ Add new…" click path is untested, and vendor Edit can save untrimmed or spaces-only text (Medium 1, 2, 3, 5). |
| OD-11 vendor trade | BUILT | WEAK TEST | Same code and same gaps as Type; the Playwright spec was updated and not run by anyone. |
| OD-11 drawing discipline | BUILT | CONFIRMED | Dropdown on New Drawing and drawing Edit, fed per project, trims on both saves, Edit keeps an old typed value (tested on both screens); "+ Add new…" click path still untested and case duplicates not blocked (Medium 2, 5). |
| OD-11 per-company master list table | OWNER-DECISION | NEEDS OWNER | Correctly left out: a table needs a migration and a backend deploy in another repo. No migration in the diff (Migration guard passed). Option A or B is the owner's call. |

## What the builder did not mention (looked for)
- Weakened or deleted assertions: none.
- Changes outside the listed rows: the trim on New Vendor; version files; nothing else.
- Payment code, prices, seller identity, legal text, TEST_MODE or switches: not touched.
- Secrets or personal data: none added. Secret Scanning and the bundle scan passed.
- Product flow: unchanged apart from the three fields; request bodies and field names unchanged.
- Vendor Edit not trimming, case duplicates on add, "Not set" on vendor Edit, and the 10 minute vendor list cache: not mentioned by the builder (Medium 1, 2, 3; Minor 2).

## Not verified
- Nothing was run locally (no install, no build, no tests, no browser). All test results are from CI logs.
- Real browser behaviour at 1280 px and 360 px: the look of the native dropdown, the 44 px height on screen, focus moving into the typed box, and the "Choose from the list" button.
- `e2e/04-vendors.spec.ts` against a live backend: not run by the builder, by CI or by this audit.
- The backend (compliance-tracker): whether vendor PATCH trims text, whether a missing `vendorType` / `trade` clears or keeps the stored value, and whether GET vendors and GET drawings return every record or a capped page.
- Whether the branch was ever force-pushed (only the two current commits were read).
- The Perf budget check (skipped in all three attempts; not required).
- The app_versions database row and the ops-register rows for 0.4.0: outside this audit.
