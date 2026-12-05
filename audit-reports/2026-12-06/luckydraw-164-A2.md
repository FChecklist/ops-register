# Corporate Lucky Draw 1.6.4, audit A2 (re-audit after fix round 1)
Auditor: independent (Sonnet, medium). Did not build. PR #20, head 2001d33d28fd7b844e69b9b4defa2e743a07f1d2. Previous head 5f7ae0f failed on M1 only.

## (1) Scope of the fix
`git diff --name-only 5f7ae0f 2001d33` = `apps/web/test/no-address.test.ts` only (+14 -1). No legal text, served page, fragment or builder changed. The builder notes are in ops-register (luckydraw-164-builder.md, "Fix round 1").

## (2) Allowlist is narrow
- The new FRAG_SEAT is one exact sentence ("seated in New Delhi, India, in English. Subject to this, the courts at New Delhi, India have exclusive jurisdiction."). It is stripped only when the file is exactly `tools/legal/terms.frag.html`. The served terms.html keeps its own exact SEAT sentence. Every other file is scanned raw.
- A new test asserts: FRAG_SEAT appears exactly once, the fragment holds the 20.2 marker, and the cleaned fragment is clean. Planted forms are caught: FRAG_SEAT in privacy.frag.html, FRAG_SEAT in terms.html, or a second mention in the fragment.
- Falsified by the auditor on the partner (head tree, one file):
  - "New Delhi" appended to privacy.frag.html: 4 pass 1 fail, hit `tools/legal/privacy.frag.html`. Restored: 5 pass.
  - "Ghaziabad" put in terms.frag.html before 20.2 (outside the clause): 3 pass 2 fail, hit `tools/legal/terms.frag.html`. Restored: 5 pass.
  - A second "New Delhi" appended to terms.frag.html: 3 pass 2 fail. Restored: 5 pass.
  - The files were restored byte for byte, and git status was clean afterwards.

## (3) Test runs, partner, one file at a time (all 52 apps/web/test files + edge legal, terms, releases, you-voice)
The trees came from `git archive` of 2001d33 and 11cf5c0 (GitHub could not be reached from either machine, and the local clones are shallow, so a bundle failed). Each tree was given a local git commit. `bun install --frozen-lockfile` was real (17 packages).
| File | 11cf5c0 | 2001d33 |
|---|---|---|
| no-address | 4 pass | 5 pass (the new test added) |
| no-we-wording-1-6-3 (we/us guard) | 1 pass | 1 pass |
| edge legal 3 / terms 13 / releases 2 / you-voice | pass | pass |
| version-stamp, version-standard, cache-versioning | pass | pass |
| customer-text-1-6-0 (brochure pdf hash) | 12 pass 1 fail | 12 pass 1 fail, same |
| id-invite-pages | 11 pass 1 fail | 11 pass 1 fail, same |
| every other file | pass | pass |
Per-file results for base and head are identical, apart from the added no-address test. id-invite-pages fails only in this environment: `git archive` on Windows wrote CRLF, so a regex that expects `\n` in site JS fails. It fails the same way on base. Audit A's real clone passed it at the same JS. The brochure hash is the only real failure, and it is pre-existing.

## (4) Meaning check
No legal text changed since 5f7ae0f, so audit A's meaning table (46 rows, no rights reduced) still holds. New Delhi still appears only in the terms dispute clause (terms.html 1.5 and fragment 20.2). Elsewhere the text says India only, with no address.

Not done: deploy, merge, Vercel, checklist-50.csv, folder deletion.

AUDIT: PASS Head audited: 2001d33d28fd7b844e69b9b4defa2e743a07f1d2
