# Evaluation of the ChatGPT six-product audit (14 Dec 2026)

Source: the ChatGPT answer to operations/CHATGPT-AUDIT-PROMPT-SIX-2026-12-14.md, pasted by the owner into chat on 14 Dec 2026. The coordinator checked each point against the repositories (read only, GET and gh api). Verdict of ChatGPT: the programme is not yet on a reliably safe path; nothing is PROVEN; the plan should not continue unchanged.
Coordinator's view: ChatGPT is right on the main point (records disagree, one gate was bent, the Townhall loop has no end) and on most findings. A few points need the owner. Two statements in the coordinator's own 14 Dec status were wrong and are corrected below.

## 1. Findings, one by one

| ChatGPT | Checked against | Verdict | Action |
|---|---|---|---|
| F01 DPDP 0.2.9: audit B FAIL treated as non-blocking, step 81 closed YES (DEC-P07-010) | DECISION_REGISTER.md DEC-P07-010 (13 Dec): step 81 YES with audit B's Q4 and Q5 "accepted as not defects" | CORRECT. This contradicts GATES.md and DEC-PORT-007 (a FAIL is never turned into PASS), written the same day. | Step 81 goes back to NO (BLOCKED). The two points are recorded as a separate explicit exception EXC-003 for the owner to accept or reject. DEC-P07-010 is marked superseded. The live 0.2.9 is not changed. |
| F02 Townhall retention: voter-list README says indefinite; app default 365 days not approved | Not re-read in full; consistent with projects/P06 PRIVACY-RETENTION-FINDING.md | CORRECT as an open owner decision. | Owner decides retention and purpose (owner list). No real resident data before then. |
| F03 Townhall consent box hidden and pre-ticked (DEC-P06-006, "owner accepts", relayed by coordinator) | DECISION_REGISTER.md DEC-P06-006 confirmed | CORRECT concern. A hidden pre-ticked box is not a clear affirmative consent. The decision was relayed, not typed by the owner in this session. | Owner is asked again with the recommendation: visible, unticked box (branch variant/recreate-visible-box exists, not merged). Until answered, Townhall stays not releasable. |
| F04 Daily Marketing: no unsubscribe wording, templates reject it | functions/_lib/templates.js header: "NO unsubscribe"; rules.js has STOP_RE for replies | CORRECT. Reply-stop is handled; there is no opt-out line in the mail. Sending is OFF (needs SEND_ENABLED=1). | Sending stays OFF. Owner decides the opt-out footer and contact basis before any pilot. |
| F05 Projexa PR 492: guided tests not run, assertions weakened, guard not universal | PR body and builder reports | CORRECT and already disclosed in the PR body (34 items). Not release evidence. | Keep as test-only PR. Guard wiring and per-item restore paths are with the builder. Not merged. |
| F06 Projexa and CMPL are PAUSED by owner in PROJECTS.json | PROJECTS.json lines 11 and 22 confirmed | CORRECT. The owner's master instruction names Projexa as a release target, which I read as intent to resume, but nothing was recorded. | DEC-PORT-014 records the reading; the owner confirms; the Vercel project stays paused until the owner unpauses it. PROJECTS.json to be updated after the owner confirms. |
| F07 Games versions not consistent across status, VERSIONS.csv, releases.csv, repo changelogs | Live version.json read today: Bingo 1.8.12 (2c7bb228ae14), Housie 1.17.15 (601c23a4b96d), Lucky Draw 1.6.10 (e9f87e0b8f6c), Home 2.6.6, Console 0.4.17 (d8abc5f16c58), all match the status. VERSIONS.csv still holds Bingo 1.8.4, Housie 1.17.8, Home 2.6.4, Console 0.4.14, Lucky Draw 1.6.5 (6 Dec rows). Bingo CHANGELOG still says 1.8.12 "Not merged and not deployed". | CORRECT. Live is right; the records are stale. | Games builder supplies deploy ids, rollback ids and commits for each live release; the coordinator writes VERSIONS, releases, version-history rows; Bingo CHANGELOG fixed. Do not call a version LIVE in status without the live read and the ids. |
| F08 Townhall: no frozen candidate, audit rounds without end, forward-only migrations | Our own record: about 40 pairs on fix/townhall-089 | CORRECT. DEC-PORT-007 already said repeated findings stop further audit rounds; the coordinator kept going. | See section 3: scope freeze and a bounded loop. |
| F09 Vastu counts 78 (index), 83 (CSV), 84 (status); row 059 NO in CSV | CL-VDRW.csv row 059 still reads "NO ... evidence NOT yet in master", while ROW-059.md (64 lines) IS in master; INDEX.md says 78; last CSV commit bc04b98 "row 059 back to NO ... count 83" | CORRECT. Two statements of the coordinator were wrong: STATUS-2026-12-14.md says "row 059 YES, 84 of 100", and the ChatGPT prompt repeated it. | Row 059 reconciled by the P10 session (evidence is in master, so YES, with count computed from the CSV, INDEX regenerated, version_now corrected, audit session ids for Q and R2 recorded). STATUS-2026-12-14.md corrected. |
| F10 RajatSir: old paid coaching site and public pages show different price and GST | Not verified here (indexed copies) | OPEN owner question. | Owner confirms canonical domains, offers, price and GST, and whether the Proof Forge checkout is still used. |
| F11 Daily Marketing sender config incomplete; PR 5 incomplete; no Vastu mapping | Repo read: version.json 0.4.0, CHANGELOG says not deployed, sending OFF | CORRECT. | Sending OFF. Wiring and Vastu mapping after the six products. |
| F12 Personal Gmail in public DPDP repo (workers/dpdp-inbound-mail README and wrangler.toml) | README has 6 matches, wrangler.toml 1 | CORRECT as hygiene. | Owner names a role mailbox; the coordinator replaces the address with an env var. Whether history needs a rewrite is the owner's call (standing rule: no history rewrite). |
| F13 Phone number in Townhall public assets | Already an owner question since 14 Dec | OPEN owner question. | Owner confirms it is the company line. |
| F14 Old mobile number in Vastu git history | projects/P10/BLOCKERS.md; the repo is public | OPEN owner decision. | Owner decides. No history rewrite without the owner. |
| F15 voter-list README vs Townhall product | Not verified in full | OPEN. | Owner confirms canonical repo and what is live. |
| F16 PROJECTS.json groups still needs_confirmation | PROJECTS.json | CORRECT, owner confirms. | Owner list. |
| F17 Corporate Tambola logs recipient e-mail | apps/server/src/index.ts line 192 `console.log(\`[mail] to=${to} ...\`)` in the dev outbox sender | CORRECT but low: it is the local dev outbox. | Mask it in the next Games PR. |
| F18 domain-registry public while README says PRIVATE; infisuite README has third-party emails | Repo list: domain-registry is PUBLIC | CORRECT hygiene. | Owner decides on domain-registry; remove third-party emails from the infisuite README. |

