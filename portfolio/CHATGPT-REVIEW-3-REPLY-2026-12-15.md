# ChatGPT reply to review prompt 3 (15 Dec 2026)

Saved verbatim by the release coordinator (Claude) from the text the owner pasted into the Claude session on 15 Dec 2026. ChatGPT said it could not write to GitHub itself. The owner pasted two replies; the first was cut off mid-sentence at the Townhall section and repeats the same content as the second, so only the second (complete) reply is kept here. ChatGPT reviewed Townhall at head a7636f1b and Vastu Draw at head 076a43bf; both have since been replaced (see the evaluation file). Evaluation, claim by claim: portfolio/CHATGPT-REVIEW-3-EVALUATION-2026-12-15.md

---

### Independent Review 3 — Complete Six-Product Audit Report

Review date: 15 December 2026 Scope: Six products, their specified pull requests, public repositories and FChecklist release governance. Method: Read-only review of public GitHub files, PR information, commit SHAs, CI check-runs and registry records.

Important limitation: I did not sign in to any product, run a real customer transaction, deploy code, access private databases or perform a live customer journey. Where a claim requires those actions, I mark it unverified rather than assume it is true.

### 1. Executive verdict

The portfolio has made substantial progress. All six products now have some positive engineering evidence, but none meets the complete release standard described in the registry.

| Product | Verdict | Main reason |
| --- | --- | --- |
| Games — five products | NOT READY | Both specified Housie PRs have green CI, but the combined release and independent audit pair are not established. |
| Townhall Records 0.3.15 | NOT READY | CI green, but privacy/erasure risks and release-branch questions remain. |
| DPDP Veridian | BLOCKED-BY-OWNER | PR 51 checks are green; production migration, deployment and owner-controlled decisions remain. |
| Projexa | NOT READY | PR 492 checks are green, but independent audit and owner-approved live journey are missing. |
| Startup RajatSir 1.4.3 | BLOCKED-BY-OWNER | Live and built, with two audit PASS entries; real booking/sign-in and operational retention remain unverified. |
| Vastu Draw 1.1.0 Phase 1 | NOT READY | PR 52 test/e2e checks are green, but the audit pair and device/data-loss evidence are not complete. |

The coordinator's headline of zero proven products is justified.

The distinction matters:

* Built means code or documentation exists.
* Audited means two independent PASS audits on the exact head.
* Live means deployed and verified by read-only checks.
* Proven means the actual live customer journey has been walked and evidenced.

A product can be built, audited and live without being proven.

### 2. Product reviews

### A. Games — Housie, Home, Console, Bingo and Lucky Draw

Repository: `FChecklist/corporate-tambola`

PRs reviewed:

* PR 69 — `c2b820d7a6d86f8ac8f8c3170cdd7ee94e0fef8e`
* PR 71 — `fa89f9cb2d1f98aba5020a750cc5285e33feb767`

Both target `master`.

### Verified CI results

| PR | Check | Result |
| --- | --- | --- |
| 69 | typecheck | SUCCESS |
| 69 | each-file | SUCCESS |
| 71 | typecheck | SUCCESS |
| 71 | each-file | SUCCESS |

This corrects the earlier status that these checks were still running. They completed successfully on 15 December.

### Ranked risks

1. MAJOR — No confirmed independent audit pair on the exact current heads

The registry must contain two distinct PASS reports for the precise commit being considered for release.

A previous PASS on an earlier commit does not automatically cover these current heads.

Failure scenario: A change passes typechecking and file-level tests but breaks a game flow involving organizer, host, co-host, player or big-screen display.

Required action: Two independent audits against the exact release candidate. Record full SHA, auditor identity, report path and verdict for each.

2. MAJOR — Two successful PRs do not prove the combined release

PR 69 and PR 71 are separate changes. Their individual green CI results do not establish that their combined merge is safe.

Failure scenario: Both changes pass independently but conflict when merged, causing a reload, setup or game-state regression.

Required action: Test the actual combined merge result and record its full SHA. If the merge changes the tested head, repeat the required audits on the new release candidate.

3. MAJOR — The five-product scope needs explicit mapping

The prompt describes Housie, Home, Console, Bingo and Lucky Draw, while the cited checklist area includes CL-HOUSIE, CL-HOME and CL-CONSOLE.

The registry index also contains CL-BINGO and CL-LUCKYDRAW, but the release evidence should explicitly connect all five products to the proposed combined release.

