# ai-prompts: prompts for free AI chat models, and their replies (history kept here)

Why: AI models change; the history stays in ops-register. Folders: ai-prompts/<P05..P13>/prompts/ and /replies/. Rules: GUARDRAILS.md. Written 2026-12-18 04:58 UTC.

How: the owner pastes the short line for a prompt into the named AI. The AI reads the prompt file on GitHub and replies. The owner pastes the reply to Claude (or the AI writes it into the Google Sheet 'AI-Replies' where it can). Claude saves it to the reply path and checks every claim against the code.

| Prompt ID | AI | Prompt file | Reply file |
|---|---|---|---|
| P05-001 | ChatGPT | ai-prompts/P05/prompts/P05-001-ChatGPT.md | ai-prompts/P05/replies/P05-001-R-ChatGPT.md |
| P06-001 | Gemini | ai-prompts/P06/prompts/P06-001-Gemini.md | ai-prompts/P06/replies/P06-001-R-Gemini.md |
| P07-001 | Grok | ai-prompts/P07/prompts/P07-001-Grok.md | ai-prompts/P07/replies/P07-001-R-Grok.md |
| P08-001 | Meta AI | ai-prompts/P08/prompts/P08-001-Meta.md | ai-prompts/P08/replies/P08-001-R-Meta.md |
| P09-001 | GitHub Copilot (chat) | ai-prompts/P09/prompts/P09-001-GitHub.md | ai-prompts/P09/replies/P09-001-R-GitHub.md |
| P10-001 | Copilot (Microsoft) | ai-prompts/P10/prompts/P10-001-Copilot.md | ai-prompts/P10/replies/P10-001-R-Copilot.md |
| P13-001 | Copilot (Microsoft) | ai-prompts/P13/prompts/P13-001-Copilot.md | ai-prompts/P13/replies/P13-001-R-Copilot.md |

TEMPLATE.md is the skeleton for new prompts (serial 002 and on).

## Round 2 (self-contained: evidence is copied inside the prompt file, code is linked as raw files)

Reason: in round 1 (4:58 UTC, 18 Dec) Meta AI and one other AI opened only the prompt file, Microsoft Copilot could not open it at all, and no product finding came back. See the three reply records in each replies/ folder.

| Prompt ID | AI | Prompt file (raw link form is in the chat message to the owner) |
|---|---|---|
| P05-002 | ChatGPT | ai-prompts/P05/prompts/P05-002-ChatGPT.md |
| P06-002 | Gemini | ai-prompts/P06/prompts/P06-002-Gemini.md |
| P07-002 | Grok | ai-prompts/P07/prompts/P07-002-Grok.md |
| P08-002 | Meta | ai-prompts/P08/prompts/P08-002-Meta.md |
| P09-002 | GitHub | ai-prompts/P09/prompts/P09-002-GitHub.md |
| P10-002 | Copilot | ai-prompts/P10/prompts/P10-002-Copilot.md |
| P13-002 | Copilot | ai-prompts/P13/prompts/P13-002-Copilot.md |

## Replies saved so far

| Prompt | AI | Record | Result |
|---|---|---|---|
| P07-001 | Grok | ai-prompts/P07/replies/P07-001-R-Grok.md | Real evidence; live claims confirmed by PM |
| P05-001 | ChatGPT | ai-prompts/P05/replies/P05-001-R-ChatGPT.md | Restates registry, no code read |
| P08-001 | Meta AI | ai-prompts/P08/replies/P08-001-R-Meta.md | No evidence (could not open files) |
| P13-001 | unknown AI | ai-prompts/P13/replies/P13-001-R-Copilot.md | No evidence |
| P10-001 | Copilot | ai-prompts/P10/replies/P10-001-R-Copilot.md | Could not open the prompt |
| P06-001 | Gemini | ai-prompts/P06/replies/P06-001-R-Gemini.md | Registry-based, price maths confirmed by PM |

## Change: P09 moved to Perplexity

GitHub Copilot refused the P09 prompt (owner, 18 Dec 2026). P09 is now assigned to Perplexity: ai-prompts/P09/prompts/P09-003-Perplexity.md (P09-002-GitHub.md is kept for history and is not used).