## 2. Process points

- DEC-PORT-009 (coordinator decisions): ChatGPT is right that privacy and legal wording is reserved for the owner by the coordinator's own rule. DEC-PORT-009 is re-labelled as RECOMMENDATIONS pending owner approval (DEC-PORT-013). Townhall cannot release without the owner approving them as a pack.
- DEC-PORT-011 (audit prompts list accepted items): the risk of biasing is real. Auditor prompts now say: accepted items are listed for information; challenge any of them if the code or the evidence has changed.
- DEC-PORT-008 (evidence reuse): clarified. No reuse for code, configuration, schema, dependency or test-harness changes; documentation-only reuse needs the diff and an auditor's confirmation.
- Progress log: PROGRESS-LOG-30MIN.md had no 14 Dec entries. An entry is added with this PR.
- Out-of-scope work: P11 Jyotish and housekeeping paused except the owner's own disk and session cleanup request of 14 Dec.

## 3. Townhall: scope freeze and a bounded loop (DEC-PORT-015)

ChatGPT proposes at most three full review cycles per candidate and a frozen scope. The coordinator accepts the principle and applies it from now: the current builder list (the open findings AQ1 and AQ2) is finished, then ONE full pair runs on one head. If that pair fails only on Minor or Major points that are not data exposure, erasure, secrecy or money, the release is BLOCKED and the OWNER chooses: cut the feature, accept a recorded exception with an expiry, or commission an external review. Critical findings are never accepted. Proposed Release 1 scope for the owner to confirm: sign-in, event creation, agenda, attendance check-in, secret and open voting, sealed report, verifier; excluded until later: payments, free-text publication of names, elections, public voter list.

