# Independent audit: mobile-number field and step pull requests, 31 Dec 2026

Auditor: a session that wrote none of these changes. Method: diff and surrounding code read at each exact head, server code read where the number is used, GitHub checks, trial merges with `git merge-tree`, and the new shared script `phonefield.js` run in Node against a small stand-in page. No build, test suite, browser or phone was run. Nothing in the product repositories was changed, merged, deployed or sent.

Scope: plan steps 11, 12 and VD-02 to VD-04 of `new-work/MASTER-PLAN.md`.

## Verdicts

| Pull request | Head | Required checks | Verdict |
|---|---|---|---|
| corporate-tambola 128 | `ad1f58ffbb0df8f5d8c389637e7d51a1ffe54da7` | 2 green | **PASS** (needs 123 first, then a rebase) |
| corporate-tambola 129 (on 128) | `aa380a74bb35786d7ccef76c7f2534d74d067ca5` | 2 green | **FAIL** |
| corporate-bingo 82 | `2a51527617f2d6c8cf7143da1159ac8841412161` | 3 green | **PASS** |
| corporate-bingo 83 (on 82) | `03bfc011ccdfdcc7c00fecfb973cd6412f08df10` | 3 green | **FAIL** |
| voter-list 55 (on 54) | `853d24a76d7d348c59617a808a0cb13544151afd` | 1 green | **FAIL** |
| townhall-records 70 (on 69) | `909db173c514b63af169103dc266dc74c7464a7d` | 2 green | **PASS** (small fault) |
| rajatsir-site 59 (on 58) | `7df1ef2e4813e4150ad530c706cc3ef7ef079e53` | 1 green, 2 skipped (optional) | **PASS** (one note) |
| vastu-draw 84 (on 83) | `054c28466c326db83f935beb14491dd31a0af99e` | green | **FAIL** |

## corporate-tambola 129: FAIL

1. **Home page heading gets a country list.** `phonefield.js` looks for boxes by id, and one id in its list is `ph`. On the home page `ph` is the "Simple pricing" heading (`index.html`), and 129 loads the script there. Result: every visitor sees a country code list beside the pricing heading, and the heading is squeezed to 60% width. Confirmed by running the script against a heading with that id. Fix: act only on `input` elements.
2. **The country cannot be changed on the player's page during a game.** `z.js` redraws the page every second. It skips the redraw only while the focus is in `cfph`, `mi-phone` and a few other named boxes. The new list has no id, so the moment a player opens it (adding a family member or friend, or confirming the number for a prize) the next redraw replaces it. The player is left with the country guessed from the internet address. Fix: skip the redraw while the focus is on the list too (or give the list an id the check knows).
3. **Merge:** conflicts with `master` in `apps/web/public/zsw.js` (master moved to 1.17.43 during this audit).

Checked and in order: publish (new and previous screens), Host, Co-host, team, "add one guest", partner and help-desk send a number the server accepts; a saved number left untouched is sent as it was; the person look-up and delete still match because the server compares the last ten digits. The Housie join page keeps its own list.

## corporate-bingo 83: FAIL

Same fault as 129 point 2: `z.js` redraws each second during play and the new list beside `cfph` and `mi-phone` is destroyed while the player is choosing. The join page is not affected (no timed redraw there). Bingo's home page does not load the script, so point 1 does not happen here (its "Price" heading also has id `ph`; adding the script there later would repeat the fault).

## voter-list 55: FAIL

**Editing a saved number can give it the wrong country code.** Voter lists keep national numbers without a code, and the list has its own country. The new field preselects the country of the editor's internet address instead. Example: on a United States list, an editor whose connection is in India opens "Correct a detail", changes one digit and saves. The page sends `+91` with the number; the server accepts a number with another country code and stores it as an Indian number. No message is shown. The reverse case happens on an India list edited from abroad. An untouched number is safe. Fix: for a saved number without a code, keep it without a code when edited unless the person changes the list, or preselect the list's country.

Smaller: on a list whose country is "Other", a number typed with the list shown is now stored with the code and without `+`, unlike older entries, so the "same mobile in two units" check can miss a match. A draft restored after a refresh is sent without the code although the list shows one.

## townhall-records 70: PASS

The four boxes (start page, add person, replace Monitor, flat holder) send a number the page check accepts, and the start page's own draft and Back keep working. Small fault: after a refresh on step 1 before "Next", the restored number is sent without the code and the chosen country is forgotten.

## rajatsir-site 59: PASS

