# P06 Townhall: evaluation of the ChatGPT audit (partial report), 13 Dec 2026

Prepared by the coordinator session. VERIFIED means I read it from GitHub or the live site on 13 Dec 2026 (afternoon). No secret value is quoted.

## 0. What was received

A partial, self-declared "NOT CERTIFIED" report from ChatGPT on the prompt in `townhall-chatgpt-audit-prompt.md` (owner Downloads folder). It covers repo identity, deployment observations, a findings register TH-01 to TH-10, product verdicts, flow assessments F1 to F9, a coverage statement and owner questions. It says live pages could not be reached and the source review is partial.

## 1. Line by line evaluation

### 1.1 Branches and commits (section 1.1)

| Claim | Check | Result |
|---|---|---|
| townhall-records `fix/townhall-085` = `ad2cc816318e...` | VERIFIED same | OK |
| `fix/townhall-089` = `53809c78...` | VERIFIED the branch has moved on (it was read at an earlier head; the tip is now `cfd042223067`, after four fix rounds) | STALE. The findings about 0.3.9 describe an old head |
| `master` = `fdf5e00d94c6...` | VERIFIED same | OK |
| voter-list `2614edcf...`, attendance `d469417f...`, meeting `9ed094e1...`, election `85de0987...` | VERIFIED same | OK |
| "0.3.9 and 0.8.5 branches have diverged" (12 ahead, 4 behind) | VERIFIED diverged: now 14 ahead, 4 behind | TRUE. A real release problem (see plan P06-A) |
| Missing from the report | The default branch of townhall-records is `townhall-items-2026-11-02`, not master | NOTE |

### 1.2 meeting and election repos (section 1.2)

VERIFIED: each repo has only a README. The report is right. The Townhall implementation of meetings and elections is in `voter-list` (for example `src/meeting-core.ts`, `src/meeting-messages.ts`, `src/elections-routes.ts`, `src/elections-count.ts`, `src/elections-vote.ts`, `migrations/0016_results.sql`, `0017_meetings.sql`) and in the `townhall-records` engine. The report's map names `voter-list/src/meeting-routes.ts`: NOT seen in my listing (only `meeting-core.ts` and `meeting-messages.ts` among the first files listed); to confirm in P06-D.

### 1.3 Deployment observations (section 2.1)

| Claim | Check | Result |
|---|---|---|
| `apps/api/wrangler.toml` says local use only until the owner orders a deploy; D1 id is a zero placeholder | VERIFIED (header and `database_id = 0000...`) | TRUE. This is why the app (0.3.x API) is NOT deployed. The live Townhall is the static SITE (0.8.5) only |
| Cron worker calls `/api/internal/tick` and `/anchor` with TARGET and INTERNAL_SECRET | consistent with our audits | TRUE; plan updated (PR 216) |
| `_headers` define CSP, HSTS and others; not proof of live headers | VERIFIED live on `home.townhall-records.com`: x-frame-options DENY, CSP, permissions-policy, referrer-policy strict-origin-when-cross-origin, x-content-type-options nosniff. NOT seen in the first lines of output: Strict-Transport-Security (to check) | Partly confirmed live |

### 1.4 Findings TH-01 to TH-10

| ID | Claim | Evaluation | Action |
|---|---|---|---|
| TH-01 | Public log returns original officials' names (`handler.ts:151-154`) | TRUE for the code on `fix/townhall-085` and `fix/townhall-083-followups` (our audit A and B on 0.3.8 found the same). BUT that code is the APP, which is not deployed (see 1.3), so nothing is leaking in production today. The report words it as "0.8.5 contains an unauthenticated disclosure", which wrongly implies the live 0.8.5 site leaks | Already fixed in 0.3.9 (masking on output). Keep as a release gate: the app must not deploy without it |
| TH-02 | Names written into `official_set` payloads (`handler.ts:638-640`) | TRUE (line now ~659 on 0.3.9). Stored in the signed chain by design | Forward-only design (P06-B) |
| TH-03 | `/api/r/:id/data` returns original log entries (`handler.ts:184`) | TRUE on 0.3.8; fixed in 0.3.9 | none |
| TH-04 | Masked entries keep the original hash and signature, so the public cannot verify the altered entry | TRUE and known (our audit A B1; DEC-P06-018). Mitigation chosen: the server verifies the raw chain (`/api/r/:id/check`) and the organizer downloads the sealed original. The suggestion (publish a separately signed redacted representation linked to the sealed original) is a good option | Evaluate in P06-B |
| TH-05 | Deployment described as incomplete; D1 id is a placeholder | TRUE and known (APP-DEPLOY-PLAN) | Owner go and deploy plan (P06-C) |
| TH-06 | A candidate name can be tested against published fingerprints; use salted commitments | TRUE and known; round 2 corrected the public notice to say so. Our forward-only design (HMAC of the real name under a server secret, real name encrypted under the subject key, hash over the masked form) is the same remedy; the design note is `p06-official-hash-design-039.md` in the shared notes folder | Decision P06-B |
| TH-07 | SUBDOMAINS.md and `functions/_middleware.js` disagree on states and names | PLAUSIBLE. `docs/SUBDOMAINS.md` says "plan only" with `voters.` and `meetings.`/`elections.` names; the live check below shows `voters.`, `meetings.` and `elections.` do not resolve, while `voter-list.`, `console.`, `hoa.`, `rwa.` and `attendance.` do | One authoritative register (P06-D) |
| TH-08 | Auto close and publish depend on an external scheduler, not verified | TRUE: the cron worker is not deployed (the app is not deployed) | Plan: deploy the cron worker with the app, add heartbeat monitoring and a failed-invocation alert (P06-C) |
| TH-09 | Legal packs not reviewed by lawyers; overlapping research packs not reconciled | TRUE per `docs/PACKS.md`; owner item | Owner: lawyer review (P06-E) |
| TH-10 | Internal endpoints depend on INTERNAL_SECRET; availability unverified | TRUE; covered by the deploy plan live checks | P06-C |

