# Independent audit: coordinator's last 24 hours
**Review date:** 16 December 2026  
**Prepared:** 16 December 2026, 19:50 IST  
**Audit window:** 15 December 2026, 12:00 IST – 16 December 2026, 12:00 IST  
**Registry snapshot reviewed:** `FChecklist/ops-register` master at `348653473e236d14435353b54f27d716820ef1b2` (committed 16 December 2026, 12:03 IST).  
**Important cutoff note:** PR 261, which added this prompt and the empty reply file, merged at 12:03 IST, three minutes after the stated audit cutoff. I reviewed it as audit housekeeping, not as coordinator work inside the 24-hour window.  
**Product commits reviewed:** Projexa `c03570640532a2a02297ed6b72a43ea5a5957a18` and merge `01f043af259c1b43fe6ddb1b5044e09027de46ba`; Vastu Draw round 22 `5983f20b8bdbd73733a566770894df88b2061431` and post-cutoff round 23 `0ec699d8b1ea90f46898294d9ee92173f722b785`; Townhall `208077a8bf6fa83b17ac69756c2b130d04782635`; Games PR 69 `8bdb6b249b240edc9981b040c7feadbcc1698758` and PR 71 `ff349a7c987811e0a92f730d89f06e9289a320a3`; DPDP PR 19 merge `c4dd3f29155126f76cb2d8e4a4a057f56f3708ff`, PR 51 head `0a28f166f799aa03a058b05bc5ee0a8d7c2aa0c8` and merge `59c3fa9d0a81925d82183ec48d7fd5f25544d40d`; RajatSir `5bf5d3331801c1f86716e97cbd1fd0fa9aba225c`.

## Executive verdict

**The coordinator did substantial and useful work, but the release process is not consistently evidence-complete.** I do not find evidence of a live deployment, live database migration, payment action, DNS change, or Vercel unpause during the window. I do find:
- a Projexa merge made after a valid, specific owner instruction, but without a fully green exact-merge-SHA CI record at the cutoff;
- two DPDP merges whose sequence is technically coherent, but whose exact merge-SHA audit and CI evidence is weaker than the PR-head evidence;
- Townhall correctly paused while public-data exposure and privacy-text defects remained;
- Games PR 69 with a failing required suite, including a test that demonstrates the 300-row cap is not enforced in the scenario it claims to test;
- Vastu Draw round 22 with two audit FAILs on a serious cross-window data-loss defect; a post-cutoff round 23 appears to fix it and has green CI, but no two independent PASS reports were available for that later head;
- missing or stale registry evidence for several of the window's merges, audits and decisions.

**Portfolio result: 0 of 6 PROVEN remains correct.** The reported 11/36 (31%) is a simple count, not a release-readiness score. It is not suitable as a headline completion percentage: it treats all six gates as equal, does not weight data-loss/privacy failures, and can count audit or deployment steps without a complete, independently accessible evidence trail.

### Product status

| Product | Verdict at the cutoff | Main reason |
|---|---|---|
| Projexa | **BLOCKED-BY-OWNER / NOT READY** | Merged but not deployed; project paused; database targets unconfirmed; guided real journey not run; exact merge-SHA CI not complete at cutoff. |
| Vastu Draw | **NOT READY** | Round 22 failed on a critical cross-window backup deletion/data-loss issue. Round 23 is post-cutoff and not independently audited in the evidence reviewed. |
| Townhall Records | **BLOCKED-BY-OWNER** | Correctly paused; public privacy and masking defects and unresolved release scope remain. |
| Games / Housie | **NOT READY** | PR 69 required `each-file` job failed; three test files fail; PRs 69 and 71 remain open; no two-audit pair. |
| DPDP Veridian | **BLOCKED-BY-OWNER / NOT READY TO DEPLOY** | PR 19 and PR 51 merged, but no deployment or migration; owner-only configuration remains. PR 2235 still has skipped cross-repo E2E. |
| Startup RajatSir | **LIVE, NOT PROVEN** | 1.4.3 is live and the registry records deployment/rollback and checks. Real booking/sign-in journey and retention automation remain open. |

---

## 1. Product-by-product findings

### 1.1 Projexa — merged, not releasable