Failure scenario: A release is announced as covering five products, but one product's version, audit or live check is absent.

Required action: Make a five-row release matrix mapping each product to its code commit, version, tests, audit pair, deployment and rollback.

4. MINOR — Version records must be reconciled after release

The registry's historical game version records have previously lagged live versions. The current release must not inherit stale version or deployment details.

Required action: Reconcile VERSIONS.csv and releases.csv against actual live version files and Cloudflare deployment records.

5. MINOR — Customer journeys remain separate from CI

The green checks do not prove a real signed-in customer journey.

Required action: Keep real payment disabled unless separately approved and tested. Walk the real signed-in save/reload journey before claiming the product proven.

### Verdict: NOT READY

Games is a good candidate for the next release cycle because both specified PRs have green checks. Do not skip the combined-release and exact-head audit requirements.

### B. Townhall Records — version 0.3.15

Repository: `FChecklist/townhall-records` PR 32 head: `a7636f1bcd73ea79218f6027b2bf220f7130e9e0`

### Verified CI

Two completed `suite` check-runs on the supplied head both succeeded.

The claim that CI is green is VERIFIED.

The claim that privacy and erasure are now fully solved is NOT VERIFIED.

### Important branch issue

PR 32 targets:

`townhall-089-retention-copy`

The repository's default branch is:

`townhall-items-2026-11-02`

This may be an intentional release branch. However, the coordinator must establish how the PR's target branch is promoted to the default branch and then to production.

A green PR targeting a non-default branch is not proof that the default branch or live site contains the change.

### Ranked risks

1. CRITICAL — Erasure and name masking need end-to-end proof

Relevant files:

* `apps/api/src/public-mask.ts`
* `apps/api/src/handler.ts`
* `apps/api/public/assets/privacy.js`
* `docs/KNOWN_ISSUES.md`
* `CHANGELOG.md`

The new hashed-name index and text folding are useful improvements. However, the review materials identify a limitation: the index covers typed fields, and the retention-sweep path has not been independently tested on its own.

Failure scenario:

* A resident requests erasure.
* Existing records are processed.
* A name or identifying text is subsequently entered through another supported route.
* That new text is not recognised or suppressed by the erasure mechanism.

The system could then appear to have erased the person's information while retaining identifying information in another path.

Required action:

* Test the retention sweep independently.
* Test every supported route that accepts names or identifying text.
* Test spelling variations, whitespace, punctuation, case and text normalisation.
* Test names entered after an erasure request.
* Test public views, exports and administrative views.
* Record the expected behaviour and actual result for each route.

2. CRITICAL — Owner-approved consent and indefinite retention create a privacy risk

The progress report records owner decision DEC-PORT-016: the consent box remains hidden and pre-ticked, and retention is set to indefinite.

That is an owner decision, but it is not evidence that the resulting consent mechanism satisfies legal requirements.

A hidden or pre-ticked consent control is particularly difficult to defend as an affirmative, informed action.

Failure scenario: A resident's personal data is collected because the form treats an existing default as consent, without a clear action by the resident.

Indefinite retention also creates a significant data-minimisation and storage-limitation concern.

Required action: Before real resident data is used, obtain a privacy/legal review of the actual notice, consent mechanism, purpose, retention policy and deletion process. Do not treat the owner's internal decision as legal approval.

3. MAJOR — The release branch and live state are not established

The PR's unusual base branch needs an explicit promotion procedure.

Failure scenario: PR 32 is merged into the retention-copy branch, but the default branch or production deployment continues using the previous implementation.

Required action: Document the branch flow and identify the exact commit that will be deployed. Verify the deployed version and public behaviour afterwards.

4. MAJOR — Retention and erasure must be tested independently of the name index

A hash index is not a substitute for deletion of data in the underlying storage systems.

Failure scenario: The index entry is removed but the original data remains in a database, export, backup or other retained store.

Required action: Document the full data lifecycle: primary records, indexes, exports, backups, logs and any downstream copies. Define what deletion means for each.

5. MAJOR — Owner-gated public and operational wording remains

The prompt identifies outstanding owner decisions concerning:

* New privacy sentence.
* Terms clause 5.
* Monitor phone SMS link.
* Grievance Officer setting.

These should not be represented as completed merely because the application CI passes.

### Verdict: NOT READY

