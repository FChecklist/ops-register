# Commercial release plan, Priority 7: DPDP (dpdp.veridian-aios.com), steps 1-100
Record: AUD-P7-CRP-2026-12-10. Group VERIDIAN (owner-approved 10 Dec). Builds on PLAN-P7-100-STEPS.md (same folder); completed items are not repeated as new tasks.

## Status key
DONE = checked this pass with evidence. VERIFY = registry or repo says done, not re-checked. OPEN = work needed. NOT-RUN = not performed this pass. OWNER = needs owner yes, real walk, DNS or money decision.

## Evidence basis (10 Dec 2026, read-only)
- Live: dpdp.veridian-aios.com /version.json HTTP 200, version 0.2.3 (matches registry). console.veridian-aios.com **no connection (HTTP 000)**.
- Source of truth: compliance-tracker `dpdp-app/` (main, HEAD d6c05ae in shallow clone). 51 files. CHANGELOG top entry 0.2.3, 2026-12-03.
- Public copy: FChecklist/veridian-dpdp (public, default main, HEAD 05860bf, last push 10 Dec). Also 51 files. Its last CI run (branch p1/mark-139-2026-11-25) failed; default-branch CI not read.
- Wording check, source vs public copy (file counts from grep):
  - "Ghaziabad": source 2 files (CHANGELOG and docs, historical); public copy 19 files. Owner rule: no address in terms, privacy or footer.
  - "Test a payment": source 6 files, all in CHANGELOG, docs, or tests that assert its absence (clean on the live surface); public copy 19 files.
  - "Rs 1": source 2 files (CHANGELOG); public copy 25 files.
  - "Erase": source 3 files (docs, analytics code, test); public copy 1.
  - "₹" sign: source 35 files; public copy 6. **Conflict:** CHANGELOG 0.2.3 says "the rupee sign in e-mails", while plan step 31 says e-mails must use "Rs". Owner ruling needed.
- Open PRs: veridian-dpdp #4 (resync from compliance-tracker dpdp-app, owner decision 4). compliance-tracker has 24+ open PRs (CL-DPDP-14 count); only #2228 was read this pass. PR 2219 status not read.
- RAM at this pass: 0.79 GB free. No heavy suite run.

