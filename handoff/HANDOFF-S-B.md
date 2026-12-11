# HANDOFF S-B (priorities 5, 6, 7), 11 Dec 2026, last update 14:20 IST (Get-Date)

## Completed (with evidence)
- Bingo claim check (1.8.6 then 1.8.7 label): live. Commit 72e6c9d (CI success), claim check deployment 119ee236 (rollback id 71da1007 was the earlier 1.8.5; live before 1.8.7 was 119ee236). Ops-register CHG-P5-20261211-BINGO-CLAIMCHECK (a017f44).
- Bingo 1.8.7 version label: DEPLOYED. Head ba86860 (CI success; Audit A and B PASS). Pages 725502d1. Rollback 119ee236-c13d-42ad-8cb7-5f19eac943f9. Live /version.json = 1.8.7. Record bb166a2.
- Housie 1.17.12: live (commit b4f6d09, Pages f83f8569, rollback 5958a622). Done earlier (owner approved).
- Voter-list hyphen host: DNS CNAME + Pages domain, live 0.27.2 (record 53f9c606b448b4e107234189588e4074; rollback = delete record).
- Self-audit section 1 (status/S-B.md, commit 32e491d).
- Section 3 item 2 (honest-claim proof on a replica, via claim-check tests): done.
- Section 3 item 3 (load-test plan 10k/100k): plan written, NOT run (audit-reports/2026-12-11/S-B/LOAD-TEST-PLAN-10K-100K.md).
- Section 3 item 4 (Townhall key hash): confirmed still public; rotation steps written, no value copied (TOWNHALL-KEYHASH-ROTATION-STEPS.md).
- Section 3 item 5 (DPDP PR 4): 26 of 100 files listed as internal (DPDP-PR4-INTERNAL-FILES.md).
- P5 phase B: step 26 (Bingo route authorisation) and input audit of the claims route: DONE (P5-PHASEB-PROGRESS.md).

## Decisions (made, and why)
- Refused claims: keep the silent drop; a phone-side message change is NOT approved (owner list).
- Bingo cap 500 per game on server and phone (matches Housie).
- Cold-cache first claim accepted (up to 13 retries).
- Games above 500 players: no claim storage or claim holds (unchanged).
- The deploy head ba86860 differed from the approved 82fc31e (footer text and test expectations only); owner approved ba86860 in chat.

## Open PRs and branches (checked 08:3x IST; rule 7.1)
- ops-register PR 5, docs/aud-p567-2026-12-10: OPEN. GitHub said CONFLICTING; local merge against main is clean. Owner decides merge.
- ops-register PR 31 (coord/sessions-24h): not mine.
- corporate-bingo PR 26, release/1.8.6: OPEN, Bingo team's PR (not mine). Owner decides.
- corporate-bingo fix/bingo-claims-and-cap-2026-12-10 (72e6c9d) and fix/bingo-version-1-8-7-2026-12-11 (ba86860): deployed; no PR opened on them.
- townhall-records PR 26, fix/hide-agree-box-townhall-app-2026-12-10: OPEN, head 0f365f6, audits PASS. Owner decides merge.
- veridian-dpdp PR 4: OPEN, conflicting, 100 files (not advanced; owner decides the public list).

## Next step (no owner needed)
1. Check open PRs before each step (done for this hour).
2. Phase B: Housie route audit (steps 16-25 of PLAN-P5), then P6 phase B. Bingo steps 27-32 DONE (see P5-PHASEB-PROGRESS.md).
3. Keep this file and status/S-B.md updated every hour; push both.