### 1.5 Product verdicts (section C)

All nine are "CANNOT VERIFY". Fair, because ChatGPT could not reach the sites. I checked live (GET only):

| Address | Live result (13 Dec 2026) |
|---|---|
| townhall-records.com | 301 to home.townhall-records.com |
| home.townhall-records.com | 200 |
| hoa.townhall-records.com | 200 |
| rwa.townhall-records.com | 200 |
| voter-list.townhall-records.com | 200 |
| console.townhall-records.com | 200 |
| attendance.townhall-records.com | 302 to /attendance/ |
| voters., meetings., elections.townhall-records.com | do not resolve |

So the report's statement that `voter-list.townhall-records.com` is "not the documented hostname" is not right on the live side: it resolves and serves. `meetings.` and `elections.` are not live, as the report suspected.

### 1.6 Flow assessments F1 to F9

All "PARTIAL". Accepted. The report found nothing we had not found, except the retention discrepancy in F7. VERIFIED: `docs/PRIVACY.md` says the private-data retention period is an open owner or lawyer decision, while `docs/COMPLIANCE-MAP.md` says private details are erased automatically after the retention period (default 365 days after the report). That is a real documentation contradiction. Plan P06-F.

### 1.7 Coverage and the report's own conclusion

The report states it read the code only partly (not the full handler, engine, migrations; no tests run; no history scan). So it is a lead list, not an audit. Its conclusion (NOT CERTIFIED; deployment and privacy must be resolved; the next stage is the 0.8.5 versus 0.3.9 diff review and the full handler, engine and migration review) agrees with ours.

### 1.8 What the report missed (our four audit rounds found these in 0.3.x)

Login code brute force by re-requesting and the non-atomic lockout; the anonymous lockout of a named person; the quota membership oracle; the late payment after publication not shown to the owner; the missing-secrets fail-open; the plaintext mail outbox; unverified stored chain in `/check`; PDF showing the sealed digest; scanner bypass and escaped-name masking. All were fixed or are in the current round. A public ChatGPT read without running anything did not find them.

## 2. Verdict on the report

ACCEPT as a list of leads that agrees with our own findings. REJECT as evidence for any PASS or sign-off. One wording error to correct: the live 0.8.5 site does not leak names; the leak was in the undeployed app code.

## 3. Plan of action (added to P06 NEXT_ACTIONS.md as P06-A to P06-F)

| Step | What | Gate |
|---|---|---|
| P06-A | Reconcile the branches: `fix/townhall-085` (site 0.8.5, live) and `fix/townhall-089` (app 0.3.9) have diverged (14 ahead, 4 behind). Decide the merge order, list the four commits on the 085 side that 089 lacks, and produce one release branch with CI green | two audits on the merged head |
| P06-B | Official-name design: decide between serve-time masking only (current) and the forward-only hash design (HMAC plus encrypted name, new secret). Evaluate the report's two suggestions (separately signed redacted representation, salted commitments) against our design note | owner decision |
| P06-C | Deploy plan and operations: real D1 id, cron worker with heartbeat and failed-invocation alert, TARGET host, secrets list, TEST_MODE unset, migrations 0001 to 0011, live checks, GATE O-LIVE | owner go |
| P06-D | One authoritative subdomain register (SUBDOMAINS.md versus `_middleware.js` versus the live resolution above); confirm the meeting and election file locations in voter-list | docs PR |
| P06-E | Owner: lawyer review of the HOA and RWA packs (TH-09); decide the retention period | owner |
| P06-F | Fix the privacy documentation contradiction (retention open versus 365-day default): one statement, then check the implementation matches | docs plus test |
| P06-G | Re-run an external audit only after P06-A and P06-C, with corrected scope (the app is not deployed; give the final commit; add the new endpoints) | audit |

## 4. Open owner questions from the report, answered from facts

1. Is 089 meant to replace 085? They are different things: 085 is the static site (live), 089 is the app. They diverged and need reconciling (P06-A).
2. Original report only for the Organizer or public verification of every entry? Current choice: the Organizer or Host downloads the original; the public gets the server-side check. Owner to confirm (P06-B).
3. Has the 0.8.5 public-log disclosure been fixed in the deployed version? The deployed version is the static site; the app is not deployed. The fix is in 0.3.9, not yet released.
4. Is the production API deployed anywhere? No (VERIFIED by the placeholder D1 id and the live site health).
5. Is `console.townhall-records.com` the Voter List address? Both `console.` and `voter-list.` resolve live; the register must say which is which (P06-D).
6. Meetings and elections deliberately disabled? `meetings.` and `elections.` do not resolve; feature switches exist. Owner to confirm.
7 to 12: lawyer review, retention, anchor repository, cron test, penetration test, payment replay tests: all open and listed in the plan.
