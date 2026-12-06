# Home 2.6.5 builder report: "Open Console" button label (6 Dec 2026)

Branch: `home-2.6.5-open-console` (repo FChecklist/corporate-home, worktree C:\ct\home265)
Head: `056f714ee48461b56783a9cb13be35d676905cea`
PR: #19 (base `home-2.6.4-refund-words`, stacked; not merged, not deployed)

## Base
Live Home is 2.6.3 (ops-register VERSIONS.csv says 2.6.4 is "branch home-2.6.4-refund-words", not deployed). 2.6.4 is NOT merged, so this branch is cut from its head `ce27a94` and the PR is stacked on it. The 2.6.4 branch was not touched (new worktree, new branch). Version is therefore 2.6.5. If the owner wants this on 2.6.3 instead, cherry-pick the two commits (gate.js, site.css comments, tests, version files) onto `home-2.6.3`.

## Cause and fix
- Cause: `gate.js openConsole()` built two flex items, `<span.oc-open>"Open "</span><span.oc-c>"console"</span>`, inside an inline-flex button. A trailing space at the end of a flex item is dropped, so it read "Openconsole". Other buttons used "Open console" (small c).
- Fix: both words sit in ONE inner span `oc-t` as ordinary inline text with a real space text node between `oc-open` ("Open") and `oc-c` ("Console"). Copy and read-out give "Open Console". Page and bottom-bar buttons: "Open Console". aria-label: "Signed in. Open Console".
- Deviation from the brief (on purpose): the brief asked for a CSS margin-right on `.oc-open` and no trailing space. A margin would leave textContent/innerText as "OpenConsole" (copied text without a space), so a real space inside one inline wrapper is used instead; no margin is needed. The 900 to 1279 px rules are unchanged (only the Console span shows, capitalised, same min-widths, nothing in the bar moves; comments in site.css say Open Console).
- Version bump: version.json (2.6.5-01 note, owner voice; note 2.6.0-02 merged into 2.6.0-03 so the language note stays in the 10 newest on /changes), package.json, package-lock.json, CHANGELOG, README (T01-T32), docs/KNOWLEDGE.md, `gate.js?v=3`, `site.css?v=11` on all 11 pages, sw.js cache `home-v19` (T22 pins it). Sitemap dates unchanged (the recipe in KNOWLEDGE does not require it; 2.6.4 did not touch it either).
- Old "Open console" left only in historical CHANGELOG/version.json notes for 2.2.0.

## Tests
- New case T32 (tests/cases-v2.mjs), 35 checks: at 1280 and 1440 px on index, games, pricing the top-bar text is exactly "Open Console" (textContent and innerText), aria "Signed in. Open Console", gap between the two word spans >= 2 px (they do not touch), page and bottom-bar buttons match, no "Openconsole"/"Open console" in the page text; at 1000 and 1200 px only "Console" shows (capital C).
- Mutations (tests/falsify.mjs, T32, 5 breaks, one reintroduces the exact 2.6.4 trailing-space bug): `node tests/falsify.mjs --only T32` = 5 went red, 0 green, 0 invalid.
- T24 and the T24 breaks now expect "Open Console".
- Partner laptop C:\work\g3\b-home265, one file at a time, node (apex-redirect and language need node, they fail under bun with `m.onRequestGet is not a function`, a bun module-loading quirk, not this change):
  - tests/run.mjs (T01-T32): 32 cases, 3074 checks, 0 failed (head 056f714). The first run on bcc52b6 had T22 red only because it pinned the old cache name home-v18; fixed in 056f714.
  - visible-games 8 groups pass; apex-redirect 6 groups pass; language.mjs 104 checks 0 failed; language.mjs --falsify 15 red, 0 green; refund-words 6 checks pass; gamesbar-checksum pass; shards pass (166 breaks, 6 shards); server-close pass; tsc (both tsconfigs) OK; contrast 316 pairs, 0 below minimum.
  - tests/falsify.mjs full run: see the last section.

## Notes
- One slip of mine: a first partner run wrote its output file into the repo root, so the build copied it into dist and T30/T31 went red on it. Output files now go to C:\work\g3\out265. Two overlapping runs were started by mistake and killed by PID (no image-name kills); nothing of other agents touched.
- Known pre-existing: falsify T21 "internal details leak into the public What's new list" stays green (documented in 2.6.4).

## Full falsify (tests/falsify.mjs, head 056f714, partner laptop)
165 went red, 1 stayed green, 0 invalid, real folder untouched. The one green is T21 "internal details leak into the public What's new list", the known pre-existing gap (same on bbdc210; documented in 2.6.4). All 5 T32 breaks are among the red.

## Result
Branch `home-2.6.5-open-console`, head `056f714ee48461b56783a9cb13be35d676905cea`, PR #19. T01-T32: 32 cases, 3074 checks, 0 failed. Not deployed, not merged.
