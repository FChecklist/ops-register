# PLAN P5 Games (corporatetambola.com), 100 steps. Record AUD-P5-2026-12-10-PLAN. Code CORP_TAMBOLA (needs confirmation).
Rule for every step: RAM check first (stop heavy work below about 1 GB free); heavy tests on GitHub Actions; no duplicate repo or resource; no real payment; owner yes for anything live-money.

## Phase A: reconcile records (steps 1-15)
1. Live GET /version.json for home, console, housie, bingo, luckydraw; write values with time to handout.
2. Compare each to VERSIONS.csv; list mismatches.
3. Fix CL-HOUSIE-01 (says 1.16.1) to the live value.
4. Fix CL-CONSOLE-01 (says 0.4.5) to the live value.
5. Fix CL-HOME-01 (says 2.6.1) to the live value.
6. Fix CL-LUCKYDRAW-01 (says 1.5.6) to the live value.
7. Fix CL-BINGO-01 (says 1.7.1) to the live value.
8. Re-read VERSIONS.csv rows for the five games; remove duplicate rows only by appending a correction (append-only).
9. Read releases.csv rows dated 6-8 Dec for P5; confirm each has deploy_id and rollback_id.
10. Mark any release row with unknown rollback as "unverified", never guess.
11. Confirm the Console 0.4.16 deploy a67c248 with its rollback f3bf93c3 in releases.csv.
12. Confirm Lucky Draw 1.6.7 deploy c94357ba and rollback 5200e4d7 in releases.csv.
13. Confirm Housie 1.17.11 deploy 5958a622 and rollback 68a39cdd in releases.csv.
14. Confirm Bingo 1.8.5 deploy 71da1007 and rollback 1ef0bca5 in releases.csv.
15. Commit the reconcile as one docs PR on a branch; do not push master.

## Phase B: code audit end to end (steps 16-45)
16. Housie: list every route in the Worker; confirm each has an auth check (requireAuth or console key).
17. Housie: input audit on create-game (players, tickets 1-3, prize plan, claim time "Right away" only).
18. Housie: logic audit on claim hold: confirm behaviour after hold 20 (the reported fault).
19. Housie: logic audit on pause/resume; confirm buttons not shown as working when unsupported (CL-HOUSIE-07).
20. Housie: output audit: status codes for bad claim, expired game, wrong key.
21. Housie: confirm PAY_VIA_CONSOLE=0 in live /health; no direct Razorpay path.
22. Housie: confirm 3-ticket pill is hidden on public pages (D3 owner ruling 8 Dec).
23. Housie: confirm "Keep calling all numbers" stays hidden (owner ruling; do not propose it back).
24. Housie: code audit for secrets (grep keys, tokens); none in repo.
25. Housie: check gamesbar.js URL has version query (CL-HOUSIE-10).
26. Bingo: route list and auth per route.
27. Bingo: claim-pause readers big.js:24 and zc.js:1297 (per 7 Dec note); verify.
28. Bingo: first audit failed; list the exact failing check from the audit report.
29. Bingo: output audit for claim and result pages.
30. Bingo: payment OFF; old pay routes return 410 (CL-BINGO-09).
31. Bingo: 139 mark static on every page (CL-BINGO-07).
32. Bingo: legal links return 200 (CL-BINGO-04 proof).
33. Lucky Draw: route list and auth; one-game key limit (CL-LUCKYDRAW-04).
34. Lucky Draw: draw fairness wording matches the code (CL-LUCKYDRAW-05).
35. Lucky Draw: "not coming soon" wording on console, bars, home (CL-LUCKYDRAW-06).
36. Lucky Draw: payment OFF and old pay routes refused (CL-LUCKYDRAW-11).
37. Console: sign-in page has no agree box (CL-CONSOLE-03).
38. Console: free path buttons open the organizer (CL-CONSOLE-04).
39. Console: console key on each game and key limits (CL-CONSOLE-05).
40. Console: 139 mark on pages and sent e-mails (CL-CONSOLE-08).
41. Console: payment screen blocked; confirm PAY_VIA_CONSOLE still 0 (CL-CONSOLE-09).
42. Home: wording and legal fixes live (CL-HOME-02).
43. Home: three-cup prices only (CL-HOME-03).
44. Home: every start/try button goes to console (CL-HOME-07).
45. Home: games bar links through console; bar copy identical (CL-HOME-06).

