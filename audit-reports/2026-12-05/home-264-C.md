# Audit C: Home 2.6.4 (refund words), fix round 1

- Repo: FChecklist/corporate-home, branch `home-2.6.4-refund-words`
- Head audited: `ce27a94d1419db72887c079ac64fd09ee0c922a4` (code commit bea44c9, notes commit ce27a94; matches `git ls-remote`)
- Base: `bbdc2108a11f7058865a92940a913a868ab1feac` (live 2.6.3). Previous audited head: `0fa987e` (audit A, FAIL F1/F2).
- Auditor: independent (not the builder). Code reading plus one light plain-Node script (`node tests/refund-words.mjs`, which also runs `tools/build.mjs`). Detached worktree `C:\ct\aud-home264-C`. No product edit, no commit or push to the product repo, no deploy. Heavy suite (run.mjs, language.mjs, falsify) NOT run here: that is audit B on the partner laptop.
- Date: 5 Dec 2026

## Check 1 - F1 and F2 fixed in code, no test loosened

| Item | Evidence | Result |
|---|---|---|
| Files changed 0fa987e..ce27a94 | CHANGELOG.md, docs/KNOWLEDGE.md, terms.html, tests/refund-words.mjs, version.json. No change to tests/cases-v2.mjs, tests/run.mjs, tests/language.mjs, tests/falsify.mjs, tools/ | No T20/T31/language test touched |
| Test changes bbdc210..ce27a94 | tests/cases-v2.mjs:336,340 only `home-v17` -> `home-v18` (T22 cache name, follows sw.js bump); tests/refund-words.mjs new; ci.yml + package.json `test` add refund-words | No assertion loosened |
| F1 (T20/T31: "Moneypenny games credit") | terms.html:38 now "...comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." T20 (cases-v2.mjs:261-262) strips "Moneypenny Credits" then forbids /Moneypenny/; T31 (cases-v2.mjs:678) same. Remaining text has no other "Moneypenny" | Fixed in content |
| F1 second hit (T20 "365 days" on /changes) | version.json:7 2.6.4-01 note no longer contains "365 days"; T20's 365-day exception covers only privacy.html and terms.html (cases-v2.mjs:262), and terms.html carries it | Fixed in content |
| F2 (language entry 2.4.0-01 pushed to 11th on /changes when LANG_ON) | tools/build.mjs:51 `shown.slice(0, 10)` unchanged. version.json: 2.6.1-01 (tests-only note) merged into 2.6.1-02 (its words kept as one extra sentence). New order: 2.6.4-01, 2.6.3-01, 2.6.2-01, 2.6.1-02, 2.6.0-03/02/01, 2.5.0-01, 2.4.1-01, 2.4.0-01 = index 9 (10th), same slot as on base. 20 entries, 2.1.0-04 restored | Fixed in content (see L1) |
| refund-words.mjs vs 0fa987e | Stronger, not weaker: REFUND_LINE updated to the new sentence; OLD_WORDS adds /Moneypenny games credit/; new sentence-level REFUND_TALK scan over every page, llms.txt and every version.json note; 5 planted bad sentences each caught (self-check) | Strengthened |
| Run here | `node tests/refund-words.mjs` -> 6 checks passed (source and built) | PASS |

## Check 2 - the only refund sentence

| Item | Evidence | Result |
|---|---|---|
| Exact sentence | terms.html:38 (source) and dist/terms.html:35 (built) contain exactly "If you cancel a paid game before it starts, your payment comes back as Moneypenny Credits, valid for 365 days. Unused credits end at the end of the 365th day." | Exact match |
| Elsewhere | grep of dist: "Moneypenny Credits, valid" only in terms.html. No "games credit", no "within 365 days of payment" in dist (0 hits). llms.txt unchanged vs base (no refund line). version.json 2.6.4-01 note points to /terms only, no competing promise. refund-words.mjs sentence scan finds no other refund/credit sentence in any page, llms.txt or note | PASS |
| pricing.html | Unchanged vs base (`git diff bbdc210 HEAD -- pricing.html` empty); its refund part is a link to the Housie refund policy | No contradiction |

