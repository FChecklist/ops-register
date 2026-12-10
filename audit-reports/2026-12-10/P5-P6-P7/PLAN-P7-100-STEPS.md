# PLAN P7 DPDP (dpdp.veridian-aios.com), 100 steps. Record AUD-P7-2026-12-10-PLAN. Code VERIDIAN (needs confirmation).
Same rules: RAM check first, heavy tests on GitHub Actions, no duplicate repo, no live money, owner yes for live-changing items. Merging dpdp-app/** to main DEPLOYS AUTOMATICALLY: write the rollback id first (CL-DPDP-11).

## Phase A: reconcile records (steps 1-15)
1. Live GET /version.json and /api/status/health for dpdp.veridian-aios.com; record time and value.
2. Correct CL-DPDP-01 (says live 0.2.2, next 0.2.3) to the live value.
3. Confirm 0.2.3 deploy record in releases.csv (4 Dec) with rollback id.
4. Confirm live rollback ids 84a4c821 and 8a0f420e (CL-DPDP-11) are real and recorded.
5. Establish the source of truth: compliance-tracker dpdp-app/ (per registry).
6. Record FChecklist/veridian-dpdp as a stale copy (last commit 21 Nov).
7. Decide with owner: archive or resync veridian-dpdp (no delete without yes).
8. Confirm PROJECTS.json lists dpdp host under VERIDIAN with the correct repo.
9. Confirm VERIDIAN group code status (needs confirmation) and ask owner to confirm.
10. Read VERSIONS.csv rows for dpdp (0.2.3, 4 Dec).
11. Read version-history.csv rows for dpdp (4 rows).
12. Confirm CHANGELOG in dpdp-app matches live 0.2.3.
13. Confirm PR 2219 status (CL-DPDP-12); close if still open and stale (owner ok).
14. Count open PRs on compliance-tracker (24 per CL-DPDP-14); list the DPDP-related ones.
15. Commit reconcile as one docs PR on a branch.

## Phase B: code audit end to end (steps 16-45)
16. Route list of dpdp-app; auth check per route.
17. Input audit on every form (email, name, firm details): length and type checks.
18. Logic audit on Discover, Decide, Do flow.
19. Logic audit on the one assessment flow (CL-DPDP-10).
20. Logic audit on sign-in (no consent tick box; claim matches privacy notice).
21. Output audit: status codes on bad input and expired session.
22. Output audit: error messages use plain wording.
23. Code audit for secrets in dpdp-app (names only in report).
24. Code audit for dead code and duplicate components.
25. Check the "10 years" and "uneditable record" claim removed (CL-DPDP-04).
26. Check "Test a payment (Rs 1)" link absent (CL-DPDP-03).
27. Check footers show only live links.
28. Check legal pages: India only, rupee sign, no personal Gmail (CL-DPDP-05).
29. Grep for Ghaziabad, Shipra, Gmail, erase words across 7 static and 3 app pages.
30. Check signed-in screens: MyData.tsx, ProvePanel.tsx, guide use no "Erase" (CL-DPDP-07).
31. Check three Edge Function e-mails say "Rs" not "₹" per owner rule; record.
32. Check 139 mark static on every page and in every e-mail (CL-DPDP-08).
33. Check health route returns 200 (CL-DPDP-06).
34. Check live smoke and site health workflows pass on GitHub.
35. Moneypenny chat: confirm not mounted (CL-DPDP-09); list the mount point needed.
36. Payment: confirm no direct Razorpay code path live; payment via Moneypenny credits only.
37. Payment: confirm PAY_VIA_CONSOLE-style switch is OFF and recorded.
38. Security: check public routes for missing auth.
39. Security: check CORS and headers on app.
40. Data: confirm no personal data written to a public repo (veridian-dpdp).
41. Data: confirm D1 use is the dpdp database only (no shared tables changed).
42. Logic: check retention wording matches code (delete after 24 hours if rule applies) — record conflict if not.
43. Output: check e-mail sender domain matches dpdp host rule.
44. Output: check favicon and title per page.
45. Check no "apex" main address wording (CL-DPDP-12) in comments and drafts.

## Phase C: fixes, each as branch, PR, two audits, rollback id first (steps 46-75)
46. Fix Rs and "Erase" wording in e-mails and signed-in screens (CL-DPDP-07): failing test first.
47. Version bump and CHANGELOG plain-English comment.
48. Audit A (Sonnet, falsify) on exact head.
49. Audit B (Haiku, yes/no) on exact head.
50. Record rollback id before deploy (current 0.2.3 id in releases.csv).
51. Deploy only on two PASS; note automatic deploy on merge.
52. Live GET after deploy; record in tests.csv.
53. Moneypenny chat mount: plan on a branch, no deploy without owner yes.
54. Remove any direct Razorpay path if found (payment must go through Moneypenny).
55. Replace apex wording with dpdp host (CL-DPDP-12).
56. Close PR 2219 if stale (owner yes).
57. Add KNOWLEDGE.md in dpdp-app (CL-DPDP-14).
58. Resolve retention wording conflict (step 42) with owner.
59. Add test that checks 139 mark in e-mail templates.
60. Add test that checks no "Rs" in e-mail templates (owner rule).
61. Add test that checks no agree or accept box.
62. Run tests on GitHub Actions; record run ids.
63. Stop and check RAM.
64. veridian-dpdp copy repo: archive or resync per owner decision (no delete without yes).
65. If resync: branch, copy from dpdp-app only, audit, PR.
66. Set veridian-dpdp visibility decision with owner (public today).
67. Records: releases.csv row per deploy.
68. Records: version-history.csv row per deploy.
69. Records: VERSIONS.csv live row updated.
70. Records: CHANGELOG in dpdp-app updated.
71. Check every fix maps to a CL-DPDP point with evidence.
72. Update CL-DPDP-13 fix list counts (24 YES / 38 NO recount).
73. Check compare file COMPARE-VERIDIAN-PROJEXA rows closed where DPDP-related.
74. Check no secret added to any file.
75. Write fix list with owner-needed items separated.

## Phase D: verification and closure (steps 76-100)
76. Live GET of home, sign-in and legal pages: 200 and version 0.2.3 or new.
77. Live grep of 139 mark on each page (first 3,000 characters).
78. Live grep for Rs, Erase, Ghaziabad, Gmail (must be clean).
79. Owner walk 1: firm home, Discover, Decide, Do (owner needed).
80. Owner walk 2: sign-in and one assessment (owner needed).
81. Owner walk 3: a real e-mail sent from the app shows the mark (owner needed; no real send without yes).
82. OnePlus: phone-width check of every page; record.
83. Laptop: no heavy suites; GitHub Actions only.
84. tests.csv row for each CI run.
85. Checklist CL-DPDP points YES only with evidence.
86. Triple-sync: VERSIONS.csv, version-history.csv, CHANGELOG match.
87. Secret scan of public repos (names only).
88. Personal data scan of public repos.
89. Confirm Moneypenny chat status recorded (built or parked).
90. Confirm payment OFF on dpdp host.
91. Confirm no direct Razorpay code path live.
92. Confirm PROJECTS.json entry for dpdp correct.
93. Owner confirmation of VERIDIAN group code requested and recorded.
94. Check 24 open compliance-tracker PRs: keep, close or owner-needed list.
95. Write P7 status table: done, in progress, pending, owner-needed.
96. Handout entry with ids.
97. Progress line to owner.
98. Re-check RAM; release locks.
99. Confirm all fixes have rollback ids.
100. Mark P7 complete only if every Proven item has evidence.
