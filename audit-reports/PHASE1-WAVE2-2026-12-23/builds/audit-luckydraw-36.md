AUDIT: PASS 3ca08cfbda23f3f186027df7990238624ed9b127
Head audited: 3ca08cfbda23f3f186027df7990238624ed9b127 (independent session)

Repo FChecklist/corporate-luckydraw, PR 36 (WO-13), branch fix/decision-ld-copy-legal-2026-12-23.
Base feat/luckydraw-on-engine-2026-10-31 at 5a2326fcd97d001d9c0d1babcbd1aa57fd802e33 (confirmed with gh).
Head confirmed with `gh pr view 36 --json headRefOid` and in the fresh clone. 4 commits, 34 files, +201 / -93. PR timeline: 4 "committed" events, no force-push.
Read-only audit: nothing pushed, merged, commented, deployed or edited in the repository. The owner's mobile number is never printed in this file.

## Findings

### Critical
None.

### Major
None.

### Medium

M1. The real owner mobile number is committed in the new test file.
- apps/web/test/wo13-copy-legal-1-7-2.test.ts:67 (footer regex: the full number plus a 5-digit prefix) and :78 (the wa.me link with the number).
- 2 new full occurrences and 1 new wa.me URL in a file that did not exist on the base.
- The work-order hard rule says never commit a phone number (fixtures only obviously fake numbers), and D-16 A is about fewer copies of personal details in code.
- No new exposure: the same number is already in 20 files on the head, including apps/web/test/owner-whatsapp.test.ts (6 times, unchanged).
- Simple follow-up: read the number from contact.html in the test, or match any `wa.me/` link and any 10-digit run in a footer.

M2. Owner question Q5 undercounts where the number still is.
- The PR body names the index hero and the help dialog (plus the contact page and Terms 7.1).
- The head also keeps the number, unchanged from the base, in:
  - apps/web/tools/brochure-print.html (the brochure print page; apps/web/public/brochure.pdf was not opened),
  - apps/web/tools/make_site.py (source of the index hero),
  - tools/legal/terms.frag.html, privacy.frag.html, legal-position.frag.html (drafted, not served),
  - vendor/game-core/packages/wording/src/documents.ts (vendored legal text),
  - packages/billing/src/index.ts, config/company.example.json, apps/edge/wrangler.toml, pages/wrangler.toml (the seller line used for invoices, COMPANY_JSON).
- Not a defect in the built scope (task 6 is "Footer without the mobile", and that is done). The owner should see the full list before answering Q5.

### Minor

m1. Terms 7.1 markup changed (apps/web/public/terms.html, section `grievance-officer`).
- The visible words are the same; the number is now wrapped in the WhatsApp link.
- It is legal text outside clauses 2.1 / 3.1 / 3.2 named by task 1. The reason given is real: apps/web/test/owner-whatsapp.test.ts requires every page that shows the number to link it, and terms.html and contact.html only passed on the base because of the footer link.
- Verdict on the WhatsApp link (point c), see the section below.

m2. The new console sentence is the builder's own wording.
- apps/web/public/zc.js:259: "After payment you can run a rehearsal: up to 10 people, no prizes." replaces "Try it first: up to 10 people, no prizes."
- No exact owner wording exists for this line (D-05 A only says rehearsals only after payment). It is true to the code (apps/edge/src/rehearsal.ts:65 and :90, 402 not-paid). Under the "do not invent wording" rule it could have been listed as NEEDS-OWNER-WORDS. Low risk.

m3. Terms text changed, Terms version date not changed.
- Terms 2.1 lost a stated limit; `TERMS_VERSION` and the page line "Version 2026-11-01" stay. The builder raises it as Q2. Owner question, recorded here so it is not lost.

m4. REG-S0499 is FIX only for the partner terms.
- Terms 2.3 ("Credit instead of a refund"), the cancel and credit e-mails and the help texts do not carry the fixed sentence (builder Q3). The tracker row covers all sites, so this PR alone cannot close it.

m5. The page generator is out of step with the committed pages (already so on the base).
- `python -I apps/web/tools/make_site.py` in the fresh clone rewrites 5 pages: index.html, pricing.html, helpdesk.html, partner.html, signin.html (11 insertions, 8 deletions). On index.html it would drop "See all sizes" and turn "Participant" back into "Player".
- The same 5-file drift appears on the base, byte for byte in the stat, so PR 36 did not cause it. It is a trap for the next person who runs the generator.

