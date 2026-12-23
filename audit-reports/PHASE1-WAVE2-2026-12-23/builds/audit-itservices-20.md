AUDIT: PASS a56e26a0c0b6e21a8a179c381a1f05a5e121471b
Head audited: a56e26a0c0b6e21a8a179c381a1f05a5e121471b (independent session)

Target: FChecklist/itservices-site pull request 20 (WO-20, version 0.3.5), branch fix/decision-its-money-fixes-2026-12-23, base master 6e62d39ecb658297904bf8f5724eb6ec66a313f8 (merge base equals base, 4 commits). Audit date 24 Dec 2026. Read-only: nothing pushed, merged, commented or deployed. Fresh clone: C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\itservices-20 (left at the head, clean). Auditor's own test: C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\itservices-20-notes\auditor-currency.test.js.

## Findings

### Critical
None.

### Major
None.

### Medium
None.

### Minor (7)

M1. functions/api/console/data.js:20: two spellings of one currency overwrite each other instead of adding. The SQL groups by the raw `currency` value, then the code upper-cases the key and ASSIGNS (`= Number(r.minor)`), so a site with paid rows in "USD" (3400) and "usd" (5100) answers `{"USD":5100}`; the 3400 is dropped while paidOrders still says 2. The same happens for a NULL and an empty currency (both become "unknown": NULL 11 + '' 22 answered `{"unknown":22}`). Proven by my test. Not reachable through today's writers as far as read (functions/api/pay/verify.js:20 requires the Razorpay currency to equal the order's, and orders accept only "INR" or "USD"), and it never mixes two currencies, so Minor. Fix when convenient: `GROUP BY site, UPPER(currency)` or `+=`.

M2. static/console.js:6 and :9: amounts are shown without fixed two decimals and US$ uses Indian digit grouping: 239950 paise shows "₹2,399.5", 98765432199 cents shows "US$ 98,76,54,321.99". The rupee form is the old `inr()` behaviour (unchanged); the US$ form is new. Display only.

