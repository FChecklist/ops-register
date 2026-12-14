# VDRW (Vastu Draw): single-screen design

Project VDRW. Repo FChecklist/vastu-draw. Live 1.0.8. Sync OFF, offline only.
Status: DESIGN ONLY. No code was changed, cloned, pushed or deleted. Source was read with `gh api` (raw file contents) from FChecklist/vastu-draw (main) and checklists/CL-VDRW.csv in FChecklist/ops-register.
Date: 2026-12-14. Language: English (no Hindi work in this design).

Numbering used below: the app shows steps as "1 Details" to "10 Report". In code they are `stepNo` 0 to 9 and `go(n)` takes the 0-based number. This document writes "Step 3 (go(2))" so both are clear.

---

## 0. What I could and could not verify

Read in full: app.js, engine.js, compass.js, views.js, floors.js, photos.js, compare.js (the stages and Compare screen; it is the file after photos.js in the repo), merge.js, phone.js, laptop.js, phone.css, laptop.css, index.html, README.md, VERSIONING.md, _headers, check_version.py, CHANGELOG.md (top entries), docs/technical/SCREEN_REGISTER.md, CL-VDRW.csv (all 100 rows), the headers of 5 e2e specs.

Read only in part: import.js (function list, apply(), finish stage), sync.js (first 60 lines and the button text), reader.js, ocr.js, pictures.js (function lists only), app.css (only `touch-action` and print rules).

Not read: version.json, DEPLOYS.md, .github/workflows files, most e2e specs, the unit-test files, sample.html, privacy/terms text.

NOT DONE (so nothing below is measured):
- I did not run the app, open the live site, run any test, or use a phone. Every statement about behaviour is from reading code.
- Performance on old phones is reasoned from the code (section 5.3), not measured. No timing numbers are given on purpose.
- I did not check how the existing .draw files in the wild look, only what `openFile`/`normalize` accept.
- The SCREEN_REGISTER.md is out of date in places (it says version 1.0.6 and describes Compare as "compare two plans"; the code compares Before/Suggested/After stages). I used the code, not that file.

Two things in the owner request I interpreted. Both are listed in section 9 for confirmation:
(a) "rotate snaps to the compass angle" = a magnet at the angle computed from the compass readings (plus optional other magnets).
(b) "chakra fixed, drawing slides" = the slide is visual only unless the owner chooses the manual centre (section 5).

---

## 1. Inventory of today's steps and where each goes on the single screen

Facts from code that shape the design:
- One SVG `#board` is redrawn by `draw()`. `stepNo` decides what it shows: flat plan (steps 1,2,3,4,5,7,9,10 view), or the chakra (stepNo 5, "Chakra & North") or the bar chart (stepNo 7, "Area chart"). The chakra picture today is the plan, faint, turned by `D.north` under a fixed chakra, centred on the centre of gravity (`chakraSvg`).
- The side panel `#side` is rebuilt by `stepPanel()` for each step. Tools in `#tools` come from `TOOLS` plus step-specific buttons.
- State lives in one object `D` (saved whole to localStorage key `vastudraw.app` by `save()`); photos live in IndexedDB `vastudraw/photos`. Undo/redo = whole-`D` JSON snapshots, max 40.
- Direction names (zones) appear only when `ready()` = centre confirmed (`D.confirmed`) AND North confirmed (`D.mapped`). Any change to `D.plan` (walls, nodes, room names) sets `D.confirmed=false` in `commit()`. Changing North sets `D.mapped=false` in `setNorth()`.

| UI step (code) | What it does today | Where it goes on the single screen |
|---|---|---|
| 1 Details (go(0)) | Upload PDF/image/DXF (opens PlanReader), "Draw it yourself" (jumps to Step 2), form: client name, house/flat no., property type, floor, astrologer; floors: add / copy / delete | First-run empty-state card on the canvas (Upload / Draw by hand / Open .draw). The form becomes the "About this plan" panel (section 7). Floors become the floor switcher in the top bar (`floorBar`, `floorTools` reused). |
| 2 Trace walls (go(1)) | Tools: Wall, Move corner, Delete wall, Pan; Upload; Hide/Show traced photo; list of rooms; New drawing | Mode Draw with tool Wall / Erase. "Move corner" and "Pan" are no longer tools: they are what Edit mode does by default. Photo backdrop toggle and Upload sit in the canvas toolbar. New drawing in the menu. |
| 3 Rooms & openings (go(2)) | Tools: Name room, Real length, Door, Window, Select; room-name table; printed-vs-measured table + "Set size from printed sizes"; ceiling height; door/window inspector (main door, delete, width, height, position %) | Panel tab "Plan". Name room = tap a room, then "Name" in the inspector (and the room table stays). Real length = select a wall, inspector button. Door/Window = Draw-mode tools. Opening inspector reused as is. |
| 4 Place & edit (go(3)) | Object groups, tap-to-place, item inspector (rotate, copy, delete, size, facing, colour, note), object list with search, stage bar Before/Suggested/After, Compare, protect/allow | Panel tab "Objects". Placing = Draw-mode tool. Stage switcher stays in the top bar (it applies to every tab, as `stageBar` does from step 4 on today). Compare overlay reused unchanged. |
| 5 Centre (go(4)) | Tick which open areas count, counted area, Confirm centre, common point for several floors | Panel tab "Centre". Centre dot always drawn on the canvas. |
| 6 Chakra & North (go(5)) | Compass readings (3 in, 3 out), declination, result text, door-inward logic, manual North (number + slider), Confirm North, scope bar (floor / chosen rooms / whole building) | The chakra overlay is on the canvas at all times. Panel tab "North" holds the compass panel, manual North, Confirm North and the scope bar. |
| 7 Entrances (go(6)) | Door table: door, wall, 32-part gate, zone | Panel tab "Doors" (`doorTable`, reused). Door labels already on the canvas. |
| 8 Area chart (go(7)) | Bar chart of 16 zones + zone table + higher/balanced/lower | Panel tab "Chart" (`chartSvg`, `zoneTable`, reused). The chart is no longer a full-board view; it is drawn inside the panel. |
| 9 Photos (go(8)) | Room-by-room photo / colour / comment for each wall, door, window, object | Panel tab "Photos" (`photoPanel`, reused). Wall colour lines drawn on the canvas (`paintSvg`). Tapping a room on the canvas selects it in this tab (as `openRoomAt` does now). |
| 10 Report (go(9)) | Astrologer's notes, room pages option, Open report, Download drawing, Open a drawing, New drawing | Panel tab "Report". Report sheet (`report()`, `#sheet`) unchanged except the header (section 7) and the manual-centre mark (section 5.5). |
| Sync button (sync.js) | Shows "Sync is not available yet" | Stays in the menu, unchanged. Sync stays OFF. |
| Compare overlay (compare.js) | Plans side by side, change tables; phone shows one plan with stage buttons | Unchanged overlay, opened from the stage switcher. |
| Phone: step picker, room bar, panel handle (phone.js) | Select to choose step; room chips; panel can be bigger / hidden | Step picker becomes a tab picker. Room chips and the panel handle stay. |
| Laptop: left rail with steps + rooms, keyboard (laptop.js) | Arrows move, R rotate, Del delete, Ctrl+Z/Y | Rail shows tabs + rooms. Keyboard kept and extended to every selected thing. |

