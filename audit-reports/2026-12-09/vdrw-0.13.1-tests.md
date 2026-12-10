# Vastu Draw 0.13.1: test record (VDRW)

Commit: 2cce009bad6e64c2c65d96b17a2aa87d22c6bc91 (tag v0.13.1), repo FChecklist/vastu-draw (local C:/ct/ct/vastu-mockup).
Live: https://vastu-draw.pages.dev. Deploy e10acc43-7d15-48f0-93d1-cd1df09dc27a. Rollback ed5bfa4b-4531-4bb1-9ef2-97945f4a5ffc (0.13.0). Source: vastu-mockup/DEPLOYS.md.

| Test | Scope | Result as recorded in the session log |
|---|---|---|
| Unit tests (reader, engine, merge) | local | 32 PASS |
| Ten steps on laptop and phone sizes | live | PASS (no JS errors reported) |
| Fault probes from smoke test | live | all seven 0.13.0 faults confirmed fixed (exact probe count not recorded) |
| Sync between two browser sessions | live | 26 of 26 checks PASS |
| Before/Suggested/After compare | live, laptop and phone | 35 of 35 checks PASS |

Not tested: OnePlus phone (not on internet during the run); real-device sync between owner's own laptop and phone; a real compass reading at a main door.
Gap: the per-check output files are not saved in any repo. The numbers above come from the session log; rerun and save output before the next release.
