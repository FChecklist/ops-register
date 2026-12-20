# MNP-B3 audit report: MONEYPENNY, FChecklist/moneypenny PR 22, version 0.5.8

- Auditor: MNP-B3 (independent, read-only). Agent id: not exposed by the harness; recorded as MNP-B3.
- Repo: FChecklist/moneypenny, PR 22 (OPEN, not draft). Base 27eeccddab952c34b81d1bb913461c9602f73053.
- Exact head audited: 212c184df9e633db038cbf90deb2cfac0423b800 (verified with gh pr view 22 and the branch ref feat/mnp-w2-payer-wording).
- Method: full patch read (21 files, +320/-60); every cited file:line opened in a shallow checkout of the head; CI logs downloaded (gh api .../actions/runs/ID/logs) and grepped; my own workflow_dispatch runs on the head.
- VERDICT: FAIL (2 Major, 8 Minor, observations). Major-1 is a payer-visible money statement that is misleading; Major-2 is an incomplete owner-decision disclosure on a legal record.

## Major

### M1. Payer convert line shows a pre-deduction US$ figure (misleading money statement, re-asserted by this change)
- src/wallet.js:87 builds convert_line with creditsText(s, r.can_convert).
- src/settings.js:228-229 fmtUsd = credits / credits_per_usd, and settings.js:241 creditsText. The US$ figure is gross, before TDS.
- src/convert.js:21-23 computes net = gross - TDS (- GST 0). wallet.js:69 computes net, but only to gate can_convert (net > 0). The displayed amount never uses net.
- wallet.js:52 shows the line only when tds_rate_bps is set, so the payer sees it in the normal configured state.
- test/convert-widget.test.js:44 asserts 'You can convert 2,000 Credits = US$20.00'. This change edits that line (Moneypenny to Credits), so the change re-asserts the misleading string.
- The PR body (known limits) and the CHANGELOG say this is "pre-existing" and "not changed". That is disclosed, but the PR still ships and tests a payer-facing money line that does not show what the payer receives after deductions.
- Required before merge: show net, or label the figure as before TDS, or owner ruling with explicit wording. Not fixed by me (read-only).

### M2. Retitling already-issued numbered documents is understated as "wording" (misleading owner-decision disclosure)
- PR body line 14 and CHANGELOG line 109 say "existing receipts change wording". routes.js:116-123 re-renders the stored row. renderHtml then changes the title from INVOICE to RECEIPT (render.js:124 and :133), and the table headers "Invoice no." to "Receipt no." (render.js:105), "Invoice type" to "Receipt type", and the e-mail subject (render.js:419).
- The stored row is unchanged: kind 'invoice' and numbering ITS/IN|EX/<fy>/<seq> (engine.js:44). Previously sent invoice e-mails and webhooks still say Invoice.
- src/migrations.gen.js:29 (generated migration comment) says "Invoices are never edited or deleted", and the invoice snapshot column comment says "Never changes".
- The PR does not state that already-issued, gapless-numbered invoices are re-titled as receipts, nor that the stored kind stays 'invoice'. That is a legal-record decision and should be gated explicitly before deploy.

## Minor

- m1. README.md:7 ("The public name is one setting (product_name)") and OWNER-DECISIONS.md:7 (default Corporate Moneypenny, where product_name) are now untrue. The PR's own schema doc (src/settings.js:9) says no payer output reads product_name, and grep confirms nothing reads it. Both docs were already stale at base (settings.js:8, unused) and the PR does not update them.
- m2. PR body line 58 cites test/payer-wording.test.js:11 for the scan regex. The regex is line 12 (line 11 is the comment).
- m3. Commit 996a379 message says "Its test job is unchanged". The commit adds timeout-minutes: 20 at .github/workflows/test.yml:36. The PR body (lines 40-42) discloses this. The message is untrue and stays in history.
- m4. src/convert.js:28 "Conversion needs its TDS rate set first." is true, but it is internal configuration jargon shown to payers, and TDS is a tax term. The scan regex does not cover TDS (test/payer-wording.test.js:12). The PR body (item 7) makes this an owner decision.
- m5. src/convert.js:48 "Nothing would be left to pay out after deductions." is inaccurate when no deduction applies (gross rounds to 0, for example with a very large credits_per_usd). Low reach, but the wording is absolute.
- m6. contract/v1/examples.json:16 keeps "symbol": "MC" next to "label": "Credits". This is a contract example only, not payer output. Default unit_symbol is 'coin' (settings.js:12).
- m7. Payer copy hard-codes "Credits" (render.js:214-218, :298), so a tenant's renamed currency_name never reaches receipts. This is pre-existing (base hard-coded "Moneypenny Credits"), but the PR's text does not say so.

