# MNP-A2 audit report: MONEYPENNY PR 22, version 0.5.8

- Auditor: MNP-A2 (independent, read-only). Agent id: not issued by the harness (self-run).
- Project: MONEYPENNY. Repo: FChecklist/moneypenny. PR 22, branch feat/mnp-w2-payer-wording, state OPEN, MERGEABLE.
- Head SHA audited (verified with gh pr view): 1cd9c2331e2e7d7c9bccadf234276751605095a0
- Base SHA: 27eeccddab952c34b81d1bb913461c9602f73053
- Changed files: 18 (matches the brief).
- Not done: no edit, push, merge, deploy, or PR comment. No local tests. The clone at /c/ct/mnp-a2 was deleted.

## Verdict: FAIL

Four Major findings. Under the brief's rule, any untrue statement the change adds or newly claims is Major. Payer-visible code paths and CI evidence are otherwise sound (see "Verified").

## Findings

### Major

1. Count claim is false. `CHANGELOG.md:11` says "scripts/scan-words.js checks five words only (scripts/scan-words.js:6)". The PR body says the same in its "Known limits" section. `scripts/scan-words.js:6` lists seven words: monopoly, hasbro, fake money, play money, community chest, go to jail, pass go. The PR body's own list in that same sentence shows seven.

2. Overclaim contradicted by the PR's own disclosures. PR body, Owner actions item 2: "This PR changes no live tenant." This is untrue:
   - `src/invoice/routes.js:118-123` renders the receipt page from the stored invoice row on every request with the new template, so every existing receipt, and any re-sent e-mail, changes wording once deployed. PR body item 5 and CHANGELOG:109 admit that.
   - `src/settings.js:83-84`: a tenant missing a `currency_name`, `unit_label` or `product_name` row now shows the new defaults. PR body item 1 admits that.
   The sentence should say that no stored tenant setting is rewritten, and that the receipt template change does apply to live receipts.

3. Wrong file:line citations, repeated in several places. The brief asks for file:line accuracy:
   - `CHANGELOG.md:9` and PR body line 2 and the "Changes" section: "src/convert.js:27, 47". Actual lines: `src/convert.js:28` ("Conversion needs its TDS rate set first.") and `:48` ("Nothing would be left after the TDS deduction.").
   - PR body "Changes" section: "GST is always 0 (src/convert.js:21)". Line 21 is the TDS calculation. The GST constant is `src/convert.js:22`.
   - `test/payer-wording.test.js:69` comment: "GST is always 0: src/convert.js:21". Same error; should be `:22`.

4. Count claim is untrue. PR body "Commit history": "996a379 changed .github/workflows/test.yml (+73)". `git show --numstat 996a379` gives test.yml +72 -1 and proof.yml -78. The deletion of proof.yml is correctly stated. Impact is low but the count is wrong.

### Minor

5. `src/convert.js:48`: "Nothing would be left after the TDS deduction." is accurate for every realistic configuration, since net = gross - tds - 0 (`:23`) and tds is ceil'd (`:21`). It is misleading when gross rounds to 0 (`:20`, for example a very small credit count with a large `credits_per_usd`). Then no TDS is deducted, but the message still says one was.

6. Payer disclosure is incomplete for TDS. The successful convert answer (`src/convert.js:68`, `...calc`) returns `tds_minor` and `gst_minor` to the payer. The PR cites only `:22` and `:52` for `gst_minor` and does not mention `tds_minor`. The TDS wording is not banned, and the statements are true of the code, but this should be said.

7. Stale test names left in files the PR edited, not renamed. `test/convert-widget.test.js:24`: "when switched on it needs the tax setting first". `test/gate.test.js:202`: "...no response forces the Moneypenny name". These are pre-existing names, not new claims, but they now describe old behaviour.

8. CLAUDE.md section 3C: the edited test files (`test/api.test.js`, `audit4`, `convert-widget`, `gate`, `invoice`) got no header docblock. The new workflow inputs and tools are not documented in README or docs. `docs/TESTING-HISTORY.md` is the only doc that mentions them, and the PR does not change it.

9. ops-register rows (VERSIONS.csv, version-history.csv, releases.csv) and the app_versions DB row are not updated. The PR discloses this under "Not done in this PR". Triple-sync (CLAUDE.md section 3E) is therefore incomplete.

10. Unverified claims in the PR body. "Other repos ... have their own payer-visible wording": my `gh search code` returned no hits, so this is inconclusive. "Contract descriptions ... are developer documentation, not payer output": an assertion, not checked.