M3. test/credit-order-busy.test.js: for AUD-XCH-01 the only test that fails before and passes after on this base is the header-comment text check (lines 67-72), which exercises no code path (weak, as the brief defines it). That is inherent: master has no busy state. The source pin (lines 38-66) and the refusal tests (lines 92-108) pass before and after. The pin is a line-pattern check: it does not require a busy answer to exist (replacing PR 14's line 116 with a `throw` still passes the pin) and cannot see a busy text built from parts on a refusal the behaviour tests do not exercise. The real concurrent-call 409 is not exercised by this test at all.

M4. Builder's statement "ran it by hand against PR 14's credit-order.js: passes" is true only for the pin and the refusal tests. With PR 14's file (a873d3c) put under the new test as is: 6 pass, 1 fail (the header-comment test, because PR 14's file does not carry this PR's header). PR 14 also edits the same header area, so its rebase onto this PR will need the header merged by hand.

M5. PR body "NOT verified" cites the payers table as "static/console.js line 34"; at the head line 34 is the new per-currency add and the payers row (which still prints "USD 34") is at about line 48. Wrong line number only.

M6. Test fixture address `[fixture e-mail address]` (test/console-currency.test.js:12) is not a .test/.invalid/.example address as the common brief words it. It is a reserved example domain and the existing test/console.test.js already uses the same address. No real address.

M7. Release texts say "Five fail before the change" without saying that one of the five is a comment-text check (see M3). CHANGELOG.md:10 "tests pin that a refusal never uses it" is accurate for the exercised refusals only.

Commit trailer: all 4 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. 0 commits with another trailer. No finding.

## Row table

| point_id | builder outcome | auditor verdict | reason |
|---|---|---|---|
| AUD-ITS-02 | FIX | CONFIRMED | The single `revenue_minor` SUM over both currencies is gone; route answers `revenue: {INR, USD}` from `GROUP BY site, currency`; page adds a currency only to itself and prints ₹ and US$ apart. 4 tests fail at 3e8b81f and pass at head; my own 23 checks agree. See M1, M2. |
| AUD-XCH-01 | FIX (IT Services side: contract stated and pinned) | WEAK TEST | credit-order.js is comment-only (6 added comment lines, 0 code lines). The pin really fails on PR 14's file when status or body changes (8 of 8 such mutations caught). But the before/after failure on this base is a comment-string check, and the busy state itself lives in open PR 14. See M3, M4. Acceptable for this base; the real guard arrives only when PR 14 is rebased with this test required (owner question, not a defect). |
| REG-S1002 | ALREADY-OK (IT Services part) | CONFIRMED | build.py:237 ALLOWED and the `/payframe/*` frame-ancestors both list https://startup.rajatsir.com (also in the built dist/payframe/pay.js and dist/_headers); the coach's plan_catalog rows are INR only; built output has 0 "Bangladesh" and 0 US$ prices. |

## What was checked

(a) Per-currency totals.
- Old code (master): one SQL `SUM(CASE WHEN status='paid' AND is_test=0 THEN amount_minor ...) AS revenue_minor` per site over every currency; page did `rev += s.revenueMinor` and `inr(rev)`. New code: counts query unchanged except the money column removed; a second query `SELECT site, currency, SUM(amount_minor) ... WHERE status='paid' AND is_test=0 GROUP BY site, currency`; page keeps a map per currency.
- My test (23 pass, 0 fail, 59 expects; run from outside the clone): 8 rows over two sites and two currencies give exactly `{INR:589800, USD:8500}` and `{USD:1}`; no number anywhere in the sites answer equals any cross-currency sum; payment tests, failed and created rows count nowhere; no payments gives `{}` on every site; single-currency sites give one key; `revenueMinor` is undefined on every site.
- Page: `{}`, missing and null show "₹0"; `{INR:0,USD:0}` shows "₹0 · US$ 0"; USD-only shows "US$ 34" with no rupee sign; 1 paisa "₹0.01"; 5 cents "US$ 0.05"; 3401 cents "US$ 34.01"; five sites total "₹2,400 · US$ 85" with none of the cross sums present; an old-shape answer (only `revenueMinor: 243300`) is not shown as money; an unknown currency code is shown under its own code; a currency key containing HTML is escaped in both the tile and the row.
- Readers of the old field: `git grep` for revenueMinor / revenue_minor / console/data over the whole repo. The only readers of the console field were static/console.js (two places, both changed) and test/console.test.js:76 (changed to the new field with the same amount, not weakened). The other `revenue_minor` hits are the unrelated `site_summary` table (functions/api/pay/site-summary.js, functions/_report.js) and are untouched. No other function, static page or test reads `/api/console/data`.

(b) credit-order.js and its test.
- `git diff master..head -- functions/api/pay/credit-order.js`: 6 insertions, 0 deletions, all six lines start with `//`. Behaviour unchanged.
- PR 14 head a873d3cc061f782d85a6b892da066ead23fd1e13 checked out as a temporary worktree (since removed), the new test copied in. Line 116 there is `if (tries >= WAIT_TRIES) return json({ error: "in_progress" }, 409);`.
  - As is: 6 pass, 1 fail (header-comment test only).
  - Caught by the pin (test "no busy answer that is not exactly 409 in_progress in the claim-wait branch"): status 503; status 425; body "busy"; extra field; status via a constant; text via a variable; statement split over two lines with 503; the reuse refusal text replaced by in_progress (also caught by the behaviour test).
  - Not caught: line 116 replaced by a `throw` (pin does not require the busy answer to exist).

(c) REG-S1002. Read build.py:237 and :287; built the site in the audit clone (12 pages) and scanned dist: startup.rajatsir.com is in dist/payframe/pay.js and in the `/payframe/*` block of dist/_headers; 0 files contain "Bangladesh"; 0 "US$ <digit>" in any page; the only "USD"/"US$" text in dist is the owner console script. plan_catalog seeds for rajat-agarwal-startup-coach.pages.dev: 4 rows, all INR. dist removed afterwards.

(d) Files changed (10). Non-test, non-doc: functions/api/console/data.js, functions/api/pay/credit-order.js (comment only), static/console.js, static/version.json. Docs: CHANGELOG.md, KNOWLEDGE-MAP.md. Tests: test/console-currency.test.js (new), test/credit-order-busy.test.js (new), test/console.test.js (1 line), test/payframe-allowlist.test.js (17 added). Not touched: build.py (prices, legal pages, pay frame), wrangler.toml, migrations, webhook, order, verify, _lib, TEST_MODE, PAY_VIA_CONSOLE, CLAIM_HOLD (the only diff line naming them is the CHANGELOG "Not changed" sentence). One existing assertion changed (console.test.js:76), same amount under the new field; none deleted.

(e) Release files: CHANGELOG.md "## 0.3.5 - 23 Dec 2026 ... NOT deployed"; static/version.json version 0.3.5, released 2026-12-23, "Not deployed"; KNOWLEDGE-MAP.md:11 "0.3.5 (23 Dec 2026, built, not deployed)". Point ids listed. No deploy id or effective date given. Commit dates all 23 Dec 2026 (IST).

(f) Added lines: 0 secrets (test stand-ins `rzp_test_abc` / `test_secret_value` only), 4 e-mail addresses (3 on example.test, 1 on example.com), 0 phone numbers.

(g) Tests, bun 1.3.14 on this laptop, nothing installed, one process at a time, started from the parent folder:
- head a56e26a: 204 pass, 0 fail, 995 expects, 15 files.
- 3e8b81f (tests only), the three new or changed files: 15 pass, 5 fail (4 AUD-ITS-02, 1 AUD-XCH-01 header comment).
- base 6e62d39: 190 pass, 0 fail, 13 files.
All three match the builder's numbers.

(h) Trailers: 4 of 4 commits carry the Sonnet 5.5 trailer.

CI: `gh pr checks 20` reports no checks on the branch (the repository has no CI). Nothing ran; the local runs above are the only test evidence.

Owner questions carried by the builder (not defects): rebase PR 14 onto this PR with a new version and require the busy-reply test; leave /api/pay/order accepting US$ from any registered site; show "US$ 34" in the payers table later.

## Not verified
- No live site, live database, deployed Pages build, real browser or real payment. The console page was run only with a stand-in document object.
- The real concurrent-call busy answer (PR 14 line 116) under load, and PR 14's file with this PR's header merged in (my attempt to splice the header failed on a differing anchor line and was not repeated); only PR 14's file as is and mutations of it were run.
- Moneypenny PR 23's rail code was not re-read; its reading of 409 is taken from the task and from the copy inside the new test.
- Whether any row in the live ledger has a lower-case, empty or NULL currency (M1 depends on it).
- The Rajat Sir page itself (rajatsir-site repository) and whether it ever sends a US$ order.
- The registry rows (ops-register) and any database `app_versions` record for 0.3.5 were not checked.
- The builder's results CSV was not given to this audit; outcomes were taken from the PR body and the task text.
