AUDIT: PASS
Head audited: bbdc2108a11f7058865a92940a913a868ab1feac (independent session, auditor A)

## Result
No HIGH or MEDIUM defect found. 2 LOW notes and 2 OWNER items below.

## Checked against BRIEF.md (read from files and `git diff 289a0ed HEAD`)
1. "Not open yet" removed everywhere: index.html, games.html, pricing.html, llms.txt, version.json (2.5.0-01 entry). A grep of the built dist for "not open", "coming soon", "Rs", "2,872", "4,872" and "7,882" found nothing. The one new pay line is word for word the same on index, games, pricing, how-it-works, terms and llms.txt. It says "Free up to 10 people", Moneypenny Credits, IT Services by Rajat Agarwal, Razorpay (UPI, card, net banking). MET.
2. Prices: the diff of pricing.html and llms.txt touches no price line (no 8377/₹/US$ line changed). The meta description still shows 2,399 / 3,499 / 4,699 with US$34 / 51 / 67. Refund wording, seller identity and the payee lines are not in the diff. MET.
3. CL-HOME-04: the line is in how-it-works.html "Paying" and terms.html "Payments". MET.
4. Privacy: Lucky Draw is added (privacy.html, link to luckydraw.corporatetambola.com/privacy). The participant row stays "24 hours / auto-deleted". The winners and result record row is 365 days. The billing row is "As the law requires". The billing sentences on index, pricing and llms.txt were changed to match. No we/our/us in the built pages (only "US$" matched). MET.
5. Rules: all 11 built pages have the १३९ mark (1 each). No "Rs" is shown. No tick boxes were added. No address wording was added (T28 passes). mailto is hello@corporatetambola.com only (23 uses, one address). Every page has exactly one title and one meta description. No <img> lacks alt.
6. Version: version.json, package.json and package-lock.json say 2.6.3. dist/version.json says 2.6.3. The footer says v2.6.3. CHANGELOG has a 2.6.3 section. docs/KNOWLEDGE.md and README.md are updated. sw.js cache is home-v17. All agree.
7. Test T31 (88 checks) covers not-open wording, free wording, Rs, prices and old figures. It was proved by my own breaks (below).

## Tests (run by me on the checked-out head)
- `npm test`: exit 0. 31 cases, 3039 checks, 0 failed. visible-games 8 groups passed. apex-redirect 6 groups passed. language 104 checks, 0 failed. `npm run typecheck` was not re-run by me (the builder reports it clean).
- After my planted breaks were reverted, T19, T20, T25, T26, T29, T30, T31 ran again: 7 cases, 499 checks, 0 failed.

## Planted breaks (my own; each reverted with `git checkout`)
| # | Break | Result |
|---|---|---|
| 1 | pricing.html: pay-line sentence replaced with "Paying in the console is not open yet." | RED: T31 (4 checks failed) |
| 2 | llms.txt: first ₹2,399 changed to ₹2,499 | RED: T25, T26, T31 |
| 3 | privacy.html: Lucky Draw link removed | RED: T31 |
| 4 | index.html: added "Free for everyone small." | RED: T31, T29 |
| 5 | privacy.html: billing sentence changed to "We keep billing data." | RED: T20, T26, T31 |
| 6 | terms.html: old figure "2,872" added to the title | RED: T26, T30, T31 |
Working tree was clean afterwards, apart from the pre-existing untracked bun.lock. The test run rewrote tests/last-run.json; I restored it with `git checkout`.

## Findings
- LOW, index.html:2 (and the same line at base 289a0ed): an HTML comment naming "Moneypenny" ("pay only via Moneypenny") is in the served page source. It is not visible text and it predates this PR. Consider removing it later, since the pages now name only "Moneypenny Credits".
- LOW, pricing.html JSON-LD (lines 29-183 in dist): `"priceCurrency": "INR"` is in machine data only. The shown text uses ₹. It predates this PR and is required by schema.org, so no action is needed. Note that the T31 "no Rs" rule is about the letters Rs, not INR in data.
- LOW (build hygiene): tools/build.mjs copies every root file not in its SKIP list into dist. The untracked `bun.lock` in this clone was copied into dist/bun.lock, and dist/version.json shows "dirty": true. bun.lock is not tracked, so a clean CI checkout will not have it. Do not deploy from a local dirty folder. Deploy from a clean checkout of the head.
- Doc note, REPORT.md says the builder's repo was `C:\work\g3\b-home\repo` and the PR was not opened. CHANGELOG states audits and PR are pending. That is correct, and it is for the owner to update after deploy.

## OWNER items (do not fail the audit)
- OWNER: the suite rules v1.2 file is not in the clone (only v1.1). The privacy wording follows the order text. Please confirm the v1.2 billing wording ("Billing records are kept as the law requires"), which replaces the old allowed "We keep billing data..." line in four places.
- OWNER: the Cloudflare rollback deployment id (2.6.2) must be read in the dashboard at deploy time. The PR number and deployment are pending. Home 2.6.3 must go live together with the paid path.
