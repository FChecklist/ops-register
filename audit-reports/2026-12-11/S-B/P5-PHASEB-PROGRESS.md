
## 11 Dec 2026, 08:2x IST: input audit of the Bingo claims route (S-B)
- Body size: capped at 4096 bytes (worker.ts MAX_BODY). Max 7 claims per request.
- pid: must be a string; used only in parameterised SQL (participant lookup). Not length-checked separately; bounded by the 4 KB body cap.
- pattern: must be in PATTERNS (HOUSE_ORDER + "lucky"), else dropped.
- idx: integer 0..74; round: integer 1..rounds; else dropped.
- Result: PASS for the input audit of the claims route. Logic audit (claim check) was done in the 1.8.7 audits.

## 11 Dec 2026, 08:4x IST: Bingo steps 27-32 (S-B)
- 27 (claim-pause readers): big.js and zc.js each call cleanHolds (the capped cleaner). PASS (code).
- 28 (first audit failed check): the 8d5ebd9 failure (holds past 20; game log; claims route) is fixed in 5bd6134 and the 1.8.7 audits; PASS (evidence: audit-reports/2026-12-08/bingo-186-A.md vs AUDIT-BINGO-CLAIMCHECK-9c58385-2026-12-10.md).
- 29 (output audit of claim and result pages): NOT RUN in this hour (needs a browser run; owner walk).
- 30 (payment OFF; old pay routes 410): worker.ts OWN_ORDER routes return 410 pay-in-console when own pay is not allowed. PASS (code). Live /health not read.
- 31 (139 mark on every page): all 4 checked pages in apps/web/public carry the Devanagari mark, and no page lacks it. PASS (code). Live about page carries it.
- 32 (legal links 200): live /terms, /privacy, /refund-policy, /about each return 200 after redirect. PASS (live).

## 11 Dec 2026, 09:2x IST: Housie route audit (S-B), steps 16-17 (route auth and input)
Evidence: corporate-tambola fix branch head b4f6d09 (live 1.17.12), apps/edge/src/worker.ts, 59 action handlers.
- 52 guarded by can(a, e) / deny(), or a participant and seat check.
- go, pause, resume, stop, extend (Start and Pause): control messages verified against the organizer key in publishControl (packages/beacon/src/control.ts line ~538: 403 if the signature does not match). PASS.
- bogey: checks the participant, the blocked flag, and check-in before writing. PASS.
- join, leave, seats, results, claims: participant or public by design; claims checks participant and seat. PASS (route level).
- Step 16 (route list and auth): DONE. Step 17 (input audit of create-game) NOT RUN this hour.