**VERIFIED**
- PR 492 was merged to `main` at 11:59 IST on 16 December as `01f043af259c1b43fe6ddb1b5044e09027de46ba`.
- The merge commit's tree hash is identical to the final audited PR head `c0357064...`. This is useful: the product tree did not change during the squash merge.
- CI on the PR head had successful Build, Lint, Test, Type Check, Secret Scanning, Browser Bundle Service-Role Scan, Migration guard, Offline e2e and Local-first wire conformance. Perf budget was skipped. The PR-head Offline e2e completed successfully at 10:59 IST.
- The merge commit's own check-run list, however, still showed Offline e2e in progress when checked. It therefore did not satisfy the strict rule “CI green on the exact commit” at the 12:00 cutoff, even though the tree is identical and the PR-head job passed.
- Owner instruction “Merge PR 492 with patch 0.3.1” is specific authorization to merge this PR and use that version classification. The coordinator did not deploy or unpause Vercel.
- The owner-confirmed project-ref guard is an important safety improvement. The code explicitly leaves the in-code confirmed-ref list empty and refuses to touch Supabase projects until the owner sets the confirmation environment variable. The sync host and authentication project are separately guarded.
- Known open issues are honestly documented: K14 (SCH1 form still does not save and its guided test is quarantined), K15 (intermittent Offline e2e), K16 (upstream empty-minutes behaviour not verified), K17 (which database is safe to use remains owner-confirmation pending), K19 (weakened guided assertions and missing live runs), and K20 (intermittent external Google-font build fetch).

**MAJOR findings**
1. **Exact-merge-SHA CI gap:** the required Offline e2e was still running on the merge SHA at the cutoff. The fact that the merge tree matches the PR head is reassuring but is not a substitute for the exact-SHA gate as written in GATES.md / DEC-PORT-007. Do not label the merge fully CI-cleared until the merge-SHA run is green and recorded.
2. **Database target remains a real blocker:** the sync endpoint's Supabase ref is recorded in PROJECTS.json as the compliance-tracker database, while Projexa authentication uses a different project. The owner has not confirmed the sync target. The new guard correctly prevents a guided run from writing there by default. Do not switch it on merely to complete an E2E journey.
3. **Guard-scan weakness:** `src/lib/e2e-sync-paths.test.ts` is a regex/source scanner, not a TypeScript AST or runtime network interceptor. It looks for hard-coded project markers and literal guard calls; splitting a URL/ref into pieces, indirection through imported helpers, or constructing a target dynamically can evade the marker scan. The scan does walk e2e/support/config files and strips comments, and has a revert check, so it is materially better than no scan. It is not proof that every possible write path is guarded.
4. **Guided specs are not run in ordinary CI:** KNOWN_ISSUES K19 states no CI job runs the guided specs. A green unit/build pipeline therefore does not validate the weakened guided assertions or real customer flows.
5. **Product change scope is small, but not zero-risk:** the stock issue guide and the opt-in `{serverSentence}` fill rule are user-facing changes. The rule modifies punctuation at a sentence boundary. Its tests cover known cases, but the live server sentence and upstream empty-minutes behaviour remain unverified.

**Recommendation:** keep Projexa paused. Record the merge as **Built**, not Audited/Live/Proven, until merge-SHA CI is complete and the owner separately confirms the exact database target and authorizes a safe live journey. Do not deploy the still-unredeployed edge function as an implicit part of this merge.

### 1.2 Vastu Draw — critical issue in round 22; round 23 is a promising fix, not yet cleared

**VERIFIED**
- Round 22 head `5983f20...` had green `test` and `e2e` checks, but both independent audit verdicts were FAIL on the same Major: the “Delete saved backup” action could delete another window's live drawing. Green CI did not make that defect acceptable.
- The coordinator asked the owner for a DEC-PORT-015 choice and recorded “Keep fixing”. Continuing to fix a data-loss defect was the right choice. A warn-only design is not an acceptable substitute for protecting a user's saved drawing.
- The post-cutoff round-23 commit `0ec699d...` (12:05 IST) adds:
  - refusal to delete backups while read-only/pending;
  - delete-only-if-the-saved-value-is-still-the-exact-damaged-text;
  - a save-time disk check;
  - a compare-and-swap condition for putting photos back;
  - fail-closed live checks and a tagged-HEAD deployment guard;
  - explicit two-window Playwright tests and revert checks.
- Round 23 has green `test` and `e2e` check-runs. It is outside the audit window and was not the reviewed PR 52 head at 12:00. It must be treated as a subsequent candidate, not retroactively counted as a round-22 pass.
- The test file includes specific two-window cases for the original defect and related write/restore races. This is a meaningful improvement over merely adding warning text.

