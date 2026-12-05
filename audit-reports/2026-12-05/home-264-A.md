# Audit A: Home 2.6.4 (refund words)

- Repo: FChecklist/corporate-home, branch `home-2.6.4-refund-words`
- Head audited: `0fa987ee2ea296d9770fff6ebd59881ce25867e3` (also `origin/home-2.6.4-refund-words`)
- Base: `bbdc2108a11f7058865a92940a913a868ab1feac` (Home 2.6.3). Live `/version.json` read on 5 Dec 2026 says 2.6.3, commit bbdc210.
- Auditor: independent (not the builder). No product file was edited. Nothing was pushed or deployed.
- Date: 5 Dec 2026

## What I checked

1. **Full diff bbdc210..0fa987e.** I read it with the real git.exe, because the bash git wrapper prints only a stat. 10 files changed: ci.yml (+1 step), CHANGELOG, KNOWLEDGE, package.json/lock (version, plus refund-words in `npm test`), sw.js (home-v17 to home-v18), terms.html (one sentence), tests/cases-v2.mjs (T22 home-v18), tests/refund-words.mjs (new), version.json (2.6.4-01 added, 2.1.0-04 dropped to keep 20).
   - I built `dist/` from both commits and compared them byte by byte. Apart from the footer `v2.6.4`, the only differences are the one terms.html sentence, the /changes list, version.json and sw.js.
   - These are unchanged: pricing.html (apart from the footer), every price, the seller and payee lines, Razorpay, the pay line, the १३९ mark (one per page), India only with no address, the rupee sign, "Free up to 10 people" as the only free wording, and no checkbox inputs.