---

## 2. Feature-parity table: every CL-VDRW row

Rule: "Unchanged" = the row is about the repo, legal text, release process or a module this design does not touch; it must be re-checked after each phase but no screen work is needed. "Panel/mode" rows name the place on the new screen. "Retired (needs owner)" = the row's wording only makes sense with ten steps; a replacement row is proposed. Only 3 rows are in that state. Status words are as read in CL-VDRW.csv today.

| Row | Point (short) | Today | In the new screen / effect | Re-check |
|---|---|---|---|---|
| 001 | Owner confirms VDRW = AstroVastu product | YES | Unchanged (governance) | no |
| 002 | PROJECTS.json VDRW entry | YES | Unchanged | no |
| 003 | dossier/vdrw.md | YES | Unchanged; add a line on the single-screen release | yes, at release |
| 004 | CL-VDRW.csv exists | YES | Unchanged; new rows proposed in section 8 | yes |
| 005 | INDEX.md row | YES | Unchanged | no |
| 006 | README row for plans/ | YES | Unchanged | no |
| 007 | REG-WORKLOG row | YES | Unchanged | no |
| 008 | Pages project name vastu-draw | YES | Unchanged | no |
| 009 | version.json vs VERSION each release | YES | Unchanged; check_version.py still applies | yes |
| 010 | AstroVastu name clash decision | YES | Unchanged | no |
| 011 | Product manifest in dossier | YES | Unchanged | no |
| 012 | Audit saved | YES | Unchanged | no |
| 013 | Choose licence | YES | Unchanged | no |
| 014 | LICENSE file | YES | Unchanged | no |
| 015 | Draft privacy notice (sync relay etc.) | YES | Unchanged. Question 9.6: About form keeps names on device only; owner to confirm the notice wording still fits | owner |
| 016 | Owner approves privacy wording | YES | Unchanged | no |
| 017 | Privacy page published | YES | Unchanged; link stays visible in the top bar on phone (see 3.1) | yes |
| 018 | Draft terms | YES | Unchanged | no |
| 019 | Owner approves terms | YES | Unchanged | no |
| 020 | Refund text (only if paid) | YES | Unchanged | no |
| 021 | Free or paid decision | YES | Unchanged (free) | no |
| 022 | Payment path if paid | YES | Unchanged (no payment in app) | no |
| 023 | Copy never says "guaranteed", no remedies | YES | All NEW strings (centre-moved notice, hints, handle labels) must pass this rule | yes, new text |
| 024 | India-only wording, no address in legal text | YES | Unchanged. About form must not add an address to legal text | yes |
| 025 | "US$" never "USD" | YES | No money in the new screen | quick |
| 026 | Attribution link for PaddleOCR, ONNX, pdf.js | YES | Header link "Open-source notices" stays in the top bar | yes |
| 027 | No secrets in repo | YES | Unchanged; new files scanned | yes |
| 028 | No personal data in repo | YES | Test fixtures for About must use made-up names | yes |
| 029 | README | YES | README updated for new files and the single screen | yes |
| 030 | CI runs `node --test` | YES | Unchanged; new unit tests join | yes |
| 031 | CI JS syntax check of all .js | YES | New .js files must be picked up (not verified how the check lists files) | yes |
| 032 | release.sh in repo | YES | Unchanged | no |
| 033 | Release check: live version.json = VERSION | YES | Unchanged | no |
| 034 | .gitignore for artifacts | YES | Unchanged | no |
| 035 | CHANGELOG one entry per tag | YES | New entries 1.1.0 and 2.0.0 | yes |
| 036 | DEPLOYS.md rows match tags | YES | New rows at deploy | yes |
| 037 | robots.txt / noindex | YES | Unchanged | no |
| 038 | _headers (no CSP, no-cache version.json) | YES | Unchanged. No new permission needed (no device compass sensor is used; readings stay manual) | yes |
| 039 | Relay URL in one place | YES | Unchanged (sync.js untouched) | no |
| 040 | Out-of-date TEST-REPORT files | YES | Unchanged | no |
| 041 | Main protected, PR only | NO (closed by owner decision) | Unchanged; work by PR | no |
| 042 | Tag every release | YES | Tags v1.1.0, v2.0.0 | yes |
| 043 | Re-run the unit tests, save output | YES | Re-run at each phase | yes |
| 044 | Regression test for each 0.13.1 fix (7) | NO, partial | Unchanged status. Their selectors (`go(3)`, `sel`, `#toast`) must still work (see 8.4) | yes |
| 045 | Photo-per-place rule test | YES | Panel "Photos" (`photoPanel`, `placeGroups`); logic untouched | yes |
| 046 | Palette name to hex test | YES | `COLOURS` in photos.js untouched; Photos panel and item colour | yes |
| 047 | Compass readings outside 0-360 filtered | YES | Panel "North" (`compass.js`, `E.compass`) untouched | yes |
| 048 | Size limits (0 < v <= 200 ft; 0.5-2000 ft) | YES | Object inspector and "Real length"; same checks, also for any new size entry | yes |
| 049 | Sync join refuses empty code | YES | Unchanged (sync.js) | no |
| 050 | Sync code 12 chars, allowed alphabet | YES | Unchanged | no |
| 051 | Relay sees only ciphertext | NO (blocked) | Unchanged | no |
| 052 | Merge counters, no duplicate numbers | YES | merge.js untouched. New keys (`align`, `centreManual`, `confirmedAt`, `info.date`) go through the generic merge; add a merge unit test for them | yes |
| 053 | Report has compare tables, no remedies | YES | Report tab; header changes only (section 7); manual-centre mark added | yes |
| 054 | Run the ten-step flow live (laptop and phone) | NO, partial | RETIRED (needs owner) as worded. Proposed replacement: "walk every panel tab and every mode on live, laptop and phone" | owner |
| 055 | Sync two-session check live | NO (blocked, owner) | Unchanged | no |
| 056 | Compare check (35 checks) live | YES | Compare overlay unchanged; re-run | yes |
| 057 | 20-room, 260-object test | YES | Must still pass; extended with a drag-performance run (section 8) | yes |
| 058 | Smoke probe count for 0.13.1 | NO (open) | Unchanged (history) | no |
| 059 | OnePlus: ten steps at 360 px | YES (on 1.0.8) | RETIRED (needs owner) as worded; replacement: panel walk at 360 px plus the new touch rules (3.3) | owner |
| 060 | OnePlus: sync phone to live | NO (open) | Unchanged | no |
| 061 | OnePlus: compare on phone | NO (open) | Compare overlay, phone mode kept | yes |
| 062 | OnePlus: photo list ~200 photos | NO (open) | Panel "Photos" | yes |
| 063 | Laptop: ten steps at 1366x700 | YES | RETIRED (needs owner) as worded; replacement as 054 at 1366x700 | owner |
| 064 | Laptop: keyboard (arrows, R, Delete, Ctrl+Z) | YES | Kept; extended to every selected thing (4.5) | yes |
| 065 | Laptop: Delete ignored behind Compare and Sync | YES | Kept; the guard in laptop.js must also cover any new keys | yes |
| 066 | Owner: real-device sync | NO (blocked) | Unchanged | no |
| 067 | Owner: compass at real door | NO (blocked) | Panel "North" | owner |
| 068 | Compare compass vs phone app | NO (blocked) | Panel "North" | owner |
| 069 | Save device evidence | NO (open) | Process | no |
| 070 | Log device bugs in pending.csv | NO (open) | Process | no |
| 071 | Compass method in dossier | YES | Unchanged | no |
| 072 | "Estimate" label decision | YES | Compass result text kept (`compassResult`) | yes |
| 073 | Warning if averages differ >10 deg | YES | Kept (`compassResult`) | yes |
| 074 | No remedy text on any screen | YES | Rule check on all new strings | yes |
| 075 | Only astrologer report has analysis | YES | Rule check; the canvas only measures | yes |
| 076 | Before / Suggested / After labels | YES | Stage switcher in top bar | yes |
| 077 | Before-lock message clear | YES (judgement) | Message kept; Question 9.4 on extending protection to walls | owner |
| 078 | Room label rule | YES (judgement) | `tidyLabels` kept and extended to chakra labels | yes |
| 079 | Photo placeholder text | YES (judgement) | Panel "Photos" text unchanged | no |
| 080 | Owner signs off wording | YES | New wording needs a new sign-off | owner |
| 081 | Room-count limit for sync | YES | Unchanged | no |
| 082 | Per-IP rate limit in Worker | YES | Unchanged | no |
| 083 | 7-day idle wipe fake clock test | YES | Unchanged | no |
| 084 | 5 MB drawing through relay | NO (blocked) | Unchanged | no |
| 085 | 8-socket limit and reconnect | NO (blocked) | Unchanged | no |
| 086 | Key never sent to server | YES | Unchanged | no |
| 087 | PBKDF2 250k matches docs | YES | Unchanged | no |
| 088 | Pairing alphabet excludes 0 O 1 I | YES | Unchanged | no |
| 089 | Export and re-import on new device | YES | Report tab buttons "Download drawing", "Open a drawing" (same code); also in empty-state card | yes |
| 090 | Altered file refused safely | YES | `openFile` / `normalize` / `safe` untouched | yes |
| 091 | Choose next version | YES | 1.1.0 then 2.0.0 (section 7) | yes |
| 092 | Update VERSION, version.json, CHANGELOG, header together | YES | Per release | yes |
| 093 | Run release script | YES | Per release | yes |
| 094 | Owner approves deploy (Gate D) | YES | Per release | yes |
| 095 | Deploy, record deployment and rollback IDs | YES | Per release | yes |
| 096 | Live version.json equals tag, hashes match | YES | Per release | yes |
| 097 | Append registry rows with commit SHA | YES | Per release | yes |
| 098 | Update dossier and CL-VDRW | YES | Per release; add rows from section 8 | yes |
| 099 | PRs in ops-register and vastu-draw, owner approves | YES | Per release | yes |
| 100 | Report commercial status per GATES.md | YES | Per release | yes |

