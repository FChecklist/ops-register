# Moneypenny Chat (two builds: v1 in marketing-ledger, v2 repo moneypenny-chat) dossier (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today. The credits wallet is in moneypenny-credits.md.

## 1. Identity

- Name: Moneypenny Chat. The one common chat for all products and websites (owner, 26 Nov), meant to share one chat engine and use the Moneypenny wallet for anything that costs money.
- Two builds exist and the owner has not yet chosen which one is THE chat (pending.csv line 292, checklist-50 items 35 and 36):
  - v1: folder marketing-ledger/moneypenny-chat (design 19 Nov). A Cloudflare Worker named moneypenny-chat (address moneypenny-chat.raajat-agarwal.workers.dev; a plain GET answers 405) with a LIMITS Durable Object, a knowledge base of 65 entries, and the AI proxy ("Layer 2") switched OFF. Secret NAMES: ANTHROPIC_API_KEY and CONSENT_SECRET (values never written; location: Worker settings, unchecked).
  - v2: repo FChecklist/moneypenny-chat. Local clone C:\ct\docs3\moneypenny-chat (checked out detached at origin/cloud/chat-fixes-7-2026-11-25). Version 0.4.6 (head b25af0b, 26 Nov). The main branch holds only a README (eadca04). 35 commits across all branches.
- Instances in v2: corporatetambola, townhall-records, veridian-aios.
- Hosting: Cloudflare only. Vercel locked.

## 2. Now (2 Dec 2026)

- v1: Built and Audited, deployed DARK about 23:50 IST on 20 Nov (audited head 0cec061, two PASS recorded in PRIORITY-CHECKLIST-2026-11-19.md line 2). The worker exists on the owner's Cloudflare account (listed in the 2 Dec state: 3 workers, corporate-tambola-cron, moneypenny, moneypenny-chat). It is not shown on any public page.
- v2: Built, but NOT merged and NOT deployed. PR #1 (0.4.6) is open; PR #2 is merged. 426 tests in 37 files per the repo notes.
- The chat is embedded on no live page. /mpc/widget.js answers 404 everywhere that was checked in the 2 Dec state.
- Proven: no.

## 3. Version history

v2 (15 CHANGELOG versions; per-version rows are in version-history-part3.csv):

| Version | Date | What |
|---|---|---|
| 0.1.0 | 24 Nov in the CHANGELOG (git shows 25 Nov, 14dbe8e) | Chunks C1 to C3, steps S-001 to S-025 |
| 0.1.1 to 0.1.4 | 25 Nov | Fixes from audit rounds 1 to 4 |
| 0.2.0 | 25 Nov | C4 to C6: screenshots, team e-mail and login, AI links |
| 0.3.0 | 25 Nov | C7 to C9: widget and the three product instances |
| 0.3.1 | 25 Nov | Round 5 fixes |
| 0.4.0 | 25 Nov | C10 to C12: widget bundle, Worker entry, session adapter, screenshot capture |
| 0.4.1 | 25 Nov | Round 6 fixes |
| 0.4.2 | 25 Nov | Round 7 fixes, found with a real browser |
| 0.4.3 | 25 Nov | Round 8 fixes |
| 0.4.4 | 25 Nov | Round 9 fixes (three independent reviews) |
| 0.4.5 | 26 Nov | Round 10 fixes |
| 0.4.6 | 26 Nov | Round 11 fixes (head b25af0b); the VERSION file says 0.4.6 |

v1: no version number found. Design 19 Nov; deployed dark 20 Nov. Audit log (LOG.md): r1 FAIL, r2 FAIL, r3 and r4 FAIL, r5 and r6 FAIL (the widget did not parse), r7 FAIL, r8 FAIL (2 Medium), r9 FAIL (checked: partly not real). The two-PASS line for 0cec061 in the priority checklist is later than the r9 line in time order, so the log and the checklist are not a single story; see faults.

