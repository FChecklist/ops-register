# P06 decision pack (17 Dec 2026, builder pass): masking, 139 mark, price

Status: for the owner and PM. No live change made. Code PRs are open, not merged.

## 1. Masking (T18, DEC-P06-001): branch ci/townhall-suite-e0522e8 (head bada419)
- Full suite run locally: 1414 pass, 1 fail, 1415 tests.
- The one failure is "embedded verifier bundle is current with the source": the same stale-bundle defect fixed on the default branch by rebuilding with bun 1.4.4 (townhall-records#33, merged). It is not a masking defect, but this branch does not have that fix.
- Masking call sites found (read-only): officials' names on the public GET (handler.ts:158 maskName), holder added (handler.ts:256, 413, 895), role appointed (238, 840), attendance marked (988-989), report recipients masked by maskEmail (1116). Masked name and masked e-mail are stored in the people table (handler.ts:56).
- Not verified: the live public routes (public GET, report HTML, attendance, check-in, erase) were NOT run against a deployed or local worker in this pass. The privacy page was not compared with the live routes. Checking those needs a running worker; not done.
- Open privacy concern (from code read, not from a test): attendance stores docLast4 (handler.ts:988) and the report keeps a document-type field. The privacy page must say this; the owner must decide whether last 4 digits are kept.

## 2. 139 mark in e-mail (owner rule 2 Dec 2026)
- Before: NOT FOUND. All outbound mail goes through sendMail (apps/api/src/core.ts:125); none of the four callers added the mark.
- Fix: PR https://github.com/FChecklist/townhall-records/pull/35 puts the Devanagari mark १३९ as the first line of every body in sendMail, with apps/api/test/mail-139.test.ts (4 pass; a planted removal fails it).
- Decision for owner: plain text cannot carry the HTML attributes lang="hi" and class="notranslate" that GATES rule 7 names. The PR uses the Devanagari first line only. Confirm this is acceptable for plain-text mail (DEC-OWN-005 accepts plain-text mail for this release).

## 3. Price (DEC-OWN-005 and R26): NOT CHANGED, the ruling is unclear
- DEC-OWN-005 says "Townhall price is $19". The flowchart R26 says owner ruling (b) USD 19, code is USD 19. Neither matches the code today.
- Code (packages/engine/src/pricing.ts): USD 5 per meeting, USD 15 per election; Rs 499 and Rs 1,499 for India.
- Public copy has several price families, not one:
  - Attendance and voter list: $19 (site/attendance.html, site/voter-list.html).
  - Meetings: $39 (site/meetings.html). Elections: $59 (site/elections.html).
  - All four together: $99 (site/pricing.html).
  - Over 1,000 homes tiers: $38, $78, $118, $198 (pricing and product pages).
- The ruling does not say which of these $19 applies to. Changing the code to 19 would make it match only attendance and voter list, not meetings or elections. A single change would also break the public pages.
- Owner decides: (a) which product or products are $19; (b) whether the code should be 19 for meetings and elections (K8 in KNOWN_ISSUES reads it that way); (c) whether the public pricing page stays as it is.
- No code or public copy changed for price in this pass.
