# Evaluation of ChatGPT's second review (progress report, 14 Dec 2026)

Method: each claim re-checked against live GitHub records on 14 Dec 2026 before any change. Verdicts: ACCEPT (correct, applied), PARTLY, REJECT (not supported), OPEN (needs a record I do not have; no guess).

| # | ChatGPT claim | Check made | Verdict | Action |
|---|---|---|---|---|
| 1 | Townhall dedec344 has green run, not audited on that head | Actions API (run 49267623420) | ACCEPT (already stated) | none |
| 2 | Housie PR 69/71 each-file still running, not failed; report stale | check-runs on 8e006780 and df8b6416: typecheck success, each-file in_progress | ACCEPT. My report said failing; that was the earlier head | Report text corrected; builder told not to treat as failure until it concludes |
| 3 | Projexa "required checks all green" should be YES; Offline e2e not required | branch protection required contexts: Lint, Type Check, Test, Build, Secret Scanning; head 88443924 all success, Offline e2e failure | ACCEPT | Box set to YES with warning; new box for guided specs G1 to G4 |
| 4 | PR 492 guided specs not run live, assertions weakened | PR text (not re-read line by line here) | ACCEPT as risk | Added as explicit work; not release proof |
| 5 | RajatSir PR 20 build failing | check-runs e3b7d94b build failure | ACCEPT | builder already fixing |
| 6 | PR 20 overstates owner approval | PR body says "Do not merge or deploy until the owner approves the wording" | PARTLY. It does not claim approval of wording. But "no price, fee, GST, payment path" goes beyond the recorded owner words (simple website, no product) | Builder to reword that line |
| 7 | RajatSir booleans miss B-23, B-24, B-29, B-16 | projects/P09/BLOCKERS.md has all four | ACCEPT | Added |
| 8 | DPDP booleans miss role mailbox and English check | report text | ACCEPT | Added |
| 9 | Vastu: 84 YES / 16 NO | CSV parsed: 84 / 16 | ACCEPT (matches) | none |
| 10 | Vastu 16 NO rows are more than "a few device checks" | CSV statuses listed | ACCEPT | Rows listed in report |
| 11 | Old number in history decision already made | DEC-OWN-011 (repo private, no rewrite) | ACCEPT | Box set resolved |
| 12 | Row 041 labelled "not counted" but is in the 16 NO | CSV | ACCEPT as wording defect | Noted; label fix is a Vastu builder task |
| 13 | NOW.md pointer stale, Vastu 1.0.7 | NOW.md read | ACCEPT | Fixed in this PR |
| 14 | audits.csv lacks rows for current Housie, Projexa, Townhall, RajatSir audits; Vastu rows lack agent ids | grep of audits.csv: no rows for these rounds; Vastu G/H "agent id not recorded" | ACCEPT. GATE R needs a row per audit | OPEN: I do not hold the full 40-character SHAs, agent ids or report paths in this session, so I will not invent them. Builders asked to supply them; rows written only from their answers |
| 15 | Vastu Q/R2 audits were on PR 49/50 heads, deployed 1.0.8 is 3acfc722 | audits.csv rows | ACCEPT | Exact-SHA pair added as an open box; not claimed as passed |
| 16 | Games VERSIONS.csv/releases.csv lag live versions | consistent with my own open item | ACCEPT | stays open, already in boolean list |
| 17 | Percentages not reproducible; use four states | no rubric exists | ACCEPT | Headline is now Built/Audited/Live/Proven and checklist counts; percentages demoted to judgement |
| 18 | Hidden pre-ticked consent and indefinite retention are privacy risks needing legal review | Owner decided (DEC-PORT-016). I am not a lawyer | PARTLY. The owner decision stands and I do not reverse it. The concern is fair advice | Added as an owner option (independent privacy review before real residents' data), not as a blocker I impose |
| 19 | Townhall flat-weight disclosure missing from booleans | owner queue mentions it | ACCEPT | box added |
| 20 | Timelines are best case | no firm dates were promised | ACCEPT | stated as best case |

Not verified by me: PR 492 text claims (item 4), Vastu relay facts. No product code, deploy, merge of product PRs or live write was done.

Value added beyond the review: the PR 20 wording gap (item 6) and the 16-row Vastu list were checked against the CSV, not copied.

Result: Proven 0 of 6; deployments 14 Dec 0.
