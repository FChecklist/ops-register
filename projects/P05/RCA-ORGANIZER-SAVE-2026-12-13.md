# Root cause analysis: organizer save and draft load (13 Dec 2026)

Status: PARTIAL. Facts below were read from the master trees of corporate-tambola and corporate-console on 13 Dec 2026 with gh api. Items marked HYPOTHESIS or NOT PROVEN were not checked. No live test was run, and no CI run was made for this document.

## 1. Failing request, Housie BUG-HOUSIE-01 (step 1 not shown after reload)
- Client save (apps/web/public/pack/zc-flow.js, step-1 "Save and continue" handler, about lines 460-470): for a new draft it sends `POST /api/z` with `{id, name, startRound, callSeconds, cap: 10, verify: "id"}`; for an existing draft `PATCH /api/z/{eid}/settings` with `{name, startRound}`. Headers: `x-organizer` = the organizer key (`secret()`).
- Client call helper (pack/zc-flow.js:405-410): throws on any non-OK response, so a 403 or 400 shows an error in the step-1 message. A silent "moves on" therefore needs an OK response.
- Server save (apps/edge/src/worker.ts:2387-2389): `PATCH|POST /api/z/{eid}/settings` first runs `if (!can(a, e)) return deny(a);`. `deny` (worker.ts:916) returns a 403 with a message that depends on the key kind. This is the code path that returns 403 when the organizer key is not accepted (for example an expired session). Fact: the code exists. Hypothesis: the 403 seen in the walk comes from this check.
- Reload (the non-persistence in the UI): the pack never reads the saved name, occasion or start time back into the step-1 form. `form` is initialised at pack/zc-flow.js:415 with an empty date and time. The only load that sets `state.raw` is at pack/zc-flow.js:787, and the draft branch at :1058 does not fill `form`. So after a reload the step is empty even if the save persisted. This is a fact from reading the code. Whether the server also lost the save is NOT PROVEN (the walk did not check `/info` after save).
- Silent "moves on": NOT PROVEN. Hypothesis: the save returned 200 (the server accepted the change) and the UI then moved on, because nothing reloads the step from the server.

## 2. Which release introduced it
NOT PROVEN. I did not compare the 1.17.14, 1.17.15 and 1.17.16 tags of corporate-tambola, nor the Bingo 1.8.10, 1.8.11 and 1.8.12 changes. The form-not-restored gap in step 1 is present in the master file I read (it has no restore code), but I cannot say from here whether it predates these releases.

## 3. CSP and the Cloudflare JavaScript detection script
NOT PROVEN. Not tested against the live page. The owner's walk reported a CSP block of an inline script on /zc. Whether that block stops the pass cookie, so that later POSTs get 403, is a HYPOTHESIS. Test needed: load /zc on the live host and read the CSP report and the response cookies.

## 4. Two sign-in paths
NOT PROVEN. I read the pack's `call` helper (one header: `x-organizer`). I did not read the old email sign-in page (zc.html?flow=old) or its cookie. The claim that the two paths give different sessions is a HYPOTHESIS.

## 5. Whether D2 caps or the device check can refuse draft saves
- D2 caps: not on master. I found no per-IP or write-cap code in apps/edge/src/worker.ts on master. The D2 work is on branch fix/housie-write-caps-d2 (not read here). The route list `SAFE_WRITE` (worker.ts:690) includes `settings`, but it is a retry list, not a cap. So on master, D2 caps cannot refuse a save. A branch that includes D2 was not checked.
- Device check: `settings` is an organizer route; the device check applies to guest routes (claims, join). Not proven for every release.

## 6. Why the existing tests passed
- Test: apps/web/test/zc-flow-id-default.test.ts. It runs the real pack code in happy-dom, calls the real worker `handle` for each call, sets `sessionStorage` `ctz-org` to a fresh sign-in token, and drives step 1 (`#zf-date`, `#zf-time`, `[data-occ]`, `#zf-save1`) and then step 2. It checks the stored `verify` value in the database.
- What it cannot see: a page reload (a new `Window` is never built from the saved state); an expired or refused session (the token is always fresh); the step-1 form values after a reload; the cookie and CSP of the live page; the live host.
- So the test proves the save writes `verify: "id"`. It does not prove the step-1 answers come back.

## 7. Test that would have caught it (not yet written)
A test in apps/web/test that: (a) saves step 1, (b) builds a second `Window` on the same database with the same token (a reload), (c) asserts the occasion, day and time are shown in step 1. A second test: (d) with a refused token, the save shows a visible error and does not move on.

## 8. Proposed release-gate addition
A signed-in save, reload and check on a demo draft, run against the staging host (not production), before any console release. Owner approval is needed for any live run.

## Not done
- Bingo BUG-BINGO-01 and BUG-BINGO-02: not traced in this session.
- BUG-HOUSIE-02 and 03: not traced.
