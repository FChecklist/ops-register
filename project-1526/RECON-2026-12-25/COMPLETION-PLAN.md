# Phase 1 completion plan, 25 Dec 2026 (revised after independent review)

Basis: read-only static check of all 646 open points and the 100 DPDP steps, then a second auditor's sample (43 rows: 2 wrong, 6 counting unsupported BUILT; see PLAN-REVIEW.md). No tests were run. Point statuses are unchanged: a point moves only through its own `done_when`. Code snapshots were default branches; databases were not read. No finish date is given.

## The 646 open points

| Code check | Points |
|---|---|
| Built | 113 |
| Partly built | 196 |
| Not built | 121 |
| Cannot be judged from code | 216 |

| Next action | Points |
|---|---|
| Code to write | 148 |
| Owner decision, secret or payment | 211 |
| Live or device test | 153 |
| Independent audit | 62 |
| First check found nothing further: 29 built (can close with evidence), 43 not judged (re-check or restate) | 72 |

More code work will come from the owner, live-test and audit rows once answered.

## Order of work

| Step | Work | Done when |
|---|---|---|
| 0 | DPDP 28 Dec Monday run check (read-only); payment switches; rotate the payment key hash noted as public | Evidence saved; owner answered |
| 1 | Security and money findings, then live wording and rule conflicts (68 open AUD findings in the tracker) | Fixed, audited, deployed |
| 2 | Close points that are built, with audit evidence; re-check the unjudged ones | Rows meet their done_when |
| 3 | Audit the 62 audit points | PASS on exact head |
| 4 | Write the code items: money and security first, then Housie, Bingo, Lucky Draw, others | Merged after audit PASS |
| 5 | Deploy what is merged and not live (console, moneypenny, Home), with deploy and rollback ids | Live version read back |
| 6 | Live and device tests, with one small owner payment test right after step 5 | Evidence rows added |
| all | Owner questions in grouped batches, two options each, started now in parallel | Answered or parked |

## Audit count

Many rows say two audits; the owner's 22 Dec ruling is one independent PASS. This plan applies one PASS.

## Projects outside the games (detail in P-projects.md and P01-MARKETING.md)

| Project | Next work |
|---|---|
| P01 Marketing | tina@ pool nearly used up and bounce far above the 5% line; LinkedIn, SMS and ads at zero; one unanswered warm lead |
| P06 Townhall | Audit findings, final terms, app deploy, open PRs |
| P07 DPDP | 28 Dec run, walk-through, wording approvals, compliance-tracker PR 2241 |
| P08 PROJEXA | PR 528 (replies ignore roles), public legal pages, reconcile 0.4.0 |
| P09 Rajat Sir | Booking mail, payee sentence, archive old checkout code |
| P10 Vastu Draw | Phone and compass tests, sync relay decision |
| P13 Sumeet Vastu | Phone walk on production, two confirmations, channel field |
| Lucifer | Owner to say what complete means |

## Risks

The private 21 Dec audit text is not available to builders, so some AUD findings cannot be fixed or verified. Laptop disk and memory are short. Some "not deployed" notes in the check files predate the 25 Dec deploys.
