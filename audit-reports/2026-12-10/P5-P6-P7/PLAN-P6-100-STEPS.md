# PLAN P6 Townhall (townhall-records.com), 100 steps. Record AUD-P6-2026-12-10-PLAN. Code TOWNHALL (needs confirmation).
Same rules as P5: RAM check first, heavy tests on GitHub Actions, no duplicate hosts or repos, no live money, owner yes for live-changing items.

## Phase A: reconcile records (steps 1-15)
1. Live GET /version.json for voterlist., voter-list., attendance., hoa., rwa. and townhall-records.com; record with time.
2. Resolve the voter-list hyphen conflict (registry live vs CL-TOWNHALL-03 "NOT LIVE"): DNS and Pages domain check.
3. Resolve attendance: registry 0.20.1 live vs CL-TOWNHALL-04 "not deployed".
4. Correct CL-TOWNHALL-01 to the live voter-list version.
5. Correct CL-TOWNHALL-07 to the live hoa version (0.8.0 per registry, CL says 0.4.0).
6. Check townhall-records default branch (townhall-items-2026-11-02); record that main is not the release branch.
7. Read VERSIONS.csv rows for voter-list (two rows at 0.27.2) and dedupe by appended correction.
8. Read releases.csv for 3-4 Dec Townhall deploys; confirm deploy and rollback ids.
9. Confirm voter-list 0.27.2 rollback bf7270de and 6e6... rollback in releases.csv; mark unverified if missing.
10. Confirm hoa 0.8.0 deploy record exists.
11. Record meetings and elections as NOT LIVE in the registry with reason (empty repo).
12. Confirm PROJECTS.json lists townhall-records repos and live URLs.
13. Confirm attendance repo default branch is main and PR 20 merged.
14. Confirm voter-list default branch main and PR 35 (139 mark) merged.
15. Commit reconcile as one docs PR on a branch.

## Phase B: code audit end to end (steps 16-45)
16. voter-list: route list and auth per route (requireAuth on every API route).
17. voter-list: input audit: registration number mandatory (page and API) per 0.27.x.
18. voter-list: logic audit: publish, sign, election steps (CL-TOWNHALL-02).
19. voter-list: output audit: status codes and error messages (no "We could not" wording per rule).
20. voter-list: code audit for secrets; confirm none in repo.
21. voter-list: 139 mark on static page (CL-TOWNHALL-11): GET first 3,000 characters.
22. attendance: route list and auth; /attend/<id> opens page (fix 0.20.1).
23. attendance: input audit on attendance mark.
24. attendance: logic audit on duplicate marking.
25. attendance: 139 mark check.
26. hoa site: links to four products valid (CL-TOWNHALL-07).
27. hoa site: US wording rules applied.
28. rwa: Maharashtra, Karnataka, Delhi pages exist and link correctly.
29. Townhall app (apps/api 0.3.2): time zone before times, X8 footer, no-address test.
30. Townhall app: "I agree to these terms" checkbox found (CL-TOWNHALL-09): record as owner-rule conflict.
31. Townhall app: "We could not..." messages list.
32. Townhall app: "Rs" fallbacks list.
33. Townhall app: Hindi keys present where needed.
34. Payment key_hash in public repo (CL-TOWNHALL-10): find file and line, no value copied.
35. Payment: confirm payment OFF on every Townhall product.
36. Output audit: 404 and 500 pages on each host.
37. Security: check each host for a public admin route without auth.
38. Meetings repo: confirm empty; list what must be built (no build without owner yes).
39. Elections repo: confirm empty; note elections code inside voter-list 0.26.x dark.
40. Elections: decide with owner whether code moves out of voter-list (no duplication).
41. Logic: election and voter-list shared data stays on one database.
42. Output: CHANGELOG for each product says live status (CL-TOWNHALL-12).
43. Records: voter-list CHANGELOG "not deployed" lines corrected.
44. Records: townhall-records CHANGELOG 0.4.0 "not deployed" corrected.
45. Records: 0.3.3 date fix.

## Phase C: fixes, each as branch, PR, two audits, rollback id first (steps 46-75)
46. Remove payment key_hash from public files (branch, test that scan finds none).
47. Rotate the payment key with owner yes (live money: owner needed; record rotation).
48. Confirm payment OFF after rotation; record.
49. Remove "I agree" checkbox in Townhall app (owner rule: no agree boxes): branch and test.
50. Audit A and B on the checkbox PR, rollback id, deploy on 2 PASS.
51. Attendance: 139 mark static (if missing), branch, audit, deploy.
52. Townhall app 0.3.2: create Cloudflare Pages project only if none exists (reuse check first).
53. Townhall app: deploy after audit only; live check.
54. voter-list: CHANGELOG notes match live (CL-TOWNHALL-12).
55. voter-list hyphen host: fix DNS or Pages domain only with owner yes (DNS change is external).
56. Triage voter-list 1 open PR; keep or close.
57. Triage hoa, rwa open PRs (2 on townhall-records).
58. Townhall: default branch decision with owner (ask before changing).
59. Meetings: owner decision build or park (no build without yes).
60. Elections: owner decision build or park.
61. Remove stale "not deployed" wording from all Townhall records.
62. Check attendance open issue (1) and close if stale.
63. voter-list issue (1) triage.
64. 139 mark on all Townhall pages: test with a planted Latin-only page (must fail).
65. Add check to CI so a page without the mark fails (GitHub Actions).
66. Run CI for each Townhall repo; record run ids in tests.csv.
67. Record every fix in releases.csv with rollback id.
68. Update PROJECTS.json townhall entries (status stays needs_confirmation until owner confirms).
69. Confirm no new Cloudflare resources created without reuse check.
70. Check D1 access rules for voter data; no personal data in public repo.
71. Confirm voter-list uses the one shared D1 database.
72. Confirm Moneypenny chat mount plan (P12 dependency) recorded, not built.
73. Confirm no link from Townhall to a retired game page.
74. Stop and check RAM before the next phase.
75. Write the fix list with owner-needed items separated.

## Phase D: verification and closure (steps 76-100)
76. Live GET of each Townhall host: HTTP 200 and expected version.
77. Live GET of hyphen and dot hosts after DNS decision.
78. 139 mark on each live page.
79. Owner walk 1: voter-list create list, upload, publish, sign, election (owner needed; test list deleted after).
80. Owner walk 2: attendance mark on a phone.
81. Owner walk 3: hoa site on a phone (US wording).
82. Owner walk 4: rwa site (India wording).
83. OnePlus: check each Townhall page at phone width; record.
84. Laptop: no heavy suites; use GitHub Actions.
85. tests.csv rows for every CI run.
86. Checklist points YES only with evidence and file path.
87. Triple-sync: VERSIONS.csv, version-history.csv, each CHANGELOG match.
88. Secret scan of all public Townhall repos (names only).
89. Check every public repo for personal data.
90. Confirm the four products link back to the hoa site.
91. Check footer X8 rule on every page.
92. Check no "erase" or banned wording in app.
93. Confirm no agree box anywhere (grep for checkbox in agree context).
94. Confirm payment OFF on all hosts.
95. Write P6 status table: done, in progress, pending, owner-needed.
96. Handout entry with ids.
97. Progress line to owner.
98. Re-check RAM; release locks.
99. Confirm meetings and elections decision recorded.
100. Mark P6 complete only if every Proven item has evidence.
