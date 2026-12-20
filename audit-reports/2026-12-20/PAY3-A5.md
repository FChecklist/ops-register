# PAY3-A5 audit report (read-only)

- Auditor: PAY3-A5 (agent id: none issued by this harness; this run is PAY3-A5)
- Project: IT_SERVICES | Repo: FChecklist/itservices-site | PR 14 | Version under audit: 0.3.3 (NOT deployed, NOT merged)
- Head SHA audited: 919d5c418d640deca0a580299f318d3f99bf27e8 (verified with `gh pr view 14`, branch fix/its-order-race-dead-alert)
- Base: a11a5ecef536c037046664207bddacba626024ac (master)
- Verdict: FAIL (4 Major findings)

## CI verification (this head)
- Builder runs 50621183809 (push), 50621188391 (pull_request), 50621202118 (dispatch base_proof+mutation): all success. Log of 50621202118 reproduces: 169 pass, 0 fail, 11 files, 828 expect(); base-proof 31 tests, 8 pass, 23 fail, "MATCHES THE EXPECTED SPLIT"; mutations A 2 failing, B 4, C 2, D 1, all DETECTED.
- My own dispatch run 50622700770 (ref = 919d5c4, base_proof=true, mutation=true, workflow from the PR branch): test, base-proof and mutation jobs all success. Same counts reproduced (base-proof 8/23; A 2, B 4, C 2, D 1; full suite 169/0 and 828 expects in the test job log).
- Action pins: actions/checkout 11d5960a... = tag v4; oven-sh/setup-bun 0c5077e5... = tag v2 (checked with git ls-remote). Bun 1.3.14 pinned.
- ci.yml: top-level `permissions: contents: read`; no secrets used; `inputs.ref` only passed to `with: ref:` (no shell injection); no `bun install` step (repo has no package.json). Fork pull_request runs get a read-only token with no secrets. OK.
- tools/base-proof.sh: `set -u`, quoted vars, counts checked against the expected split. Test titles: 31 extracted, 0 substring collisions (checked). OK.
- tools/mutation-check.sh: see m4 (dirty-tree guard is partial).
- The unrelated workflow 'pt27 linux check' was not touched.

## Deploy order (asked to verify)
The order in CHANGELOG line 25, docs section 4 (docs:51) and migration header (0016:6) is loss-free by the mechanism:
- Before the index: 0.3.3 claim is a plain INSERT (credit-order.js:98) and cannot throw for a duplicate, so two concurrent calls both claim, both Razorpay orders are recorded (step 3 updates by own placeholder, :136). Cost is duplicate recorded orders, not lost credit. A later repeat's `.first()` (:74) may return either duplicate; both are recorded, so the credit still arrives once.
- After the index: no new duplicate can be created; `CREATE UNIQUE INDEX` (0016) fails atomically if duplicates exist, so applying it early is safe too.
- Loses credit: applying 0016 while any pre-0.3.3 code serves (old INSERT OR IGNORE after Razorpay, base credit-order.js:54, drops the second row silently; the payer gets an unrecorded id; verify.js:17 returns 404; _mnp.js:45 finds no order). This is what the PR says and it is correct.
- Not covered: rollback after 0016 (M4), and no drain wait between deploy and migration (m2).

## Findings

### Major
M1. Claim lifetime is stated as unconditional, but the retention job deletes claims.
- functions/api/pay/credit-order.js:35: "Nothing else clears a claim (no sweep, no cron)." False: retention is a sweep. functions/_retention.js:8 WHERE = `status<>'paid' AND created_ms<? AND rzp_order_id NOT IN (SELECT rzp_order_id FROM payment ...)` has no claim exclusion, so an old `claim_` row matches. functions/api/pay/retention.js:8 runs it with apply=1 when RETENTION_LIVE="1". Route is not scheduled (retention.js:3), but the statement is still untrue.
- CHANGELOG.md:16 "A stuck claim is not cleared by any timer... A claim stays until a repeat call ... arrives after 2 minutes"; docs/CREDIT-ORDER-CLAIM-AND-DEAD-ROWS.md:37 "If no repeat arrives, the claim stays"; PR body line 8 "It stays until ...". All unqualified, and docs:43 and CHANGELOG.md line 20 (retention bullet) contradict them. Fix: qualify with the retention path.

M2. Overstated "never" claims about the payer e-mail.
- functions/_mnp.js:21: "so it can never leak into an answer". functions/api/pay/credit-outbox-run.js:23: dead_rows "never a payer e-mail". functions/api/pay/credit-outbox-status.js:7: "never a payer e-mail". Test name test/credit-order-claim-dead-rows.test.js:247 "never the payer e-mail".
- Why it is untrue as written: the list selects `last_error` (_mnp.js:23), which deliverCredit fills with Moneypenny's `error.code` (_mnp.js:68) and 'refunded_or_disputed' (:61). That is external text, not controlled here. The column exclusion is real (only the e-mail column is left out); the absolute claim is not. Practical likelihood is low; the sentence is still categorical and false in general.