2. **Refund, credit and cancel sentences on the built site.** I scanned every dist page, llms.txt and version.json. The only refund, credit or cancel sentence is the new one: on /terms, in the /changes entry and in the version.json note. pricing.html "Refunds and terms" only links to the Housie refund policy. llms.txt has no refund line. Nothing on Home contradicts the ruling's terms (365 days, ends at the end of the 365th day).
3. **The guard.** `tests/refund-words.mjs` fails on bbdc210 with 4 problems (sentence missing, both old wordings, "cancel+credit without the sentence"). It passes on 0fa987e (4/4), locally and on the partner.
4. **Versions.** 2.6.4 appears in version.json, package.json, package-lock (both places), the footer on all 11 pages, /changes, CHANGELOG and KNOWLEDGE. version.json still has 20 changes, which the build allows. Dropping 2.1.0-04 does not break /changes, and T21 passes. But see F2: adding an entry at the top broke a different /changes check.
5. **Base drops no live work.** I fetched first. `origin/home-2.6.3` = bbdc210, an ancestor of the head. `origin/home-bar-qa` (c5002eb, the merge of PR #18) has exactly the same tree as 289a0ed (2.6.2), which is an ancestor of bbdc210. Nothing on either branch is missing from 0fa987e.
6. **Heavy suite on the partner laptop** (raaja@192.168.50.2, new folder `C:\work\g3\aud-home264-A`, cloned from a git bundle, `npm ci` and Playwright Chromium installed, node v22.23.4).
   - Head: `tests/run.mjs` (T01 to T31), visible-games, apex-redirect, language, refund-words, falsify, language --falsify.
   - Base bbdc210 (folder `repo-base`): run.mjs, language and language --falsify, for comparison.
   - Round 1 of my run wrote its log files into the repo root. The build copies root .txt files, which falsely broke visible-games, language, refund-words and falsify in that round only. I moved the logs out and re-ran those tests clean in round 2 (`git status` showed only `tests/last-run.json` changed). The results below are the clean ones.
   - The run.mjs failures are text-based. I reproduced them locally with a plain-Node copy of the T31 rule.

## Results

| Suite | bbdc210 (base) | 0fa987e (head) |
|---|---|---|
| tests/run.mjs T01-T31 | 31 cases, 3039 checks, **0 failed** | 31 cases, 3046 checks, **4 failed (T20, T31)** |
| tests/language.mjs | 104 checks, 0 failed | 104 checks, **1 failed** |
| tests/language.mjs --falsify | baseline 0 failed, exit 0 | baseline **1 failed**, exit 1 |
| tests/falsify.mjs | not run | 160 red, **1 stayed green** (T21), exit 1 |
| tests/visible-games.mjs | - | 8 groups passed |
| tests/apex-redirect.mjs | - | 6 groups passed |
| tests/refund-words.mjs | fails (4 problems) | 4/4 pass |

## Findings

### F1 - High - the new sentence breaks T20 and T31, which were green on base (`npm test` and CI go red)

Partner run, `node tests/run.mjs` on 0fa987e:
```
FAIL T20 ... changes.html: no the backend's name (only 'Moneypenny Credits' is allowed): Moneypenny
             changes.html: no a 365-day line about players: 365 days
             terms.html:   no the backend's name (only 'Moneypenny Credits' is allowed): Moneypenny
FAIL T31 ... Moneypenny is named only as 'Moneypenny Credits' on every page and in llms.txt: another way of naming it
31 cases, 3046 checks, 4 failed
```
On bbdc210 the same suite has 0 failures.

- **Cause:** the 4 Dec owner order (T20, T31, falsify T31 "the backend is named in another way") allows only the exact name "Moneypenny Credits". The 2.6.4 sentence says "Moneypenny **games credit**" on /terms, on /changes and in the version.json note.
- **Second T20 hit:** T20 also flags the /changes text "valid for 365 days" as a 365-day line about players.
- **Conflict to settle:** the 5 Dec ruling's own words are "moneypenny games credits". The two owner rules now conflict in wording. Either the sentence uses "Moneypenny Credits", or T20/T31 (and falsify) are changed on purpose, with the 5 Dec quote as the reason. Only the owner or BOSS can choose.
- **Reproduce:**
  - On the partner: `cd C:\work\g3\aud-home264-A\repo && node tests/run.mjs`.
  - Without a browser: in a built head `dist`, take the visible text of terms.html, remove every "Moneypenny Credits", and "Moneypenny" is still there.

### F2 - Medium - adding 2.6.4-01 pushes the language entry off /changes in a build with the language switch on (`tests/language.mjs` red)

- **Failing check:** `FAIL the language entry in the what-is-new list (version.json) is shown only while the switch is on, on /changes and in /version.json -> listed wrongly`. Base: 0 failed.
- **Cause:** `tools/build.mjs:51` shows `shown.slice(0, 10)` on /changes. With the switch on, `2.4.0-01` (the "language picker" entry, `onlyWhen: LANG_ON`) was 10th on base. With `2.6.4-01` added it is 11th (order: 2.6.4, 2.6.3, 2.6.2, 2.6.1-02, 2.6.1-01, 2.6.0-03, 2.6.0-02, 2.6.0-01, 2.5.0-01, 2.4.1-01, 2.4.0-01). So an ON build's /changes no longer lists it.
- **Effect:** live is not affected today, because the switch is off. But `npm test` fails, and `language.mjs --falsify` refuses to run (baseline not clean). This is a test or design decision, not mine to make. For example, the check could look at version.json only, or the /changes window could change.
- **Reproduce:** `node tests/language.mjs` on 0fa987e (needs `npm ci`) gives 1 failed. On bbdc210 it gives 0 failed.

### F3 - Low - falsify T21 "internal details leak into the public What's new list" stays green

- **Cause:** the planted text goes into entry 2.1.0-01. That entry sits beyond the 10 shown on /changes on both base and head (index 15/16), and T21 checks only the /changes items. So this weakness is most likely pre-existing and not caused by 2.6.4.
- **Not proven:** I did not run falsify on base to confirm. Reproduce on the partner with `node tests/falsify.mjs` (about 30 minutes).

### F4 - Low - the new guard is narrow

- `refund-words.mjs` flags a page only when it contains both "cancel" and "credit". A future refund line worded only as "refund" or "money back" would slip past. It also does not cover non-html/txt shown text beyond the old-wording regexes.
- It is not part of `falsify.mjs`. Its own two self-checks do go red as intended.

### F5 - Info

- **"before it starts":** the sentence adds this qualifier. The owner quote recorded in CHANGELOG and KNOWLEDGE does not contain it. The brief calls the sentence "the owner's exact sentence", so I accept it, but the owner should confirm the qualifier is intended.
- **Housie refund policy not audited:** /terms and /pricing link to https://housie.corporatetambola.com/refund-policy (HTTP 200). A plain fetch only showed the title "Payments and Credit", so I did not audit its contents against the ruling. That page is outside this repo.
- **CHANGELOG and KNOWLEDGE wording:** both say the change touched "no ... Moneypenny ... wording" conflicts. In fact the new sentence creates the T20/T31 naming conflict in F1.

## Verdict

The text change itself is limited to one sentence, and the base drops no live work. But the heavy suite, run on the partner laptop, is red on head and green on base: T20 and T31 fail (High, F1) and language.mjs fails (Medium, F2).

AUDIT: FAIL
