# Action plan: Vastu Draw (30 Dec 2026)

Product: vastu-draw.pages.dev. Buyer: astrology and Vastu consultant. Plan only: no product code, setting or data was changed.
Checked against: live version 1.5.0 and `vastu-draw` commit `033dfba`.
Inputs: pull requests 583 (usability), 586 (AI operator playbook), 588 (SEO and tracking), and the owner's Audit 4 addition. Security and privacy items are kept in a private file.

P0 = stops a real customer, loses data, exposes data or takes money wrongly. P1 = confuses, breaks mobile or costs sign-ups. P2 = after release.

## Audit 4: drawing and editing by finger

Method: code read, plus the same commit served on this computer and driven with real touch events in a separate, empty headless browser at 390 x 844. This is not a real phone.

| Action by finger | Exists? | What was seen |
|---|---|---|
| Draw walls | Yes, tap start then tap end | Four walls drawn; corners line up |
| Draw by dragging; rectangle or plot outline tool | No | A drag on empty ground moves the view; the outline is just walls |
| Select | Yes | Tap a wall, door, window or item |
| Move | Yes | Wall, corner and item dragged; door or window slides on its wall (from code) |
| Resize an item | No | Square corner handles appear, but dragging one moves the item. Size is typed in step 4 |
| Change wall length | Partly | Drag a wall or corner, or set one real length by typing |
| Rotate | Button only, 45 degrees a press | No finger rotate |
| Label | Partly | Rooms are named from a list; no free notes on the drawing |
| Delete | Yes | Select, then Delete |
| Undo and Redo | Yes | Both worked |
| Clear all | Yes, "New drawing" | Plan emptied; asks first (from the usability audit) |
| Page scroll or zoom fighting the finger | None seen | Page stayed still; two fingers zoomed the drawing only |
| Targets | Buttons 56 x 56 | Tool row scrolls sideways, so "Add item" is off screen at first |
| Data after reload | Kept | But the app returns to step 1 |

**Only a real phone can confirm:** smoothness and lag, accuracy of a thumb on corners, palm touches, the browser's swipe-back and pull-to-refresh, the WhatsApp browser, a call or notification during a drag.

## P0

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| VD-01 | "Confirm North" works with no reading and no direction chosen; the report then prints zones from a preset North | Ask "How do you know North?" (compass / arrow on plan / set by hand); keep Confirm off until answered; print the answer | Fresh drawing: Confirm stays off; report names the source | No | `app.js`, `guide.js`, `compass.js` |
| VD-02 | One client at a time: "New drawing" or "Start again" removes the last job unless a file was saved | "My clients" list on the phone: open, copy, delete | Three jobs survive reload; delete asks first | No | `app.js`, new store |
| VD-03 (Audit 4) | Items cannot be resized or rotated by finger; the handles look like resize handles but move | Corner drag resizes; a rotate handle turns; show the size while dragging | Touch test on a real phone, then Undo | No | `edit.js`, `app.js`, `engine.js` |
| VD-04 (Audit 4) | Back, reload or the phone Back button can lose upload-step progress or leave the app | Keep the step and upload progress; phone Back goes back one step | Reload and Back at every step, nothing lost | No | `app.js`, `import.js` |

## P1

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| VD-05 (Audit 4) | No drag-to-draw and no rectangle tool | "Rectangle: length x breadth" quick start and drag-to-draw with a live length | Draw a plot in under 1 minute on a phone | No | `app.js`, `walls.js` |
| VD-06 | No way to send the report from the app | "Share PDF" with a clear file name | WhatsApp share on Android and iPhone | No | `app.js`, report code |
| VD-07 | Client report shows internal wording ("source not published") | Client-safe line; choose whether that layer prints | Report has no internal text | Yes. **A (recommended):** "Optional traditional reference layer", off in the client copy by default. **B:** remove the layer from reports | `astro.js` |
| VD-08 | Report shows codes, empty sections, blank blocks, a ceiling height never asked | A "client copy" without them | Print a 4-room sample | No | report code, `app.css` |
| VD-09 | Consultant name retyped per client; client details asked in two places | Save consultant profile once; one details screen above "Open report" | Second job pre-filled | No | `app.js`, `about.js` |
| VD-10 (Audit 4) | Step 1 shows six choices; ten steps with extra screens | Three main choices, rest under "More"; one "Looks right" screen; do not ask North twice | Count choices and taps | No | `app.js`, `import.js`, `phone.js` |
| VD-11 (Audit 4) | Door is compulsory and the next-step reason is easy to miss | Keep one clear Next reason; allow "no door yet" until the report | No dead end | No | `guide.js` |
| VD-12 (Audit 4) | No free labels on the drawing | "Add note" and rename for items | Add, move, delete a note | No | `edit.js`, `views.js` |
| VD-13 (Audit 4) | Tool row cuts off; Delete shown twice | Fit the main tools on one row; one Delete | 360 px screen | No | `edit.js`, `phone.css` |
| VD-14 | First screen does not say what the app is, or that it is free; no help | One line and a Help link | Read-through | No | `index.html` |
| VD-15 | Not tried on a real phone | Run the real-phone list above on one Android and one iPhone | Written result | Yes. **A (recommended):** owner or a tester lends 20 minutes per phone. **B:** release without it | none |

## P2

| ID | Problem | Fix | Test | Needs owner? | Repo and files |
|---|---|---|---|---|---|
| VD-16 | No way to tell a colleague; desktop page is a dead end | Share link after a report; QR code on desktop | Scan opens the app | No | `app.js`, `index.html` |
| VD-17 | "Sync" button says not available; old sample page says no sample | Hide button; fix or remove page | No dead ends | No | `index.html`, `sample.html` |
| VD-18 | No Hindi; no compass helper | Add later | Phone check | No | `guide.js` |
| VD-19 | Playbook items not built (operator log and others) | Build after release | Per playbook | No | `operator/` (new) |
| VD-20 | Little search and share data | Use drafts in pull request 588 (page data only, never drawing content) | Validator | No | `index.html` |
| VD-21 | Change log still says 1.5.0 not deployed | Correct in next release | Matches live | No | `CHANGELOG.md` |