Townhall is not ready for real resident data until the erasure and consent design are defensible and independently tested. Green CI is useful progress, but this is a privacy-sensitive application.

### C. DPDP Veridian

Repositories:

* `FChecklist/veridian-dpdp`
* `FChecklist/compliance-tracker`

PR 51 in `veridian-dpdp`:

`8d79e3eac438400955d696963a55c039c9c26bab`

Related compliance-tracker PR 2235:

`9eaaa33ae58080333d4a4e7b3c3f6c87720e7177`

### Verified CI

For Veridian PR 51:

* `dpdp-app e2e (agent-by-role + step5 + acceptance-70, Playwright chromium, mock mode)` — SUCCESS
* `dpdp-app (typecheck, lint, test, build, bundle key scan)` — SUCCESS

For compliance-tracker PR 2235, the retrieved check data showed successful individual checks, with `E2E Tests (Env-1, cross-repo)` skipped. The overall check status was reported as pending despite the successful individual checks.

That is not the same as a failed check, but it is also not a clean all-checks-passed result.

### Ranked risks

1. CRITICAL — The new sign-in path is not proven live

The earlier progress report says the new sign-in capability was merged but its flag remains OFF and it is not wired into production.

PR 51's successful mock-mode e2e test does not prove the production sign-in flow.

Failure scenario: The application works in a mock test environment but fails when connected to real identity, email delivery, role configuration or production data.

Required action: Keep the feature disabled until the production configuration, role mailbox, migration, backup and real owner journey are verified.

2. CRITICAL — Migration and backup are owner-controlled

The progress report identifies owner-only steps involving migrations after backup.

Failure scenario: A schema migration is applied without a verified recoverable backup, or the new application expects a schema that production does not yet have.

Required action:

* Confirm a restorable backup.
* Record the backup identifier and time.
* Test migration on a non-production copy.
* Record migration outcome and rollback/recovery method.
* Obtain explicit owner approval before production migration.

3. MAJOR — EXC-003 is an accepted exception, not a PASS

The registry records an accepted exception relating to an audit failure.

An accepted exception can be a valid governance decision, but it must not be described as a successful audit.

Failure scenario: A dashboard or release report counts an exception as a clean PASS and hides the unresolved risk.

Required action: Keep the exception visible in the release decision. State the affected requirement, reason, owner, expiry/review date and compensating control.

4. MAJOR — Role mailbox and owner configuration remain open

The progress report and earlier evaluation identify missing owner steps around role mailboxes and related configuration.

Failure scenario: A notification or workflow is routed to a mailbox that is not configured, monitored or controlled by the correct role.

Required action: Verify the real role mailbox, access ownership, delivery, failure handling and recovery.

5. MAJOR — Compliance claims must not exceed the tested scope

A product designed to help customers with DPDP compliance must distinguish between:

* A workflow that records information.
* A workflow that generates an assessment.
* A workflow that actually enforces a legal or operational obligation.

Failure scenario: A customer interprets an application status or generated document as proof of legal compliance, although the underlying controls have not been implemented or verified.

Required action: Use precise product language. Do not claim that the software guarantees compliance or replaces legal advice.

### Verdict: BLOCKED-BY-OWNER

The engineering checks are positive, but the production release depends on explicit owner actions. Keep the relevant feature flag OFF until those actions and a real production journey are complete.

### D. Projexa

Repository: `FChecklist/projexa` PR 492 head:

`6569b1d7c062acd7dcda181e24ea1f3b0e16f69f`

### Verified CI

The exact supplied head has these results:

| Check | Result |
| --- | --- |
| Secret Scanning | SUCCESS |
| Lint | SUCCESS |
| Test | SUCCESS |
| Build | SUCCESS |
| Migration guard (additive-only) | SUCCESS |
| Browser Bundle Service-Role Scan | SUCCESS |
| Type Check | SUCCESS |
| Offline e2e (local-first) | SUCCESS |
| Local-first wire conformance (non-required) | SUCCESS |
| Perf budget | SKIPPED |

This is a positive change from the earlier review, where the Offline e2e check had been outstanding or failing.

The required CI checks appear successful in the retrieved check-runs. The skipped performance budget check should not be silently reported as a successful performance test.

### Ranked risks

1. CRITICAL — No independent audit of the current PR head established

The PR's green CI does not replace the two independent PASS audits required by the release gate.

Failure scenario: A business workflow works in tests but mishandles a real project record, permission boundary, file or approval.