## Steps
| # | Step | Status | Evidence / note |
|---|---|---|---|
| 1 | Live GET /version.json and /api/status/health | DONE (version) | 200, 0.2.3. Health route not read |
| 2 | Correct CL-DPDP-01 (says 0.2.2 live) | OPEN | Live is 0.2.3 |
| 3 | Confirm 0.2.3 deploy record in releases.csv with rollback | VERIFY | Not re-read |
| 4 | Confirm rollback ids 84a4c821 and 8a0f420e (CL-DPDP-11) | VERIFY | Not re-read |
| 5 | Source of truth: compliance-tracker dpdp-app/ | DONE | Confirmed; public copy is not the source |
| 6 | Record veridian-dpdp as stale copy | DONE | Public copy differs on 19+ wording files |
| 7 | Owner decision: archive or resync veridian-dpdp | OWNER | PR #4 is the resync; no delete without yes |
| 8 | PROJECTS.json lists dpdp host under VERIDIAN | VERIFY | Group VERIDIAN present |
| 9 | VERIDIAN group code confirmed | DONE (owner) | Owner decision 1, 10 Dec |
| 10 | VERSIONS.csv rows for dpdp (0.2.3, 4 Dec) | VERIFY | Not re-read |
| 11 | version-history.csv rows for dpdp | VERIFY | Not re-read |
| 12 | CHANGELOG in dpdp-app matches live 0.2.3 | DONE | CHANGELOG top = 0.2.3, 2026-12-03 |
| 13 | PR 2219 status (CL-DPDP-12); close if stale (owner yes) | OPEN | Not read |
| 14 | Count DPDP-related open compliance-tracker PRs | OPEN | 24+ (CL-DPDP-14); list not made |
| 15 | Commit reconcile as docs PR | DONE (this pass) | Lands on ops-register PR #5 |
| 16 | Route list of dpdp-app; auth per route | NOT-RUN | |
| 17 | Input audit on every form (email, name, firm) | NOT-RUN | |
| 18 | Logic audit on Discover, Decide, Do flow | NOT-RUN | |
| 19 | Logic audit on the one assessment flow (CL-DPDP-10) | NOT-RUN | |
| 20 | Sign-in: no consent tick box; matches privacy notice | NOT-RUN | Grep for agree/checkbox not yet done on source |
| 21 | Output audit: status codes on bad input and expired session | NOT-RUN | |
| 22 | Plain wording in error messages | NOT-RUN | |
| 23 | Secrets scan in dpdp-app (names only) | NOT-RUN | |
| 24 | Dead code and duplicate components | NOT-RUN | |
| 25 | "10 years" and "uneditable record" claims removed (CL-DPDP-04) | NOT-RUN | |
| 26 | "Test a payment (Rs 1)" link absent from footers (CL-DPDP-03) | VERIFY | Source: only in CHANGELOG and tests asserting absence; public copy has it (19 files) |
| 27 | Footers show only live links | NOT-RUN | |
| 28 | Legal pages: India only, rupee sign, no personal Gmail (CL-DPDP-05) | NOT-RUN | |
| 29 | Grep for Ghaziabad, Shipra, Gmail, erase across static and app pages | PARTIAL | Source clean on live surface; public copy 19 files |
| 30 | Signed-in screens (MyData.tsx, ProvePanel.tsx, guide) avoid "Erase" (CL-DPDP-07) | NOT-RUN | Source has Erase in docs and analytics only |
| 31 | Edge Function e-mails: "Rs" vs "₹" | OWNER | Conflict: CHANGELOG 0.2.3 says rupee sign; plan says Rs |
| 32 | 139 mark static on every page and e-mail (CL-DPDP-08) | NOT-RUN | |
| 33 | Health route 200 (CL-DPDP-06) | NOT-RUN | |
| 34 | Live smoke and site health workflows pass on GitHub | NOT-RUN | |
| 35 | Moneypenny chat not mounted (CL-DPDP-09); list mount point | NOT-RUN | |
| 36 | No direct Razorpay code path; payment via Moneypenny only | NOT-RUN | |
| 37 | Payment switch OFF and recorded | NOT-RUN | |
| 38 | Public routes: missing auth check | NOT-RUN | |
| 39 | CORS and headers on app | NOT-RUN | |
| 40 | No personal data written to a public repo (veridian-dpdp) | NOT-RUN | |
| 41 | D1 use is the dpdp database only | NOT-RUN | |
| 42 | Retention wording matches code (delete after 24 hours) | OWNER | Conflict to record if not matched |
| 43 | E-mail sender domain matches dpdp host rule | NOT-RUN | |
| 44 | Favicon and title per page | NOT-RUN | |
| 45 | No "apex" main-address wording (CL-DPDP-12) | NOT-RUN | |
| 46 | Fix Rs and "Erase" wording in e-mails and signed-in screens, failing test first | OPEN | Depends on 30-31 ruling |
| 47 | Version bump and CHANGELOG plain-English comment | OPEN | |
| 48 | Audit A on exact head | OPEN | |
| 49 | Audit B on exact head | OPEN | |
| 50 | Record rollback id before deploy (current 0.2.3 id in releases.csv) | OPEN | |
| 51 | Deploy only on two PASS (merge to main deploys automatically) | OPEN | Note: main push triggers deploy |
| 52 | Live GET after deploy; tests.csv | OPEN | |
| 53 | Moneypenny chat mount: plan on a branch; no deploy without yes | OWNER | |
| 54 | Remove any direct Razorpay path | NOT-RUN | |
| 55 | Replace apex wording with dpdp host (CL-DPDP-12) | NOT-RUN | |
| 56 | Close PR 2219 if stale (owner yes) | OWNER | |
| 57 | Add KNOWLEDGE.md in dpdp-app (CL-DPDP-14) | OPEN | Not checked in source tree |
| 58 | Resolve retention conflict (step 42) with owner | OWNER | |
| 59 | Test: 139 mark in e-mail templates | OPEN | |
| 60 | Test: no "Rs" in e-mail templates (if owner confirms) | OWNER | Depends on 31 |
| 61 | Test: no agree or accept box | OPEN | |
| 62 | Tests on GitHub Actions; run ids recorded | NOT-RUN | |
| 63 | RAM check | DONE | 0.79 GB free |
| 64 | veridian-dpdp copy: archive or resync (no delete without yes) | OWNER | PR #4 resync is ready for review |
| 65 | If resync: branch, copy from dpdp-app only, audit, PR | PARTIAL | PR #4 exists (resync/dpdp-app-from-compliance-main-2026-12-10); not audited |
| 66 | veridian-dpdp visibility decision (public today) | OWNER | |
| 67 | releases.csv row per deploy | OPEN | |
| 68 | version-history.csv row per deploy | OPEN | |
| 69 | VERSIONS.csv live row updated | OPEN | |
| 70 | CHANGELOG in dpdp-app updated | OPEN | |
| 71 | Each fix maps to a CL-DPDP point with evidence | OPEN | |
| 72 | CL-DPDP-13 counts recount (24 YES / 38 NO) | OPEN | |
| 73 | COMPARE-VERIDIAN-PROJEXA rows closed where DPDP-related | NOT-RUN | |
| 74 | No secret added to any file | NOT-RUN | |
| 75 | Fix list with owner-needed items separated | DONE | See below |
| 76 | Live GET home, sign-in, legal pages: 200 and version | PARTIAL | Home 200 at 0.2.3; other pages not read |
| 77 | Live 139 mark check (first 3,000 chars) | NOT-RUN | |
| 78 | Live grep for Rs, Erase, Ghaziabad, Gmail (clean) | NOT-RUN | |
| 79 | Owner walk 1: firm home, Discover, Decide, Do | OWNER | |
| 80 | Owner walk 2: sign-in and one assessment | OWNER | |
| 81 | Owner walk 3: real e-mail from app shows mark (no real send without yes) | OWNER | |
| 82 | OnePlus phone-width check of every page | NOT-RUN | Device |
| 83 | No heavy suites locally | DONE | Followed |
| 84 | tests.csv row per CI run | OPEN | |
| 85 | CL-DPDP points YES only with evidence | OPEN | |
| 86 | Triple sync VERSIONS.csv, version-history.csv, CHANGELOG | OPEN | |
| 87 | Secret scan of public repos (names only) | NOT-RUN | |
| 88 | Personal data scan of public repos | NOT-RUN | |
| 89 | Moneypenny chat status recorded (built or parked) | OWNER | |
| 90 | Payment OFF on dpdp host | NOT-RUN | |
| 91 | No direct Razorpay code path live | NOT-RUN | |
| 92 | PROJECTS.json dpdp entry correct | VERIFY | |
| 93 | VERIDIAN code confirmed | DONE | Owner decision 10 Dec |
| 94 | 24+ compliance-tracker open PRs: keep, close, or owner list | OPEN | |
| 95 | P7 status table | DONE | See below |
| 96 | Handout entry with ids | OPEN | |
| 97 | Progress line to owner | DONE | Reported in chat |
| 98 | Re-check RAM; release locks | VERIFY | |
| 99 | All fixes have rollback ids | OPEN | No fix deployed |
| 100 | Mark P7 complete only if every Proven item has evidence | OPEN | P7 is NOT complete |