11. Workflow pinning. `actions/checkout@11d5960a...` is the commit the moving `v4` tag currently points to, not a release tag. `setup-node@49933ea5...` is the same kind of pin. The header comment says "v4". This is acceptable. The pre-existing `test` job still uses `@v4` tags and is not part of this PR.

12. Scan coverage gap (info): the e-mail From line is built from brand name and mailbox (`src/invoice/delivery.js:106`). Neither field is scanned, but neither contains a banned word in `src/invoice/products.js`. Info only.

13. `tools/mutate.mjs` contains the dummy GSTIN `00AAAAA0000A1Z5`. It is a fake pattern, not a credential. Info only.

## Verified (no finding)

- Head SHA, base SHA, 18 files, and the 0.5.8 version are consistent: package.json, CHANGELOG, and the new file headers. No runtime constant still reports 0.5.7.
- Payer-visible strings: a non-comment grep of src, packages, and the other top-level directories finds no `tax`, `GST`, `GSTIN`, or `tax invoice` in payer output. The remaining product-word hits are: `src/api.js:144` (host default, disclosed), owner-only `src/admin-page.js:4,12` (disclosed), and `scripts/dev-server.js:18` (local console). The only HTML payer path is the receipt page (`routes.js:122-123`), plus the owner-only admin page (`api.js:152`).
- Receipt e-mail link: `src/invoice/render.js:220` carries the host, and the scan removes only that host (`test/payer-wording.test.js` link-host split, near line 63).
- Protocol unchanged: the diff changes only string values, in `render.js`, `settings.js` defaults, convert messages, contract examples, and the regenerated openapi "meaning" text. No path, env var, DB column, HMAC, or field name changed. `contract/v1/openapi.json` is enforced by `test/ai.test.js:249` against `buildContract()`.
- Gapless numbering: `src/invoice/engine.js:40-44` unchanged.
- Defaults: `src/settings.js:83-84` overlays stored rows on DEFAULTS. `seedDefaults` (`settings.js:198`, called from `admin.js:23`) runs at tenant creation only.
- TDS statements: "Conversion needs its TDS rate set first." is true (refused when `tds_rate_bps == null`, `convert.js:28`). The other message is true except the edge in finding 5.
- Test edits: only expected strings changed in the five existing test files.
- New test `test/payer-wording.test.js`: scans the receipt page, e-mail html and text, subject, balance JSON and widget, quote, health, both conversion error answers, and the invoice 404 answer. It asserts specific positive wording too. It is not vacuous.
- Workflow security: top-level `permissions: contents: read`. No `secrets` used. Untrusted inputs reach shells only via `env:`. `persist-credentials: false` in the new checkouts. base_sha validated as 40-char lowercase before checkout (`test.yml:60`).
- Secrets and personal data: none added. New test data is fake (`a@x.com`, `pw@x.com`, `Pat Example`). Business mailboxes and "Rajat Agarwal" in the receipt text are pre-existing.

## CI evidence (exact head 1cd9c23)

Checked from the full logs, not just the run status.

| Run | Event | Result |
|---|---|---|
| 50621384550 | pull_request | npm test 494/494/0; MNP_DB=do npm test 494/494/0; "Word scan clean." |
| 50621405891 | dispatch base proof | new test 3 tests, 1 pass, 2 fail; "receipt page (view link): forbidden word found"; BASE PROOF OK |
| 50621413003 | dispatch mutation A | MUTATION A CAUGHT |
| 50621425589 | dispatch mutation B | MUTATION B CAUGHT |
| 50621430739 | dispatch mutation C | MUTATION C CAUGHT |
| 50621436855 | dispatch negative base_sha "notasha" | base-proof fails at the validation step, by design |

My own dispatches on the same head, all completed with the expected markers:

| Run | Result |
|---|---|
| 50623558322 | BASE PROOF OK, "forbidden word found" |
| 50623566311 | MUTATION A CAUGHT |
| 50623571696 | MUTATION B CAUGHT |
| 50623593599 | MUTATION C CAUGHT |

Earlier run head SHAs and conclusions in the PR body (50618705853, 50617267216, 50616729070) match. Their test counts were not checked.

## Brief items not run

- Test counts for the superseded runs were not verified.
- The full base test suite was not run (the PR does not claim it was).
- Other repos' wording was not verified (see finding 10).
