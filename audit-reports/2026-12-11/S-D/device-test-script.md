# Vastu Draw — device test script for the owner (plan steps 54–65, 69)
Live URL: https://vastu-draw.pages.dev (version 1.0.0). Use Edge or Chrome. Write the result next to each line (PASS / FAIL + one-line note + date). Screenshots are not needed.

## Phone (Android, about 360 px wide)
1. Open the URL. Press "Details", type a name, continue to step 2. Result: PASS/FAIL.
2. Draw one room with four taps; tap the first corner to close. Result: a room appears.
3. Open "Photos". Add one photo. Result: photo appears in the list.
4. Open "Report". Check the plan and directions appear. Result: PASS/FAIL.
5. Sync (step 60): open Sync, make a code, then on the laptop join with the same code. Change something on the phone; check it appears on the laptop within 1 minute. Result.
6. Compare (step 61): open Compare, switch between two plans. Result.
7. Photo list (step 62): with about 200 photos, scroll the list. Note any slowdown (seconds to load). Result.

## Laptop (about 1366 × 700)
8. Ten steps in order; tap "Next" to move on. Result: all ten steps open.
9. Keyboard (step 64): arrow keys move a selected object; R rotates; Ctrl+Z undoes; Delete removes. Result for each key.
10. Delete behind Compare and Sync (step 65): press Delete while Compare is open. Expected: nothing is deleted. Result.
11. Sync: open the same drawing on the phone (step 47 in the old list). Result.

## Save
12. Write the results in `audit-reports/2026-12-11/S-D/device-results-<date>.md` or send them in chat. Note any bug: give the step number, what you did, what you saw.
