AUDIT: PASS
Head audited: 1b2bb8d4b3274fd70b2e308d4ab09e0f7aceba71 (independent session)

Repo FChecklist/veridian-dpdp, PR 60, base main 4b4411ee10d32efb24b13efe878bf8b93441e2c4, branch feat/ux-od-2026-12-23-dpdp. Owner decision OD-10 (DPDP, row D1, laptop first). Two commits: aab7877 (feature), 1b2bb8d (release 0.3.0). 34 files, +293 / -42. Read from the local worktree C:\ct\build\w-dpdp-od (HEAD equals the PR head; nothing edited) and from GitHub.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. Only 3 of the 7 fields in OD-10 are built. The owner accepted option A for all seven ("where kept, who looks after it, why held, who else receives it, nominee relationship, why withdrawn, how deleted"). Five are held back as OWNER-DECISION. The reasons are sound (see the table) and none is a plain fix in disguise, but the owner must be told plainly that this PR delivers part of OD-10, not all of it. The review (fable-review.md, D1) said the placeholders of "Why do you hold it?" and "Who else receives it?" already name the usual answers; the builder chose not to use them, for a legal reason. That is a product call for the owner, not a defect. Evidence: dpdp-app/src/components/IcpWeek.tsx:228 and :233 (still typed), ProvePanel.tsx:158 and :296, MyData.tsx:124.
2. Version order with other open PRs. This PR sets 0.3.0. PR 55 (open, head abf6502c) is titled 0.3.2, PR 59 (open, head 10552715) is titled 0.4.0, and PR 56 (open, head b15b3685) also changes package.json and version.json. If PR 55 or 59 merges first, 0.3.0 would be a lower number than main, and about 25 files here would need renumbering (and the reverse if this merges first). Order not decided here, as instructed. Evidence: `gh pr view 55/56/59 --json files`.

### Minor
1. Each dropdown offers exactly one usual answer, and two of them are school words ("School ERP", "Admissions office"; dpdp-app/src/lib/usual-answers.ts:17-21). A firm whose answer differs now takes two steps (pick "Other (write it)", then write) where it took one before. This matches the task's test for these fields (the old placeholder's exact words plus "Other"), so it is not a failure; the list content is for the owner.
2. The 44 px rule is right in code (dpdp-app/src/components/ChoiceOrText.tsx:26, `minHeight: 44` applied to the select at :30 and the box at :43; the shared `field` style in IcpWeek.tsx:20 and ProvePanel.tsx:17 sets no height that could override it). But the only test is a source-text check (usual-answers.test.ts, `expect(widget).toContain("minHeight: 44")`); no browser test measures the height. Weak test for this one point.
3. dpdp-app/src/components/IcpWeek.tsx:188: a missing space between two attributes (`label="Where it is kept (optional)"ownLabel=`). It compiles and the browser test for this field passes on CI; cosmetic only.
4. dpdp-app/src/components/IcpWeek.tsx:188: the add-a-line control's accessible name changed from "Where it is kept" to "Where it is kept (optional)". No guide entry and no test uses the exact old name (catalog.ts has no register "Where it is kept" target; the browser test matches by part of the name), so nothing breaks.
5. dpdp-app/src/components/ChoiceOrText.tsx:34: moving from a usual answer to "Other" starts the box empty, so a person who goes Other (own words) to usual answer and back to Other loses the words typed in that unsaved form. Saved data is not affected.
6. The unit tests under "the screens use the dropdown" (usual-answers.test.ts) match source text. They are backed by real browser tests (icp-week.spec.ts:88 and :118), so the fix rows are not weak overall.
7. dpdp-app/public/version.json says "released": "2026-12-23" for a version that is not deployed. The change text and both changelogs say "not deployed", and the builder brief asked for this dating; noted so nobody reads it as a live release.
8. No browser test checks that a person's e-mail written in the new "Other" box is refused. The code path is unchanged (ProvePanel.tsx:120 still checks `reference`), so the guard holds.

## Judgement on the seven points asked

1. Three built fields. CONFIRMED.
   - Dropdown with "Choose…", the usual answer, "Other (write it)": ChoiceOrText.tsx:36-38. Lists are the old placeholders word for word: usual-answers.ts:17 "School ERP" (was `placeholder="e.g. School ERP"`), :19 "Admissions office", :21 "Admin office, cabinet 3".
   - Used at IcpWeek.tsx:188 (add a line), :223 (Classify, where kept), :224 (who looks after it), ProvePanel.tsx:145 (where the original is kept).
   - Stored shape: the same state variables feed the same payload lines, unchanged in the diff: `...(where.trim() ? { whereHeld: where.trim() } : {})`, `whereHeld: whereHeld || null, holderLabel: holder || null`, `...(reference.trim() ? { reference: reference.trim() } : {})`. "Other" stores the written words (usual-answers.ts:31-33); the marker `__other__` is never stored. maxLength 160 / 120 / 200 kept.
   - Older record with other words: the Editor mounts fresh each time it is opened (IcpWeek.tsx:176), its state starts from the stored text, and ChoiceOrText.tsx:24 starts on "Other" when `choiceOf` returns OTHER (any non-empty text not in the list, usual-answers.ts:25-29), with the box showing `value` (:43). Proven in the browser at icp-week.spec.ts:110-115 (save "Accounts laptop", reopen, select value `__other__`, box holds "Accounts laptop"). Case differences and stray spaces also open on Other unchanged (unit test). Prove records have no edit screen, so "opens on Other" does not apply there.
   - 44 px: see Minor 2.