Required action: Two independent audits on the exact current head. Record full SHA and reports.

2. CRITICAL — Guided end-to-end business journeys remain unproven

The progress report identifies guided journeys G1 to G4 as not yet run live and says the owner's typed approval is required for the live run.

Failure scenario: A user creates a project, assigns work, changes status, attaches evidence or completes an approval, but the application fails to preserve the expected state across the complete workflow.

Required action: Define the four journeys, obtain owner approval, run them on a safe test environment and record each result. Do not use production customer data for an unapproved test.

3. MAJOR — Weakened assertions can make green tests misleading

The earlier evaluation accepted a concern about weakened assertions and added guided-spec checks.

Failure scenario: A test continues to pass after an important business rule is removed because the test no longer checks the original requirement.

Required action: Review changed assertions and test quality. Use mutation testing on critical business rules so that removing a rule causes a test failure.

4. MAJOR — Backend and release ownership remain unresolved

The progress report says the application is paused and the Vercel project remains paused until the owner unpauses it.

Failure scenario: A technically deployable application is treated as released even though its production environment, database, credentials or deployment permissions are not ready.

Required action: Keep the production deployment paused until the owner authorises it and the deployment configuration is reviewed.

5. MINOR — Performance evidence is incomplete

The performance-budget check was skipped.

Failure scenario: The product works functionally but becomes slow under realistic project, user or file volume.

Required action: Run the performance budget check or explicitly document why it is not required for this release.

### Verdict: NOT READY

Projexa has made a significant technical improvement. It is now a better release candidate than the earlier report suggested. It still needs an independent audit and owner-approved business journey evidence.

### E. Startup RajatSir — version 1.4.3

Repository: `FChecklist/rajatsir-site` PR 20 merged as:

`68269be8d6be6d778e887e621cf3681359d0c799`

Live URL: `https://startupcoach.rajatsir.com`

### What is verified

The repository and registry records establish:

* PR 20 is merged.
* Version 1.4.3 is recorded as live.
* Deployment ID: `668320ba`
* Rollback ID: `09c0bc4c`
* Build CI run: `49353719217`
* Two audit entries are recorded as PASS on PR 20 head `5bf5d3331801c1f86716e97cbd1fd0fa9aba225c`.
* The registry records live checks for pages, checkout closure, bad bot-token rejection and owner-ledger access without a key.

The registry's relevant records include:

* `VERSIONS.csv` — RajatSir 1.4.3 row.
* `releases.csv` — RajatSir 1.4.3 release record.
* `audits.csv` — two PASS records.
* `tests.csv` — recorded test and live verification.

The audit entries do not record auditor identities, and their report paths are not recorded. This weakens the audit trail but does not justify pretending the two entries do not exist.

### Important discrepancy

`public/version.json` identifies the site as:

`startupcoach.rajatsir.com`

The registry's RajatSir version row uses:

`startup.rajatsir.com`

This is a registry consistency issue. The actual live origin is recorded elsewhere as `startupcoach.rajatsir.com`.

### Ranked risks

1. CRITICAL — The 365-day retention promise is not automatically enforced

Evidence:

* `legal/privacy.frag.html`
* `docs/DEPLOY-RUNBOOK.md`

The privacy notice says booking details are retained for 365 days after the discussion and then deleted by the owner. It explicitly says deletion is not automated.

The runbook confirms that the retention job is not scheduled. It must be run manually until a schedule is established.

Failure scenario: A booking record passes its 365-day retention period but remains in the database because the owner did not run the deletion job.

This is the most important operational privacy issue I found in the RajatSir release.

Required action: Before relying on the 365-day promise, schedule and monitor the retention job. Until then, establish a reliable manual process, evidence each run and ensure overdue records are not left indefinitely.

2. MAJOR — Real booking and real sign-in remain unverified

The progress report explicitly says that a real booking and real sign-in have not been completed.

The runbook explains that automated browsers cannot complete the live Cloudflare bot check in the same way as a normal user.

Failure scenario: Local or mock-mode tests pass, but a real user cannot receive a sign-in email, complete authentication or submit a booking.

Required action: The owner should complete one real booking and one real sign-in using a normal browser. Verify the expected emails and stored record. Record the outcome without exposing personal data.

3. MAJOR — Legal wording still requires owner approval

The 1.4.3 changelog says the legal text is not published until the owner approves the wording.

