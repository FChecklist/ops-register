# MNP-B2 audit report

- Auditor: MNP-B2 (read-only). Agent id: not issued to this session (no id available).
- Project: MONEYPENNY. Repo: FChecklist/moneypenny. PR 22 (OPEN, not merged, not commented on).
- Version under review: 0.5.8
- Head SHA (verified with gh pr view): 1cd9c2331e2e7d7c9bccadf234276751605095a0
- Base SHA (verified): 27eeccddab952c34b81d1bb913461c9602f73053
- Branch: feat/mnp-w2-payer-wording
- Scope completed: (a) payer-facing truth, (b) wire safety, (c) live tenants, (d) CHANGELOG and PR body vs code, (e) own dispatched proof runs and logs, (f) workflows and tools, (g) secrets and personal data.

## Verdict: FAIL

Six Major findings (M1 to M6). Per the brief, any Major is a FAIL. Sections a to g are all covered, so this is not INCOMPLETE.

## Dispatched runs on head 1cd9c2331 (my own, workflow_dispatch on the PR branch)

| Run | Input | Result | What the log shows |
|---|---|---|---|
| 50624854218 | base_sha=27eecca, base_proof=true | base-proof success, test success | "error: 'receipt page (view link): forbidden word found'", "# tests 3 / # pass 1 / # fail 2", "BASE PROOF OK" |
| 50624868811 | mutation=A | mutation success | applied to src/invoice/render.js, "forbidden word found", "MUTATION A CAUGHT" |
| 50624882922 | mutation=B | mutation success | applied to src/invoice/render.js, "e-mail body (text): forbidden word found", "MUTATION B CAUGHT" |
| 50624896472 | mutation=C | mutation success | applied to src/settings.js, "balance (json): forbidden word found", "MUTATION C CAUGHT" |
| 50624909153 | base_sha=main, base_proof=true | base-proof failure (expected) | "base_sha must be a 40-character lower-case commit SHA", exit 1 (test.yml:55). Test job success. |

The test job also passed in each of my runs.

Builder-cited runs, checked on head 1cd9c23: 50621384550 (pull_request) success with "# tests 494 / # pass 494 / # fail 0" in the test job; base proof 50621405891, mutations 50621413003, 50621425589 and 50621430739 success; negative base_sha 50621436855 failure. The claimed counts hold.

Pinned actions verified with gh api: actions/checkout 11d5960a326750d5838078e36cf38b85af677262 is v4.4.0, and actions/setup-node 49933ea5288caeca8642d1e84afbd3f7d6820020 is v4.4.0.

## Findings

### Critical
None.

### Major

**M1. RULES.md is now untrue for the three changed defaults.**
RULES.md:10 to :12 is the settings table, which its heading says is "generated from the code schema by npm run rules-doc". It still states product_name "Corporate Moneypenny", currency_name "Moneypenny" and unit_label "moneypenny". The PR changes those defaults in src/settings.js:9-11 and does not regenerate the table or mention it in the CHANGELOG. The CI does not check RULES.md, so nothing catches it.

**M2. CHANGELOG says scan-words checks "five words"; it checks seven.**
CHANGELOG.md, 0.5.8 section, last bullet: "scripts/scan-words.js checks five words only (scripts/scan-words.js:6)". The array at scripts/scan-words.js:6 has seven entries: monopoly, hasbro, fake money, play money, community chest, go to jail, pass go. The PR body repeats "five words" in its Known limits.

**M3. Wrong file:line citations in CHANGELOG and PR body.**
- "Conversion errors no longer say 'tax' (src/convert.js:27, 47)". The TDS message is at src/convert.js:28 and the below-minimum message at :48. :27 is the conversion_off line and :47 is the calculate() call. The PR body cites :27 and :47 as well.
- "Not scanned: the GST fields gst_minor ... (src/convert.js:22, 52)". Line 22 is correct. Line 52 is the INSERT; the value returned to the caller is the `...calc` spread at src/convert.js:68.
Impact is low, but the brief treats an untrue citation as Major.

