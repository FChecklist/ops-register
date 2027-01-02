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

## Update, 13 Dec 2026 (P05-11, P05-13; facts with file:line)

### BUG-HOUSIE-01: step 1 not shown after reload (corporate-tambola PR 71)
- Red test confirmed: test-only commit 96f4940, job 151045165943 (each-file): apps/web/test/zc-flow-step1-reload.test.ts line 74 fails (occasion chip not ticked after reload).
- Fix part 1 (commit cc7dadc): `api.restoreWhen` in apps/web/public/pack/zc-flow.js reads the game's `name` and `startMs` (pub() returns `name`; info returns `startMs`, worker.ts:158, 2136) back into the step-1 form. The draft branch of the page load calls it (pack/zc-flow.js boot, about line 1058). Result: occasion and day come back (test lines 74-76 pass).
- Fix part 2 (commit 16f10df): the time came back a few seconds early (hypothesis, consistent with test line 77 failing on cc7dadc with time not 18:00). Cause, from code: the server keeps the start in 3-second rounds: `roundMs = (GENESIS + (r-1)*3)*1000` (worker.ts:333) and `roundAt` floors (packages/beacon/src/index.ts:40). A start of 18:00:00 can come back as 17:59:5x. Fix: round the restored time to the minute.
- Failed-save test (commit dfe2f47): a refused save (409 from the server on POST /api/z) must show the server message, must not show step 2, must not show "Saved", and must leave the Save button enabled and the chosen day in place. CI pending at time of writing.
- Pre-existing red? apps/edge/test/payfirst-price.test.ts line 50 failed in the run on 96f4940 (each-file job 151045165943 on 96f4940, log showed the failure; the typecheck job on that commit passed). On cc7dadc the same file did NOT fail, and master run f10b129f3 (success) is green. Conclusion (hypothesis): the payfirst-price failure is a flake, not a branch regression; not yet proven by repeated runs.

### BUG-HOUSIE-03 and P05-13: the two sign-in paths (partial, read-only)
- Route switch: apps/web/public/zc-mode.js lines 5-28. `flow` is taken from the address, stored in localStorage key `ctz-zcflow` (line 7), and forced to "old" for a list of old-only routes (line 10) and for existing games that need the previous screens (lines 12-25).
- Old flow (zc.js): the organizer key is held in sessionStorage key `ctz-org` (zc.js:13). It is set by sign-in responses: zc.js:1725 (`r.token`) and zc.js:1740 (`POST` to a sign-in path, then `r.token` stored in `ctz-org`).
- New flow (pack/zc-flow.js): reads the same sessionStorage key `ctz-org` through `secret()` and sends it in the `x-organizer` header on every call (pack/zc-flow.js:405-410).
- What they share: the same tab's `ctz-org` key and the same `x-organizer` header. What differs: the old flow's sign-in endpoint (zc.js:1740 path variable, not yet traced) and the `ctz-zcflow` choice, which is stored per browser, not per tab.
- Hypothesis for BUG-HOUSIE-03: a tab signed in through one flow and opened in the other may hold a token the other flow does not expect, or the browser-wide `ctz-zcflow` choice sends a person to the older sign-in page. Not proven.
- Proposed single path (for the owner to decide; nothing removed): keep the new flow, which uses the `ctz-org` header on every call, and make the old flow read the same key only. Removal of either path is NOT proposed yet.

### Still open
- P05-12 (Bingo BUG-BINGO-01/02): not started.
- P05-14 (time zone storage), P05-15/16 (wizard comparison), P05-17 (CSP and Cloudflare inline script): not finished. Live facts on /zc (GET only): script-src 'self' plus static.cloudflareinsights.com and accounts.google.com, no 'unsafe-inline' and no hash; one inline script of 1097 characters (Cloudflare __CF$cv$params block). No Set-Cookie on the GET. Whether this block blocks a pass cookie is NOT PROVEN.
- Release of introduction (1.17.14, 1.17.15, 1.17.16; Bingo 1.8.10-1.8.12): NOT PROVEN.

## Update, 13 Dec 2026, later (PR 71 CI)
- Head dfe2f47 each-file FAILED, and the only failing file was the reload test (job 151052416416). The failing assertion is the time at line 77 (`#zf-time` value is not "18:00"). The date assertion at line 76 passes. So it is not payfirst-price and not a flake.
- The earlier minute-rounding change (16f10df) did NOT fix line 77. The rounding hypothesis is therefore not confirmed. The server constants match the test (`GENESIS` 1692803367 in worker.ts:332 and genesisSec in packages/beacon/src/index.ts:15).
- Fix attempt f0ebe0a: set `tsel.value = form.time` after the time options are built (pack/zc-flow.js, after the timeOptions loop). Hypothesis: the option's `selected` attribute is not applied in the test DOM. Not yet proven.
- Diagnostic commit fcc597d: line 77 now reports the select value, the selected options, the option count and the day, so the next failure shows the cause.

## Update, 13 Dec 2026: OnePlus phone findings (Games queue, separate from PR 69)
- Home "Signed in" with no text (step 21 note). Fact: the note is `<p class="signed-note" id="signed-note" role="status">` (index.html:78). `gate.js:39` writes "Signed in" only when the console confirms a session, otherwise leaves it empty. The CSS at index.html:163 gives it `height:1.5em`, so an empty note still reserves a line for a visitor. It is a paragraph, not a heading. Real but minor: visible blank space. Proposed fix: CSS only, collapse the reserved height when empty. Not yet changed.
- Bingo "You are offline" on first load until "Try again" (queue item, hypothesis). Fact: service worker `zsw.js:79-80`: a navigation to a page the worker does not keep (keyOf returns null, e.g. "/" which maps to ".html") falls back to `/offline.html` when the fetch fails. `zsw.js:85-87`: a kept page (e.g. /zc, /zc.html) with no network and no cache gets a browser error, not the offline page. So "You are offline" is shown for a failed first network fetch of a non-kept page, even when the device is online. Not reproduced. Proof needed: a first-visit navigation with the network blocked, on the page the phone used.
- Bingo "Notify me" CTA text cut at 360 dp (queue item): layout, not investigated.
- Relation to BUG-BINGO-01 (draft stays on Loading): hypothesis only, not proven.