The progress report also identifies open wording items, including:

* Terms line about adults.
* Default sender address.
* B-31 payer-data wording.
* PATCH versus MINOR classification.

Failure scenario: The site publishes legal statements that have not been approved or that do not accurately describe the implemented data flows.

Required action: Close each wording item with an explicit owner decision and verify the published legal text against the actual application behaviour.

4. MAJOR — Audit records lack auditor identity and report paths

Evidence: RajatSir rows in `audits.csv`.

Two PASS entries are recorded, but auditor IDs are not recorded and the audit report paths are missing.

Failure scenario: Later, nobody can establish who conducted the audits, whether they were separate sessions or what was actually tested.

Required action: Add auditor identifiers, report paths and the exact full audited SHA. Do not change the verdict solely because the record is incomplete; repair the evidence trail.

5. MINOR — Version identity and classification need reconciliation

The version record, live version file and release history should agree on the site address and release classification.

Failure scenario: An operator deploys or rolls back the wrong site or treats a copy-only change as a product feature release.

Required action: Correct the registry site identifier and record the PATCH/MINOR decision.

### Verdict: BLOCKED-BY-OWNER

RajatSir is the strongest release position among the six: it is merged, live, has a deployment and rollback record, has two recorded audit PASS entries and has successful live HTTP checks.

It is still not proven because the real booking/sign-in journey is outstanding and the retention operation is not automated.

Do not advertise the 365-day deletion promise as operationally guaranteed until the deletion process is actually running and monitored.

### F. Vastu Draw — Phase 1, version 1.1.0

Repository: `FChecklist/vastu-draw` PR 52 head:

`076a43bf3d2df84a2732a35d5c74172d4c98b0d6`

The repository's current default branch is not `master`, so file retrieval using `master` did not work during this review. I therefore rely on the exact PR head and registry information supplied and retrieved for the review, not on a claim that I inspected every current file at that head.

### Verified CI

On the specified PR head:

* `test` — SUCCESS
* `e2e` — SUCCESS

Both check-run pairs completed successfully.

This verifies the CI result, not the product's real-device behaviour.

### Ranked risks

1. CRITICAL — Photo data-loss paths have a history of failed audit rounds

The prompt reports 12 previous audit rounds failed on photo data-loss paths. It says round 13 is green on CI and the round-13 audit pair has just started.

That is an important distinction: a new green test run does not erase earlier failures or establish that the current fix is independently safe.

Failure scenario: A user adds or edits a photo, changes a floor or room, reloads or synchronises, and the photo association disappears or is attached to the wrong record.

Required action: The two independent round-13 audits must specifically test photo creation, editing, persistence, reload, deletion, floor changes and sync conflicts on the exact current head.

2. CRITICAL — The readings-shape check is not proven by a falsifiable test

The builder admits that the readings-shape check has no test that fails when the check is removed.

That is a real test-quality weakness.

Failure scenario: The application stops validating the readings structure, but the test suite still passes because no test depends on that validation.

Required action: Add a test that demonstrably fails when the validation is removed or bypassed. Record the mutation result.

3. MAJOR — Real-phone, pen-input and offline reload checks remain open

The prompt lists these owner items:

* Real phone check.
* Pen input.
* Offline reload.
* Tolerances.

Failure scenario: The product works on a desktop browser but fails on a real phone, loses pen input or does not restore the user's work after an offline reload.

Required action: Run and record each check on the intended devices. Do not infer mobile readiness from desktop e2e.

4. MAJOR — Sync and multi-session behaviour still need evidence

The earlier checklist review identified outstanding work around relay ciphertext, two-session behaviour, sync/compare/photo behaviour, compass/evidence and relay live/size/socket/reconnect.

These are not cosmetic items if they affect whether a user's work is preserved.

Failure scenario: Two devices edit the same drawing or photo data, then synchronisation silently overwrites a change or produces an inconsistent record.

Required action: Test two sessions with conflicting edits, offline changes, reconnect and recovery. Keep sync disabled if the release is explicitly offline-only.

5. MAJOR — Phase 1 scope must be kept narrow

The prompt states Phase 2 has not started and several owner decisions remain open.

Failure scenario: Marketing or release wording suggests that sync, phone, pen and all drawing workflows are fully supported when only a narrower offline feature set has been tested.

Required action: Define precisely what Phase 1 supports and what is excluded. Do not imply Phase 2 capability.