**M4. The receipt still prints the product abbreviation "MPC", and the PR does not disclose it.**
- src/invoice/render.js:176 "Credit statement · Credits (MPC)", :179 "Credits (MPC)" column header, :182 "1 MPC = ..." (HTML), and :214 to :218 (text) all use MPC.
- src/invoice/render.js:112 prints "Credit transaction ID: <mpc_txn_id>". The ID is built as `MPC-<CODE>-YYYYMMDD-NNNNNN` at src/invoice/engine.js:158.
- The CHANGELOG's own "old wording" list calls the same asset "Moneypenny Credits", so MPC is the product's own abbreviation for it.
The PR title says only "link host still shows the product word", and the PR body's Known limits list does not mention MPC. The receipt therefore still carries the product's credit abbreviation and ID prefix on payer output without disclosure.

**M4 (cont.) note.** The scan in test/payer-wording.test.js (line 9 FORBIDDEN regex) does not match MPC, TDS or "invoice", so the test is silent on all three. This is consistent with the gap above but is not itself a wording error.

**M5. The PR body is truncated mid-sentence and ends with a stray line.**
The stored body (gh pr view 22 --json body) has 18 lines that end in a literal "..." at 120 characters, including the Known limits bullets (for example "Contract descriptions ... still..." and "scan-words.js:6: monopoly, hasbro, fake money, play money, co..."). The last line is "... more PRs". The disclosed limits therefore cannot be read in full. The PR body is the audit's statement of what is not covered, so a truncated list fails that requirement.

**M6. The PR body's commit history is untrue for commit 996a379.**
- The PR body says "996a379 changed .github/workflows/test.yml (+73) ... Nothing else." The commit stat is "2 files changed, 72 insertions(+), 79 deletions(-)", so test.yml has 72 insertions and 1 deletion; "+73" is the churn count.
- The same commit's message says "Its test job is unchanged". The commit adds `timeout-minutes: 20` to the existing test job (.github/workflows/test.yml:36 at head). That is a behavior change to the existing test run, and the PR does not disclose it.

### Minor

**m1. The product name is described as payer-visible, but no payer output reads it.**
Commit 65aab40's message says "Payer-visible currency name, unit and product name default to...". `product_name` is read only by the settings store (src/settings.js:9) and by tests. The doc string on that same changed line, "Public product name shown to people.", is untrue. It predates the PR, but the PR edits that line.

**m2. The TDS wording is a tax term on payer-visible error answers.**
- src/convert.js:28 "Conversion needs its TDS rate set first." is an operator setup message, and a payer can receive it from the convert request.
- src/convert.js:48 "Nothing would be left after the TDS deduction." is also returned when gross rounds to 0 at src/convert.js:20. In that case no TDS was deducted, so the sentence is misleading at the edge.
- The code is true for the normal path: tds_minor is deducted (src/convert.js:21) and gst_minor is always 0 (:22). The change removes the word "tax" by swapping it for "TDS". Payers are still told a tax is deducted. The owner decision is not in the PR's Owner actions list.

**m3. The convert line quotes the gross value before TDS (pre-existing).**
src/wallet.js:87 uses creditsText (src/settings.js:241), which quotes the full credit amount in US$ (src/settings.js:228-229). The net payout is lower by TDS (src/convert.js:23). test/convert-widget.test.js:43 asserts "You can convert 2,000 Credits = US$20.00" in this PR. Misleading when tds_rate_bps is above 0; not caused by this PR.

**m4. "This PR changes no live tenant" is unconditional.**
PR body line 16 says it. It is true only if every live tenant has stored rows for currency_name, unit_label and product_name. seedDefaults (src/settings.js:198-201, called only from src/admin.js:23 at tenant creation) writes the rows, and getSettings (src/settings.js:83-84) falls back to the new DEFAULTS for any missing row. Owner action 1 concedes this, but the sentence on line 16 does not.

**m5. Test coverage gaps.**
- test/payer-wording.test.js builds one USD order only. The INR receipt path (series IN, no FX line) is not scanned by that test. test/invoice.test.js checks GST absence for all 7 products, not the forbidden set.
- The FORBIDDEN regex (test/payer-wording.test.js:9) is /money ?penny|gst|\btax\b|tax ?invoice/i. It does not cover TDS, MPC or "invoice". The PR discloses part of this.

