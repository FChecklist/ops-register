# Audit B (Haiku closed checks, partner): Lucky Draw 1.6.2, head c308a5b834e5eeadb9ecc136b36b9c1f02963e92

Scope: CHECK-ONLY. Repo cloned on partner laptop into C:\work\g3\aud-ld162-B\repo, detached at head. Base = live 1.6.1 commit 89bc424913d5dc0385aa76d0bd3ee0bdff42396e (from https://luckydraw.corporatetambola.com/version.json).

Layout learned: wrangler files in apps/cron, apps/edge, pages; customer pages in apps/web/public (index.html, terms.html, _headers); tests in apps/edge/test, apps/web/test, packages/beacon/test, packages/billing/test, packages/shared/test, tools/control-worker (root package.json for apps/web, tools, and root). 174 test files, bun installed in root, apps/edge, packages/beacon, packages/billing, packages/shared.

| Step | Check | Result | Evidence |
|---|---|---|---|
| 1 | HEAD sha | PASS | c308a5b834e5eeadb9ecc136b36b9c1f02963e92 |
| 2 | origin branch luckydraw-1.6.2-console-only | PASS | ls-remote c308a5b834e5eeadb9ecc136b36b9c1f02963e92 |
| 3 | base is ancestor of head | PASS | merge-base --is-ancestor exit 0 |
| 4 | PAY_VIA_CONSOLE in wrangler.toml | PASS | pages/wrangler.toml:29 `PAY_VIA_CONSOLE = "1"` |
| 5 | Razorpay checkout.js in customer pages | PASS | 0 lines in apps/web/public |
| 6 | 1.6.2 in json | PASS | apps/edge/src/releases.json, package.json, version.json all show 1.6.2 |
| 7 | Exact 365-day refund sentence | PASS | CHANGELOG.md:14 and apps/edge/src/ai-facts.ts:17 contain the exact sentence |
| 8 | Address terms (Ghaziabad, Indirapuram, 201014, Uttar Pradesh, Shipra) in customer pages | PASS | 0 lines |
| 9 | Credit wording (credit for 365 days, within 365 days of payment, games credit) in customer pages | NEEDS-BOSS | 1 line: apps/web/public/terms.html:34 matches "within 365 days of payment" in the sentence "A paid game can be moved to any date within 365 days of payment, at no charge." This reads as a reschedule window, not credit wording, but the brief expects 0 lines. Owner or lead to rule. |
| 10 | Tests, one file at a time, first pass then rerun then base | FAIL | 174 files. 164 pass with fail=0 and pass>0. 10 non-clean on first pass; see below. |
| 11 | git status: no modified tracked files | PASS | no tracked changes, 0 untracked |

Step 10 detail (head c308a5b unless stated):

| File | Head (first run / rerun) | Base 89bc424 | Status |
|---|---|---|---|
| apps/edge/test/go-live.test.ts | exit 1, 8 pass 3 fail | same | KNOWN |
| apps/edge/test/owner-test-free.test.ts | exit 1, 1 pass 1 fail | same | KNOWN |
| apps/edge/test/runner-key.test.ts | exit 1, 5 pass 3 fail | same | KNOWN |
| apps/edge/test/testlogins-mode.test.ts | exit 1, 2 pass 2 fail | same | KNOWN |
| apps/edge/test/verify.test.ts | exit 1, 18 pass 2 fail | same | KNOWN |
| apps/web/test/customer-text-1-6-0.test.ts | exit 1, 12 pass 1 fail | same | KNOWN |
| apps/web/test/id-invite-pages.test.ts | exit 1, 11 pass 1 fail | exit 0, 12 pass 0 fail | FAIL (regression at head) |
| apps/web/test/gameday-copy.test.ts | exit 0, 0 pass 0 fail | same | NEEDS-BOSS (no test counted) |
| apps/web/test/rights-pages.test.ts | exit 0, 0 pass 0 fail | same | NEEDS-BOSS (no test counted) |
| apps/web/test/setup-choices.test.ts | exit 0, 0 pass 0 fail | same | NEEDS-BOSS (no test counted) |

Regression detail: apps/web/test/id-invite-pages.test.ts, test "no page of this game has a login, a payment or a chat of its own (owner rule 4) > the website's Log in and its checkout go to home and to the console". Failing expectation: the regex `function openCheckout\(pack\) \{\n\s+if \(CONSOLE_ONLY\) \{ location\.href = CONSOLE; return; \}` is not found in apps/web/public site script at head. Reproduced alone at head (11 pass, 1 fail, 113 expect calls).

Note on the three 0-count files: bun reports exit 0 with no pass or fail, so no assertion was seen to pass. Under the rule "never write PASS for a test you did not see pass", they are NEEDS-BOSS, not PASS.

Note on the run log: a tally that counted lines ending in pass=0 fail=0 showed 174 clean; that was a miscount. The correct clean count is 164 (174 minus the 10 non-clean above).

Step 11 detail: `git status --porcelain` shows no modified tracked files and no untracked files.

AUDIT: FAIL steps 10 (apps/web/test/id-invite-pages.test.ts fails at head, passes at base) and 9 (NEEDS-BOSS, see table) Head audited: c308a5b834e5eeadb9ecc136b36b9c1f02963e92


BOSS addendum (5 Dec): this audit covered the superseded head c308a5b. Step 10 is the same fault as audit A M1, fixed in cb2101d; audits A2 and B2 passed on cb2101d, which is live (deploy d0f41ee9). Step 9 is an existing owner item. The three files with 0 tests go to the 1.6.3 Lows.
