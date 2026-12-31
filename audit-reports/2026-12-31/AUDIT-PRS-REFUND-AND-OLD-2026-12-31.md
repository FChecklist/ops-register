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
   - The refund page becomes version 3.2 but still says "Effective 29 October 2026"; Terms section 5 changes while its version line and date stay as before (Version 1.1; an earlier copy of this report said 3.0, which is the Shipping page's number). Fixed at 155dc4d, see the re-audit below.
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

## Re-audit, later on 31 Dec 2026

These replace the verdicts above for the same pull requests. Checks had finished on each head.

| Pull request | Head | CI | Verdict |
|---|---|---|---|
| corporate-bingo 72 | 4c93eb4 | green | PASS. The only change from master is the central theme line; the "1.13.1" paragraph is gone (finding 7 closed) |
| townhall-records 73 (new, into `fix/townhall-085`) | 64ec005 | green | PASS |
| itservices-site 35 | 155dc4d | required jobs green; base-proof and mutation jobs skipped | PASS, with one condition before deploy |

- **townhall-records 73.** The base is the line the live website (0.8.6) came from. Compared with the live Terms pages, apart from the host's e-mail masking and script line, the only difference is the new sentence in clause 10. The generator `scripts/make-site.ts` carries the same words. No other refund wording on the website says otherwise. It closes finding 1 for the refund sentence. Before release, give the website a new version number (`site/version.json` still reads 0.8.6). Finding 3 (no step returns credits yet) still applies.
- **townhall-records 71** is no longer needed for the live website. Its base branch still must not be used to deploy the website.
- **itservices-site 35, effective date.** Fixed: the refund page reads Version 3.2 and Terms Version 1.2, both effective 31 December 2026, and a test checks them. If the deploy is on a later day, change the date. The Shipping page is unchanged.
- **itservices-site 35, section 2.5.** "You are e-mailed before it lapses." is still there and still has no backing code that was found for IT Services orders or Moneypenny credits (IT Services site, Moneypenny and console sources searched; only a game's own held credit has reminders). Remove the sentence or add the reminder before deploy. It is live already, so merging does not make it worse.
- **townhall-records 61** was not re-audited and stays FAIL.

## Privacy sentence on the country-code lookup (31 Dec 2026)

Sentence checked: the browser may ask Cloudflare which country its address is in, to pre-select the code beside a mobile number box; "this service does not store or log the answer, and the code can be changed." Read-only, from the code; not tried in a browser.

| Pull request | Head | CI | Verdict |
|---|---|---|---|
| corporate-home 66 | 2863d56 | required green; information-only outside-links job fails | PASS |
| voter-list 57 (after 55) | d4b6533 | green | PASS, with one condition |
| townhall-records 72 (after 70) | d2eafb3 | green | **FAIL** |
| rajatsir-site 60 (after 59) | c36e56a | master-compare and mutation skipped, test green | PASS |

- **townhall-records 72: the app stores the answer on the visitor's device.** The app's service worker (`apps/api/public/sw.js`, registered on every app page) saves a copy of every successful same-origin GET whose path does not start with `/api/` (only `/release.json` is also left out). The lookup address `/cdn-cgi/trace` is such a request, so once the worker controls the page the whole answer, which includes the network address and browser type as well as the country, is written to the browser's cache storage and kept. Nothing is sent to the server, but "does not store" is not true. Fix: add `/cdn-cgi/` to the paths the worker skips and change the cache name so old copies are removed; or reword the sentence. The fix belongs in the same release as the phone field (70).
- **voter-list 57.** True to the code; no service worker. The Terms text changes but the version label stays as on its base (`terms-2026-12-29-2`), and confirmations record that label. 56 introduces `terms-2026-12-31-1` without this sentence. Release 56 and 57 together, or give 57 a new version label. No text conflict between 56 and 57.
- **rajatsir-site 60.** True to the code: the guess is not saved; only a code the visitor picks is kept in the form draft on the device. No statement on the notice contradicts it. Version date moved to 2026-12-31.
- **corporate-home 66.** Lucky Draw does the lookup today, and its service worker keeps only listed files, so nothing is saved. Housie and Bingo pages currently pre-select from the device's time zone or the game's setting; their open phone-field pull requests add the lookup. "May ask" covers both. No statement on the terms or privacy page contradicts it; the visit and security records of country come from the server's own reading, not from this lookup.
- **All four:** in the three stacked ones the base branch has moved since the branch was cut; GitHub shows them mergeable. The sentence is only true of TownHall, Voter List and Rajat Sir once the phone-field pull request under it is released.
- **Order:** corporate-home 66 any time; 55 then 57; 59 then 60; 69, 70, then 72 after its fix.

## Re-audit of the privacy sentence (31 Dec 2026)

| Pull request | Head | CI | Verdict |
|---|---|---|---|
| townhall-records 72 | bf9d13b | green | PASS |
| voter-list 57 | 4769913 | green | PASS, with one condition |

- **townhall-records 72.** The service worker now leaves every `/cdn-cgi/` address to the network and never saves it. The cache name is `townhall-shell-v2`, so the new worker deletes the old cache, with any saved lookup answer, when it takes over on the visitor's next visit. A new test covers both and ran in CI. Release it together with the phone field (70). This closes the earlier FAIL.
- **voter-list 57.** The page and `src/records.ts` both read `terms-2026-12-31-1`, which closes the earlier point that new text kept the old label. But 56 uses the same label for a different text: 56 has the new refund sentence without the privacy sentence, 57 the privacy sentence with the old refund line. The two merge without conflict and the combined page holds both sentences. Condition: release 56 and 57 together. If they are released at different times, the second needs its own label (for example `terms-2026-12-31-2`), or confirmations cannot show which text was accepted.
