# Builder work orders from the owner's "A for all" (23 Dec 2026)

Source: decision pack D-02 to D-26 (plus D-27, D-29, D-30 listed only). 215 noted rows = 290 DECISION rows minus D-01 (73, done in tracker) and D-28 (2, parked). 49 work orders, one branch and ONE pull request each, in `work-orders-2026-12-23.csv`. Every order: independent audit on the exact head, merge only on the owner's answer, nothing deployed, no live switch flipped, no secret, wording rules kept, three products only.
Missing input: `audit-reports/PHASE1-WAVE2-2026-12-23/builds/STATUS.md` is not on disk. Merge state comes from the brief (tambola 7c936a3f with PRs 85 and 86 open, bingo d15de92b, luckydraw 5a2326fc) and the build-results notes (console PR 37 and 38, rajatsir PR 28, DPDP PR 60, PROJEXA PR 527, home PR 29 and PRs 30/31).

## Waves
- **Wave 1 (5 orders):** WO-01 registry rules and fixed sentences (TEXT, M). WO-02 home copy on the PR 31 line (TEXT, M). WO-03 console copy (TEXT, M). WO-04 IT Services refund page (LEGAL, S). WO-05 Bingo claim-hold readers fix, switch off (CODE, S). All five can run in parallel. They are in different repos and use the sentences the pack fixes word for word.
- **Wave 2 (15 orders):** WO-06 home one legal document. WO-07 console pay audit fixes and D-10 tests. WO-08 console bridge invite limits. WO-09 console consent record. WO-10 Housie copy and legal. WO-11 Housie privacy. WO-12 Bingo copy and legal. WO-13 Lucky Draw copy and legal. WO-14 Bingo privacy. WO-15 Bingo US clean-up. WO-16 Moneypenny invoice and GST line. WO-17 Lucky Draw privacy. WO-18 Moneypenny chat v1. WO-19 rajatsir legal and content. WO-20 IT Services money fixes.
- **Wave 3 (29 orders):**
  - Owner-gated prepare-only orders: WO-21, WO-22, WO-27, WO-30, WO-33, WO-34, WO-35.
  - Removal of the games' own checkout: WO-23, WO-24, WO-26.
  - Ties: WO-25.
  - rajatsir payment and form: WO-28.
  - Bridge re-vendor into the three games: WO-29, WO-31, WO-32.
  - Chat embeds: WO-36 to WO-41.
  - Other-repo D-02 fixes, behind the games in scope order: WO-42 to WO-49.

## Parallel sets
- Any orders in different repos can run at the same time. Inside one repo, run them in order:
  - console: WO-03, then WO-07, WO-08 and WO-09 (WO-08 only touches packages/bridge, so it can run alongside the other two), then WO-27 and WO-33.
  - Housie: wait for PR 85 and PR 86 to be answered. Then WO-10 and WO-11 can run together (pages vs lifecycle and winners code). Then WO-22, WO-24 and WO-25, then WO-34.
  - Bingo: WO-05, then WO-12 and WO-15 together, then WO-14, then WO-21 and WO-23.
  - Lucky Draw: WO-13, then WO-17, then WO-26. All on base feat/luckydraw-on-engine-2026-10-31.
  - home: WO-02, then WO-06.
- Wave 2 parallel set A (no shared files): WO-06, WO-07, WO-10, WO-12, WO-13, WO-16, WO-18, WO-19, WO-20. Set B, after the order ahead of each in its repo: WO-08, WO-09, WO-11, WO-14, WO-15, WO-17.
- Paired landings:
  - WO-16 and WO-20 carry the two sides of XCH-01 and should land together.
  - WO-36 to WO-41 wait for WO-18 and the owner's go to deploy it.
  - WO-29, WO-31 and WO-32 wait for WO-08.

## Shared wording: what lands first
1. WO-01 records each fixed sentence once:
   - the D-06 refund sentence;
   - "Free up to 10 people" (D-05);
   - the D-15 retention table and the word "auto-deleted";
   - "GST is not applicable" (D-18);
   - the D-12 word list.
2. WO-06 publishes the one legal document (D-14 and D-19) at home /terms. Game legal-link changes in WO-10, WO-12 and WO-13 must not be deployed until /terms is live, or the links break.
3. The same refund sentence goes into WO-02, WO-03, WO-04, WO-06, WO-10, WO-12, WO-13, WO-19, WO-42, WO-43 and WO-49. It also replaces the old line kept in home PRs 30/31: WO-02 is based on the PR 31 head.

## Conflicts found
1. **D-06 vs home PR 30/31:** live home 2.6.6 sits on unmerged PRs 30/31 with the old refund wording. WO-02 must branch from the PR 31 head, not home-bar-qa, and replace that line with the D-06 sentence.
2. **D-06 vs D-10:** D-10 keeps "a second real payment becomes a spare pack, never refused, no refunds" (S1367, S0534). D-06 says "a wrong or double charge is refunded in full". Row S0499 also asks for "promise no money back". The owner needs to say whether a double charge is a spare pack or a refund.
3. **D-24 vs the 23 Dec consent sentences:** no conflict in substance. The kept console line ("By continuing, you agree to ...", PR 37) has no box and no Accept button. WO-09 adds only the server record (version, sha256, time) and must not change that sentence. Any pre-ticked box still in code is removed.
4. **D-25 vs the Housie join flow:** the engine default is verify "mobile". WO-11 changes it to ID only. That also conflicts with:
   - D-15 row S0291 ("winners kept 365 days: name, mobile, e-mail if any"). Under D-25 a winner record holds the ID only.
   - the "Who can play" panel line "IDs recommended but optional" (S1322).
   - the older note that the Bingo report holds names and mobiles.
