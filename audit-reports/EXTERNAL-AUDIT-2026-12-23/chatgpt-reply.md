# ChatGPT reply to the audit packet (23 Dec 2026)

Verdict: CONDITIONAL PASS for the proposed methodology. NOT READY for commercial release.
Zero tracker rows proven; 86 AUDITED and 2 DONE are activity, not proof.

Q1 (approach sound?): yes. Sequence: map dependencies, file-by-file table, owner approval, visibility, new repo only after approval, PRs, independent audit PASS and green CI before merge or release.
Added controls requested: baseline (default branch, commit SHA, deployment and database state); dependency classes (runtime, database, API, payment, authentication, shared service); data changes (migrations, history, backups) need separate approval; measurable acceptance test per tracker point; independent verification (builder never sole approver); production reconciliation (deployed behaviour, not merged code).
Visibility changes treated separately from code changes. Investigate the five public-but-described-private repos first. Keep the three unverified private repos as UNVERIFIED (not KEEP or DELETE). Investigate the two unresolved hosts.

Q2 (three most serious live payment risks):
- Risk 1, high: circular dependency between MoneyPenny and IT Services (availability, cascading failure, inconsistent transaction states, unclear ownership of credit finalisation). Console pay core being feature-flagged off does not make the architecture safe. Evidence needed: call graph, API contracts, timeouts, failure handling, transaction-state ownership.
- Risk 2, high: payment-to-credit reconciliation across Razorpay capture, IT Services verification, MoneyPenny credit issue and customer confirmation. A browser success must never count as credited. Evidence needed: idempotency tests, webhook signature validation, duplicate and retry handling, reconciliation records.
- Risk 3, high: credit lifecycle and refunds. Expiry function has no identified caller; refunds do not reduce credits automatically. Evidence needed: lifecycle specification, refund SOP, negative-balance policy, expiry mechanism, audit logs.
Recommendation: no billing migration until these three are independently verified.

Q3 (completion plans):
A. Phase 1 points: (1) baseline and reconcile the 1,455 scope with the 1,528 rows and the 100 DPDP steps (overlap?); (2) classify work (code, cleanup, dependency, security and visibility, documentation, product, infrastructure); (3) repo status KEEP, MERGE, DELETE one by one with owner approval; deletions wait for token scope and documented approval; (4) corrections in approved batches with green CI, tests, audit; (5) close points only with test evidence, commit SHA, reviewer PASS, deployment evidence.
B. UX rules: common design system, not one journey. Owner approves each product wireframe; confirm mobile-first versus laptop-first; implement approved flows only, behind feature flags where possible; test validation and error states; independent UX and functional audit; owner acceptance before release. Missing: screen inventory, role permissions, wireframes, acceptance criteria.
C. Billing split as a separate programme: document current architecture; owner approves service boundaries (payment, order verification, credits, refunds, invoices); design migration with backward compatibility and reconciliation; build isolated implementation; test in controlled conditions (duplicates, failures, retries, refunds, reconciliation); controlled production introduction only with explicit owner activation; remove old dependencies only after no consumers remain. Never remove or change the live payment runtime just because the replacement passes CI.

Q4 (evidence before any product goes live): scope approval; repository, branch and exact commit SHA; dependency verification; independent reviewer PASS on the exact commit; green CI and regression tests; functional evidence of critical journeys; data protection review (DPDP releases also need legal or compliance review); database safety (migration validation, backup, restore test); payment safety tests for payment releases; deployment readiness (environment, flags, monitoring); rollback readiness; production verification (smoke tests, server-side confirmation, logs); owner release authorisation of the exact commit; post-release observation before DONE.

Final: commercial release HOLD. Three gates: G1 engineering (green CI, implementation complete); G2 independent audit (ChatGPT asked for two PASS audits against the exact commit; the owner's standing rule is one independent PASS, so this needs an owner decision); G3 commercial release (owner approval, rollback readiness, live verification).
Open portfolio decisions: resolve 1,455 versus 1,528 and the DPDP overlap; resolve the 3 unverified private repos, 5 visibility discrepancies and 2 hosts; define proof for AUDITED, DONE and PARKED.
Principle: no owner approval, no irreversible change; no independent PASS, no merge; no production evidence, no DONE. Treat 24 hours as a planning aspiration, not a release commitment.
