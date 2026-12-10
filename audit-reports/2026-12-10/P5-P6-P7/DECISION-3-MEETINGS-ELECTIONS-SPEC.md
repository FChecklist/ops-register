# Decision 3: meetings and elections, one gateway, two markets (record AUD-P567-2026-12-10-D3)

Owner (10 Dec 2026): build meetings and elections. Separate for HOA (USA) and RWA (INDIA). Both flow through one shared meetings gateway and one shared elections gateway. No per-country copy of the code.

Current state (10 Dec, GitHub): FChecklist/meeting and FChecklist/election each have one commit, "Initial commit" (28 Nov). Not live, no DNS. Elections code also sits dark inside voter-list 0.26.x (CL-TOWNHALL-06). Townhall app (townhall-records apps/api, 0.3.2) is merged but not deployed.

Design (to confirm in the build PRs):
1. One meetings gateway (meeting repo): a single API that takes a market field (US or IN) and applies the market rules from a table, not from forked code.
2. One elections gateway (election repo): same pattern, for ballot and result rules per market.
3. Market rules table: US = USD wording, US date and time, US phone; IN = INR and rupee wording, IST, Indian phone; no mixing of currency labels on one page.
4. Each product page (hoa.townhall-records.com = US, rwa.townhall-records.com = India) calls the gateway with its market code. Neither page holds its own rules.
5. Reuse first: voter-list and townhall-records already have US and India wording rules; read them and reuse, do not re-write.
6. Data: one shared database per gateway; no personal data in public repos; no payment in this build (payment stays OFF, Moneypenny credits later).
7. Consent: same button-acceptance rule as Decision 2 (no tick box).

Milestones (each its own PR, failing test first, two audits on the exact head, rollback id before deploy):
- M1 Spec and tests (this folder). Owner review.
- M2 meeting gateway: create, invite, agenda, minutes; market field; tests for US and IN.
- M3 election gateway: ballot, count, result; tests for US and IN.
- M4 hoa page and rwa page wiring to both gateways (no own rules).
- M5 deploy meetings.townhall-records.com and elections.townhall-records.com only after owner yes and a DNS decision (DNS is external: owner yes).

Not done in this turn: M1 owner review, M2 onward. Nothing deployed. No DNS change.

## Owner approval (10 Dec 2026)
- M1 spec APPROVED by owner. Next milestone: M2 meeting gateway (create, invite, agenda, minutes; market field US or IN; failing test first; two audits before any deploy).
- M2 not started in code yet. No deploy, no DNS change.

## 10 Dec 2026 status
- P5 Housie claim-hold fix: corporate-tambola PR 62 (1.17.12), keeps every hold; drift test; NOT deployed (audits pending).
- M2 meeting gateway: FChecklist/meeting PR (0.1.0), 10 tests pass; NOT deployed.
- Townhall app box hide: townhall-records PR 26; NOT deployed. DPDP resync: veridian-dpdp PR 4; NOT deployed.
