# P07 DPDP current status (as of 12 Dec 2026, about 10:45 IST)

Plain status. "Live" means checked on the live site today. Nothing here is a release.

| Item | Status | Evidence |
|---|---|---|
| Live version | **0.2.3** (live /version.json says 0.2.3, file date 2026-12-03) | GET https://dpdp.veridian-aios.com/version.json, 12 Dec 2026 |
| 0.2.3 source | **FOUND**. FChecklist/compliance-tracker commit `d6c05ae1352c6332d906dc2edf92276f87a00e00` (dpdp-app 0.2.3, PR #2225, 4 Dec). Contains drizzle/ (679 files), src/app/dpdp (54), sign-in mail route supabase/functions/dpdp-auth-send-email (5). Nothing invented. | `gh api` on the commit; `git ls-tree` on the commit |
| Live build match | Not proven. A rebuild of veridian-dpdp 0b5289a gives a different bundle hash than the live site. Owner or deploy record needed. | S-B2 notes, 11 Dec |
| Test run, PR 7 head 5301961 (0.2.7) | CI red. Cause: missing cross-repo files, not product code. | CI run 48794038846 |
| Fix branch, PR #8 (draft, stacked on PR 7) | ec57a1f: CI step pins compliance-tracker d6c05ae1 and copies the fixtures (never committed). 0c0b0aa: pins the sign-in sender in one test list. **CI green: 941 pass, 0 fail, 61 files.** | run 48933563046 (1 fail, the pin), run 48933690755 (success) |
| Read-only audit of PR #4 | Done. PR 4 would publish internal docs (docs/icp, docs/eval, OPERATIONS.md, DEPLOY.md, data/*.yaml and more). Owner decides. Nothing changed. | side-session notes: p07-source-recovery-and-pr4-audit.md |
| Phase B code audit | Automated scan done on 5301961: no real secret pattern in tracked files; personal Gmail (owner-accepted, plan section 26) in 3 tracked files; "Ghaziabad" in one legal-audit doc. Five-point review by two independent auditors on 0c0b0aa: started. | this file; agent reports to follow |
| Release 0.2.7 | **Not released.** Gates: (1) two audits PASS on exact head 5fbc0a5 (Audit A and B, 12 Dec): **MET**; (2) CI green on 5fbc0a5: 942 pass / 0 fail: **MET**; (3) rollback id recorded and verified: **MET** 1b057898 (verified 12 Dec); (4) public documents: **DEC-P07-001 recorded** (no internal documents published); (5) live check after deploy. | BLOCKERS.md |
| CL-DPDP checklist | Live 5, Open 9, Built 0, Audited 0, Proven 0 (unchanged; no row changed to YES without evidence) | checklists/CL-DPDP.csv |
| 100-step count | DPDP 8 YES / 6 NO / 64 LATER / 22 OWNER (from REL-DPDP-100-S-B2.csv, 13 Dec 2026) | coordinator plan section 39 |

Proven: 0 points.
Repo for source of truth of the product: FChecklist/veridian-dpdp (public). Source of 0.2.3 backend and migrations: FChecklist/compliance-tracker.

## Console module 1, rules part (12 Dec 2026)
- Merged to veridian-dpdp main: PR #10, merge commit f88dc68 (head 924c1d8). Not reachable from the site; no deploy (dispatch only). Live still 0.2.7.
- CI on 924c1d8: 963 pass, 0 fail, 62 files (run 48942186610).
- Audit A (falsify) PASS, Audit B (yes/no) PASS on 924c1d8 (SQL judged as a document; DEC-P07-004).
- Checklist steps: none marked YES. Steps 1, 2, 4, 5, 8, 11, 12 need UI and server wiring (module 1 part 2).
- Owner step: apply db/console/0001_console_roles.sql (NOT APPLIED; live DB write).

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).


## Mount PR and re-score (13 Dec 2026, successor session)
- Mounting PR: FChecklist/veridian-dpdp PR #25 (branch feat/p07-console-signin-mount-2026-12-12). Must-fix a (failed send audited, send_failed) and b (send handed to background hook) are in, with tests. Routes /api/console/signin/request and /use answer 404 while the flag is OFF (shipped). Not deployed. Migration db/console/0002 NOT applied (owner step).
- Re-score of the 100 DPDP steps (REL-DPDP-100-S-B2): no status changed. Counts checked: 8 YES, 6 NO, 64 LATER, 22 OWNER. No step moves to YES without a live walk.
- Remaining steps and blockers: see the hand-over note p07-mount-handover-2026-12-12.md in the coordinator's side-session notes folder.

## Step 12 closed (13 Dec 2026)
- Step 12 "the login and console wiring is written down in the repo docs" is YES.
- Evidence: docs/technical/COMPONENT_WIRING_MAP.md on veridian-dpdp main, merged by PR 31 (merge commit 47b65c0c86db0add44b873ffe26383091e52886b). It describes the sign-in routes (mounted, flag OFF), the store, the guards and the unmounted screens, with file paths.
- Counts now: 9 YES, 6 NO, 63 LATER, 22 OWNER. Nothing else changed; no live walk was done.

