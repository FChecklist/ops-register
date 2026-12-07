# UAT bug-fix batch deploy record (7 Dec 2026), Housie 1.17.11, Bingo 1.8.5, Lucky Draw 1.6.6
Owner order 7 Dec 2026: batched bug-fix release for the three games, one release each (Housie, Bingo, Lucky Draw). No price, payment-flow or game-rule change; hide-only items stay hidden. Source: UAT-1M-2026-12-07/SUMMARY.md section 5 and results/FAIL-CLASSIFIED.csv, P1-REVIEW-2026-12-07/03-SMOKE-RESULTS.md.

| Product | Version | Audited head | PR (merge) | Deploy id | Rollback id (live before, recorded first) |
|---|---|---|---|---|---|
| Housie | 1.17.11 | efa4eb1535ad | corporate-tambola #59 (17e8b1d2) | 5958a622-82c5-49e3-94c8-15f023b2b08d | 68a39cdd-293b-4280-b862-e257bd79911e (1.17.10) |
| Bingo | 1.8.5 | c110135e8993 | corporate-bingo #24 (eccaca2f) | 71da1007-19e0-4c67-ac5b-55afd6bae724 | 1ef0bca5-6015-4de7-ab39-f06b912b7a94 (1.8.4) |
| Lucky Draw | 1.6.6 | 7a37b0395374 | corporate-luckydraw #22 (a302c17b), base branch feat/luckydraw-on-engine-2026-10-31 | 5200e4d7-5865-4c66-8afc-df946e80d326 | fb244556-156c-491f-9046-ebb4306de83c (1.6.5) |

Lucky Draw numbering: the owner's hold on the earlier 1.6.6 (6 Dec) was treated as lifted ONLY for this wording/bug-fix content, built on 1.6.5 (a893c64 / 41eb27d). No other held 1.6.6 content is in it (no 1.6.6 branch exists in the repo).

## Fixed
- Housie: /ai-prompt CSP header; F4 paid only when the server says paid:true (the info answer now carries it for the organizer side and for a Co-host; found by audit A: without the Co-host part a paid game would read payment pending); US$ in AI replies (ai-go.ts, ai-link.ts); country A1 gives INR like the console; "More about how it works" 24px; owner-visits input fits 360px; quick-setup occasions show 3 (4 hidden, hide-only).
- Bingo: /fair CSP header; US$ in ai-link.ts; retention table fits 360px; A1 already INR (pinned by a test).
- Lucky Draw: cur.js and cups.js shipped (were 404); US$ in ai-link.ts; A1 gives INR; retention table fits 360px.
- Retention table: the UAT report named apps/web/public/document.css:12, but NO built page links document.css. The first fix there did nothing (found on the replica: table still 370px). The working rule is at the end of site.css in Bingo and Lucky Draw (fixed columns, wrapping words). document.css left as at base.

## Not done, and why
- (e) Housie partner.html:83 "secure payment by Razorpay" without the payee: the owner's suggested wording ("IT Services By Rajat Agarwal's payment partner Razorpay") is not in any repo or doc. The approved footer sentence is "Paid online through Razorpay to IT Services by Rajat Agarwal." (about, contact, pricing, index, etc.). Left out of this release as instructed; proposal: use that exact sentence in partner.html and the Bingo/Lucky Draw partner pages.
- Not changed (owner question): the invoice-note sentence in packages/billing "US dollars (USD)", the owner-only price-adjust form "Dollars (USD)", docs/AI_WORK_PROMPT_ORGANIZER.md "(USD 34)", Moneypenny gamepay.js/gate.js/spend.js/invoice render, IT Services _report.js (other repos or code labels).
- Bingo claim pause (coordinator order, same as Housie): NOT switched on. STOP condition met: Bingo apps/web/public/big.js:24 and zc.js:1297 call ZG.resolveControl(cfg, messages) WITHOUT the stored holds (cf.holds / ZG.cleanHolds), so after one hold the big screen and organizer console would show other call times than the phones. Only lifecycle.ts:63 (server game log) passes storedHolds. Housie 1.17.3 had to fix its five readers before CLAIM_HOLD="1". Also there is no Bingo equivalent of the claim-hold-modes-1-17-3 guard test. Proposal: a Bingo release that passes holds in big.js and zc.js, adds that guard test and the wording, then sets CLAIM_HOLD="1" in pages/wrangler.toml.

## Audits (exact heads, each product two independent audits)
Housie efa4eb1535ad: A (Sonnet, falsification of 10 breaks, all caught) PASS, B (Haiku YES/NO) PASS; an earlier audit pair on 9a3ea16 passed and A's Co-host finding was fixed in efa4eb1.
Bingo c110135e8993: A PASS, B PASS (round 1 on cee1f95 passed; CSS rule moved after the replica test, re-audited).
Lucky Draw 7a37b0395374: A PASS, B PASS (round 1 on 89d8cf8 A FAIL: page footers still said 1.6.5, fixed in 72bf035; then the CSS move, re-audited).

## Replica re-test (partner laptop, C:\work\g3\replica, fake data only, no live access)
Housie replica at efa4eb1535ad: UAT crawl at 360px (about 2,000 Housie rows): ai-prompt C07 CSP PASS, "More about how it works" C20 PASS, owner-visits C19 PASS; the remaining FAILs are the already classified TEST BUG / EXPECTED rows. Plain GET /ai-prompt shows CSP. (The replica cannot set the country: A1 is proven by unit tests only.)
Bingo replica at c110135e8993 and Lucky Draw at 7a37b0395374 (runner rt-fix.mjs in C:\work\g3\replica-tests\uat1m): retention table no sideways scroll at 360px on 7 legal pages each (scrollWidth 360); Bingo /fair CSP+nosniff; Lucky Draw /cur.js and /cups.js 200 as JavaScript, no 404 script errors, currency switch drawn on / and /pricing. Falsifiability: the same runner FAILED on the earlier replica heads (retention 370/372px) and passed after the fix.

## Live checks (no payment, no game created)
version.json shows each new commit, dirty false; Housie / /pricing /terms /ai-prompt 200 with CSP, /api/whoami 403 on all three; Bingo /fair 200 with CSP; Lucky Draw /cur.js and /cups.js 200 application/javascript.

## Bingo facts requested (reported, nothing changed)
- Report code with names and mobiles: apps/edge/src/report-layout.ts builds the PDF in the organizer's own browser (report-browser.ts). It states it holds "the complete record of your game, including the names and mobile numbers" (lines 61-66, 144). Section "6. Everyone, with name and mobile number" (line 203-206) lists every participant sorted by seat with name and phone; winners tables also carry name and phone (types at lines 6-7, 43, 101-115). Above the people limit (d.omitPeople, line 139) the list is sent in later e-mails in parts of up to 1,500. Names and mobiles are stored encrypted (pii.ts) and deleted within 24 hours of the game; the report link (action reportlink, worker.ts:2074-2082) is gated by can(a, e).
- Winner override route: POST /api/z/:id/override (worker.ts:2093; HOST_ACTIONS contains "override"). Allowed only when can(a, e) AND (a.plat || a.kind === "master" || a.kind === "host"); a Co-host or an AI key is refused. overridePrize (winners.ts:166-181): needs round, ordinal and pattern; the prize must already have a recorded winner; the new seat must be a card that claimed this prize and not blocked (code not-a-claimant); costs 4 spend units; deletes the prize rows and inserts the new winner (or none when seat is null); writes an audit row to kv key override/<eid>/<round>/<pattern>/<ordinal>/<now> with by (role), at, from and to. It does not require a reason and does not notify players.
