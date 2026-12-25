# Independent review of PR 408 recon, 25 Dec 2026 (read-only, static; no tests, no live checks)

**Verdict: CHANGES NEEDED.** The code_check columns are broadly usable. COMPLETION-PLAN.md is not yet safe to execute.

## 1. Sample re-check
Random sample of OPEN rows against `recon\code\`: 30 BUILT, 13 NOT_BUILT (43).
- Verdict wrong: 2 of 43 (5%).
- Including BUILT verdicts that the cited evidence cannot support: 6 of 43 (14%). BUILT 5 of 30, NOT_BUILT 1 of 13.
- Grep and file reads only. A few rows (e.g. AUD-SCS-05) could be checked only as far as their own evidence allows.

| Row | Marked | Should be | Why |
|---|---|---|---|
| AUD-PRJ-02 | BUILT, NONE | PARTLY | KNOWLEDGE-MAP.md:15 still says 0.4.0 "not deployed"; P-projects says 0.4.0 is live |
| REG-S0617 | NOT_BUILT | CANNOT_CHECK | A live payment walk, not missing code |
| AUD-PRJ-01 | BUILT, NONE | CANNOT_CHECK | Finding text never seen; green CI does not show it is fixed |
| AUD-HOM-02 | BUILT, NONE | CANNOT_CHECK | Same |
| AUD-RJS-07 | BUILT, NONE | CANNOT_CHECK | Same |
| REG-S0857 | BUILT, NONE | CANNOT_CHECK | Evidence is only that two checklist files exist; 2 of their points are still Open |

Weak, not counted: REG-S0559 and REG-S1018 are BUILT although their own note says the CI result was not read.
The other 35 sampled rows held. All 16 AUD rows marked BUILT/NONE should be re-read against the private findings before closing.

## 2. Wrong numbers or wording in the plan
- "77 nothing further and built points": wrong. The 77 are `needs=NONE` = 34 BUILT + **43 CANNOT_CHECK**. Step 2 would close 43 unverified rows as AUDITED. Many are history notes (REG-S0935 tick log, REG-S1665 commit count) and should be excluded or restated, not audited.
- "Audit the 58" = 35 CANNOT_CHECK, 12 PARTLY, 10 BUILT, 1 NOT_BUILT. It is not an audit of finished code.
- "147 code items" (62 NOT_BUILT + 85 PARTLY) omits 170 other NOT_BUILT/PARTLY rows (128 owner, 29 live, 13 audit). Many will become code after answers.
- Step 7 "finish 13 not built and 17 partly built": only 8 DPDP steps need code; 52 need a live test, 12 owner, 7 audit, 21 nothing.
- done_when on 534 rows says TWO audits. The owner's 22 Dec ruling is one PASS. State which applies, or step 2 cannot finish.
- WORK-7DAYS says 685 AUDITED / 665 OPEN; the tracker on this head has 704 / 646.
- A, B and C cover 488 points. The other 158 (D-rest.csv) have no report in the register.
- A-housie and B-games say Housie, Bingo, Lucky Draw changes are "not deployed", but P-projects/WORK-7DAYS show all three live on 25 Dec. "Deploy" remarks are stale in an unknown number of the 81 rows mentioning deploy.
- The 100 DPDP and 646 counts and both plan tables otherwise add up.

## 3. Missing work
- **68 open Major/Critical findings (AUD-*) from the 21 Dec audit are never mentioned.** 40+ are NOT_BUILT or PARTLY (Townhall 11, DPDP 4, Housie, voter-list, Rajat, startup-coach 3 each).
- **No deploy step at all.** Console 0.4.18+ (double-payment and status fixes; live is 0.4.17), moneypenny 0.5.9 and Home 2.6.10 are merged and not live.
- P01: only a pointer. Absent: tina@ pool exhausted, bounce about 32% against a 5% line, unanswered 9 Dec warm lead, LinkedIn/SMS/ads at zero, ledger unpushed.
- P05: no own section; registry has no deploy ids for the 25 Dec game deploys (rollback unrecorded).
- P06: 29% done; app not deployed; terms still Draft; **rotate the payment key hash noted as being in a public repo**; open PRs 29, 32, 36, 40, voter-list 37.
- P07: compliance-tracker PR 2241 with 7 failing checks, unfixed DPD findings, draft PR 80, app_versions row, audit of released head.
- P08: PR 528 (e-mail replies ignore roles, a security finding); public legal pages redirect to login.
- P09: booking mail off, payee sentence, old startup-coach-site checkout code, mail sign-in.
- P10: phone and compass tests, sync relay decision, audit report for PR 63.
- P13: owner phone walk, two confirmations, channel field and mark.
- Lucifer: no agreed scope; bounce 22.7% against under 10%. Plan should ask the owner to define "complete".

## 4. Ordering problems
1. The 28 Dec DPDP Monday run is 3 days away but sits at step 7. Its read-only cron and row-count check belongs first.
2. Payment switches are "1" in repo and the three games were deployed 25 Dec, while REG-S0234 says OFF until the owner tests. Verify live state at once and have the owner confirm (NOW.md records a 4 Dec "switch on paid path" go; reconcile the two).
3. Security and money fixes (public key hash, PRJ-04, CON/MNP, DPD, TWN) should precede wording and row closure.
4. Owner questions (211) should go out at the start, in parallel; step 3 waits behind step 2 for no reason.
5. Real payments come last (step 6), so money-path defects surface latest. Run one Rs 1 test right after the console/moneypenny deploy.
6. Housie-first ignores that money, DPDP and Townhall findings carry more harm than tracker volume.

## 5. Risks to state in the plan
- Private 21 Dec audit text is unavailable to builders: AUD fixes can be neither built nor verified until it is shared.
- Code snapshots are shallow default branches; databases, live flags and private repos were not read.
- Disk nearly full and laptop RAM below 900 MB already block ads and outreach; builds and audits may stall too.
- Owner is the bottleneck for 211 points plus deploys; group by urgency with a default (option A) per question.
- No dates, owners or per-step effort; steps cannot be tracked.

## Top changes before merge
1. Fix step 2 (34 closable, not 77; move 43 to re-check or exclude).
2. Add a step 0: 28 Dec DPDP check, live payment-switch check, public key hash.
3. Add the AUD findings and a deploy step (audit PASS, owner yes, deploy id, rollback id).
4. Re-mark the six rows above and add a short per-project section including P01 and Lucifer.