## Check 3 - unchanged invariants

| Item | Evidence | Result |
|---|---|---|
| Source pages | `git diff --stat bbdc210 HEAD -- '*.html' llms.txt site.css gamesbar.js tools/` = terms.html only, 1 line | Only the sentence changed |
| Prices, seller, payee, pay line | pricing.html, index.html, llms.txt byte-identical to base; terms.html pay line and "The only payee is IT Services by Rajat Agarwal. The only way to pay is Razorpay." unchanged | Unchanged |
| Built dist, all 11 pages | footer v2.6.4 on each; १३९ exactly 1 per page; "Rs" 0; `type="checkbox"` 0; we/our in shown text 0 | PASS |
| Free wording / India only | No page text change besides the sentence; T31/T28 untouched | Unchanged |

## Check 4 - versions

| Item | Evidence | Result |
|---|---|---|
| version.json | "2.6.4", 20 changes | OK |
| package.json / package-lock.json | 2.6.4 (lock lines 3 and 9) | OK |
| Footers | dist: v2.6.4 on all 11 pages | OK |
| CHANGELOG / KNOWLEDGE | CHANGELOG.md:5 `## 2.6.4`; docs/KNOWLEDGE.md:3,8,49 | OK |
| sw.js | `home-v17` -> `home-v18` (sw.js:7); T22 updated to match | OK |

## Check 5 - T21 pre-existing

| Item | Evidence | Result |
|---|---|---|
| Which T21 | Not the run.mjs T21 case (builder's partner run on bea44c9 reports run.mjs 0 failed; audit A also saw T21 pass). The gap is falsify T21 break 6 (tests/falsify.mjs:92): plants text in note 2.1.0-01 | - |
| Pre-existing? | T21 (cases-v2.mjs:296-298) checks only the /changes items (max 10). 2.1.0-01 is at index 16 on base bbdc210 and at index 16 on head, so the plant is never shown on either; the break stays green on both by construction | CONFIRMED by code reading (falsify itself not run here) |

## Check 6 - new findings

| Id | Severity | Finding |
|---|---|---|
| L1 | Low | The F2 fix is positional: the next version that adds a /changes note (2.6.5) will push 2.4.0-01 to 11th again and language.mjs will go red, unless another note is merged or the check/window changes. Merging 2.6.1-01 into 2.6.1-02 also rewrites a past public note (words kept, CHANGELOG records it). Suggest a durable fix in a later version. |
| L2 | Low | .github/workflows/ci.yml step name still says "Moneypenny games credit" (internal CI label, not shown to customers). |
| I1 | Info | The sentence uses "Moneypenny Credits" while the 5 Dec owner quote says "moneypenny games credits"; recorded as a BOSS decision in CHANGELOG to satisfy the 4 Dec naming order (T20/T31). The "before it starts" qualifier (audit A F5) also stays. Owner may confirm both. |
| I2 | Info | The brief's figures Small 2,872 / Medium 4,872 / Large 7,882 do not appear on pricing.html on base or head (removed in 2.6.2; T31 forbids them). Pricing is unchanged by 2.6.4. |
| I3 | Info | Heavy suite results (run.mjs 0 failed, language 0 failed, falsify 160 red / 1 green T21) are the builder's partner-run claims in CHANGELOG; not re-run here. Audit B covers that. |

No High or Medium finding.

## Verdict

F1 and F2 are fixed in content, not by changing T20, T31 or language.mjs. The refund guard is stronger. The only refund sentence is exact and appears only on /terms. Prices, payee, seller and the other invariants are unchanged. Versions are consistent.

AUDIT: PASS Head audited: ce27a94d1419db72887c079ac64fd09ee0c922a4
