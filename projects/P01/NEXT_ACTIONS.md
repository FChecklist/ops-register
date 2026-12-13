# P01 next actions

1. Find the cause of the three failed scheduled runs (10 Dec 2026). Read only; send nothing. Owner: builder session. Evidence: the run log, the fix commit.
2. Finish the brand-sync design and test the migration on a local copy. Do not apply it to any live database. Owner: builder session.
3. Owner: say yes or no to the migration apply (live database write).
4. Owner: confirm DAILY_MKTG as the project code and the group domain list.
5. Record a checklist row update for each change (Gate R).

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P01-A: GET the live version of dailymarketingactivities.pages.dev (version.json returned nothing today); CHANGELOG 0.4.0 says not deployed; correct whichever record is wrong. Builder.
- P01-B: root cause of the three failed scheduled runs of 10 Dec (read the run logs; send nothing). Builder.
- P01-C: owner: approve the brand-sync migration and sender access.