m6. tools/make-legal-pages.mjs cannot be rebuilt.
- Lines 3-4: it prints a refusal and exits 1 (disabled since Bingo 1.4.0). Its output is not what is served.
- Its untouched lines still say "erased", "players" and "Tick" (old, not served, not in this work order).

m7. "Demo" wording left in the console.
- apps/web/public/zc.js:375: "A demo is already a practice game, so a rehearsal is not part of it." Only the heading changed. D-05 A also retires the "Demo" label; this belongs to other D-05 rows, not to WO-13.

m8. Tests are text checks on static files.
- That fits a copy-only change. The "true in the code" test (wo13 test lines 31-36) matches source strings in worker.ts, it does not run the publish path; it also passes on the base.

m9. CHANGELOG names decisions D-02, D-05, D-06, D-12, D-16; the work-order row lists D-02, D-06, D-07, D-12, D-14. Both sets are answered A; record-keeping only.

## Checks asked for

(a) Exact sentences and truth to the code
- Terms 2.1 (terms.html, section `payments-what`): `<p>Free up to 10 people.</p>` exactly once. Old sentence gone. No other "demo", "free" or "rehearsal" sentence in the Terms main text.
- True to the code: packages/beacon/src/config.ts:116 `DEMO_CAP = 10`; apps/edge/src/worker.ts:2095 a game with cap <= DEMO_CAP is free at publish, not tied to DEMO_GAME. The old sentence was untrue: worker.ts:1576-1579 counts per day, per account and per network address (`DEMO_PER_DAY = 3`, worker.ts:232).
- Refund sentence: "A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full." Byte-exact, once each in apps/web/public/partner-terms.html and tools/make-legal-pages.mjs:124 (and once in the test constant).
- All 14 list lines of the served partner terms equal the lines in the builder file.

(b) Terms 3.1 to 3.3 and the Email ID path
- Untouched. Word diff of terms.html shows only: 2.1, the 7.1 link, the footer, the version line.
- No change in config.ts, draw.ts, worker.ts. zc.js step 1 (Email ID text) unchanged.
- The DRAFT is only in the PR body. No "DRAFT" in terms.html.
- The builder's reason is right: config.ts:287-289 accepts idKind "email", so 3.1 / 3.2 / 3.3 are not true for such a game.

(c) The mobile number (counts and file names only)
- Base: 104 occurrences in 40 files; 40 wa.me links. Head: 38 occurrences in 20 files; 19 wa.me links.
- Removed (3 occurrences and 1 link each): apps/web/tools/site_shell.py, apps/edge/src/site-shell.gen.ts, and the footers of 21 pages: 404, about, brochure, dpa, guide, helpdesk, how-it-works, legal-position, legal, offline, organizer-guide, partner-terms, partner, pricing, privacy, refund-policy, signin, subprocessors, trust, plus contact and terms (footer part).
- index.html 6 to 3 (footer gone, hero stays). contact.html 4 to 3. terms.html 4 to 3.
- Added: apps/web/test/wo13-copy-legal-1-7-2.test.ts 0 to 2 (M1).
- Unchanged holders: see M2, plus apps/web/public/guide.js (help dialog), 5 older test files.
- No footer on the head holds the number or a wa.me link (checked by the count script and by the new test).
- WhatsApp link, plain answer: a wa.me link carries the number in the URL and in the aria-label, so one visible number becomes three copies on that page.
  - On contact.html this is acceptable: that page is the contact card, the number was already visible there, and the owner order of 4 Nov asks that a shown number opens WhatsApp. Rating: OK.
  - On Terms 7.1 the number was already visible on the base. The link does not show it to anyone new, but Terms 7.1 is not the contact card. If the rule is read strictly ("only in the contact card"), 7.1 should lose the number or point to the contact page; that is a legal-text change for the owner (it is the Grievance Officer contact). Rating: Minor, needs the owner's answer (part of Q5).

(d) Generated pages
- tools/make-legal-pages.mjs is disabled (m6); nothing is generated from it.
- The real generator is apps/web/tools/make_site.py with site_shell.py. Rebuilt in the fresh clone: all footers and apps/edge/src/site-shell.gen.ts come out identical to the committed files. The only differences are the 5-file drift of m5, the same on the base.