**MAJOR findings**
1. **No independent audit pair for round 23 was available in the records reviewed.** Do not merge or deploy on CI alone. Both auditors must inspect the exact round-23 SHA and report separately.
2. **The concurrency design is still complex.** Page nonces, reload exceptions, read-only transitions, a busy lock, damaged-drawing copies, photo put-back, and localStorage events interact. Round 23 adds tests for important cases, but no test suite can prove every browser scheduling interleaving. Keep sync OFF and do not introduce cross-device writes in this release.
3. **The privacy page has stale deployment language:** it says the sync relay runs on Cloudflare Workers, then says sync is not available in this version. The wording must clearly distinguish current hosting from a future/disabled sync feature. This is a real accuracy issue, not merely stylistic.
4. **The privacy page contains a named grievance contact and email address.** That is personal information in a public product page. The 24-hour prompt specifically prohibited putting personal data into the registry/reply, not necessarily the product's pre-existing contact page; nevertheless the owner should decide whether a role mailbox/contact form should replace a named personal address. I have not reproduced the address here.
5. **Deployment-folder guard:** `build_upload.py` has an explicit allow-list and deny-list, checks required models and vendor assets by size/hash, and refuses dirty trees for deployment. This is a good design. `check_live.py` itself admits it does not probe folder URLs and cannot prove no other file was uploaded; it probes a named deny-list. Keep the full upload-folder verification and the post-deploy probe as separate required controls.

**Recommendation:** keep fixing, not warn-only. Use round 23 as the new candidate. Require two new independent audits on its exact SHA, including explicit removal tests for each cross-window guard, and a browser test that simulates both windows saving/deleting in adversarial order. Do not deploy until the privacy text is corrected and the normal release gates are satisfied.

### 1.3 Townhall Records — pause was correct

**VERIFIED**
- PR 32 is still open and targets `townhall-089-retention-copy`, not the default branch. It is not a live release.
- The public mask code applies NFKD folding, strips format/control/combining characters, maps a limited set of Greek/Cyrillic lookalikes, masks whole names and selected name parts, and applies a keyed hashed name index to later text. The effort to address lookalikes and erased-name leakage is substantial.
- The public privacy page says the full check-in name and photo are stored encrypted; it also says an Attendance Monitor sees the full name only while checking a person in. The handler implements this working view at `GET /api/events/:id/verify/:flat`, returns full names and phone numbers while the flat is not yet marked present, then hides them after attendance is marked. That is consistent with the disclosed exception, but it is sensitive access and should remain role-gated and logged.
- The attendance route stores a masked attendee name in the signed event log and an encrypted copy under the flat key. Erasing a flat destroys that subject key and clears handshake attendee name/token.
- Official names are intentionally retained in the signed record; public views mask them. The privacy text now states that distinction. This is an owner-approved policy choice, but it means public verification cannot use the displayed masked name to reproduce the signed original hash in the same way as the unmodified log.

**MAJOR findings**
1. **Do not claim “privacy-safe” or “all names hidden” as an absolute.** The masking system is heuristic and has stop-word exceptions for common names/surnames and society terms. For example, a person whose name part is in STOP_PARTS may not be masked as a standalone part. That is a deliberate false-positive trade-off, but it means privacy protection is not mathematically complete.
2. **The public-facing page and code need a line-by-line reconciliation.** The page says names, emails and mobile numbers are hidden when the app recognises them; it also says flat numbers, agenda, event details and action logs are public. It describes the monitor's full-name view. These statements must match every public JSON, report HTML, attendance, evidence and log route.
3. **Retention is intentionally indefinite under the owner's 14 December answer (DEC-PORT-016).** This is an owner-accepted risk, not a technical achievement. The page says private details are kept until erased on request, and automatic erasure is off unless the operator turns it on. Ensure the retention policy and consent presentation remain clear and do not imply automatic deletion.
4. **The bounded loop is not complete.** The coordinator correctly paused rather than accepting a critical data-exposure/erasure failure. It should now provide the owner a concise decision pack with the exact remaining failures, not continue an endless series of small rounds without a stop condition.

**Recommendation:** remain paused. Do not merge PR 32 or expose this product publicly until the privacy defects are resolved or the owner explicitly narrows the promise in a legally reviewed way. DEC-PORT-015 says Critical findings are never accepted; that rule should be followed.

### 1.4 Games / Housie — PR 69 must not merge in its current state

**VERIFIED**
- PRs 69 and 71 remain open and target master. Both PR-head typecheck checks passed. PR 71's `each-file` check passed.
- PR 69's `each-file` check failed on the exact head. I retrieved the workflow log, not just the check conclusion:
  - `claims-late-repeat.test.ts`: the request returned 200 for the first stored claim, but the expected claim counter was 0 because both VISIT_KEY and DATA_KEY were unset and the counter was skipped.
  - `keys.test.ts`: strict-key test expected only DATA_KEY to be missing, but the implementation also reported “VISIT_KEY or DATA_KEY”.
  - `votes-stall-10x5x7.test.ts`: expected 300 successful votes and the remaining 50 refused, but received 350 successful votes.
  - Final suite summary: 343 files, 5,088 passing tests, 4 failing tests (the three files above; the workflow output lists the claims file twice in the run summary).
