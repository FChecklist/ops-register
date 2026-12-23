AUDIT: PASS
Head audited: 22a7cd30750d46bca259540832cee6e8390e022b (independent session)

Repo FChecklist/corporate-bingo, pull request 40, base master c1f45848821335de3db3bad1a5ff425eea9c1915 (ancestor of the head, 3 commits on top: acfa8dc fix, 996ed05 test, 22a7cd3 records). Head confirmed with `gh pr view 40 --json headRefOid`. 36 files, +188 / -52.

How it was checked: whole diff read; the product tree at the exact head extracted read-only from the local git object store (no install, no build, no test run); every `checkbox` occurrence under apps/web/public (not vendor/) read with its label; own searches for `type="checkbox"`, `type: "checkbox"`, `.type = "checkbox"`, `setAttribute('type'`, role=checkbox/switch, aria-checked, "I agree", "I understand", "I accept", "I confirm", "Accept", "agree", "tick", "acknowledg"; the guard test's rules re-run by hand (same regular expressions, in a throwaway script) on the base and on the head.

## Findings

### Critical
None.

### Major
None.

### Medium
M1. apps/web/test/no-tickbox-confirmations.test.ts:26-38 (AGREE and CONFIRM_BOX): the guard can pass while a confirmation tick box or an agree button exists. It is a line-by-line text scan, so:
- a button label set from a script string is not caught unless it contains "I agree / I accept / I understand / I confirm": the Accept / Agree rule (line 34) needs a literal `>` before the word, so `el("button", { text: "Accept" })` or `b.textContent = "Agree"` passes;
- a tick box is flagged only when the SAME line also holds data-box, required, agree, consent, confirm, understand or accept; a confirmation box labelled for example "Yes, cancel the game", or one whose label is on the next line, passes;
- `role="checkbox"` / `role="switch"` buttons are not looked at;
- only .js / .mjs / .html under apps/web/public are read; text the server sends (apps/edge/src) is outside it.
Today this does not hide anything: my own search of the head found no such case (see the table). It is a weakness of the guard for future changes, not a defect in this change.

### Minor
m1. Commit trailer: all three commits end with `Co-Authored-By: Claude Opus 5.5`, the owner asked for `Claude Sonnet 5.5`.
m2. apps/web/test/no-tickbox-confirmations.test.ts:64 (allowedBy): an allow-list entry excuses the whole line it sits on, so extra agree wording added to the same consent.js line would pass. The entries themselves are exact, documented and checked for staleness (lines 93-100), and a tick-box hit can never be allow-listed (good).
m3. Old code comments that still talk about ticking Terms boxes remain and the guard does not see them: apps/web/public/z.js:51, :553, :756; apps/web/public/zc.js:1185, :1336; apps/web/public/helpdesk-approve.js:2; apps/web/public/pack/zc-flow.js:681, :709, :724. Comments only, nothing on screen. Row TB-BNG-04 fixed two comments (guide.js:440, google.js:49), not these.
m4. OD-TB-1 is narrower than the real set. It names K1.A, K1.B, K2.A, K4.A. The same file also holds K4.B ("I am 18 or older."), K5.A ("I will not charge any player...") and K6.A ("I am allowed to use these names...") at apps/web/public/consent.js:15, :17, :18: also first-person record sentences, also not shown on screen, also pinned to apps/edge/src/consent-text.json. They do not use an agree word, so the guard neither flags nor lists them. The owner question should cover them (and the server-only K7, K9) so one answer settles all of it.
m5. The builder says the guard fails on the base with 5 hits (guide.js 130, 148, 440, 447, 462). My re-run of the same rules on base c1f4584 gives 6: those five plus google.js:49 (the old "Terms box ticked" comment). Harmless: fails before, passes after.
m6. apps/web/public/guide.js:448: `needs()` now skips every tick box, including one marked `required`. Right for today (no required tick box and no data-box exists at the head); a future required tick box would not be explained under a greyed button. The guard would flag `required` on a checkbox line.
m7. apps/edge/src/releases.json:5 `"commit": "unverified"` for 1.9.1: honest placeholder, to be filled at merge/deploy.

## What I confirmed

