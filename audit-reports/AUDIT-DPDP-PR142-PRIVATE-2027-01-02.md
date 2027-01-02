# Independent audit: veridian-dpdp PR #142 (version 0.11.1)

- Date: 2 Jan 2027
- Head audited: `f661ff778f45aabe483f7c29fd27fb2d22b45fd3`
- Base: `main` at `9af12156b6a4f09d37bb50b9d2a6779db4f9a5cd` (equal to the merge base)
- Change ID: CHG-DPDP-20270102-WORDING
- Read-only: no merge, push or deploy.

## Verdict: PASS

No real defect found in the PR.

## Checks

| Check | Result | Evidence |
|---|---|---|
| Head SHA | OK | PR head equals the SHA above |
| CI on the head | OK | Both check runs succeeded on this SHA: typecheck/lint/test/build/bundle key scan, and Playwright e2e (mock mode) |
| Merges cleanly | OK | `git merge-tree` rc 0; GitHub MERGEABLE / CLEAN; remote `main` still at the base |
| Startup Coach / IT Services removed from footers | OK | Removed from generated pages, the three landings, legal page footers, offline page and llms-full.txt. No "Startup Coach" link is left on any public page |
| Sales Partner / partner firm invitations removed from public pages | OK | Removed from headers, home page and 404. No public page links to `/partner/` (only `/partner/` and `/partner/terms/` link to each other, plus the signed-in app) |
| "Add DPDP to your existing practice" | OK | Home page, three places, same destination `/dpdp-firm/` |
| Legal page bodies unchanged | OK | Every hunk in Terms, Privacy, Refund, Contact, Disclaimer, Pricing, Delivery, Sub-processors and Partner terms is in the header or footer only |
| Sign-in, payment, app behaviour | OK | No change to components, api, database or Edge Functions. Non-test source changes are copy/footer libraries and the health version string |
| Links and layout | OK (static) | No new link added, only removals. The footer card now holds the two Payments lines; existing CSS covers it. Not rendered in a browser by this audit |
| Header/footer consistency | OK | Same footer text on every changed page; tests and `check-public-surface.mjs` pin it and passed in CI |
| Version 0.11.1 | OK | package.json, version.json, health route, footers, changelogs, KNOWLEDGE-MAP. Live site still serves 0.11.0 |

## Notes for the owner (outside this PR's changes, not defects)

1. After sign-in, the app still shows "Become a Sales Partner" on the open-account screen (`dpdp-app/src/components/Screens.tsx`, about line 411), "Become a Partner" for organisation visitors (about line 325), and Sales Partner entries in the top bar and Share box. The PR leaves the app unchanged on purpose.
2. `/partner/` and `/partner/terms/` are still live, indexable, and listed in the sitemap, llms.txt and llms-full.txt. A search visitor can still reach "Become a Sales Partner".
3. "IT Services by Rajat Agarwal" is still visible in the legal page bodies and in the "The seller" section of `/about/`, and in the hidden JSON-LD `legalName` on the generated pages. Removing it would be a legal wording change.
4. Harmless unused CSS remains (`.nav-partner`, `.uf-links`, `.footer-company a`).

## Not done

- No local build or test run (low memory); relied on CI for the exact head.
- No browser or phone-width rendering.
- `tests.csv` and other registry files were not written (read-only audit).
