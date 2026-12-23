AUDIT: PASS
Head audited: 7bd7670178ea59600b6e7834431321b01787103e (independent session)

Repo FChecklist/corporate-bingo, pull request 39, base master 62e154db44d388d56b2e95d80ee2022a5179a783 (merge of PR 38). State OPEN, mergeable, three commits (173acd5f, 9c92d6ce, 7bd76701). Audited 23 Dec 2026 from the diff, the files at the head, the registry file and CI. Nothing was installed, built, pushed or commented.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
None.

### Minor
1. `KNOWLEDGE.md:3` (not touched by this PR, same file, two lines above the fixed line): the paragraph still says "The code contains the live production commit `f17d1906d8a7`" and gives the pre-deploy check `git merge-base --is-ancestor f17d1906d8a7 HEAD`. The fixed line 5 now names `bbd5a11617a9` as the commit recorded live. The two lines name different "live" commits in one file. The old line is not wrong as an ancestry check, but a reader can take it for the current live commit. Outside the three rows; a later docs fix.
2. `.github/workflows/tests.yml:5-6`: with the new trigger, a merged pull request is tested twice (once on the pull request, once on the push to master), about 6 minutes of runner time each. No `concurrency` group. Not a fault, a cost; harmless on free runners.
3. Branch `master` has no branch protection (`gh api .../branches/master/protection` answers "Branch not protected"). "Required checks" (typecheck, each-file, zgame-source) are therefore a team rule, not enforced by GitHub. The new push trigger reports a red master after the fact; it does not stop a bad merge. Not caused by this PR.

## Checks made

### AUD-BNG-01 (`KNOWLEDGE.md:5`)
- Diff: one line replaced, nothing else in the file.
- Registry `FChecklist/ops-register` `VERSIONS.csv` (default branch, read with `gh api`), newest row for the Bingo address (file line 74): version 1.8.11, date 2026-12-13, commit `bbd5a11617a9`, "Pages deploy 69616765 from bbd5a11 (PR 30 ...)", "rollback 03370cfe-4dc3-4990-888d-3d9a30bbbc73 (commit 30d5181, 1.8.8)". Every value in the new line (1.8.11, commit, PR 30, deploy id, full rollback id, 1.8.8) matches that row character for character.
- "master holds 1.9.0 (PR 38), not deployed": `version.json` on master says 1.9.0; master head 62e154db is "Merge pull request #38". The registry has no row after 1.8.11 for this address. Matches.
- The 7 Dec notes (1.8.5, `releasedAtIST` placeholder, claim pause off) are kept as history and plainly marked "has not been re-checked against 1.8.11". Honest.
- The line says "the registry ... records the live site as", not "the live site is". It does not overclaim.
- Docs only, so there is no test; none is possible.

### AUD-BNG-04 (`apps/edge/src/worker.ts`)
- Diff: exactly two lines changed. Line 395 is inside a `/** ... */` block (a ` *  ` line); line 1967 starts with `//`. In both, the only change is "30" to "45". No code token changed. Comment-only: confirmed.
- Code at the head: line 1970 `writeOverFull(env, req, now, "claims", (e.pack ?? 0) * 45)`; unchanged by this PR (it is a context line in the diff). 45 is what the code uses.
- No "pack x 30" is left in the file. The other floors (over: pack x 3, line 2150; vote: pack x 60, line 2173) have no comment that names a figure wrongly.
- No test changed, added, weakened or deleted.

### AUD-BNG-06 (`.github/workflows/tests.yml`)
- Diff: two lines added under `on:` (`push:` and `branches: [master]`), nothing else. `pull_request` and `workflow_dispatch` kept. The three jobs, `permissions: contents: read`, and every step are byte-identical context.
- Syntax: valid YAML, correct indentation (`push:` at the same level as `pull_request:`, `branches:` nested under it). GitHub parsed the file at this head and ran it (run 51358282130), so the file loads.
- Scope: `branches: [master]` limits push runs to master; other branches run only through their pull request, as before.
- Loop: none possible. The workflow has read-only permission and no step commits, pushes or tags.
- Not yet seen working: the push trigger fires only after a merge to master. The PR says so.

### What the builder did not mention
- Files changed: only the three named (`.github/workflows/tests.yml` +2 -0, `KNOWLEDGE.md` +1 -1, `apps/edge/src/worker.ts` +2 -2). Nothing outside the three rows.
- No change to tests, assertions, product flow, payment code, prices, seller identity, legal text, TEST_MODE or any switch.
- No secret, key, e-mail address, phone number or personal data in the diff. Deploy and rollback ids are public-registry identifiers, not credentials.
- Wording rules in the new text: no "I / my", no "Rs", no tick box or Accept wording, no place names.
- No version bump and no CHANGELOG line: the PR states this and the reason (docs, comment and CI only; CHANGELOG has one section per released version). `version.json` stays 1.9.0, so `apps/edge/test/version.test.ts` is not affected. Accepted.
- Three ordinary commits, no sign of a force-push changing the audited head.
- The PR's "Not verified" section is present and accurate (live site not read; push trigger not seen; no local test run).

### CI on the exact head
`gh pr checks 39`: typecheck pass (10s), each-file pass (6m16s), zgame-source pass (7s). Run 51358282130, event `pull_request`, conclusion success; all three jobs report head_sha 7bd7670178ea59600b6e7834431321b01787103e. These three are the only jobs in the only workflow; none skipped, none missing. The builder's report of this run is correct.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-BNG-01 | FIX | CONFIRMED | Line 5 matches the newest registry row for the address (1.8.11, bbd5a11617a9, PR 30, deploy 69616765, rollback 03370cfe-... = 1.8.8); master 1.9.0 from PR 38 stated as not deployed; old notes marked not re-checked. Docs only, no test possible. |
| AUD-BNG-04 | FIX | CONFIRMED | Two comment lines only (395 in a block comment, 1967 a `//` line), "30" to "45"; code line 1970 uses `(e.pack ?? 0) * 45` and is unchanged. |
| AUD-BNG-06 | FIX | CONFIRMED | Only `push: branches: [master]` added; jobs and permissions unchanged; valid YAML, master only, cannot loop. Trigger itself not observable before a merge (stated). |

## Not verified
- The live site: `/version.json` on the Bingo address was not read. "1.8.11 is live" rests on the registry row alone, as the PR says.
- That the registry row is itself right (deploy 69616765 and the rollback id were not looked up in Cloudflare).
- The push trigger in action: it can only be seen after a merge to master.
- Whether any test pins the claims floor at 45 (no test was searched or run; the change is comment-only, so none is needed for this PR).
- The test counts inside the each-file job (the log was not read line by line; the job conclusion is success on the exact head).
- No local run of any test, typecheck or build (by rule).
