AUDIT: PASS
Head audited: bbdc2108a11f7058865a92940a913a868ab1feac (independent session, auditor B)

## Result
No HIGH or MEDIUM defect found. Two LOW notes and four OWNER items below.

## Requirements (BRIEF.md) checked against the deployed files (git diff 289a0ed..bbdc210, read in full for html, llms.txt, version.json, sw.js)
1. "Not open yet" removed: PASS. The old wording is gone from index.html, games.html, pricing.html, llms.txt and version.json (2.5.0-01 entry). A grep of all html, llms.txt, version.json and the manifest finds no "not open yet" or "coming soon". The one pay line is the same word for word on index, games, pricing, how-it-works, terms and llms.txt. It says Free up to 10 people, then Moneypenny Credits, then IT Services by Rajat Agarwal and Razorpay (UPI, card, net banking). Meta and JSON-LD were not edited.
   Prices: the pricing.html diff touches no rupee or US$ figure (0 price lines changed). The table is still 2,399 / 3,499 / 4,699 / 5,899 / 7,099 / 11,799 / 17,699 / 29,499 with US$34 to US$421. No 2,872, 4,872 or 7,882 in any file. Refund wording and seller identity are unchanged.
2. how-it-works.html ("Paying") and terms.html ("Payments") each have the pay line: PASS.
3. privacy.html: PASS. Lucky Draw is in the notice list (https://luckydraw.corporatetambola.com/privacy). Participant details row stays "within 24 hours after the game ends". The winners and result record row says 365 days. The billing row says "As the law requires".
4. Tests: PASS. T31 is new and has 88 checks. It covers not-open wording, free wording other than "Free up to 10 people", Rs/INR, the price table pairs, the old figures, and the privacy rows.
Rules: no postal address or city (T28 passes). The rupee sign is used and there is no "Rs". There are no tick boxes (grep found no checkbox). The Devanagari 139 mark is on all 11 pages (T27 passes, one per page). No we/our/us is left in customer text (grep, case-sensitive; the only hits were "US privacy laws"). Moneypenny appears only as "Moneypenny Credits" in visible text.

## Consistency
- Version 2.6.3 agrees across package.json, package-lock.json, version.json, CHANGELOG ("## 2.6.3") and the built dist/version.json (commit bbdc2108...). The built footer shows v2.6.3 (1 hit in dist/index.html). The build refuses a mismatch; see break 6.
- Every page has one title and one meta description, and 0 img tags lack alt. The only mailto addresses are hello@corporatetambola.com (22) and the same address with ?subject=Grievance (1). T01/T02 links and the contrast and axe checks pass. sw.js cache is home-v17.

## Tests I ran (my own run on a clean checkout of the head)
`npm test`: exit 0. 31 cases, 3039 checks, 0 failed; visible-games 8 groups; apex redirect passed; language 104 checks, 0 failed. The working tree stayed clean after I restored the tracked tests/last-run.json that the run rewrites.
Note: the shared Chrome lock C:/ct/chrome-console.lock was held by another job (pid 11080). I did not touch or kill it. I set CT_CHROME_LOCK to my own file for my runs.

## Planted breaks (I made each, built, ran T01,T02,T19,T20,T22,T26,T30,T31, then reverted with git checkout)
1. how-it-works.html: added "Paying is not open yet." Result: RED, T31 (2 checks failed).
2. pricing.html: 2,399 changed to 2,499. Result: RED, T19, T26, T30, T31 (7 checks failed).
3. privacy.html: Lucky Draw link removed. Result: RED, T31 (1 check failed).
4. terms.html: added "Rs 500 extra." Result: RED, T26 and T31 (3 checks failed).
5. llms.txt: appended the old figure "4,872". Result: RED, T26, T30, T31 (3 checks failed).
6. version.json set to 2.6.2 with package.json at 2.6.3. Result: build refused ("BUILD FAILED ... not version.json version 2.6.2").
All reverted; `git status` shows only the untracked bun.lock (it was there before).

## Findings
- LOW, index.html:2: an HTML comment, kept from earlier releases, says "pay only via Moneypenny". It is only visible in view-source and is not wording a visitor reads. T31 allows it. Consider removing it for tidiness.
- LOW, CHANGELOG.md 2.6.3 header says "NOT deployed, NOT pushed". Update it at deploy time.

## OWNER items (do not fail the audit)
- OWNER: the suite rules v1.2 file is not in the repo (only v1.1). The privacy wording was built from the order text. Please confirm it against v1.2.
- OWNER: the builder removed the one allowed "We keep billing data..." sentence in 4 places in favour of "Billing records are kept as the law requires." Confirm this is wanted.
- OWNER: confirm that https://luckydraw.corporatetambola.com/privacy is live at deploy time (the builder says it returned 200; I did not check it).
- OWNER: the CHANGELOG says the Cloudflare rollback id is to be read at deploy time. Deploy order, push and PR are not done.
