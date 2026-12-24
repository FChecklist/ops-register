AUDIT: PASS 6c1f36582d07768083f730ad45aaeb505bba29fa
Head audited: 6c1f36582d07768083f730ad45aaeb505bba29fa (independent session)

Repository FChecklist/corporate-bingo, pull request 45 (WO-15, US pages clean-up, version 1.9.5). Base master e5583f23ca9f36eb349cdd20b884737d3d62756a (merge base equals base). Head confirmed with the GitHub API before and after the work. Three commits, no force-push event. Read-only audit: nothing pushed, merged, commented or deployed.

Counts: Critical 0, Major 0, Medium 2, Minor 6.

## Critical
None.

## Major
None.

## Medium

M-1. The console still shows rupees outside India in places the pull request did not touch, and two records say "US$ only".
- apps/web/public/zc.js:68 (`priceText`, unchanged): outside India the price row of a paid-size game (used at zc.js:832, "Price for your game") reads "US$ 51 or ₹ 3,499.00". Read from the code, not run (my probe game was a draft, which does not print that row).
- apps/web/public/zc.js:739 (`creditText`) and zc.js:754 (the cancelled-game note "Your payment of ₹ ... stays as credit"): both still format the amount with `money()` (rupees) whatever the currency of the payment. The pull request fixed the same fault only in the "Your credit" list (zc.js:811, `credMoney`).
- Over-claim: the results CSV says "Console/AI helper/partner page: US$ only ... outside India" and KNOWLEDGE.md line 3 says "outside India the console ... show US$ only". CHANGELOG.md and releases.json are worded correctly (they name the free game, the occasion list, the hint and the credit row).
- The new test proves "no rupee sign in any step" only for a free game of 10 people (us-clean-1-9-5.test.ts, first test). No test opens a paid-size game outside India.
- Effect: work-order item "US$ instead of rupees in the game console" is met for the free game, the occasion list, the gift-card hint and the credit list, not for the price row and the two credit notes. The two tracker rows should stay partly open on this item (the builder already says parts of both rows remain open). Not a regression: these lines read the same on the base.

M-2. brochure.pdf: the bottom of the page is cut off. It was cut off in the old PDF too; the rebuild reproduced it.
- Seen by eye (old and new PDF rendered) and confirmed in the text layer of both: the line under "Free up to 10 people." is cut through, the contact line is cut mid-way (the text layer holds a broken e-mail string and a phone string cut after a few digits), and the last line of the source ("Online games for company events ... Owned and operated by IT Services by Rajat Agarwal ... All rights reserved.") is not in the PDF at all. Counts in the text layer, old = new: "Owned and operated" 0, "yourself" 0.
- Cause, from apps/web/tools/brochure-print.html: the page box is 297 mm high with `overflow:hidden`, the content is taller than that, and the "139" mark sits above the box.
- Not introduced by this pull request (the source is not changed here and the old PDF has the identical tail), but the work order asked for a rebuilt brochure and the builder states nobody looked at it by eye. A customer download without the seller line and with a cut contact line needs its own small fix (source layout) before the brochure is relied on.

## Minor

m-1. "India sees exactly what it saw before": true, with one intended exception.
- My own probe (not part of the PR) ran base and head and compared what each combination sees.
  - Console, time zone Asia/Kolkata and Asia/Calcutta, IP cookie absent / INR / USD, a 10-person and a 250-person game, the occasion chips and the HTML of steps 1 to 8: 108 of 108 captures byte-identical between base and head.
  - AI guided path with no zone, an unknown zone (`z=zz`) and `z=in` (occasion, size, read-back for a Diwali and a team game, play): 15 of 15 identical.
  - Partner page text, public view and signed-in view: cookie absent, INR, or an unknown value, with choice absent or INR, and cookie USD with choice INR: all identical to base.
- The one exception: in the account list ("Your credit"), a credit from a US$ payment now reads "US$ 17 of US$ 51" in India time too (base: "₹ 17.00 of ₹ 51.00"). This is the stated correction, it is in the CHANGELOG, and a rupee credit and a credit without a currency are unchanged. The server does send `currency` on credit rows (apps/edge/src/credit.ts:210) and on partner sales (apps/edge/src/partners.ts:225).

