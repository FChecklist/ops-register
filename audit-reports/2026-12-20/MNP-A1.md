# MNP-A1 audit report

- Auditor: MNP-A1 (read-only; no edits, pushes, merges, deploys or PR comments)
- Project: MONEYPENNY (repo FChecklist/moneypenny), PR 22, version 0.5.8, branch feat/mnp-w2-payer-wording
- Head SHA (verified via gh pr view): a77a25a1b8a1bbf13d5ae8307e229fcc143f24d9
- Base SHA (verified): 27eeccddab952c34b81d1bb913461c9602f73053
- PR state: OPEN, not merged, not deployed
- Diff reviewed: 15 files, 227 insertions, 45 deletions (confirmed against the base)

## Verdict: FAIL

Two Major findings (untrue statements the change adds). Under the audit rule, any Major is a FAIL.

## Findings

### Major

**M1. PR body misstates the commit history.** The "Proof runs" section says: "After c18e0db, 996a379 changed only .github/workflows/test.yml, and a77a25a changed only CHANGELOG.md." This is untrue. 996a379 also deletes `.github/workflows/proof.yml` (78 lines), and c18e0db to head differs in three files: CHANGELOG.md, proof.yml and test.yml. The source and tests are identical across c18e0db, 996a379 and a77a25a, so the test evidence still holds. The sentence about what changed is wrong. Fix: correct the PR body. Location: PR body, "Proof runs" and "CI evidence" sections.

**M2. CHANGELOG overstates the no-tax claim.** CHANGELOG.md:6 says "No tax or GST wording on payer output (src/invoice/render.js:6)". Payer-facing conversion errors still contain "tax":
- src/convert.js:27 `'Conversion needs its tax setting first.'` (409)
- src/convert.js:47 `'Nothing would be left after tax.'` (422)

The TDS-related use of "tax" is true, and no GST wording appears in payer output. But the claim as written, "No tax or GST wording on payer output", is false. Fix: narrow it to "No GST wording on payer output" (true per grep), or reword the two messages. The receipt itself is clean: its "No tax line" statement in the PR body is correct.

### Minor

- m1. CHANGELOG.md:3 says "The product word, 'Invoice' ... gone from payer output". The receipt and e-mails are clean, but API error texts still say "invoice" (src/invoice/routes.js:45 "No such invoice.", :71 "...waiting for an invoice..."). These go to product servers, not payers, so the claim is overbroad rather than false for the receipt. Narrow the wording.
- m2. Live-tenant safety depends on stored rows. src/settings.js:83-84 (`getSettings`) falls back to `DEFAULTS` for any missing key, so a tenant that lacks a stored `currency_name`, `unit_label` or `product_name` row would show the new words. `seedDefaults` (src/settings.js:198-202) writes every key at creation, and no migration deletes or rewrites these keys, so the code is consistent with "live tenants unchanged". The live database was not checked: the owner should confirm that every live tenant has these three rows stored.
- m3. Stale contract examples still show the old defaults: contract/v1/examples.json:15 and :36, contract/v1/openapi.json:585 and :681 (`"Moneypenny"` as the default label and currency_name). The contract test (test/contract.test.js) checks field presence only, so CI does not catch this. Update in a follow-up.
- m4. Test coverage is limited to the listed outputs (test/payer-wording.test.js:23-31). Error responses (src/convert.js:27, :47 and routes.js errors) and any future output are not scanned. The PR body discloses this (Known limits, "The scan covers only the outputs listed"). The test is honest about its scope.
- m5. Workflow input not validated: .github/workflows/test.yml, base-proof job, `ref: ${{ inputs.base_sha }}` with default `""`. A dispatch with `base_proof=true` and an empty base_sha would prove against the default branch, not 27eecc. Add a required check or a fixed base.
- m6. Documentation not updated for the new manual-dispatch inputs and proof jobs (README.md / docs), which CLAUDE.md section 3C asks for. Minor.
- m7. Scope disclosed in the PR body: corporate-console and itservices-site still show their own payer-visible wording. The PR cannot fix those here, but the system-wide purpose is not met until they change.
- m8. Existing invoices are re-rendered with the new "Receipt" title and labels (src/invoice/render.js:124, :133) because render reads the stored snapshot, which is unchanged. The PR body discloses that the stored description is kept; the owner should confirm that relabelling past documents is intended.
- m9. Owner-only text still says "Moneypenny": src/admin-page.js:4 and :12. Not payer-facing, so out of the payer scope; noted for completeness.

### Info (checked, no issue)

