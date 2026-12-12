# P07 next actions (12 Dec 2026, after 0.2.7 live)

## Verified count of the 100-step list
- Unchanged. DPDP 8 YES / 6 NO / 64 LATER / 22 OWNER (coordinator plan section 39, source REL-DPDP-100 in the side-session notes folder). No LATER step can be marked YES without the console. Business-rule drafts (projects/P07/business-rules/) are supporting records, not steps. No step was re-scored in this pass.

## Owner-only items inside the LATER list (do not do without the owner)
- Real low-value payment test (step 64), Razorpay payee (step 50), payment ledger reconciliation with real records (62), backup and restore test (73), support address and first-customer steps (72, 95), retention period (67), error and uptime watch owner (94), marketing copy review (97), accessibility and load tests (79, 80), public-doc wording (66).

## Console build plan (the owner wants all 100 steps)
Ground rules for every module: branch in FChecklist/veridian-dpdp; tests in CI; two audits PASS on the exact head; rollback id recorded first; deploy only by dispatch; any database migration is an owner step (live DB write). Private repo (DEC-P07-002).

Order (by dependency):
1. **Console sign-in** (LATER steps 1-12). Use the existing magic-link route (supabase/functions/dpdp-auth-send-email). Add: one sign-in link on every public entry; same console after sign-in; sign-out ends the session; expired session returns to sign-in; server role check on every route; rate limit on repeated sign-ins; cross-account test. Tests: e2e sign-in flow in CI (mock mode), server unit tests for role checks. Who: builder session writes; auditor A and B audit; owner runs one real sign-in walk (step 11 phone).
2. **Notice module** (13-17), then **Consent** (18-22), **Data requests** (23-26), **Grievance** (27-30), **Breach register** (31-34), **Children's consent** (35-38), **Retention and erasure** (39-42, plus step 68 deletion), **Audit evidence** (43-46). One module per branch, in this order: each reuses the console shell from step 1 and the same test pattern. Per module tests: reachable from the menu (e2e), uses the console identity (e2e), main journey (e2e), server rejects bad input (unit), write checks permission (unit).
3. **Money flow** (47-63): last, because it needs Moneypenny credits and Razorpay. Build the credit balance and order screens with payments OFF first. Real payments only after owner approval and a test-mode run. Owner decides the payee rule.
4. **User guide** (96): after the console works; written from the live screens, checked by owner.
5. **Step 12 wiring doc**: written with step 1.

Plan hygiene: after each module, update CL-DPDP and the 100-step file with evidence; no YES without a test id or live check.

## Starting the first module
Console sign-in (step 1-12) is the first build. It is not started in this pass: it needs the console shell and an auth design decision (role model, login provider) that the owner has not confirmed (see business-rules/AUTH-RULES.md, items 13, 14, 18). The branch name when started: feat/p07-console-signin-2026-12-XX.
