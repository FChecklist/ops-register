# PLAN OF ACTION for independent review (prompt for ChatGPT), 13 Dec 2026

Public file: https://github.com/FChecklist/ops-register/blob/master/portfolio/PLAN-OF-ACTION-FOR-CHATGPT-REVIEW-2026-12-13.md
Written by the coordinator session. Facts marked VERIFIED were read from GitHub, the live sites or the registry on 13 Dec 2026. Estimates are labelled.

## PROMPT FOR CHATGPT (copy this section)

You are an independent reviewer. Read only; do not sign in, submit forms or change anything. Review the plan below, its reasoning, its expected outcome and its method for making completion a yes or no fact that does not depend on the owner typing a status. Use the public repositories and files named in section 6. Say what you could not read. Do not certify anything you did not read. Challenge the plan: find gaps, wrong assumptions, steps that cannot be made boolean, risks, and a better order. Deliver in numbered parts until finished.

Return: (1) a verdict on each part of the plan (sound, needs change, unsound) with the evidence; (2) a table of every step that you think cannot be made boolean without the owner, and why; (3) a ranked list of the top 10 risks to the plan with a mitigation each; (4) a better plan where you disagree; (5) an honest estimate of the outcome after 7 days per priority, and what limits it; (6) open questions.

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

Lane C, builder lanes (no owner input needed), by priority, in this order: P05 Games (Housie reload fix PR 71, Bingo draft load, time zone storage, CSP nonce, then deploy under GATE O-LIVE); P06 Townhall (final audits on app 0.3.9, branch reconcile with the live site branch); P07 DPDP (re-audit PRs 43 and 44, flag stays off); P08 Projexa (R-93 test, recount); P10 Vastu (relay script ready, merge records); P09, P01, P03, P04, P11, P12 triage steps listed in their files.

Lane D, the owner queue: every owner-only step is written once as one action with one observable result (section 4). The owner performs the action; nobody asks the owner to report it.

Lane E, process rules: GATES.md plus GATE O-LIVE (real sign-in, save, reload and check on live) plus DEC-PORT-004 (audit round limit: after round 3, if only repeats or minor items remain, ship with documented risk).

## 3. Why this plan was chosen

1. The records show two different kinds of delay: builder work that loops (audit rounds, code drift) and owner work that waits. Mixing them hides both. The plan separates them so builders never wait on the owner and the owner sees a short list.
2. Rework is the main cost. Townhall 0.3.9 needed 12 rounds because each round fixed the cited lines and the next audit found the next class of problem. The plan adds one threat model per release and a round limit, instead of more audits.
3. The registry disagreed with itself (index total 210, 410 and 513; Vastu 78, 70 and 79). Anything that is typed by hand drifts. The plan computes numbers from the CSV files.
4. The repositories are public, so GitHub Actions and API edits can do the work without the coordinator laptop (disk nearly full). No new tooling is needed.
5. Order is by risk and dependency: containment first, records second, customer-facing defects third (P05), then security-sensitive release (P06, P07), then the rest.

## 4. How completion becomes a yes or no fact without the owner typing a status

A step is DONE only when a predicate over observable evidence is true. Evidence is read from GitHub, CI, the live site or the registry CSV, never from someone saying so.

Builder steps (predicate B): B = (CI green on exact commit X) AND (two audits by different agents PASS on X) AND (live `/version.json` shows commit X, or the deploy list shows X as Production) AND (rollback id recorded in releases.csv) AND (registry row exists with X). All five are GET-able. A failed audit stays FAIL; an accepted risk is a separate exception row.

Signed-in flows (GATE O-LIVE): add C = a real sign-in, save, reload and check on live. A person's sign-in is the one thing a builder cannot supply. Honest limit: this needs one owner sign-in per signed-in release; it is a click, not a report.

Owner steps: each has an OBSERVABLE RECEIPT, so the owner only acts and the system detects it by observation:

| Owner action | Observable receipt (read without asking) |
|---|---|
| Create the Cloudflare D1 database (P03, P06) | `database_id` in `wrangler.toml` is no longer all zeros; or the Cloudflare databases list shows it |
| Apply a Supabase migration (P07) | `list_migrations` on the project shows the migration; table query returns the table |
| Set a secret in the dashboard (Townhall PEPPER, MASTER_SECRET, SIGNING_KEY, INTERNAL_SECRET) | routes that returned 503 for a missing secret return 200 |
| Add a DNS record or Pages binding | DNS lookup resolves; GET returns 200; the binding appears in the Pages project settings read |
| Deploy an Edge function or Worker | function list shows a newer version id |
| Real payment (P04) | a row appears in the ledger and the webhook log shows a signed event |
| Turn off Tailscale on the phone (P10 device rows) | the phone resolves the site (adb GET) |
| Approve legal or public wording | the approved text appears in the decision register row (a commit by the owner) or the page shows it |
| Make a repository private or public | GitHub reports the new visibility |

Some steps cannot be boolean without a person: legal acceptance of wording, a compass reading at a real door, the owner's choice among options. For those the plan records a decision row with a named option; the choice itself remains the owner's. The plan does not pretend otherwise.

Per-step record: step id, predicate, evidence url, commit, date. The CSV status column is set by the check, not typed: YES (Built or Audited), LIVE (deployed and read by GET), PROVEN (GATE O-LIVE evidence), OPEN, BLOCKED (owner receipt missing).

## 5. Expected outcome (estimate, labelled)

After 7 days if lanes C and D run: P05 customer-facing defects closed and deployed with live proof; Townhall app 0.3.9 released only after the owner actions and a live check; DPDP console wiring merged with the flag still off; Projexa recount on the exact head; Vastu relay and device rows closed as soon as the owner acts. Proven points would rise from 0 only where a live walk is done; items needing the owner's physical presence stay open until then. Roughly 60 to 70 percent of the remaining points are builder-completable; the rest depend on the owner's actions and are made visible, not hidden. This is an estimate, not a measurement.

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
