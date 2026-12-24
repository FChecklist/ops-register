AUDIT: PASS d0d111b0cacb74e1c1b36e017b55c83edbe5f387
Head audited: d0d111b0cacb74e1c1b36e017b55c83edbe5f387 (independent session)

Repository FChecklist/corporate-console, pull request 43 (WO-09, D-24 answer A, console 0.5.5). Base `claude/master-console-complete-882589` at 76e663ad32ca05c9339eea18cb667e032de0c907. Head confirmed with `gh pr view` before and after the work. Three commits, no force-push event in the PR timeline (committed x3, commented x1). Read-only audit: nothing pushed, merged, commented or deployed.

Findings: Critical 0, Major 0, Medium 3, Minor 7.

## Critical
None.

## Major
None.

## Medium

M1. The stored hash is not always proof of what the page showed. `functions/_lib/consent-record.ts:43-51` (`shownOf`).
- The server never stores the hash the page sent. It stores the hash of its own copy (`SIGNIN_TEXTS[v]`), after checking that a hash sent by the page is equal to it. When the page sends a hash, a difference is refused (400 `consent`), so the stored value is then the hash of the rendered text. Proven by my probe A1 (the rendered `#si-terms` text, hashed by the page, equals the stored `text_sha256`) and A2 (one comma removed: refused, nothing stored).
- Three paths store the same hash with no evidence from the page: no `shown` field at all, `shown: null`, and `shown: { v }` with no hash. Probe B2: all three answer 200 and write a row with the current version and hash. Any caller that posts `consent: true` without `shown` (a cached page from before 0.5.5, a script) gets a record that says the current sentence was shown.
- Today this is harmless: only one version exists and the sentence did not change. On the day a second version id is added, a page cached from before 0.5.5 would be recorded under the NEW version it never showed. The builder disclosed the cached-page case; the no-`shown` and version-only cases follow the same rule. The row does not say whether the hash was checked against the page or assumed.
- Suggested (owner or follow-up): store a marker (for example a column or a `kind` value) when the hash was not sent by the page, or refuse a request without `shown` once 0.5.5 has been live for the cache life.

M2. R41 read-through is narrower than "no tick box, I agree or Accept". `tests/legal-words-r41.test.ts:34-39, 44-50`.
- It reads the static built `.html` pages, the rendered sign-in screen and the `fail(...)` sentences of `auth-core.ts`. It does not read any other screen the console draws with script (billing, the game-pack publish step and so on).
- My mutations on a copy (file `tests/legal-words-r41.test.ts` only):
  - CAUGHT: a plain `<input type="checkbox">` on a built page (R1); "I agree to the Terms." on a built page (R2); "Please tick the box to continue." on a built page (R4); a tick box added to the sign-in screen (S1); the sign-in sentence changed by one comma (S3); "I agree to the Terms." added to the sign-in screen (S4).
  - NOT CAUGHT: a button "Accept" on a built page (R3); a button "Agree and continue" on a built page (R5); `<input name="ok" TYPE = "checkbox">` (spaces round `=`, R6); "By ticking this box you accept the Terms." (R7); `role="checkbox"` (R8); the sign-in button renamed "Accept and get your code" (S2); a tick box added to another script-drawn screen, `public/screens/billing.js` (S5); the server sentence changed to "Please accept the Terms to continue." (V1).
- S2 and V1 ARE caught by the other new file (`tests/consent-record-d24.test.ts:98, 138`), so the sign-in screen and the sign-in service are covered between the two files. An Accept button or "you accept" wording on a built page, and a tick box on any script-drawn screen other than sign-in, are covered by neither new file.
- The work order note asks for a test of "no checkbox/Accept in rendered sign-in and publish". The publish step is not rendered by any test in this PR (the builder says publish is outside this repo; the console does draw the game-pack publish step, `packages/game-pack/zc-flow.js:725-761`, untouched here).

M3. A failed delete of the record is swallowed and nothing sweeps it later. `functions/_lib/consent-record.ts:75-81` (`forgetConsent`), called from `functions/_lib/auth-core.ts:282` and `functions/_lib/purge.ts:52`.
- The `try/catch` is there for "the table does not exist yet", but it swallows every error. Probe D4: with one failing `DELETE FROM consent_record`, Close my account still answers 200, the e-mail row is gone, the consent row stays, and it is still there 800 days later. A confirmed row has no clock of its own (`dropUnconfirmed` removes only rows with `last_ms IS NULL`), and after the e-mail row is gone the 365-day purge never visits that hash again.
- The row is keyed by the e-mail hash, so a leftover row still says that the holder of that address signed in, and when.
- Suggested: catch only the missing-table error, or add a sweep in `purgeExpired` (rows whose `email_hash` is not in `console_email` and whose `shown_ms` is older than a day).

## Minor