## Step 75 closed; step 81 REOPENED (14 Dec 2026)
- Step 75 (full suite passes in CI on the release commit): YES. Release commit 6ce8d4b2a96f360b68eef5549aa4daeb442c8bca (0.2.9, deployed as 8c6e34f3): all DPDP check runs success.
- Step 81 (second independent audit gives PASS on the release commit): NO (reopened 14 Dec 2026). Release audit A PASS on 6ce8d4b2. Release audit B FAILED on Q4 (0.2.9 predates the sign-in code, so the flag check is vacuous) and Q5 (five external suites queued, not DPDP CI). The 13 Dec closure accepted those points as not defects (DEC-P07-010); that closure is superseded, because a FAIL is never turned into PASS (GATES.md, DEC-PORT-007). The two points are recorded as exception EXC-003 for the owner to accept or reject. The live 0.2.9 is not changed.
- Step 71, 70, 82 and 95 stay NO. Step 82 items and owner questions are in docs/technical/AUDIT_MAJORS_STATUS.md and SCREEN_WORDING_OWNER_ITEMS.md (veridian-dpdp).

## Step 71 closed (13 Dec 2026)
- Step 71 (the 139 mark on every page and e-mail): YES under GATES rule 7, with this evidence.
  - Repo: every served page listed in public-surface.mjs (public, hidden, private, legal) carries exactly one 139 mark with lang hi, translate no, notranslate, aria-hidden, the Devanagari text only, and first in body. Checked by dpdp-app/src/lib/mark139-mail.test.ts on veridian-dpdp main at PR 33 (merged), CI green on head 343de339.
  - Plant proof: the same checker fails on a planted Latin 139, another script, a wrong lang, a mark after another element, two marks, a single-quoted or unquoted second mark, a Latin 139 after the mark text, and a mark inside a comment (PR 33 tests).
  - E-mail: every Resend sender goes through the mark helper (mail139 test: pinned sender list; resendPayload puts the mark first in HTML and text). Helper fix PR 36 (merged head 766b17a5) moves a misplaced mark to the top.
  - Live sample, 13 Dec 2026 (GET only): home, /pricing/, /privacy/, /terms/ and /about/ each have the mark first in body with the required attributes. /version.json shows 0.2.9.
  - Limits: live e-mails were not sent (no mail sends allowed). The PR 36 helper change is not deployed: the Supabase functions that use it need an owner-approved deploy (owner item). Current mail already has the mark first, so the change alters no current output.

## Final table (13 Dec 2026, builder session stops here)
Counts: 12 YES / 3 NO / 63 LATER / 22 OWNER (100 steps).

Closed rows since the start of the table: step 12 (wiring map, PR veridian #31), step 71 (139 mark, registry #192), step 75 (CI green on the 0.2.9 release commit). Step 81 was closed on 13 Dec (registry #190) and is REOPENED to NO on 14 Dec (EXC-003, see the step 81 bullet above).

Still NO: 70 (personal address, owner), 82 (major findings, items 4 and 1 owner), 95 (support wording, owner).

Open PRs for the owner or coordinator:
- veridian-dpdp #38: mark helper strip fixes (self-closing tag, comments, commented body). CI green; Audit A PASS and Audit B PASS on head 9674ccb1. Merge decision: coordinator.
- veridian-dpdp #41: step 82 item 4, RESTORE option (Next.js-host test restored). Owner picks RESTORE or ACCEPT.
- veridian-dpdp #42: step 82 item 4, ACCEPT option (docs). Owner picks RESTORE or ACCEPT.

Owner list:
1. Migrations 0001 and 0002: apply with a backup (Supabase branch first recommended).
2. Wording list: docs/technical/SCREEN_WORDING_OWNER_ITEMS.md (consent and request keys).
3. Walks: steps 9 and 10 (projects/P07/OWNER_WALK.md) after the migration and the flag-on release; steps 1-8 and 11 later.
4. Step 70: name a role address to replace the personal address.
5. Step 95: approve the support steps wording (projects/P07/SUPPORT-STEPS.md).
6. Step 82 item 1, written confirmation. Exact question: "Do you accept in writing that the personal Gmail address in workers/dpdp-inbound-mail/wrangler.toml (FALLBACK_FORWARD_TO) and README.md stays as a known exception until a role address replaces it? Reply YES or NO."
7. Step 82 item 4: pick one. PR #41 (RESTORE) or PR #42 (ACCEPT). Merge only one.
8. Supabase function deploy for the mark helper changes (PRs #36 and #38): owner decision, not done. Functions that use the helper: dpdp-inbound-mail, dpdp-ai-link, dpdp-audit-lifecycle, dpdp-invoice-email, dpdp-lifecycle-email, dpdp-monday-email, dpdp-partner-email, dpdp-pay.
9. Compliance-tracker items 5, 7 and 8 (step 82): coordinator gate; fix text in the coordinator's notes folder.

Builder work after this point: none, unless a new row appears.

## Counts, 13 Dec 2026 (CSV and builder record)
- CSV (REL-DPDP-100-S-B2.csv, the coordinator's file): 8 YES / 6 NO / 64 LATER / 22 OWNER.
- Builder record of closures not yet in the CSV: step 12 (wiring map, veridian #31), step 71 (139 mark, registry #192), step 75 (CI on release 0.2.9), step 81 is NOT a closure any more (reopened to NO, EXC-003). With steps 12, 71 and 75 only, the builder record is 11 YES / 4 NO / 63 LATER / 22 OWNER (sum 100). The coordinator applies them to the CSV before the count changes here.
