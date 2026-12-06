# Home 2.6.5 audit A (with falsification): "Open Console" label (6 Dec 2026)

Auditor: independent audit A. Repo FChecklist/corporate-home, PR 19, branch home-2.6.5-open-console, head `056f714ee48461b56783a9cb13be35d676905cea` (stacked on home-2.6.4-refund-words, base `ce27a94`).
Method: fresh clone C:\ct\aud-home265-a (autocrlf false before checkout, HEAD verified = 056f714); the heavy runs were done on the partner laptop (C:\work\g3\aud-home265-a, same head verified, my laptop had 0.75 GB free). One process at a time. No deploy, no Vercel, no secrets.

## Verdict: PASS (no blocker, no high; 3 low/info notes)

## Diff vs ce27a94 (22 files, +107/-58) read in full
- gate.js `openConsole()`: non-nav button -> `textContent = "Open Console"`. Top bar -> ONE inline span `oc-t` holding `<span.oc-open>Open</span>` + a real text node " " + `<span.oc-c>Console</span>`. aria-label "Signed in. Open Console". Header comment updated.
- JUDGEMENT on the real-space-inside-one-span choice (vs CSS margin): CORRECT and better than the brief. The trailing space of a flex item is dropped, but a space BETWEEN two inline children of one blockified flex item is ordinary inline whitespace and survives; textContent / innerText / copy / screen-reader all give "Open Console". A margin would have shown "OpenConsole" when copied. The leading space before "Console" at 900-1279 px (where `.oc-open` is display:none) collapses at the start of the line, so "Console" shows with no stray gap (T32 checks it at 1000 and 1200 px).
- apply paths unchanged: only `signedIn === true` triggers `openConsole` (mutation M6 proves the test sees it); signed-out / repeat visitor text path untouched (`REPEAT_TEXT`), error / slow (4 s) / blocked CORS leave the page as it was (T24 stub presets pass, including the falsify breaks for those).
- site.css: only two COMMENTS changed ("Open Console"), all four media rules (900-1119, 900-1159, 1160-1279, 1280+) byte-identical -> same min-widths (5.3rem, 5.6rem, 6.95rem, 10rem; page/bottom bar 10.9rem), so nothing in the bar moves and no layout shift. `text-transform:capitalize` on `.oc-c` kept.
- Version consistency: version.json 2.6.5 / note 2.6.5-01, package.json 2.6.5, package-lock.json 2.6.5 (both places), README T01-T32, CHANGELOG `## 2.6.5` entry, KNOWLEDGE (header line + staying-signed-in section + tests), `gate.js?v=3` and `site.css?v=11` on all 11 pages (11/11 each, no `gate.js?v=2` or `site.css?v=10` left anywhere incl. tests/tools), sw.js `home-v19`. Build prints "version v2.6.5 (056f714)".
- Nothing else changed: terms/pricing/privacy/llms/sitemap show no change in this diff (the `git diff --stat` for those lists only the 2-line asset-version bumps in the html); no price, refund sentence, legal wording, India-only, address, US$ or "Free up to 10 people" text touched; the only "Open console"/"Openconsole" strings left are in CHANGELOG/version.json history and in the new test regexes that forbid them.
- Line endings: all changed files stay CRLF like the base (gate.js 67 CR lines of 67, etc.); `git status` clean at the end.
- /changes 10-newest note merge: 2.6.0-02 (the small mark) folded into 2.6.0-03; the whole text is kept ("A very small mark also sits at the top centre ... og-image.svg"). version.json still 20 notes, 2.6.5-01 first; the 10 newest are 2.6.5-01 ... 2.4.0-01. Fine (see note L2).

## Suites (partner laptop, head 056f714)
| Check | Result |
|---|---|
| build | built 11 pages, version v2.6.5 (056f714) |
| typecheck (both tsconfigs) | clean |
| contrast | 316 pairs, 0 below minimum |
| tests/run.mjs T01-T32 | 32 cases, 3074 checks, 0 failed (T32 = 35 checks, 2.8 s) |
| visible-games, apex-redirect, language (104 checks), refund-words (6), gamesbar-checksum, shards (166 breaks / 6 shards), server-close | all exit 0 |
| falsify --only T32 | 5 red, 0 green, 0 invalid, real folder untouched |
| falsify --only T21 (head) | 5 red, 1 STAYED GREEN "internal details leak into the public What's new list" |
| falsify --only T21 (base ce27a94 checked out and built, v2.6.4) | identical: 5 red, 1 stayed green, same item |

The builder's "165 red, 1 green (T21)" claim: I did NOT re-run the whole 166-break falsify (about 30 min); I verified the pieces: T32 5/5 red, shards test proves all 166 breaks are scheduled exactly once, and the one green is T21's leak break, which also stays green on the base `ce27a94` (run by me) and was documented as a gap in 2.6.4 (audit A of 2.6.4, finding F3: the planted text lands in an entry outside the 10 shown on /changes; its own note said "not proven on base", now proven). Pre-existing, not caused by 2.6.5. Also noted by the harness: "the clean site already fails 1 check" inside that T21 break run on both base and head, same behaviour.

## My own mutations (7; restored after each; final `git status` clean, HEAD 056f714 verified)
Each: apply, build, `node tests/run.mjs --only T24,T32`, restore (script `out265a\mut265.mjs`).
| # | Mutation | Result |
|---|---|---|
| M1 | trailing-space bug back (`o.textContent="Open "`, two flex items, no wrapper) | RED, T32 12 failed |
| M1b | real space text node removed (wrapper stays, "OpenConsole") | RED, T24 + T32, 13 failed |
| M2 | "Open console" lowercase in page/bottom-bar button | RED, T24 + T32, 17 failed |
| M3 | aria-label "Signed in. Open console" | RED, T24 + T32, 15 failed |
| M4 | Console lowercase in source AND `text-transform:capitalize` removed (what shows at 1000 px) | RED, T24 + T32, 15 failed |
| M5 | `.oc-open{display:none}` removed at 1160-1279 (long label returns, bar width) | RED, T24 + T32, 3 failed |
| M6 | any truthy `signedIn` counts instead of exactly `true` | RED, T24, 1 failed |
All red, 0 survivors. Observation (info): with source "console" ALONE (CSS capitalise kept) the 1000 px visible text is still "Console" because CSS capitalises it; T32's copied-text check at 1280 px catches that source break (builder break 3 = 12 failed), so coverage is fine.

## Findings
- L1 (Low, info): the public what's-new note 2.6.5-01 quotes the old typo "Openconsole" in customer-facing text. It is owner voice and passes every wording test; just confirm the owner is happy to show the misspelling on /changes.
- L2 (Low): merging note 2.6.0-02 into 2.6.0-03 drops the id 2.6.0-02 and its "where" (site.css, og-image.svg) from the public record, only to keep a 10-note window; text itself is kept. Acceptable, but a one-off hack: the next release will need the same.
- L3 (Info): docs/KNOWLEDGE.md line 35 still mentions cache `home-v12` (pre-existing historical text, sw.js is home-v19, T22 pins the real name).
- Not covered by anyone: whole-falsify 165/1 count not re-run by me (see above); live Open Console at a real browser against the real console not tested (no deploy allowed).

HOME265-A PASS
