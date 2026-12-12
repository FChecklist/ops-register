# Incident register

One row per incident. An incident is anything that exposed data or a secret, broke a live product, or sent something by mistake. Facts only. Never copy a secret value here.

| ID | Date found | What happened | Product | Impact | Action taken | Owner action needed | Status |
|---|---|---|---|---|---|---|---|
| INC-001 | 11 Dec 2026 | A Townhall payment key hash sits in a **public** repo | P06 | Secret exposure (hash, not the key itself). Rotation needed. | Found and recorded (SESSIONS-24H section 3). Value not copied anywhere. | Rotate the key (owner only) | Open |
| INC-002 | 11 Dec 2026 | A personal contact detail was in a public repo's history (Vastu Draw); repo later made private | P10 | Personal data in git history. Public earlier. | Owner informed; repo private; no history rewrite | Decide on any rewrite (owner approval) | Open (accepted, not fixed) |
| INC-003 | 10 Dec 2026 | Owner birth details and chart results in jyotish-engine (public repo) | P11 | Personal data was public | Removed from current files (PRs 6 and 7 merged 10 Dec). History not rewritten. | Decide on history rewrite | Mitigated; history open |
| INC-004 | 10 Dec 2026 | Three scheduled runs failed (LinkedIn replies and report; daily metrics; e-mail afternoon check) | P01 | Missed reports; no send | Investigation planned; nothing sent | Owner: none unless cause needs access | Open |
| INC-005 | 11 Dec 2026 | Partner laptop: a leftover e2e Next server was stopped, free RAM rose | Ops | None to product | Stopped the process started by another session, per plan section 32 | None | Closed |
| INC-006 | 11 Dec 2026 | A session read UTC as IST and stopped early ("window closed 20:50 IST" stamped 02:21 IST) | P05 session | Lost work time | Correction required in that session's record (SESSIONS-24H section 3) | None | Open (record correction) |
| INC-007 | 11 Dec 2026 | Projexa CI test failing on PR 509 and 30cdf45d | P08 | Release delay | Fixed or re-run (per plan sections 24 and 30) | None | Open (PR 509) |
| INC-008 | 12 Dec 2026 | Projexa 0.3.0 live while PROJECTS.json says PAUSED | P08 | Conflict in records | Logged | Confirm state | Open |