## Change 2: P13 to DeepSeek, P09 to the project manager (owner, 18 Dec 2026)

- P13 Sumeet Vastu: DeepSeek. Prompt ai-prompts/P13/prompts/P13-002-DeepSeek.md (the Copilot version P13-002-Copilot.md was removed; it was never sent).
- P09 Rajat Sir: audited by the project manager session (Haiku auditor P09-A1). Perplexity gave no reply; GitHub Copilot refused. Prompt files P09-002-GitHub.md and P09-003-Perplexity.md are kept for history only.

## Round 3 for P13 (2026-12-18 05:33 UTC)

Owner made FChecklist/sumeet-vastu public on 18 Dec 2026 (history of 5 commits scanned first: no secrets, no env files). Prompt: ai-prompts/P13/prompts/P13-003-DeepSeek.md. Round 2 (P13-002) had no code links because sumeet-spec holds one 708-byte file.

## Round 2 replies saved

| Prompt | AI | Record | Result |
|---|---|---|---|
| P07-002 | Grok | ai-prompts/P07/replies/P07-002-R-Grok.md | Very good, verified |
| P05-002 | ChatGPT | ai-prompts/P05/replies/P05-002-R-ChatGPT.md | Good, one exact finding verified |
| P13-002 | DeepSeek | ai-prompts/P13/replies/P13-002-R-DeepSeek.md | Questions only, no code |
| P08-002 | Meta AI | ai-prompts/P08/replies/P08-002-R-Meta.md | Weak on code |
| P10-002 | Copilot | ai-prompts/P10/replies/P10-002-R-Copilot.md | No evidence |

## Round 3 (strategy ai-prompts/STRATEGY.md, written 2026-12-18 05:40 UTC): one type of work per AI across all products

| Prompt ID | AI | Prompt file | Reply file |
|---|---|---|---|
| S03-GROK | Grok | ai-prompts/SWEEP/prompts/S03-GROK.md | ai-prompts/SWEEP/replies/S03-GROK-R.md |
| S03-CHATGPT | ChatGPT | ai-prompts/SWEEP/prompts/S03-CHATGPT.md | ai-prompts/SWEEP/replies/S03-CHATGPT-R.md |
| S03-GEMINI | Gemini | ai-prompts/SWEEP/prompts/S03-GEMINI.md | ai-prompts/SWEEP/replies/S03-GEMINI-R.md |
| S03-DEEPSEEK | DeepSeek | ai-prompts/SWEEP/prompts/S03-DEEPSEEK.md | ai-prompts/SWEEP/replies/S03-DEEPSEEK-R.md |
| S03-META | Meta AI | ai-prompts/SWEEP/prompts/S03-META.md | ai-prompts/SWEEP/replies/S03-META-R.md |
| S03-COPILOT | Microsoft Copilot | ai-prompts/SWEEP/prompts/S03-COPILOT.md | ai-prompts/SWEEP/replies/S03-COPILOT-R.md |
| S03-DEEPSEEK | DeepSeek | ai-prompts/SWEEP/replies/S03-DEEPSEEK-R.md | Good; 3 of 4 checked findings confirmed in code |
| S03-META | Meta AI | ai-prompts/SWEEP/replies/S03-META-R.md | Good; registry count and status findings confirmed |
| S03-CHATGPT | ChatGPT | ai-prompts/SWEEP/replies/S03-CHATGPT-R.md | Good; 3 of 3 findings confirmed |
| S03-GEMINI | Gemini | ai-prompts/SWEEP/replies/S03-GEMINI-R.md | Good on contradictions; 2 over-reaches |
| S03-GROK (by ChatGPT) | ChatGPT via browser | ai-prompts/SWEEP/replies/S03-GROK-R-ChatGPT.md | Partial sweep; 2 of 2 confirmed |

## Browser runs (the project manager sends prompts to the owner's free AI chats through Chrome)

Log: ai-prompts/RUNLOG.csv (one row per run: prompt id, AI, route, device, result, reply record, findings, confirmed, action). Prompts sent only through the browser are stored in ai-prompts/RUN/prompts/ and replies in ai-prompts/RUN/replies/. Findings go into FINDINGS.csv and the scoreboard as before.
