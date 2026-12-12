# P06 Townhall: known issues for 0.8.0 (12 Dec 2026)

| # | Issue | Status | Decision or evidence |
|---|---|---|---|
| K1 | Free-text fields (designation, authority, note, group label) show on public pages | Follow-up, 0.8.1 | DEC-P06-002 (revised): hide in 0.8.1 after the console form switch |
| K2 | Team-tab masking notice missing on the public event page | Follow-up, 0.8.1 | Listed; not in 0.8.0 |
| K3 | Signed log and its embedded report data keep original names (by design) | Accepted | DEC-P06-001 option 1, DEC-P06-003. Notice shown on pages that show the log |
| K4 | Payment SQL docs/payments/0013 old USD 5 and 15 labels | OWNER only | Not run. BLOCKERS.md |
| K5 | Old sealed reports could hold raw names | CLOSED on evidence | Live voter-list D1 (61171e0a-0cf7-4ef8-99ee-d239dad583a7): 0 rows in res_results, mtg_results, publications, el_officials, societies, el_elections, mtg_meetings (read-only counts, 12 Dec 2026, by coordinator) |
| K6 | The Organizer's Team tab shows masked names only. The Organizer cannot see the full names they typed. The staff route `GET /api/events/:id/officials/full` exists but no screen calls it | Known, note only (audit A8 M12, 12 Dec 2026). Wire into the edit view in 0.8.2 | audit-p06-A8 |
| K7 | Consent: the "I agree" box is hidden and pre-ticked on the first sign-in screen and on Recreate (owner order 10 Dec 2026, f532c75). Owner answer pending. A variant with a visible unticked box on Recreate is on branch variant/recreate-visible-box (not merged) | CLOSED, owner-accepted (DEC-P06-006, keep hidden) | audit-p06-A8 blocker |
| K8 | Price: app USD 19 per meeting and per election (DEC-OWN-005) does not match the public pricing page (Meetings $39, Elections $59). Owner decision pending | OWNER decision pending | audit-p06-B8 F1 |
| K9 | release.json "stage: live" is set to the true state only at deploy time (M11) | Pending deploy | audit-p06-A8 M11 |
