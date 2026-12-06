# Corporate Housie 1.17.8: independent audit A (6 Dec 2026)

PR https://github.com/FChecklist/corporate-tambola/pull/56, head `69b5a29897d35f6fd2568e0ffba086c8c123b5e8` (verified from the PR), base master `348612e` (live 1.17.7).
Ran on the partner laptop in a new folder, C:\work\g3\aud-housie1178-A, using a git bundle from the main laptop. bun 1.4.4, one test file at a time. No deploy.

## Verdict: PASS

| # | Check | Result |
|---|-------|--------|
| 1 | Stale device e-mail after a console hand-off | PASS. `keep.js` TAB now has `ctz-email` and `ctz-phone`. In a console tab, CTK reads them only from sessionStorage. The `signin.js` hand-off clears `ctz-email`, `ctz-phone` and `ctz-login-email` from sessionStorage. `ctz-login-email` is not a KEEP key, so it is read from sessionStorage only. The `zc.js` bootstrap in a console tab uses `wh.email` only. `zc.js:59` and `zc-flow.js` step 5 read through CTK, which is tab-only and empty. Test: the header and contact field do not show the old address, and the device's own localStorage copy is unchanged. |
| 2 | whoami never returns a game contact e-mail | PASS. `/api/whoami` calls `orgEmail(env, org, true)`, which reads only `orgmail/<org>`. The mail paths still use the contact fallback, as intended. |
| 3 | Normal non-console sign-in | PASS. Outside a tab, KEEP still writes `ctz-org`, `ctz-alt` and `ctz-email` to localStorage. In a tab, `set` now ends tab mode only for a new `ctz-org` (before: anything except `ctz-alt`). `site.js:254` sets `ctz-org` first, so a fresh sign-in typed in a tab still ends the tab and keeps the e-mail on the device. Passing: signin-one-page 10/10, loginpass-sweep 1/1, console-free-path 6/6. |
| 4 | Prices, payment, PAY_VIA_CONSOLE, CSP, brand | PASS. The diff touches only keep.js, signin.js, zc.js (1 line), zc-flow.js (step 5), worker.ts `orgEmail` and whoami, tests, version files and docs. Grep of the diff finds no PAY_VIA_CONSOLE, price or CSP lines. |
| 5 | New tests fail when the old fallback is restored | PASS. Each mutation was restored with `git checkout` afterwards, and the tree was clean at the end. M1: TAB without ctz-email/ctz-phone makes console-handoff fail 1. M2: the hand-off not clearing the session e-mails makes it fail 1. M3: whoami without `sealedOnly` makes whoami-email fail 1. M4: restoring only the old `zc.js` bootstrap fallback is NOT caught (4/4 still pass). This is not a defect: with M1 and M2 in place that line can no longer reach a device value, so it is a second line of defence that no test covers on its own. |
| 6 | Version 1.17.8 and tests | PASS. package.json, releases.json (top entry), CHANGELOG and KNOWLEDGE/24 all say 1.17.8. Passing: console-handoff 4/4, whoami-email-1-17-8 1/1, release-1-11-2 15/15, releases 2/2, console-bridge 13/13, version-stamp 4/4, console-audit-fixes 8/8, release-1-11-1-docs 15/15, ai-mail 14/14. The first, cold run of release-1-11-2 gave 1 timeout-like fail on A1 (16 s); A1 alone and the whole-file rerun both passed (15/15, 1.1 s). The full suite was not run. |

## Notes (non-blocking)
- M4 above: an optional unit test could pin the `zc.js` console-tab line on its own.
- Optional bridge.ts `orgmail` write on redeem: not done, as the builder stated. Until it is, an account with no `orgmail` has no e-mail in the header. That is safe.
