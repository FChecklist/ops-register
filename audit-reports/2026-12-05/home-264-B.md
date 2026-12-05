# Audit B (Haiku closed checks, partner laptop): Home 2.6.4, head ce27a94d1419db72887c079ac64fd09ee0c922a4

Source: fresh clone of FChecklist/corporate-home on the partner laptop (C:\work\g3\aud-home264-B\repo), detached checkout of the full head sha. Base: live 2.6.3 bbdc2108a11f7058865a92940a913a868ab1feac. Setup also ran `npm ci`, `npx playwright install chromium` and `npm run build` (needed by tests/run.mjs, which reports "No built site" otherwise). Logs are in C:\work\g3\aud-home264-B\logs\.

| step | command | expected | actual | PASS/FAIL/NEEDS-BOSS |
|---|---|---|---|---|
| 1 | git rev-parse HEAD | ce27a94d1419db72887c079ac64fd09ee0c922a4 | ce27a94d1419db72887c079ac64fd09ee0c922a4 | PASS |
| 2 | git merge-base --is-ancestor bbdc2108... HEAD | exit 0 | exit 0 | PASS |
| 3 | node -e "...package.json version" | 2.6.4 | 2.6.4 | PASS |
| 4 | git grep -F refund sentence | >= 1 line (terms.html) | 4 lines; terms.html:38 contains the sentence (CHANGELOG.md, docs/KNOWLEDGE.md and tests/refund-words.mjs also match) | PASS |
| 5 | git grep -i "games credit" / "within 365 days of payment" in *.html, llms.txt | 0 lines | 0 lines (git grep exit 1) | PASS |
| 6 | git grep -i Ghaziabad/Indirapuram/201014/Uttar Pradesh/Shipra in *.html | 0 lines | 0 lines (git grep exit 1) | PASS |
| 7 | node tests/run.mjs (after npm run build) | 0 failed | 31 cases, 3039 checks, 0 failed (exit 0) | PASS |
| 8 | node tests/language.mjs | 0 failed | 104 checks, 0 failed (exit 0) | PASS |
| 9 | node tests/refund-words.mjs | 6/6 | 6 checks passed (exit 0) | PASS |
| 10 | node tests/visible-games.mjs; node tests/apex-redirect.mjs | 0 failed each | both exit 0 | PASS |
| 11 | git status --porcelain | only tests/last-run.json changed | " M tests/last-run.json" only | PASS |

Notes: T20 and T31 (the audit A failures) pass in tests/run.mjs on this head. Step 7 needed a build first; this is a setup step, not a code change.

AUDIT: PASS Head audited: ce27a94d1419db72887c079ac64fd09ee0c922a4
