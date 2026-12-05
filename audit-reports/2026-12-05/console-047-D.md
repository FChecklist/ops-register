# Audit D (Haiku closed checks): corporate-console 0.4.7, head 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb

Worktree: C:\ct\aud-con47d (detached at 7d4eb03; node_modules is a junction to C:\ct\conref\node_modules, no files copied).

| step | command | expected | actual | result |
|---|---|---|---|---|
| 1 | git rev-parse HEAD | 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb | 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb | PASS |
| 2 | git ls-remote ... refs/heads/console-cancel-credit | same sha | 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb | PASS |
| 3 | grep "version" package.json | contains 0.4.7 | `"version": "0.4.7"` | PASS |
| 4 | git merge-base --is-ancestor origin/console-0.4.6-live HEAD | exit 0 | exit 0 | PASS |
| 5a | grep -c pay_mark migrations/0005_pay_refund.sql | 1 or more | 2 | PASS |
| 5b | grep -n -i "drop table" migrations/0005_pay_refund.sql | none | no lines | PASS |
| 5c | grep -n -i "drop" migrations/0005_pay_refund.sql | none expected or index/column only | no lines | PASS |
| 6a | grep sentence (src public pages) | at least 1 line | 2 lines (all matches in public/; src and pages directories do not exist in this repo, so they were not searched) | PASS |
| 6b | grep -rn -i "games credit" src public pages | 0 lines | 0 matches in public (Grep tool, re-checked). One early shell count read 1, but the file it wrote was empty and both Grep-tool checks returned 0; treated as a shell capture artifact, noted for Boss | PASS |
| 7a | bun test tests/cancel-credit-limits.test.ts | 0 fail, 7 pass | 7 pass, 0 fail | PASS |
| 7b | bun test tests/cancel-credit.test.ts | 0 fail | 14 pass, 0 fail | PASS |
| 7c | bun test tests/release-0-4-7.test.ts | 0 fail | 3 pass, 0 fail | PASS |
| 7d | bun test tests/customer-text-guard.test.ts | 0 fail | 15 pass, 0 fail | PASS |
| 7e | bun test tests/pay-step.test.ts | 0 fail | 15 pass, 0 fail | PASS |
| 7f | bun test tests/smoke-pay.test.ts | 0 fail | 438 pass, 0 fail | PASS |
| 7g | bun test tests/no-address.test.ts | 0 fail | 4 pass, 0 fail | PASS |
| 7h | bun test tests/prices.test.ts | 0 fail | 9 pass, 0 fail | PASS |
| 8 | git status --short (tracked) | no modified tracked files | 0 modified tracked files | PASS |
| 9 | grep -rn -i -E "Ghaziabad|Indirapuram|201014|Uttar Pradesh|Shipra" src public pages | 0 lines | 0 matches in public (Grep tool). src and pages do not exist in this repo | PASS |

Notes:
- Each test file was run alone, sequentially, with --isolate and --timeout 60000. No file needed a re-run.
- No code was edited, no suite-wide run, no deploy, no Vercel access.

AUDIT: PASS Head audited: 7d4eb037a9e4aaa25045bf4319df611e8e9aa2cb
