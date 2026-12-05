# Lucky Draw 1.6.4 builder record (6 Dec 2026)

Repo FChecklist/corporate-luckydraw, branch `feat/ld-164-legal-third-person` from `11cf5c0` (PR #19 merge). Head `5f7ae0f93cc84d118e4113e003f01f20fcffd555`.

## What changed
- `tools/legal/terms.frag.html`, `privacy.frag.html`, `refund-policy.frag.html`: all we/our/us removed (legal-position had none). 0 hits left.
- Terms 20.2 seat: "seated in India ... courts in India" -> "seated in New Delhi, India ... courts at New Delhi, India" (matches served terms.html 1.5 and owner ruling 3 Dec). Only place New Delhi appears in fragments.
- Guard test `apps/web/test/no-we-wording-1-6-3.test.ts` covers `tools/legal/*.frag.html` (asserts 4 files).
- Version 1.6.4: version.json, package.json, releases.json, CHANGELOG, KNOWLEDGE, 24 page footers, site-shell.gen.ts. Builder script still disabled; no served page regenerated.

## 10 most changed sentences (before -> after)
| # | File | Before | After |
|---|---|---|---|
| 1 | terms | We make software. We do not run the games. The organizer does. | IT Services makes the software. IT Services does not run the games; the organizer does. |
| 2 | terms | Players pay us nothing. We do not hold, take or give any money or prize. | Players pay IT Services nothing. IT Services does not hold, take or give any money or prize. |
| 3 | terms 1.1 | "IT Services", "we", "us": IT SERVICES BY RAJAT AGARWAL ... | "IT Services": IT SERVICES BY RAJAT AGARWAL ... |
| 4 | terms 2.1 | We are a software business. We license the Software ... We do not organize ... and we are not a party | IT Services is a software business. IT Services licenses the Software ... does not organize ... and is not a party |
| 5 | terms 11.2 | We erase Participant Personal Data from our systems within twenty-four (24) hours | IT Services erases Participant Personal Data from its systems within twenty-four (24) hours |
| 6 | terms 12.2 | If we learn that a Participant is under 18, we remove that person from the Game and erase their data. | If IT Services learns that a Participant is under 18, IT Services removes that person from the Game and erases their data. |
| 7 | terms 20.2 | ... sole arbitrator ..., seated in India, in English. Subject to this, the courts in India have exclusive jurisdiction. | ... seated in New Delhi, India, in English. Subject to this, the courts at New Delhi, India have exclusive jurisdiction. |
| 8 | refund 7 | If a paid game cannot run because of a fault in our software, we move it free of charge to a new date. If we cannot provide the game at all within the 365 days, we refund the amount paid. | If a paid game cannot run because of a fault in the Corporate Lucky Draw software, the game is moved free of charge to a new date. If the game cannot be provided at all within the 365 days, the amount paid is refunded. |
| 9 | refund 3 / 5 | Once the payment is made, we do not give a refund ... We e-mail the Organizer before it lapses. | Once the payment is made, no refund is given ... The Organizer receives an e-mail before it lapses. |
| 10 | privacy rights | A player can ... ask what we hold about them, ask us to correct it or delete it ... We answer within 7 days. | A player can ... ask what is held about them, ask for it to be corrected or deleted ... A reply is given within 7 days. |

Unchanged: "within 365 days of payment", seller line, Grievance Officer name/e-mail/phone, 48h/30d timings, prices.

## Tests (partner, C:\work\g3\bld-ld164, bun install --frozen-lockfile, one file each)
- no-we-wording-1-6-3: 1 pass. Falsified: appended "we refund" to refund-policy.frag -> 1 fail `refund-policy.frag.html:14:we`; reverted -> 1 pass.
- apps/edge/test/legal: 3 pass. version-stamp 4, version-standard 3, releases 2, cache-versioning 3: all pass.
- customer-text-1-6-0: 1 fail (brochure-pdf.sha256 != sha of brochure-print.html). Pre-existing: base 11cf5c0 has the same mismatch; apps/web/tools untouched. Not fixed (out of scope).

Not done: deploy, merge.

## Fix round 1 (M1), 6 Dec 2026
Commit 2001d33d28fd7b844e69b9b4defa2e743a07f1d2 on PR #20 (feat/ld-164-legal-third-person). Version stays 1.6.4. Only apps/web/test/no-address.test.ts changed; clause 20.2 keeps "New Delhi".
- Why the served terms.html passed: the test strips one exact sentence (SEAT, "The seat of the arbitration is New Delhi, India. The courts at New Delhi, India have exclusive jurisdiction.") from apps/web/public/terms.html only, before the ban check.
- Fix: the same mechanism, one more exact sentence (FRAG_SEAT, "seated in New Delhi, India, in English. Subject to this, the courts at New Delhi, India have exclusive jurisdiction.") stripped from tools/legal/terms.frag.html only. Nothing is loosened globally.
- New test: FRAG_SEAT appears exactly once in the fragment, inside 20.2; FRAG_SEAT in privacy.frag.html or in terms.html is caught; a second "New Delhi" added to the fragment is caught.
- Falsify on partner: "New Delhi" appended to privacy.frag.html -> 4 pass 1 fail (hit tools/legal/privacy.frag.html); reverted -> 5 pass 0 fail, git status clean.
- Partner C:\work\g3\bld-ld164-r1 (clone via proxy, bun install --frozen-lockfile, 17 packages), one file at a time, all 0 fail: no-address 5, no-we-wording-1-6-3 1, legal 3, terms 13, privacy-line 7, releases 2, version-stamp 4, version-standard 3, cache-versioning 3, brand-site 33, owner-claims 21, seo 24, cups-same-amounts 11.
- Only remaining failure: customer-text-1-6-0 "brochure.pdf was made from exactly that file" (12 pass 1 fail), identical on 11cf5c0 (12 pass 1 fail, same test).
