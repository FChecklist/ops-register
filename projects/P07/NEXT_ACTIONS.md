# P07 next actions (12 Dec 2026)

1. Builder: CI on veridian-dpdp PR #8 (head dcecf3e or later) must be green. Done when green and the test count is recorded in tests.csv.
2. Builder: two new independent audits on the exact PR #8 head. Audit A (falsify) and Audit B (yes/no). Both must PASS. Audit A on 0c0b0aa failed on the page mark; that is fixed in dcecf3e and must be re-checked.
3. Builder: verify the rollback id for the live 0.2.3 deploy before any merge. Registry gives deploy 1b057898, rollback 8a0f420e. Mark UNVERIFIED until confirmed.
4. Owner: decide which internal documents may be public in FChecklist/veridian-dpdp (list in notes, PR #4 audit). Then decide PR #4 (close, or keep private).
5. Owner: release decision for 0.2.7 (PR 7 + PR 8). Live is 0.2.3, so the brief's "release 0.2.3" cannot apply. Release only after items 1 to 4 and a live check.
6. Owner: legal text for /dpa.html.
7. Owner: Supabase mail Edge Functions deploy for the 0.2.4 to 0.2.7 mail changes (not done here).
8. Builder: the 64 LATER steps. Most need the DPDP console (sign-in and modules), which is built after release 1. Not started. List each in BLOCKERS or the CSV with the reason.
9. Builder: after the owner decides item 4, restore the cross-host public-surface check (src/lib/dpdp-public-surface.ts now comes from the fixtures) as a regression test.
