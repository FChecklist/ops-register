# Triage of the ChatGPT 24-hour audit (17 Dec 2026)
Source: portfolio/CHATGPT-AUDIT-24H-REPLY-2026-12-16.md (merged unchanged, PR 262). This note does NOT rework it. It reads the report section by section, marks what still matters on 17 Dec 2026, and routes each point. Checked by the PM session against GitHub on 17 Dec 2026.
Status words: USE = relevant now, act on it. DONE = already fixed since the audit. OPEN-OWNER = needs the owner. NOTED = true, no action. SKIP = timing or housekeeping detail, not needed.

| Report section | Point | Today (17 Dec) | Action / owner of the action |
|---|---|---|---|
| Verdict | 0 of 6 Proven | USE: still true | Keep all six at 0 Proven until a real journey is recorded |
| Verdict, 2 | 11/36 = 31% is not a readiness score | USE | Call it "gate count", recompute from the six checklists (PM) |
| 1.1 Projexa | Merge-SHA CI incomplete (Offline e2e running) | DONE: merge 01f043af now has Build, Lint, Test, Type Check, Migration guard, Offline e2e all success (Perf budget skipped; claude-maintenance job fails, unrelated) | Record the merge-SHA run in releases/tests rows (P08 session) |
| 1.1 | Database target unconfirmed; guided specs not in CI (K17, K19) | OPEN-OWNER | Owner confirms sync target and auth project; no live guided write before that |
| 1.1 | Guard scan is regex based (K17) | USE | P08 session notes it in KNOWN_ISSUES; do not call guards complete |
| 1.2 Vastu Draw | Round 22 FAIL on cross-window data loss | DONE in round 23, but round 23 audit A FAILED (2 Major: false read-only lock; photo loss on failed save), audit B PASS | Round 24 in progress (P10 session); needs two PASS on the exact SHA |
| 1.2 | Keep sync OFF in this release | CONFLICT: owner said SYNC YES on 17 Dec | PM recommendation: deploy the relay (20-room cap) but switch sync on only in a later release after two PASS audits; owner to confirm |
| 1.2 | Privacy page says relay runs on Cloudflare Workers while sync is off | USE | Fix wording in the round-24 head (owner approved the fix) |
| 1.2 | Named personal grievance email on privacy page | OPEN-OWNER | Owner decides role mailbox or keep |
| 1.2 | check_live cannot prove no extra file uploaded | USE | Keep folder verification and live probe as separate controls (P10 session; round-24 minors) |
| 1.3 Townhall | PR 32 open, paused, correct | NOTED: still open, base townhall-089-retention-copy | Keep paused; P06 session writes one decision pack of the remaining critical privacy defects; no absolute "privacy-safe" claim |
| 1.3 | Masking is heuristic (stop words) | USE | Copy and privacy text must say "hidden when recognised" |
| 1.3 | Retention indefinite (DEC-PORT-016) | NOTED: owner-accepted risk | Page must not imply automatic deletion |
| 1.4 Games | PR 69 each-file red (3 files), 300 vs 350 | DONE in part: PR 69 head is now 95af067a with each-file and typecheck passing | Still USE: missing-key must fail closed in production, prove the 300 cap, explicit OWNER approval of the cap and the vote-stall, then two audits on the final head (P05 session) |
| 1.4 | DEC-P05-020 is a coordinator decision, not an owner ruling | OPEN-OWNER | Owner confirms cap, free allowance and 409 semantics by name |
| 1.5 DPDP | PR 19/51 merged, not deployed; PR 14 still open | USE: PR 14 still OPEN | P07 session closes PR 14 as superseded after confirming no unique change; record PR 19 and 51 merge SHAs and tree match |
| 1.5 | EXC-003 stays an accepted exception | NOTED | Never shown as PASS |
| 1.5 | PR 2235 E2E Env-1 skipped | NOTED | Open until the environment exists |
| 1.5 | Migration 0003, role mailbox, forward-to, sign-in flag owner-only | OPEN-OWNER | Owner approved the DPDP 0.2.7 deploy and the roles SQL on 17 Dec; each still needs an explicit yes in the P07 session |
| 1.6 RajatSir | Live not Proven; real booking journey not walked | OPEN-OWNER | Owner does one real booking and sign-in |
| 1.6 | Hostname startupcoach vs startup | DONE: owner ruled startup.rajatsir.com, both addresses land there | P09 session updates VERSIONS and notice |
| 1.6 | Retention job not scheduled | Owner approved ON on 17 Dec | Notice must say manual until the job is verified active |
| 1.6 | Triple-sync incomplete (repo VERSION/CHANGELOG, app_versions) | USE | P09 session closes it with the next patch release |
| 2 Claims table | PR 259/260/261 timing vs the 24h window | SKIP | Cutoff detail only |
| 2.1 Licences | HEAT not for commercial use; other licences not verified; no 95% claim | USE for P10 and P13 | Keep a component licence register before reusing spike or third-party code; never claim 95% |
| 3.1 Audits | Saved audit reports with auditor id, SHA, scope, verdict, not-verified list; two rows in audits.csv | USE (largest process gap) | Rule for every session from today: no PASS without a saved report file and two rows |
| 3.2 Approvals | Quote the exact owner words per decision | USE | Decision register entries carry the owner's words (done for 17 Dec in pending.csv) |
| 3.4 Registry | REG-WORKLOG, NOW.md, checklist rows missing for the window | USE | PM adds REG-WORKLOG rows for the 17 Dec merges; sessions add theirs |
| 3.7 Vastu loop | Nine failed rounds: simplify, freeze scope, no new feature in the round-23/24 audit | USE | The 16/12-zone chakra bar work is a separate minor release AFTER round 24 passes |
| 4 Owner decisions 1-6 | Games cap, Vastu keep fixing, Townhall paused, Projexa paused, DPDP undeployed, RajatSir journey | Mostly answered 17 Dec (see pending.csv and the owner checklist); Games cap, Townhall scope and the sync-on question stay open | PM keeps one consolidated owner list |
| 5 P0-P2 | Priority list | USE as the order of work | P0 Games, Vastu, Townhall, Projexa; P1 evidence rows; P2 licence register and benchmark |
| 6 Not verified | Private dashboards, owner chat, licences of 5 datasets | NOTED | Same limits apply here |