Count check: 100 rows listed above (001 to 100). Retired (needs owner): 054, 059, 063 only. No feature in the app is retired.

---

## 3. Layout sketches

### 3.1 Principles
- One canvas. The chakra (16 zones, 32 gates, rings) is fixed in the middle of the canvas. The drawing sits under it, semi-transparent overlay: chakra lines and labels drawn over the plan with an opacity control (default about half; stored on the device, not in the drawing).
- Top bar keeps: product name, the "139" mark (owner rule, mandatory, `.m139`), version, and the links Views sample, Privacy, Terms, Open-source notices. IMPORTANT: on phone the Privacy and Terms links must stay visible in the top bar, not behind a menu. e2e/phone-layout.spec.js checks `header a[href="privacy.html"]` is visible at 360 px (rows 054/059 history, fix PHONE-2 in 1.0.8).
- Panels are tabs: Plan, Objects, Centre, North, Doors, Chart, Photos, Report. Same content as today's steps 3 to 10, in the same functions.

### 3.2 Phone (360 x 800, portrait)

```
+-----------------------------------------+
| Vastu Draw   139   v2.0.0  Privacy Terms| <- wraps to 2 lines allowed (as 1.0.8)
| [About ⓘ] [Floor: Ground v] [Stage: Before v] [☰]
| [ Edit | Draw | View ]      [↶][↷] Saved ✓ 10:42
+-----------------------------------------+
| (room chips: Whole plan | R1 | R2 ... )  |
|                                         |
|        .  N  .                          |
|     .   \ | /   .      chakra fixed,    |
|    W ----(+)---- E     plan under it,   |
|     .   / | \   .      semi-transparent |
|        .  S  .                          |
|   [centre dot]  [⟲ rotate ring handle]  |
|   floating: [Fit] [Chakra opacity] [⊕]  |
|   badge: "Centre moved - re-confirm"    |
+-----------------------------------------+
| ▲ Bigger panel                          |  <- existing handle (3 sizes)
| [Plan][Objects][Centre][North][Doors]...|  <- tab strip, scrolls sideways
| panel content (30% height, 56% tall)    |
+-----------------------------------------+
```
Phone rules: panel hidden state ("gone") gives the canvas the full height; the mode switch and undo/redo stay above the canvas, never inside the panel. Touch targets 44 px (existing `body.phone` CSS already forces `min-height:44px`). Handles are 24 px drawn, 44 px hit area.