## OWNER-NEEDED (exact questions)
1. Close or keep corporate-bingo PR 26 (release/1.8.6, Bingo team's)?
2. Merge ops-register PR 5 (records) yes or no?
3. Merge townhall-records PR 26 (I-agree box hidden; audits PASS on 0f365f6) yes or no?
4. Townhall payment key rotation yes or no (steps in TOWNHALL-KEYHASH-ROTATION-STEPS.md).
5. DPDP PR 4: which internal files may be public?
6. Refused-claim message change: not approved.
7. Capacity load test: approve RAM grant from S-A for M2 run.

## Update 09:21 IST
- Completed: Housie route auth (step 16). Bingo steps 27-32.
- Next: Housie step 17 (input audit), then P6 phase B.
- OWNER-NEEDED added: merge Housie PR 62 (live 1.17.12 is from the branch head); Housie PR 39 pricing conflict (not mine).

## Update 09:52 IST
- Completed: Housie step 17 (input audit; finding: start round has no lower limit). Housie PR 62 MERGED (029da7b). Capacity synthetic run in CI (10k, 100k; results in ops-register CAPACITY-SIM-RESULTS-2026-12-11.md). Key rotation: NOT done (owner).
- Decisions: PR 39 prices approved as prices; not merged (needs "merge PR 39").
- Next: Housie steps 18-25, P6 phase B. Platform capacity run: needs owner RAM grant and a replica.
- OWNER-NEEDED: (1) add start-must-be-future to create-game? (2) merge PR 39 yes or no? (3) platform capacity run approval (RAM grant from S-A and replica)?

## Update 10:21 IST
- Completed: P6 phase B route authorisation (Townhall). Record bc496f5.
- Open question: POST /api/events (open event creation) abuse controls before launch.
- Next: Housie steps 18-25; P6 phase B input audit; P7 phase B.
- OWNER-NEEDED: Housie start-in-the-future rule; merge PR 39; platform capacity run; Townhall event-create protection; Townhall PR 26 and launch order.

## Update 10:45 IST
- Completed: Townhall PR 26 MERGED (3d678c5, no deploy). Housie start-in-future rule on PR 63 (CI running; no deploy). Townhall event-create protection verified (rate limit, Turnstile, mail quota). Capacity run REQUEST filed (ram-lock.txt).
- Not done: Housie PR 39 (conflicts in 20+ files; needs owner choice). Capacity platform run (waiting for RAM grant).
- Next: audits on PR 63 when CI is green; Housie steps 18-25; P6 input audit; P7 phase B.
- OWNER-NEEDED: PR 39 approach; deploy PR 63; Townhall launch order.

## Update 11:21 IST
- PR 63 (start-in-future): CI FAILED in 19 test files (fixtures use past starts; settings path blocks a waiting manual-start game). Not merged. OWNER chooses (a), (b) or (c).
- PR 39 still conflicting; owner chooses close and re-open with prices only.
- Capacity platform run: waiting for S-A grant (REQUEST in ram-lock.txt).
- Next: Housie steps 18-25, P6 input audit, P7 phase B route auth.

## Update 12:20 IST
- Completed: P7 phase B route authorisation (DPDP functions/). Record P7-PHASEB-PROGRESS.md.
- Next: P7 data layer review (src/lib/api, RPC); Housie steps 18-25; P6 input audit.
- OWNER-NEEDED: PR 63 (a/b/c); PR 39 approach; ops-register PR 5 merge; RAM grant for the capacity run; DPDP decisions (retention, processor contract, storage statement, employees, child consent, spec sign-off).

## Update 12:29 IST (Release 1 start)
- Completed: R1 gap list (e5bfc4b); R2 design draft (e8cd366); DPDP resync PR veridian-dpdp #6 opened for the main CI break.
- Next: DPDP PR 6 CI and two audits; Townhall paid-path closure; Games walk list.
- OWNER-NEEDED: PR 63 option; PR 39 approach; ops-register PR 5 merge.

## Update 13:20 IST
- Completed: Games R1 public-page check (no pay buttons; Razorpay only in legal or footer text).
- Blocked on owner: Townhall navigation, pricing wording, strata scope; DPDP option a/b/c; Housie PR 63 option; PR 39 approach; PR 5 merge; Games browser walk approval.
- Next: Townhall branch plan (no edits until the owner answers); re-check DPDP PR 6 CI on any new head.

## Update 14:07 IST
- Completed: read-only release checks (see status 14:07 section; evidence in status/checklists).
- Found, no owner decision needed to fix: Bingo console CSP error (inline script); voter-list returns 200 for unknown addresses; home and console CI red; DPDP CI red.
- Owner items unchanged.

## Update 14:20 IST
- Completed: Bingo console error diagnosed (Cloudflare injected beacon, not our code). Two options written for the owner.
- Blocked: voter-list repo unreachable; 404 fix not started.
- OWNER-NEEDED: Bingo console option A or B; voter-list 404 approval; all earlier owner items.
- Next: retry voter-list clone; branch the 404 fix if reachable.
