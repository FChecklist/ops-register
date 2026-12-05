# Lucky Draw 1.6.4 independent audit A (6 Dec 2026)

Auditor: Sonnet, medium, independent (did not build). Repo FChecklist/corporate-luckydraw, PR #20, head 5f7ae0f93cc84d118e4113e003f01f20fcffd555, base 11cf5c0 (ancestor confirmed). Worktree C:\ct\aud-ld164-a. Partner run: C:\work\g3\aud-ld164-A (git bundle via scp, `bun install --frozen-lockfile`, 17 packages), one test file at a time.

## Findings
| ID | Sev | Finding |
|---|---|---|
| M1 | Medium | `apps/web/test/no-address.test.ts` is a NEW failure: 4/4 pass on 11cf5c0, 3 pass 1 fail on head. Hit: `tools/legal/terms.frag.html`. The test scans `tools/legal` and allows the city only in the exact served wording ("The seat of the arbitration is New Delhi, India. The courts at New Delhi, India have exclusive...") in terms.html. The fragment's new 20.2 ("seated in New Delhi, India ... the courts at New Delhi, India") does not match it, so the guard fails. The builder's claim that only the brochure hash test fails is untrue: the builder did not run this file. Fix: use the served terms.html sentence word for word in the fragment, or widen the allow-list on purpose and test it. |
| L1 | Low | The passive voice drops the actor in a few duties: refund 7 and 8 ("the amount paid is refunded"), privacy rights ("A reply is given within 7 days"), privacy/terms grievance ("acknowledged ... resolved"). The duty and the time limit are kept, and the seller is named elsewhere in each text. The meaning stays the same, but naming IT Services would read more plainly. |
| L2 | Low | Privacy, processors: "Corporate Lucky Draw never sees or stores card details" was "We" (IT Services). It is now a promise about the product, not the business. The meaning is the same in practice. |
| L3 | Low | Privacy: "Players are never sent e-mail" and "Personal data is never sold" are written without an actor, so they read wider than "We never ...". They are more favourable to the user, not less. |

## (1) Meaning check, every changed sentence
| # | File / clause | Before | After | Same meaning? |
|---|---|---|---|---|
| 1 | terms In short 1 | We make software. We do not run the games. The organizer does. | IT Services makes the software. IT Services does not run the games; the organizer does. | Yes |
| 2 | terms In short 2 | Players pay us nothing. We do not hold, take or give any money or prize. | Players pay IT Services nothing. IT Services does not hold... | Yes |
| 3 | terms In short 4 | We do not check mobile numbers. | IT Services does not check mobile numbers. | Yes |
| 4 | terms In short 9 | Questions: our Grievance Officer, ... We reply within 30 days. | Questions: the Grievance Officer, ..., who replies within 30 days. | Yes (30 days kept) |
| 5 | terms 1.1 | "IT Services", "we", "us": IT SERVICES BY RAJAT AGARWAL... | "IT Services": IT SERVICES BY RAJAT AGARWAL... | Yes. No "we/us" left (0 hits), so the defined terms are not needed. Seller identity unchanged. |
| 6 | terms 2.1 | We are a software business. We license... We do not organize... we are not a party | IT Services is / licenses / does not organize / is not a party | Yes |
| 7 | terms 2.2 | We do not offer, operate... | IT Services does not offer, operate... | Yes |
| 8 | terms 4.1 | payable through our payment service | payable through the payment service of IT Services | Yes |
| 9 | terms 4.2 | after we publish a notice. We issue an invoice... give us the certificate | after IT Services publishes...; IT Services issues...; give IT Services the certificate | Yes |
| 10 | terms 5.1, 5.2 | We do not collect / hold, pay... | IT Services does not collect / hold, pay... | Yes |
| 11 | terms 7 tail | We may suspend or end any Game... | IT Services may suspend... | Yes |
| 12 | terms 8.2, 8.3 | We are not the payer...; We recommend non-cash gifts | IT Services is not...; IT Services recommends | Yes |
| 13 | terms 11.2 | We erase Participant Personal Data from our systems within 24 hours | IT Services erases ... from its systems within 24 hours | Yes |
| 14 | terms 11.3(b),(d) | as stated in our Privacy Policy; directs us to retain | the Privacy Policy; directs IT Services to retain | Yes |
| 15 | terms 11.4 | We do not verify... | IT Services does not verify... | Yes |
| 16 | terms 11.5 | We ask a Participant only for what...; We do not sell data... | A Participant is asked only for...; IT Services does not sell data... | Yes |
| 17 | terms 11.6 | Until then we apply the same standards | IT Services applies | Yes |
| 18 | terms 11.7 | We act within 30 days | IT Services acts within 30 days | Yes |
| 19 | terms 11.8 | We will notify the Organizer... | IT Services will notify... | Yes |
| 20 | terms 11.9 | We use infrastructure...; in our Privacy Policy | IT Services uses...; in the Privacy Policy | Yes |
| 21 | terms 12.2 | We do not knowingly collect...; If we learn ... we remove ... erase; We do not track | IT Services does not / learns / removes / erases / does not track | Yes (children rules intact) |
| 22 | terms 13.1, 13.3 | correction ... by us; not our responsibility | by IT Services; not the responsibility of IT Services | Yes |
| 23 | terms 14 heading | Our limited role as intermediary | The limited role of IT Services as intermediary | Yes |
| 24 | terms 16.1 | We are not responsible for prize handover... | IT Services is not responsible... | Yes (liability cap 16.2 untouched) |
| 25 | terms 17 | We acknowledge a grievance within 48 hours and resolve it within 30 days | A grievance is acknowledged within 48 hours and resolved within 30 days | Yes (L1). Contacts unchanged. |
| 26 | terms 18.3 | If we publish a new version | If IT Services publishes | Yes |
| 27 | terms 19 | We may change...; We may suspend | IT Services may change / suspend | Yes |
| 28 | terms 20.2 | seated in India...; the courts in India | seated in New Delhi, India...; the courts at New Delhi, India | Same as the served terms.html and the owner's 3 Dec ruling. The wording breaks the no-address guard (M1). |
| 29 | terms 21 | without our consent | without the consent of IT Services | Yes |
| 30 | privacy Who is responsible | For the organizer's own account... we decide. | IT Services by Rajat Agarwal decides. | Yes |
| 31 | privacy heading | What we collect | What Corporate Lucky Draw collects | Yes |
| 32 | privacy visitors | If GPC/DNT, we only count the visit | the visit is only counted | Yes |
| 33 | privacy heading | What we do not do | What Corporate Lucky Draw does not do | Yes |
| 34 | privacy list | We never e-mail players / We do not sell personal data and we run no advertising trackers / We do not show players' names... / We do not use players' details to train an AI | Players are never sent e-mail / Personal data is never sold, and no advertising trackers are run / ... are never shown to other players / ... are never used to train an AI | Yes, the promises are kept and read wider (L3) |
| 35 | privacy retention | How long we keep it; Our job runs at 23 hours | How long it is kept; The deletion job runs at 23 hours | Yes (24h/365d unchanged) |
| 36 | privacy Razorpay | We never see or store card details | Corporate Lucky Draw never sees or stores | Yes (L2) |
| 37 | privacy IT Services pay | for ... our accounts | the accounts of IT Services by Rajat Agarwal | Yes |
| 38 | privacy GitHub | runs our scheduled jobs | runs the service's scheduled jobs | Yes |
| 39 | privacy rights | ask what we hold, ask us to correct it or delete it... We answer within 7 days... our Grievance Officer | what is held; ask for it to be corrected or deleted; A reply is given within 7 days; the Grievance Officer | Yes (L1). The 7 days and the right to complain to the DPB are kept. |
| 40 | privacy Adults | We do not knowingly let anyone under 18 | Corporate Lucky Draw does not knowingly let... | Yes |
| 41 | privacy Grievance | We acknowledge within 48 hours and answer within 30 days | Each message is acknowledged within 48 hours and answered within 30 days | Yes. Name, e-mail and phone unchanged. |
| 42 | refund intro | We are a software company; we deliver no physical products | IT Services by Rajat Agarwal is a software business and delivers no physical products | Yes. "within 365 days of payment" unchanged. |
| 43 | refund 3 | we do not give a refund | no refund is given | Yes |
| 44 | refund 5 | We e-mail the Organizer before it lapses | The Organizer receives an e-mail before it lapses | Yes. The 365-day credit wording is unchanged. |
| 45 | refund 7 | fault in our software, we move it free...; If we cannot provide ... we refund the amount paid | fault in the Corporate Lucky Draw software, the game is moved free...; If the game cannot be provided ..., the amount paid is refunded | Yes (L1) |
| 46 | refund 8 | we refund the excess or the whole amount; We confirm in writing | the excess or the whole amount is refunded; IT Services by Rajat Agarwal confirms in writing | Yes (L1). The 7 and 5-7 working days are unchanged. |

