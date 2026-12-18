# ROUND 3 SWEEP PROMPT S03-GROK for Grok: false-success sweep across all products

PROMPT ID: S03-GROK
STORED AT: ai-prompts/SWEEP/prompts/S03-GROK.md
YOUR REPLY WILL BE STORED AT: ai-prompts/SWEEP/replies/S03-GROK-R.md
CLOCK: all times are GitHub UTC (GMT). This prompt was written at 2026-12-18 05:40 UTC. The GitHub commit time of this file is the official issue time. You cannot see a clock: copy the issue time and mark your own times 'AI-stated, UTC, unverified'.
THE BIG PRINCIPLE: everything in the product, website and webpage must be super simple for a human to understand and operate.
STRATEGY: ai-prompts/STRATEGY.md (read it first if you can; if you cannot, this file is enough). In round 3 each AI does ONE type of work across ALL products, by what it is best at.

## THE FIVE QUESTIONS
- WHAT: act as a senior tester and developer: sweep all products for saves, joins, payments and publishes that show success without server confirmation.
- WHERE: only the files and text listed in this prompt.
- WHY: so the owner can finish Phase 1 (100 percent quality check and audit pass) of products P05 to P13, then Phase 2 (commercial release). The owner is not a coder: be plain.
- WITH WHOM: alone. The project manager (Claude) confirms each finding; a different AI may be asked to confirm it.
- WHEN: one reply. Order: read, then sweep, then findings, then cleared list.

## RULES
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file, with a line number) or GUESS. Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you saw the output. A desk-check is a paper walk-through, not a test.
- Do not read the replies/ folders and do not read other AIs' answers.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name file and line, never the value.
- No legal wording for products. Say 'draft for the owner and a lawyer'.
- Your suggestions and patches are leads only. Nothing you write is merged or deployed without CI and two independent audits. The project manager checks every claim.

## YOUR TYPE OF WORK: THE FALSE-SUCCESS SWEEP (shown is not saved)
Task: in every product below, find every place where the screen says saved, done, published, paid, joined, sent or success BEFORE the server has confirmed it, or where a wrong-shaped or empty server reply is treated as success, or an error is turned into success. This is the bug class that failed Housie PR 74 three audit rounds.
For each network call below decide: (1) does the code check the HTTP status AND that the reply has the field it needs? (2) what does the user see on failure, on a timeout, on a 2xx reply with the wrong shape? (3) can a double tap send it twice? Give file, line and a one-line fix. Patches as text are welcome.
Products and commits scanned (read from the default branch on 2026-12-18 05:40 UTC):
- corporate-tambola branch master commit 81b585038189b3f7f978b7af938b6e55e8e88a95
- corporate-bingo branch master commit 31e2fbbd5bfb0c4dd164213b717d4b6103d34458
- corporate-luckydraw branch feat/luckydraw-on-engine-2026-10-31 commit 5c9341741b9c9345b788f5c63e0410448c321855
- townhall-records branch townhall-items-2026-11-02 commit 5d957104717e2a3eba73b0eb054b395171a16d7a
- veridian-dpdp branch main commit e0e9ad8ae1c9c7f8fc6e1538d475e62260249536
- projexa branch main commit aa479f8e1ff5298d3df5ded620d3f9629bc236cf
- rajatsir-site branch master commit b7243277e3b6801ea73971865bc4279077dec79c
- vastu-draw branch main commit 34eacb0a9d9480423f098982300d9867dbd2e24e
- sumeet-vastu branch main commit d3d7d507ac0bdbf12a9fb5fbe42d9538ca6f0047

