AUDIT: PASS
Head audited: 426516e48cfdf04cf575e37344ebef88a7eab525 (independent session)

Repo FChecklist/corporate-home, PR 31, base `merge/live-home-266-into-default-2026-12-23` (PR 30 head 747666d7, still open). `gh pr view 31` head = 426516e4 = local worktree HEAD (clean). Diff read in full: 31 files, +318 / -83. Nothing was installed, built or run; judged from the diff, the tests and CI.

## Findings by severity

### Critical
None.

### Major
None.

### Medium
1. version.json:12 (entry 2.6.0-01) and the removed entry 2.6.0-03. The builder deleted the public change note 2.6.0-03 and appended its words to 2.6.0-01. The words are kept word for word, but the id 2.6.0-03 (which is on the live 2.6.6 `/version.json` today) disappears and its "where" value ("all pages and files, site.css, og-image.svg") is lost. Reason given: with a new 2.6.7-01 entry the language entry 2.4.0-01 would be 11th and fall off the 10 shown on /changes (tools/build.mjs:51 `shown.slice(0, 10)`), which would turn tests/language.mjs:84 red with the switch on. It is disclosed (CHANGELOG.md:31, PR body line 8) and CHANGELOG.md history is untouched, so it is not a hidden rewrite. But it edits a past published release note to keep a test green, and the same squeeze returns at the very next release (another old note must be folded each time). The owner should decide the lasting rule: A keep folding (as done), B let the language note scroll off and change the test, C show more than 10. Not a blocker for this PR.
2. index.html:141 and llms.txt:26 still say "Participants never pay or stake money" (REG-S1334, rule 48 "no lines about ... gambling or stakes"). The builder marked this OWNER-DECISION because the same sentence is in terms.html:36 (legal text). For the two non-legal places it is close to a plain fix under the owner's own rule; the builder's option A says exactly that. Deferring is cautious, not wrong, but note that the new age test (tests/audit-fails-2026-12-23.mjs:87, `AGE`) does not look for "stake", so REG-S1501 "no gambling lines" is proved only for adult / 18+ / gambl* words. Needs the owner's A or B.

### Minor
1. tests/cases-v2.mjs:676-682 (T31). The raw "not open yet / coming soon" scan now leaves out one exact line of gamesbar.js (the unused `" - coming soon"` aria-label of bar v6). This narrows an existing assertion. It is compensated: a new check fails if any bar entry has `soon: true`, a new T31 break in tests/falsify.mjs:190 proves it goes red, and `barText` now reads the words the bar really draws. Accepted, but the shipped dist/gamesbar.js does carry the text "coming soon" (never shown on home). Disclosed in CHANGELOG.md:30.
2. tests/cases.mjs:86-97 (T02). The old raw-text rule "no housie/bingo/luckydraw own-site address anywhere in gamesbar.js" is replaced by a rendered check (bar run as home: only tambola, bingo, draw, each to the console with from=home). Needed for the canonical v6, which holds own-site addresses for "you are here" on the game sites. The rendered check is stronger for home; the falsify break was rewritten to match (tests/falsify.mjs:32). Not a weakening in effect.
3. gamesbar.js:76. The strapline a visitor reads in the bar changes from "Close group online engagement" to "Close group online games". It comes with the canonical v6 bytes and matches the three game sites, but the CHANGELOG does not name this visible wording change.
4. gamesbar.js:1. The shipped file's first comment holds a local disk path (`C:\ct\test-sites\corporate-games-bar`). Same bytes are already public on the three game sites, so no new exposure; fix belongs in the bar source, not here.
5. site.css:163-165 / tests/audit-fails-2026-12-23.mjs:95-103 (REG-S1496). The test proves the three links, their targets, their place right under the main button, that the three anchors exist in terms.html and that there is one block only. It does not pin "very small" (13.5px) or the 24px target; a later CSS change would not be caught. Static markup, so a string check is the real code path; acceptable.
6. docs/KNOWLEDGE.md:36 still names the offline cache `home-v12`. Old text, not from this PR, but stale next to `home-v21`.

## Special attention items
1. Mark 139. All 11 source pages carry `<div class="mark139 notranslate" lang="hi" translate="no" aria-hidden="true"><span>१३९</span></div>` on the line right after `</head><body>` (checked each page). It is static HTML: no script writes it; `i18n.js` and `lang/en.json` have no mark, no "notranslate", no Devanagari. The only other copies are og-image.svg:19 and the tests. T27 (tests/cases-v2.mjs:740-756) still requires exactly one mark, first in body, by exact string, and adds a three-attribute check on source and built pages. Fails without the attributes: yes, twice over (exact `MARK` string and the new check). Two new breaks (games.html without `translate="no"`, privacy.html without `notranslate`, tests/falsify.mjs:169-170); the harness exits 1 if any break stays green or its text is not found, and CI "break it" jobs are green on this head. The plain group in tests/audit-fails-2026-12-23.mjs:98-114 checks all pages in source and dist and proves it sees the live 2.6.6 markup as wrong.
2. Folding 2.6.0-03 into 2.6.0-01: Medium 1 above. Disclosed, words kept, owner should set the rule.
3. Cache names. `site.css?v=12` on all 11 pages and in the T13 break (tests/falsify.mjs:53); no `?v=11` left outside CHANGELOG history. `home-v21` in sw.js:7 and tests/cases-v2.mjs:337,341; no `home-v20` left outside CHANGELOG. `gamesbar.js?v=6` and `gamesbar.css?v=6` on all 11 pages; the bar's own fallback uses `VERSION` = "6". The `home-v11` hits are the old-helper fixture, as intended.
4. Outcomes: see table. No OWNER-DECISION row hides a plain fix except the part noted in Medium 2. Both ALREADY-OK and all four CANNOT hold.
5. Not touched: gate.js, consent.js, site.js, functions/, _headers, prices, payee, Razorpay lines, TEST_MODE or any switch (`HIDDEN_GAMES`, `LANG_ON` unchanged). pricing.html, privacy.html and terms.html change only on three mechanical lines each (css version, mark, bar version). No secret, no personal data. No test deleted; two assertions reshaped (Minor 1, 2). Wording rules: no "I / my", no "Rs", no tick box or Accept button, no place other than India. The new fairness sentence matches the owner text of 29 Oct 2026 ("public random value ... unique to that game ... for that moment only", "digitally signed", never "encrypted").
6. CI on the exact head (check-runs of commit 426516e4): typecheck, build, link check, tests = success; break it part 1/6 to 6/6 = success (6 jobs); break it, language system = success; break it and see red = success; outside links answer (information only) = failure. That last job is `continue-on-error: true` (.github/workflows/ci.yml:96-99) and fails the same way on the base head 747666d7. 10 checks, 9 green, 1 informational red.

