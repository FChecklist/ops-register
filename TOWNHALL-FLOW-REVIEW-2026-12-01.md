# Townhall Records: review of the four-product flow, 1 Dec 2026

Owner's rule (1 Dec): four independent products (Voter List, Attendance, Meetings, Elections). Each works online or offline, with or without paper. An organizer may start with any one and add any or all of the others. It has to be logical.

Method: code read only, from each repository's default branch. Nothing was run, and live sites were not rechecked.

## Correction, 1 Dec evening: five repositories, and an earlier full product
The first review covered three of the five repositories (townhall-records, voter-list, attendance). `meeting` and `election` exist but hold only a README (initial commit, 28 Nov): the code was never moved into them.

townhall-records `apps/` holds the earlier combined Meetings and Elections product: screens for setup, check-in, voting online and on paper, result, report and verification, built and tested locally by 27 Oct. Its own status file says: not deployed, never run on the real Cloudflare runtime, real phones untested, payments in test mode, paper ticks typed by an officer, Hindi unread by a native reader, not lawyer-reviewed. It uses flat number and passcode, not e-mail ID, and is one combined product, not four independent ones. Its tests were part of the 824 passing on 1 Dec.

The recommendation below to keep the app inside voter-list is withdrawn; see the walk-through section that follows.

## Walk-through of the earlier app, 1 Dec evening (townhall-records ac1edc8, test mode, local, made-up people)
Typecheck clean; 824 tests pass, 0 fail. Independent headless run on the partner laptop; screenshots there.

| Item | Result |
|---|---|
| Voter list alone | Worked (typed by hand; PDF upload not tried) |
| Attendance alone | Worked |
| Meeting alone | Worked |
| Election alone | Worked (secret ballot, count, result) |
| Online / without paper | Worked |
| With paper | Worked in the election, ticks typed by an officer |
| No internet | Failed: only a message; nothing can proceed |
| Proper sign-in | Failed: e-mail code (no mail service connected) or flat number plus officer code |
| Signatures | Partly: record digitally signed; officer signatures only on printed lines |

Faults seen: stray "null" in the paper ballot area; closed meeting still says "starts in 13 days" if started early; public page 65 entries vs verify 64; meeting time shown in the browser's time zone; zero-vote question shows "Did not pass"; agenda form turns into "Edit point 1"; one-tap link needs a reload on an open sign-in page; the paper-issued list is lost on reload.
Not tried: PDF upload, two-phone check-in, real payment, real phones and cameras, postpone/cancel, privacy forms, e-mailed report.
US note: the app's own prices are USD 5 and USD 15, not the new website's suggested prices, and it is still worded with "flat".

**Recommendation now:** keep this app (townhall-records `apps/`) for Meetings and Elections, because it can be finished on screen and the voter-list line's elections cannot. This replaces the earlier recommendation.

## Result (four-product line): the rule is not met yet

| Start with | Add Voter List | Add Attendance | Add Meetings | Add Elections |
|---|---|---|---|---|
| Voter List | - | Partly | Works in code, switched off | Partly |
| Attendance | Missing | - | Missing | Missing |
| Meetings | Cannot start alone | Partly | - | Cannot start alone |
| Elections | Cannot start alone | Partly | Cannot start alone | - |

| Product | Online | No internet | With paper | Without paper |
|---|---|---|---|---|
| Voter List | Yes | No | Partly | Yes |
| Attendance | Yes | No | Partly | Yes |
| Meetings | Yes, in code | No | Partly | Partly |
| Elections | Server yes, voter screens missing | No | Partly | Not from screens yet |

## Faults, most severe first
1. Elections cannot be finished on screen: nominations, online voting and challenges have no page (voter-list `public/assets/election.js` about line 613).
2. Switching on the separate Attendance service would break the Meetings and Elections pages (voter-list `handler.ts` about lines 66 and 266). Keep that switch off.
3. The home page promises working without internet; it is not built.
4. Meetings and Elections cannot be a first product: both need a Voter List.
5. Two different Meetings and Elections applications exist (townhall-records `apps/` and voter-list). The page prices match the first; the newer work is in the second.
6. An organizer who starts with Attendance cannot turn that list into a Voter List.
7. The hand-over from Voter List to Attendance has no button.
8. Attendance upload skips a person without an e-mail ID.
9. No single sign-in and no separate addresses yet.
10. The page names four products but its header says "Meetings and elections" and only two have prices.

## Proposed flow
"Start anywhere. Give your people list once. Add any other product with one button. Nothing is typed twice."

1. Owner decisions (below).
2. Correct the page wording about working without internet; keep the separate Attendance switch off.
3. One shared people list, marked "uploaded, not verified" or "final Voter List".
4. Meetings and Elections can start from a spreadsheet.
5. Buttons "Add Voter List / Attendance / Meetings / Elections" that carry the list and keep past records.
6. Fix the page breakage, then connect the separate Attendance with a session picker.
7. Build the missing election voter screens.
8. Paper: printable sign-in sheet, ballot and count sheet; people without e-mail.
9. One sign-in and one dashboard.
10. Working without internet, if wanted.

## Owner decisions
- Which Meetings and Elections application stays. Recommended (after the walk-through): the earlier app in townhall-records `apps/`.
- What "offline" means: people in a room with the organizer's device online, or no internet at all.
- Price of Voter List and Attendance (money decision).

## Not verified
Live sites beyond the owner's screenshot; no tests or screens run; whether members have a working screen for online meeting votes; whether a linked separate attendance session is checked against the same list; the page's claims about rule sets.
