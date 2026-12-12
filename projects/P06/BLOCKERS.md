# P06 blockers and owner items

| # | Item | Type |
|---|---|---|
| 1 | Rotate the Townhall payment key hash that sits in a **public** repo. Steps to be written by a session; rotation by owner. | OWNER-NEEDED (secret rotation) |
| 2 | Full test suite for site 0.8.0 has not been run | Open (builder) |
| 3 | Masking branch tests for officials' names | Open (builder); owner asked to mask (plan section 25) |
| 4 | Plain-text Townhall mail accepted for this release (owner) | Recorded; no mail sent by a session |
| 5 | Meetings and elections: not built, no DNS | Later (not in release 1) |
| 6 | Other owner items in the 100-step count (29) | OWNER-NEEDED; list not in this repo |
| 7 | Repo default branch recorded as a dated feature branch name | UNKNOWN; check |

## Owner one-line asks from the flowchart gaps (12 Dec 2026)
- T20: switch payments on in test mode, then make one real low-value payment. (OWNER)
- R23: decide the merge of the release branch into the default branch (default is townhall-items-2026-11-02). (OWNER)
- R25: name the person and tool for error and uptime watch. (OWNER)
- T02 / T06: decide when the console sign-in link appears. (OWNER)
- T11: confirm the meetings and elections launch date (not in release 1). (OWNER)
- T17: approve a browser walk of voting after release 1. (OWNER)
- T24: approve the cancellation wording. (OWNER)
- T30: decide the retention period. (OWNER)
- R13: confirm which commit the second audit must pass. (OWNER)
- T03: confirm the two visitor routes for release 1. (OWNER)
- T28: accept the webhook rate-limit exception, or ask for a limit. (OWNER)
- Payment SQL docs/payments/0013_townhall_site.sql still has the old USD 5 and 15 labels. Applying it changes live payment rows: OWNER only, not run. (12 Dec 2026)
- OWNER (before public go-live): switch Turnstile on. Add TURNSTILE_SITE_KEY and TURNSTILE_SECRET to the production environment of each project that needs them. Until both are set, the release keeps the live rule (no check). DEC-P06-010, 12 Dec 2026.
