# MNP-B1 audit report: MONEYPENNY PR 22 (v0.5.8)

- Auditor: MNP-B1 (independent, read-only; no edits, pushes, merges, deploys or PR comments)
- Repo / PR: FChecklist/moneypenny #22, branch feat/mnp-w2-payer-wording, base master 27eeccddab952c34b81d1bb913461c9602f73053
- Head SHA verified (gh pr view and local checkout): a77a25a1b8a1bbf13d5ae8307e229fcc143f24d9
- Diff verified: 15 files, +227 / -45 (matches PR body)
- Own dispatch runs on the head SHA (workflow_dispatch, branch feat/mnp-w2-payer-wording):
  - 50619824015: base-proof, success. Log: "BASE PROOF OK: the new test fails on the base commit with: forbidden word found"
  - 50619844557: mutation A, success. Log: "MUTATION A CAUGHT" (receipt page: forbidden word found)
  - 50619868783: mutation B, success. Log: "MUTATION B CAUGHT" (e-mail body text: forbidden word found)
  - 50619889798: mutation C, success. Log: "MUTATION C CAUGHT" (balance json: forbidden word found)

## VERDICT: FAIL

Two Major findings (any Major = FAIL). Both are untrue statements the change adds or newly claims. The code change itself is wire-safe (see "Checked and clean").

## Findings by severity

### MAJOR

**M1. The "no product word on payer output" claim is untrue; the test name and its exemption hide it.**
- The payer's plain-text e-mail prints the view link, which contains the host `moneypenny.corporatetambola.com`. Evidence: `src/invoice/render.js:220` (`Open or print this receipt online: ${link}`); link built with `src/api.js:144` (default publicUrl) and `src/invoice/delivery.js:73`. The e-mail is sent through `renderText`, so the word "moneypenny" is visible to the payer.
- The PR body Summary says payer-visible text "no longer shows the product word". CHANGELOG line 3 says "The product word ... [is] gone from payer output." Both are untrue as written.
- `test/payer-wording.test.js:13` is titled "payer-facing outputs never show the product word ..." but `test/payer-wording.test.js:41-43` removes `linkHost` from every output before the regex runs. The test passes while the word is shown. The test name is therefore an untrue statement, and the exemption is hidden behind it.
- The PR's "Known limits" section discloses the host, which mitigates it, but the Summary and CHANGELOG are still untrue. Fix: rewrite the Summary and CHANGELOG to say the host remains, or move the link to a neutral host before claiming the word is gone.

**M2. "No tax or GST wording on payer output" is untrue, and the cited evidence is a comment.**
- CHANGELOG 0.5.8 line 8 says "No tax or GST wording on payer output (src/invoice/render.js:6)". Line 6 is a code comment (`render.js:6`), not output.
- Payer-visible text containing "tax" exists: `src/convert.js:47` returns HTTP 422 `below_minimum` with the message "Nothing would be left after tax." Conversion is a payer-initiated request (`/v1/convert_request`, widget convert line). This PR does not touch it and the scan does not cover it: `test/payer-wording.test.js:11` matches only `money ?penny|gst|tax ?invoice`, not "tax" alone, and no convert output is scanned.
- Related, not wording: `gst_minor` / `tds_minor` fields are stored and returned by history (`src/wallet.js:309`) and conversion (`src/convert.js:52`). They are spend-level, so this is a lower-exposure item, but they are GST-named fields in responses and contradict the blanket claim.
- Fix: narrow the claim to receipt/e-mail output (what is actually tested), or change `src/convert.js:47` wording and extend the scan to convert responses.

### MINOR