### 3.3 Laptop (1366 x 700)

```
+--------------------------------------------------------------------------+
| Vastu Draw 139 v2.0.0  Views sample  Privacy  Terms  Open-source notices |
| [About ⓘ] Floor[Ground v] Stage[Before|Suggested|After][Compare] [☰]     |
| [ Edit | Draw | View ]  tools: [Wall][Erase][Door][Window][Place v]  [↶][↷][-][+][Fit]
+--------+---------------------------------------------+------------------+
| Tabs   |                                             | panel (360 px)   |
| Plan   |                                             | [Plan|Objects|   |
| Objects|          canvas: chakra fixed + plan        |  Centre|North|  |
| Centre |                                             |  Doors|Chart|    |
| North  |      cursor: arrow / grab / resize hints    |  Photos|Report]  |
| ...    |                                             |                  |
| Rooms  |                                             | inspector of the |
| Whole  |                                             | selected thing   |
| R1 R2  |                                             |                  |
| Keys   |                                             |                  |
+--------+---------------------------------------------+------------------+
| status: x,y ft | North 213.4° (snapped to compass) | Centre: confirmed   |
+--------------------------------------------------------------------------+
```
The left rail replaces today's step list; the arrows/R/Del/Ctrl+Z hint (`.keys`) stays.

---

## 4. Interaction rules