### Checklist evidence

The earlier review of the Vastu checklist found 84 YES and 16 NO. The coordinator corrected the checklist wording and the old-number history issue in its subsequent evaluation.

The current PR 52 green checks do not automatically close those 16 open points.

### Verdict: NOT READY

Vastu Draw should remain a limited release candidate until the photo data-loss audit pair, falsifiable readings test and essential real-device checks are complete.

### 3. Release governance and audit-process review

### 3.1 Is the release gate honest?

Yes, in its basic design.

The release gate requires evidence of:

* Exact-commit green CI.
* Two independent audit PASS reports.
* Deployment ID.
* Rollback ID.
* Live verification.
* A real customer journey.

This is a defensible way to distinguish code that exists from a product that is ready to be sold.

The checklist index also uses four clear status words: Built, Audited, Live and Proven. That is better than relying on subjective completion percentages.

### Important qualification

The gate is only honest if all six conditions are independently evidenced. A checklist marked YES is not necessarily a live test, and a PASS audit is not proof of a real customer journey.

The coordinator should never combine these into one vague word such as "complete".

### 3.2 Are two read-only AI audits genuinely independent?

Potentially, but two different AI sessions do not automatically guarantee independence.

Read-only GitHub GET access is a good restriction. It reduces the risk that an auditor changes the code it is reviewing.

However, independence also requires:

* Different audit sessions from the builder.
* Separate reasoning and findings.
* Both auditors examining the same exact full SHA.
* No copying the first auditor's conclusion as the second audit.
* Each auditor checking changed assertions and relevant test quality.
* Each auditor recording findings and not-verified items.
* Both auditors refusing to PASS with unresolved critical findings.

### My recommendation

Record these fields for every audit:

| Field | Required |
| --- | --- |
| Product and PR | Yes |
| Full 40-character SHA | Yes |
| Auditor ID | Yes |
| Audit session identifier | Yes |
| Audit date/time | Yes |
| Report path | Yes |
| Verdict | PASS or FAIL |
| Findings by severity | Yes |
| Not-verified list | Yes |
| Test execution evidence | Yes |

A coordinator's statement that two auditors passed is not a replacement for two retrievable audit reports.

### 3.3 Registry accuracy

The registry is valuable, but it is not yet a perfectly reconciled source of truth.

### Confirmed discrepancies or weaknesses

RajatSir

* `VERSIONS.csv` identifies `startup.rajatsir.com`.
* `public/version.json` identifies `startupcoach.rajatsir.com`.
* Audit records exist, but auditor IDs and report paths are missing.

Townhall

* PR 32 targets a branch different from the repository's default branch.
* Promotion from that branch to the default branch and production needs explicit evidence.

Games

* Historical version records have previously lagged live versions.
* The new combined release must be reconciled against all five products.

Vastu

* Earlier audit records had missing auditor identities.
* Previous audit PASS records on older PR heads cannot be carried forward to the current PR 52 head.

Projexa

* A green current PR is not a deployment record.
* No production deployment should be implied while the project is paused.

DPDP

* The exception must remain identified as an exception.
* A skipped cross-repository e2e check must not be described as a passing test.

### Recommendation

Run a single reconciliation operation after every merge and deployment:

* Read the merged commit SHA.
* Read the live version file.
* Read the deployment ID.
* Read the rollback ID.
* Compare product changelog/version data with registry records.
* Confirm the audit records reference the actual release candidate.
* Mark unresolved fields as OPEN, not as presumed complete.

### 4. Privacy and legal review — India

This section identifies engineering and product risks, not a legal opinion. I am not a lawyer, and this review is not a substitute for advice from Indian privacy counsel.

The relevant framework includes India's Digital Personal Data Protection Act, 2023 and the rules and commencement provisions applicable at the time of processing.

A product should not make a compliance claim without checking the actual legal requirements in force on the date it is used.

### 4.1 Townhall Records

The most serious privacy concern in the six-product portfolio is Townhall's consent and indefinite-retention design.

A hidden, pre-ticked consent control is difficult to reconcile with a clear, affirmative, informed consent model.

Indefinite retention also needs a defensible purpose and legal basis. Simply deciding internally to retain information forever does not establish that the practice is lawful.

Recommendation: Do not use Townhall to collect real resident personal data until the consent, notice, purpose, retention and erasure design has received a proper privacy/legal review.