No change to rights, duties, refund terms, 365-day credit, seller, grievance contacts, liability, data-use promises or the children/consent rules. Nothing reduces a user's rights.

## (2) Dispute clause
Served apps/web/public/terms.html: "The seat of the arbitration is New Delhi, India. The courts at New Delhi, India have exclusive..." The fragment 20.2 has the same seat and courts, so the meaning matches. In the fragments, "New Delhi" appears only in 20.2. Repo-wide, the other hits are CHANGELOG, tests and the vendor documents.ts, none of which is a served address. The phrasing differs, though, and trips the guard (M1).

## (3) Address and tone
No Ghaziabad/street/sector/pin/state in the fragments. The only place named is "India" (and New Delhi in 20.2). The tone is polite and neutral, and the rewording keeps the user-favourable promises.

## (4) We/us guard, falsified by auditor
- Appended `<p>Ours too</p>` to privacy.frag.html: 1 fail, `privacy.frag.html:43:Ours`. Reverted: pass.
- Moved legal-position.frag.html away: 1 fail, count Received 3 (expects 4). Restored; git status clean.
- Clean head: 1 pass. Fragment hit count: 0 in all 4.

## (5) Served pages and builder
The apps/web/public diff is only the footer version line on 22 pages (1.6.3 -> 1.6.4, 5 -> 6 Dec). No legal text changed on any served page. tools/make-legal-pages.mjs still runs `process.exit(1)` ("refuses to run").

## (6) Version
version.json, package.json, releases.json (1.6.4 added; 1.6.3 commit set to b08c56e), site-shell.gen.ts, KNOWLEDGE.md, CHANGELOG and all 22 footers say 1.6.4. Tests version-stamp 4, version-standard 3, releases 2 and cache-versioning 3: all pass.

## (7) Test failures, base vs head (partner, one file each, all of apps/web/test plus edge legal/terms/releases/you-voice)
| File | 11cf5c0 | head |
|---|---|---|
| customer-text-1-6-0 (brochure pdf hash) | 12 pass 1 fail | 12 pass 1 fail (same, pre-existing) |
| no-address | 4 pass | 3 pass 1 fail: NEW (M1) |
| every other apps/web/test file | - | pass |
| edge legal 3, terms 13, releases 2, you-voice 5 | - | pass |

So the claim "only the brochure hash test fails, as on base" does NOT hold.

Not done: deploy, merge, Vercel, checklist-50.csv.

AUDIT: FAIL M1 Head audited: 5f7ae0f93cc84d118e4113e003f01f20fcffd555
