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
