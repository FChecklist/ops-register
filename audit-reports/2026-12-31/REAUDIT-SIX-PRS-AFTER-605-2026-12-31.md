# Independent re-audit: six pull requests after audit 605, 31 Dec 2026

Auditor: a session that wrote none of these changes. Method: diff and surrounding code read at each exact head, CI results, one public `version.json` read. No build, test or browser was run locally; nothing in the product repositories was changed, merged, deployed, sent or paid. Findings marked "by code reading" were not reproduced in a browser. All six heads were unchanged at the end of the audit.

## Verdicts

| Repository and PR | Head | Verdict | Short reason |
|---|---|---|---|
| corporate-luckydraw 62 | `7d6a5f8` | **PASS** | The expired sign-in message now appears; a normal permission refusal does not claim it |
| corporate-luckydraw 64 (on 62) | `6327b2a` | **PASS** | Wording change is correct; contains the fixed 62 |
| corporate-luckydraw 65 (on 64) | `8b24afa` | **PASS** (two small notes) | Publish works and is tested; the other faults are fixed |
| corporate-tambola 126 | `9e404fd` | **PASS** | Room is now left under the button for the bottom tab bar |
| vastu-draw 83 | `0641e2f` | **FAIL** | The report can still name the compass for a North the compass never set |
| corporate-home 64 | `fc3a233` | **PASS** | One live version, and it matches the live site |

## Required checks
No branch in this set reports a required check. All checks pass on all six heads except one on corporate-home 64, "outside links answer (information only)", which is not required.

## corporate-luckydraw 62, 64
Audit 605 faults 1 and 2 are fixed: after a 403 the page asks `whoami`, shows "Your sign-in has run out" only if that is refused too, and the 15-second refresh repaints when this happens. Every sign-in kind that can be refused for role alone may still call `whoami`. Three new tests cover it. Not blocking: Pause and Resume go through `control.js`, so an ended sign-in shows there as a plain refusal until the next refresh.

## corporate-luckydraw 65
Fixed: the publish blocker (with a test that loads both scripts and presses Publish), the co-host box, the doubled country code, the minimum length, the old "start with +" hint and the small unstyled list.

Not blocking (by code reading):
1. A country whose mobile numbers have fewer than 7 digits (for example the Faroe Islands): the number is sent without the country code and refused. The error message says to type "+" and the code, which works.
2. A Brazilian number in area code 55, typed with Brazil chosen, is read as already carrying the country code, so the area code is lost and a wrong number is saved. Fix: apply that rule only when the remaining digits still make a full national number.

## corporate-tambola 126
The button is in the page with an 86px bottom margin; the previous screens' tab bar is at least 52px plus the phone's safe area (about 34px). Not tried on a phone. The new default screens have no bottom bar.

## vastu-draw 83 (FAIL)
Fixed: readings typed while "plan" or "set by hand" is chosen no longer move North; the gap text is linked to the button.

1. **Blocker. Compass can be confirmed without ever setting North.** On a new drawing, before the main door is marked, choose "Compass readings" and type readings on both sides. North is not moved, because there is no door. Mark the main door in step 3 and return to step 6. The compass is still chosen, "Confirm North" is now enabled, and nothing has applied the readings: `useCompass()` runs only when a reading, the correction or the source changes. Confirming keeps the start value (0, or whatever was there) and the report says "North taken from: compass readings at the main door". The same happens when the main door is moved after the readings. By code reading. Fix: apply the compass value when step 6 is shown or when "Confirm North" is pressed (or keep the button off while the compass value differs from North), and clear the confirmation when the main door changes. Add a test for readings first, door second.
2. **The screen says North is set when it is not.** With "plan", "set by hand" or nothing chosen, typing readings with a main door still shows "North is set from door ..." although North no longer moves. Show that line only when the compass is chosen.
3. Smaller: switching from compass to "plan" or "set by hand" keeps the compass number, which can then be confirmed under the new label. On a floor with no main door, typing a reading while the compass is chosen clears an existing confirmation. Arrow-key use of the radios still loses focus.

## corporate-home 64
`KNOWLEDGE.md` now states 2.6.26, commit `6bdb772` in both places; this matches the live `version.json` and the base branch head. The new test keeps the two lines equal.

## For the owner
Nothing needs a decision. Vastu Draw 83 needs a small fix before merge. The other five are clear from this audit; merge and deploy still need the owner.

## Follow-up: vastu-draw 83 at `edfc488` - PASS (replaces the FAIL above for this PR)

Delta `0641e2f...edfc488` and the surrounding code read; `test` and `e2e` pass (no check is reported as required). Not run locally.

- Blocker 1 fixed: the compass value is applied again when step 6 opens and on "Confirm North", and moving or removing the main door on the confirming floor ends the confirmation. A new browser test covers readings first, door second.
- Blocker 2 fixed: "North is set from door" shows only when the compass is chosen. Tested.
- Also fixed: typing a reading on a floor with no main door no longer clears the confirmation.

The builder's two leftovers, both judged **not blocking**:
1. Switching from compass to "plan" or "set by hand" keeps the compass number. It takes a deliberate change of source and a new press of "Confirm North" on a number shown on screen, and the report also prints the compass readings. Worth fixing later, mainly for "plan", where the arrow value from the import is not restored.
2. Arrow keys on the North choices lose focus. The choice is still made and the choices can be reached again with Tab. An accessibility fix for later.

Also not blocking (by code reading): with North confirmed from the compass, changing readings or the correction while on another floor that has no main door leaves it confirmed until step 6 is opened again on the confirming floor.

## Follow-up: corporate-luckydraw 67 at `e529721` (Brazil area code 55) - PASS

Based on the default branch after PR 65. Diff read (2 files); `each-file` and `typecheck` pass (no check is reported as required). Not run locally.

This fixes note 2 under corporate-luckydraw 65 above. A local Brazilian number in area code 55 is now kept whole, a number typed with country code 55 is still not given it twice, a saved number reads back the same, and the server accepts the result. No other country's result changes, because the new length condition is already true for every other dialling code. A new test covers the three cases.

Not blocking (by code reading): the service worker file is unchanged, so a returning visitor can get the old script once before the saved copy refreshes. Note 1 under 65 (countries with very short numbers) is unchanged.

## Follow-up: corporate-luckydraw 67 at new head `2cd8f41` - PASS

Diff read (2 files); `each-file` and `typecheck` pass (no check is reported as required). Not run locally.

The Brazil fix is kept. A country code typed without "+" is now also recognised from 10 digits (for example 65 and 8 digits for Singapore), and only when what is left is a whole number for that country. A national mobile number that merely begins like its own country code still gets the code added. New tests cover both.

Not blocking (by code reading): for Germany and the United Kingdom, an 11-digit number that already starts with the country code but has fewer than 10 digits after it (a landline, not a mobile) now gets the code a second time, where the earlier head did not. The box asks for a mobile number.
