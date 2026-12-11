
## 11 Dec 2026, 08:2x IST: input audit of the Bingo claims route (S-B)
- Body size: capped at 4096 bytes (worker.ts MAX_BODY). Max 7 claims per request.
- pid: must be a string; used only in parameterised SQL (participant lookup). Not length-checked separately; bounded by the 4 KB body cap.
- pattern: must be in PATTERNS (HOUSE_ORDER + "lucky"), else dropped.
- idx: integer 0..74; round: integer 1..rounds; else dropped.
- Result: PASS for the input audit of the claims route. Logic audit (claim check) was done in the 1.8.7 audits.
