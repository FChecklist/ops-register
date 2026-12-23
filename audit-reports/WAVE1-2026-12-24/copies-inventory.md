# Copies inventory (wave 1, read-only)

Date: 2026-12-23. Method: local `du` for size; `git status` and `git log @{upstream}..` in each copy. Nothing was changed, committed, pushed or deleted in any copy. Raw run output: background command `b87as883l` (session scratch).

| Copy (local path) | Size | Branch | Uncommitted files | Unpushed commits |
|---|---|---|---|---|
| /c/ct/projexa-worktrees | 2.2 GB | 7 nested repos | 0, 2, 1, 0, 0, 1, 0 (total 4) | 86 on each nested repo (see note 1) |
| /c/projexa | 1.2 GB | r65-test-infra-recheck-gap-fixes | 0 | 1 |
| /c/projexa-worktrees | 1.2 GB | 3 nested repos | 2, 0, 0 | 0, 86, 0 (see note 1) |
| /c/projexa-sheets-integration | 1.2 GB | feat/google-sheets-integration | 0 | 0 |
| /c/Users/Dell/Projects/compliance-tracker-wt-r15-migrate | 2.1 GB | HEAD (detached) | 0 | 2 |
| /c/Users/Dell/Downloads/Claude Code/compliance-tracker | 3.3 GB | fix/e102-migration-integrity-ci | **15** | **24** |
| /c/Users/Dell/Downloads/Claude Code/compliance-tracker-wave-a-final | 104 MB | wave-a-security-final-impl | **11** | 0 |
| /c/Users/Dell/Downloads/Claude Code/compliance-tracker-wave-b-fixed-assets | 372 MB | claim-wave-b-fixed-assets-update | **10** | 0 |

Total of the eight copies: about 11.7 GB on disk.

## Notes
1. Every nested repo under `projexa-worktrees` reports "unpushed=86", and so does one under `projexa-worktrees`. This is most likely because those nested repos have no upstream set, so git counts every commit. Treat these 86 figures as unknown, not as real unpushed work.
2. The three compliance-tracker copies in Downloads hold uncommitted work that exists only on this laptop: 15 + 11 + 10 files. Git cannot back up uncommitted files. The 24 unpushed commits in the main compliance-tracker copy may or may not be in the backup branches published earlier (44 backup branches). Not checked here.
3. Free space on C: was about 2.7 GB before this run, so the 11.7 GB of copies is a space risk too.

## Not verified
- Whether the 24 unpushed commits and the uncommitted files are safe anywhere else.
- The partner-laptop resource checks (background `b7fu64b4z` and `b59qg2i3v`) returned no output, so they are not recorded here.
- The GitHub CI run check for rulecheck-harness run 51037806976 timed out on the network (background `b1phia9bx`), so it is not recorded here.

## Decision needed (owner)
- A (recommended): first scan the three Downloads copies for secrets and report the result; no pushes until you approve each one.
- B: leave the copies exactly as they are; no scan, no backup.
