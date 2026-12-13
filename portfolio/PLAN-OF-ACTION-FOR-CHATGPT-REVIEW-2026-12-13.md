# PLAN OF ACTION for independent review (prompt for ChatGPT), 13 Dec 2026

Public file: https://github.com/FChecklist/ops-register/blob/master/portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md
Written by the coordinator session. Facts marked VERIFIED were read from GitHub, the live sites or the registry on 13 Dec 2026. Estimates are labelled.

## PROMPT FOR CHATGPT (copy this section)

You are an independent reviewer. Read only; do not sign in, submit forms or change anything. This is REVISION 2: the plan was revised after your first review (section 0 lists your ten corrections and what was done). Review the revised plan, its reasoning, its expected outcome and its method for making completion a yes or no fact that does not depend on the owner typing a status; say whether each of your ten corrections is now met. Use the public repositories and files named in section 6. Say what you could not read. Do not certify anything you did not read. Challenge the plan: find gaps, wrong assumptions, steps that cannot be made boolean, risks, and a better order. Deliver in numbered parts until finished.

Return: (1) a verdict on each part of the plan (sound, needs change, unsound) with the evidence; (2) a table of every step that you think cannot be made boolean without the owner, and why; (3) a ranked list of the top 10 risks to the plan with a mitigation each; (4) a better plan where you disagree; (5) an honest estimate of the outcome after 7 days per priority, and what limits it; (6) open questions.

## 0. REVISION 2: response to the independent review (ChatGPT, 13 Dec 2026)

The review said: good programme plan, not yet a safe executable release plan. Each of its ten corrections was checked against the registry before changing anything. Result: all ten accepted, three with a refinement.

| # | ChatGPT correction | Checked against | Decision |
|---|---|---|---|
| 1 | Completion has four levels; CI plus audits plus deploy is not PROVEN | GATES.md GATE O-LIVE exists; my predicate B read like "done" | ACCEPTED. Four levels, never one Boolean: BUILT, AUDITED, LIVE (deployed, version and commit read), PROVEN (GATE O-LIVE walk for signed-in flows, or the one required customer journey) |
| 2 | Keep GATE A; record independent sessions and full SHAs | GATE A says "auditor session, never the builder"; audits.csv has an auditor_session column. Today's audits are read-only subagents of the coordinator session, never the builder, with different briefs, but they share the coordinator's framing | ACCEPTED with refinement: audits.csv rows now carry agent id, exact head SHA and verdict (rows added today). For a security-sensitive release one audit must be a different session started by someone other than the coordinator (the owner can start it) |
| 3 | The round limit must not bypass the two-PASS merge gate | GATES.md needs two independent PASS on the exact head. DEC-PORT-004 as I wrote it said ship with documented risk after round 3, which can conflict. VERIFIED deviation by me: Lucky Draw 1.6.10 shipped with audits E PASS, I PASS and J FAIL on the same head; I ruled J's finding (shared-budget spend before insert) pre-existing and non-blocking | ACCEPTED and corrected. DEC-PORT-007 supersedes the "ship" part of DEC-PORT-004: repeats stop further rounds, but a FAIL is never turned into PASS; if the pair cannot PASS, the release is BLOCKED and the owner decides the policy. EXC-001 records the Lucky Draw deviation openly, with its reason, so the owner can overrule it |
| 4 | Owner receipts must prove the outcome, not that something changed | Several of my receipts were weak (a 503 turning into 200; a row appearing; wording on a page) | ACCEPTED. Section 4 rewritten: each receipt names the intended outcome and a second check; legal approval is an explicit owner decision row, never inferred from a page |
| 5 | One immediate security-containment queue (P06, P07, P09) | VERIFIED: rajatsir-site still has live `functions/api/verify.js` and `webhook.js` (checkout is closed with 410, these two are not); P09 Pages project still holds Razorpay key names (owner); P06 payment key hash in an unapplied migration (owner rotates); P07 console wiring incomplete, flag off | ACCEPTED. Queue SEC-1 to SEC-6 added (section 2A). My statement "containment done" meant repository visibility only; that is now said plainly |
| 6 | Townhall: migration rehearsal, forward-only risk, recovery, owner approval before any live write | APP-DEPLOY-PLAN says forward-only, no down migrations, test data cannot be deleted | ACCEPTED. Added to the plan as a hard gate (section 2B). I will not describe a database rollback that does not exist |
| 7 | NOW.md is stale; one current-state pointer | VERIFIED: NOW.md (100 KB) opens with a 7 Dec block; GATES.md says read it first | ACCEPTED. A current-state pointer is added at the top of NOW.md; older blocks stay as history. No new status file. Vastu: CSV now 79 YES (PR 209 merged). Projexa: 83 closed on record plus newly verified (FINAL-STATUS file), exact-head test pending |
| 8 | Order: Games first after containment; P09 security before Vastu | Agreed with the reasoning | ACCEPTED. Order in section 2 changed |
| 9 | Reuse evidence only when the code and commit are unchanged; targeted regression plus one live journey | Matches the no-rework rule | ACCEPTED. Section 2C |
| 10 | Label forecasts as estimates; no promise of six commercial releases | Records show Proven 0 | ACCEPTED. Section 5 reworded |

