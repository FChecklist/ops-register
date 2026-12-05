# Corporate Bingo 1.8.1, question marks: independent audit E on d4b7c35

- Repo FChecklist/corporate-bingo, branch `bingo-question-marks`, head **d4b7c35** (fix round 3 on d3f10ed, b6bb55e, c1f7dd2). Worktree C:\ct\bgqm. I only read it, plus one throwaway probe file that I added and deleted (`git status` clean afterwards).
- Live today: `https://bingo.corporatetambola.com/version.json` gives `{"commit":"fde13e1f3059","dirty":false,"version":"1.8.0"}`. `git merge-base --is-ancestor fde13e1 d4b7c35` returns 0, so the **live commit is an ancestor of the head**. origin/master is 1e7fb7e (the PR19 merge), and `git diff fde13e1 origin/master` is empty.
- Console: FChecklist/corporate-console, branch `game-pack-question-marks`, head **e53f51c** on base 0328e97. Worktree C:\ct\cpqm, read only.
- Nothing committed, nothing pushed, no deploy. Free RAM was 0.80 to 0.93 GB the whole time. Every test file ran alone with `bun test --isolate <file>`.
- I read audits A, B and C as history. I did not read audit D before my own checks were done.

## Angle taken

I did not replay the pages one by one. I started from the full diff against what is live (fde13e1..d4b7c35) and accounted for every changed file. I then probed what the diff could break: node identity while typing, roles, public pages, the service worker, the release records and the pack.

## 1. Full diff from live (fde13e1..d4b7c35): 36 files, +571 / -61

| Group | Files | What changed | Verdict |
|---|---|---|---|
| Feature | `zc.js` (106 lines changed), `zc.css` (+10), `pack/zc-flow.js` (+25), `pack/zc-flow.css` (+7) | Question marks: qMark/qWhy/qPatch/qHeadIn, fieldErr on client checks, serverField for known 4xx refusals, S.saved/S.bad, qClear in setP | in scope |
| Tests | `test/question-marks.test.ts` (new, 18), `test/flow-question-marks.test.ts` (new, 4) | new | in scope |
| Release records | `version.json`, `package.json`, `apps/edge/package.json`, `apps/edge/src/releases.json`, `CHANGELOG.md`, `docs/KNOWLEDGE.md` | 1.8.0 -> 1.8.1 | in scope |
| Footers | 22 pages + `apps/edge/src/site-shell.gen.ts` | word diff: exactly `1.8.0,`->`1.8.1,` and `2`->`5` (the release day), 23 times each, nothing else | in scope |
| Pack manifest | `pack/MANIFEST.json` | new `localChanges` note. Hashes for zc-flow.js/css are new, and the hashes for employee-id.js, gamelog.html/js, polish.js and runbar.js were corrected to the files already shipped in 1.8.0 (those files are not changed in 1.8.1) | in scope |

**Outside the feature:** there is no change under `apps/edge/src` except releases.json and the generated shell footer. There is also no change in `packages/`, `vendor/`, `tools/`, `pages/` or migrations. So the server, pay, claims, pause, breaks, brand, games bar and prices are untouched. Scanning the added lines for free/tick/₹/refund/seller/address/GST/Razorpay/pause/claim found only the footer lines (version only), the CHANGELOG/releases text and the existing prize wording ("Tick the prizes", "Tick at least one prize": the prize list, not a consent box). The pill "Free up to 10 people · ₹ 0" is unchanged. The occasion list `OCC` is unchanged in zc.js and zc-flow.js (no diff line touches it).

## 2. Roles, public pages, no JS errors (harness probe `zz-probe-audite.test.ts`, 4 tests, all pass, deleted)

These ran on the repo's real page harness (real Worker, in-memory DB).

| Probe | Result |
|---|---|
| E-1 Organizer, step 1 with own date + own time, saved | marks `occ,day,dayo,time,timeo : ok`. Typing a new date into `#f-dayo` removes day/dayo Completed and **the same DOM node** stays, with focus on f-dayo. Retyping the saved date brings Completed back, same node. Same for `#f-timeo`. The `#app` first child is the same node throughout, so the step is not rebuilt. `errors: []` |
| E-2 Organizer, step 2 saved, then cap 0 + Save | `cap:bad` and no `cap:ok` beside it, heading "✗ 1 to recheck". Typing the saved 100 keeps `#f-cap` as the same node, removes `#qbad-cap` and the heading pill, the tick (Done) returns and `cap:ok` returns. `errors: []` |
| E-3 Host | The same marks as the Organizer (`cap:bad`, "1 to recheck"), `errors: []`. **Co-host** (published game, role accepted, steps 1-3 opened): 0 `.zc-qm`, 0 `.zc-qbad`, `errors: []` |
| E-4 Player page `z.html` (audio/zgame/z.js) and big screen `big.html` | load ("Join the game…"), `errors: []` |