## Phase C: fixes, each as branch, PR, two audits, rollback id first (steps 46-75)
46. Housie claim-pause fix after 20 holds: branch, failing test first, then fix.
47. Housie claim-pause: version bump and CHANGELOG (plain-English comment in code).
48. Housie claim-pause: audit A (Sonnet, tries to falsify) on exact head.
49. Housie claim-pause: audit B (Haiku, yes/no) on exact head.
50. Housie claim-pause: record rollback id before deploy (current live 1.17.11 id 5958a622 prior 68a39cdd).
51. Housie claim-pause: deploy only if both audits PASS.
52. Housie claim-pause: live check and tests.csv row with commit sha.
53. Housie D3: hide 3-ticket wording on public pages with owner comment text.
54. Housie D3: audit A and B on exact head, rollback id, deploy, live GET.
55. Housie CI: confirm PR 61 result; if red, fix test, not the gate.
56. Housie repo: triage 27 open PRs into keep, close, or owner-needed list; write the list.
57. Bingo claim-pause: take the failed check, fix, add test.
58. Bingo claim-pause: audit A and B again on exact head.
59. Bingo claim-pause: rollback id, deploy only on 2 PASS.
60. Bingo: add CI workflow (CL-BINGO-08) on a branch.
61. Bingo: triage 11 open PRs.
62. Lucky Draw: default branch set to the release branch (owner-needed, ask first).
63. Lucky Draw: one-game key refusal test (CL-LUCKYDRAW-04).
64. Lucky Draw: audit A and B; rollback; deploy.
65. Home: merge 2.6.5 code to default branch via PR (CL-HOME-10); audit first.
66. Home: triage 4 open PRs.
67. Console: triage 7 open PRs; confirm default branch plan with owner.
68. Console: shared pack/zc-flow.js copy note (CL-CONSOLE-11).
69. Games: gamesbar.js version query fix (CL-HOUSIE-10) on all games.
70. Games: CHANGELOG 1.0.0-1.9.0 gap for Housie (CL-HOUSIE-12), docs only PR.
71. Games: KNOWLEDGE.md present in every game repo (CL-BINGO-13, CL-LUCKYDRAW-10).
72. Console: 139 mark in e-mails (CL-CONSOLE-08) on a branch with test.
73. Console: audit A and B, rollback, deploy only on 2 PASS.
74. Home: no change beyond 65-66 unless audit finds a gap.
75. Stop and check RAM before the next phase.

## Phase D: verification and closure (steps 76-100)
76. Live GET of every game, console, home page: HTTP 200 and the expected version.
77. Live GET of legal links on Bingo and Lucky Draw (200).
78. Check 139 mark on each live page (GET first 3,000 characters).
79. Check no "Coming soon" on console, bars and home.
80. Check no "up to 20 people" and no "100,000" text.
81. Run each game's CI on GitHub; record run id in tests.csv.
82. Update checklist points to YES only with evidence and file path.
83. Write releases.csv row for each deploy in this plan.
84. Triple-sync: VERSIONS.csv, version-history.csv and each repo CHANGELOG match.
85. Owner walk 1: Housie real 3-ticket game on a phone (owner needed).
86. Owner walk 2: Bingo console to game to result (owner needed).
87. Owner walk 3: Lucky Draw free draw from console (owner needed).
88. Owner walk 4: console sign-in and create game (owner needed).
89. Owner walk 5: home first visit and repeat visit on phone (owner needed).
90. Record each owner walk as Proven only with evidence.
91. OnePlus: check each game page at phone width; record result.
92. Laptop: no heavy suite locally; use GitHub Actions for suites.
93. Cross-check PROJECTS.json has all five repos with correct live_url.
94. Confirm no secret in any game repo (grep only names, not values).
95. Confirm all 27 Housie PRs and 11 Bingo PRs have a keep/close decision.
96. Write the P5 status table: done, in progress, pending, owner-needed.
97. Write the handout entry with ids.
98. Post a short progress line to the owner: what is live, what is pending.
99. Re-check RAM and release the session's locks.
100. Mark P5 complete only if every Proven item has evidence; otherwise leave it open with reasons.