### 4.2 RajatSir

The privacy notice is unusually transparent about its operational limitations: it says deletion is not automated.

That transparency is good, but it does not itself solve the problem.

A statement that data is deleted after 365 days needs an operational process that actually deletes it. A manual process without reliable monitoring creates a foreseeable failure.

Recommendation: Schedule, monitor and evidence retention deletion. Ensure that the privacy notice and Terms accurately reflect what is actually implemented.

### 4.3 DPDP Veridian

A compliance-support product must not confuse workflow completion with legal compliance.

For example:

* Generating a policy is not proof that an organisation follows it.
* Recording consent is not proof that consent was validly obtained.
* Showing an assessment score is not proof that an organisation satisfies the law.
* Marking a task complete is not proof that the real-world action occurred.

Recommendation: Product wording should clearly distinguish software assistance, recorded evidence and actual legal compliance.

### 4.4 Data minimisation and retention across all products

Each product should document:

* What personal data is collected.
* Why each item is required.
* Where it is stored.
* Who can access it.
* How long it is retained.
* How correction and erasure requests work.
* What happens to backups and exports.
* Which service providers receive it.
* Whether data is transferred outside India.
* How security incidents are handled.

A privacy notice should match the actual implementation, not the intended future implementation.

### 5. What to fix first

I recommend this order. It prioritises privacy and data-loss risk before cosmetic improvements.

### Priority 1 — Townhall privacy and erasure

Do not introduce real resident data until the consent and retention approach is reviewed.

* Resolve the hidden/pre-ticked consent issue.
* Decide a defensible retention period.
* Test the retention sweep independently.
* Test names entered after erasure.
* Verify deletion across all relevant data paths.
* Confirm PR 32's branch-promotion path.

### Priority 2 — Vastu photo data-loss risk

* Complete the two independent audits on PR 52.
* Add a falsifiable readings-shape test.
* Test photo persistence and reload.
* Test real phone and pen input.
* Test offline recovery and two-session conflict handling.
* Keep unproven sync functionality disabled.

### Priority 3 — DPDP production controls

* Confirm a recoverable backup.
* Complete migration rehearsal.
* Verify role mailbox configuration.
* Keep the sign-in feature flag OFF until production checks pass.
* Record EXC-003 accurately.
* Obtain explicit owner approval for production changes.

### Priority 4 — Projexa release evidence

* Complete two independent audits on PR 492's exact head.
* Review changed assertions.
* Complete the four guided journeys.
* Obtain owner approval before a live run.
* Keep the Vercel project paused until authorised.

### Priority 5 — Games combined release

* Establish the combined merge SHA.
* Run checks on the combined release candidate.
* Obtain two independent audits on that exact candidate.
* Reconcile all five product versions and deployment records.
* Keep real payment functionality subject to its separate approval and testing.

### Priority 6 — RajatSir operational completion

* Complete one real booking.
* Complete one real sign-in.
* Approve remaining legal wording.
* Schedule and monitor the retention job.
* Add missing auditor IDs and report paths.
* Correct the registry site address.

### 6. What should be cut or postponed to ship safely?

The portfolio does not need every planned feature to be finished before a narrow release. It does need every feature that is included in that release to be safe and accurately described.

| Product | Safe scope to consider | Keep out until proven |
| --- | --- | --- |
| Games | Existing tested game flows with payments disabled unless separately approved | New combined release features not audited on the final merge |
| Townhall | Marketing/demo environment using synthetic data | Real resident data, indefinite retention and unproven erasure |
| DPDP Veridian | Existing verified functionality with new sign-in disabled | Production sign-in and unapproved migrations |
| Projexa | Staging/demo environment with controlled test data | Production customer workflows and unapproved deployment |
| RajatSir | Simple website and free booking only after the real booking journey is verified | Any payment or checkout capability; unscheduled retention promise |
| Vastu Draw | Narrow offline Phase 1 only after photo integrity is proven | Sync, relay and other unverified capabilities |

Do not add more features to these six products until the outstanding release evidence is closed.

The immediate commercial objective should be to release a small, honest, reliable scope—not to make every checklist point appear complete.

### 7. Claims verification summary