(e) "Rehearsal" vs "Try it first"
- No "Try it first" in any served or source file on the head. Left only in tests, CHANGELOG, KNOWLEDGE and a code comment in vendor/game-core/packages/core/src/modes.ts:31 (vendored, not shown to anyone).
- zc.js has `<h3>Rehearsal</h3>` twice (lines 375, 376) and the new step 2 sentence once.

(f) Version 1.7.2
- version.json 1.7.2, date 2026-12-23. package.json 1.7.2. CHANGELOG "## 1.7.2 - 23 Dec 2026" with the point_ids and "Not merged and not deployed". releases.json first entry 1.7.2, 2026-12-23, commit "unverified" (same form as 1.7.1, 1.7.0, 1.6.11). docs/KNOWLEDGE.md header 1.7.2. Footer of every page and site-shell.gen.ts: "Version 1.7.2, released 23 Dec 2026".
- Service worker: apps/web/public/zsw.js `cb-game-v42` (was v41); only one place holds the name. zc.js and offline.html are in its file list, so the bump is needed.
- Not deployed: nothing in the diff touches deploy files.

(g) Payment, prices, switches, secrets, personal data
- No file under pay routes, pricing, brand.ts, wrangler.toml, workflows or config in the diff. TERMS_VERSION, PAY_VIA_CONSOLE, TEST_MODE, DEMO_GAME, CLAIM_HOLD and the rest unchanged.
- E-mail addresses: 0 new distinct addresses (the one product address appears on 52 added and 51 removed lines; the extra one is a test assertion).
- Phone numbers: 0 other 10 to 13 digit runs added; the owner number added 2 times in the test (M1).
- No secret, no tick box, no Accept button, no "Rs", no "USD", no street or city in added lines.
- Existing tests: only apps/web/test/no-we-wording-1-6-3.test.ts changed, and it was widened (one more file), not weakened.

(h) Tests
- Run by this audit, on the fresh clone, with local bun 1.3.14, no install, invoked from outside the clone:
  - Head: wo13-copy-legal-1-7-2.test.ts and no-we-wording-1-6-3.test.ts: 8 pass, 0 fail.
  - Head, with games-standard-1-6-0, owner-whatsapp, cups-same-amounts and mark139 added: 85 pass, 0 fail, 6 files.
  - Base files (5a2326f) with the two head test files: 7 fail, 1 pass. The one pass is the DEMO_CAP code-fact test. This matches the builder's "7 of 8".
- Read from CI, not run by this audit: run 51386328762 on the exact head, event pull_request. typecheck: success. each-file: success, "186 files, 2452 pass, 0 fail, 0 file(s) failed"; it lists wo13-copy-legal (7 pass) and no-we-wording (1 pass).
- The base branch has no branch protection, so no check is marked required; both checks that exist are green.
- The builder's partner-laptop run (235 ran, 228 pass) was not repeated; CI covers the 7 that could not load there.

(i) Commit trailer
- All four commits (f171751, 9b47a6c, 168a52e, 3ca08cf) end with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Confirmed.

## Point table

| point_id | builder outcome | verdict | reason |
|---|---|---|---|
| AUD-LKD-03 | NEEDS-OWNER-WORDS | NEEDS OWNER | Terms 3.1-3.3 untouched; DRAFT only in the PR body; code does allow Email ID (config.ts:287-289) |
| AUD-LKD-04 | FIX | CONFIRMED | 2.1 is exactly "Free up to 10 people."; true at worker.ts:2095; test fails on base, passes on head |
| AUD-LKD-07 | FIX | CONFIRMED | Fixed sentence byte-exact in partner-terms.html and the builder file; test fails on base |
| REG-S0499 | FIX | CONFIRMED (partner terms only) | "does not give refunds" gone; other Lucky Draw refund texts wait for Q3 (m4) |
| P1-LD-WORDS | FIX | CONFIRMED | No we/our/us in make-legal-pages.mjs; widened test fails on base, passes on head |
| REG-S0941 | ALREADY-OK | CONFIRMED | games-standard G-10 and cups-same-amounts pass on head; live not checked |
| REG-S1142 | ALREADY-OK | CONFIRMED | Same tests; price code not in the diff; live not checked |
| REG-S1000 | FIX | CONFIRMED | No "Try it first" in zc.js; new sentence is builder wording, true to rehearsal.ts (m2) |
| REG-S1360 | FIX | CONFIRMED | 0 footers with the number or a wa.me link; generator and gen.ts match; test fails on base |
| REG-S1740 | OWNER-DECISION | NEEDS OWNER | Q3 is a real scope choice |
| P1-REFUND-8 | OWNER-DECISION | NEEDS OWNER | Same as Q3 |
| P1-REFUND-ONE | OWNER-DECISION | NEEDS OWNER | Same as Q3 |
| REG-S0444 | OWNER-DECISION | NEEDS OWNER | Wording pass is not in the WO-13 tasks; Q4 |
| REG-S0455 | OWNER-DECISION | NEEDS OWNER | Same as Q4 |
| REG-S1355 | OWNER-DECISION | NEEDS OWNER | Same as Q4 |
| REG-S0494 | CANNOT | CONFIRMED | Task 5 depends on WO-06 (home /terms), as the work-order row itself says |
| REG-S0907 | CANNOT | CONFIRMED | Same |

