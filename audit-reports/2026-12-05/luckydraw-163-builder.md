# Lucky Draw 1.6.3 builder report (Lows from the 1.6.2 audits)

- Repo: FChecklist/corporate-luckydraw, branch `luckydraw-1.6.3-lows`, cut from cb2101d (the 1.6.2 head merged as 5801eaa).
- Head: b08c56e5aa04e9e221e727d5ecb83a50fe4475d4
- PR: see the final line of this file. Not merged, not deployed.

## Fixes
1. LD162-A-L1. `POST /api/z/<id>/pay-with-credit` (credit.ts) now refuses with 410 and the console line (`PAY_IN_CONSOLE`, code `pay-in-console`) whenever the console takes the payment, also when `CONSOLE_PUBKEYS` is missing (the half switch that `legacyPayGate` does not cover). With the flag unset or "0" the route works as before.
2. LD162-A-L2. New leaf `apps/edge/src/pay-flag.ts`: `isOne(v)` (exact "1" only) and `ownPayClosed(env)` (own pay paths open only when the flag is unset or exactly "0"; any odd value such as "true", "1 " or "yes" keeps them closed). Used by pay.ts (placeOrder, OWN_ORDER gate, status `viaConsole`), credit.ts, console-adapter.ts (`payOff`) and console-origin.ts (`goLiveState`, so an odd value never counts as a complete go-live).
   - Behaviour change, deliberate: `/api/payments/status` now says `viaConsole: true` for an odd value (was false). The 1.6.2 edge test that expected false for "yes" was updated to match.
3. 0-count test files. Cause: commit c2aea7a (31 Oct, Bingo triage, see docs/STALE_BINGO_TESTS.md) deleted the Bingo test cases but left their `describe` blocks empty, so bun found no `test()` and exited 0 with 0 counted. Not a runner pattern or skip. Fix: real Lucky Draw assertions added (gameday-copy 2: Paused banner, one calm cancelled screen; rights-pages 3: z.html loads rights.js, leave, see-what-is-held / delete me; setup-choices 2: auto-start wording, people list and log only for Organizer and Hosts). All pass on the current text; no product text changed.
4. we/our/us. Rechecked every `apps/web/public/*.html` and `apps/web/tools/brochure-print.html` case-insensitively: the only hits are "US" (the country). No served page uses we/our/us, so no page text was changed. The remaining pronoun hits are all in `tools/legal/*.frag.html` (79), which are NOT served: `tools/make-legal-pages.mjs` exits at line 3 and the live legal pages are kept by hand. They were left untouched: they are the drafted legal wording (terms.frag 1.1 defines "we"/"us" as IT Services), and rewriting them could change legal meaning. NEEDS-BOSS if they should be rewritten before that generator is ever turned back on. terms.html:34 untouched.
   - Guard test added so a pronoun cannot come back on a served page.
5. Version 1.6.3: version.json, package.json, releases.json (new top entry; 1.6.2 entry commit set to 5801eaa), CHANGELOG, docs/KNOWLEDGE.md, all 23 page footers and site-shell.gen.ts. Service worker cache not bumped (only footers changed; cache-versioning 3/0).

## Tests (partner 192.168.50.2, C:\work\g3\bld-ld163, real `bun install --frozen-lockfile` via proxy, one file at a time)
| File | Pass | Fail |
|---|---|---|
| edge console-lows-1-6-3 (new, fixes 1+2) | 7 | 0 |
| web no-we-wording-1-6-3 (new, fix 4) | 1 | 0 |
| web gameday-copy / rights-pages / setup-choices (fix 3) | 2 / 3 / 2 | 0 |
| web version-standard / version-stamp (fix 5) | 3 / 4 | 0 |
| edge console-only-1-6-2, credit, console-paid, pay, reopen, cancel, console-free-path | 28, 26, 25, 58, 18, 27, 2 | 0 |
| web console-only-1-6-2, id-invite-pages, cache-versioning | 7, 12, 3 | 0 |
| edge go-live | 8 | 3 (known, same on base) |
| web customer-text-1-6-0 | 12 | 1 (known brochure hash, A-NEW-1009) |

## Falsification (git apply plant, run, `git checkout -- .`, run; git status clean after each)
- F1 credit.ts refusal disabled (`if (false && ...)`): console-lows 3/4 -> restored 7/0
- F2 pay-flag loosened (trimmed/"true" counts as 1; ownPayClosed only for "1"): 2/5 -> 7/0
- F3 wording planted in rights.js, z.js, zc.js: gameday-copy 1/1, rights-pages 2/1, setup-choices 1/1 -> 2/0, 3/0, 2/0
- F4 "We designed games..." on index.html: no-we-wording 0/1 -> 1/0
- F5 version.json back to 1.6.2: version-standard 1/2 -> 3/0

## Notes
- Laptop and partner had no GitHub access at build time; the branch was built from the partner's cb2101d copy by git bundle.
- Not done (outside the five Lows): A-L3 legacy "stays as credit" mails; ops-register websites.csv / version-history need 1.6.3 after deploy.
