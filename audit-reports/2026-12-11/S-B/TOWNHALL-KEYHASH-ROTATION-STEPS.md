# Townhall payment key hash in a PUBLIC repo: confirmed still present, and rotation steps (11 Dec 2026, S-B)
Value NOT copied anywhere. Owner-only: rotation, live D1 write, removal in the repo.

## Confirmed present (GitHub API, read-only, 11 Dec 2026)
- FChecklist/townhall-records is PUBLIC.
- docs/payments/0013_townhall_site.sql is on branch townhall-items-2026-11-02 (size 1611 bytes): contains an UPDATE of the site key_hash.
- scripts/make-site-key.ts is on the same branch (size 2742 bytes): writes an UPDATE of key_hash with a template.
- The branch name main does not exist in that repo; the default branch is townhall-items-2026-11-02.

## Why removing the file is not enough
- The hash stays in git history of a public repo, and in any clone or fork made before the removal. Only rotation makes the old hash useless.

## Rotation steps (owner decides each yes)
1. OWNER-NEEDED: approve rotation of the Townhall site payment key (key rotation is owner-only).
2. Owner or an authorised operator generates a new key locally with scripts/make-site-key.ts. The new value is never committed and never sent in chat.
3. OWNER-NEEDED: approve the live D1 write that replaces the stored key_hash for the Townhall site (live database write is owner-only). Take an export of the affected row first; record it.
4. Update any Pages secret that holds the key (same operator, same rule: never in the repo).
5. Confirm payments are still OFF or still in test mode as the owner intends (payment must go through Moneypenny Credits, per owner rule).
6. Remove the hashed UPDATE from docs/payments/0013_townhall_site.sql and scripts/make-site-key.ts and replace the file with a non-secret template (a new commit on a branch, then a PR; merging needs the owner's yes).
7. OWNER-NEEDED: decide whether to rewrite git history (force-push to a public repo is owner-only; it does not undo forks).
8. Record in ops-register: date, who rotated, the old and new key ids (never the values), and the rollback (restore the exported row).

## Status
- Rotation: NOT done (owner-only).
- Repo removal: NOT done (needs owner yes for the merge).
