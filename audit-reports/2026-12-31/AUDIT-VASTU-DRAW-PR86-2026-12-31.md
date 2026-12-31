# Independent audit: vastu-draw PR 86 (step-by-step floor tracing)

- Head audited: `b12dd14a39b7a9a963162320c26c1aa6d898733d`; base `main` `f4a446c`. Live site: 1.5.2.
- Compared with: the owner-approved screen pictures (31 Dec 2026).
- Method: diff and code reading, CI logs and CI screenshots, and a small Node probe that runs the PR's `engine.js` and `flow.js` with screen stubs (`vastu-draw-pr86-probe.js`, run as `node vastu-draw-pr86-probe.js <full path of a checkout of the head>`). No local build or browser run. Not tried on a phone.
- Nothing was merged, deployed or changed in the product.

## Verdict: FAIL

CI is green (e2e 306 passed, 7 skipped; unit 211 passed, 0 failed; repeat runs passed), but its new tests use one rectangle with one rectangular verandah and do not reach the cases below.

## Blocking

### F1 (Critical) An open area can add open sky to the counted area and move the centre
`flow.js` `addSpace` checks that the counted area is unchanged only for roofed shapes. An open area that closes off a pocket against the house leaves an unnamed space, and unnamed spaces are counted. Reproduced with the probe:
- U-shaped house of 300 sq ft. One verandah drawn across the mouth. Counted area becomes 400 sq ft and the centre moves from y=166.7 to y=200 plan units (20 units per foot). The courtyard is now "house".
- Rectangle of 300 sq ft. Verandah and a second open area that overlap. Counted area becomes 315 sq ft.
No message is shown. This breaks the owner rule "no open area without a ceiling".

### F2 (Critical) Stairs lose their name, and the room's name lands on them
Mark stairs (step 5) away from the outer wall, then slide round the room that contains them and call it "Living room". Probe result: `(no name):225, Living room:16, (no name):75` - the 16 sq ft stair square is now "Living room", "Stairs" is gone and the living room has no name. "Count stairs" then cannot work. The same applies to a lift. Cause: `E.setName` removes every name inside the room's outline and writes the new name at the outline's centre, which here is inside the stairs. The flow asks for stairs before rooms, so it produces this order itself.

### F3 (Major) An uploaded picture is blurred while open areas, stairs, lift and rooms are traced
In `flow.js` `board()` no later stage removes the blur: from step 3 to the end, everything except a 30 px band along the outer wall is drawn with a 3 px blur at 50% opacity. The user is asked to slide round rooms and stairs that can barely be seen, and there is no way to switch it off (the tool bar is empty). CI has no picture test after step 3, and its picture has nothing inside it.

### F4 (Major) A wrong corner can become impossible to remove
Undo history is kept in memory only. After a page reload (common when a phone drops a background tab) or a floor switch, "↶ Undo" on the corners step does nothing. A crossed or misplaced corner then gives "Press Undo and mark the corners going round in order" for ever. The only exits are "Draw walls by hand instead", which leaves the step flow, or "Start again", which removes all floors.
Related: after "Back" from step 3 to the corners, "Undo" first undoes the stage change and jumps forward again instead of removing a corner.

### F5 (Major) Room names read from the picture or PDF are thrown away
"All corners marked" replaces the plan with an empty one (`plan = E.empty()`), so `plan.names` from the plan reader is lost without a question. The reader's last screen still says these names "appear when the walls around them are closed".

### F6 (Major) One tap on a floor choice creates an empty floor
With a drawing open, tapping "First floor" adds a floor at once (`pickFloor` -> `addFloor`). Tapping back to "Ground floor" leaves the empty floor. "Whole building" and the report's building page then say that floor needs its outer walls, until the user finds "Delete this floor". A user who meant to rename the open floor gets a new one.

## Should fix