- This directly contradicts the coordinator's proposed description of a demonstrated 300-row vote cap in the 10 phones × 5 rounds × 7 houses case. The test does not demonstrate the cap; it demonstrates that the test environment bypasses the counter when the keys are missing.
- The PR body itself says the cap is soft, keyed by exact network address, can be evaded by changing addresses, and may overshoot due to concurrent in-flight requests. It also says strict mode returns 503 when the required key is missing. These limitations are disclosed, but the failing tests mean the code/fixture behaviour is not yet proven.
- The Games workflow `tests.yml` runs the full suite on pull requests, so the claim that there is no full-suite PR evidence is incorrect for this repository snapshot. The actual PR 69 full-suite job is red.

**MAJOR findings**
1. **Missing-key fail-open behaviour:** with both counter keys absent and STRICT_KEYS not enabled, counters are skipped. That may be intended as a temporary compatibility mode, but it is unsafe as a default for a release whose main purpose is rate limiting. The release should either fail closed by default or require explicit owner-approved configuration proving strict mode is enabled in production.
2. **The 300-vote stall claim is unsupported:** 350 rows succeeded. Do not describe the cap as working in that scenario.
3. **The 409 late-repeat contract is not verified by the current test:** the test fails before reaching the later repeat assertions because its counter is zero. Re-run it with valid counter keys and test both first-time and repeat claims, including a full counter.
4. **Coordinator's DEC-P05-020 is not an owner ruling.** It records a coordinator decision to ship the PRs together and retain the free allowance. The owner's general delegation to take recommended options exists, but the specific cap, 409 semantics and vote-stall trade-off affect game outcomes and customer experience. They should be presented clearly to the owner for explicit approval rather than buried as a “reversible” choice in a PR body.
5. **No independent audit pair exists for PR 69/71.** They are not merge-ready even after the tests are fixed.

**Recommendation:** keep both PRs open. Fix the three failing test files; run with valid dummy counter keys in tests; make missing-key behaviour explicit and fail-closed by default for production; prove the 300/350 scenario; then request two independent audits on the final combined head. Get explicit owner approval for the cap and the customer-visible vote stall before merge.

### 1.5 DPDP Veridian — technically coherent merge sequence, not deploy-ready

**VERIFIED**
- PR 19 (0.2.9 public payment statements) merged at 20:35 IST on 15 December. Its PR-head CI run had successful typecheck/lint/test/build/key-scan and mock E2E checks.
- PR 51 (private `/console/` prefix and English-default guard) merged at 20:47 IST on 15 December. Its head `0a28f166...` had successful DPDP app E2E and app typecheck/lint/test/build/key-scan checks. The squash merge tree matches the PR 51 head tree.
- PR 14 remains open. Its content was included in PR 19; leaving the superseded PR open is confusing and should be reconciled/closed with an explanatory comment after confirming there is no unique change left.
- No deployment, migration, live email, or secret change is evidenced in this window. The owner-only steps named in the prompt remain untouched.
- The compliance-tracker PR 2235 is open. Its E2E Env-1 cross-repo check is SKIPPED, while other listed checks pass. That is not a full cross-repository pass.

**MAJOR findings**
1. **PR 19 exact merge commit evidence:** the PR-head check results are green, but the squash merge commit has a different tree hash from the PR head. I could not verify a complete CI and two-audit pair on the exact merge SHA. The PR 19 audit/CI claim in the registry should not be used as proof of the merge SHA without a recorded mapping and explanation.
2. **PR 51 merge was rebased on PR 19's merge commit.** Its tree matches its audited head, which is good. But the evidence should explicitly say the PR 51 head was checked after the PR 19 merge and the final tree is identical. Keep the PR 14 disposition clear.
3. **EXC-003 remains an accepted exception, not PASS.** Do not turn it into a green audit or remove the exception from release notes.
4. **Migration 0003, role mailbox, FALLBACK_FORWARD_TO and sign-in flag remain owner-only.** No one should infer that the product is ready to deploy because the PRs merged.

**Recommendation:** keep DPDP undeployed. Reconcile PR 14, record PR 19 and PR 51 merge SHAs, head-to-merge tree evidence, exact CI evidence, and the audit pair. Then complete the owner-only migration/configuration sequence and one safe live journey. PR 2235's skipped cross-repo E2E remains open until its proper environment is available.