## Observations (true and disclosed, or pre-existing; no finding)
- Link host moneypenny.corporatetambola.com is still payer-visible: render.js:129 (href) and :220 (e-mail text); default at api.js:144. Disclosed as owner decision 4.
- MPC-<CODE>-... transaction IDs are still payer-visible: engine.js:158, render.js:112. Disclosed.
- Pre-existing invoices keep "Moneypenny Credits" in the snapshot description (engine.js:116 writes new snapshots only). Not rendered on receipts. Disclosed.
- Receipt numbering ITS/IN|EX and labels "Indian (INR)" / "Foreign currency" (render.js:31, :105; engine.js:44) remain invoice-series terms on a receipt. Nothing is untrue (no tax line, no GST wording, "Receipt type" label), but the owner should rule on it (PR item 5).
- Real person's name "Rajat Agarwal" appears in payer receipt copy (render.js:298, :150). Pre-existing, not added by this change.
- test.yml:44-45 keeps unpinned actions/checkout@v4 and setup-node@v4 in the original test job. Not added by this change; the new jobs are pinned.
- The brief's citation "payer-wording.test.js:69" does not appear in the PR body, CHANGELOG or commit messages. Line 69 is a setup line, so there is no claim to verify.

## Checks passed
- (a) Scanned payer outputs: USD and INR receipt pages, e-mail html/text/subject, balance JSON and widget, quote, health, both conversion error answers, invoice 404. None contains money penny, gst, tax or tax invoice (outside the disclosed link host). render.js has no payer-visible "invoice" word (only comments). Receipt has no tax line or GST wording. The owner-not-GST-registered comment (render.js:6) matches the brief.
- (b) Wire safety: no changes to routes (api.js untouched), signed HMAC (auth.js, delivery.js untouched), env var names, schema or migrations (migrations.gen.js untouched), or ledger code. engine.js change is a header and one snapshot description string. MPC prefix unchanged (engine.js:158). Display settings feed only display strings (gate.js:80, wallet.js:78-87, settings.js:241); no amount, balance or idempotency hash uses them.
- (c) Owner items 1-3 are truthful: routes.js:116-123 re-renders from the stored row; settings.js:83-84 falls back to DEFAULTS; PR says nothing checks the live DB. Item 1 is incomplete (M2).
- (d) Citations verified: convert.js:22, 23, 28, 48, 68; render.js:31, 105, 112, 124, 133, 176, 182, 214-218, 220; settings.js:8-11, 83-84, 241; engine.js:40-44, 116, 158; routes.js:45, 71, 118-123; api.js:85, 144; wallet.js:87; admin-page.js:4, 12; scan-words.js:6 (seven words); ai.test.js:249; package.json:3 (0.5.8); test.yml:36. 996a379 is +72/-1 on test.yml and deletes proof.yml (-78). PR body is 96 lines, 97 chars max, no ellipsis. RULES.md is regenerated, and test/rules-doc.test.js passes in CI. Mismatches: m2, m3.
- (e) CI evidence: see table. All runs on the exact head; claims match the logs.
- (f) Workflow: action pins are v4.4.0 commits (checkout 11d5960a..., setup-node 49933ea5..., verified against tags); top-level permissions contents: read; no secrets referenced; base_sha regex check (test.yml base-proof job) runs before any checkout; inputs reach shell only via env, and base_sha only via with:. No injection path found.
- (g) No secrets, tokens or live identifiers in added lines. Test data is synthetic (pw@x.com, Pat Example, a@x.com, b@y.com).

## CI evidence (head 212c184df9e633db038cbf90deb2cfac0423b800)
| Run | Event | Result |
|---|---|---|
| 50626793029 | pull_request (author) | test 495/495 both modes; "Word scan clean." |
| 50626808801 | dispatch (author) base proof | new test on base: 3 tests, 1 pass, 2 fail, "USD receipt page (view link): forbidden word found"; BASE PROOF OK |
| 50626816299 / 50626828070 / 50626832822 | dispatch (author) mutations A/B/C | MUTATION A / B / C CAUGHT |
| 50629796722 | dispatch (MNP-B3) base proof | BASE PROOF OK, same failure message |
| 50629812079 | dispatch (MNP-B3) mutation A | CAUGHT ("USD receipt page (view link)") |
| 50629832007 | dispatch (MNP-B3) mutation B | CAUGHT ("USD e-mail body (text)") |
| 50629846109 | dispatch (MNP-B3) mutation C | CAUGHT ("balance (json)") |
| 50621436855 | dispatch on 1cd9c23 (not head) | base_sha refused with "base_sha must be a 40-character lower-case commit SHA" |

## Verdict
FAIL. Major-1 (misleading pre-deduction US$ convert line, wallet.js:87 / test convert-widget.test.js:44) and Major-2 (already-issued invoices re-titled as receipts described only as "wording") both need owner decision or code change before merge. Wire safety, CI evidence and workflow security pass.

Cleanup: shallow clone at C:\ct\mnp-b3 and scratch logs under C:\ct were removed after writing this report. No PR state was changed; my only actions were four workflow_dispatch runs on the PR branch.