- Fix text (apps/web/public/guide.js): line 130 old keys "Please tap Allow to agree", "Please tick the box to continue", "Please tick the box to join", "Please agree to join Refer & earn" removed, the four live keys kept; line 148 now "Press the confirm button at each step."; lines 440-449 `needs()` returns early on a tick box; line 463 the "tick the agreement" branch is gone. apps/web/public/google.js:49 comment only; the check and the message on line 50 are unchanged.
- Server side: no string "tick the box", "Allow to agree", "agree to join", "Please tick", "Please agree" in apps/edge/src or packages at the head (only the 1.9.1 release note mentions them). So removing the help keys loses nothing.
- Guard before/after: same rules on base = 6 hits outside the allow-list (fail); on head = 0 hits, 5 allow-listed lines, all in consent.js (pass). The guard also tests itself (11 sample lines, positive and negative).
- Departure (allow-list not payment-only): honest. apps/web/public/consent.js:31-36 `C.html(kind)` puts on screen only the notice line with the three links and the Terms version, plus the K3 sentence when kind is K3 (line 34). No other file reads `CBConsent.text` (searched every script and page); K1, K2, K4, K5, K6 sentences are sent as record keys only (`C.payload`: version, point names, notice true). They equal apps/edge/src/consent-text.json and apps/edge/test/consent.test.ts (section 5) holds page and server together, so rewording them in this pull request would have meant a server and consent-version change. Each entry carries kind `consent-record-owner-decision` and names OD-TB-1; the test pins that the only `payment-consent` entry is K3. Changelog, KNOWLEDGE and the commit message all say so.
- Tick boxes at the head (all of them): zc.js:351 and :1155 (pick a prize), :819 (bring your people list), :852 (Prize given), :1074 (hide guest names); pack/zc-flow.js:542 (pick a prize), :776 (link shared, a self-mark on the Ready list, kept in the browser), :792 (Prize handed over); pack/runbar.js:56 (Prize given). All choose or mark something; none is an agreement or a confirmation that gates a step. No `data-box` anywhere. No "Accept" word anywhere in product code. Cancel (zc.js:755-763): three plain buttons. Co-host (zc.js:1104): one button. Help Desk (helpdesk-accept.js:57-64): one "Allow" button plus "Not now". Join page z.js: notice line only. No real confirmation tick box missed.
- pack/zc-flow.js:684-691 has fallback branches for `CBConsent.load` and `window.TermsBox`; Bingo's consent.js defines neither, so only the `C.wire` branch runs (no box drawn).
- Outside the listed rows: nothing. Not changed: apps/edge/src/pay.ts, consent.ts, consent-text.json, consent.js, zc.js, z.js, pack/, wrangler files, any price, refund wording, seller identity, PAY_VIA_CONSOLE, TEST_MODE, switches. The 25 page changes are the footer version line only (1.9.0 to 1.9.1), legal pages included; site-shell.gen.ts the same. No secret, no personal data added.
- Existing tests: apps/edge/test/bingo-1-8-3.test.ts and apps/web/test/bingo-1-8-3.test.ts change only the pinned literals (1.9.1, cb-game-v43, seed list gains v43); no assertion removed or loosened. No other test file touched.
- Cache: zsw.js and autoupdate.js both cb-game-v43; justified (guide.js and offline.html are in the saved file list).
- Version: 1.9.1 in version.json, package.json, apps/edge/package.json, releases.json (top), CHANGELOG.md, KNOWLEDGE.md, site-shell.gen.ts, every page footer. Only leftover "1.9.0" in product code is the file header of zc-flow-quick.js (the version that file was written in; correct).
- Owner wording rules: the one new on-screen sentence ("Press the confirm button at each step.") has no "I / my", no currency, no place name. Devanagari mark and its test untouched.
- CI for the exact head: run 51364579827 (workflow "tests", pull_request, head 22a7cd30..., success). typecheck pass, each-file pass (log line: files=196 pass=2673 fail=0), zgame-source pass. No other check ran or exists on this head. Note: master has no branch protection on GitHub, so "required" is the project's rule, not enforced by GitHub.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| TB-BNG-01 | FIX | CONFIRMED | guide.js:447-449 skips tick boxes, :463 hint branch removed; guard hit on base (447, 462), none on head; test line 105-106 pins it. Text scan, code path not run (see M1). |
| TB-BNG-02 | FIX | CONFIRMED | guide.js:148 now "Press the confirm button at each step."; base hit, head clean; pinned at test line 107. Matches zc.js:755-763 (plain buttons). |
| TB-BNG-03 | FIX | CONFIRMED | Four dead keys removed at guide.js:130; server sends none of them at the head; base hit, head clean. |
| TB-BNG-04 | FIX | CONFIRMED | Comments only (guide.js:440, google.js:49). Other stale comments remain (m3). |
| TB-BNG-05 | ALREADY-OK | CONFIRMED | zc.js:755-763: three confirmations, plain buttons, no input. |
| TB-BNG-06 | ALREADY-OK | CONFIRMED | zc.js:1104 one button; consent.js:35 notice line with links, no input (edge consent test asserts 0 inputs for K1-K6). |
| TB-BNG-07 | ALREADY-OK | CONFIRMED | z.js has no tick box; helpdesk-accept.js:59 one "Allow" button, sends consent:true. |
| TB-BNG-08 | OWNER-DECISION | NEEDS OWNER | All nine boxes choose or mark something (prize, Prize given, link shared, hide names, people list); none is a confirmation. Right to leave. |
| TB-BNG-09 | OWNER-DECISION | NEEDS OWNER | K1/K2/K4 sentences are not shown on screen and are pinned to the server copy; rewording is a consent-version change. Right to leave; the question should also name K4.B, K5, K6 (m4). |
| TB-BNG-10 | ALREADY-OK | CONFIRMED | K3 untouched (consent.js:12, pay.ts not in the diff); allow-listed as the single payment-consent entry and pinned. |

## Not verified
- The test suite was not run by me (no install, low memory); the guard result is from re-running its rules by hand and from CI.
- Nothing was opened in a browser; "not shown on screen" is from reading consent.js and every caller.
- Whether the server "has not sent the old messages since 1.5.2" (history); only that it does not send them at this head.
- The registry, database version rows and any deploy (the change says "not deployed").
- The corporate-luckydraw rows of the same CSV (TB-LD-*): a different pull request.
- The pull request description text on GitHub (OD-TB-1 / OD-TB-2 wording there) was not compared word for word with the CSV.