Structural check: `onField` (zc.js:1505) now calls only `qPatch()`, which swaps the innerHTML of `[data-qmw]` and `[data-qhead]` holders and removes `.zc-qbad` lines. It never touches the input, so audit C's C1 cause (rebuild + refocus of a date/time box) is gone. The 5-second poll still skips while an INPUT/SELECT/TEXTAREA has focus (zc.js:1877). No `onchange` or `onblur` on `[data-fi]` boxes redraws.

Real-browser check: not run. Free RAM was 0.80-0.93 GB, under the ~1 GB bar. It is also not needed for this finding: the date/time input node provably stays the same and gets no focus() or setSelectionRange call, so the browser keeps its own segment caret.

## 3. Release records: all 1.8.1

`version.json` (1.8.1, 2026-12-05, releasedAtIST 2026-12-05T12:00+05:30), `package.json` 1.8.1, `apps/edge/package.json` 1.8.1, `releases.json` top entry 1.8.1 / 2026-12-05, CHANGELOG top heading `## 1.8.1 (5 Dec 2026)`, KNOWLEDGE line 3 "Version **1.8.1**", `site-shell.gen.ts` and 22 footers "1.8.1, released 5 Dec". `version-stamp` 4/4.

## 4. Pack

- Step-1 UI block (`/* ---- Step 1 ---- */` to Step 2) of zc-flow.js: **byte-identical** in Bingo d4b7c35 and console e53f51c (59 lines compared). Pure helpers including `whenProblems`: identical except the ZONES labels. That difference is the 1.8.0 Bingo-local "UTC-offset zone labels" edit, which is old and documented.
- The 1.8.1 patch itself, Bingo fde13e1..d4b7c35 vs console 0328e97..e53f51c over zc-flow.js + zc-flow.css: **the same 32 +/- lines, identical**.
- MANIFEST.json: all 9 sha256 match the git blobs at d4b7c35 and the working tree.
- Console tests at e53f51c: `tests/flow-question-marks.test.ts` 4/4, `tests/game-pack.test.ts` 10/10.
- **Must e53f51c be merged in the console before any future vendor-pack run? Yes.** `tools/vendor-pack.mjs --game <bingo>` overwrites the whole `apps/web/public/pack/` folder and MANIFEST from the console's `packages/game-pack/` on whatever branch is checked out. Today:
  - The console's default branch (origin/HEAD -> `claude/master-console-complete-882589` = 0328e97) and the newer `console-0.4.6-live` (cdb136b) do **not** contain e53f51c. A vendor run from either one silently removes the step-1 question marks from Bingo's new flow (`?flow=new`).
  - It would also bring back "Published, free game" / "It is a free game" / "Free game" (banned for Bingo), add a Pay step, and drop Bingo's 1.8.0 local edits (zone labels, fallback prices). This was already true before 1.8.1 and the MANIFEST note says so.
  - `git merge-tree` shows e53f51c merges **cleanly** into both `console-0.4.6-live` and origin/HEAD. Note that 0.4.6-live also changes `packages/game-pack/zc-flow.js` (12 lines), so after merging, a re-vendor into Bingo would still need its own word check and audit.
  - Recommendation: merge game-pack-question-marks into the console's live line before the next console release or any vendor run, and never run `vendor-pack` into Bingo without `--check` first plus a wording review. Risk while it stays unmerged: Medium for the future (silent loss of the marks plus banned "free game" wording on a re-vendor). It does not block this deploy, because nothing runs vendor-pack at deploy time (`pages:deploy` only builds `apps/web/public`).

## Findings

1. **E1 Low (pre-existing pattern, not caused by the feature code): the service worker cache name was not bumped. It is still `cb-game-v33` (unchanged since 2 Nov), although `zc.js`, which is in the worker's FILES list, changed.**
   - In `zsw.js` the key is `url.pathname`, so the build's `?v=<commit>` on `/zc.js` does not bypass the saved copy. Non-page files are served from the saved copy first and refreshed in the background.
   - `autoupdate.js` `clear()` only deletes `ct-game-`/`tb-app-` caches, not `cb-game-`.
   - Reproduction by reading the code: an organizer whose console is open at deploy time is reloaded by autoupdate (version.json changed). zc.html comes from the network, but `zc.js` comes from the old saved copy (1.8.0). The page then matches version.json, so it does not reload again. That person sees no question marks until the next manual load, after which the refreshed copy is used.
   - No breakage: zc.html is unchanged, the 1.8.0 zc.js is self-consistent with it, and the new zc.css/zc-flow files only add classes.
   - zc.js already shipped 12 changes after v33 without a bump, so this is the established practice, not a regression. `houses-pages` only asserts v >= 13.
   - Should: bump to `cb-game-v34`, and in a later release add `cb-game-` to autoupdate's clear() pattern. The bump is a one-line change; the BOSS may take it before deploy or leave it for 1.8.2.
