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

## Flowchart gaps, product 3. DPDP (decided 12 Dec 2026, source portfolio/FLOWCHART-GAPS-2026-12-12.csv)
Decision key: CLOSED = evidence now; TRACKED = already in a checklist step, PR or the console plan; NEW = done here or next; OWNER = owner row in BLOCKERS.md.

| Box | Severity | Decision | Evidence or step id | Owner needed |
|---|---|---|---|---|
| D03 | Critical | NEW, done: PR #11 labels trial pack and online payment not yet available (wording only) | feat/p07-pricing-not-yet-2026-12-12; pricing page | Yes: review wording, release gate |
| D08 | Critical | TRACKED | Console plan steps 1-12; PR #10 rules | Yes: sign-in decided (DEC-P07-003); UI later |
| D09 | Critical | TRACKED | Console plan steps 13-46 | No (build) |
| D10 | Critical | TRACKED | Console plan steps 7-9; roles rules in PR #10 | No (build) |
| D11 | Critical | TRACKED | Step 68 (deletion); console plan phase 2 | Yes: deletion test approval |
| D13 | Critical | TRACKED | Steps 47-50 (money phase 3) | Yes: payee and price rule |
| D14 | Critical | TRACKED | Steps 52-53 | Yes: real payment test |
| D15 | Critical | TRACKED | Step 54 | Yes: real payment test |
| D19 | Critical | OWNER | Step 67 | Yes: retention period |
| D21 | Critical | NEW, scanned: personal address in 4 tracked files (db migration 0658, OPERATIONS.md, workers README and wrangler.toml); owner kept it for now (plan section 26) | scan on main 9d51a5e | Yes: replacement address decision |
| R07 | Critical | CLOSED for 5fbc0a5: Audit A and B PASS | projects/P07/CURRENT_STATUS.md; side-session notes p07-audits | No |
| R08 | Critical | CLOSED for 5fbc0a5: Audit A had no major finding (minors only, listed in notes) | notes p07-audits-0c0b0aa.md | No |
| D07 | Major | OWNER | Step 72 | Yes: support address and receipt test |
| D16 | Major | TRACKED | Steps 59-60 | Yes: invoice test with real payment |
| D20 | Major | NEW, scanned: 0 secret-pattern files on main (9d51a5e); owner confirms the placeholder anon value in CI | scan on main | Yes: one-line confirm |
| R01 | Major | CLOSED for 5fbc0a5: CI 942 pass / 0 fail | CI run 48934501526 | No |
| R12 | Major | CLOSED: live /version.json = 0.2.7 | live check 12 Dec | No |
| R14 | Major | CLOSED: rollback 1b057898 recorded before deploy | registry commit 77c0b05 | No |
| R15 | Major | NEW, command written: projects/P07/ROLLBACK.md; trying it on live is OWNER | ROLLBACK.md | Yes: tries it once |
| R17 | Major | CLOSED: main = 9d51a5e (PR 9 merged) | registry PR 68 | No |
| R19 | Major | OWNER | Name the watcher | Yes: name |
| D26 | Minor | CLOSED: page and mail marks live in 0.2.7 (checked on home page 12 Dec) | live check | No |
| R20 | Minor | NEW, done: projects/P07/SUPPORT-STEPS.md | file | Yes: approve text before first customer |

Out of scope for the product here: none. Every DPDP row has a decision.

## Module 1 follow-ups (from audit A minors, 924c1d8; none blocks merge)
1. Refuse a link whose `used` value is not an explicit false (console-auth.ts:53 fails open on missing values).
2. Owner decision: lock extension. Repeated failures during a lock keep extending it, so an attacker can keep a victim's address locked. Choose: keep (current), or cap the extension.
3. Owner decision: e-mail normalisation. Plus-tags (a+1@x) get separate rate-limit buckets; choose to strip +tags or accept.
4. Audit line: coerce kind and actor safely; reject non-string or unbounded values before logging (console-auth.ts:99-100).
5. Add the missing edge tests listed by audit A (link at exactly 15 minutes, NaN lists, burst spread over 14 minutes, trickle, second burst after lock).
6. Server pieces for module 1 part 2: atomic single-use update, failure log, roles lookup on every write.

## 0.2.8 minors (live 12 Dec 2026, deploy 48949975949; none blocks the release)
1. CHANGELOG: add bullets for the firm and institution hero labels, the pricing meta descriptions and the version bump (DEC-P07-007 cited). Next product release.
2. Pricing plan table rows (public/pricing/index.html lines 51 and 53) are unlabelled; line 58 still says "We issue a receipt for every payment". Label the rows; reword line 58 for the not-live state.
3. Partner pages (partner/index.html 171-185; partner/terms/index.html 181-197), llms-full.txt 223-232 and 295-320, llms.txt 25: present-tense commission on confirmed payments. Not exempt; check with the owner whether it is legal text or product text.
4. shipping/index.html line 47 ("after we have your order or payment confirmation"): payment-live wording.
5. KNOWLEDGE-MAP.md still says 0.1.0 (the CHANGELOG rule needs it updated in the same PR).
6. Pricing page line 39 says "Version 1.0 · Effective 1 October 2026"; owner's lawyer handles that line (OPERATIONS.md).

## Console sign-in: requirements the real server (database and HTTP layer) must meet (from audits of 8fee88b, 12 Dec 2026)
The service in dpdp-app/src/lib/console-signin-service.ts is pure logic against an injected store. These are NOT done yet and must be done before any route is switched on:
1. Rate limit: claimRequestSlot must be one statement under a per-key lock or advisory lock, or use a counter row with a conditional update, or SERIALIZABLE. "INSERT ... WHERE count < 5" alone can exceed the limit under READ COMMITTED.
2. Single use: markUsedIfUnused as one UPDATE ... WHERE used = false RETURNING (Postgres). Test it against a real database in CI, not only the in-memory store.
3. Address check: move from a blacklist to an ASCII allowlist (RFC 5321 local-part characters and a hostname pattern). Refuse "-" at the start of the local part, domain literals, and invisible or bidi characters.
4. Global limits: per-address limits alone let anyone mail many third parties and let anyone use up a victim's slots. Add per-IP and global limits at the HTTP layer.
5. Unknown tokens: count or throttle guesses at the HTTP layer; confirm the token generator is a CSPRNG with enough entropy.
6. Mailbox aliasing: Gmail dots, googlemail.com and provider sub-addressing still give separate buckets. Owner decision whether to extend DEC-P07-005.
7. Failure handling: a failed send must not leave a live spent-slot or orphan link without an audit line; audit the sent event before returning; distinguish refusal reasons in the audit kind.
8. Re-used or pre-fetched links: refusals of already-used links count as failures today; owner decision whether a used link should count.
9. Production hash: a real one-way hash with domain separation for token hashes and audit actors (not the same function). Keyed hash for actors is preferred.
10. Who may receive a link: confirm the address belongs to a registered console user (this service sends to any valid address).

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P07-A: PRs 43 and 44 (sign-in mail sender and wiring) fixed after audits; re-audit then merge; flag stays OFF.
- P07-B: owner: sign-in wording approval, recipient list source (D3), the service-role connection secret in the dashboard, replace the personal backup mailbox with a role mailbox.
- P07-C: README states public since 13 Dec by owner decision (DEC-PORT-001).
