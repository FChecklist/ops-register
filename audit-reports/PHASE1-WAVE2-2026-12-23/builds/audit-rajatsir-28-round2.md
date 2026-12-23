AUDIT: PASS
Head audited: e57e033c85c6e62b6437ea3ba4b5db815352190f (independent session)

Round 2. Repo FChecklist/rajatsir-site, PR 28, branch feat/ux-od-2026-12-23-rajatsir, base master at d35bfe5cc922e117bfed2970c95d9702f497dc76, open, mergeable against master. Product P09, row S1 (mobile first). Owner decision OD-12, option A. Head confirmed through the GitHub API (pulls/28 head.sha) and in the local worktree C:\ct\build\w-rajatsir-od (clean, two commits on top of base: f6d95af, e57e033). The whole PR was read again (8 files, +265 -8), not only the fix commit. Nothing was edited, installed, built or run by this audit. The live PR body matches the builder's od-rajatsir-pr-body.md.

**There is NO CI on this head: 0 check runs, 0 commit statuses.** The repo's only workflow on master (.github/workflows/p09-build.yml:6-9) runs by hand or on two fixed branches. **The green result (223 pass, 0 fail, typecheck clean, build of 7 pages) rests only on the builder's local run and on the partner-laptop run the PM is repeating on this head.** This audit saw neither run; it judged the code and the tests by reading.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. **Open PR 24 will break this PR's test and will conflict in the form file (new; not in the PR body's risk text beyond the version line).** PR 24 (head e127b10, version 1.4.6) adds `<input {...fp('adult', 'cb-adult')} type="checkbox" />` ("I confirm I am 18 or older") to src/components/CallBooking.tsx. tests/topics.test.ts:129 requires that the form has no `type="checkbox"`. If PR 24 and PR 28 are both merged, that test fails. PR 24's hunks also sit on the same lines this PR changes: its hunk at base lines 193-198 has the old typed project box as its surrounding lines (this PR deletes that box), and it edits the button label line right under the `disabled={...}` line this PR edits (CallBooking.tsx:247). A textual conflict is likely (not tried). The tick box itself is PR 24's matter (owner rule: no tick boxes), not this PR's. Owner or PM must set the merge order; whichever is second must be rebased and its test line reviewed.
2. **One assertion in this PR's own test was loosened; the PR body's "No assertion was weakened" is not fully right.** At f6d95af the test required four exact home-page strings: `<b>Your project.</b>`, `<b>Your deck.</b>`, `<b>Where you are stuck.</b>` and the offer sentence. At e57e033 (tests/topics.test.ts:23-24) it requires only that the lower-cased, tag-stripped text of src/pages/HomeSimple.tsx contains `project`, `deck` and `where you are stuck` anywhere. The three `<b>` strings were dropped as well as the sentence, although PR 26 keeps them (they are unchanged lines in its diff), so dropping them was not needed. The word `project` alone would be found on almost any version of the page. What stays strong: the exact four-topic list is still pinned (tests/topics.test.ts:19), no repeat (:20), and a new check that every topic is made only of the three source words plus "review" and "and" (:26-31). Risk is low (a test of where the words come from, not of behaviour). Suggested: put the three `<b>` strings back next to the word check, or correct the sentence in the PR body.
3. **Version clash stays open (carried from round 1, by instruction).** PR 26 is also 1.5.0, PR 24 is 1.4.6, PR 27 is 1.4.5.1; all change package.json:4, public/version.json:4-7 and the top of CHANGELOG.md. The PR body says so plainly ("the merge order of PRs 24, 26, 27 and 28 decides the version numbers") and puts it to the owner with options A and B. Correctly left for the owner. Two releases must not both ship as 1.5.0.