### 1.6 Startup RajatSir — live, not proven

**VERIFIED**
- Registry records 1.4.3 live with Pages deployment `668320ba`, rollback `09c0bc4c`, build run `49353719217`, 202 tests and live GET checks.
- PR 20's build run on the audited head succeeded. The audit register has two PASS rows on the exact PR head, though the auditor IDs and report paths are unrecorded.
- The owner instructed the coordinator to deploy 1.4.3 end-to-end. That is stronger authorization than the ambiguous “all yes” message elsewhere.
- The registry notes the live host is `startupcoach.rajatsir.com`, while the current VERSIONS row says `startup.rajatsir.com`. The coordinator should correct the mismatch.
- The registry says real booking and real sign-in were not checked. The privacy/retention record says deletion is manual and the 365-day job is not scheduled. Those are owner-accepted/open risks, not completed features.

**MAJOR findings**
1. **Do not call the booking journey proven.** The live checks are GET/route checks; the real booking and sign-in flow remains unwalked.
2. **Retention automation is not implemented/scheduled.** The notice/registry must not imply automated 365-day deletion until the job is actually active and verified.
3. **Triple-sync is incomplete:** repo `VERSION`/CHANGELOG and database `app_versions` records are not fully synchronized for 1.4.3. The registry says this work remains.
4. **Audit evidence quality:** A/B PASS rows exist, but auditor IDs and report paths are unrecorded. The verdicts are recorded, but their independence cannot be independently checked from the registry alone.

**Recommendation:** keep the product Live but not Proven. Do the real owner-led booking/sign-in journey, verify retention wording and automation, correct the hostname, and complete the version/database records before claiming release completion.

---

## 2. Claims and evidence table

| Claim | Verdict | Evidence / correction |
|---|---|---|
| 0 of 6 products Proven | **VERIFIED** | The registry checklist index still records Proven = 0. No new real customer journey was evidenced in this window. |
| 11/36 gates = 31% | **NOT VERIFIED as a meaningful completion score** | It is a raw coordinator count. The six-gate method does not weight severity and the source checklist index is stale (updated 13 Dec). Use it only as a rough activity count, not a product readiness percentage. |
| Projexa final head CI green | **VERIFIED on PR head** | All listed PR-head required checks succeeded; perf budget skipped. |
| Projexa merge CI green at cutoff | **WRONG / NOT VERIFIED** | Merge-SHA Offline e2e was still in progress at cutoff. Merge tree equals final PR head tree, but strict exact-SHA completion was absent. |
| Projexa final A/B audit pair PASS | **NOT VERIFIED from registry artifacts** | Coordinator prompt reports it, but no corresponding audit rows/reports for the window were found in ops-register master. |
| Projexa live-write guards cover all specs | **PARTLY VERIFIED** | Code guards known Supabase refs and sync helpers; source scanner is regex-based and cannot prove all dynamic/indirect write paths. K17 still lists unguarded or separately guarded cases. |
| Projexa live database target approved | **WRONG** | PROJECTS.json and K17 state owner confirmation pending; the new code fails closed until owner confirms. |
| Projexa merge authorised | **VERIFIED** | Owner's specific “Merge PR 492 with patch 0.3.1” instruction matches the action. No deployment authorization is implied. |
| Vastu round 22 green CI | **VERIFIED** | Test and E2E checks succeeded. |
| Vastu round 22 safe to merge | **WRONG** | Both audit verdicts FAIL on the cross-window backup deletion defect. |
| Vastu round 23 fix and CI | **VERIFIED after cutoff** | Commit at about 12:05 IST; test/E2E green; new two-window tests included. Not part of the 12:00 cutoff and not yet independently audited in evidence reviewed. |
| Vastu spike performance metrics | **VERIFIED as reported experimental metrics** | Five owner sample plans, six scored cases, hand-written ground truth, manually corrected after seeing detector output. Wall recall 0.52–0.94, precision 0.84–0.95; openings only 5/25. Not a benchmark or a general accuracy claim. |
| Townhall PR 32 green CI and audit failure | **PARTLY VERIFIED** | The PR is open and its exact head is identified. Coordinator's audit rounds 6/7 are reported but no independent audit reports were found in the registry. Code and public privacy page were inspected and show material privacy caveats. |
| Townhall pause | **VERIFIED / CORRECT** | It is open, not merged or deployed. Critical privacy/erasure defects should not be accepted under DEC-PORT-015. |
| Games PR 69 typecheck passed | **VERIFIED** | Exact head typecheck succeeded. |
| Games PR 69 each-file passed | **WRONG** | Exact head each-file failed; 5,088 pass, 4 fail in 343 files. |
| Games 300 vote-row cap works for 350-row scenario | **WRONG** | The test expected 300 successes but received 350. |
| Games late-repeat 409 behaviour proven | **NOT VERIFIED** | Test failed before later assertions because the counter was zero when both counter keys were absent. |
| Games decisions are owner-approved | **NOT VERIFIED** | DEC-P05-020 is a coordinator decision. General delegated discretion exists, but this specific customer-visible cap/stall needs explicit confirmation. |
| DPDP PR 19 and PR 51 merged | **VERIFIED** | GitHub records show both merges; PR 51 head and merge trees match. |
| DPDP exact merge-SHA audit/CI pair | **NOT VERIFIED** | PR-head checks are visible; complete exact merge-SHA pair and saved audit reports are not. |
| DPDP PR 2235 all CI passed | **WRONG** | Env-1 cross-repo E2E was skipped; other checks succeeded. |
| RajatSir 1.4.3 live | **VERIFIED** | Registry has deployment and rollback IDs, build success, tests and GET checks. |
| RajatSir 1.4.3 Proven | **WRONG** | Real booking/sign-in journey not checked; retention job not scheduled. |
| No deployments, migrations, payment actions, DNS changes or Vercel unpause in the window | **VERIFIED within inspected records** | Product PRs are explicitly marked not deployed; no migration/configuration or live-action evidence was found. I cannot inspect private dashboard activity from public GitHub alone. |
| PR 259 merged in this 24-hour window | **WRONG** | PR 259 merged at 11:34 IST on 15 Dec, about 26 minutes before the stated window start. |
| PR 260 merged in the window | **VERIFIED** | Merged at 12:41 IST on 15 Dec. |
| PR 261 merged by cutoff | **WRONG** | It merged at 12:03 IST on 16 Dec, three minutes after the cutoff. It is audit housekeeping only. |

