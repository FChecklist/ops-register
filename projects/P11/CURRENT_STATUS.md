# P11 current status (Jyotish / Lal Kitab, LALKTB), as of 12 Dec 2026

Read-only audit by S-A2 on 12 Dec 2026. Nothing sent, deployed, paid or written live.

| Item | Status | Evidence |
|---|---|---|
| Live site | NOT LIVE. Public DNS (8.8.8.8, 1.1.1.1 and Cloudflare DoH, 12 Dec 2026) returns 127.0.0.1 for lalkitabhorary.com: the domain points at loopback, not at a host. Partner-laptop check: not attempted (no address for it in the lock files). Owner must set the DNS target; nothing changed. | lalkitabhorary.com and astrovastu.lalkitabhorary.com: TCP connection refused/failed from this laptop on two tries (12 Dec); VERSIONS.csv row `jyotish-engine / jyotish-code`: "not live" |
| Repos | jyotish-engine (public), jyotish-code (private, no PRs) | PROJECTS.json group LALKITAB: FChecklist/jyotish-engine, FChecklist/jyotish-code |
| jyotish-engine default branch | main, last push 11 Dec 2026 02:43 UTC | gh repo view |
| Open PRs | PRs 1 to 5 all OPEN (no merge/close decision yet) | gh pr list: #1 planet sign negatives and remedies, #2 verified reference charts, #3 owner colour rules, #4 owner colour and aspect calculator, #5 aspect strength formula |
| Merged PRs | #6 and #7 and #8 and #9 merged (privacy scrub, CI on clean machine, 0.1.0 storage draft) | gh pr list |
| Privacy | Owner birth details and family names removed from current files (PRs #6, #7); history not rewritten (owner decision) | PR #6, #7; BLOCKERS item 5 |
| Version | No released version; 0.1.0 is a draft (VERSION and CHANGELOG added in PR #9; D1 schema draft, not applied) | PR #9 |
| Tests (current) | PASS on the fix branch head 26ad09e98 (base main 51a90f3): CI runs 48964387189 and 48964382707, both success (PR jyotish-engine#10). | Tests (history) | PASS recorded for commit e9a8bb5 (10 Dec 2026, CI run 48563945759), BUT that commit is not reachable from main after the history rewrite (GitHub: no common ancestor). PASS is not proven on current main (engine main read as 51a90f3). No local run this pass. | tests.csv row `jyotish-engine (LALKTB)`; PR #8 |
| Checklist CL-LALKTB | File view: 28 "NO - Blocked (owner)", 30 "NO - Open", 0 YES. | checklists/CL-LALKTB.csv |
| Discrepancy | S-D brief (11 Dec) said "23 of 100 YES, 44 open, 33 owner"; the file has no YES rows. Not reconciled here. | SESSIONS-24H section 5; checklists/CL-LALKTB.csv |
| Component register | Written 12 Dec 2026 (see COMPONENT_REGISTER.md on this PR) | projects/P11/COMPONENT_REGISTER.md |

Proven: 0 points.

Owner decisions still needed: hosting choice (see BLOCKERS item 1), merge/fix/close for PRs 1 to 5, the privacy and history decision, licence for third-party material.