5. **D-22 vs the harness:** p100/run.ts:288-291 prints TIES FAIL ("no tie happened") when no shared row exists. That is the normal result under "next", which is now the default. The script also always exits 0 (run.ts:389). The tie check must assert the "next" rule, and a red check must fail the job. Bingo row S1450 (one winner per line, keep live settle) is recorded as kept for Phase 1. A applies to Housie code only until the owner says otherwise.
6. **D-19 vs the "India only as a place" wording rule:** the seat is "New Delhi, India". This is the owner's explicit A for the legal seat and is treated as the one allowed exception.
7. **D-07 wording:** row S0532 says "See more sizes" but A says "See all sizes". All orders use "See all sizes". The "old 8-pack" rows (S0941, S1142) carry the same numbers as the 3 Dec table. What changes is the layout (three cups plus "See all sizes") and the festive banner, not the prices.
8. **D-03 rules:** MC6 fills prices from the one price list, while MC7 says the chat never promises a price. WO-18 lets the chat quote the list and never promise anything.
9. **D-05 demo rules:** rows S1372 to S1374 describe a "Demo" label and three demo games a day. A removes the label and the separate demo offer. Whether the daily cap code stays is not stated, so WO-01 records it for the auditor.

## OWNER-GO (no builder deploys or switches these)
- D-04 payments on, after OA-01 and OA-02. Rows S0227, S0233, S0234, S0357, S0951 and S1129 (the paying-open home wording ships with the switch). Prepare-only: WO-33, WO-34, WO-35.
- D-13 claim pause on: Housie now, Bingo after WO-05 passes. Rows S0310, S0324, S1233, S1640. Prepare-only: WO-05, WO-22.
- D-20 console hand-off on, with the signing key the owner sets. Prepare-only: WO-27.
- D-26 Bingo wait rules on and invite cap 4. Prepare-only: WO-21.
- D-29 API Hub deploy and Partner Circle parked: rows S1022, P1-MNP-APIHUB.
- D-30 keep the workers.dev address: rows S1224, P1-CF-403. Record only, no change.
- Also owner-only:
  - D-08 switching off the old Housie webhook after the paid test (P1-RZP-LEGACY).
  - D-21 switching on Razorpay international (S0536).
  - D-16 switching on the second mail route (WO-30 prepares it).
  - D-11 the Rajat Sir booking mail switch, which needs the owner's Cloudflare sign-in (P1-RJS-P9, inside WO-28).
  - Refreshing the live exchange rate.

## NEEDS-OWNER-WORDS
1. A refund sentence for products that are not games. "Stays with the game" does not fit IT Services, Rajat Sir, Townhall, voter list or Vastu Draw (WO-04, WO-19, WO-42, WO-43, WO-49).
2. The three sentences where we/our is still allowed (D-12). The pack does not list them.
3. The report-mail promise wording for the link and its timing (D-09, WO-11 and WO-14).
4. The ID-only line for the "Who can play" panel (D-25, WO-10).
5. The invite mail limit number (D-23, WO-08).
6. One contact address per product, including the DPDP address choice (D-16: P1-CONTACT, P1-DPDP-P7). Builders take the address values from the owner and never invent them.
7. Bingo US replacement examples for Diwali (D-21, WO-15).
8. The Bengali, Odia and Assamese text and the WhatsApp "ready" line for Rajat Sir (D-11, WO-28).
9. Any sentence in the one legal document with no approved source text (WO-06).
10. The start value for the Bingo wait rules at go time (WO-21).

## Noted rows NOT covered by any work order (18 of 215)
| point_id | decision | reason |
|---|---|---|
| REG-S0227, REG-S0233, REG-S0234, REG-S0357, REG-S0951 | D-04 | Switch rows. They close at the owner's go after OA-01. |
| REG-S1129 | D-04 | Paying-open home wording ships only with the switch. It is written at go time. |
| REG-S0310, REG-S0324, REG-S1233, REG-S1640 | D-13 | Switch-on and the live hold record. OWNER-GO (prepare work is in WO-05 and WO-22). |
| P1-RZP-LEGACY | D-08 | Live webhook switch-off after the paid test. Owner. |
| REG-S0536 | D-21 | RAZORPAY_INTERNATIONAL is a live switch. Owner. |
| REG-S1154, P1-CF-STRAY | D-27 | Handled separately (stale pull requests and the stray-projects list). |
| REG-S1022, P1-MNP-APIHUB | D-29 | Handled separately (API Hub deploy is owner go). |
| REG-S1224, P1-CF-403 | D-30 | Handled separately (keep the backup address, record only). |

197 of 215 rows are covered by at least one work order. No work order builds anything for Tic Tac Toe, Snakes and Ladders or Luck by Chance. No work order touches corporate-game-core.
