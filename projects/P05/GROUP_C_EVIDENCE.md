# P05 group C evidence (builder can do now), 12 Dec 2026

Rule: a step counts YES only with saved evidence. Evidence = the CI run ids below (job-level results saved in the shared notes folder, groupC/). Steps marked NOT DONE were not run in this pass.

Result: 5 YES, 16 NOT DONE, out of the 21 group C steps. Owner decisions and payment steps are not in this group.

| Step | What | Result | Evidence |
|---|---|---|---|
| 76 | Type check and build pass on the release commit | YES (Home 7e873b1, Lucky Draw 123df21, Bingo af6aa47, Housie 0b00424: typecheck and build jobs success). Console 740fec1: no separate typecheck or build job in its CI; NOT counted for console. | run 48945971297 (Home), 48965518302 (LD), 48857809974 (Bingo), 48859331951 (Housie); notes folder groupC/ |
| 20 | Home: automated test covers the main journey and passes | YES (Home 7e873b1: job 'typecheck, build, link check, tests' success, includes Tests in a real browser). Known red 'break it part 5' (T21) is pre-existing and outside this job. | run 48945971297; notes folder groupC/ |
| 46 | Lucky Draw: automated test covers the main journey and passes | YES for the CI jobs typecheck and each-file on 123df21 (success). Journey coverage not separately evidenced beyond the suite. | run 48965518302 |
| 29 | Bingo: automated test covers the main journey and passes | YES for CI jobs typecheck and each-file on af6aa47 (success). Journey coverage not separately evidenced. | run 48857809974 |
| 38 | Housie: automated test covers the main journey and passes | YES for CI job 'tests' on 0b00424 (success); typecheck and each-file success. Journey coverage not separately evidenced. | run 48859331951 |
| 15 | Home: main journey works end to end (browser walk) | NOT DONE (needs a browser walk; not run in this pass). |  |
| 19 | Home: errors show a plain message (browser check) | NOT DONE. |  |
| 21 | Home: phone-size layout (viewport check) | NOT DONE. |  |
| 24 | Bingo: journey test run | NOT DONE (no journey job named in CI). |  |
| 25 | Bingo: longer CI run for bad-input tests | NOT DONE. |  |
| 26 | Bingo: permission checks on every write | NOT DONE. |  |
| 28 | Bingo: browser check of errors | NOT DONE. |  |
| 33 | Housie: journey test run | NOT DONE. |  |
| 34 | Housie: longer CI run for bad-input tests | NOT DONE. |  |
| 35 | Housie: permission checks on every write | NOT DONE. |  |
| 37 | Housie: browser check of errors | NOT DONE. |  |
| 41 | Lucky Draw: journey test run | NOT DONE. |  |
| 42 | Lucky Draw: longer CI run for bad-input tests | NOT DONE. |  |
| 43 | Lucky Draw: permission checks on every write | NOT DONE. |  |
| 45 | Lucky Draw: browser check of errors | NOT DONE. |  |
| 74 | Rate limits on every open write | NOT DONE (code check not done). |  |