m1. A later "Get your code" for the same address by anyone moves `shown_ms` of a confirmed row (`consent-record.ts:61`, `ON CONFLICT ... DO UPDATE SET shown_ms`). Probe D3: after a request 10 days later with no sign-in, the row says shown on day 10, last sign-in on day 0, and it is kept (it is confirmed). The time shown no longer belongs to a sign-in.

m2. Sign-in now depends on the record write. `auth-core.ts:195` (`noteShown`) and `:232, :252` (`confirmSignIn`) are not guarded. Probe D5: if the insert fails, the request throws before a code is made (no code, no mail: fail closed). If the update fails at verify, the code is already deleted, no session is made, and the same code then answers 401. The same exposure exists for `startSession` today, so this is one more statement on the same path, not a new class.

m3. The page hashing the rendered text (rather than a constant) is not pinned by a test. Mutation C4 (`shownLine("<the sentence as a literal>")` in `signin.js:57`) passes both new files. Drift is still caught, because both files pin the rendered text, the server copy and the decided sentence to each other (C2 and S3 CAUGHT).

m4. `tests/legal-words-r41.test.ts:23-24` builds the console into a new temporary folder on every run and never removes it.

m5. Observation on the key (not new in this PR). `email_hash` is `sha256("email|" + address)` with no secret salt (`auth-core.ts:62`; probe B1 confirms). It is the key `console_email`, `login_code` and `session` already use, so the PR adds no new identifier. Anyone who has the table and can guess an address can confirm that the address signed in and read the three times. The statements "no e-mail stored" and "keyed only by the hash it already holds" are true as written.

m6. REG-S1327 is recorded as FIX, but only the sign-in half is built (the builder says so in the results CSV, CHANGELOG, KNOWLEDGE and releases.json). The tracker row asks for sign-in AND publish; it cannot be closed on this PR alone.

m7. The refusal sentence "The request is not complete." is now also what a person sees if the page's hash or version is refused (`signin.js:86` shows `r.json.message`). It does not tell the person what to do. The builder marked better words as a draft for the owner; no wording was invented.

## Checks asked for

(a) What is stored
- Table `consent_record`, seven columns, confirmed by `PRAGMA table_info` in probe B1 and E1: `email_hash` (sha256 of "email|" + the normalised address, unsalted, already held), `kind` ("signin"), `doc_version` ("signin-2026-11-01"), `text_sha256` (64 hex), `shown_ms`, `first_ms`, `last_ms`. Primary key (email_hash, kind, doc_version, text_sha256): one row per person per sentence version.
- Probe B1 sent extra fields inside `shown` and in the body (a name, a device string, an IP, the address). None is stored. The row dump contains no part of the address, no IP, no hash of the IP, no user-agent.
- The "showing" record is the same row before sign-in: `first_ms` and `last_ms` are NULL. It is written after both rate limits pass and before the code is mailed.
- Logging: no `console.*` call in any added non-test line. The one existing `console.error` on the mail failure path is unchanged and prints no address or code.
- Linkable: yes, see m5.
- Deletion code: `dropUnconfirmed` (`consent-record.ts:84-90`, called at `purge.ts:27`), `forgetConsent` (called at `purge.ts:52` in the 365-day loop and at `auth-core.ts:282` in Close my account).
- Own tests: D1 unconfirmed row kept at one day minus 1 ms and at exactly one day, gone at one day plus 1 ms. D2 confirmed rows equal the e-mail rows on days 2, 100, 364, 365 (2 and 2) and on days 366, 367, 368 (0 and 0); Close removes only the closer's row, the other person's row stays. Mutations C1 (purge no longer forgets) and C5 (drop ignores `last_ms`) are CAUGHT by the builder's file.

(b) The sentence
- Rendered `#si-terms` text compared code point by code point with the text in tracker row REG-S1326 on registry master (decision 40 of 1 Nov, kept on 23 Dec): equal, 87 characters, three links, no tick box, inputs are e-mail and code only, buttons are Get your code, Sign in, Send a new code, Use a different e-mail (probe A1).
- `public/screens/signin.js:43` (the sentence) is not in the diff. `packages/` is not in the diff, so the recorded consent sentences K1 to K6 of the game pack are untouched.
- Hash: see M1 and m3.

(c) Refusal message
- `auth-core.ts:185`: status 400 and code `consent` unchanged; only the sentence changed. Probe C1: missing consent, `false`, `"true"` and `1` all give 400, `ok: false`, `consent`, "The request is not complete.", nothing stored. The sentence already existed in the file (it now appears twice).
- New refusals with the same status and code: a `shown` of the wrong shape, an unknown version (including `__proto__`, `constructor`, `toString`, empty), or a hash of other words (probe A2; no code row is made).
- Clients: the only caller in this repo is `public/core/api.js:30` from `public/screens/signin.js:79`; it shows `r.json.message` and matches no sentence. No file outside tests, docs and one stale mutation file (`tools/mutations/screens-signin-no-consent.json`, stale since an earlier release, not from this PR) names the old sentence.