2. **E2 Low (coverage, never false): two visible step-2 questions get no mark.** "Family and friends" (`inv`) and "Where do your people play?" (`room`) are in GROUPS[2] but are drawn with `bchip` and no `qMark`, so they never show Completed. Probe E-2 lists the step-2 labels: only cap, tix, spd and rnd carry a mark holder. Neither can be wrong (they are switches; a missing guest kind is marked on `cats`), so no cross is ever missing. Similarly, moments and the per-prize "How many winners?" get only a cross, never Completed, because paths containing "." get no Completed. Should: add `qMark("inv")`/`qMark("room")` beside those labels if the owner wants a mark on literally every question.
3. **E3 Info (pre-existing, unchanged):** the new flow (`?flow=new`) still redraws step 1 on the date box's `change` (zc-flow.js `day` onchange -> redo). On a desktop keyboard the next key can go to the wrong date segment there. The MANIFEST note states this, the console source has the same code, and the flow is optional.
4. **E4 Info (pre-existing, unchanged):** `#cancelagree` (cancel-game confirmation checkbox) and the prize checkboxes are existing controls, not consent boxes added by 1.8.1. No new tick box was added.

Audit C's C1 (Medium, cursor jump in own date/time) is **fixed**, as shown by E-1 node identity and the qPatch code path. C2 (Completed on a preset occasion after a round trip): qDone now filters pair parts by `qShown`. C3 (MANIFEST 7 vs 8 of 9): the note now says "8 of 9 files differ".

## Tests run (one file at a time, `bun test --isolate`)

- web: question-marks 18/18, flow-question-marks 4/4, cache-versioning 3/3 (builds pages/public; tree clean afterwards), version-stamp 4/4, wording-guard 12/12, customer-words 7/7, mark139 56/56, no-address 4/4, price-table 11/11, games-standard-1-8-0 17/17, setup-choices 3/3, console-voice 26/26, console-bingo 10/10, houses-pages 4/4, gamesbar 3/3, stop-control 2/2, pages 132/132, pwa 6/6
- probe zz-probe-audite 4/4 (deleted)
- console: flow-question-marks 4/4, game-pack 10/10
- Total 335 pass, 0 fail.

## Deploy path (from the repo: package.json `pages:deploy`, docs/DEPLOYS.md, docs/KNOWLEDGE.md; ids from ops-register VERSIONS.csv)

1. Merge `bingo-question-marks` (d4b7c35) into `master` via PR, or deploy from a clean checkout of exactly d4b7c35.
2. Confirm the live commit is contained: `git merge-base --is-ancestor fde13e1 HEAD` must exit 0.
3. Confirm a clean tree (`git status` empty), otherwise version.json says `dirty: true`.
4. From the repo root: `bun run pages:deploy`, which is `bun run pages/build.mjs && cd pages && bunx wrangler@3 pages deploy public --project-name corporate-bingo --branch main --commit-dirty=true`. The build writes `pages/public/version.json` and adds `?v=<commit>` to every page. Pages Functions in `pages/functions` carry the Worker. No D1 migration is in this release (no file under `apps/edge/migrations` changed).
5. Record the ids: the new deployment id is the hash wrangler prints (`https://<id>.corporate-bingo.pages.dev`), or the latest row from `node tools/list-deploys.mjs` (needs `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`). The **rollback id is the deployment live now for 1.8.0: `048de697`** (VERSIONS.csv: "1.8.0 PR19 fde13e1; deploy 048de697, rollback 5917239a"). Write "1.8.1 d4b7c35; deploy <new>, rollback 048de697" in ops-register VERSIONS.csv, releases.csv and REG-WORKLOG.csv.
6. Post-deploy: `curl https://bingo.corporatetambola.com/version.json` must show version 1.8.1 and commit d4b7c35 with `dirty:false`. Footers read "1.8.1, released 5 Dec". Rollback, if needed: Cloudflare Pages -> corporate-bingo -> deployment 048de697 -> Rollback, or promote it via the API.

## Verdict

No High or Medium finding in Bingo 1.8.1 at d4b7c35. E1 and E2 are Low, E3 and E4 are pre-existing information. The console merge of e53f51c is a must-do before any future vendor-pack run, but it is not a blocker for this deploy.

AUDIT: PASS
