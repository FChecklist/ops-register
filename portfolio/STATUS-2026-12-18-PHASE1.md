# Phase 1 progress, 18 Dec 2026 (STATE NOTE, GitHub UTC)

Written by the project manager session. The percentages are the PM's ESTIMATES, not proof. Formally proven: 0 of 7 products (the fixed definition of 100 percent is in portfolio/AI-REVIEW-ANALYSIS-AND-PHASE1-PLAN-2026-12-17.md). Method: share of the work needed for two independent audit PASSes on the exact commit, green CI, and the product's must-have flows, judged from what is merged, live and verified today.

| Product | 17 Dec | 18 Dec | Change and reason |
|---|---|---|---|
| P05 Games | 60 | 60 | No change in what is live (Housie 1.17.16; Lucky Draw live 1.6.10, registry row added). PR 74 (head b4880b3, step 1 only) and PR 77 (head dd0643c, all calls; CI each-file and typecheck green) are open; audit P05-A8 on PR 74 is running. New confirmed findings queued into PR 77: claimhold.ts, gamelog.ts, zc.js timeout without abort. |
| P06 Townhall | 35 | 35 | Owner ruled Elections list price USD 69. Findings confirmed (stale refresh in two desk pages, price). Nothing merged or deployed; privacy release candidate and diverged branches still open. |
| P07 DPDP | 35 | 35 | Live 0.2.10. Concrete fix list from Grok and Gemini (offline done stays YES, payment sentences, Pay now while payments are off, privacy page contradictions, sw.js cache header, double Referrer-Policy). Nothing fixed yet. |
| P08 Projexa | 35 | 35 | Registry counts conflict (83 vs 93 of 111; R-C17 dropped or not) and six rows say DONE while unverified. One recount and CI runs for 12 partial and 6 unverified rows still to do. |
| P09 Rajat Sir | 78 | 72 | Down: read-only audit P09-A1 on live 1.4.5 FAILED with 6 Major findings (booking mail off, lost reply shows "day taken", no adult/consent step, retention job on missing tables, mail scanner uses the sign-in link, no calendar fallback) plus the old checkout in the sister repo. Fix release 1.4.6 not started. |
| P10 Vastu Draw | 55 | 65 | Up: 1.2.0 live (astro layer) after VD-A11 and VD-B11 PASS and green CI; registry rows added today. Open: privacy contact decision, phone tests, relay deploy keys, minor items. |
| P13 Sumeet Vastu | 50 | 50 | Repo made public; DeepSeek traced the 19 requirements: 3 built (16, 17, 18), requirement 8 (objects) is "a later release", 12-zone table still missing. Preview not updated. |
| Average | 49.7 | 50.3 | |

## What is blocking, in order
1. Owner decisions: rotate the exposed Supabase service key (compliance-tracker history) and the Projexa API key; the 12-zone definition (P13); privacy contact and operator name; which sign-in is live for the DPDP pages; owner mail sender (P09); R-C17 (P08); lawyer review of payment, privacy and terms wording.
2. Capacity: the Housie builder stops on network errors; laptop RAM is about 1.9 GB free; some free AI chats hit their limits.
3. Fix work not started: P09 1.4.6, P07 fix release, P06 release candidate, P08 recount and CI.

## AI side-assistant work today
Rounds 1 to 3 (prompts P05-001 to S03-*), browser runs RUN-001 to RUN-003. Records, findings and scores: ai-prompts/ (README.md, FINDINGS.csv, SCOREBOARD.md, RUNLOG.csv). Secret scan of 57 public repos: portfolio/SECRET-SCAN-2026-12-18.md.

## Update 2026-12-18 12:05 UTC (audits and builds since the first note)
Phase 1 is still about 50 percent. Nothing new is live since Vastu Draw 1.2.0. Two releases are built and in audit:

- P05 Housie 1.17.18 (PR 78, head 34cb0c7d2cb6ce5c5329e2d8573720e180f1488d): CI green; audits so far on earlier heads: A8 FAIL, B9 FAIL, A10 FAIL; audit P05-A11 on this head is running. PR 74 is superseded by PR 78. PR 77 closed.
- P09 Rajat Sir 1.4.6 (PR 24, head c9eb50cc26acc44fdc951b89a0a920d14cdfb418): 276 tests pass; 12 audits so far, 1 PASS (A3), 11 FAIL, each round with fewer and narrower Majors; audit A7 running; B7 failed on two Majors (per-e-mail cap race and plus aliases), fix round 7 next.

## Process decisions of the PM today (owner may overrule)
1. Severity scope rule for audits from round 7 on: a limit that already exists in the live version, is not changed by the release and is stated honestly in the CHANGELOG is Minor with a ticket; anything the release adds, changes or newly claims must be correct, otherwise Major.
2. Housie: one PR (78) carries the whole reply-check fix; the step-1-only PR 74 was dropped after two failed audits for wording.
3. Audits run as read-only Haiku sub-agents; an auditor's FAIL is never overwritten.

## Owner items still open
Mail sender and the pre-deploy steps for P09 (in the PR 24 CHANGELOG); lawyer approval of the privacy, terms and tick-box wording (portfolio/LAWYER-BRIEF-2026-12-18.md); DeepSeek sign-in; the parked key rotations; the 12-zone edge question for P13.

## Correction 20 Dec 2026 (P13 row, line 13)
Line 13 is out of date. The 12-zone table is in the product build (sumeet-vastu zones.js:41-47). Requirement 8 is deferred to a later release (sumeet-vastu README.md:58). After the 20 Dec 2026 reconciliation, checklists/CL-SUMV.csv has 16 YES and 3 NO rows.
