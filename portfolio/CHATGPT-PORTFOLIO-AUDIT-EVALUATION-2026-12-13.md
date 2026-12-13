# IMPORTANT REVIEW: ChatGPT portfolio audit (Prompt 1) evaluated and merged into the plans, 13 Dec 2026

Prepared by the coordinator session at the owner's instruction ("run it as an IMPORTANT review"). Rules the owner set: use all existing work, repos, wiring, systems and code; no recoding, no new repo, no new system; edit only what is required; keep the repositories PUBLIC (owner instruction, DEC-PORT-001); merge this plan with the existing plans; re-evaluate the 100-step plans. VERIFIED means I read it from GitHub, the live site or the registry CSV files today. Prompt 2 (the Townhall audit reply) was not supplied, only Prompt 1 was.

## 1. Line by line: ChatGPT findings F01 to F22 and the rest

| ID | ChatGPT claim | Check (VERIFIED unless noted) | Verdict | Decision and action (existing files only) |
|---|---|---|---|---|
| F01 | veridian-dpdp is recorded private but is public | TRUE. It was made public today on the owner's instruction after a history scan (no real secret found). README top still says "Private repository" | TRUE, now intended | DEC-PORT-001. Edit the README sentence to say public since 13 Dec by owner decision (docs PR in that repo) |
| F02 | vastu-draw recorded private but public | TRUE, same cause. Its README does not claim private (only the word in a sync sentence) | TRUE, now intended | Correct the registry records (P10 profile and status) in the same sync |
| F03 | corporate-internal-notes is public and holds internal release notes | TRUE (found earlier today; it says PRIVATE in its README) | TRUE | DEC-PORT-002: owner keeps repos public; keep it public, accept the risk, and fix its README and index so they do not claim private. No secret value found by scan. No history rewrite |
| F04 | Personal backup e-mail in tracked DPDP files | CHECKED: `workers/dpdp-inbound-mail/README.md` contains only the variable name FALLBACK_FORWARD_TO, no address. The address itself is the working configuration value in the Worker `wrangler.toml` (and the registry notes the owner's decision to keep it for now) | PARTLY TRUE | No behaviour change. Owner replaces the value with a role mailbox when ready (owner item P07-B); until then the address is visible in a public file, which the owner accepted by making the repo public |
| F05 | Townhall payment key hash in a public repo, exact place not found | FOUND: townhall-records `docs/payments/0013_townhall_site.sql` line 4 holds a SHA-256 `key_hash` for the payment site (a hash of the key, not the key). The file is a migration to apply only on the owner's go, outside the migration run | TRUE, low risk | Keep as is; owner rotates the key when payments go on (already owner row 47). Do not edit the migration |
| F06 | checklists INDEX says 410 points but TOTAL says 210 | TRUE and worse: the TOTAL row omitted the two 100-point lists, and `CL-TOWNHALL-100.csv` had no row at all. Recomputed from the 20 CSV files: 513 numbered points | FIXED in this PR | `checklists/INDEX.md` regenerated from the CSVs (Built 175, Audited 3, Live 75, Proven 0, Open 192, Blocked 68) |
| F07 | Vastu counts 78, 70 and 79 | `CL-VDRW.csv` has 78 YES. The 79 is row 100 marked YES in ops-register PR 209 (open, mergeable). 70 is an old section | TRUE | Canonical count = the CSV. Merge PR 209 (docs) so the CSV and the report agree at 79; P10 status updated |
| F08 | P05 versions in the status file differ from the latest deploys | TRUE. Live today: Lucky Draw 1.6.10 (e9f87e0b8f6c), Bingo 1.8.12 (2c7bb228ae14), Housie 1.17.15 (601c23a4b96d) | TRUE | P05 CURRENT_STATUS live table updated with SHA and deploy id |
| F09 | P01 CHANGELOG says 0.4.0 not deployed; registry says live | CHANGELOG 0.4.0 does say "Not deployed; sending stays OFF". My GET of /version.json returned nothing | TRUE, unverified | OPEN for the P01 builder: GET the live version, then correct whichever record is wrong |
| F10 | P08 83 of 111 complete not re-run; six unverified | Records differ: 83 (ChatGPT), 85 (final report), 93 (P08 session after batches). None re-run | TRUE | Canonical number = FINAL-STATUS file after the R-93 test; label all as "on record, not re-run" |
| F11 | P09 deploy lost Pages Functions earlier; add route smoke tests | TRUE (known incident) | TRUE | Add the route smoke list to the P09 release checklist (GATE O-LIVE already requires a real call) |
| F12 | P11 conflicting counts and privacy text | `CL-LALKTB.csv`: 28 rows YES-built, 72 NO. P11 profile says 0 | TRUE | YES in a 100-step list means Built, not Proven (section 3). Owner name in public docs: scrub current files; history not rewritten (DEC-PORT-001) |
| F13 | Townhall retention described differently | TRUE; resolved in P06 PRIVACY-RETENTION-FINDING.md (code erases after 365 days default; period not confirmed) | TRUE | Owner and lawyer approve one statement (P06-F) |
| F14 | domain-registry/private-repos.csv disagrees with GitHub | TRUE (it lists corporate-push, api-hub, games-ai-gateway as private; all public now) | TRUE | Update the CSV rows to match GitHub (docs PR in that repo) |
| F15 | A failed second audit was accepted as a non-defect | TRUE for P07 (DEC-P07-010) | PROCESS GAP | DEC-PORT-003: a failed audit is recorded FAIL; an accepted risk is logged as a separate EXC row in the decision register with the owner or coordinator name |
| F16 | Two P09 audits from one session | PLAUSIBLE | PROCESS GAP | From today audits are separate agents with different briefs and exact heads; record the agent ids in the audit rows |
| F17 | Games D2 needed eight audit rounds | TRUE (and Townhall 0.3.9 is at round 11) | PROCESS GAP | DEC-PORT-004: fix one threat model per release; each round must list "new class of defect" or "repeat"; after round 3 with only repeat or minor findings, stop and ship with documented risk |
| F18 | Projexa has no app_versions table | TRUE (P08 blocker, owner migration) | TRUE | Stays an owner-approved migration |
| F19 | Townhall payment SQL keeps US$5 and 15 labels | TRUE in `docs/payments/0013_townhall_site.sql` notes ("US$5 abroad", "US$15 abroad") while the owner rate is 1 USD = 90 INR | TRUE | Owner decision before the SQL is applied; not edited |
| F20 | P02 and P03 have no registered project code | TRUE | OPEN | DEC-PORT-005: register codes INFI (P02) and PRCL (P03) as proposals in PROJECTS.json, status needs_confirmation |
| F21 | Duplicate status entries in P09 | PLAUSIBLE | MINOR | Consolidate in the P09 status file |
| F22 | Governance policies are DRAFT | TRUE | MINOR | Owner approves or keeps draft; list in owner items |

## 2. Cross-priority causes (ChatGPT section D) against our facts

All eight causes are confirmed by our own record. Added from today's work: repeated audit rounds are caused by the audits finding new classes of defect each round in security-sensitive code (Townhall) while builders fix only the cited lines; a laptop with under 1 GB free limited local test runs; owner-only steps (Cloudflare bindings, Supabase deploys, migrations, payments, device runs) hold up P01, P03, P04, P06, P07, P08, P09, P10.

## 3. 100-step plans re-evaluated (computed from the CSV files today)

See `portfolio/STEP-PLANS-REEVALUATION-2026-12-13.md`.

## 4. Decisions taken (owner delegation, 13 Dec 2026)

DEC-PORT-001 repositories stay public; DEC-PORT-002 corporate-internal-notes stays public, risk accepted, docs corrected; DEC-PORT-003 failed audits stay FAIL, exceptions are separate; DEC-PORT-004 audit round limit and defect-class rule; DEC-PORT-005 proposed codes for P02 and P03; DEC-PORT-006 checklist totals are computed, never typed. All rows are in `operations/DECISION_REGISTER.md`.

## 5. Merged plan (what happens, in order, existing work only)

1. Today: this PR (index regenerated, records corrected, decisions, plan steps in each priority file). Merge ops-register PR 209 (Vastu docs).
2. Docs PRs in product repos to stop claiming "private": veridian-dpdp, jyotish-engine, corporate-internal-notes, domain-registry (CSV rows).
3. P05: finish Housie PR 71 (reload restore), Bingo draft loading, time zone storage, CSP nonce; deploy with GATE O-LIVE. (Plan steps P05-11 to P05-22 stay.)
4. P06: Townhall app 0.3.9: final audit pair after round 11, then owner go for migrations 0001 to 0011, wording, secrets and deploy. Plan P06-A to P06-G stay.
5. P07: wiring PRs 43 and 44 re-audit; sign-in flag stays off until wording, secret and recipient list.
6. P08: R-93 test; owner migration for app_versions; Edge redeploy.
7. P09, P10, P11, P12, P01 to P04: the owner-only actions listed in each NEXT_ACTIONS file.
8. GitHub server: work runs on GitHub (API edits, pull requests, CI) because the coordinator laptop is nearly out of disk; public repositories give unlimited Actions minutes. No new workflow or system is added.