- M1 The last side of the outer wall is not squared. Each tap is straightened against the one before, the closing side never is (the old wall tool did this). Probe: a 15 x 10 ft rectangle with the last tap 0.7 ft off counts 147 sq ft instead of 150, with a slanted wall and no message.
- M2 A wrong door, window or gate cannot be moved or deleted in the flow ("Edit plan" is hidden). Tapping the same place again with Door chosen stacks a second door (probe: 2 doors), and both are listed in the report.
- M3 Step numbers go backwards: after rooms (step 7, 8, 9 ...) the next screen is "Step 4: Place items". The approved pictures continue with 10, 11, 12.
- M4 On step 3 the small picture of the whole wall is below the visible area at 360x740 and 390x844 (CI screenshots). The approved picture shows both.
- M5 An upper floor or basement can finish the flow with no door, but the ten-step list still needs a door at step 3 and locks steps 4 to 10 for a user who goes back to it.

## Minor and notes

- A gate is stored as `type:"window", gate:true`, so it is not an entrance and is not in the report's door table. "Edit plan" calls it "G1 (window)", and a phone still on 1.5.2 opening the file would show it as window "WN1".
- A DXF file without units now starts the step flow (`S.dxfPerFt` is 0), although the PR says CAD files open as before. The "walls found" button still works.
- Corners marked on a floor that has no walls yet move with it when another floor name is picked.
- At 360 px the "Verandah" choice touches the next one. Step 1 keeps the title "Upload the drawing" (approved: "Which floor now?").
- `sw.js` still has `VERSION = "1.5.2"` with a new file in the list: raise the version at release.

## Checked and found in order

- Older saved drawings have no flow record and open on the usual screens (code and CI test). A damaged flow record is dropped, the drawing is kept.
- DXF files with units keep their walls. "Draw it myself" and "walls found in my picture" both have a way out of the flow.
- Gates are excluded from doors; the main door is required on the ground floor only; "Tick to confirm" waits for every side. No side length was found that cannot be traced, given repeated strokes (code reading only).
- Rectangle journey: verandah, stairs and rooms leave area and centre unchanged (CI).
- Stairs screenshots at 360 and 390 px: controls fit. No lift screenshot, no 320 px run, no picture on the rooms step.

## Suggested tests to add with the fixes

U-shaped house with a verandah across the mouth; overlapping open areas; stairs inside a room; reload on the corners step then Undo; a picture with inner lines traced to the rooms step; names read from a plan still present after the corners step.

## Re-audit at head `ad0d5b2be6f711096970ce5c3e70b9c82f6a84fc` (31 Dec 2026)

Method as above; probe `vastu-draw-pr86-probe-reaudit.js`. CI green: e2e 309 passed, 7 skipped; unit 219 passed, 0 failed.

### Verdict: FAIL (one blocker, which the first audit missed)

**R1 (Critical) A garden or verandah drawn all round the house takes the house out of the count.** At step 4, slide round a shape that encloses the house, such as a narrow garden on all sides, or a verandah on three sides drawn as one box. The app names the house itself "Verandah" as well as the ring. Probe: counted area 300 sq ft becomes none, and there is no centre. No message is shown. If rooms are then traced, only the roomed parts are counted. The same shape was also wrong at `b12dd14` (the house was named and only the ring counted); the first audit did not test it. Fix tried in a scratch copy and confirmed by the probe: in `addSpace`, for open areas choose only spaces whose spot is outside the outer wall (`roofed || !E.inside(s.q, outline())` in the `mine` filter).

### Should fix

- R2 (Medium) Stairs can still lose their name. Draw a "Hall" round the stairs, then rooms that leave less of the hall than the stairs' own size: the stair square is renamed "Hall" and "Stairs" is gone. The step that gives a room its old name back can pick the stairs. Fix confirmed in the scratch copy: add `(fixedName(o.name) || !fixedName(s.f.name))` to that search.

### The first audit's findings

