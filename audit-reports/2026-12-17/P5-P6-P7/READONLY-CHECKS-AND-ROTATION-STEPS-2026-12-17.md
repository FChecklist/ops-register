# P5 / P6 / P7 read-only checks and Townhall key rotation steps (17 Dec 2026)

Scope: the LEFT items from the P5-P6-P7 audit (`audit-reports/2026-12-10/P5-P6-P7/`) that need no owner decision and no live write. Nothing was deployed, merged, rotated, or changed live. No secret value is written in this file.

## (a) Live version check (read-only GET of /version.json)

| Product | Live host | Live version (fetched 17 Dec) | Commit | builtAt (UTC) | releasedAtIST served | Registry NOW.md says |
|---|---|---|---|---|---|---|
| Housie | housie.corporatetambola.com | 1.17.15 | 601c23a4b96d | 2026-12-12T20:05:23Z | 13 Dec 2026, 01:35 IST | 1.17.15 (MATCH) |
| Bingo | bingo.corporatetambola.com | 1.8.12 | 2c7bb228ae14 | 2026-12-13T09:38:48Z | 2026-12-13T12:00:00+05:30 | 1.8.12 (MATCH) |

Findings:
- Both live versions match the registry's top-of-NOW.md values.
- **Bingo `releasedAtIST` is `12:00:00+05:30` exactly.** That is the same placeholder pattern recorded earlier for Bingo (1.8.4 served 20:00 IST while the real deploy was 07:09 IST). The served time is therefore not trustworthy. The `builtAt` value is the better evidence. Fixing the served file needs a new audited release (not done here).
- Housie's served time is a real-looking time, but it is not yet compared with the Cloudflare deploy record. Not verified here.
- The registry `VERSIONS.csv` rows for Housie and Bingo are older (1.17.8 / 1.8.4 as the latest row). Their live rows are stale; the NOW.md values were the ones that matched.

## (b) Townhall payment `key_hash` in a PUBLIC repo: presence and rotation steps

**Presence (confirmed read-only, 17 Dec):** the public repo `FChecklist/townhall-records` (default branch `townhall-items-2026-11-02`, shallow clone, grep only) still contains `key_hash` in two files:
- `docs/payments/0013_townhall_site.sql`, line 4: an `UPDATE site SET key_hash='<literal>' ...` statement with a long literal value. **The value is present in the public branch.** Its value is not copied here.
- `scripts/make-site-key.ts`, line 13: builds the same `UPDATE` with a runtime `${sha}` value. This line holds no literal; it is the generator and still exposes the statement shape.

**Rotation steps (write-only plan; do not run until the owner says yes):**
1. Owner decides: rotate the payment site key (live money; owner yes required). Until then, payment stays OFF.
2. Before rotating, record the current site key's identity in the registry (name and row id only, never the value).
3. Create a new site key through the normal key tool; store only in the secret store, never in git.
4. Update the live site record with the new hash via the approved DB path (owner approval; record before and after).
5. Remove the `key_hash` literal from `docs/payments/0013_townhall_site.sql` on a branch, replacing it with a placeholder. Adjust `scripts/make-site-key.ts` so it prints or stores the hash outside the repo.
6. Add a secret-scan check that fails if a `key_hash=` literal of 32+ characters appears in the repo (names only in the report).
7. Confirm payment is OFF after rotation and record that.
8. **Git history still holds the old literal.** Removing it from history needs a history rewrite on a public repo. That is an owner decision; a file edit alone does not remove it from history.
9. Check the other public Townhall repos for the same pattern (names only in report).

**Owner decisions needed:** (1) rotate now (yes/no); (2) whether to rewrite the public git history; (3) who runs the live DB update.

## (c) DPDP Phase B code audit (read-only, partial)

Source: `audit-reports/2026-12-10/P5-P6-P7/PLAN-P7-100-STEPS.md` Phase B (steps 16-45), and the existing progress note `audit-reports/2026-12-11/S-B/P7-PHASEB-PROGRESS.md` (commit 9104758).

- Steps 16 (route list and auth per route) for `functions/`: **DONE earlier** (no unguarded admin route found in `functions/`; see the 11 Dec note). Not re-run here.
- Data layer authorisation (`src/lib/api.ts`, RPC, `rpc-types`): **LEFT**, not reviewed by anyone yet.
- Steps 17-26 (input, logic, output audits, secrets names, dead code, the "10 years" and "uneditable record" wording removal, the "Test a payment (Rs 1)" link): **LEFT**, not run in this pass.
- Step 23 (secrets, names only) and step 25/26 (wording and link removals) can be grepped read-only; they were not done in this pass to keep it bounded.

## Summary (this file)
- DONE: (a) live version check for Housie and Bingo; (b) presence check and rotation steps written (no rotation); (c) `functions/` route-auth part of Phase B already recorded.
- LEFT: (c) data layer authorisation and steps 17-26.
- OWNER-NEEDED: rotate the Townhall payment key (yes/no); rewrite public git history for the literal (yes/no); who runs the live DB update; the 3 DPDP questions already in the handout (which internal documents may go public).
- NOT DONE: the 10,000 / 100,000 load test (needs a replica and owner go).
