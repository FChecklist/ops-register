# Independent audit: seven open pull requests (Lucky Draw, Housie, Vastu Draw, Games home), 31 Dec 2026

Auditor: a session that wrote none of these changes. Method: read the diff and the surrounding code at each exact head, read CI results and git history, one public `version.json` read per live claim. No build, test or browser was run locally; nothing was changed, merged, deployed, sent or paid. Findings marked "by code reading" were not reproduced in a browser.

## Verdicts

| Repository and PR | Head | Verdict | Short reason |
|---|---|---|---|
| corporate-luckydraw 62 | `8895673` | **FAIL** | The "sign-in has run out" message can never appear |
| corporate-luckydraw 64 (on 62) | `0b2b649` | **FAIL** (inherited) | Its own change passes; the head carries the fault in 62 |
| corporate-luckydraw 65 (on 64) | `b3af93d` | **FAIL** (blocker) | Publish stops working |
| corporate-tambola 126 | `ce99cb0` | **FAIL** | On phones the moved button sits under the bottom tab bar on the previous screens |
| corporate-tambola 127 | `07d2359` | **PASS** | The added statement matches the release records |
| vastu-draw 83 | `c7598b7` | **FAIL** | The report can name the wrong source of North |
| corporate-home 64 | `fbefcf6` | **FAIL** (small) | The file now states two different live versions |

## corporate-luckydraw 62, `8895673`

CI `typecheck` and `each-file` pass.

1. **The main claim for point 12.2 is not true.** `apps/web/public/zc.js` shows the message and the "Sign in again" button only when an answer has status 401 (in `api()`), and `boot()` sets the note only for 401. The server never answers 401 for an ended organizer key: `GET /api/whoami` and the organizer routes answer 403 "Not allowed." (`apps/edge/src/worker.ts`, `deny`). So on reload the sign-in screen appears with no explanation, and during use the person sees "Not allowed." as before (by code reading). No test covers it. A 403 also means "your role may not do this", so the fix needs either a 401 from the server for an unknown or ended key, or a `whoami` re-check in the page after a 403.
2. The 15-second refresh swallows its errors without repainting, so even once fixed the message would wait for the next tap.
3. "A button that is working cannot be pressed twice" holds only for buttons wired through `on()`. Approve, Decline, Remove, the list's clone buttons and the choice chips are not covered. Narrow the sentence or cover them.
4. "Mobile number required to publish" is true (the publish route refuses without one).

## corporate-luckydraw 64, `0b2b649`

CI passes. The change itself (singular "entry", "winner", "winner appears") matches its claim; the server sends both counts as whole numbers, and no other "1 entries" or "1 winners" wording was found. FAIL only because the head contains 62. Re-check after 62 is fixed and this branch is updated.

## corporate-luckydraw 65, `b3af93d`

CI passes, but no test drives `zc.js` together with the new file.

1. **Blocker.** `readStep()` in `zc.js` now calls `$("f-phone")`. `$` is declared only inside `paint()`, and no script on `zc.html` defines a global one. `window.PhoneField` exists on that page, so on step 6 "Check and publish" the call throws `ReferenceError`. Publish, Back and the step chips on step 6 all call `readStep()` first, so **no one can publish a draw** (by code reading). Existing tests load `zc.js` without `phonefield.js`, so the faulty branch never runs. Fix: use `document.getElementById`, and add a test that loads both files and presses Publish.
2. "Every mobile box" is not true: the **Co-host mobile** box in `zc.js` has no country list.
3. A number typed with its country code but without "+" (for example 91 followed by ten digits), which the server accepted before, now gets the code added a second time and is refused for India. For another preselected country the doubled code can be accepted and kept.
4. The code now counts toward the minimum length, so some numbers that are too short are no longer refused.
5. A visitor with another country preselected who types a local Indian number without changing the list gets it saved under that other country. This follows the owner's design; a visible hint near the list would help.
6. Smaller: the old hint "outside India, start with + and the country code" is still shown beside the list; on the winner, partner and help-desk pages the list has no styling and text under 16px, which makes iPhones zoom on focus.

**Privacy.** The page asks `/cdn-cgi/trace` on its own site, reads only the country code, keeps it in memory, stores and logs nothing, and sends it nowhere else; the service worker does not save the answer. The country code becomes part of the number the person submits, which was already collected. No sentence in the published Terms or Privacy text was found to become untrue. Adding "your country is looked up to preselect the dialling code" is optional good practice.

**Accessibility on phones.** The list has its own accessible name and the number box keeps its label (all use `for=`).

## corporate-tambola 126, `ce99cb0`

CI `typecheck` and `each-file` pass. The new default screens have no bottom bar, and there the change works. The previous screens (`zc.js`; chosen with `?flow=old`, and used for demo, manual-start and host-called games) show a fixed bottom tab bar at widths up to 640px (`zc.css`, `.zc-tabs`, at least 52px high). The button is now the last element of `body`, with a 24px bottom margin and no padding reserved below it (the 86px padding is on the app block, which is above it). At full scroll, at least 29 of its 44 pixels are under the tab bar (by code reading). Fix: reserve space below the button when `.zc-tabs` is shown, or put the button inside the app's padded block.

## corporate-tambola 127, `07d2359`

CI passes. "1.16.0 was released on 2 Dec 2026" agrees with `releases.csv`, `version-history.csv` and merge `e198c0d` (2 Dec, IST), and the line it annotates was written before that release. PASS. Not blocking: only the 1.16.0 entry is marked; other old "Not deployed" lines remain, so finding F11 (which the tracker describes mainly for the home repository) is not fully closed by this.

## vastu-draw 83, `c7598b7`

CI `test` and `e2e` pass. Nothing is preselected, the button stays off with its reason, older confirmed drawings stay confirmed, and **no Devanagari mark is added** to the upload or any other screen.

1. **The report can name the wrong source.** Choose "I already know it" (or "My plan has a North arrow"), then type compass readings on both sides with the main door marked. When a reading box is left, `useCompass()` turns North to the compass value, but the chosen source stays "hand" or "plan". "Confirm North" is enabled, and the report says "North taken from: a direction set by hand" for a compass-derived value (by code reading). The PR handles only the opposite direction. The same happens after a change to the true-north correction. Fix: set the source to compass when the compass value is applied, or do not apply it unless compass is chosen, and add a test.
2. Smaller: arrow-key use of the three radios loses focus after each change (`t.blur()`); the reason under the button is not linked to it for screen readers; if readings are erased after confirming, the report still names the compass.

## corporate-home 64, `fbefcf6`

The added sentence is correct: the live `version.json` read on 31 Dec shows 2.6.26, commit `6bdb772`. But the line directly above it in `KNOWLEDGE.md` still says "Live version: **2.6.19**, commit `e499188`", and the new sentence speaks only of the lines below. Update or remove that statement, then PASS is expected.

**The failing check is not required.** It is "outside links answer (information only)", set `continue-on-error: true`; the branch has no protection and no ruleset. All 10 outside links returned 403 to the CI runner, and the same job also failed on the latest base-branch run. All other checks pass. (Bot protection blocking the runner is the likely cause; not proven.)

## For the owner

- Nothing here needs an owner decision before the fixes. Do not merge or deploy 65: it would stop publishing in Lucky Draw.
- Optional: whether to add one privacy sentence about the country lookup.
