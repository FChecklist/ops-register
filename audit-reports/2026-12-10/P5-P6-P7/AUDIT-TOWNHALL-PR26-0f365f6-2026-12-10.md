# Audit record: townhall-records PR 26, head 0f365f6491af5d669795574c30d7e185a8a64129 (10 Dec 2026)
Supersedes f532c75 (FAIL, AUDIT-TOWNHALL-PR26-f532c75-2026-12-10.md) and f299fe3 (A FAIL on CSS; B PASS).

Fixes applied on the branch in order:
1. f299fe3: comment on desk-end.js:156 no longer swallows slot/why; dead tick messages removed; version 0.3.3 (version.json, release.json, CHANGELOG, KNOWLEDGE-MAP).
2. 0f365f6: the `hidden` attribute did not hide the label, because townhall.css `.choice{display:flex}` has no [hidden] rule. Both labels now use style "display:none". Tests updated.

Audit A (adversarial, Sonnet) on 0f365f6: PASS. Box hidden by inline style (no overriding rule found); pre-ticked; acceptTerms:true and termsVersion sent on both paths; identifiers in scope. Notes: recreate screen ignores agree.checked (harmless); tests are text-only and would miss a CSS override or a runtime change.
Audit B (checklist, Haiku) on 0f365f6: items 1-9 YES, PASS. Item 10: no CI on this repo (0 check runs).
Tests: hide-agree-box.test.ts 3 pass. Site and version tests 339 pass (earlier head).

## Deploy status: NOT DEPLOYED
- Both audits pass on the exact head. Deploy gate (2 PASS) met.
- Blocker: apps/api is not a live product. docs/DEPLOY-NOTES.md says "LOCAL USE ONLY until the owner orders a deploy"; a first deploy needs a D1 database created, migrations 0001-0002 applied, Pages secrets (signing key etc.) set, and smoke tests.
- Owner question: "Shall I deploy the Townhall app (apps/api, first launch) with PR 26, or hold until you order the launch with its D1 and secrets steps?"
- Rollback: none (no prior deployment of apps/api). Record the deployment id when it happens.