## Status summary
- DONE: 1 (version), 5, 6, 9, 12, 15, 63, 75, 83, 93, 95, 97 (12 rows)
- PARTIAL: 29, 65, 76
- OPEN, VERIFY, NOT-RUN, OWNER: remainder; see table.

## Missing or incomplete (pointwise)
1. CL-DPDP-01 says 0.2.2 live; live is 0.2.3.
2. Public copy veridian-dpdp is stale: 19 files with "Ghaziabad", 19 with "Test a payment", 25 with "Rs 1". PR #4 resyncs from the source, not audited.
3. Rs vs rupee-sign conflict for e-mails (CHANGELOG 0.2.3 vs plan). Owner ruling needed.
4. Erase wording in docs and analytics; signed-in screen check not done.
5. Retention wording (delete after 24 hours) not matched to code; owner ruling needed.
6. console.veridian-aios.com does not answer (HTTP 000).
7. Owner walks (3) never done.
8. Moneypenny chat not mounted; mount plan not recorded.
9. Payment: no live check of PAY switch or Razorpay path.
10. KNOWLEDGE.md in dpdp-app not confirmed (CL-DPDP-14).
11. Retention, health route, and smoke workflows not read.
12. Open PRs: PR 2219 status unknown; 24+ compliance-tracker PRs not triaged.
13. Merging dpdp-app to main auto-deploys; each merge needs rollback id first.
14. Phone-width check on OnePlus not done.