m-2. Two different rules decide the market, and they can disagree (pre-existing rule, disclosed in the PR body).
- Console and AI path: the time zone only (zc.js:66 `inIndia`, ai-go.ts:27 `indiaZone`). The IP cookie has no effect there.
- Partner page: the visitor's own choice (`cb-cur`), else the IP cookie (`cb-ipcur`), else INR (common.js:97-98).
- What each combination sees on the head (proved by the probe):
  - No cookie: console follows the clock; partner page shows the India view (rupees and US$ side by side, as before).
  - Unknown country: the server sets INR (ip-currency.ts), a garbage cookie value also reads INR: India view on the partner page.
  - US country with an Indian time zone: console shows "₹ 0" and "Diwali party" (as before); partner page shows US$ only.
  - Indian visitor with a US time zone: console shows "US$ 0" and no Diwali chip; partner page shows the India view. The Pay link in that console still carries `currency=INR` (zc.js:401 `payCur` follows the choice and the cookie, not the clock).
- A saved game named "Diwali party" opened outside India is kept as the typed name under "Other" (zc.js:191); it is not lost. An AI link with `o=diwali` outside India reads "Corporate event".

m-3. Guard gaps in the new test file (the behaviour itself is right).
- Mutation "an AI link without a zone is treated as foreign" (ai-go.ts `indiaZone` without `!zoneKey(q)`) is not caught by us-clean-1-9-5.test.ts nor by ai-enablement, ai-mail, branding, owner-fixes-1-4-0 or console-voice. Older India links carry no zone, so this path deserves one assertion.
- "the gift card hint has no rupee example outside India" is a source-string check, not a rendered hint.
- The India tests assert single strings (`toContain`), not the whole screen; my probe covered the whole screens instead.

m-4. Bingo PR 44 (WO-14b) and this PR both claim 1.9.5 and cb-game-v47.
- PR 44 head moved during this audit (717f360bd8 at my first fetch, 306d8f206e at the second). Compared against 306d8f206e.
- 34 files are touched by both. In 27 of them both make the identical edit (the footer version line of 21 pages and site-shell.gen.ts, version.json, both package.json, zsw.js, autoupdate.js); git merges those silently. zc.js is edited by both on different lines (PR 44: the shield note and the report sentence; PR 45: the lines listed above); it merges without a conflict. partner.html merges without a conflict.
- A trial merge (`git merge-tree`, nothing written) gives 5 conflicts, all in the version records: CHANGELOG.md, KNOWLEDGE.md, apps/edge/src/releases.json, apps/edge/test/bingo-1-8-3.test.ts, apps/web/test/bingo-1-8-3.test.ts.
- What a wrong resolution would look like: because version.json, the footers and the cache name merge silently, whoever merges second could keep "1.9.5" and "cb-game-v47" for two different releases. The second one must become 1.9.6 with cb-game-v48 (zc.js changes in both), with every footer line, both pins and the records moved.

m-5. Partner page details.
- `usView` is worked out once when the page loads and the partner page has no INR/US$ switch of its own, so a visitor cannot change the view on that page.
- The US$ example uses 20% for a repeat purchase as a literal (partner.js, `cup[2] * 0.2`), matching the page's own words; the code's repeat rate is the builder's owner question 2, not a defect here.
- Checked figures: US$ 34, 17, 6.80, 0; top figure US$ 210; calculator 4 sales of the Small cup = US$ 68.

m-6. AI manual (ai-link.ts): plain and true to the code, with two leftovers.
- True: `z/schedule?at=2026-10-20T16:00:00-04:00&tz=America/New_York` is a valid call (run against the real Worker code with a future day: 200, "4:00 PM EDT"); 20 Oct 2026 in New York is UTC-4. `TEAM-EVENT-2026` is accepted as a game id (run: 200) and matches the existing occasion code TEAM-EVENT. No "Diwali" remains in the manual text, the manual JSON or the conversation.
- Leftovers: the example day (20 Oct 2026) is already in the past on the release date while the same line says "Must be in the future" (the day was not changed by this PR); and a game made through the AI link without a time zone is listed in a New York console as "... IST" (probe), which is the builder's owner question 1.

## What I checked, item by item

(a) India unchanged: see m-1 and m-2.