M3. Untrue cross-reference in a new code comment.
- functions/api/pay/credit-outbox-run.js:21: "The 0.3.2 CHANGELOG entry says the Moneypenny cron writes the answer to a log". At head, CHANGELOG.md:47 says the opposite of that: "Whether the Moneypenny cron writes a log line ... is not verified". The base text that said it was removed by this same PR.

M4. Deploy guidance names the wrong live version and gives no rollback rule; a rollback after 0016 reopens the loss path.
- The warning says "0.3.2 code is live" (PR body; CHANGELOG line 25; docs:52; migration 0016:6). Base CHANGELOG.md line 18 says live is 0.3.0 (deployed 6 Dec 2026); 0.3.2 is "NOT deployed". The same unsafe insert exists in the live-era code (base credit-order.js:54), so the hazard holds, but the stated scope is wrong. I could not fetch commit 6aae551 to diff 0.3.0 itself.
- No rollback rule. After 0016, rolling back to pre-0.3.3 code: (a) base credit-order.js:44-47 returns any prior row with the same site and ref as a repeat, including a `claim_...` placeholder, as `orderId` (a stuck or in-progress claim gives the payer an id that does not exist at Razorpay); (b) base :54 INSERT OR IGNORE after Razorpay drops a concurrent second row, so the payer gets an unrecorded id and is not credited. Both are the failure this PR fixes, and the PR gives no rollback step. The repo records rollback ids on every release, so a rollback is a normal action here.
- Fix: name the live version; say "do not roll back below 0.3.3 once 0016 is applied" (or define a clean-up of claim_ rows first).

### Minor
m1. PR body is truncated mid-sentence. About 12 lines are cut at exactly 120 characters with "...", including the CI detail lines (body lines 2, 3, 8, 11, 13, 15-18, 24-27) and the failing-run explanation for 03496fe; the body ends "... more PRs". Owners cannot read those claims in full.
m2. Deploy then migrate: no wait for the previous deployment to drain. In-flight requests on the old code can still run INSERT OR IGNORE after 0016 is applied. The docs and migration header should say to wait until old requests have finished (a few minutes).
m3. CHANGELOG.md:46 (0.3.2 section, which this PR edits) still states as fact that the Moneypenny Worker "names ... as the caller", while credit-outbox-run.js:20 in this PR calls the same caller unverified.
m4. tools/mutation-check.sh:10 says "refuses to run on a dirty tree"; the check at :13 uses `git diff --quiet` (tracked files only), so untracked files are not refused.
m5. CHANGELOG.md:38 "Not changed: ... the 503 credit_push_dead answer" while the same answer gains dead_rows (listed as behaviour change 8). Wording only.

## Items checked and OK
- Claim logic: single conditional takeover (credit-order.js:82-84, `WHERE rzp_order_id=? AND created_ms=? AND status='claiming'`); DELETE scoped by own claim id (:127); timer set before rzpFetch and cleared on all paths (:114, :123, :131); rzpFetch forwards the signal (_lib.js:17) and swallows body errors (_lib.js:18), which the order-id check at :120 covers; 502 and claim delete on any Razorpay failure (:122-129); step-3 error logged (:141) and zero-row compare (:136-137, 144); non-unique INSERT errors rethrown (:103); order.js refuses moneypenny_credits before any Razorpay call (order.js:29).
- Credit-row filter (:74), unchanged prior-row response for recorded orders, status route key check (same() is constant-time in _lib.js:10, 404 otherwise).
- Every line reference in CHANGELOG 0.3.3, docs and code comments checked against head: credit-order.js 38, 41, 70, 74, 86-90, 98, 114, 117, 120, 122-129, 133-147; _lib.js:18; _mnp.js 23, 45, 48, 66; verify.js:14, 17; order.js:28; 0003:4; retention.js:3, 8; _retention.js:8; wrangler.toml has no triggers. All correct.
- Other pay_order readers (reconcile.js:38, verify.js, _paytest.js) match only real order_ ids, so claim_ rows are not picked up there.
- Migration 0016 header section refs are correct (section 4 deploy order, section 5 finder).
- version.json and test names: accurate except M2 test name.
- Secrets/PII scan of the diff: none. E-mail addresses are test fixtures (example.com, other.in). No real keys.

## Not verified (cannot be checked from this repo)
- Which code is live today (the 0.3.0 commit 6aae551 is not fetchable with depth 1).
- Whether any Moneypenny caller still sends moneypenny_credits to /api/pay/order.
- Whether the Moneypenny cron exists or notifies anyone.
- D1 data state.

## Verdict
FAIL: four Major findings (M1-M4). The code logic and the CI claims reproduce; the failures are untrue or unqualified statements the PR adds, and an unaddressed rollback path that reopens the credit-loss case.
