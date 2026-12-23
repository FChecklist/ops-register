AUDIT: PASS
Head audited: f6d95af748cac0e0bdd60863b4bfbdb76ef13a3c (independent session)

Repo FChecklist/rajatsir-site, PR 28, branch feat/ux-od-2026-12-23-rajatsir, base master at d35bfe5cc922e117bfed2970c95d9702f497dc76. Product P09, row S1 (mobile first). This PR builds an owner decision (OD-12, option A, 23 Dec 2026), not audit FAIL rows. Head confirmed through the GitHub API (pulls/28 head.sha) and in the local worktree C:\ct\build\w-rajatsir-od (clean, one commit on top of base). Nothing was edited, installed, built or run by this audit.

**The green result rests only on the builder's local run (221 pass, 0 fail, typecheck clean, build of 7 pages) and on the separate partner-laptop run. There is NO CI on this PR:** check-runs for the head = 0, commit status has 0 entries. The repo's only workflow on master (.github/workflows/p09-build.yml:6-9) runs on manual start and on two fixed branches only. This audit judged the diff and the tests by reading; it did not see any test run.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. **A long note CAN be cut off in one order of use (the claim "nothing is cut off" is too strong).** src/components/CallBooking.tsx:214 (`maxLength={noteMax(topic)}` on an uncontrolled input), :146 (`noValidate`), src/shared/topics.ts:41 (`.slice(0, PURPOSE_MAX)`). If the visitor types the note first with no topic (limit 200), and then picks a topic, the limit drops (to 184, 187, 179 or 161) but a browser does not shorten text already typed, and the form is `noValidate`, so no "too long" stop happens. On send, `joinPurpose` cuts the joined line at 200, so up to 16, 13, 21 or 39 characters at the end of the note are dropped with no message. Only notes longer than 161 to 184 characters, typed before the topic is chosen, are affected (the topic box comes first on the page, so the usual order is safe). The server limit is never exceeded. The test "never passes 200 characters, so nothing is cut off" (tests/topics.test.ts:40-48) only covers a note already within `noteMax`, not this order. Suggested fix (builder, small): make the note controlled and trim it when the topic changes, or show a message when the joined line is over 200. PR body, CHANGELOG.md and docs/KNOWLEDGE.md say "nothing is cut off"; that sentence is true only for the usual order.
2. **Open PR 26 will break this PR's topic test, and removes one source line of the topic list.** tests/topics.test.ts:23 requires the exact home page text `Review your project, deck, and where you are stuck.` (src/pages/HomeSimple.tsx:26). PR 26 (head 22a2533, src/pages/HomeSimple.tsx +96 -70) deletes that line and writes "A 30-minute call on your project, your deck and where you are stuck." instead. Whichever of PR 26 and PR 28 merges second gets a failing test without a textual conflict in that file. The three words (project, deck, where you are stuck) stay on the page in PR 26, so the topic list itself stays honest; only the pinned sentence must be updated. The builder's results file does not mention this.
3. **Version clash is real and will be a textual conflict.** PR 26 also sets 1.5.0 in package.json, public/version.json, CHANGELOG.md and docs/CHANGELOG.md; PR 27 (1.4.5.1) also edits package.json, public/version.json and CHANGELOG.md. All three change the same lines (package.json:4, public/version.json:4-7, the top of CHANGELOG.md). The second and third to merge must be rebased and renumbered. The builder raised this as an OWNER-DECISION (correct); it needs an owner answer before merge. Two different releases must not both be called 1.5.0.

### Minor
1. The form test is a source-text test (tests/topics.test.ts:76-92 reads CallBooking.tsx as a string). It proves the lines are in the file, not that the form works in a browser. The reason given (the island is drawn in the browser; the server HTML only says "Loading") is true (CallBooking.tsx:130). The other tests do run the real code path (joinPurpose, normaliseBooking, validateBooking, handleBooking with the D1 shim).
2. The label wording changed, not only the input type: "What is your project about? (optional)" became "What is your 1st discussion about? (optional)" plus "A short note about your project (optional)" (CallBooking.tsx:201, :212). The decision names the old question; the new words are a builder choice. No "I / my" in the new words; no tick box; no Accept button. Owner should see the new label.
3. The booking e-mail and the owner's reading of the row now show two colons: `Project: Deck review: farm-tech app` (functions/_lib/booking.ts:61, unchanged). Cosmetic.
4. src/components/CallBooking.tsx:2 file header still says Version 1.4.3 / PR #20; the 1.5.0 note was added as lines 5-6 instead. PR 27 edits line 2 of the same header; lines 5-6 here are separated by two unchanged lines, so a clean merge is likely but was not tried.
5. `joinPurpose` cuts at 200 UTF-16 units and could split an emoji at the very end; same behaviour as the server's own `clean(..., 200)` (src/shared/booking.ts:82-83), so not new.
6. docs/CHANGELOG.md goes from 1.5.0 straight to 1.4.3 (no 1.4.4 or 1.4.5 entry). That gap was there before this PR.

## What was judged, point by point

