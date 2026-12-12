# Attendance fix brief (P06): the 139 mark and payment wording

Scope: the attendance product, served at attendance.townhall-records.com. Its code is in the separate repo FChecklist/attendance (branch main). This brief does not change that repo; a session or the owner applies it there, with its own PR and the two audits.

Live state (13 Dec 2026, read-only): https://attendance.townhall-records.com/attendance/ returns HTTP 200 with no 139 mark. The voter-list and console hosts do carry the mark.

## 1. The 139 mark (steps 25 and 78)

Approved markup, the first child of body, exactly as in apps/api/test/mark139.test.ts (MARK):

    <div class="mark139" lang="hi" aria-hidden="true"><span>१३९</span></div>

Apply it to every page of the app:
- public/attendance/index.html
- public/attend/index.html
- any other public/*/index.html the repo serves (and public/index.html if present)

Place it immediately after the opening <body ...> tag, and only once per page.

Approved CSS: copy the two strings in the CSS array of apps/api/test/mark139.test.ts (the .mark139 rule, which starts with `.mark139{position:absolute;...`, and the `.mark139 span{...}` rule) verbatim into public/assets/app.css. Add each rule once.

Check before the PR: the same test logic (exactly one mark, first in body, the CSS rules once) must pass on the attendance pages. Then GET the live page and count the mark (it must be 1).

## 2. Payment wording (steps 35 and 94)

The attendance page's served HTML has no payment wording, and the app text is JS-rendered. The owner-approved sentence for "nothing can be bought" is on the site pricing page: "Nothing can be bought today." (site/pricing.html, the lead; DEC-P06-011 and DEC-P06-015).

Action: check the rendered attendance page (after JS) for any payment or purchase wording. If it has none, record that and change nothing. If the page mentions payment, add the sentence "Nothing can be bought today." beside it, and no other new wording.

The other app hosts already say: "Test mode: codes are shown on this page, nothing is emailed and no payment is real." (voter-list, voterlist, console). Do not change it.

## 3. Verification (for the checklist rows 25, 35, 78, 94)

- GET https://attendance.townhall-records.com/attendance/ : HTTP 200, mark count 1.
- Rendered page: payment wording recorded (none, or the sentence above).
- CI on FChecklist/attendance: the mark test passes on the new head (cite the run id).

## 4. Not in this brief

- Phone walks (steps 80, 83): owner.
- The attendance page's logic and audits (steps 22–25): builder, separate work.