| Finding | Result at `ad0d5b2` |
|---|---|
| F1 courtyard and overlapping open areas counted | Fixed (probe: both stay 300 sq ft) |
| F2 room drawn round stairs takes their name | Fixed for that case; see R2 |
| F3 picture blurred on later steps | Fixed (code and CI screenshot of rooms on a picture) |
| F4 wrong corner cannot be removed | Fixed (probe: Undo removes a corner with no history) |
| F5 room names from the plan lost | Fixed (probe: kept and offered when the room is traced) |
| F6 one tap adds an empty floor | Fixed (asks first; a bare floor is not left behind; code reading) |
| M1 closing side not squared | Fixed (probe: 150 sq ft) |
| M2 no delete, stacked doors | Fixed (probe: one door after two taps; delete works after reload) |
| M3 step numbers go backwards | Fixed (CI). A few texts still say the old numbers, for example "Move objects (step 4)" |
| M4 whole-wall map out of sight | Fixed (CI screenshot at 360 px) |
| M5 upper floor with no door locks steps | Fixed (code reading) |
| DXF without units | Fixed (code reading) |

Minor, new: on step 4 the Delete buttons for doors, windows and gates push below the visible panel at 360 px (scrolling reaches them).

## Third audit at head `f09483e01ef82cec1e6c958c73a580221d900a4e` (31 Dec 2026)

Method as above; probe `vastu-draw-pr86-probe-3.js`. CI: unit 222 passed, 0 failed. e2e 309 passed on one run; the other failed once (308 passed, 1 failed: `guided.spec.js` "step 2: the explanation and the confirm button are both in sight" at 360x740) and passed when run again, so that test is flaky.

### Verdict: FAIL (one blocker)

**T1 (Critical) Rooms traced after a garden all round are named after the garden.** The two reported cases are fixed at the moment the open area is added. The next step breaks: on the same house, add one room and the rest of the house is named "Verandah".

| Steps after a garden drawn all round a 300 sq ft house | Counted |
|---|---|
| nothing more | 300 |
| one room (75 sq ft) | 75 |
| a second room | 150 |
| stairs instead of rooms | 25 |
| a second open area | none |

No message is shown. Cause: when a shape is added, each space that had a name gets it back in a part of its old outline that lies outside the new shape. The garden's outline encloses the house, so the house qualifies. The new tests check only the state right after the open area.

Fix tried in a scratch copy: remember for each named space whether it lay inside the outer wall, and give its name back only to a space on the same side (`E.inside(s.q, outline()) === o.house`). With it every case above counts 300 sq ft, the earlier probe cases are unchanged and `flow.test.js` passes (11 of 11). Add a test that traces a room, stairs and a second open area after a garden all round.

The stairs-in-hall case (R2) and the old step numbers in the stage message are fixed.

### Compass: main door onto a verandah (builder's observation)

- **Real.** With the main door on a wall that has a traced verandah or garden outside, compass North is refused: "The main door is not on an outside wall. Mark the outside door as main (step 3)." `doorInward` in `compass.js` counts every closed space as house, the open ones included.
- **Live 1.5.2 does the same.** `compass.js` and `engine.js` are identical on `main` and at this head, the deployed `compass.js` matches, and the probe gets the same refusal from the live code for a verandah drawn with plain walls. PR 86 did not introduce it, but its step 4 asks every user to trace verandahs, so it will be met far more often.
- **Does it block?** Not this merge by itself: North can still be set from the plan's arrow or by hand. It should be fixed before this flow is released. The message advises marking another door; a user whose readings were taken at the real main door and who follows it would get a wrong North.
- **Fix tried in the scratch copy:** skip left-out spaces in `inHouse` (`r.some(f => !skip(f) && ...)`; the probe copy used `!D.leaveOut[f.name]`). The door is then accepted for a verandah and for a garden all round. A verandah that the user has ticked to count would still be refused.

## Fourth audit at head `0f8e742028f63be77fb75503777ede3349953287` (31 Dec 2026), judged fresh

Method as above; probes `vastu-draw-pr86-probe-4.js` and `-probe-fuzz.js`, and the earlier probe cases run again. CI: unit 234 passed, 0 failed; both e2e runs 309 passed, 7 skipped, first attempt. No local browser run, not tried on a phone.