| Claim from the review prompt | Verdict | Explanation |
| --- | --- | --- |
| Games PR 69 and 71 are still running | WRONG | Both specified heads now have successful typecheck and each-file checks. |
| Games are ready to ship together | NOT VERIFIED | Combined release SHA and independent audit pair not established. |
| Townhall CI is green | VERIFIED | Two suite check-runs succeeded on PR 32 head. |
| Townhall erasure is solved | NOT VERIFIED | Retention-sweep and all identifying-text paths need independent proof. |
| Townhall is ready for real resident data | NOT VERIFIED | Consent and indefinite-retention decisions remain serious concerns. |
| DPDP PR 51 has not been CI-checked | WRONG | Two checks on the supplied head succeeded. |
| DPDP is ready for production | NOT VERIFIED | Production migration, backup, owner actions and live journey remain. |
| Projexa Offline e2e is still pending | WRONG | The supplied current head has a successful Offline e2e check. |
| Projexa is ready for release | NOT VERIFIED | Audit pair and guided business journeys remain. |
| RajatSir 1.4.3 is live | VERIFIED in registry/live evidence | Deployment, rollback and live HTTP checks are recorded. |
| RajatSir has two audit PASS records | VERIFIED | Two PASS entries are present, though auditor IDs/report paths are missing. |
| RajatSir has completed real booking and sign-in | NOT VERIFIED | The prompt says these have not been done. |
| RajatSir 365-day deletion is automated | WRONG | The privacy notice and runbook say it is not automated/scheduled. |
| Vastu PR 52 test and e2e are green | VERIFIED | Both check types succeeded on the supplied head. |
| Vastu Phase 1 is proven | NOT VERIFIED | Independent audit pair and real-device/data-loss evidence remain open. |
| Six products are PROVEN | VERIFIED as zero | The registry's four-state model and progress report both record zero proven. |

### 8. What I could not verify

To avoid overstating this audit, the following were not established:

* I did not perform a real customer journey on any of the six products.
* I did not sign in, create accounts, submit bookings or transact.
* I did not inspect private databases or production secrets.
* I did not independently execute the product test suites locally; the CI conclusions above are from GitHub check-run records.
* I did not establish that all production deployments match the current repository heads.
* I did not establish two independent PASS audit reports on the exact current heads for Games, Townhall, DPDP, Projexa or Vastu.
* RajatSir has two recorded PASS entries, but their auditor IDs and report paths are absent from the records checked.
* I did not establish the legal validity of the Townhall consent or retention design.
* I did not establish that RajatSir's retention job is scheduled or running.
* I could not retrieve Vastu files through the `master` ref; the repository uses a different current branch. I have not claimed to have inspected every source file at PR 52.
* I did not make any changes to GitHub or the ops-register.

These limitations are why the report distinguishes verified CI and registry facts from unverified production claims.

### 9. Final recommendation to the owner

My recommendation is to stop expanding the scope of the six products temporarily.

The portfolio has reached a stage where more building is less valuable than closing the release evidence.

The best next sequence is:

* Resolve Townhall privacy and Vastu data integrity risks.
* Complete DPDP owner-controlled production preparation.
* Finish Projexa's independent audit and guided journeys.
* Establish the Games combined release and exact-head audits.
* Complete RajatSir's real booking/sign-in and retention operation.

RajatSir is currently the closest to a narrowly scoped commercial release, subject to the real journey, owner wording and retention controls. Games is a strong next engineering candidate because its two specified PR heads now have successful CI. Neither should be described as fully proven until the missing evidence is recorded.

Final portfolio decision: 0 of 6 PROVEN. No evidence in this review justifies declaring all six commercially ready.

The release coordinator should preserve this distinction in NOW.md, the product checklists and all future progress reports.

End of independent review.

GitHub reply-file status: Not written by this reviewer. This report must be pasted into `portfolio/CHATGPT-REVIEW-3-REPLY-2026-12-15.md` by the owner or release coordinator. No repository changes were made.

### 3. What this means in practical terms

The most important message is that the portfolio is progressing, but the remaining work is not simply "more coding":

* Townhall: privacy and erasure safety.
* Vastu: preventing loss of customer drawings and photos.
* DPDP: production configuration and owner-controlled migration.
* Projexa: proving actual business workflows.
* Games: auditing the combined release, not just individual PRs.
* RajatSir: proving real booking/sign-in and operating retention deletion.

I would not ask Claude to start another broad feature-building cycle yet. I would ask it to close these specific release blockers and update the evidence register.

One important correction: this is the complete report in chat, not a report committed to GitHub.
