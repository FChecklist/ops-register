# P05 Games: evaluation of the external audit request and reply (13 Dec 2026)

Prepared by the coordinator session. Facts marked VERIFIED were read from GitHub or the live site on 13 Dec 2026. Anything not marked VERIFIED is a hypothesis or a lead. No secret value is quoted in this file.

## 1. What was submitted

1. An AUDIT REQUEST prompt (written by the owner-review session) asking an external AI auditor to review eight public repositories and the live public pages, items A to G, with a required output format.
2. The external auditor's REPLY: a partial status ("No. The audit is partially complete") with a coverage table and five "established" points.

## 2. Step by step: the request prompt

| # | Line of the request | Evaluation | Result |
|---|---|---|---|
| 2.1 | "all public on GitHub" | FALSE for one repo. VERIFIED: `corporate-push` is PRIVATE. The auditor cannot read it, and the prompt says all are public. `corporate-internal-notes` is PUBLIC (see section 4). | FIX the prompt |
| 2.2 | Default branches named per repo | VERIFIED the named branches equal each repo's default branch (console `claude/master-console-complete-882589`, home `home-bar-qa`, luckydraw `feat/luckydraw-on-engine-2026-10-31`, others master or main). | OK |
| 2.3 | "Read the default branch" for Lucky Draw, Bingo, Housie | PROBLEM. Live Lucky Draw 1.6.10 was deployed from branch `fix/ld-write-caps-d2` (PR 29, not merged) and live Bingo 1.8.12 from `fix/bingo-write-caps-d2` (PR 33, not merged). Housie PR 69 (v1.17.16) is not deployed. The auditor would read code that is NOT what runs live. | FIX: give the exact live commit per repo (Lucky Draw `e9f87e0b8f6c`, Bingo `2c7bb228ae14`, Housie live `601c23a4b96d`), or merge the PRs first |
| 2.4 | Rules: no sign-in, no forms, no payment, no changes, no secret values | Correct and safe. | OK |
| 2.5 | Item A (Housie save) | Asks the right questions (handler, endpoint, auth, response, can a failed save show Saved). Our own read (Games session, PR 212): the step-1 form is never restored from the saved draft on reload (`pack/zc-flow.js` lines 415, 787, 1058); the 403 comes from the settings route check (`worker.ts` 2387-2389, deny at 916). | Partly explained. Cause of the expired session NOT proven |
| 2.6 | Item B (two sign-in paths) | Not yet traced by anyone. | OPEN |
| 2.7 | Item C (Bingo draft stays on Loading) | Not yet traced by anyone. | OPEN |
| 2.8 | Item D (two views disagree) | Not yet traced by anyone. | OPEN |
| 2.9 | Item E (time zone) | Housie new flow has a picker. The Games session found the chosen zone is NOT stored, so a draft made in another zone shows its time in Kolkata. Bingo and Lucky Draw not checked. | PARTLY explained: a defect on Housie |
| 2.10 | Item F (flow parity, owner request) | Maps to owner requests CONSOLE-01 to CONSOLE-07. Needs a step-by-step comparison per game. | OPEN |
| 2.11 | Item G (speed) | Source reading alone cannot measure navigation time. Needs real timings (NAV-01, NAV-02) on the live pages. | OPEN, needs measurement |
| 2.12 | Output format (summary, findings table with severity and file:line, A to G verdicts, unreadable list, secrets list, owner questions) | Good and complete. | OK |
| 2.13 | What the request does not cover | The D2 write caps, payments and webhooks, legal pages, the deploy pipeline, and Cloudflare settings (JavaScript detections, CSP). | ADD |
| 2.14 | Live-site CSP | VERIFIED: Housie `/zc` sends `script-src 'self'` plus `static.cloudflareinsights.com` and `accounts.google.com`, no `unsafe-inline`, and the page has one inline script (a Cloudflare `__CF$cv$params` block, 1097 characters). The request says the owner saw CSP errors; the cause chain is NOT proven. | HYPOTHESIS |

## 3. Step by step: the external auditor's reply