1. **Dropdown starts empty; optional note.** CONFIRMED. `useState('')` (CallBooking.tsx:40), `<option value="">Choose a topic</option>` first (:203), four topics from `BOOKING_TOPICS` (:204-208), controlled `<select id="cb-topic" name="topic">` with a `<label htmlFor>` (:201-202). Note box `<input id="cb-note" name="note" type="text">` (:214). Neither is `required`; `validateBooking` has no rule on purpose (src/shared/booking.ts:113-121), so both are truly optional. Tap size: src/styles.css:159 gives `select` and text inputs `min-height: 48px; width: 100%` (over 44 px). Not seen in a browser.
2. **Stored shape and arithmetic.** CONFIRMED with Medium 1. `noteMax(topic) = 200 - (topic.length + 2)` for a listed topic, 200 for none (topics.ts:44-46). Joined length = topic + 2 (": ") + note = 200 at most. Topic lengths 14, 11, 19, 37 give note limits 184, 187, 179, 161. `tidy` only ever shortens the note. `joinPurpose` also slices at 200 (topics.ts:41) and the client then runs `normaliseBooking` (`clean(raw.purpose, 200)`, booking.ts:106), and the server does the same, so the server limit cannot be passed. An unknown topic value is dropped (topics.ts:39). The request body is still `{...v, website}` where `v` has exactly date, slot, name, mobile, email, purpose (CallBooking.tsx:71, :88); the extra form fields `topic` and `note` are NOT sent. Note only gives the same plain line as the old typed box; older rows are untouched (no migration, column unchanged, functions/_lib/schema.ts:66).
3. **No mail, sender, booking-send, server, database or migration code changed.** CONFIRMED. The 8 changed files are CHANGELOG.md, docs/CHANGELOG.md, docs/KNOWLEDGE.md, package.json (version line only), public/version.json, src/components/CallBooking.tsx, src/shared/topics.ts (new), tests/topics.test.ts (new). Nothing under functions/, no SQL, no wrangler file, no workflow, no legal text, no price, no payment code, no secrets, no personal data (test data uses asha@startup.test and a 203.0.113.x address). src/shared/booking.ts (shared with the server) is untouched. The booking mail switch is not touched.
4. **Topic list comes from the site's own words.** CONFIRMED. src/pages/HomeSimple.tsx:109 "Your project." (Rajat Sir reviews it), :112 "Your deck." (He reviews it), :115 "Where you are stuck.", :26 "Review your project, deck, and where you are stuck.", :151 the same three. The four topics (Project review; Deck review; Where you are stuck; Project, deck and where you are stuck) add no new subject. "Student project or idea" (HomeSimple.tsx:87-89) is left out; the builder raised the list as OWNER-DECISION OD-12-L, which is the right call.
5. **Tests.** CONFIRMED by reading (not run). tests/topics.test.ts is new, 8 tests in 3 groups. On the base the file cannot load (src/shared/topics.ts does not exist), so all 8 fail; against the old CallBooking.tsx with the new topics.ts the form test fails at the first `toContain('<select id="cb-topic"...')` and at the two `not.toContain` lines for the old box. The role test passes before and after, as the builder says (a guard, not a fail-before test). No existing test file is in the diff: no assertion changed, weakened or deleted.
6. **Version 1.5.0.** CONFIRMED in package.json:4, public/version.json:4-7 (released 2026-12-23, "not deployed", rollback 9654688d), CHANGELOG.md, docs/CHANGELOG.md, docs/KNOWLEDGE.md. Minor bump is right for a form change. Clash with PR 26 and PR 27: see Medium 2 and 3. PR 27's CallBooking.tsx hunks (header line 2, the load-error sentence near line 126, removal of the privacy line near line 227) do not overlap this PR's hunks (lines 5-6, 10, 39-40, 69-70, 199-215).
7. **Role question.** CONFIRMED. CallBooking.tsx has no `name="role"`. The role radio is in src/components/EnquiryForm.tsx:100 with no `checked` or `defaultChecked`. EnquiryForm is used only by EnquiryTabs, registered as the `enquiry` island (src/islands.tsx:7), and the only `<Island>` on any page is `name="call"` (src/pages/HomeSimple.tsx:134). So the enquiry form is on no built page, and nothing is ticked for the visitor anywhere.

Owner wording rules: no "I / my" added (the existing button "Book my 1st discussion" was there before), no "Rs", no tick boxes, no Accept button, no city or street, the Devanagari mark and its test untouched.

## Table

| point_id | builder outcome | verdict | one-line reason |
|---|---|---|---|
| OD-12 topic dropdown plus optional note | BUILT | CONFIRMED (with Medium 1) | Dropdown starts at "Choose a topic", note optional, one `purpose` text kept, server untouched; a note typed before the topic can lose its last characters. |
| OD-12 role stays unticked | BUILT (kept as is) | CONFIRMED | No role question on the booking form; enquiry role radio has no default and is on no built page; guard test only. |
| OD-12-L topic list confirmation | OWNER-DECISION | NEEDS OWNER | The four topics come from HomeSimple.tsx; whether to add a student topic or prefill is the owner's choice. Rightly not decided by the builder. |
| Version number clash | OWNER-DECISION | NEEDS OWNER | PR 26 is also 1.5.0 and PR 27 edits the same version lines; plus PR 26 breaks tests/topics.test.ts:23 (not mentioned by the builder). |

## Not verified
- No test, typecheck or build was run by this audit. Green rests on the builder's local run (221 pass, 0 fail) and the partner-laptop run; this audit did not see the partner-laptop result.
- No CI ran on the exact head (0 check runs, 0 statuses).
- The form was not viewed in a browser at 360 px or 1280 px; tap size is judged from CSS only (src/styles.css:159).
- Medium 1 is reasoned from the HTML rule for `maxlength` and React's handling of an uncontrolled input; it was not reproduced in a browser.
- The merge of PR 28 with PR 26 and PR 27 was not tried; overlap is judged from the three diffs (PR 26 head 22a2533, PR 27 head 6e8c54e).
- No real booking, no mail, no live site, no live database was touched or checked.
- `gh pr view` (GraphQL) timed out on this machine; the head, base and state were read through the REST API instead.
