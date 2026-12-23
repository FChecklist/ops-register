# Copies secret-pattern scan (wave 1, read-only)

Date: 2026-12-23. Scope: the three copies in the Downloads folder (compliance-tracker, compliance-tracker-wave-a-final, compliance-tracker-wave-b-fixed-assets). Method: regex scan of uncommitted files, untracked folders, local-only commits and stash entries. Pattern families: private keys, AWS keys, live payment keys, GitHub tokens, JWT-like strings, assigned secret-like values.

This file keeps counts and classes only. No value and no file name is written here. Per-file detail stays on the laptop with the scan script.

| Item | Count | Result |
|---|---|---|
| compliance-tracker: uncommitted entries | 15 | 13 files: no pattern. 2 untracked folders (about 40 MB and 38 MB) not covered by the first pass |
| compliance-tracker: untracked folder 1 | 14 files flagged | placeholder-like (test or example names) and some needing review |
| compliance-tracker: untracked folder 2 | about 14 files flagged | same pattern set as folder 1 (not classed one by one) |
| compliance-tracker: local-only commits (on local branches, not on any remote) | 24 | 0 with a pattern |
| compliance-tracker: stash entries | 6 | stash 0: 1 JWT-like string and 3 assigned values, need review. Stashes 1 to 5: no pattern |
| compliance-tracker-wave-a-final: uncommitted entries | 11 | 0 with a pattern; 0 unpushed commits |
| compliance-tracker-wave-b-fixed-assets: uncommitted entries | 10 | 0 with a pattern; 0 unpushed commits |

## Not verified
- "Placeholder" is a name-based guess (test, fake, example, placeholder, mock, sample, fixture). It is not proof that a value is fake.
- Items marked "need review" have not been opened by a person. Until they are, treat them as possibly real.
- The first pass counted 15 uncommitted entries for the main copy. The two untracked folders are nested and were scanned in a second pass.

## Decision needed (owner)
- A (recommended): hold every backup push from the three copies until the review items are opened and cleared.
- B: push the 24 local-only commits now as backup branches. Hold the stash entries and the untracked folders until they are reviewed.
