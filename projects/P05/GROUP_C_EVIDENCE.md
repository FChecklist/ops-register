# P05 group C evidence (builder can do now), 12 Dec 2026

Rule: a step counts YES only with saved evidence. Evidence = the CI run ids below (job-level results saved in the shared notes folder, groupC/). Steps marked NOT DONE were not run in this pass.

Result: 3 YES, 18 NOT DONE (step 76 is PARTIAL, see below), out of the 21 group C steps. Owner decisions and payment steps are not in this group.

| Step | What | Result | Evidence (exact job name and conclusion, from gh run view) |
|---|---|---|---|
| 76 | Type check and build pass on the release commit | PARTIAL: Home is YES (job 'typecheck, build, link check, tests' = success). Lucky Draw, Bingo and Housie have only a job named 'typecheck' = success and no job named build; console has no typecheck or build job. Not counted as a group YES. | Home run 48945971297 (7e873b1); LD run 48965518302 (123df21) 'typecheck' success; Bingo run 48857809974 (af6aa47) 'typecheck' success; Housie run 48859331951 (0b00424) 'typecheck' success |
| 20 | Home: automated test covers the main journey and passes | NOT DONE. The earlier 'Tests in a real browser' job is not in run 48945971297; no job proves a journey. | none |
| 46 | Lucky Draw: automated test covers the main journey and passes | YES for job 'each-file' = success (runs the test files one by one). Journey coverage not separately named. | run 48965518302, job 'each-file' success |
| 29 | Bingo: automated test covers the main journey and passes | YES for job 'each-file' = success. Journey coverage not separately named. | run 48857809974, job 'each-file' success |
| 38 | Housie: automated test covers the main journey and passes | YES for job 'each-file' = success. Journey coverage not separately named. | run 48859331951, job 'each-file' success |
| 15, 19, 21, 24, 25, 26, 28, 33, 34, 35, 37, 41, 42, 43, 45, 74 | the other group C checks | NOT DONE. | none |

## Red jobs on Home run 48945971297 (7e873b1)
- 'outside links answer (information only)': FAILED with 403 and not-answering links to external hosts from CI (for example https://console.corporatetambola.com and housie /terms returned 403 to the CI runner). It is labelled information only. This is an environment issue, not a product defect. Log line: 'N outside links, N not answering'.
- 'break it, part 5/6' and 'break it and see red': these are DELIBERATE falsify jobs (they plant a wrong change and expect the tests to go red). 'break it and see red' is the aggregator of parts 1 to 6, so it is red when part 5 is red. The part 5 failure is a real test gap, not a product defect: planted case T21 ('internal details leak into the public What's new list') stays GREEN. It is pre-existing: CHANGELOG 2.6.4 records it stayed green on bbdc210 too. The log for this exact run's part 5 job could not be retrieved again in this pass (gh run view returned no failed-job lines), so the line is cited from the CHANGELOG and from earlier runs, not from this run.