### 2.1 Floor-plan recognition and licence claims

The spike itself is honest about its limits: the ground truth is hand-read to roughly ±5 pixels, then some lines were moved after the detector overlay was visible; five plans are a tiny sample; doors/windows are only 5/25; the detector does not handle tilted/curved/thin single-line walls. It is not connected to the live Vastu Draw app and has no version or deployment.

- **HEAT:** the official repository's LICENSE says commercial use is not allowed; research use follows GPL v3. The coordinator's “not commercially usable as-is” conclusion is supported.
- **FloorNet / FloorplanTransformation code:** the inspected repository has an MIT licence. That does not automatically license third-party training data or weights.
- **MonteFloor:** the MonteScene repository is BSD-3-Clause-Clear and contains an MCTS framework/paper links, but that does not establish a redistributable official MonteFloor implementation or model weights.
- **CubiCasa5K, FloorplanCAD, DeepFloorplan, Raster-to-Vector and blueprint-vectorizer:** I did not independently verify every dataset/model licence claim against its authoritative licence file or dataset terms in this audit. Treat those claims as **NOT VERIFIED**, not as a cleared dependency list.
- **95% accuracy:** no evidence supports a 95% claim across walls, doors, windows, dimensions and room labels. The current spike is nowhere near that standard on openings. A vector-PDF extraction path may be a promising high-accuracy path for vector PDFs, but that is a technical hypothesis, not a demonstrated 95% product capability.

**Recommendation:** before any code reuse, maintain a component-by-component register: source code licence, model-weight licence, dataset licence, attribution, redistribution rights, commercial-use rights and provenance. Prefer independently implemented algorithms or permissively licensed code with separately cleared assets. Do not claim 95% until an independent, representative benchmark exists.

---

## 3. Process and conduct audit

### 3.1 Independence and honesty of audits — Major

The prompt says auditors are read-only Claude Haiku agents, do not run tests, and are the same model family as the builders. This is a useful second-pass code review, but it is not equivalent to an independent test run or an external auditor. The limitation is correctly disclosed.

I could not find saved audit reports for the window's Projexa, Vastu rounds 19–22, Townhall rounds 6–7, or Games PR 69/71 in the registry's audit-reports tree. Some PASS/FAIL statements are in the coordinator prompt or PR bodies, not in durable audit artifacts. GitHub PR review endpoints did not expose review submissions for the inspected PRs. This does not prove no audit happened; it means the audit trail is incomplete and independence cannot be checked from the records.

**Required fix:** every audit report should be saved with auditor session identifier, full head SHA, exact scope, verdict, findings, not-verified list and the CI snapshot read by the auditor. Record two separate rows in audits.csv. Do not rely on coordinator paraphrase.

### 3.2 Approvals — Major