2. Five held-back fields. Reasons sound; see table.
3. The two Prove browser tests. CONFIRMED not weakened. Diff of dpdp-app/e2e/icp-week.spec.ts: the only removed lines are the two `.fill("Admin office, cabinet 3")` lines, each replaced by `.selectOption("Admin office, cabinet 3")`. Every earlier `expect` is still there (21 at base, 32 at head). The added check `toContainText("kept at Admin office, cabinet 3")` is real: ProvePanel.tsx:156 prints "kept at" plus the stored reference, so it proves the chosen words were saved. Version test: release-0-2-2.test.ts moved four values from 0.2.10 to 0.3.0 and nothing else.
4. Version bump. CONFIRMED they agree: package.json, public/version.json, `SITE_VERSION` in src/lib/public-surface.mjs and functions/api/status/_health.ts, the label in scripts/site-health.mjs, both changelogs, KNOWLEDGE-MAP.md, and 18 served pages. A word-level diff of all 18 HTML files shows the version number as the only change on each (17 footers plus one long footer line). The only "0.2.10" left is history (changelog entries, docs/TESTING-HISTORY.md, a header comment in src/lib/mark139-mail.test.ts). CI's "one version everywhere" and "every footer" tests pass. Other open PRs: see Medium 2. Guide wording: src/lib/guide/catalog.ts:240, one step changed from "type where the original is kept, for example..." to "pick 'Admin office, cabinet 3' or 'Other (write it)' and write the place"; the field target is unchanged.
5. Nothing out of scope. CONFIRMED. No migration, no SQL, no Supabase function, no database code, no payment code, no price, no consent or legal wording (the HTML changes are the version line only). functions/api/status/_health.ts is a Cloudflare Pages health route and only its version constant and comment changed. No secrets in the added lines; the CI bundle scan reports service_role = 0. Wording rules: no "I / my", no "Rs", no tick box or Accept button added.
6. Force-push. CONFIRMED none after the PR opened: the PR timeline holds two "committed" events and no "head_ref_force_pushed" event. The one force-push before the PR existed (disclosed by the builder) cannot be seen from the PR and was not verified.
7. CI on the exact head. CONFIRMED. Run 51312146893, head SHA 1b2bb8d4b3274fd70b2e308d4ab09e0f7aceba71, event pull_request, success. Job "dpdp-app (typecheck, lint, test, build, bundle key scan)": success, 1321 pass, 0 fail across 86 files, including the 9 new OD-10 unit tests. Job "dpdp-app e2e (...)": success, 240 passed, 5 skipped; it runs the whole e2e folder, and the log shows icp-week.spec.ts:77, :88 and :118 passing. No other checks are attached to the PR. The deploy, live-smoke and site-health workflows are manual and did not run.

## Table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| OD-10 where kept (add a line and Classify) | BUILT | CONFIRMED | Dropdown "School ERP" plus "Other (write it)"; same `whereHeld` text stored; older words reopen on Other; browser test icp-week.spec.ts:88 passes on CI. |
| OD-10 who looks after it | BUILT | CONFIRMED | Dropdown "Admissions office" plus Other; same `holderLabel` text; browser test picks it and reads it back after reopen. |
| OD-10 where the original is kept (Prove) | BUILT | CONFIRMED | Dropdown "Admin office, cabinet 3" plus Other; same `reference` text; tests at :118 and the two changed tests show "kept at ..." from stored words. |
| OD-10 why held (purpose) | OWNER-DECISION | NEEDS OWNER | Sound: the purpose is what the notice and consent rest on; a one-item list would steer firms to a purpose that may not be theirs. Not a plain fix. |
| OD-10 who else receives it | OWNER-DECISION | NEEDS OWNER | Sound: in this app "the Board" is the Data Protection Board (catalog.ts breach entries), so "Board" as a usual recipient would mislead. |
| OD-10 nominee relationship | OWNER-DECISION | NEEDS OWNER | Sound: no placeholder exists (MyData.tsx:124), so any list is new product wording. Lowest-risk of the five; the builder recommends building it (option A). |
| OD-10 why withdrawn | OWNER-DECISION | NEEDS OWNER | Sound: placeholder is only "A few words why" (ProvePanel.tsx:158); a list would be invented wording on an evidence record. |
| OD-10 how deleted, or why not needed | OWNER-DECISION | NEEDS OWNER | Sound: the deletion method is evidence under the erasure rule and no usual answers exist (ProvePanel.tsx:296). |
| release 0.3.0 (minor, not deployed) | BUILT | CONFIRMED | All version places agree and are pinned by a passing test; may clash with open PRs 55, 56, 59 (Medium 2). |

## Not verified
- No install, build or test was run locally (RAM rule). The statement that one guide test also fails locally on main, because it needs files only CI copies in, was not reproduced; the CI workflow does fetch and copy fixtures before `bun test` (dpdp-app-ci.yml:55-70), which fits the statement.
- The rendered height of the controls (44 px) and the layout at laptop and 360 px widths were not viewed in a browser.
- Which 5 browser tests are skipped, and whether the same 5 are skipped on main; this PR's diff adds no skip.
- The builder's force-push before the PR opened.
- The builder's PR note file od-dpdp-pr.md was not found in the build-results folder; the PR body on GitHub and od-dpdp.csv were used instead.
- No live site, live database or deployed version was checked; nothing is deployed by this PR.
- The version numbers inside PRs 55, 56 and 59 were read from their titles and file lists only, not from their diffs.
- GitHub branch-protection settings (which checks are marked required) were not read; both checks attached to the PR are green.