React state holds the chosen country, the draft keeps it, and the server rules accept what is sent; a 10-digit Indian number is still stored as before. Note (also true of the shared script in the other products): a number typed with its code but without `+`, for a country with national numbers shorter than ten digits, gets the code twice (United Arab Emirates `971501234567` becomes `+971 971501234567`, Singapore likewise), and the server accepts it. Countries whose numbers start with 0 that is part of the number (for example Cote d'Ivoire) lose that 0.

## vastu-draw 84: FAIL

1. **A privacy sentence on screen becomes untrue.** "Start again" still asks: "The walls, doors, items, typed details and photos on this device will be removed". This change keeps exactly that job (client name, house number, photos) in "My clients" on the device. A consultant who presses it to remove a client's data is told it is removed, and it is not. `app.js` is not changed by the pull request.
2. **`privacy.html` is not updated.** It does not say that several clients' jobs with photos are kept until deleted one by one, or that the plan file being read is kept for a reload.
3. Smaller: opening an older downloaded drawing of a saved client and pressing "Start again" or "Save the job on screen" overwrites the newer saved job (same job id). The job is also saved when the person cancels "Start again". Resize by finger caps a side at 60 ft although a typed size may be larger.

Checked and in order: Back and reload code, deploy allow list and offline file list include the two new files.

## corporate-tambola 128 and corporate-bingo 82: PASS

The signed-out message now covers both 401 and 403, confirms with `whoami` first, and a refusal for another reason keeps its own words. A working button is blocked from a second press and the timed refresh waits. "Required to publish" matches the server. Small: a Host who presses "Sign in again" is taken to the organiser sign-in.

## Merge order and conflicts

| Pull request | Audit or merge first | Conflicts found |
|---|---|---|
| tambola 128 | 123 (G-02); no audit verdict for 123 found in the 30 or 31 Dec reports | with `master` (`zsw.js`), with 124 and 122 (`pages/build.mjs`) |
| tambola 129 | 123, then 128 | with `master`, 131 (now merged), 124, 122 |
| bingo 82 | none | with 79 and 78 (`pages/build.mjs`) |
| bingo 83 | 82 | with 79 and 78 |
| voter-list 55 | 52 (PASS on code, 30 Dec), then 53 and 54 (no verdict found) | none with 56 |
| townhall 70 | 69 (no verdict found); base chain ends at `townhall-items-2026-11-02`, not `main` | 58 conflicts with 70 in `start.js` |
| rajatsir 59 | 58: failed on 30 Dec at `4e52168`; its head is now `ef219c5` and needs a new verdict | none with 56 |
| vastu 84 | 83: failed today at `0641e2f`; its head is now `edfc488` (two newer commits, not audited here). 84 was branched from `0641e2f`; a trial merge with `edfc488` is clean | none found |

Any rebase or fix moves the head, so the new head needs its own verdict.

## Second pass: new heads, 31 Dec 2026

Only what changed since the heads above was read (plus trial merges and GitHub checks). The new `phonefield.js` is the same in Housie, Bingo, Voter List and Townhall apart from the list of box ids; it was run in Node against a stand-in page. No build, browser or phone run. These verdicts replace the ones above for these pull requests.

| Pull request | New head | Checks | Verdict |
|---|---|---|---|
| corporate-tambola 129 | `2d440b3279562b75b81cb8c6d02f70b133bd36d8` | 2 green | **PASS** |
| corporate-bingo 83 | `6f7f4a607931a07032b91cb3b4e6882aaac96d61` | 3 green | **PASS** |
| voter-list 55 | `b7e36d26b8248d28a6eac6fe7a65820e1075766c` | 1 green | **PASS** |
| townhall-records 70 | `b60ba9173d5bfccef3b33695c3d4e3908cd489e4` | 2 green | **PASS** |
| rajatsir-site 59 | `5a3f87941829c5d0fcea958dc5de5c766c44ff78` | 1 green, 2 skipped (optional) | **PASS** |
| vastu-draw 84 | `aa9291326782f33806acbece9b65bcc498ef0445` | 4 green | **PASS on code.** Release needs a privacy sentence approved by the owner |

**Fixed**
- Only input boxes get the country list, so the Housie home page heading is left alone.
- The list beside a player's number now has an id that the every-second redraw waits for (Housie and Bingo).
- A saved number without a code shows "No code (as saved)" and stays without one when edited, unless the person picks a country.
- A code typed without `+` is no longer doubled for the United Arab Emirates and Singapore; the leading 0 is kept where it is part of the number (Cote d'Ivoire and others).
- Townhall start page keeps the number with its country over a refresh.
- Vastu Draw: the "Start again" question now says the job stays in My clients; nothing is kept on Cancel; if the job cannot be kept, nothing is cleared; an older drawing file is saved beside a newer job, not over it; resize no longer cuts a side longer than 60 ft.

**Still open**
- **vastu-draw 84, privacy page:** `privacy.html` says it explains what is stored and for how long, but does not mention the jobs of several clients (with photos) kept in My clients, or the plan file kept for a reload. Only its date changed. The pull request flags this for the owner or a lawyer. Do not release before that sentence is in. The release also needs a version number above 1.5.2 so the offline copy refreshes.
- Voter List, "Add a person": a new number still gets the country of the editor's internet address, not the list's country. This follows step 11.2.
- A number typed but never saved and restored after a refresh (Voter List draft) shows "No code (as saved)" and is sent as typed. What is shown matches what is sent.

**Merge order now**
- corporate-tambola 129 now contains `master` (1.17.43) and merges cleanly with it. 128 does not: it still conflicts with `master` in `zsw.js`, and 129's base is 128's branch. Merging 129 into that branch, or rebasing 128, moves 128's head, which then needs its own verdict. 123 still needs a verdict first. 122 and 124 still conflict.
- vastu-draw 83 is merged; 84 is now based on `main` and contains it.
- The other dependencies in the first table stand: voter-list 53 and 54, townhall-records 69, and rajatsir-site 58 (head `ef219c5`).