- Identifiers unchanged: no edits to src/api.js routes, migrations, schema, env var names, HMAC code or DB columns. The diff touches only src/invoice/render.js, src/invoice/engine.js (one description string and a header comment), src/settings.js (defaults and header), and the tests, CI and tools files.
- Numbering series unchanged: src/invoice/engine.js:40-44 (`ITS/<series>/<fy>/<seq>`) is not in the diff.
- Version 0.5.8 is consistent: package.json:3, the CHANGELOG 0.5.8 heading, and the headers of the new files. There is no VERSION file. src/worker.js has no version constant, and its header (0.5.7) is untouched.
- The link-host exclusion is exact. test/payer-wording.test.js derives the host from `view_url`. test/helpers.js does not override `publicUrl`, so the default `https://moneypenny.corporatetambola.com` (src/api.js:144) is what gets removed, and nothing else.
- The new test fails on the base, as the CI proof shows. It checks real output (`<title>Receipt`, `RECEIPT`, subject, balance widget), not empty strings.
- Test changes in api, audit4, convert-widget, gate and invoice are expected-string updates only. No assertion was removed or weakened (checked hunk by hunk; `!/GST/i` in invoice.test.js is kept).
- Workflow security: top-level `permissions: contents: read`. New jobs use `persist-credentials: false`. Pinned SHAs verified against upstream: `actions/checkout` 11d5960a... is the v4 tag, and `actions/setup-node` 49933ea5... is the v4 tag. The `mutation` input is a fixed choice, and it is passed through an env var, so there is no shell injection. The main `test` job still uses unpinned `@v4` tags (pre-existing, not changed by this PR).
- Tools: tools/base-proof.sh, tools/mutation-check.sh and tools/mutate.mjs fail closed (non-zero exit unless the expected failure message appears). They run no installs, network calls or secrets.
- Secrets and personal data: no secret or key patterns in added lines. The only hits were pinned action SHAs. Test fixtures use `pw@x.com` and "Pat Example". "Rajat Agarwal" in payer text is pre-existing in the base, not added.

## CI evidence

All runs are on FChecklist/moneypenny. Headers verified with `gh run view --json headSha`. Totals verified from the job logs (`gh api .../actions/jobs/<id>/logs`).

| Run | headSha | Claim | Verified |
|---|---|---|---|
| 50618705853 (PR, test job) | a77a25a (head) | npm test 492/492/0; MNP_DB=do 492/492/0; scan clean | Yes (# tests/pass/fail lines; "scan clean.") |
| 50617267216 (PR, test job) | c18e0db | 492/492/0 and scan clean | Yes. Checked out refs/remotes/pull/22/merge, which equals c18e0db's tree in src and tests |
| 50617847411 (dispatch) | 996a379 | base proof: new test fails on 27eecc | Yes. Log: `receipt page (view link): forbidden word found`; base ref 27eeccd |
| 50617869720 | 996a379 | mutation A caught | Yes |
| 50617874930 | 996a379 | mutation B caught | Yes (`e-mail body (text)`) |
| 50617902914 | 996a379 | mutation C caught | Yes (`balance (json)`) |
| 50616729070 | 65aab40 | earlier failure 492/491/1 | Totals verified via run 156185076888 (`e-mail body (html): forbidden word found`); the PR body says this was fixed in c18e0db |

Claim check: `git diff 996a379 a77a25a` shows only CHANGELOG.md changed (8 insertions). This supports the PR body's statement that the proof runs used a commit differing from head only in CHANGELOG.md.

### Dispatches by this auditor (on a77a25a, branch feat/mnp-w2-payer-wording)

| Run | Inputs | Result |
|---|---|---|
| 50620268672 | base_sha 27eecc, base_proof=true, mutation=A | test 492/492/0, scan clean; base proof OK (new test fails on 27eecc with the forbidden-word check; log confirms base ref 27eecc and head ref a77a25a); mutation A CAUGHT |
| 50620280446 | base_sha 27eecc, base_proof=false, mutation=B | test 492/492/0, scan clean; mutation B CAUGHT (`e-mail body (text)`) |
| 50620289561 | base_sha 27eecc, base_proof=false, mutation=C | test 492/492/0, scan clean; mutation C CAUGHT (`balance (json)`) |

All three runs: headSha a77a25a1b8a1bbf13d5ae8307e229fcc143f24d9, all jobs success. Base proof and mutations were all verified against the exact head.

## Notes on the audit process

- The gh CLI wrapper in this environment clips output lines to about 120 characters, so the PR body was read through the GitHub MCP `pull_request_read` tool (method get). The full body is 5,895 characters.
- The clone at /c/ct/mnp-a1, the temporary CI logs in /c/ct, and the diff and body files were deleted when done. No installs and no local node or bun runs were made.