- **Projexa merge:** specific owner instruction. Within scope. Deployment was not authorized by that instruction.
- **DPDP PR 19 / PR 51 sequence:** the “all yes” approval was relayed in a message with several questions. The coordinator says it applied only to the recommended merge order. PR 19 was merged first; PR 51 was rebased onto it and merged second. This sequence is technically sensible, but the original owner message was not available to inspect directly. Preserve the exact question and answer in the decision register and avoid generalizing “all yes” to unrelated decisions.
- **Games PR 69 choices:** DEC-P05-020 is a coordinator decision, not a direct owner quote. The broad standing delegation to recommended options exists, but rate-limit and vote-stall behaviour affects customers. Obtain explicit owner approval for the cap, the free-game allowance and the 350-row scenario before merging.
- **RajatSir 1.4.3:** the prompt records explicit owner authorization to deploy after audit/fix. The registry shows deployment. However, PR 20's body said “do not merge or deploy until owner approves wording below”; the coordinator should record precisely which wording and removals were approved, especially the payer-data/privacy wording.
- **Townhall:** pausing was correct; no pressure to merge should override a critical privacy/data-exposure finding.
- **Vastu Draw:** “Keep fixing” is explicit. Round 23 after the cutoff should still go through the two-audit gate.

### 3.3 Scope of merges — Mixed

- PR 259 (docs prompt) was merged before the stated 24-hour window.
- PR 260 (reply and coordinator evaluation) was merged inside the window. It changed only README and two review documents; it is documentation work.
- DPDP PR 19 and PR 51 were merged inside the window.
- Projexa PR 492 was merged just before the 12:00 cutoff, following a specific owner instruction.
- No product PR 69, 71, Townhall 32 or Vastu 52 was merged.

The merge set is not obviously an unauthorized mass change, but the audit should not describe all of these as happening inside the same exact 24-hour interval. The cutoff matters.

### 3.4 Registry discipline — Major

The registry has a meaningful existing structure, but it has not been kept current for all window activity:
- No complete new audit rows were found for Projexa final-3, Vastu rounds 19–22, Townhall rounds 6–7, or Games PR 69/71.
- No complete merge/release rows were found for Projexa PR 492 merge and DPDP PR 19/51 merge SHAs in the relevant release/test/audit records.
- The coordinator's own prompt says those rows and audit reports are missing. That disclosure is good; the gap still needs closing.
- RajatSir 1.4.3 has registry entries, but repo/database triple-sync remains incomplete and auditor IDs/report paths are missing.
- PR 261 correctly adds the prompt and placeholder reply rows, but that PR merged after the cutoff and is not a product release record.
- The 11/36 count should be recomputed from the actual six product checklists after all recent changes, not copied from a prior coordinator snapshot.

**Important:** GATES.md requires a work-log line, matching checklist update and NOW.md update after every merge/audit/decision. REG-WORKLOG.csv has no new rows for the audited window. This is a concrete process failure, not just an administrative preference.

### 3.5 Safety — No live action found, but one public-data issue

I found no evidence in the inspected GitHub records of a live deployment, production database migration, payment, real email/SMS, DNS change, Vercel unpause, or secret modification during the window. The prompt itself contains no personal contact details or credentials. PR 261's description reports a clean secret scan and only two README rows plus two new files; the PR diff confirms exactly those three changed paths (README and the two new files).

The Vastu Draw privacy page itself contains a named grievance contact and personal email. That is a pre-existing product-page item, not a secret and not evidence that the coordinator put personal data into the registry. It should nevertheless be reviewed as a public privacy/contact design decision.

### 3.6 Communication quality — Major

The coordinator was generally candid about failed rounds, owner blockers, and the Vastu browser test that overwrote a saved drawing and was restored. The main communication problem is status compression:
- “31% complete” can mislead because it is an unweighted gate count.
- “CI green” must specify the exact SHA, especially for a merge commit.
- “Audit PASS” must include an accessible report and auditor identity.
- “95% accuracy” is not supported by the floor-plan spike.
- “Owner approved” must name the exact decision and the owner's words, not a broad inferred permission.
- “Live” is not “Proven”; the registry's four status words should be used consistently.

### 3.7 Vastu audit loop — Major process risk

Nine consecutive failures are a sign to simplify the concurrency design and tighten the acceptance criteria, not to relax data-loss protection. The coordinator did the right thing by asking the owner and continuing to fix the critical defect. It should now freeze scope: no sync, no new feature work, no redesign during the round-23 audit. Audit only the exact fix and its regressions.

---

## 4. What the owner should decide now