| # | Statement in the reply | Evaluation |
|---|---|---|
| 3.1 | "No. The audit is partially complete" | Honest. It means the reply is not an audit. |
| 3.2 | Coverage table: Housie and Bingo "Substantial code review", A "Substantial investigation" | No file, line, or evidence is given for any of it. Cannot be accepted as done. |
| 3.3 | Established point 1: Housie wizard has a gap between saving and restoring after reload | CONSISTENT with our VERIFIED read (`zc-flow.js`). Useful lead, already confirmed independently. |
| 3.4 | Established point 2: old and new organizer flows have different interfaces | Too vague. No endpoints, cookies, or files named. Lead only. |
| 3.5 | Established point 3: Bingo and Lucky Draw diverge from Housie | Too vague. Lead only. |
| 3.6 | Established point 4: the common engine is not a complete shared implementation | Too vague. No file or line. Lead only. |
| 3.7 | Established point 5: organizer authentication needs consistent handling | Too vague. No file or line. Lead only. |
| 3.8 | Required output (findings table, severity, file:line, A to G verdicts, unreadable list, secrets list) | NONE of it was delivered. |
| 3.9 | "Corporate Push: not audited" | Does not say the repo is private. The auditor did not report it as unreadable, which the format required. |
| 3.10 | Recommendation: "Do not treat the current findings as a final security or production-readiness sign-off" | Correct. We agree. |

Verdict on the reply: REJECT as evidence. ACCEPT only as a list of leads to verify. It is not a certification and gives us no new defect with file and line, except that it independently agrees with the verified Housie restore gap.

## 4. Our own verification: new finding

| ID | Severity | Fact (VERIFIED 13 Dec 2026) |
|---|---|---|
| F-EXT-01 | Major | Repo `FChecklist/corporate-internal-notes` is PUBLIC. Its README and description say PRIVATE, for the owner and maintainers only. It holds internal release notes for nine products: release numbers, Cloudflare deployment ids and rollback ids, who decided what, rollback procedure, open items, and a note on how a Google sign-in secret was handled. A pattern scan for credential values (private key blocks, live key prefixes, JWT-shaped strings, phone numbers, e-mail addresses) found none; the matches were words such as "secret" and "token" in prose. The index file also says only Lucky Draw is private, which is no longer true (Lucky Draw is public). Risk: infrastructure ids and internal process leak to anyone. Changing a repository's visibility is an owner action, so it was NOT changed. |
| F-EXT-02 | Major | The audit scope, and the public code itself, include every product (the repos listed in the request are public). Anything secret ever committed to those repos stays in history. A full-history secret scan of the public repos has not been done. |
| F-EXT-03 | Minor | The index file in F-EXT-01 is stale on repo visibility. |

## 5. Items A to G: where each stands

| Item | Status | Evidence | Next |
|---|---|---|---|
| A Housie save | Explained in part | `zc-flow.js` 415, 787, 1058 (no restore); `worker.ts` 2387-2389 and 916 (403). Fix PR 71 (`fix/housie-step1-reload-restore`) with reload test; CI not yet green. | Finish PR 71, two audits, deploy, then GATE O-LIVE check |
| B Two sign-in paths | Open | none | Trace `zc.html?flow=old` and new flow: cookies, tokens, endpoints |
| C Bingo draft Loading | Open | none | Trace the loader, its wait, and its failure branch |
| D Two views disagree | Open | none | Find what each view reads (list endpoint versus draft store) |
| E Time zone | Partly | Zone not stored on Housie | Check Bingo and Lucky Draw; add zone to the stored draft |
| F Flow parity | Open | owner requests CONSOLE-01 to 07 | Step table per game, differences from Housie |
| G Speed | Open | none | Measure with NAV-01 and NAV-02 on live pages |

## 6. Why this passed earlier testing (summary; full RCA in `RCA-ORGANIZER-SAVE-2026-12-13.md`)

CI tests for the wizard run real code with a fresh token and never reload (`zc-flow-id-default.test.ts`), and the release checks only confirmed version, cache name and page loads. No gate required a real sign-in, a save, and a reload on the live host. GATES.md now has GATE O-LIVE (PR 213).

## 7. Plan of action

Added to `projects/P05/NEXT_ACTIONS.md` as P05-11 to P05-22. Gate for every step: product PR, CI record in tests.csv, two audits, release gate, and GATE O-LIVE for any signed-in page.
