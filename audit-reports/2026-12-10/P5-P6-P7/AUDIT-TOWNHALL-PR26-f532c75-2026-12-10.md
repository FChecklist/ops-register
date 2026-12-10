# Audit record: townhall-records PR 26, head f532c75d6db7c2785f0e6b0816827607dbd92055 (10 Dec 2026)
Record: AUD-P6-PR26-2026-12-10. Change: hide and pre-tick the "I agree" tick box (owner order 10 Dec).
Verdict: **FAIL (both audits). NOT deployed.**

## Blocker (confirmed by reading the head file)
apps/api/public/assets/desk-end.js line 156: the new comment "// Hidden by owner order ..." is placed mid-line and ends the line, so the declarations after it (`const slot = h("div"), why = h("div", { class: "why-off" });`) are inside the comment. secRecreate() then uses slot and why (line 172 and upd()), so "End or move > Recreate this event" fails with a ReferenceError. Not caught by the tests (they check text only).

## Other findings
- Audit A: dead message "Please tick \"I agree\" first" remains in desk.js (line 139); upd() message "Tick the box to agree to the terms" remains in desk-end.js (line 165). Both now misleading.
- Audit A: version mismatch. package.json, version.json and release.json say 0.3.2; the test header says 0.3.3 and CHG-TOWNHALL-20261210-002; CHANGELOG has no 0.3.3 entry.
- Audit A: consent wording. Acceptance is now the button press. On the recreate screen the button reads "Create the new event" and the terms are collapsed under "Read the terms". Suggest explicit agreement wording on that button.
- Audit B: item 9 NO. `bun test apps/api/test/hide-agree-box.test.ts`: 2 pass, 1 fail ("do not unhide" wording: the file says lowercase "do not unhide" at line 156; the test expects "Do not unhide").
- Audit B item 10: no CI checks on this branch.

## Deploy target (a second blocker, not an audit result)
apps/api is the Townhall app. docs/DEPLOY-NOTES.md: "LOCAL USE ONLY until the owner orders a deploy"; it needs a new D1 database, Pages secrets and an Ed25519 signing key. This PR is not a fix to a live product; deploying it would be the app's first production launch. Not done.

## To proceed
1. Fix line 156 (comment on its own line), the 0.3.3 version and CHANGELOG entry, the dead messages, and the test wording.
2. Re-audit on the new head (A and B), CI or a passing test run.
3. Owner order for the first production launch of the Townhall app (per DEPLOY-NOTES), with its D1 and secrets steps.