1. **Games:** approve or reject the 300-row network cap and the resulting vote-stall trade-off for a free game. My recommendation: do not ship the current PR; first make missing-key behaviour fail closed and fix the red suite. Then approve a clearly described cap with a customer-safe fallback.
2. **Vastu Draw:** retain “keep fixing”; do not switch to warn-only. Approve round 23 for a fresh independent audit pair only after reading its exact diff. Keep sync OFF.
3. **Townhall:** keep paused. Choose between narrowing the privacy promise to exactly what the app can guarantee, or commissioning an external privacy/security review. Do not accept an exception for a critical data-exposure or erasure defect.
4. **Projexa:** keep Vercel paused. Confirm the exact Supabase sync target and auth project before any live guided test. Decide separately whether the edge function redeploy and the Google-font self-hosting fix are part of the first release.
5. **DPDP:** keep undeployed until migration 0003, role mailbox, fallback destination and sign-in flag are handled by the owner and recorded. Confirm the PR 14 disposition.
6. **RajatSir:** complete one real owner-led booking and sign-in journey; decide whether to schedule the retention job now or keep the notice explicitly describing manual deletion.

---

## 5. First fixes and records, in priority order

### P0 — Before any more product merge/deploy
1. **Games:** fix the three failing files; test with real dummy keys; prove the 300/350 behaviour; fail closed when required counter keys are missing; get owner approval; only then run the independent audit pair.
2. **Vastu:** round-23 two-audit pair on exact SHA; keep sync off; fix privacy text about relay availability; do not deploy until exact-SHA gate is complete.
3. **Townhall:** maintain pause; produce one consolidated critical-finding list and an explicit owner choice; verify public GET, report HTML, attendance, check-in and erase routes against privacy copy.
4. **Projexa:** record merge-SHA CI completion; no database write until explicit owner confirmation; keep real guided tests disabled unless the target and test organisation are approved.

### P1 — Restore evidence integrity
5. Add saved audit reports and two distinct audit rows for every required pair.
6. Add release/test/version-history rows for Projexa merge and DPDP merges; record merge SHAs and exact check-run URLs.
7. Add REG-WORKLOG.csv and NOW.md entries for every merge, audit round and owner decision in the window.
8. Update the matching product checklists; do not convert Built/Audited into Proven.
9. Reconcile PR 14 as superseded or still needed; close only after confirming no unique code is lost.
10. Correct RajatSir hostname discrepancy and finish its repo/database version synchronization.
11. Recompute the 36-gate count from the current six product checklists and label it “gate count”, not “percent complete”.

### P2 — Before commercial claims
12. Build a third-party component/data licence register for floor-plan recognition.
13. Establish a representative benchmark with independent ground truth, blind scoring, enough plans per style, separate wall/opening/room-label/dimension metrics, and explicit failure thresholds.
14. Remove any 95% claim until that benchmark supports it.

---

## 6. What I could not verify

- I could not inspect the owner's original chat messages directly. Approval analysis is based on the quoted messages in the coordinator's prompt and decision register.
- I could not verify every private dashboard event, deployment history, secret change, or account-side action. I found no public repository evidence of such actions in the window.
- I could not independently reproduce the two-auditor process or inspect the auditors' original reports for the window; those reports were not present in the registry audit-reports records I inspected.
- I did not run product tests or make live writes. I inspected GitHub source, PRs, check-runs and the Games failing workflow log. The Vastu spike's numbers were read from its checked-in report and JSON; I did not rerun the local sample images.
- I did not independently verify every dataset/model licence claim for CubiCasa5K, FloorplanCAD, DeepFloorplan, Raster-to-Vector and blueprint-vectorizer. Treat those as not cleared.
- I did not run a live privacy probe against Townhall or a real customer journey for any product.
- The post-cutoff Vastu round-23 head is a subsequent development; it is not evidence that the 12:00 snapshot was clear.

## Final judgement

The coordinator is doing useful work and has correctly stopped several unsafe releases. The strongest examples are keeping Townhall paused, refusing to let Projexa guided tests write to an unconfirmed database, and continuing to fix Vastu's cross-window data-loss defect rather than accepting a warning-only workaround.

The main weakness is **evidence and gate discipline**: a merge is sometimes treated as complete before exact-merge-SHA CI is green; audit results are not consistently saved with auditor identity and exact SHA; the registry/work log is behind; and coordinator decisions with customer-visible consequences are not always separated clearly from owner decisions.

**My recommendation is to stop starting new work for these six products until the P0 items are resolved and the registry is reconciled.** This is the shortest path to a release that can be trusted. Keep all six products at 0 Proven until a real live journey is actually walked and recorded.