### Minor
1. Only one of the two new tests fails on the old form. "the form holds an over-long note" (tests/topics.test.ts:72-86) fails on the f6d95af CallBooking.tsx (no `const [note, setNote]`, no `over > 0` in `disabled`). "note typed first (200 characters), topic picked second" (:57-71) does not read the form, so it passes with the old form; it fails only against the old topics.ts (no `noteOver`). So the builder's "9 pass, 1 fail" on the old form is consistent with the code; the task's "two new tests fail on the old form" is one test, not two.
2. The form-hold test is a source-text test (it reads CallBooking.tsx as a string and checks line order). It proves the lines exist and that the hold comes before the join; it does not run the form. Same reason as round 1 (the island is drawn in the browser). The rule itself (`noteOver`) is run for real.
3. The "too long" message is not announced: `<p className="field-error" id="cb-note-e">` (CallBooking.tsx:233-237) has no `role="alert"` or live region. When a topic is picked from the dropdown and the note becomes too long, a screen-reader user hears nothing and the book button goes off (its label stays "Book my 1st discussion"). The note box does get `aria-invalid` and `aria-describedby` (:230-231), so the message is read when the box is focused.
4. The banner "Please shorten your note (see the message under it)." (CallBooking.tsx:74) stays on screen after the note is shortened, until the next press of the button. It can only appear at all through a send that gets past the disabled button (for example Enter on a browser that allows it), so it is rarely seen.
5. With no topic the message would read "With this topic the note can have 200 characters" (CallBooking.tsx:235). Not reachable by typing or pasting (the box limit is never above 200); only by autofill or a script.
6. src/shared/topics.ts:12-16 is now a docblock attached to nothing (a second docblock follows at :17-20), and it still quotes the offer sentence that PR 26 deletes. Comment only.
7. Carried from round 1, unchanged: label wording is a builder choice ("What is your 1st discussion about? (optional)", "A short note about your project (optional)", CallBooking.tsx:209, :220) for the owner to see; stored line and mail show two colons (`Project: Deck review: ...`, functions/_lib/booking.ts, unchanged); CallBooking.tsx:2 header still says Version 1.4.3 with the 1.5.0 note on lines 5-6; the 200 cut counts UTF-16 units like the server; docs/CHANGELOG.md has no 1.4.4 or 1.4.5 entry (old gap).

## What was judged, point by point

**(1) Medium 1 fix: a long note is never silently shortened. CONFIRMED.**
- Rule: `noteOver(topic, note) = max(0, tidy(note).length - noteMax(topic))` (src/shared/topics.ts:61-63); `noteMax = 200 - (topic.length + 2)` for a listed topic, 200 otherwise (:52-54). `joinPurpose` uses the same `tidy` and the same `isTopic` (:45-49), so "fits" in `noteOver` means exactly "the joined line is 200 or less". Topic lengths 14, 11, 19, 37 give note limits 184, 187, 179, 161; a 200-character note is over by 16, 13, 21, 39. Topic + 2 + limit = 200 in each case.
- Form: the note is now controlled (`useState('')` :42, `value={note}`, `onChange` :228-229); `const over = noteOver(topic, note)` is worked out on every draw (:43). Message under the note when `over > 0` (:233-237): "With this topic the note can have {noteMax(topic)} characters. Please remove {over} character(s) before booking." Button `disabled={sending || !open || !verified || over > 0}` (:247). On send, the check `noteOver(raw.topic, raw.note) > 0` returns with a banner (:73-76) before `joinPurpose` runs (:78). `raw.topic` and `raw.note` come from the same two controlled fields, so they equal the state.
- Orders of use:
  - Note first (up to 200), then topic: `over` becomes topic length + 2 at once; message shown, button off; nothing cut. The browser lets the visitor delete but not add; `over` counts down as they delete.
  - Topic first, then note: `maxLength={noteMax(topic)}` (:227) stops typing and trims a paste at the limit; `over` stays 0.
  - Topic changed after a long note (for example "Deck review", note of 187, then the 37-character topic): limit drops to 161, `over` = 26, message and button off. Changing back clears it.
  - Topic cleared: limit is 200; a note cannot be over 200 through the box, so `over` = 0 and the note is sent as the plain line, as before.
  - Unknown topic value: treated as no topic by both `noteMax` and `joinPurpose`; consistent.
  - Spaces: the limit is counted on the tidied note, the same text that is stored, so extra spaces never cause a false stop.
- After the hold, `joinPurpose(...).slice(0, 200)` and the client and server `clean(raw.purpose, 200)` (src/shared/booking.ts:82-83, :106) cut nothing; they stay as a safety net.
- No "I / my", no tick box, no Accept button in the new words.

**(2) Medium 2 fix: the topic test no longer pins the home-page sentence. CONFIRMED, with Medium 2 above.** `TOPIC_SOURCE_WORDS = ['project', 'deck', 'where you are stuck']` (src/shared/topics.ts:21); the test reads it (tests/topics.test.ts:24). PR 26 (head 22a2533, `gh pr diff 26`) deletes `Review your project, deck, and where you are stuck.` from src/pages/HomeSimple.tsx and adds "A 30-minute call on your project, your deck and where you are stuck."; it keeps `<b>Your project.</b>` and the line "review your project, your deck, and where you are stuck". All three words stay, so the test passes in either merge order with PR 26. PR 26 does not touch CallBooking.tsx, topics.ts, topics.test.ts or tests/d1-shim.ts; its changes to src/shared/booking.ts (Bangladesh numbers removed) and functions/_lib/booking.ts (mail sentence) do not affect this test's data (Indian number, purpose only). PR 27 does not change those words either. The exact topic list is still checked (:19).