## Documentation checklist (P7)
- [ ] CL-DPDP-01 corrected to 0.2.3 (step 2)
- [ ] releases.csv and version-history.csv rows verified (3-4, 11)
- [ ] VERSIONS.csv live row (69)
- [ ] CHANGELOG in dpdp-app (70)
- [ ] KNOWLEDGE.md (57)
- [ ] Owner decisions: veridian-dpdp archive or resync (7, 64, 66); Rs vs rupee (31); retention (42, 58)
- [ ] Handout entry with ids (96)

## Not complete
P7 is not a commercial release. Before release: the public copy must be resynced or archived (owner yes); the Rs/rupee and retention rulings must be made; the wording and 139 checks must pass on live pages; console.veridian-aios.com must answer or be confirmed as out of scope; owner walks 1-3 done; and the owner gives yes.

## Progress update, 10 Dec 2026 (later pass)
Nothing deployed.
| # | Was | Now | Evidence |
|---|---|---|---|
| 57 | OPEN | OPEN (confirmed missing) | No KNOWLEDGE.md at dpdp-app root or docs/KNOWLEDGE* in compliance-tracker dpdp-app |
| 13 | OPEN | OPEN | PR 2219 still not read |
| 31 | OWNER | OWNER | Conflict confirmed: CHANGELOG 0.2.3 uses rupee sign in e-mails; plan says Rs |
| 64-65 | OWNER / PARTIAL | PARTIAL | veridian-dpdp PR #4 (resync) exists, not audited |
| 88 | NOT-RUN | NOT-RUN | |
Still open: code audits 16-45 (not run), owner walks 79-81, device check 82, PR triage 94, retention ruling 42/58, Moneypenny mount plan 53.

## Progress update, 10 Dec 2026 (step pass 2): static audit of compliance-tracker dpdp-app source
| # | Now | Evidence |
|---|---|---|
| 16 | PARTIAL | Route files under src/functions found (one API route file in the static listing); full route-auth table not built |
| 23 | DONE | No live-looking keys (sk_live, rzp_live, AKIA, private-key blocks) found in source |
| 25 | DONE (review) | "10 years" appears only as a retention option label in src/components/IcpWeek.tsx (line 19). Not a claim. "uneditable" appears only in tests |
| 26 | DONE | "Test a payment" appears only in tests and the absence-guard in src/lib/public-surface.mjs |
| 29 | DONE | No "Ghaziabad" or "gmail.com" in src or public |
| 30 | DONE | No "Erase" in user-facing text: outcome label reads "Deleted" (src/lib/icp-prove.ts line 45). Matches in guide catalog are input matching |
| 45 | DONE (review) | "apex" in src/lib/facts.mjs line 56 is a code comment about SEO, not user text |
| 57 | OPEN (confirmed) | No KNOWLEDGE.md in dpdp-app |
| 31, 32, 42 | OWNER | Rs vs rupee sign; retention wording; not changed |
Not run this pass: route auth table (16-21), output audit (21-22), live page checks (76-78), owner walks (79-81), device checks (82).