## 4. Where ChatGPT could not verify and where it differs

- ChatGPT could not read the live pages (reader failed) and used the 13 Dec probes. Coordinator read today: Vastu 1.0.8, Bingo 1.8.12, Housie 1.17.15, Lucky Draw 1.6.10, Home 2.6.6, Console 0.4.17 (all as in the status). Townhall site and Rajatsir version not re-read.
- ChatGPT's "Vastu index 78, CSV 83" is right; the "84" was the coordinator's error.
- ChatGPT states 0.8.4 vs 0.8.5 for the Townhall site: not resolved here.
- ChatGPT's seven-day plan and release order (Vastu offline first, Games, RajatSir, DPDP, Projexa, Townhall) is accepted as the working order, with the changes in the next section.

## 5. Plan corrections (what changes from today)

1. Reconcile first (today): VERSIONS.csv, releases.csv, version-history.csv for the Games live releases; CL-VDRW and INDEX counts computed from the CSV; DPDP step 81 and EXC-003; PROJECTS.json after the owner confirms Projexa.
2. A product is called LIVE in any status only with a live read, a deploy id and a rollback id in the registry.
3. Release order: Vastu Draw (offline only), Games, RajatSir, DPDP (sign-in stays OFF), Projexa, Townhall.
4. Townhall: bounded loop and scope freeze as in section 3. Privacy decisions go to the owner as one pack.
5. Daily Marketing and sync stay OFF.
6. Auditor prompts: accepted items may be challenged.
7. Progress log entries every working day.

## 6. Owner questions (one list)

1. Townhall: consent box visible and unticked (recommended) or hidden and pre-ticked? Retention period? Public contact number is the company line? Release 1 scope as in section 3? Which exception route if the last pair fails only on narrow points?
2. DPDP: accept EXC-003 (0.2.9 audit B points) or require a re-audit? Which role mailbox replaces the personal one?
3. Projexa: confirm you want it unpaused for release (Vercel project paused today).
4. RajatSir: canonical domains, offers, price and GST; is the Proof Forge checkout still used?
5. Vastu: Release 1 is offline-only (recommended) or needs sync? Old number in git history: leave or rewrite?
6. Daily Marketing: opt-out footer and contact basis before any pilot.
7. domain-registry: keep public? corporate-internal-notes: keep public?
8. Which two products should launch first for customers?

## 7. Owner answers received 14 Dec 2026 (see DEC-PORT-016 and DEC-PORT-017)
Townhall: consent box stays hidden and pre-ticked; retention forever. DPDP: EXC-003 accepted. Projexa: release confirmed (Vercel still paused until the owner unpauses it). RajatSir: Proof Forge parked, simple website with no product. Wording rule for all products and sites: never 'company email', just 'email'; gmail is accepted. Still open: Townhall Release 1 scope and the public contact number, RajatSir price and GST (no product now), Daily Marketing opt-out footer, Vastu old number in history, domain-registry and corporate-internal-notes visibility, which two products launch first.