**(3) Stored shape and untouched areas. CONFIRMED.** Still one `purpose` text, "Topic: note" or one of the two or empty, 200 at most. Request body is still `{...v, website}` with v = date, slot, name, mobile, email, purpose (CallBooking.tsx:79, :96); `topic` and `note` are not sent. Changed files in the whole PR: CHANGELOG.md, docs/CHANGELOG.md, docs/KNOWLEDGE.md, package.json (version line), public/version.json, src/components/CallBooking.tsx, src/shared/topics.ts (new), tests/topics.test.ts (new). Fix commit alone: CHANGELOG.md, docs/KNOWLEDGE.md, CallBooking.tsx, topics.ts, topics.test.ts. Nothing under functions/, no mail or sender file, no SQL, no migration, no wrangler file, no workflow, no legal text, no price or payment code, no secret, no personal data (test data: asha@startup.test, 203.0.113.7). src/shared/booking.ts untouched. No existing test file is in the diff.

**(4) Tests. CONFIRMED by reading, not run.** tests/topics.test.ts has 10 tests (1 + 7 + 2). 221 + 2 = 223 matches the builder's count. Fail-before: see Minor 1. Green rests on the builder's run and the partner-laptop run; no CI (see top).

**(5) Version clash left for the owner and stated in the PR body. CONFIRMED** (PR body "Audit fix round, Medium 3" and "OWNER-DECISION, Version number"). See Medium 3 and Medium 1 (PR 24).

**(6) Wording of CHANGELOG.md and docs/KNOWLEDGE.md. CONFIRMED accurate.** CHANGELOG.md:9 now says the form shows a message and keeps the button off "so no part of a note is dropped silently"; docs/KNOWLEDGE.md:11 says "a note is never shortened silently" and explains the source-word test. "Nothing is cut off" no longer appears in CHANGELOG.md, docs/, src/ or tests/. CHANGELOG.md:10 says "10 tests" (right). docs/CHANGELOG.md:6-8 and public/version.json never made the claim.

Role: unchanged from round 1 (no `name="role"` in CallBooking.tsx; EnquiryForm role radio has no default; guard test at tests/topics.test.ts:131-137).

## Table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| OD-12 topic dropdown plus optional note | BUILT | CONFIRMED | Dropdown starts empty, note optional, one `purpose` text of 200 at most, server untouched. |
| OD-12 audit Medium 1 (note typed before topic could be cut) | BUILT | CONFIRMED | `noteOver` plus controlled note, message, button off, hold before join; every order of use holds; arithmetic exact. Form test is source-text only (Minor 2). |
| OD-12 audit Medium 2 (test pinned a sentence PR 26 deletes) | BUILT | WEAK TEST | Survives PR 26 and the topic list is still pinned, but three exact `<b>` checks were also dropped and replaced by loose word checks; "no assertion weakened" is not fully right. |
| OD-12 role stays unticked | BUILT (kept as is) | CONFIRMED | No role question on the booking form; enquiry radio has no default; guard test only. |
| OD-12-L topic list confirmation | OWNER-DECISION | NEEDS OWNER | Four topics from the page's words; adding a student topic or a prefill is the owner's choice. |
| Version number clash (audit Medium 3) | OWNER-DECISION | NEEDS OWNER | PRs 24, 26, 27, 28 share the version lines; stated in the PR body. PR 24 also breaks tests/topics.test.ts:129 and overlaps the form file (not mentioned by the builder). |

## Not verified
- No test, typecheck or build was run by this audit. 223 pass, 0 fail is the builder's local figure; the partner-laptop run on e57e033 was not seen.
- No CI ran on the exact head (0 check runs, 0 statuses).
- The form was not used in a browser: the message, the disabled button, paste behaviour at the limit and Enter-key sending are reasoned from the code and the HTML rules, not seen. Not viewed at 360 px or 1280 px.
- The merges of PR 28 with PRs 24, 26 and 27 were not tried; overlap is judged from their diffs (heads e127b10, 22a2533, 6e8c54e). PR 24 was only checked for the form file, the home-page words and the test helpers, not read in full.
- No real booking, no mail, no live site, no live database was touched or checked.