### Verdict: PASS (no blocker found), with one item to fix before release

Names are now worked out from the record of the traced shapes and the outer wall.

- Every earlier failing case (courtyard, overlapping open areas, garden all round with rooms, stairs or a second open area after it, stairs in a hall) now gives the right count and names.
- Random run: 11,000 floors of up to six rectangles on rectangle, L and U outlines. No case where the counted area or centre differed from the outer wall's, an outside space was not open, an inside space got an open name, or stairs lost their name.
- Undo restores the record with the drawing; delete and reload behave as before; a damaged record only drops the step flow.
- Old saved drawings have no flow record. For them only the drawing order and name position of a space lying inside or all round another changed (CI golden master passes). DXF handling is unchanged since the last audit.

### Compass change
By construction no door accepted before can give a different North: the new rule runs only when both sides of the main door are closed spaces, which was refused before. When exactly one side is closed, the old code path is unchanged. A main door onto a verandah or garden is now accepted, including one drawn with plain walls (probe).

### Fix before release (does not block the merge)

**E1 (Medium) Edit plan during tracing leaves the recorded outer wall behind.** `D.flow.outer` is not updated when walls are moved in "Edit plan", and names are now judged against it. Probe: outer wall dragged out by 10 ft (house 450 sq ft), then one more room traced: the old part of the house is named "Open area" and the count drops to 225. The path is narrow (by code reading: reload or go back to step 1 in the middle of tracing, open another step, move an outer wall, return and trace again) and the space is visibly labelled. Fix: end the step flow (or take the new outline) when the outer wall is edited outside it.

### Limits that do not block
The message to the auditor mentions limits stated by the builder; none are written in the PR text, commit messages, comments, README or tests, so these are the ones found here.

- A verandah or garden that the user has ticked to be counted is still refused by the compass; North can be set by hand or from the plan arrow.
- Where shapes overlap, stairs and lift win, then the smaller shape. Redrawing a room clearly larger to correct its name renames only the extra part; redrawing the same outline renames it.
- After a reload a wrong room, stairs or open area cannot be undone; on step 4 "Undo" then removes the newest door, window or gate instead.
- Not tried on a real phone.

## Delta audit at head `6415eedcd35fa15fd4f541ecf611204b19ca41e6` (31 Dec 2026)

Change since `0f8e742`: walls changed outside the step screens end that floor's tracing. Method as above; probe `vastu-draw-pr86-probe-5.js`, which runs the real `planChanged` of `app.js` after each change. CI: unit 238 passed, 0 failed; both e2e runs 309 passed, 7 skipped, first attempt. No local browser run.

### Verdict: PASS (the earlier PASS still holds; E1 is fixed)

- **Normal flow:** 4,000 floors and 41,957 random actions (open areas, stairs, rooms, doors, delete door, Undo, reload, back and skip, corners again). Tracing never ended unexpectedly. Also not ended: corners changed after a room, then another room.
- **By code reading:** the ending happens only after a change of corners or walls saved through `commit`. Floor switch, add and remove floor, Undo, Redo, opening a saved file, renaming rooms, sizes, items and doors do not end it. A new picture starts a new record.
- **Hand edits:** outer wall moved (450 sq ft stays counted), a wall drawn after a reload, and a wall deleted each end the tracing with no "Open area" inside the house. The builder's tests also check that Undo brings the tracing back.
- **Earlier probes:** all earlier cases give the same results, the random shape runs again show no violation, and `engine.js` and `compass.js` are unchanged.

### Minor, not blocking (code reading)

- The "tracing has ended" message can be replaced at once by another message from the same edit ("Wall deleted with ... doors or windows", "Two walls now cross"), so it may not be seen.
- After a reload there is no Undo, so the ending is then permanent. The drawing and its names are kept.
- If all walls are deleted by hand, "Draw it myself" does not start the step screens again for that floor; a new picture or "Start again" does.