## 4. How it works

- A small chat widget (a script on the page) talks to a Worker. The Worker answers from a knowledge base first (v1: 65 entries). The AI step is off in v1 (Layer 2 proxy OFF), so it answers only what is in the knowledge base.
- Limits: a Durable Object called LIMITS counts questions per visitor so no one can run up cost.
- Consent: a consent secret (CONSENT_SECRET) signs the visitor's yes before anything is stored.
- v2 adds screenshots, the team e-mail path, team login, AI links, three instances (one per site with its own words and its own knowledge) and a session adapter that can sit on Moneypenny sessions.
- Decisions I1 to I13 are in docs/DECISIONS.md of the v2 repo.
- Wording rules: no tick-boxes anywhere, gentle words, link to terms only.

## 5. How to build, test, deploy, roll back

- v2 tests: bun run test (node-style tests) and bun run test:browser (Playwright, real browser).
- v1: no test command recorded in my notes (unchecked).
- Deploy: not done for v2. When approved: preview first, record the current deployment id, wrangler deploy, then embed the widget on one page only and look at it. The Cloudflare token location is C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN.
- Rollback: Cloudflare dashboard, Workers, moneypenny-chat, Deployments.
- Do not deploy either build until the owner chooses which is THE chat.

## 6. Tests

- v2: 426 tests in 37 files, passing per the repo notes at 0.4.6. Browser tests: 15 passed on 0.4.2 and 0.4.3, NOT rerun on 0.4.4, 0.4.5 or 0.4.6. I did not rerun anything today (machine memory).
- v1: unchecked.

## 7. Audit history

- v2: rounds 1 to 11 of fixes, each from two or three independent reviews (round 7 was found with a real browser). Round numbers match the version notes in section 3.
- v1: LOG.md rounds r1 to r9 all failed as listed above; two PASS on head 0cec061 recorded in the priority checklist.
- Details in audits.csv.

## 8. Owner rulings that apply

- One chat for all products and sites; Moneypenny is both the chat and the wallet (26 Nov).
- Which build is THE chat: owner to pick (open).
- Gentle wording, no "I agree" boxes (23 Nov). Wording tone: flowery and favouring the user; no blunt "We do not" (1 Nov).
- Say only what is true in code (fairness wording).
- Payments via IT Services and Razorpay only; the chat never takes money itself.

## 9. Known faults and pending work

- The owner has not chosen between v1 and v2 (pending line 292; checklist 35 and 36).
- v1: the log says r9 failed while the checklist says two PASS on 0cec061; the order in time and what was fixed between them is unchecked.
- v2: PR #1 unmerged; browser tests not rerun after 0.4.3; the repo main branch is README only.
- The widget file /mpc/widget.js is 404 on every site, so even a deployed worker would not show.
- Layer 2 AI proxy is off in v1; turning it on costs money and needs the owner's go (token budget rule).

## 10. Where to find more

- v2 repo: README.md, CHANGELOG.md, docs/DECISIONS.md.
- v1: marketing-ledger/moneypenny-chat (design, LOG.md); PRIORITY-CHECKLIST-2026-11-19.md.
- ops-register: state/STATE-PLATFORM-2026-12-02.md, pending.csv lines 292 and nearby, checklist-50.csv 35 and 36.
- Memory notes: moneypenny-common-chat-and-wallet-2026-11-26, gentle-words-no-agree-rule-2026-11-23, wording-tone-rule-flowery-2026-11-01.

## 11. First 5 steps for a fresh session

1. Read GATES.md, NOW.md and STATE-PLATFORM.
2. Ask the owner which build is THE chat before touching either.
3. For v2: check out origin/cloud/chat-fixes-7-2026-11-25 or the PR #1 branch, run bun run test (one command at a time).
4. Rerun bun run test:browser before any merge, since it was not rerun after 0.4.3.
5. After a decision, update this file and the registers the same day.