Files with network calls, most calls first (open each raw link; the list is a starting point, not the limit):
- veridian-dpdp: dpdp-app/src/lib/api.ts (96 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/dpdp-app/src/lib/api.ts
- veridian-dpdp: supabase/functions/dpdp-pay/index.ts (19 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-pay/index.ts
- veridian-dpdp: supabase/functions/dpdp-audit/handler.ts (15 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-audit/handler.ts
- corporate-bingo: apps/web/public/control.js (12 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/web/public/control.js
- corporate-bingo: apps/web/public/zc.js (12 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/web/public/zc.js
- corporate-bingo: packages/beacon/src/control-browser.ts (12 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/packages/beacon/src/control-browser.ts
- corporate-luckydraw: apps/web/public/control.js (12 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/web/public/control.js
- corporate-luckydraw: packages/beacon/src/control-browser.ts (12 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/packages/beacon/src/control-browser.ts
- corporate-tambola: apps/web/public/zc.js (11 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/zc.js
- veridian-dpdp: supabase/functions/dpdp-lifecycle-email/index.ts (11 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-lifecycle-email/index.ts
- corporate-tambola: tools/sim2/campaign/crowd2.ts (10 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/campaign/crowd2.ts
- veridian-dpdp: supabase/functions/dpdp-track/handler.ts (9 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-track/handler.ts
- projexa: src/components/shell/M24Shell.tsx (9 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/src/components/shell/M24Shell.tsx
- veridian-dpdp: supabase/functions/dpdp-pay/ledger.ts (8 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-pay/ledger.ts
- projexa: src/components/MoMObjectClient.tsx (8 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/src/components/MoMObjectClient.tsx
- projexa: src/components/PayrollClient.tsx (8 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/src/components/PayrollClient.tsx
- vastu-draw: sync-relay/worker.js (8 network calls) https://raw.githubusercontent.com/FChecklist/vastu-draw/main/sync-relay/worker.js
- projexa: src/components/FloorPlanEditorClient.tsx (7 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/src/components/FloorPlanEditorClient.tsx
- projexa: src/lib/px-api.ts (7 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/src/lib/px-api.ts
- corporate-tambola: tools/sim2/lib/api.mjs (6 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/lib/api.mjs
- corporate-bingo: tools/sim2/lib/api.mjs (6 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/tools/sim2/lib/api.mjs
- corporate-luckydraw: tools/sim2/lib/api.mjs (6 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/tools/sim2/lib/api.mjs
- veridian-dpdp: dpdp-app/scripts/check-public-surface.mjs (6 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/dpdp-app/scripts/check-public-surface.mjs
- veridian-dpdp: supabase/functions/dpdp-invoice-email/index.ts (6 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-invoice-email/index.ts
- veridian-dpdp: supabase/functions/dpdp-partner-email/index.ts (6 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-partner-email/index.ts
- projexa: scripts/verify/projexa-api-live-smoke.mjs (6 network calls) https://raw.githubusercontent.com/FChecklist/projexa/main/scripts/verify/projexa-api-live-smoke.mjs
- corporate-tambola: apps/edge/src/pay.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/edge/src/pay.ts
- corporate-tambola: apps/web/public/board.js (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/board.js
- corporate-tambola: apps/web/public/control.js (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/control.js
- corporate-tambola: apps/web/public/zsw.js (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/apps/web/public/zsw.js
- corporate-tambola: packages/beacon/src/control-browser.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/packages/beacon/src/control-browser.ts
- corporate-tambola: tools/sim/payments.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim/payments.ts
- corporate-tambola: tools/sim2/crowd.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/crowd.ts
- corporate-tambola: tools/sim2/scenarios/matrix/gen-organizer.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/scenarios/matrix/gen-organizer.mjs
- corporate-tambola: tools/sim2/scenarios/matrix/gen-people.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/scenarios/matrix/gen-people.mjs
- corporate-tambola: tools/sim2/scenarios/ui/run.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-tambola/master/tools/sim2/scenarios/ui/run.mjs
- corporate-bingo: apps/web/public/zsw.js (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/apps/web/public/zsw.js
- corporate-bingo: tools/sim2/crowd.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/tools/sim2/crowd.ts
- corporate-bingo: tools/sim2/scenarios/matrix/gen-people.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/tools/sim2/scenarios/matrix/gen-people.mjs
- corporate-bingo: tools/sim2/scenarios/ui/run.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-bingo/master/tools/sim2/scenarios/ui/run.mjs
- corporate-luckydraw: apps/web/public/zsw.js (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/apps/web/public/zsw.js
- corporate-luckydraw: tools/sim2/crowd.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/tools/sim2/crowd.ts
- corporate-luckydraw: tools/sim2/scenarios/matrix/gen-people.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/tools/sim2/scenarios/matrix/gen-people.mjs
- corporate-luckydraw: tools/sim2/scenarios/ui/run.mjs (5 network calls) https://raw.githubusercontent.com/FChecklist/corporate-luckydraw/feat/luckydraw-on-engine-2026-10-31/tools/sim2/scenarios/ui/run.mjs
- veridian-dpdp: supabase/functions/dpdp-audit-lifecycle/handler.ts (5 network calls) https://raw.githubusercontent.com/FChecklist/veridian-dpdp/main/supabase/functions/dpdp-audit-lifecycle/handler.ts

Housie organizer save flow (apps/web/public/zc.js, zc-flow-tambola.js, apps/edge/src/worker.ts in corporate-tambola) is the most important place: open it first. Known open item: the Housie step-1 reload bug (PR 74) and the all-calls hardening (PR 77). Do not repeat these known facts: Grok P07-002 findings on DPDP (copy-store.ts, PaymentDue.tsx, api.ts) are already recorded; add new ones only.


## HOW TO REPLY (exactly this format, one reply)
Line 1: PROMPT ID: S03-GROK
Line 2: AI: Grok | Model/version you are | Issue time copied: 2026-12-18 05:40 UTC | Your time: <UTC, AI-stated, unverified>
A. VERDICT: ten lines at most.
B. FINDINGS table. Columns: Finding ID (S03-GROK-F01, F02, ...), UTC time, Product, File path (and raw link), Line, VERIFIED or GUESS, Severity (Critical / Major / Minor), What is wrong in plain words, Suggested fix (one line; a patch as text is welcome).
C. CLEARED: the calls or files you checked and found safe, with the reason (so we do not re-check them).
D. WHAT I COULD NOT OPEN OR CHECK.
Severity: Critical or Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. The rest is Minor.