## Not verified
- The live site, live prices and live /api/console/capabilities (nothing is deployed; no live read was made).
- No real browser run; the console screen and the pages were read as files only.
- apps/web/public/brochure.pdf was not opened (binary); whether it shows the number is not checked.
- The full test suite was not run by this audit; the 186-file result is read from CI run 51386328762.
- The builder's partner-laptop run was not repeated.
- The builder's count of "about 176" blunt-word hits (Q4) was not recounted.
- The private 21 Dec audit text for LKD-03 / 04 / 07 was not read; the tracker rows and the code places were used instead.

## Delta audit on 0a69b3f5
DELTA AUDIT: PASS 0a69b3f5c21a89c3728469bfb62c3dfe9840cba8
Head audited: 0a69b3f5c21a89c3728469bfb62c3dfe9840cba8 (independent session; delta from 3ca08cfbda23f3f186027df7990238624ed9b127 only)

Head confirmed with `gh pr view 36 --json headRefOid` and in the clone. GitHub compare 3ca08cfb...0a69b3f5: ahead 1, behind 0, one commit whose parent is 3ca08cfb (no force-push; PR timeline shows 5 "committed" events). One file changed: apps/web/test/wo13-copy-legal-1-7-2.test.ts, +6 -4. No other file changed.

1. Content of the test file (counts only)
- Owner mobile number: 0. Its first 5 digits: 0. Its last 5 digits: 0. Any run of 5 or more digits: 0.
- wa.me URL with a number: 0 (the file only has the pattern `wa\.me\/` and `\d{10,}`).
- E-mail addresses: 1 line, the product contact address in the assertion that the footer still shows it. It was there on 3ca08cfb too (1 line) and is not part of this delta. So the delta adds 0 addresses; the file is not at zero. It is the public product address that every page footer shows, not a personal one. Stated plainly so the count is not read as 0.
- Medium M1 of the first audit is fixed.

2. The test still bites
- Run by this audit (local bun 1.3.14, no install, invoked from outside the clone):
  - New head: 7 pass, 0 fail.
  - Base files 5a2326f (the old 1.7.1 files) with the new test file: 6 fail, 1 pass. The pass is the DEMO_CAP code-fact test, as before. Both REG-S1360 tests fail on the base with the new number-free patterns, so the looser patterns still catch a footer number and a contact page without the link.
  - This matches the builder's partner-laptop figures. No mutated copy was needed.
- Read from CI, not run here: run 51389803995 on the exact head: typecheck pass, each-file pass ("186 files, 2452 pass, 0 fail"; wo13-copy-legal 7 pass).
- Note (not a finding): the footer check now fails on any run of 10 or more digits in a footer, not only the owner number. That is stricter, and it passes on the head.

3. Commit trailer
- 0a69b3f5 ends with `Co-Authored-By: Claude Sonnet 5.5 <[the Claude noreply address]>`. Confirmed.

4. Rest of the first audit
- Unchanged: no served file, code, version file, CHANGELOG or record moved in this delta, so every other finding and the point table stand as written. M2 and the nine Minor notes are still open as described (owner questions and follow-ups, none blocking).
- Counts after the delta: Critical 0, Major 0, Medium 1 (M2), Minor 9.

Not verified in the delta: the live site; the full suite locally (read from CI); the partner-laptop run was not repeated.