(d) Migration
- `migrations/0006_consent_record.sql`: one statement, `CREATE TABLE IF NOT EXISTS`. No DROP, DELETE, ALTER, UPDATE or INSERT. Number 0006 follows 0001 to 0005.
- Same table as the code makes (`PRAGMA table_info` equal, probe E1). `consent_record` is in `TABLES`, so `TABLE_PREFIX` rewrites the create, insert, update and delete statements (probe E1).
- Never applied: the builder's tests and mine run on a database with only 0001 applied; the code makes the table on first use. Purge on a database where the table was never made does not throw and does not make it (probe D1). Applied first: sign-in works and writes one row (probe E1).

(e) R41: see M2.

(f) Files and release
- Every non-test, non-doc file changed: `functions/_lib/auth-core.ts`, `functions/_lib/consent-record.ts` (new), `functions/_lib/purge.ts`, `functions/_lib/tables.ts`, `migrations/0006_consent_record.sql` (new), `package.json` (version only), `public/core/api.js`, `public/screens/signin.js`, `releases.json`, plus seven new files under `tools/mutations/`.
- Not changed: `functions/_lib/pay-core.ts`, `wrangler.toml`, `config/`, `packages/`, `vendor/`, `apps/`, `build.mjs`, `.github/`. No price, TEST_MODE, PAY_VIA_CONSOLE, CLAIM_HOLD, hand-off switch or secret in any added line (TEST_MODE appears only on an unchanged context line).
- 0.5.5 in `package.json`, `releases.json` (first entry, `releasedAt` null, "NOT deployed"), `CHANGELOG.md` ("## 0.5.5 - 24 Dec 2026") and `docs/KNOWLEDGE.md` ("## 0.5.5 (24 Dec 2026"). All three name REG-S0477, REG-S1327 and P1-G9. No line of an older entry is removed or changed in the three files (0 removed lines), so the 0.5.2 and 0.5.4 notes are unchanged.
- Existing tests: 28 files changed only for the version shift (index moves, 0.5.4 to 0.5.5). 90 `expect(` removed, 104 added; read one by one, none weakened.

(g) Counts and comment fault
- E-mail-shaped strings in added lines: 12, all on reserved test domains. Phone numbers added: 0 (the one 10-digit match is a made-up commit id in a test).
- Mid-line `//`: 538 added lines scanned. No added code or assertion line has a `//` after code. No added comment line holds code. The trailing comments on the changed assertion lines were moved to their own line above.

(h) Runs (fresh clone at the audited head, absolute paths, one file at a time, never from inside the clone; `node_modules` linked from an existing local install, no install run)
- Ran myself, head: `tests/consent-record-d24.test.ts` 7 pass 0 fail; `tests/legal-words-r41.test.ts` 4 pass 0 fail.
- Ran myself, base sources (0.5.4) with the two new test files: 0 pass 7 fail; 3 pass 1 fail. Matches the builder.
- Ran myself: own probe file, 11 tests, 11 pass; 22 own mutations (results in M2, m3 and (a)). Also CAUGHT by the builder's consent file: C2 server copy changed, C3 a wrong hash stored, C6 link sign-in not confirmed, C7 the key widened with the IP.
- Read from CI, not run by me: run 51473688319 on the exact head, `bun test --isolate` pass and `pay proof (tsc, targeted tests, status dump, mutations)` pass. The full suite, tsc and the builder's seven mutation files were not run by me.

(i) Trailer: all 3 commits end with `Co-Authored-By: Claude Sonnet 5.5`. Nothing to record.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0477 | FIX | CONFIRMED | No box on the sign-in screen; the service sentence no longer asks to tick; red on 0.5.4, green on head; status and code unchanged. |
| REG-S1327 | FIX (sign-in half) | CONFIRMED for sign-in; NEEDS OWNER for the row | Version, hash and times stored, keyed by the existing hash, deleted with the e-mail and after a day; M1 and M3 are open; the publish half is not in this PR, so the row stays open. |
| P1-G9 | FIX (console part) | WEAK TEST | The read-through exists and fails on 0.5.4, but misses Accept wording, loose tick-box forms and script-drawn screens other than sign-in (M2); other sites are outside this repo. |

## Not verified
- No real browser, no live site, no live database, no real e-mail. Cloudflare D1 behaviour is stood in for by SQLite in the tests.
- The publish record (game servers) and R41 on the other sites: not in this repo.
- The full test suite, tsc and the builder's seven mutation files: read from CI only.
- Whether any other repository calls the console's `/auth/request`: the code search did not answer; inside this repo there is one caller.
- The full PR body (its last line and the text of the four owner questions): the tool cut the output; not read to the end.
- The exact decision-pack text for the sign-in sentence: the pack gives D-24 as a question only; the sentence was compared with tracker row REG-S1326.
- The builder's four owner questions were not judged; they are owner questions.

Auditor's working files: C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\console-43-notes (probe.test.ts, mutate.mjs, run.sh, scan.mjs, logs).
