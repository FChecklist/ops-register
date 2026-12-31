# Independent audit: minor-finding fix PRs for the three games (31 Dec 2026)

Project: CORP_TAMBOLA. Auditor did not build these changes. Read-only: no merge, deploy, live write, e-mail or payment.

| PR | Exact head | Base | CI on that head | Verdict |
|---|---|---|---|---|
| corporate-tambola #134 | 9820dcdc1113e748b16f4c4e3f3f7e0d9879ce97 | master | typecheck, each-file: success | PASS |
| corporate-bingo #86 | 4fd7cebd32374a5c999c4f8dcd1106e6d18688d2 | master | typecheck, each-file, zgame-source: success | PASS |
| corporate-luckydraw #71 | c7511e2d2a9505f90516b810911fc316723929e5 | feat/luckydraw-on-engine-2026-10-31 | typecheck, each-file: success | PASS |

## Checked
- Winner handling (#134): the new time check uses the same schedule the server already uses for claims; no case found where a correct winner is lost or a different one recorded.
- Mail claim-before-send (#134): the report mail releases its claim on failure and the claim lapses; the other mails already recorded their flag before sending on the base branch.
- Limits and claim filter (#86): no case found where a real player is newly refused beyond sharing one network allowance.
- Scheduled draw (#71): only unpaid games are left out, and the draw already refused those.
- Changed older tests: they now vote after the number is called. A local probe found no other old test passing only because of the new check in a way that drops what it asserts.
- Diffs: no secrets found by pattern scan.
- Refund page source (#86): the fragment matches the repository page apart from one redirect sentence; no "we/our/us". The live address forwards to the combined terms page.
- Local runs (the changed test files, the new tests, and for #71 the draw tests): all passed.

## Minor follow-ups (none blocks merge)
1. #86: the disabled page generator (tools/make-legal-pages.mjs lines 21 and 47) still holds the older refund-page title and description. Correct it before the generator is ever re-enabled.
2. #134: a few narrow robustness points in the winner-record path are noted in the private report.

## Not verified
Real D1 (tests use a local stand-in); real phones or browsers; live behaviour of the changed code (not deployed); real mail sending; the full test suites locally (CI results relied on); the separate control tool deployment.
