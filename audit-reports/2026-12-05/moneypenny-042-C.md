# Audit C: Moneypenny 0.4.2 (head 393e466)

Clone: C:/ct/aud-mnp042-C/repo (from C:/ct/mnp-ret365). No code edited, no commit, push, deploy or wrangler run.

| step | command | expected | actual | PASS/FAIL |
|---|---|---|---|---|
| 1 | git clone C:/ct/mnp-ret365 ... && git checkout 393e466 | HEAD is 393e466 | HEAD is 393e46673c5c21f9499eb4b63cc7e6a873585f44 | PASS |
| 2 | git merge-base --is-ancestor ead9d52 393e466 | YES | YES | PASS |
| 3 | git merge-base --is-ancestor 2df3c7b 393e466 | YES | YES | PASS |
| 4 | grep -n "workers_dev" wrangler.toml | exactly one line, value true | Two lines match: line 5 is a comment that contains the text "workers_dev MUST stay true"; line 9 is `workers_dev = true`. The assignment is correct (value true), but the output is not exactly one line. | FAIL (strict; the assignment itself is correct) |
| 5 | grep -n "routes\|route" wrangler.toml | custom domain still present | line 12: `pattern = "moneypenny.corporatetambola.com"` under `[[routes]]` | PASS |
| 6 | free RAM check, npm ci, node --test --test-concurrency=1 "test/*.test.js" | fail 0 | Free RAM 0.76 GB (above 0.4 threshold, no wait needed). `npm ci` FAILED: no package-lock.json at this head (npm error, see npm-cache log). Tests run without node_modules: tests 408, pass 408, fail 0. | PASS (npm ci failure noted; tests ran fine) |
| 7 | MNP_DB=do node --test --test-concurrency=1 "test/*.test.js" | fail 0 | tests 408, pass 408, fail 0 | PASS |
| 8 | git checkout 2df3c7b -- src; run RX6 file (test/returned-expiry.test.js; found via grep -rl RX6 test); then git checkout 393e466 -- src and rerun | old src: FAIL; current src: PASS | Old src: `✖ RX6 a lot is usable through its last millisecond 23:59:59.999 IST and gone 1 ms later (inclusive end)`. Restored 393e466 src: `✔ RX6 ...` PASS. Source folder used: `src` (git checkout of the whole src tree). | PASS |
| 9 | grep -rn "30" docs/OWNER-DECISIONS.md README.md \| grep -i day | no rule that returned credit keeps a 30-day floor | docs/OWNER-DECISIONS.md does not exist at this head. README.md has no matching line. Other 30-day lines found, none about returned credit: CHANGELOG.md:15 (describes the fix that removed the 30-day line), CHANGELOG.md:44 and docs/INVOICE-API.md:99 (invoice view links, not returned credit). | PASS |
| 10 | grep -n "expires_at\|returned_lots" openapi.json | both names present | openapi.json is at contract/v1/openapi.json (no root openapi.json). Both names present (expires_at and returned_lots at lines 1771-1772 and others). | PASS |
| 11 | grep -rniE "Ghaziabad\|Rs\.? [0-9]\|I agree" docs README.md CHANGELOG.md | none | Five matches, all false positives: docs/GO-LIVE-PAID-PATH.md lines 18, 35, 91, 95 contain "answers 400/401/503/200", which the case-insensitive "Rs [0-9]" pattern matches inside "answers". No Ghaziabad, no "I agree". | PASS |
| 12 | git status --short | clean (after step 8 restore) | empty output (clean) | PASS |

Notes for the boss:
- Step 4 is a strict-wording FAIL. The shipped wrangler.toml is correct (line 9 `workers_dev = true`, one assignment). The comment at line 5 is the only extra match. Decide whether to accept the assignment as the intended check.
- Step 6: npm ci cannot run at this head (no package-lock.json). The test suite does not need node_modules, so the test result stands.
- Step 7: MNP_DB=do gave the same 408/408 result as the default run. This report does not show that MNP_DB changes which tests run.

AUDIT: FAIL 4

## Addendum, 5 Dec 2026 17:23 IST (BOSS, new session) - step 4 re-run with corrected closed check
- Check: `grep -n "^workers_dev" wrangler.toml` at head 393e46673c5c21f9499eb4b63cc7e6a873585f44 (C:\ct\mnp-ret365, equals origin/mnp-returned-credit-365).
- Expected: exactly one line, `workers_dev = true`. Output: `9:workers_dev = true`. PASS.
- The original FAIL was a brief error (the comment on line 5 also mentioned workers_dev). Every other step was already PASS.

AUDIT: PASS (C, after step-4 re-run). Head audited: 393e46673c5c21f9499eb4b63cc7e6a873585f44
