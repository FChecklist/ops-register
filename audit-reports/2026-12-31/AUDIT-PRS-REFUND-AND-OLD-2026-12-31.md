# Independent audit: refund sentence and older open pull requests (31 Dec 2026)

Read-only. No merge, deploy, live write, e-mail, payment or product-repo change. No local build or test run: CI results are as GitHub reported them. All eleven heads matched the heads given. Live pages were read with plain GET requests.

## Verdicts

| Pull request | Head | CI | Verdict |
|---|---|---|---|
| townhall-records 71 | e74c083 | green | PASS as a source change. Do not deploy the website from its base branch (finding 1) |
| townhall-records 58 | 91255dc | green | PASS, with conditions before deploy or opening payments (finding 4) |
| townhall-records 61 (after 58) | e9f2bbc | green | **FAIL** (findings 1 and 2) |
| townhall-records 63 | 1dfce2c | green | PASS, with follow-up (finding 5) |
| voter-list 56 | 6f6c1c4 | green | PASS (finding 3 is for the owner) |
| itservices-site 35 | 1b0a162 | green | PASS, with conditions before deploy (findings 3 and 6) |
| corporate-home 65 | e3715f1 | required green; information-only outside-links job fails | PASS |
| corporate-console 83 (on 82) | 8ae960a | green | PASS |
| corporate-bingo 84 | 6bc466b | green | PASS |
| corporate-bingo 72 | 848ee70 | green | **FAIL** (finding 7) |
| corporate-tambola 130 | 7a271cd | green | PASS |

## Findings

1. **Major. TownHall website changes sit on a line that is not the live one.** home.townhall-records.com reads 0.8.6; the base branch `townhall-items-2026-11-02` has website 0.8.0. The live website was released from `fix/townhall-085`.
   - Scenario A: 61 and 71 are merged and reported done. The live Terms still show only "A wrong or double charge is refunded in full." and the live prices do not change.
   - Scenario B: the website is deployed from this branch. The 0.8.1 to 0.8.6 work (logo, tagline, newer home and pricing content) is replaced by 0.8.0 pages.
   - Test merges of these heads into the live line conflict (61 includes `site/index.html` and `site/pricing.html`). Port the website parts onto the live line. 63's website sentence is already live; only its app part is new.
2. **Major (61). The public price page offers prices the app does not charge.** It lists each further meeting at US$10 and each further election at US$20. The app in 58 charges the full US$59 or US$69 for every event; its own note says the upgrade and further-event prices are not charged anywhere. Scenario: once payments open, a returning association expects US$10 and is asked for US$59. Nothing can be bought today.
3. **Major, owner decision (71, 56, 35). The sentence is a promise that only the games flow carries out.** Games paid through the console return Moneypenny Credits, valid 365 days from the day of the return, which matches the sentence. TownHall, Voter List and other IT Services orders have no step that returns credits on cancellation. Scenario: a TownHall organiser cancels a paid meeting before voting opens; the event is marked Cancelled and no credit appears until a person issues it. Voter List has no price set and no order cancellation. Before payments open on these, add the step or a written manual procedure. Some TownHall internal documents still say there are no refunds; align them.
4. **Major condition (58).** The app price (US$59 / US$69) differs from the live website (bundles at US$67 / US$97). Deploy the app price and the website price together, and update the payment service's price records to the same amounts. The app cannot yet sell the US$10 / US$20 further-event prices. 58 has no conflict with anything newer on its base: the diff is price changes only.
5. **Minor (63).** The new Terms clause says that in very small votes the totals can show how a home voted. Several app screens still say nobody can see how a flat voted. These screens were already there; align them in a follow-up. Version 2026-12-29.1 and consent recording work: the server requires the current version at the points where it asks for consent, and earlier acceptances stay recorded with their version.
6. **Minor to Major (35).**
   - The refund page becomes version 3.2 but still says "Effective 29 October 2026"; Terms section 5 changes while its version line stays 3.0. Set both at deploy.
   - Section 2.5, which this pull request rewrites, still says "You are e-mailed before it lapses". No such reminder was found for IT Services or Moneypenny (games that keep their own credit do send one). This sentence was there before; confirm or remove it.
   - Older games credit held inside a game (not through the console) counts 365 days from the payment, not from cancellation.
7. **Minor (72). The conflict resolution brought back a removed paragraph.** `KNOWLEDGE.md` on master no longer has the "Version 1.13.1" paragraph (replaced on 29 Dec). "Both kept" puts it back above 1.13.7, so the "read this first" file starts with 1.13.1 as if current. Delete that one paragraph; keep the central theme line.

## Refund sentence, wording

- Same words on all three, with "event" (TownHall) or "order" (Voter List, IT Services). Spelling is "canceled" on US-wording pages (Voter List, TownHall HOA Terms) and "cancelled" elsewhere. If the owner wants letter-for-letter identity, choose one spelling.
- No other legal page in these three repositories was found that says the opposite after these changes. The TownHall app Terms have no payment clause.
- Voter List Terms version `terms-2026-12-31-1` matches between the page and `src/records.ts`, and a test ties them. The live page is 2026-12-29-2, as the base. Earlier confirmations keep their recorded version.

## Other checks

- corporate-home 65, corporate-console 83: name text only; the live home service worker still shows the old name.
- corporate-bingo 84, corporate-tambola 130: only the untrue sentence is removed from the legal source; no other copy found in either repository's code.
- corporate-console 82 (under 83) was passed earlier at daf587d, still its head.

## Merge order

1. voter-list 56, itservices-site 35, corporate-home 65, corporate-bingo 84, corporate-tambola 130: independent.
2. corporate-console 82, then retarget 83 and merge.
3. TownHall: 71, 63, 58. After the first, each later one conflicts in `CHANGELOG.md`; merging the base in makes a new head, which needs a delta check. Hold 61 until reworked on the live website line.
4. corporate-bingo 72 after the fix.
5. When deploying, release the refund sentence on all three sites together; TownHall needs the live-line port first.

## Not checked

Local tests or builds, signed-in flows, payment settings held in hosting dashboards, real phones.