## Table

| point_id | builder outcome | my verdict | reason |
|---|---|---|---|
| REG-S1163 | OWNER-DECISION | CONFIRMED | consent.js:6 says nothing is sent; a beacon needs an endpoint, privacy text and a switch. |
| REG-S0587 | CANNOT | CONFIRMED | Home part done (v6, hashes equal bingo 31e2fbb, tambola 1c2d10e, luckydraw 449cebf, checked by me); FChecklist/corporate-games-bar returns 404; console is another repo. |
| REG-S0588 | FIX | CONFIRMED | gamesbar.js:18-22 lists only tambola, bingo, draw; rendered test plus planted hidden-game self-check; build asks `barHas` first. |
| REG-S0593 | CANNOT | CONFIRMED | No notify-me or push code in home; the ON button is in other repos; corporate-push holds only README, SPEC, docs. |
| REG-S0651 | OWNER-DECISION | CONFIRMED | Superseded by the 4 Dec 2026 order (paying is open, T31); needs the row marked superseded. |
| REG-S0653 | FIX | CONFIRMED | Bar run as home: every game link is the console with from=home; sha pins equal the three game sites; falsify break updated. |
| REG-S0656 | CANNOT | CONFIRMED | Nothing to wire to; adding it would break "nothing is sent". |
| REG-S0657 | CANNOT | CONFIRMED | Default branch is home-bar-qa (GitHub setting); root KNOWLEDGE.md is refused by tools/build.mjs:105 and tests/cases-v2.mjs:289. |
| REG-S1334 | OWNER-DECISION | NEEDS OWNER | Adult lines gone; "stake" stays at index.html:141 and llms.txt:26, which is near a plain fix (Medium 2). |
| REG-S1337 | OWNER-DECISION | CONFIRMED | Legal text, single source lives in another repo. |
| REG-S1338 | OWNER-DECISION | CONFIRMED | Privacy notice is legal text. |
| REG-S1340 | OWNER-DECISION | CONFIRMED | The sentence would be untrue on home today (no collection). |
| REG-S1346 | OWNER-DECISION | CONFIRMED | Legal privacy text. |
| REG-S1351 | OWNER-DECISION | CONFIRMED | Legal privacy text. |
| REG-S1493 | OWNER-DECISION | CONFIRMED | Title never had "in India"; "we make the game run smoothly" is nowhere in the repo; retitle is a product choice. |
| REG-S1496 | FIX | CONFIRMED | index.html:77 has the three links right under the button row, anchors exist in terms.html; size not pinned by a test (Minor 5). |
| REG-S1499 | OWNER-DECISION | CONFIRMED | A six-game home bar contradicts the hidden-games ruling this PR enforces. |
| REG-S1501 | FIX | CONFIRMED | Adult lines removed from index.html:145, for-hr.html:37, llms.txt:9; regex test over all pages in source and dist with self-check; "stake" is outside it (Medium 2). |
| REG-S1505 | OWNER-DECISION | CONFIRMED | Legal text; GPC/DNT handling in consent.js:17-21 unchanged. |
| REG-S1495 | ALREADY-OK | CONFIRMED | Shown cards go to console demo=<game>; hidden cards stay in source (own-site links) and the build removes them. |
| REG-S0450 | FIX | CONFIRMED | Sentence added at index.html:94 and llms.txt:45, matches owner text; test also rejects "encrypted". |
| REG-S0465 | ALREADY-OK | CONFIRMED | Shipped build offers three; the bar source now also lists three. |
| REG-S0493 | OWNER-DECISION | CONFIRMED | Vendoring the brand kit changes the look of every page; a design PR. |
| GATEB-07-MARK139 | FIX | CONFIRMED | All 11 pages changed; T27, the new group and two breaks fail without the attributes. |

## Not verified
- I did not run the build or any test locally (brief: RAM is low); test results are taken from CI check-runs on the exact head.
- The CI run page itself (run 51306366695) could not be opened (network timeout); job results were read from the commit's check-runs instead. Which checks are marked "required" in branch protection was not read.
- That drand is really what Housie and Bingo use (the "digitally signed" claim): taken from the register (S0306, S0645), not re-read in those repos.
- Live site behaviour: 2.6.7 is not deployed. Whether a browser's translate button now leaves the mark alone was not tried in a real browser.
- The canonical bar source (corporate-games-bar) does not exist on GitHub, so "canonical" means "equal to the three game sites", nothing more.
- Console bar (v3) and the other repos named in the CANNOT rows were not audited here.
- PR 30 (the base merge) is still open; this audit covers only the PR 31 diff on top of it.
