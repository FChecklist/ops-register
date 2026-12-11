# Device results — OnePlus CPH2423 (Android 15, 1080×2412), 11 Dec 2026, ~10:40–10:45 IST

Setup: the Vastu Draw 1.0.0 build (vastu-draw main 52d9f67, site files only) served from the laptop on 127.0.0.1:8080, forwarded to the phone with `adb reverse tcp:8080 tcp:8080`. The phone had no internet of its own ("No internet connection"), so the live URL could not be opened on the phone.

| Step | Check | Result | Evidence |
|---|---|---|---|
| 1 | Home opens; Step 1 of 10 · Details; grid; Sync; Next | PASS | C:/ct/rewrite/phone/vdrw-local-2026-12-11.png |
| 2 | "Draw it yourself" opens Step 2 · Trace walls | PASS | C:/ct/rewrite/phone/vdrw-draw-2026-12-11.png |
| 3 | Draw one closed rectangle with 5 taps | PASS: "1 room(s) · 4 walls · 4 corners"; room R1, 48 sq ft (8 × 6 ft walls) | C:/ct/rewrite/phone/vdrw-room-2026-12-11.png |
| 4–11 | Not run this session (photos, report, sync, compare, keyboard, 200-photo list, live site) | OPEN | — |

Owner's test script (audit-reports/2026-12-11/S-D/device-test-script.md) is still the reference for the remaining steps. The live-site and sync checks need the phone to have its own internet.