(b) brochure.pdf.
- Refund sentence present exactly once: "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." Counts in the new PDF: "Refunds are not given" 0 (old 1), "We do not give refunds" 0, "guest link" 0, "PayPal" 0, "Diwali" 0, "Free up to 10 people" 2 (old 2), we/our/us words 0.
- E-mail and phone strings in the text layer: 1 and 1 in the old PDF, 1 and 1 in the new PDF (the same, both cut by the page edge; source has 1 and 1). None added.
- Text differences old to new: only the refund passage. Old: "Refunds are not given. If you cancel a paid game before it starts, your payment stays as credit for your next game for 365 days. Unused credit lapses at the end of day 365." New: "A paid game can be cancelled until its start time." followed by the owner's sentence. Nothing else in the text changed.
- Not only the text differs in the file: creation date (3 Dec to 24 Dec 2026), producer (Skia m158 to m159) and creator string (Edge to Chrome) differ; page count (1), page size (A4), font list, no images and no link annotations are the same.
- Built from committed sources: I ran `node tools/make-brochure.mjs` on a second checkout of the exact head. Result: 1 page, 310180 bytes (the committed file is 310180 bytes), extracted text identical to the committed PDF. apps/web/tools/brochure-print.html is not changed by this PR.
- The brochure still says participants "type a name" (builder's own note; 1 in old and new).
- Layout fault: see M-2.

(c) Fixed wording elsewhere. Repo-wide counts base to head (records and the new test left out): the refund sentence 37 to 37, "Free up to 10 people" 105 to 105, `type="checkbox"` 18 to 18, "PayPal" 0 to 0. No we/our/us, no "Rs", no tick box and no Accept button in any added product line. The one "I" on a touched line ("What exactly do I earn?") is the existing partner FAQ heading, not console text.

(d) AI manual: see m-6.

(e) No switch, price or payment code changed. No added or removed product line names CLAIM_HOLD, ID_ONLY, TEST_MODE, SEND_ENABLED, PAY_VIA_CONSOLE, RAZORPAY, DEMO_GAME or TERMS_VERSION; the price table, `price()`, payfirst, credit and partners server code are not in the diff. The only money logic touched is how amounts are worded.
Every non-test, non-doc, non-generated file changed:
- apps/edge/src/ai-go.ts (zone rule, US$-only price text, occasion filter)
- apps/edge/src/ai-link.ts (three example strings)
- apps/web/public/zc.js (zeroPrice, credMoney, occasion list, gift-card hint, five call sites)
- apps/web/public/partner.js (US view, commission currency, US$ totals)
- apps/web/public/partner.html (four ids around existing amounts, plus the footer version)
- apps/web/public/zsw.js and apps/web/public/autoupdate.js (cb-game-v46 to v47)
- version.json, package.json, apps/edge/package.json, apps/edge/src/releases.json (version records)
Generated or rebuilt: apps/edge/src/site-shell.gen.ts, the footer line of 21 pages, apps/web/public/brochure.pdf. Docs: CHANGELOG.md, KNOWLEDGE.md. Tests: one new file, three changed.

(f) Release files. 1.9.5 in version.json, both package.json files, releases.json (top entry, date 2026-12-24, commit "unverified"), CHANGELOG.md (heading dated 24 Dec 2026, "Not deployed", both point ids), KNOWLEDGE.md (line 3 only), site-shell.gen.ts. No "Version 1.9.4" is left in any page. Footer: 22 of 39 pages carry a footer version and all 22 read "Version 1.9.5, released 24 Dec 2026"; the other 17 (game, pay, owner and helper pages) have no site footer, as on the base. For 21 pages and site-shell.gen.ts the change is exactly one line and, token by token, exactly one token ("4" to "5"); terms.html: 19123 tokens before and after, one token differs. partner.html has two more changed lines (the four ids), no wording change.

(g) Mid-line `//` comments: every added line checked. The only added line with code before a `//` is zsw.js `const CACHE = "cb-game-v47"; // bump when ...`, the existing end-of-line comment with nothing after it. The old `const V = "1.9.4"; // ...` in apps/edge/test/bingo-1-8-3.test.ts was split into a comment line and a code line. No comment sits in the middle of code or assertions.

(h) E-mail addresses and phone numbers added by the diff (counts only): 1 distinct new e-mail string, a `.test` fixture address in the new test; 0 phone numbers. brochure.pdf: none added (see b).

(i) Tests.
- Run by me on the fresh clone, one file at a time, from outside the clone (bun 1.3.14, dependencies from the local cache): us-clean-1-9-5 11 pass 0 fail on the head; the same file on base code 2 pass 9 fail (matches the builder).
- Also run by me on the head, each 0 fail: web bingo-1-8-3 (4), edge bingo-1-8-3 (15), price-table (11), brochure-pdf (5), edge bingo-1-8-5 (4), ai-link (25), ai-enablement (12), version (2), releases (2), games-standard-1-8-0 (17), wo12-copy-legal-1-9-3 (7), no-tickbox-confirmations (5), customer-words (7), partner-notice (3), partners (25), web bingo-1-8-4 (9), edge bingo-1-8-4 (8), currency-label (1), version-stamp (4), web console-only-1-8-2 (7).
- Read from CI, not run by me: run 51475111804 on the exact head: typecheck pass, each-file pass (the whole suite), zgame-source pass. These are the only three checks.
- Mutations on a copy (21, one at a time, new test file run each time): 20 caught, 1 not caught.
  Caught: free game always "₹ 0"; Diwali chip everywhere; credit row always rupees; AI price keeps "(or ₹...)"; AI offers Diwali in every zone; a Diwali link read back as Diwali outside India; DIWALI-2026 back in the manual; schedule example back to India time; partner page never in US view; commission always rupees; US$ earnings not counted; free game "US$ 0" in India; no Diwali chip in India; AI treats India time as foreign; partner page US view for everyone; a rupee credit shown as US$; gift-card hint keeps the rupee example; top figure keeps rupees in US view; "0 to join" stays rupees in US view; the old brochure.pdf put back.
  Not caught: an AI link with no zone treated as foreign (m-3).
- Changed older tests: the edits only move pins (1.9.4 to 1.9.5, v46 to v47, the partner example now inside spans). No assertion was weakened or deleted.

(j) Commit trailers: 3 of 3 commits end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Nothing to record.

## Table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| REG-S0910 | FIX (console, AI helper, partner page, brochure) | CONFIRMED for what the diff does; the row stays partly open | Code and test agree, 9 of 11 fail on base, 20 of 21 mutations caught. Not "US$ only" in the console: price row and two credit notes still rupees (M-1). brochure rebuilt with the right sentence but its bottom is cut off as before (M-2). |
| REG-S0910 | ALREADY-OK (footer version, console times) | CONFIRMED | Footer follows version.json on all 22 footer pages; times use the game's saved zone (tz.ts `tzOfRow`, zc.js sends `tz`). A game sent without a zone shows IST: owner question 1. |
| REG-S0910 | CANNOT (real US$ payment) | CONFIRMED | No payment code or switch is touched; a real payment is outside this work order. |
| REG-S0910 | NEEDS-OWNER-WORDS (replacement US examples) | CONFIRMED | Diwali is removed, no new example wording is invented; TEAM-EVENT-2026 reuses an existing code. |
| REG-S1150 | FIX (same items); footer ALREADY-OK | CONFIRMED, same limits as above | Same evidence. |
| Owner questions 1 to 4 | OWNER-DECISION | NEEDS OWNER | Owner questions, not defects. |

## Not verified
- No real browser, phone or live site: the console and partner page ran in happy-dom with the real Worker code.
- The price row "US$ ... or ₹ ..." outside India (M-1) is read from the code, not seen on a screen.
- The IP cookie itself: I set `cb-ipcur` by hand in the probe; the middleware that sets it is unchanged and was not run against a real request.
- brochure.pdf: seen as a rendered page and read as text; not printed on paper; fonts not compared glyph by glyph.
- The full test suite and the typecheck were read from CI, not run by me (I ran 21 files).
- No real US$ payment, no Razorpay call, nothing deployed.
- PR 44 was compared at 306d8f206e; it may move again.
- The shared pack `pack/zc-flow.js` (opt-in new screens, still Diwali and rupees) and the old pay pages were not audited beyond confirming they are not in the diff.

Audit working files: C:\Users\Dell\AppData\Local\Temp\claude\972e491d8bc6c3ad\790b200d-f456-4b98-a8d7-f8f9af120725\scratchpad\p1\audit-clones\bingo-45-notes (full.diff, probe-head.json, probe-base.json, probe-diffs.txt, mut.log, head-new.log, base-new.log, head-others.log, old.pdf, new.pdf, zz-audit-probe.test.ts).