What I did NOT accept: nothing was rejected. Where ChatGPT said "do not execute deployments, migrations, payments, secret or DNS changes": agreed, those remain owner-approved; nothing of that kind is done by this revision.

## 1. Situation (VERIFIED)

- 12 priorities P01 to P12 (names in https://github.com/FChecklist/ops-register/blob/master/portfolio/PRIORITY_MATRIX.md). Proven (a real journey walked on the live product with evidence) is 0 in every one of 20 checklists (513 numbered points, https://github.com/FChecklist/ops-register/blob/master/checklists/INDEX.md, regenerated from the CSV files today).
- Live today: Lucky Draw 1.6.10, Bingo 1.8.12, Housie 1.17.15, Vastu Draw 1.0.7, Townhall site 0.8.5, DPDP 0.2.9, Projexa 0.3.0, RajatSir 1.4.2, Moneypenny 0.5.6 (details https://github.com/FChecklist/ops-register/blob/master/portfolio/STATUS-2026-12-13-AFTERNOON.md).
- Built but not deployed: Townhall app 0.3.9 (12 audit rounds, final pair running), DPDP console wiring, Housie 1.17.16.
- Constraints: owner-only steps (payments, keys and secrets, DNS and Cloudflare settings, live database migrations, legal wording, phone and device runs); the coordinator laptop has under 1 GB free disk; repositories are public (owner decision, DEC-PORT-001) so GitHub Actions minutes are unlimited.
- An earlier ChatGPT audit of the portfolio was evaluated line by line: https://github.com/FChecklist/ops-register/blob/master/portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md and the 100-step plans were re-evaluated: https://github.com/FChecklist/ops-register/blob/master/portfolio/STEP-PLANS-REEVALUATION-2026-12-13.md.

## 2. The plan (merged with the existing plans, no new code, repo or system)

Five lanes. Every step already exists in a priority file under `projects/Pxx/NEXT_ACTIONS.md`.

Lane A, containment (done today): ten private repositories made public after a full-history secret scan; two kept private (payment records, outreach logs); stale "private" claims corrected in four repositories; decisions DEC-PORT-001 to 006.

Lane B, records that compute themselves (started): checklist totals are recomputed from the CSV files (never typed); one canonical count per product = the CSV; each live row carries a full commit id and deploy id; a failed audit stays FAIL and an accepted risk is a separate exception row.

Lane C, builder lanes (no owner input needed), in this REVISED order: first the containment queue SEC-1 to SEC-6 (section 2A); then P05 Games (Housie reload fix PR 71, Bingo draft load, time zone storage, CSP nonce, then deploy under GATE O-LIVE); P06 Townhall (final audits on app 0.3.9, branch reconcile with the live site branch, migration rehearsal before any live write); P07 DPDP (re-audit PRs 43 and 44, flag stays OFF until the production checks pass); P09 RajatSir security steps (before Vastu); P08 Projexa (exact-head R-93 test and recount, role mapping, Edge redeploy dependency); P10 Vastu (relay script ready, device rows); P01, P03, P04, P11, P12 triage steps listed in their files.

Lane D, the owner queue: every owner-only step is written once as one action with one observable result (section 4). The owner performs the action; nobody asks the owner to report it.

Lane E, process rules: GATES.md plus GATE O-LIVE (real sign-in, save, reload and check on live) plus DEC-PORT-004 (audit round limit: after round 3, if only repeats or minor items remain, ship with documented risk).

### 2A. Security containment queue (do first; existing steps, now ordered together)

| ID | Item | Who | Source file |
|---|---|---|---|
| SEC-1 | P09: close the legacy `/api/verify` and `/api/webhook` POST endpoints with 410 like checkout (step S-P09-02); tests; no deploy until gated | Builder (code, existing step), then owner-approved deploy | projects/P09/NEXT_ACTIONS.md |
| SEC-2 | P09: remove or move the Razorpay key names from the Pages project (B-2) | Owner | projects/P09/NEXT_ACTIONS.md |
| SEC-3 | P06: payment key hash in `docs/payments/0013_townhall_site.sql`: classify (a hash, not the key), rotate the key when payments go on | Owner | projects/P06/BLOCKERS.md |
| SEC-4 | P07: keep the sign-in flag OFF; service-role connection secret set only in the dashboard; the personal backup mailbox replaced by a role mailbox | Owner | projects/P07/NEXT_ACTIONS.md |
| SEC-5 | Public repositories: the history scan found no real secret; rerun the scan before each major merge; do not add secret values to any file | Builder | DEC-PORT-001 |
| SEC-6 | P10: Cloudflare relay binding and Worker deploy stay owner steps; nothing is deployed by a builder | Owner | projects/P10/relay-steps.ps1 |

### 2B. Townhall live database: hard gate

Before any live migration of the Townhall app: (1) the migrations 0001 to 0011 rehearsed on a SEPARATE database, not the public one (the CI harness already applies them to a fresh database; a rehearsal on a real separate D1 is the next step); (2) a recovery decision recorded: migrations are forward-only and there are no down migrations, so recovery is a restore point (a D1 restore point or export taken first, if the service offers one) or drop and recreate; the owner decides and the plan does not promise a rollback; (3) the migration sequence reviewed once more by an audit session; (4) explicit owner approval. Test data cannot be deleted after a walk (the append-only tables), so no test events on a public host.

### 2C. Evidence reuse and testing efficiency

Reuse a test or audit result only when the commit and configuration are unchanged (same full SHA, or the diff is docs only and the audit says so). Otherwise run the targeted regression for the changed files and one required live customer journey per release. Do not rerun the whole history. Examples today: Lucky Draw and Bingo results are reused for their deployed commits; Housie must rerun because its head changed; Townhall's final pair audits the exact head.

## 3. Why this plan was chosen

1. The records show two different kinds of delay: builder work that loops (audit rounds, code drift) and owner work that waits. Mixing them hides both. The plan separates them so builders never wait on the owner and the owner sees a short list.
2. Rework is the main cost. Townhall 0.3.9 needed 12 rounds because each round fixed the cited lines and the next audit found the next class of problem. The plan adds one threat model per release and a round limit, instead of more audits.
3. The registry disagreed with itself (index total 210, 410 and 513; Vastu 78, 70 and 79). Anything that is typed by hand drifts. The plan computes numbers from the CSV files.
4. The repositories are public, so GitHub Actions and API edits can do the work without the coordinator laptop (disk nearly full). No new tooling is needed.
5. Order is by risk and dependency: containment first, records second, customer-facing defects third (P05), then security-sensitive release (P06, P07), then the rest.

## 4. How completion becomes a yes or no fact (revised)

Four separate levels. They are never combined into one Boolean.

1. BUILT: the code exists on a branch and its tests pass in CI on the exact commit X.
2. AUDITED: two independent audits (GATE A: an auditor session, never the builder) PASS on X; their ids, the full SHA and the verdicts are recorded in audits.csv. A FAIL stays FAIL; an accepted risk is a separate exception row (EXC) that names who accepted it. If the pair cannot PASS, the release is BLOCKED and the owner decides.
3. LIVE: the deploy list shows X as Production and the live `/version.json` shows X; the rollback id is recorded in releases.csv. Technically deployed only.
4. PROVEN: the real customer journey works on the live product. For signed-in pages this is GATE O-LIVE (a real sign-in, a change to a test record, reload, and the change is still there). One journey per release, not the whole history.

Owner steps and the outcome each must prove (the owner acts; the system reads the evidence; nobody asks the owner to report):

| Owner action | Intended outcome | Evidence that proves it (more than a status change) |
|---|---|---|
| Create the Cloudflare D1 database (P03, P06) | the app uses the real database | `database_id` in the deployed config is not all zeros AND a read through the app's health route returns data from that database AND a fresh restore point exists |
| Apply a migration (P07, P06, P08) | the intended schema in the intended project | migration listed on the named project ref AND the table columns match the migration file AND row counts unchanged for existing tables AND the rehearsal result is recorded |
| Set a secret in the dashboard | the secret is correct and the feature works | the gated route stops returning 503 AND a negative check (a wrong value or a bad signature) is refused AND no secret appears in logs or responses |
| DNS record or Pages binding | the correct production app serves the address | the address returns the expected `version.json` commit AND the security headers match the plan |
| Edge function or Worker deploy | the new version is running | function list shows the new version id AND a smoke call returns the new behaviour |
| Real payment (P04) | money moves correctly once | the signed webhook is recorded, the amount and currency match the order, a replay does not double-credit, and the ledger row appears; refunds are a separate check |
| Phone or device run (P10, P05) | the workflow works on the real device | the owner pack rows are filled with evidence (screenshot or note) AND the site resolves on that device |
| Legal or public wording | the owner or lawyer approved this exact text | an explicit decision row in operations/DECISION_REGISTER.md naming the text and its version, entered by the owner; the text on a page is never taken as approval |
| Repository visibility | the intended visibility | GitHub reports it AND the decision row exists |

Honest limits: legal acceptance, a compass reading at a real door and the owner's choice among options are people's decisions; the plan records them as decisions and does not automate them. A signed-in release needs one owner sign-in for GATE O-LIVE.

Per-step record: step id, level reached, full commit, evidence url, date. Status words in the CSV files are set from this evidence, not typed.

## 5. Expected outcome (ESTIMATES, not measurements, not promises)

Within 7 days, if lanes C and D run: the containment queue closed on the builder side; Games defects fixed and deployed and, with one owner sign-in, proven; Townhall app 0.3.9 audited and deployment-ready, possibly live if the owner completes the database gate, secrets and DNS; DPDP console wiring audited with the sign-in flag still OFF; Projexa counts reconciled on the exact head; RajatSir security fixes done, owner decisions pending; Vastu relay prepared. I do NOT promise six commercially proven products in seven days: the records show Proven 0 in all 20 checklists, and payment, device, wording, deployment and GATE O-LIVE steps depend on owner actions.

## 6. Files to read (all public)

Registry base: https://github.com/FChecklist/ops-register (master)
- https://github.com/FChecklist/ops-register/blob/master/GATES.md, https://github.com/FChecklist/ops-register/blob/master/NOW.md, https://github.com/FChecklist/ops-register/blob/master/PROJECTS.json, https://github.com/FChecklist/ops-register/blob/master/VERSIONS.csv, https://github.com/FChecklist/ops-register/blob/master/releases.csv, https://github.com/FChecklist/ops-register/blob/master/tests.csv, https://github.com/FChecklist/ops-register/blob/master/audits.csv
- https://github.com/FChecklist/ops-register/blob/master/portfolio/PRIORITY_MATRIX.md, https://github.com/FChecklist/ops-register/blob/master/portfolio/STATUS-2026-12-13-AFTERNOON.md, https://github.com/FChecklist/ops-register/blob/master/portfolio/STEP-PLANS-REEVALUATION-2026-12-13.md, https://github.com/FChecklist/ops-register/blob/master/portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md
- https://github.com/FChecklist/ops-register/blob/master/operations/DECISION_REGISTER.md (DEC-PORT-001 to 006), https://github.com/FChecklist/ops-register/blob/master/checklists/INDEX.md
- Per priority: https://github.com/FChecklist/ops-register/blob/master/projects/P01/NEXT_ACTIONS.md up to https://github.com/FChecklist/ops-register/blob/master/projects/P12/NEXT_ACTIONS.md, and the same folders' CURRENT_STATUS.md and BLOCKERS.md
- Townhall: https://github.com/FChecklist/ops-register/blob/master/projects/P06/APP-DEPLOY-PLAN.md, https://github.com/FChecklist/ops-register/blob/master/projects/P06/TOWNHALL-0.3.9-BRIEF.md; code https://github.com/FChecklist/townhall-records branch fix/townhall-089
- Games: https://github.com/FChecklist/ops-register/blob/master/projects/P05/NEXT_ACTIONS.md; code https://github.com/FChecklist/corporate-tambola, corporate-bingo, corporate-luckydraw
- DPDP: https://github.com/FChecklist/ops-register/blob/master/projects/P07/GO_LIVE_PLAN.md; code https://github.com/FChecklist/veridian-dpdp
- Vastu: https://github.com/FChecklist/ops-register/blob/master/projects/P10/relay-steps.ps1; code https://github.com/FChecklist/vastu-draw