- **m1 Receipt still carries tax-invoice-style numbering and type labels (legal risk, not a false sentence).** `src/invoice/engine.js:36-44` keeps the `ITS/IN|EX/<fy>/<seq>` series with a fiscal-year sequence; `src/invoice/render.js:31` shows "Receipt type: Indian (INR)" or "Foreign currency"; `render.js:105` shows "Receipt no.". The IN/EX series and FY sequence follow the domestic/export tax-invoice pattern. Owner not being GST-registered does not make this wrong, but it is a legal-risk decision for the owner. Documented as unchanged by design; still worth a sign-off.
- **m2 Pre-release invoices keep "Moneypenny Credits" in the API snapshot.** `src/invoice/engine.js:116` writes the new description only for new snapshots. `GET /v1/invoices/{id}` (`src/invoice/routes.js:42-47`) returns the snapshot, and its comment says the product draws its billing page from it. The rendered receipt is clean, which the PR body states correctly, but the product page can still show the old word for old invoices. Disclosed in "Known limits".
- **m3 Live-tenant default fallback is wider than the PR says.** `src/settings.js:83` starts `out = { ...DEFAULTS }` and then overlays stored rows. `seedDefaults` (`src/settings.js:198-202`, called only from `src/admin.js:23` at tenant creation) writes rows for every key, so live tenants are safe. A tenant that lacks a `currency_name`, `unit_label` or `product_name` row would silently switch to "Credits". Likely no such tenant exists, but "defaults copy only at tenant creation" is not the whole mechanism.
- **m4 Evidence cited on other SHAs, without saying so.** CHANGELOG line 9 cites runs 50617267216 (c18e0db), 50617847411, 50617869720, 50617874930 and 50617902914 (all headSha 996a379) as evidence for 0.5.8, with no SHA shown. The PR body does state that the proof runs used 996a379. My own runs on a77a25a (above) confirm the same outcomes. Run 50616729050 (the earlier failing run cited) returns HTTP 404 from the API and cannot be verified.
- **m5 `npm run scan` is not wording evidence.** `scripts/scan-words.js:4` checks only five strings (monopoly, hasbro, fake money, play money, community chest / go to jail / pass go). "Word scan clean" in CHANGELOG line 9 says nothing about Moneypenny, GST or "tax invoice". It is cited as CI evidence and could be read as wording evidence.
- **m6 Workflow `base_sha` input is unvalidated.** `.github/workflows/test.yml:58` passes `inputs.base_sha` as checkout `ref`. An empty value (the default at line 27) checks out the default branch, so the base proof would run against master rather than the stated base. Only users with write access can dispatch, so the risk is low. Suggest a regex check for a 40-hex SHA.
- **m7 Process fields.** Change ID "unverified (W2)" in headers and in workflow/tool comments is allowed by the rules only when unknown. No `releases.csv` / `VERSIONS.csv` rows yet; the PR body says so.

### INFO (no action)
- The test job (`test.yml:38-39`) still uses tag refs (`actions/checkout@v4`, `actions/setup-node@v4`). These are pre-existing; the header comment says only the new jobs are SHA-pinned, which is accurate.
- The payee name "Rajat Agarwal" (`render.js`) and tenant mailboxes (`products.js`) are pre-existing business identity text, not new.

## Checked and clean

- **(a) Payer text, tax:** receipt HTML, e-mail HTML/text and subject contain no GSTIN, no GST sentence, no "Tax invoice", and no tax line. Confirmed "Invoice" does not appear in render.js output. Remaining tax-adjacent items are m1, M2.
- **(b) Wire safety:** `git diff` of the 15 files shows no change to `src/api.js` routes, `src/invoice/delivery.js` (HMAC protocol), `src/invoice/routes.js`, `src/ledger.js`, `src/worker.js`, migrations or env var names. `src/settings.js` changes only the three default values (lines 9-11). `currency_name` / `unit_label` are used only as display labels (`src/gate.js:80-81`, `src/wallet.js:78-83`, `src/settings.js:241`). No arithmetic, balance or idempotency key reads them. `src/invoice/engine.js` changes only the line-116 description literal.
- **(c) Tenants:** `PUT /v1/admin/settings` is unchanged (`src/api.js:85`) and covered by `test/api.test.js:138` (passes in CI). No migration, so live rows are untouched (see m3 for the one caveat).
- **(d) PR/CHANGELOG line citations:** verified exact: settings.js:9-11, 10, 9; render.js:105, 124, 133, 137, 205, 6; engine.js:40-44, 116; api.js:85, 144; render.js:5/6 comment in the commit message. Counts: 15 files, +227/-45, test/payer-wording.test.js is new, version 0.5.7 to 0.5.8 in package.json. CI on a77a25a1 (run 50618705853, pull_request): `npm test` 492 tests / 492 pass / 0 fail; `MNP_DB=do npm test` 492/492; `npm run scan` "Word scan clean." c18e0db (run 50617267216): same counts. Earlier failure on 65aab40 (run 50616729050) not verifiable (404).
- **(e) CI:** exact-SHA evidence above, plus my four dispatch runs on a77a25a1.
- **(f) Workflow security:** top-level `permissions: contents: read`; no secrets referenced; `persist-credentials: false` in new jobs; `inputs.base_sha` used only as a checkout `ref` expression and `inputs.mutation` only through an env var (no shell injection); mutation job changes only the runner copy, no commit or push; pinned SHAs `11d5960a326750d5838078e36cf38b85af677262` (checkout v4) and `49933ea5288caeca8642d1e84afbd3f7d6820020` (setup-node v4) match the job log's resolved SHAs. `tools/base-proof.sh` and `tools/mutation-check.sh` fail on a missing marker or a zero exit code, so a pass means a real catch.
- **(g) Secrets and personal data:** scan of all added lines (excluding the test file) found no keys, tokens, passwords, emails or GSTIN-shaped strings. The test file uses fictional names ("Pat Example", pw@x.com).

## Scope notes
- Read-only: no edits, pushes, merges, deploys or PR comments. Four `workflow_dispatch` runs were triggered by me on the branch (listed above).
- Local clone at /c/ct/mnp-b1 was deleted after use. Scratch logs were deleted; this report is the only file kept.
- No secret values were printed or written.
