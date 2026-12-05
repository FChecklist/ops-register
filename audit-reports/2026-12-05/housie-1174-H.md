# Housie (Corporate Tambola) 1.17.4 - independent audit H

- Repo FChecklist/corporate-tambola, branch housie-1.17.4-occasions, head **f90f104c2b93367d5e1cb092e4f4a46b26550e8c** (fix round 6 on top of 04c260f). `git ls-remote` on the partner confirms the branch is at f90f104.
- Live 1.17.3: **3a9d3d071503471178c4e07686791170fadfbee0** (HEAD of the deploy folder b-chold\repo, read only; releases.csv: "PR50 merge e34503f (head 3a9d3d0)"). Audit F used 525e9c4 (origin/master); `git diff 3a9d3d0 525e9c4` = CHANGELOG.md only, so the code is identical.
- Auditor: independent (not the builder, not auditors A-G). Sonnet, medium.
- Where:
  - Code reading on this laptop in a detached worktree C:\ct\aud-hou-h (from C:\ct\h1174).
  - Tests on the partner laptop in a new folder C:\work\g3\aud-hou-H, cloned from aud-hou-F (read only). GitHub fetch via the proxy failed ("Proxy CONNECT aborted"), so f90f104 was brought over as a git bundle from this laptop. The object hash is the same.
  - `bun install` ran there (16 packages). bun 1.4.4, `--isolate`, one file at a time.
  - Live source: `git archive 3a9d3d0` was extracted into aud-hou-H\zz-live, with its own `bun install`. A worktree was not possible because the aud-hou-F clone lacks one old CHANGELOG blob.
- Nothing was committed, pushed or deployed in the product repo. No Vercel. aud-hou-H tracked files are clean. The untracked zz-live/ and zz-*.log files are left in my own folder (no folders deleted).

## Verdict
- F1 is fixed. The round 6 diff is wording and notes only, with no behaviour change. All requested guards and tests are green.
- game-id-payment fails the same way on live 1.17.3, so it is **PRE-EXISTING**.
- One Low finding (H1). No High and no Medium findings.

## Check 1: `git diff 04c260f f90f104` (1 commit, 8 files, +14/-11)

| File | Change | Behaviour? |
|---|---|---|
| apps/web/public/zc.js:66 | PAY_TRY string only | no |
| apps/web/public/pack/zc-flow.js:766 | PAY_TRY string only | no |
| apps/web/public/pay.js:38 | PAY_TRY string only | no |
| apps/web/test/console-cancel-move-zc-1-17-4.test.ts | TRY constant and 3 waitFor regexes now use the new text | test expectations only |
| apps/web/test/pay-signin-console-1-17-4.test.ts | 1 waitFor regex | test only |
| apps/web/test/zc-flow-console-round4-1-17-4.test.ts | TRY constant | test only |
| CHANGELOG.md, docs/KNOWLEDGE/20-RELEASE-1.17.4.md | E8 text and the "fix round 6" note | docs |

- No logic, flag, price, seller or brand change. The lines around each PAY_TRY constant (payUnknown, viaCon, readStatus) are byte-identical.
- F1 is fixed.
  - `git grep -n "We are still checking"` at f90f104 returns 0 lines.
  - The new line is third person and gentle: "The system is still checking how this game is paid. Please try again in a moment."

## Check 2: tests at f90f104 (partner, one file at a time)

| File | Pass | Fail |
|---|---|---|
| apps/edge/test/customer-strings.test.ts (guard) | 184 | 0 (F saw 181/3 at 04c260f) |
| apps/edge/test/no-erase-words.test.ts (guard) | 202 | 0 |
| apps/web/test/wording-guard.test.ts | 16 | 0 |
| apps/edge/test/release-1-11-2.test.ts (release test; there is no release-1-17-4 file) | 15 | 0 |
| apps/edge/test/releases.test.ts | 2 | 0 |
| apps/edge/test/console-cancel-credit-1-17-4.test.ts | 5 | 0 |
| apps/web/test/pay-via-console-zc-1-17-4.test.ts | 11 | 0 |
| apps/web/test/console-cancel-move-zc-1-17-4.test.ts (changed) | 7 | 0 |
| apps/web/test/pay-signin-console-1-17-4.test.ts (changed) | 4 | 0 |
| apps/web/test/zc-flow-console-round4-1-17-4.test.ts (changed) | 7 | 0 |
| apps/edge/test/game-id-payment.test.ts | 3 | 1 (see check 3) |

The builder's falsify step (putting the old "We..." line back in pay.js turns customer-strings red) was not repeated. The guard's 181/3 at 04c260f against 184/0 at f90f104 already shows it reacts to this exact line.

## Check 3: game-id-payment, "owner's private price" (expected 200, received 400)
- **At f90f104:** 3 pass, 1 fail. game-id-payment.test.ts:52 expected 200 and received 400.
- **At live 3a9d3d0:** 3 pass, 1 fail. The same test fails at the same line, also expected 200 and received 400.
- The test file is identical between 3a9d3d0 and f90f104 (`git diff --stat` is empty).
- **Verdict: PRE-EXISTING.** This is not a 1.17.4 regression, and 1.17.4 does not change what customers get here.
  - The failing step is `POST /api/owner/price` with amount -2871 (an owner/platform-only call, header x-organizer plat), so organizers are not affected.
  - Likely cause: the fixture assumes an old base price (see the three-cups pricing change). This was not investigated further.
  - Recommend a separate ticket to fix the fixture. It does not block 1.17.4.

## Check 4: wording on changed lines
- Added lines (`git diff -U0 04c260f f90f104`, + lines):
  - `\b(we|our|us)\b`: 0 hits.
  - `\bRs\b`: 0 hits.
  - Address words (Ghaziabad|Indirapuram|201014|Uttar Pradesh|Shipra): 0 hits.
- Refund sentence: "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day."
  - It appears 8 times under apps/ at both 04c260f and f90f104.
  - No line that contains it was touched, so it is unchanged.

## Findings
- **H1 (Low): pack/MANIFEST.json hash for zc-flow.js is now stale, and the builder's note about it is wrong.**
  - MANIFEST lists `zc-flow.js: 09cd4827...`. That is exactly the sha256 of the 04c260f blob (LF), as audit F found.
  - The f90f104 blob is `670c52eb...`, so round 6 made the hash stale.
  - The round-6 report says it "did not match at 04c260f either". That is incorrect: it matched in LF. A CRLF checkout likely made it look different.
  - Nothing in the repo checks this hash at test or run time (console-bridge checks a different MANIFEST), so there is no customer effect.
  - It matters for the next console vendor-pack run. Refresh the hash, or bring zc-flow.js into packages/game-pack, before that run.
- **Note (not a finding):** game-id-payment is pre-existing (check 3). Fix the fixture in a later release.

AUDIT: PASS Head audited: f90f104c2b93367d5e1cb092e4f4a46b26550e8c
