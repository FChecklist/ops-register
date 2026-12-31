# Audit: five pull requests that newer work sits on (31 December 2026)

Independent, read-only audit of corporate-tambola 123, voter-list 53 and 54, townhall-records 69 and rajatsir-site 58.
Judged from the diffs and code, with GitHub check results and read-only GETs of the live public files. Nothing was
merged, deployed or changed in any product. No build, test or browser run was done on a laptop.

**Correction to earlier reports of today:** the mobile-number-field report says no verdict was found for 123, 53, 54 and 69.
The 30 December report (`audit-reports/2026-12-30/AUDIT-NEWWORK-P0-PRS-117-52-58-2026-12-30.md`, sections 5, 14, 22,
25 and 32) holds a PASS for all five at exactly the heads below. The failures it records for 53, 54 and 58 were at
older heads. This audit agrees with those PASS verdicts.

## Verdicts

| PR | Head audited | Base branch | Checks on that head | Against its base | Verdict |
|---|---|---|---|---|---|
| corporate-tambola 123 | `5c171a48912f7aa1abe36ecb61773bdbbfdc7b05` | `master` | typecheck and each-file green | merge clean | **PASS** |
| voter-list 53 | `ba2b8ba` | `fix/townhall-p0-2026-12-30` (PR 52) | test green (2) | merge clean | **PASS** (needs 52 first) |
| voter-list 54 | `e1c69aa` | `fix/townhall-p1-2026-12-30` (PR 53) | test green | merge clean | **PASS** (needs 52, 53) |
| townhall-records 69 | `1259783` | `townhall-items-2026-11-02` | suite green (2) | merge clean | **PASS** |
| rajatsir-site 58 | `ef219c57b5c7e2dee2b7de458827fff9ae128807` | `master` | test green; 2 optional skipped | merge clean | **PASS** |

A new commit on any of these branches voids its verdict. Every release still needs the owner's yes.

## Base compared with what is live (read at about 31 December 2026)

| PR | Live | Result |
|---|---|---|
| tambola 123 | Housie 1.17.43, commit `d9740d4` = tip of `master` | Base matches live. The PR is not live. Its branch starts from an older `master`; no file is changed on both sides. Checks ran before `master` moved. |
| voter-list 53, 54 | The three screen scripts served equal `main` | `main` matches live. PRs 52, 53 and 54 are not live, so the direct base of 53 and 54 is ahead of live. |
| townhall-records 69 | The app (`aoa-rwa.pages.dev`) `start.js` equals the base branch | Base matches live. The PR is not live. The public website is served from another line (`fix/townhall-085`) and is not affected. |
| rajatsir 58 | `version.json` says 1.7.10 = `master`; `seminar.pdf` not found | Base matches live. The PR is not live. |

## Findings (none blocking)

### corporate-tambola 123
- If reading the saved draft fails, the Save buttons stay usable under a warning line. Saving then can replace saved
  answers with blank or default ones. Live today does the same without a warning.
- After a failed read, a later automatic retry that succeeds redraws from the saved game and replaces anything typed in
  between.
- The new test covers one successful reopen; the failed-read path has no test.
- At release: the usual version stamp is needed so that phones drop the saved old script.

### voter-list 53
- Hiding Approve for records not yet sent matches the server, which already skips them. Uploaded people are approved with
  the bulk button that PR 52 adds.
- The activity file gains two columns at the front, so anyone reading it by column position must adjust.
- The added test only looks for text in the script; the screens were not exercised in a browser in this audit.
- **Gate on the chain:** PR 52 (PASS on code, 30 December) still has two owner decisions in that report (T1, T2). 53 and 54
  cannot reach `main` without 52's code. No record of the two answers was found in the register.

### voter-list 54
- The file for Attendance holds names and e-mail addresses; only the Organizer can get it (checked on the server).
- The test checks the address the button asks for, not the button itself. Downloading was not tried in a browser.
- `version.json` now says 0.27.7 was released on 29 December. Live matches `main`; the date itself was not checked against a
  deploy record.

### townhall-records 69
- The diff shows the whole of `start.js` replaced because its line endings changed. The real change is 14 lines added and 5
  removed there, plus 2 Hindi strings. **This makes it conflict with open PRs 58 and 61** in that file.
- With the live settings as they are, the start screen will say "Not open yet" and the last button will be off. That is the
  intent.
- Typed answers, including the organiser's own contact details, stay in the browser tab until the event is started or the
  tab is closed. Cancel does not clear them.
- The PR adds no test.

### rajatsir-site 58
- The booking answer can now take up to 6 seconds (was 5) when mail is slow, because the two e-mails go one after the other.
  If the alert to Rajat Sir times out, the booker is not promised a call.
- `version.json` says released 30 December while the change log says not deployed; set the real date at release.
- The new PDF holds only the public seminar wording. The browser test of the forms is part of the green check.

## Merge order

Merge from the bottom of each stack. A child's base is its parent's branch: after a parent reaches the trunk, change the
child's base to the trunk before merging it, or it merges into the old branch. Conflicts below are from trial merges.

| Repository | Order | Conflicts and stale branches |
|---|---|---|
| corporate-tambola | 123, then 128, then 129 | 128 conflicts with today's `master` in `apps/web/public/zsw.js`: bring `master` into it first. 129 already holds `master` and merges clean. PR 130 merges clean. PRs 124 and 122 will conflict in `pages/build.mjs` (122 in three more files). |
| voter-list | 52, 53, 54, 55, 57; 56 any time | All six merge clean in that order. 57 does not hold the latest commit of 55, so merge it only after 55. |
| townhall-records | 69, 70, 72 | Clean. 72 does not hold the latest commit of 70, so merge it after 70. 71 also merges clean after them. 73 goes to `fix/townhall-085` (website line) on its own and merges clean. PRs 58 and 61 conflict with 69 in `start.js`; 63 and 66 conflict in `CHANGELOG.md` after 69 to 72 and 71. |
| rajatsir-site | 58, 59, 60; 56 any time | Clean. 60 does not hold the latest commit of 59, so merge it after 59. |

This report does not give a verdict on the stacked pull requests (128, 129, 55, 57, 56, 70, 72, 73, 59, 60); see the other
reports of 31 December for those.
