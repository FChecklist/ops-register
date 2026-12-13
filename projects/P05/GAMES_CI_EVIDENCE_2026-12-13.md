# P05 Games: CI evidence for step table batch (13 Dec 2026)

Each row is a CI job seen through gh api (check-runs and job logs). Nothing here is a new test; these are existing CI runs on the named heads.

| Step | Head | Repo | Job name | Conclusion | Run / job id | Note |
|---|---|---|---|---|---|---|
| 20 | 7e873b1 (Home 2.6.6 live) | corporate-home | typecheck, build, link check, tests | success | 48945971297 / 150541754687 | Same run has failures: "break it, part 5/6", "break it and see red", "outside links answer (information only)". Owner should read these. |
| 24, 26 | bbd5a11 (Bingo 1.8.11 head) | corporate-bingo | each-file | success | 49027528697 / 150803499833 | Each test file runs as its own process. Branch head, not master. |
| 41, 42, 43 | e830b3e (Lucky Draw 1.6.9 head) | corporate-luckydraw | each-file | success | 48994470527 / 150696312057 | Saved log: 181 test files ok, 0 fail. No file is named for journey, bad-input or permission; the steps are closed by the full run. |

Still open:
- 33, 35 (Housie): no CI check-runs found on corporate-tambola master (9e273fe). Housie D2 work is on fix/housie-write-caps-d2 with runs in progress or failing.
- 74 (rate limits): needs D2 per-IP caps deployed.
- 76 (typecheck and build on live heads): Home has a build job; Lucky Draw and Bingo have typecheck only.
- 15, 21 (Home browser walk, phone layout): need a browser or device run; not started.
- 19, 28, 37, 45: owner browser walk, left to the owner (coordinator decision).
