# AI STRATEGY: how the free AI chat models are used to finish Phase 1 (owner approved 18 Dec 2026)

Owner approval: "AI strategy is approved" (chat, 18 Dec 2026). Written by the project manager (Claude). Public file: no secrets, no personal details.

## Principle
Do not give one AI one product. Give each AI the TYPE OF WORK it is good at and let it sweep ALL products (P05 to P13). The AIs find; the project manager confirms; builders fix; two independent audits gate. An AI reply is a lead, never a gate.

## What each AI has shown (rounds 1 and 2, 18 Dec 2026)
| AI | Evidence | Best use |
|---|---|---|
| Grok | Opened live pages and raw code; file, line and patch for each finding; every finding the project manager checked was right | code-level hunting, live-site checks, draft patches |
| ChatGPT | Opened raw files; one exact verified finding; sorted safe from unsafe calls honestly | reading code flow by flow, real-versus-harmless judgement, judging fixes |
| Gemini | Strong on long documents; caught a real price-maths conflict; blocked on source files | contradictions between documents, arithmetic, test design |
| DeepSeek | Cannot fetch; good analysis of pasted text; good questions on unclear requirements | requirements: ambiguous or missing, requirement-to-code trace |
| Meta AI | Cannot fetch code; found count conflicts in the registry | counting, status and registry consistency |
| Microsoft Copilot | Fetched nothing in two rounds | only with pasted text: writing tests, small code reviews |

## Work types (round 3, prompts S03-*)
| Prompt | AI | Type of work | Across |
|---|---|---|---|
| S03-GROK | Grok | false-success sweep: shown is not saved, wrong-shaped reply treated as success | all products |
| S03-CHATGPT | ChatGPT | swallowed errors and data integrity: hidden failures, zero-row writes, double submit | all products |
| S03-GEMINI | Gemini | documents against behaviour: privacy, terms, prices, arithmetic | DPDP, RajatSir, Vastu Draw, Townhall prices |
| S03-DEEPSEEK | DeepSeek | requirements trace: 19 requirements to code and tests | P13 Sumeet Vastu |
| S03-META | Meta AI | registry hygiene: versions, counts, stale files | registry, all products |
| S03-COPILOT | Microsoft Copilot | write the tests that fail today | Housie claimhold, DPDP copy store, generic helper |

## The loop
1. FIND: an AI sweeps its type of work. Every finding gets an ID in the reply and a row in FINDINGS.csv.
2. CONFIRM: the project manager checks every Critical or Major in the code or on the live site; a different AI may be asked to confirm or refute with file and line. Only confirmed items go on.
3. FIX: a builder fixes the whole class, not one symptom. An AI patch is a head start, not a merge.
4. GATE: green CI on the exact commit, two independent audit PASSes on the exact commit (any Major or Critical is a FAIL), then the project manager merges and deploys.
5. SCORE: SCOREBOARD.md counts confirmed findings over checked findings per AI. More work goes to the ones that are right.

## Limits of each AI (how prompts are built)
- Fetchers (Grok, ChatGPT): a short prompt with raw links to the files.
- Non-fetchers (Gemini on source, DeepSeek, Meta, Copilot): a self-contained prompt with the text or code inside, about 40 KB at most (free chats cut long input).
- Independence: no AI reads another AI's reply. A cross-check uses a fresh prompt that names only the file and line.

## Fixed rules
- "100 percent" is the fixed definition in portfolio/AI-REVIEW-ANALYSIS-AND-PHASE1-PLAN-2026-12-17.md. No AI redefines it.
- No legal wording from an AI goes into a product. Drafts for the owner and a lawyer only.
- Only public material goes to an AI. No secrets, keys, PAN, bank details or personal contact details in a prompt or a reply.
- Times: GitHub UTC (GMT). The commit time of a file is the official time; an AI cannot see a clock.
- Every prompt and every reply is kept in this folder (prompts/ and replies/ per product, SWEEP/ for round 3). Replies are saved as summaries with the project manager's verification notes, with the AI named.

## IDs and places
- Product rounds: P05-001, P05-002 ... (ai-prompts/P05/prompts/, replies/).
- Sweep rounds: S03-<AI> (ai-prompts/SWEEP/prompts/S03-GROK.md; reply ai-prompts/SWEEP/replies/S03-GROK-R.md). Findings: S03-GROK-F01 and so on.
- All findings: ai-prompts/FINDINGS.csv. Scores: ai-prompts/SCOREBOARD.md.
