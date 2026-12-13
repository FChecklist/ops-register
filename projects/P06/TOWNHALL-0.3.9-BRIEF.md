# Townhall app 0.3.9: build brief for a fresh session

Project P06 (Townhall), repo FChecklist/townhall-records. Written 13 Dec 2026 from the coordinator's decisions and the audit A and B reports on f322529.

## 1. Start point

- Branch fix/townhall-089 at 3c73535d2a0a170c968c8cc47ae5ef4189c0d06e, built off f322529. It holds the option A masking (apps/api/src/public-mask.ts, the three routes in apps/api/src/handler.ts, the constant-time INTERNAL_SECRET check, apps/api/test/public-log-mask.test.ts). CI is RED on four files (see section 3).
- Do not start from f322529 alone; start from 3c73535 and keep what is right.

## 2. Decision addendum (binding)

- DEC-P06-001: public views masked; the signed log left untouched (no re-seal).
- DEC-P06-018 (ops-register PR 210): option A. Officials' names masked on output on GET /api/events/:id/log, GET /api/r/:id (page, including the embedded aoa-data) and GET /api/r/:id/data. Supersedes the public-log part of DEC-P06-003.
- Verification (coordinator decision, 13 Dec): do NOT weaken verification.
  1. The sealed report bytes and the stored chain stay exactly as sealed. Nothing is re-sealed.
  2. The sealed file is verified against its ORIGINAL bytes. The authenticated staff or organizer download route serves the original sealed file. Tests for "the untouched download verifies" fetch that authenticated original, not the public masked page.
  3. The public verify page still says "The record is intact" for events with officials, computed SERVER-SIDE over the raw stored chain and the sealed digest (internal data, never shown). It shows only the result and masked names. The page says: names are shown masked; the signed record keeps the original; to check the sealed file itself, use the original file the organizer holds.
  4. The PUBLIC report page and aoa-data stay masked. Do not serve masked bytes as if they were the sealed report. Where the public page offers a download or a file hash, label it as the public masked view, not the sealed file, or remove any claim that it equals the sealed digest.
- Wording: the public notice text and the verify-page sentences are owner-approval wording. Use the plain text in DEC-P06-018 and flag each new sentence for owner approval. Do not invent legal text.

## 3. The four failing tests (CI run 49096142188 on 3c73535)

Classify each as 1, 2, 3 or 4 (the numbers match section 2):
- apps/api/test/security.test.ts or e2e.test.ts ("a whole event through the API": sealed report that verifies) -> 1 and 2: assert the authenticated original verifies; the public page is checked only for the masked view and the server-side result.
- "a whole meeting, end to end" (verification step) -> 2: the server-side result is "intact" with masked names shown.
- "append-only database and tamper evidence: TAMPER with the downloaded report -> flagged; the untouched download verifies; the live page verifies too" -> 2 for the live page (server-side result); 1 for the untouched download (the original file verifies); the tamper check runs on the original file.
- "verify page checks a closed event by code" (ui.test.ts ~98 expects "The record is intact") -> 2: the public page shows the server-side result and masked names.
If a test cannot be satisfied without exposing raw names publicly, rewrite it to assert the honest new behaviour and list it. Never make a test pass by exposing names.

## 4. Audit A and B items to fix (file:line from the audit reports; re-check before editing)

- Names on public routes: /log and /api/r/:id/data are masked (done in 3c73535); extend the public scanner or document why serve-time masking covers it. officials-release.test.ts must cover /log and /api/r/:id/data.
- Scanner bypass: packages/engine/src/masking.ts:59 skips an e-mail preceded by "*": "Contact *a@b.com" passes. Fix the skip.
- Fail closed on missing secrets: PEPPER (core.ts:76 interpolates env.PEPPER, so a missing pepper becomes the string "undefined"); MASTER_SECRET and SIGNING_KEY have no presence check (handler.ts:30, core.ts:72). Return 503 on every route that needs them when any of PEPPER, MASTER_SECRET, SIGNING_KEY or INTERNAL_SECRET is missing. Test each.
- No plaintext outbox in production: with no RESEND_API_KEY, sendMail falls back to OutboxMailer (core.ts:142), which stores the 6-digit code in plaintext in mail_outbox (core.ts:116-124), and the route still answers sent:true (handler.ts:312-318). Production must fail closed: neutral error, store nothing. Keep the outbox mailer for tests only.
- Plaintext personal data: handshakes.attendee_name and voter_token are stored plaintext (migrations/0005_handshake_paper.sql lines 8-9). Hash the token; encrypt the name under the subject key or document the choice (owner).
- Payments order: the Razorpay webhook recordAttempt writes paid before the amount check (payments.ts); verify marks paid without comparing the amount (handler.ts:729-737). Fix the order and compare the amount before marking paid.
- Super console lock: super request and verify share one per-IP limit of 6 per 10 minutes, and each new request voids the old code and resets tries (handler.ts:1466-1473). Add a per-target lock.
- Reconcile: writes no log entry and hard-codes mode test (about handler.ts:1500). Write a log entry; do not hard-code the mode.
- Constant-time compares: webhook and pay-link MAC and INTERNAL_SECRET compares use !== (handler.ts:944, 579, 1080, 1508). Use sameSecret (apps/api/src/public-mask.ts) or an equivalent.
- Person ids on public JSON (M1): remove internal person ids from public JSON only if no client depends on them; otherwise list which client.
- Migrations: add 0011 with the missing indexes: payment_refund(rzp_payment_id), payments(at_ms), privacy_requests(event_id, subject_ref). Check the table and column names in the migration files first.
- Documented, accepted (no change): M2 (the DROP TRIGGER in 0009 recreated with a superset; fails loudly without 0004); M3 (key_hash in docs/payments/0013, not in the migration run); M4 (Turnstile off until keys exist).

## 5. Definition of done

- CI green on the new head (test.yml), all tests passing.
- New or updated tests for every route touched (the three log routes, the verify page, the missing-secret 503s, the mail fail-closed, the payment order, the per-target lock, the constant-time compares, the scanner bypass).
- Version 0.3.9 in apps/api/public/version.json and release.json; CHANGELOG 0.3.9 entry listing each item.
- Two audits PASS on the exact head (coordinator runs them).
- Coordinator diff check, then the owner's go.

## 6. Rules

- Never deploy. Never apply a migration (0011 is written, not run).
- No secrets, no secret values, no key hashes in any file or message.
- Owner-approval wording is flagged in the CHANGELOG and the brief, not invented.
- Commit only to the 0.3.9 branch; no pushes to main or the default branch.
- GitHub is flaky; use gh api; CI is the only test runner (disk is almost full).