### 4.1 Modes
- Edit (default, always available): everything on the drawing can be selected and dragged. No tool is active. Tap on empty canvas deselects. Drag on empty canvas pans the camera. Two fingers (or wheel) zoom.
- Draw: one explicit tool at a time: Wall, Erase wall, Door, Window, Place object (choose from groups), Name room, Real length (the same tools as today's `TOOLS` and the placing flow). After one action the tool stays (as today) and a visible "Done" returns to Edit. Escape also returns to Edit (today Escape cancels a pending wall start or placing).
- View: read-only. No handles, no drag edits; the chakra is full strength; tapping an object or room shows its zone, size and name (read-only inspector). For showing a client. Rotation/slide of the chakra overlay is also locked.

### 4.2 Selecting
- Hit order, top first: handles of the selected thing; door/window; object; corner; wall; room area. Existing tests: `itemAt` (smallest area first, topmost), `openingAt`, `wallAt` (nearest wall within `tol()`), `E.snap`. They are reused; only the order across them is new.
- Touch tolerance: `tol()` is 16 screen px today. Proposal: 22 px for touch, 12 px for mouse (by `pointerType`). Not tested; adjust on the OnePlus.
- Several things under one finger: a second tap at the same place cycles to the next thing (corner, wall, object). A long press shows a short list to pick from. (New.)
- One selection at a time, as `sel = {t:"wall"|"op"|"item", id}` today; add `t:"node"` for a corner. No multi-select in this design (Question 9.9).

### 4.3 Dragging (Edit mode)

| Thing | Drag does | Reused | New |
|---|---|---|---|
| Corner | Moves the corner; dropping on another corner joins them | `E.moveNode`, `E.mergeNode`, `walls()` (keeps openings on walls) | Works on every panel, not only Step 2 with "Move corner" |
| Wall (new) | Moves both end corners by the same amount; neighbouring walls stretch because corners are shared. Straight walls move sideways only unless Shift/long-press | `E.moveNode` twice, `E.mergeNode` for both on release, `E.straighten` | `moveWall` helper |
| Door or window (new) | Slides along its wall; if dragged near another wall it jumps to that wall. Position clamped to 2%..98% like the inspector | `E.nearestWall` (gives wall and t), `E.openingPoint`, `E.keepOpenings` | drag handler; clamp so the opening stays inside the wall |
| Object | Moves (offset kept, as today) | existing item drag, `itemAt`, `locked()` | works on every panel |
| Object rotate handle (new) | Free turn, snaps to 15 degrees; the existing 45-degree button and R key stay | `it.rot` | handle |
| Background | Pans the camera | `view` pan code | |
| Chakra slide handle (new) | Slides the plan under the chakra (section 5) | | `D.align` |
| Chakra rotate ring (new) | Rotates the plan under the chakra; magnets at the compass angle | `setNorth`, `D.north`, `compassState().top` | ring handle, magnet |

Rules that apply to every drag:
- One drag = one undo step (`commit(before)` on release, as today). During the drag only a lightweight preview is drawn (5.3).
- A drag that starts on a thing never pans. A drag that starts on the background never edits.
- If `locked()` (Before protected because a Suggested copy exists): items do not move, with the existing toast "Before is protected. Choose Suggested." Walls and doors are not stage-specific today and so are not locked today. Whether to protect them is Question 9.4.
- Pinch or a second finger cancels a drag in progress and restores the snapshot (existing code does this at pointerdown for the second finger).
- Any change to `D.plan` sets `D.confirmed=false` (existing `commit`); see 5.4 for the "centre moved" notice.

### 4.4 The Wall tool and accidental walls (owner issue)
Today a finger drag with the Wall tool draws a wall: `pointermove` sets `start` and `hover`, and `release` calls `addWall(start, guided(at(e)))` (app.js, "else if(stepNo===1&&tool==="wall"&&start)" paths). Fix:
- Touch (finger): the Wall tool draws only by tap, tap (first tap sets the start ring, second tap sets the end; tapping the first corner closes), exactly like the hint text already says. A finger drag with the Wall tool pans the camera. A small "Finish" button ends a chain.
- Mouse: drag-to-draw stays (it is an existing feature on laptop), but only after the pointer moved more than 8 px, and Escape cancels.
- This is a behaviour change on phone and is listed as Question 9.3.

### 4.5 Keyboard (laptop)
Existing: arrows move the selected object (0.25 ft; Shift 1 ft), R turns 45 degrees, Delete removes, Ctrl+Z / Ctrl+Y undo/redo; ignored while an input is focused, while the report sheet, Reader, Compare or Sync box is open (`laptop.js`). Keep all of it. Extend the same arrows/Delete to a selected corner, wall and door/window (new), keeping the same "ignored when a dialog is open" guard (rows 064, 065) and the same locked toast.

### 4.6 Pinch, zoom, rotate
- Existing: one finger draws/moves/pans; two fingers pinch-zoom around the midpoint (`pinch` in app.js; limits `view.w` 120..8000). The wheel zooms on laptop.
- New: during a two-finger gesture the angle between the fingers is tracked. The twist rotates the plan under the chakra only if it exceeds 8 degrees and the Rotate lock is off; otherwise only zoom and pan apply. Rationale: avoid turning North by a small twist while zooming (turning North clears the "North confirmed" flag).
- Camera zoom/pan moves chakra and plan together. Slide and rotate move only the plan relative to the chakra (section 5.1).
- Numeric rotate: the existing number box and slider for North (`data-north`) stay in the North tab, and typing there still wins.

### 4.7 Rotate snapping
Rotation angle = `D.north` (degrees the top of the drawing points to; the same meaning and sign as today). Magnets, in order:
1. The compass angle, `compassState().top`, when readings and a main door exist. Snap within +-3 degrees; show "Compass angle" tag on the ring while snapped.
2. Optional: 0/90/180/270 (the plan top points to N/E/S/W) and angles that make a long wall parallel to an axis.
3. Free rotation otherwise (0.5 degree steps, the same rounding as the slider). A fine-adjust: hold Alt (laptop) or use the ring's number box.
Snapping never confirms North. As today, any change of `D.north` clears `D.mapped`; the badge says "North changed - confirm".

### 4.8 Undo / redo
Same mechanism: snapshots of the whole `D` (max 40), buttons ↶ ↷ in the bar, Ctrl+Z/Y. Slide and rotate are saved in `D` (`D.align`, `D.north`) so they undo too. Undo after "Centre moved" returns the previous `confirmed` flag because the snapshot includes it. Opening a floor or stage resets the history (existing).

### 4.9 Autosave
Today `save()` writes `D` to localStorage after each `commit()` and after each typed field, and shows a toast if the browser refuses. Design keeps this and adds: write on `pointerup` (not during a drag), write on `visibilitychange` and `pagehide`, a visible "Saved HH:MM" indicator, and a persistent "Not saved - download your drawing" badge if a write fails. No cloud save; sync stays off.

---

## 5. Centre of gravity, chakra placement, recalculation

### 5.1 Model of the overlay (what is fixed, what moves)
Today (Step 6) the plan is drawn rotated by `D.north` about the centre of gravity, inside a chakra centred on that centre, radius R = 1.35 x (farthest corner from the centre). Directions of every object are measured by `E.bearing(c, q, north)`, i.e. from the centre `c` and the angle `north`. The chakra's position on screen does not enter any calculation.

Design:
- The chakra is fixed in the canvas world. Camera (zoom/pan) moves everything together.
- The plan has a placement: a point `D.align = {x,y}` (a point of the drawing that sits under the chakra centre) and the rotation `D.north` about that point. Mapping: screen = chakraCentre + Rotate(north) x (p - align). This does NOT depend on the live centre of gravity, so dragging a corner does not make the picture jump under the finger.
- Default and after "Confirm centre": `D.align` = the centre of gravity. That reproduces today's Step 6 picture exactly.
- Slide: dragging the plan (via its slide handle at the chakra centre, or the "Align" drag) changes `D.align` (stored per floor, in `FLOORKEYS`).
- Chakra radius is fixed while editing (taken from the plan extent at the last Confirm/Fit) so the ring does not grow or shrink under the finger; recomputed on release if the extent changed by more than a set amount (new rule).
- Labels (room names, O-numbers, door labels, W/C numbers) are counter-rotated so text stays upright (today they turn with the plan in Step 6). `planSvg`'s `text()` gets an optional counter-rotation (additive).

### 5.2 Slide is visual unless the owner chooses otherwise
Because zones are measured from `c`, sliding the plan under the chakra changes nothing in the shares, the door table or the report. It only changes the picture. If the plan is slid so that the chakra centre is no longer on the centre of gravity, the canvas shows both: the orange centre dot (on the drawing) and the chakra centre cross, plus a chip "Chakra centre is X ft from the centre of gravity" with two buttons: [Snap back] (`D.align` = `c`) and [Use chakra centre as the centre (manual)].

### 5.3 Performance risk on old phones (reasoned from code, NOT measured)
What the code does now on every `pointermove` of a drag: `draw()` runs, which calls `rooms()` (`E.rooms`: walks all walls, builds faces, nested-room checks), `E.gravity`, rebuilds the whole SVG by `innerHTML` (every wall, opening, and every object with its `Pictures.picture` markup), `tidyLabels()` (queries all `<text>`), and then `chrome_()`, which rebuilds the steps bar, tool bar and the whole side panel HTML unless a button is held. `chrome_` is skipped only for presses inside `#side, #steps, #tools, footer`; a drag on the board is not one of those. e2e/fixture-20x260 shows 20 rooms and 260 objects are accepted, but that test does not time a drag. Adding the chakra (about 16 dashed lines, 3 rings, 16+32 labels) and always-on dragging multiplies this.

Other cost found in the code:
- `snapshot()` is `JSON.stringify(D)`. `D.photo` (the traced plan picture, JPEG data URL, `jpg quality 0.6` of up to 2400 px) is inside `D`. So each undo snapshot and each `save()` includes that picture. 40 undo snapshots of it live in memory and localStorage has a size limit (commonly about 5 MB, browser dependent; not verified here). With always-on editing there are many more snapshots and saves.
- Whole-building scope calls `rooms()` for every floor inside `buildingView()` on every draw.

Mitigations in the design (each to be measured on the OnePlus before the owner relies on them):
1. Layers: static chakra group built once and cached (rebuilt only on North tab edits, radius change, resize); plan group redrawn only when `D` content changes; slide/rotate/zoom change one `transform` attribute, no rebuild.
2. During a drag, update only the moved element's attributes (one `<g transform>` for an object; two `<line>` ends for a wall; one point for an opening). Do the full `draw()` on release.
3. Throttle with `requestAnimationFrame`; skip `chrome_()` while dragging.
4. Cache `rooms()`/`gravity`/views keyed by a counter that increments only when `D.plan`, `D.names`, `leaveOut`, or floors change. Item and opening drags do not change rooms or centre of gravity at all (gravity uses room areas only; `commit()` already compares only `D.plan`), so they cost nothing extra.
5. Corner and wall drags: recompute the centre of gravity at most once per frame, or only on release (live preview optional and off on slow devices).
6. Phase 2: keep the traced picture out of undo snapshots and the localStorage copy (store it by reference or in IndexedDB beside the photos). This changes how `D.photo` is stored, so the `.draw` file must still carry it (compatibility, 8.3). Question 9.8.
7. Automatic "lite" mode: if a frame takes too long, hide the 32 gate labels and object pictures (draw plain rectangles) during drags.

### 5.4 Confirm centre, "centre moved - re-confirm", undo
- Auto: the centre is `E.gravity(rooms, skip)` as now (`skip` = open areas the user left out in the Centre tab).
- "Confirm centre" sets `D.confirmed=true` and records `D.confirmedAt = {x, y, area}` (new, per floor) and sets `D.align` to that centre.
- After any edit that changes `D.plan` (corner or wall drag, wall draw/erase, room naming, anything that today clears `D.confirmed`): `D.confirmed` becomes false (unchanged rule). The canvas and the Centre tab show: "Centre moved by 3'4" - re-confirm" (distance between the live centre and `confirmedAt`), with buttons [Re-confirm] and [Undo]. Undo uses the normal history, so it restores the earlier plan and the earlier confirmed flag.
- Behaviour that is odd today and that I did not change: renaming a room also clears `D.confirmed` because names are inside `D.plan`. The notice would then say "moved by 0"". Option: only clear when the centre really moved by more than a small tolerance. That is a behaviour change (Question 9.5).
- Direction names in tables and in the report still need both flags (`ready()`), so after a wall edit the zone columns disappear until re-confirmed, as today. Canvas zone label on a selected object follows the same rule.
- Moving objects, doors and windows never touches the centre or `confirmed`.

### 5.5 Optional manual centre (marked "manual")
- New `D.centreManual = {x, y} | null`, per floor (add to `FLOORKEYS`).
- Set by [Use chakra centre as the centre (manual)] (5.2) or by dragging the centre dot in the Centre tab (marked manual). Cleared by [Back to automatic].
- The function `centre(r)` returns the manual point when set (and the automatic area), so the centre, `dirAt`, door table, items, chart and zone shares all follow. `floorView()` calls `E.gravity` directly, so that call must use the same function (a place the change must not miss).
- Applies to the "This floor" scope. For "Chosen rooms" and "Whole building" the manual point is not used and the panel says so (Question 9.7).
- Report: the existing line "Centre of gravity (confirmed / not confirmed)" gets a third text: "Centre set by hand (manual)". Also shown on the canvas and Centre tab as a "MANUAL" badge.
- A manual centre also needs Confirm (same flag), and any later wall edit leaves it where it is (it is a fixed point) while telling the user the plan changed around it.

### 5.6 What stays identical
Zone shares (`zoneShares`, `E.shares`), the 16/32 labels, the level rule (higher/balanced/lower), door gate/zone (`E.gate`, `E.zone`), `E.compass`, `compassState`, the "ready()" gating, and report content apart from the About header and the manual mark.

---

## 6. Reused functions and new work

Reused unchanged (no edits to their logic):
- engine.js: `empty, node, dist, snap, straighten, addWall, deleteWall, moveNode, mergeNode, rooms, gravity, setName, inside, openingPoint, nearestWall, keepOpenings, bearing, zone, gate, shares, compass, meanAngle, DIRS`.
- app.js: `fresh, commit, change, travel, save, planSvg, chakraSvg, chartSvg, zoneShares, zoneTable, doorTable, itemTable, roomTable, nameTable, checkTable, report, itemAt, openingAt, wallAt, guided, addWall (wrapper), zoom, fit, onChange handlers, openFile, loadDrawing, ITEMS/SPEC/ROOMS/TINT tables`.
- compass.js: all (`compassPanel, compassState, doorInward, useCompass, compassText`).
- floors.js: `normalize, safe, FLOORKEYS, floorView/roomsView/buildingView/scopeView, scopeBar, floorBar, floorTools, anchorPanel, onFloor, extraPages, reportPage`.
- photos.js: `photoPanel, placeGroups, roomPlaces, paintSvg, setColour, addPhoto, photoReport`.
- compare.js: stages (`switchStage, withStage, stageBar, locked`), Compare overlay, report wrapper.
- import.js / reader.js / ocr.js / pictures.js: PlanReader (7 stages), OCR, size/wall reading, item pictures. Entry point stays `PlanReader.open(file)`.
- merge.js, sync.js: untouched; sync stays off.
- views.js: `focusRoom, objectRows, objectList, pickObject, tidyLabels`; phone.js/laptop.js: re-composed (tab picker instead of step picker; rail).

Small additive changes to existing files (no deletions):
- engine.js: export `cross` (already inside) so a drag can warn on a new wall crossing; optional `moveWall`.
- app.js: the pointer code is generalised (hit-test by thing, not by `stepNo`); `draw()` stops switching the whole board by `stepNo` (Phase 2) and instead composes layers; `chrome_` skipped during drag; `centre()` honours `centreManual`; `flat()` and `stepNo===3` item checks become "any panel".
- floors.js: `FLOORKEYS` += `align, centreManual, confirmedAt`; `NUMBERS` set may need the new numeric keys so `safe()` keeps numbers as numbers.
- planSvg `text()`: optional counter-rotation.
- report(): header uses the About fields; manual centre mark.

New (new files, so nothing is deleted):
- `about.js`: About-this-plan form and its sheet (shared with Details panel).
- `canvas.js`: unified pointer handling, handles, hit order, modes, drag previews.
- `overlay.js`: chakra layer cache, placement transform (`D.align`, `D.north`), inverse mapping for hit-tests, magnets, centre-moved notice.
- tests: unit tests for the pure math (placement transform and inverse, rotation magnet, opening projection and clamp, wall move, centre distance), and e2e specs per section 8.

Kept as compatibility shims in Phase 2: `STEPS`, `stepNo`, `go(n)` now mean "which panel tab is open". Reason: 17 existing e2e specs and the unit tests call `go(3)`, `sel`, `D`, `SPEC`, `newId`, `save`, `addWall`, `openCompare`, `#toast`, `#side`, `#steps`, `button[data-download]`, `input[data-open]` directly. Keeping them lets the old tests act as a regression net. (Not all specs were read; this list comes from the five I opened.)

---

## 7. Phasing

Version numbers follow VERSIONING.md: MINOR for a new feature, MAJOR when something old stops working the old way. Each release: bump VERSION, version.json, index.html header, CHANGELOG together, `python check_version.py`, tag, deploy only a tagged commit, record IDs in DEPLOYS.md, by PR with owner approval. (VDRW is offline-only; whether a project database row for the triple-sync exists was not verified.)

### Phase 1 = 1.1.0 (MINOR): Edit on every step, and About this plan. The ten steps stay.
1. Edit on every flat step (all steps except Chakra & North and Area chart, which are not flat boards): corners, walls (new), doors/windows (new), objects can be dragged on every one of those steps, with the same hit order, tolerances, undo, locked rule and autosave as section 4. "Move corner" and "Pan" tools stay in the Step 2 tool list for now but are no longer needed.
2. Wall-tool fix (4.4): finger drag no longer draws; mouse drag-to-draw kept.
3. Visible handles on the selected thing; corners shown as dots on Steps 2 and 3.
4. Performance part that does not change screens: items 2, 3 (drag preview, rAF, skip `chrome_`) and 4 (cache rooms/gravity) of 5.3.
5. About this plan (below): form reachable from every step; after "Draw it yourself" it opens at once; Report step warns if fields are empty; report header and file name use it.
6. Not in Phase 1: chakra slide/rotate on canvas, manual centre, tabs, mode switch, layout changes.

About this plan (form fields and where they go):
- Fields: Person / client name (`D.info.client`, exists), Property (`D.info.type` select and `D.info.house` house/flat no., both exist; Question 9.1 whether to add an address line), Date (new `D.info.date`, ISO date, defaults to today if empty; the report prints it as `en-IN` as now), Astrologer / Vastu expert (`D.info.expert`, exists).
- Reached by: an "About" button in the top bar on every step (opens a sheet or the panel); the Step 1 Details panel keeps the same fields (one shared function `aboutForm()`, so there is one form); a card shown once after "Draw it yourself" (`data-manual` currently calls `go(1)` straight to Step 2, which is why there is no place to type the name) with [Save] and [Skip]; and a banner on the Report step if client name or astrologer is empty, with a button to the form.
- Feeds the report header (`report()` currently prints Client, House no, property type + floor, ceiling, today's date) and the signature line (astrologer, already used). Also the .draw file name (already uses `info.client`).
- Saved with the drawing in `D.info`. Old .draw files have no `date`: the code treats missing as today. Nothing else changes in the file format.
- Plan import keeps it: `PlanReader.apply()` sets `data.info = D.info`.
- "New drawing" clears it (as today); the confirm text says so.

### Phase 2 = 2.0.0 (MAJOR): one screen, one canvas.
The ten-step navigation is replaced by modes (Edit / Draw / View) and panel tabs; chakra overlay always on; slide and rotate; manual centre; centre-moved notice; remaining performance items (1, 5, 6, 7 of 5.3).
- Saved .draw files must still open: keep `v:2`; new keys (`align`, `centreManual`, `confirmedAt`, `info.date`) are optional and defaulted in `normalize()`; `openFile` is not changed to refuse anything it accepts today. Do not bump the file `v` (an old 1.x app refuses `v` other than 2; an additive 2.0 file still opens there, ignoring unknown keys, though it would drop them on re-save). `version.json` has a `drawFormat` number (VERSIONING.md); its current value was not read.
- Default for an opened old file: `align` missing = the confirmed or computed centre; `north`/`mapped`/`confirmed` as saved. So the plan appears under the chakra exactly as Step 6 showed it.
- `go(n)`, `stepNo` kept as "open tab n".
- Do it in this order inside Phase 2: (1) layers + cached chakra without any new behaviour, (2) placement transform and inverse hit-test, (3) slide/rotate handles and magnets, (4) tabs and mode switch, (5) manual centre and notice, (6) layout polish phone then laptop.
- Rollback: keep the 1.1.0 tag deployed; DEPLOYS.md rollback ID per release.

---

## 8. Test plan

### 8.1 Same results as today for the same saved plan (golden-master)
Goal: for the same saved plan, the same zone shares, centre, door table and report as 1.0.8, in 1.1.0 and 2.0.0 (with `centreManual` null and no slide).
- Before changing anything: on the 1.0.8 tag, load each fixture, run in the page (`page.evaluate`) `centre(rooms())`, `zoneShares(rooms(), c).a`, `.level`, `doorTable(floorView())`, `itemTable(floorView())`, `reportPage` text for rooms and building scope, with `D.confirmed=true, D.mapped=true`, and save the outputs as JSON golden files. Fixtures: the 20-room, 260-object plan from e2e/fixture-20x260, a one-room plan, an L-shaped plan, a two-floor plan with a common point, a plan with a room inside a room (`within`), a plan with doors on several walls, a plan with 3+3 compass readings, and a Before/Suggested/After plan.
- In each new build, load the same `.draw` files through `openFile`, compare. Numbers equal to full precision for shares (same functions), text equal for tables, report HTML equal except the header block (About) and the manual line.
- Also run the three `.draw` files of different ages through the altered-file test (row 090) and the export/import test (row 089).
- Pure engine functions: `node --test` on engine.test.js, commercial*.test.js, merge.test.js, palette.test.js, reader.test.js, relay tests (unchanged, must stay green).

### 8.2 Phase 1 tests
- Drag corner / wall / door / window / object on each flat step, mouse and touch (Playwright with touch emulation at 360x800 and mouse at 1366x700): position changes, one undo step per drag, redo works, rooms and centre recalculated, `confirmed` false after wall move, still true after object/door move.
- Door drag across two walls; clamp at the ends; door on a wall that is then moved keeps its place (`keepOpenings`).
- Finger drag with the Wall tool does not add a wall (count unchanged); tap-tap adds one; mouse drag adds one.
- Before protected: object drag refused with the toast; wall and door drag follow the decision in 9.4.
- Pinch cancels a drag and restores the plan.
- About: after "Draw it yourself" the form is offered; values appear in the report header and persist after reload and after export/import; skipped form leaves the report with "-" as today; an old .draw (no date) opens and reports today's date.
- Existing specs: all 17 e2e specs and unit tests still green; ten-steps spec still walks 10 steps.

### 8.3 Phase 2 tests
- Placement math (unit): screen/plan mapping and its inverse for rotations 0..359 and slides; hit-tests give the same item before and after rotation; counter-rotated labels.
- Rotate: magnet at the compass angle within +-3 degrees; rotation clears `mapped`; undo restores; number box and slider agree with the ring.
- Slide: does not change any zone share (golden check with `align` moved); [Snap back] restores; manual centre changes shares, marks "manual" on canvas, Centre tab and report; automatic again after clearing.
- Centre moved: confirm, drag a corner, notice shows the distance, Undo removes it, Re-confirm clears it. Room rename follows the decision in 9.5.
- Modes: View blocks every edit and every key; Draw tools return to Edit; Escape.
- Phone 360x800: Privacy and Terms links visible (existing assertion), tab picker labels fit, panel sizes, handle 44 px hit area, no horizontal scroll, mode switch reachable with the panel open.
- Laptop 1366x700: rail, tabs, keyboard set including Delete ignored behind Compare / Sync / report / Reader.
- Compare and Report: unchanged output for the golden plans.
- Compatibility: open a 1.0.8 file in 2.0.0; save from 2.0.0 and open in 1.0.8 (opens, additive keys ignored).
- Floors: switch floor keeps each floor's `align`, `centreManual`, `confirmedAt` (they are in `FLOORKEYS`).
- Sync: untouched; confirm `Sync.toWire()` still runs without error with the new keys (sync is off; check only that nothing throws).
- Performance (on the OnePlus and on a throttled CPU in Playwright): the 20x260 plan, drag an object, a wall, rotate the plan; record frame time and long-task count in tests.csv rows with the commit SHA. Pass line to be agreed with the owner (Question 9.8). I have no numbers to propose.
- Device checks stay owner-only as in rows 054, 059, 063 replacements.

### 8.4 Proposed new CL-VDRW rows (for the owner to accept; not added)
Edit-on-every-step; wall-tool no-accidental-wall; opening drag; wall drag; About form; golden-master parity; chakra slide/rotate; manual centre; centre-moved notice; drag performance on the OnePlus; .draw compatibility in both directions; panel-walk replacements for 054, 059, 063.

---

## 9. Risks and open questions for the owner

Risks (from the code):
1. Slip-of-finger edits. Edit-always on a phone raises the chance of moving a wall or door by accident (the Before-protected rule exists for the same reason). Mitigations: drag threshold of 8 px, View mode, handles on the selected thing, undo always visible.
2. Moving a corner or wall onto another wall does not split the crossing (the existing corner drag has the same gap: `E.moveNode` does not cut crossings; only `E.addWall` does). Rooms can become wrong silently. Design adds a warning on release if a new crossing appears; fix to follow the owner's wish.
3. Whole-building scope recalculates every floor on every redraw (5.3).
4. Photo in undo/localStorage may hit the browser storage limit (5.3). Not measured.
5. Tolerance and handle sizes are guesses until tried on the OnePlus.
6. Test spread: the 3 "ten steps" rows (054, 059, 063) need new wording; the e2e `phone-layout` test asserts ten `#stepPick` options labelled "n/10 ..." and will fail in Phase 2 unless rewritten with the tab picker; this is expected, not a regression.
7. SCREEN_REGISTER.md / COMPONENT registers will describe screens that no longer exist after Phase 2; they need an update in the same PR (the rules in CLAUDE.md say a new .md needs a README row).
8. Rotating the plan with text counter-rotation: label overlap logic (`tidyLabels`) works on unrotated boxes; may need adjustment. Not tried.

Questions:
1. About this plan: reuse "House / flat number" + "Property type" as the Property, or add a free address line? Is "Date" the date of consultation (editable) or always today?
2. "Rotate snaps to the compass angle": is a magnet at the compass angle (+-3 degrees) what you meant, or should rotation only ever take that angle? Do you also want the 0/90/180/270 and wall-parallel magnets?
3. Phone Wall tool: OK that a finger drag never draws (tap-tap only), keeping drag-to-draw for the mouse?
4. Should walls and doors also be protected when Before is protected (Suggested exists)? Today only objects are.
5. Should renaming a room still clear "centre confirmed", or only a real move of the centre (more than a small distance)?
6. Privacy notice: the client name and astrologer name stay on the device (sync is off). Is the current notice wording enough, or should it name these fields?
7. Manual centre: only for "This floor", or also for rooms/building? And: should sliding the drawing under the chakra ever count as choosing the centre (it does not in this design)?
8. Performance: what is the slowest phone to support, and what frame time is acceptable while dragging the 260-object plan? Is it acceptable to keep the traced picture outside undo snapshots (changes storage, not the file)?
9. Multi-select (move several objects together), snapping to other objects, and room-label dragging are not in this design. Wanted?
10. Should "Print as placed" (report chakra picture with the slid position) exist, or the report always centres the chakra on the centre as today?
11. Rows 054, 059, 063 retire as worded: accept the proposed replacement wording?
12. The version for Phase 2: 2.0.0 (MAJOR) is proposed because the step navigation stops working the old way. Is that right?
