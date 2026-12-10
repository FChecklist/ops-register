# Owner decisions, 10 Dec 2026 (record AUD-P567-2026-12-10-DEC)

1. Group codes CORP_TAMBOLA, TOWNHALL, VERIDIAN: APPROVED (update PROJECTS.json status to confirmed).
2. Townhall "I agree" checkbox: REMOVE.
3. Meetings and elections: BUILD. Separate for HOA (USA) and RWA (INDIA), flowing through ONE shared meetings gateway and ONE shared elections gateway. Do not duplicate code per country.
4. DPDP veridian-dpdp repo: RESYNC from compliance-tracker dpdp-app.
5. Townhall payment key: DO NOT ROTATE now. Key stays; keep the public-repo finding open and report it.

Rules still in force: no live money change without yes; release flow = branch, failing test first, 2 audits on exact head, rollback id recorded before deploy, deploy only on 2 PASS.