**m6. The existing test job gained a timeout.** See M6. test.yml:36 `timeout-minutes: 20` applies to the normal `npm test` run on push and pull_request, not only to the manual proofs.

**m7. Docs not updated for the new workflow.** CLAUDE.md requires docs to be updated when workflows change. The new workflow_dispatch inputs (base_sha, base_proof, mutation) and tools/base-proof.sh, tools/mutation-check.sh, tools/mutate.mjs are not documented in README or docs/.

**m8. "Other repos ... have their own payer-visible wording" (PR body) is unverifiable from this repo.** Recorded as unverified.

**m9. Pre-existing unpinned actions in the test job.** test.yml:38-39 still use actions/checkout@v4 and actions/setup-node@v4. The header comment says only the new jobs are pinned, which is accurate.

## Checks that passed

**(a) payer-facing truth.** The receipt title, "Receipt no.", "Receipt date", "PAID IN FULL", e-mail subject, footer and text version are all accurate. Verified line numbers: render.js:105 (Receipt no.), :124 (title), :133 (RECEIPT). No GST or tax line in any template; grep of render.js finds only the comment at :6. The link host is disclosed and correct: publicUrl default at src/api.js:144 is 'https://moneypenny.corporatetambola.com'. Invoice 404 text "No such invoice." (src/invoice/routes.js:45) is disclosed. The numbering series ITS/<IN|EX>/<fy>/<seq> at src/invoice/engine.js:44 is unchanged. Receipt labels "Indian (INR)" and "Foreign currency" are unchanged in meaning. The only payer e-mail is the receipt (src/invoice/delivery.js:108). No status-page wording contains the product word. Findings M1-M5 and m1-m3 cover the untrue or misleading items.

**(b) wire safety.** No change to src/api.js routes, src/invoice/delivery.js (HMAC link protocol), env var names, migrations, or src/ledger.js. The display strings feed only the response bodies (src/gate.js:80-81, src/wallet.js:78-87, src/settings.js:241). No amount, balance or idempotency key depends on them. contract/v1 changes are text-only, and the openapi.json regeneration matches the generator because the CI freshness test passes.

**(c) live tenants.** The PUT /v1/admin/settings route (src/api.js:85) is unchanged. Defaults are used only at creation and as a fallback for missing rows (m4).

**(e) runs.** See the table above.

**(f) workflows and tools.** Top-level permissions are contents: read. No secrets are referenced. Inputs reach the shell only through env: (test.yml:51-55 for base_sha, MUTATION env for the mutation job). `ref:` values are interpolated into `with:`, not into shell. The base_sha regex check runs in the base-proof job before checkout, and the negative run confirmed it refuses "main". Each mutation anchor matches exactly once in its file (render.js:133 for A, `const L = [];` in renderText for B, settings.js:10 for C; the runs show each one applied), so mutate.mjs does not abort. The base-proof job runs the PR's own tools/base-proof.sh from the head checkout. It has no secrets and read-only permissions, so the risk is low.

**(g) secrets and personal data.** The added lines contain no keys, tokens or credentials. The e-mail addresses are test fixtures (pw@x.com, a@x.com, b@y.com in the new and existing test files). "GSTIN 00AAAAA0000A1Z5" is a dummy string inside mutation B. "Rajat Agarwal" appears only in pre-existing receipt text, not added by this PR.

## Recommended fixes before any PASS
1. Regenerate RULES.md (npm run rules-doc) and add it to the CHANGELOG (M1).
2. Correct "five words" to seven, or list the entries (M2).
3. Correct convert.js citations to :28 and :48, and :68 for the answer (M3).
4. Either rename MPC on the receipt and in transaction IDs, or list MPC in Known limits (M4).
5. Restore the full PR body text, or remove the stray "... more PRs" and the truncated bullets (M5).
6. Correct the commit-history bullet: test.yml +72, and the test job gained `timeout-minutes: 20` (M6).
7. Owner decision on TDS wording and on the gross convert line (m2, m3).
