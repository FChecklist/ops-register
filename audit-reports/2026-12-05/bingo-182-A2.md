# Corporate Bingo 1.8.2 - independent re-audit A2 (5 Dec 2026)

- Auditor: Claude Sonnet 5.5 (medium), did not build it. Audit only: no product commit, push, merge or deploy.
- PR: https://github.com/FChecklist/corporate-bingo/pull/21, new head 432faccdf9b9c4400500251e404cf57f0545ea2f (previous 55a2a69, audit A FAIL M1).
- Code read in worktree C:\ct\aud-bingo182-a2. Tests on the partner, fresh clone C:\work\g3\aud-bingo182-A2 (proxy 3128), real `bun install --frozen-lockfile`, `bun test --isolate`, one file at a time.

## Checks
| # | Check | Result |
|---|---|---|
| 1 | Diff 55a2a69..432facc scope | PASS. 11 files: brand.ts (TERMS_VERSION + PREVIOUS_TERMS_VERSIONS), consent-text.json version, consent.ts hasConsent query, consent.js version, terms.html (meta/og/twitter description, data-version, version line only; body text identical), game-core documents.ts TERMS_VERSION/TERMS_DATE, 5 test files. No other product logic. |
| 2 | Version everywhere 2026-12-05 | PASS. brand.ts, consent-text.json, consent.js, terms.html (data-version + "Version 2026-12-05, 5 December 2026" + 3 meta lines), game-core documents.ts. Grep: no "2026-11-01" left except PREVIOUS_TERMS_VERSIONS and its test. |
| 3 | Old 2026-11-01 consents | PASS. hasConsent (K5 co-host gate) accepts current OR PREVIOUS_TERMS_VERSIONS; an unknown version is still refused. organizer_terms is write-only (no gate reads its version). consentMissing (consent.ts:40) checks only the version sent with the current request, not stored records; a browser on stale consent.js gets "press again" once, and zsw.js v34 (bumped in this PR) re-caches consent.js. |
| 4 | Falsify (partner) | PASS. TERMS_VERSION reverted to 2026-11-01 -> terms.test 10 pass / 4 fail incl. the new M1 test. PREVIOUS_TERMS_VERSIONS emptied -> consent.test 23/1 fail (new M1 test). Restored with git checkout -> 14/0 and 24/0; tree clean. |
| 5 | Re-run, one file at a time | terms 14/0, consent 24/0, account 8/0, branding 34/0, web consent-pages 5/0, wording-guard 12/0, wording-1-5-2 3/0, pay 58/0, pay-via-console 10/0, edge console-only-1-8-2 20/0, web console-only-1-8-2 7/0, cancel 29/0, credit 29/0, console-pay-off 1/0, paylink 19/0, paypages 5/0. |
| 6 | No regression from audit A | PASS. Same counts as audit A on every shared file; only additions (new M1 tests). |

## Findings
- M1 from audit A: CLOSED.
- L6 (Low, cosmetic): apps/edge/test/consent.test.ts new test has a stray shell-filter path ("...snip.exe run --") pasted into a code comment. No effect on behaviour; tidy next round.
- L1-L5 from audit A unchanged (tracking only).

AUDIT: PASS Head audited: 432faccdf9b9c4400500251e404cf57f0545ea2f
