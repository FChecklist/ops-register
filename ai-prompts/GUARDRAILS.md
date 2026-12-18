# AI GUARDRAILS (fixed rules for every AI prompt)

Last written: 2026-12-18 04:58 UTC (GitHub UTC / GMT). Owner: Rajat Agarwal. Applies to every prompt in ai-prompts/.

## Clock
All times are GitHub UTC (GMT). The commit time of a file on GitHub is the official time. An AI cannot see a clock: it copies the prompt's issue time and marks its own times 'AI-stated, UTC, unverified'.

## The five questions every prompt answers
WHAT to do, WHERE to look, WHY, WITH WHOM, WHEN. See the box at the top of each prompt.

## Rules
- READ ONLY. You cannot and must not change anything. You suggest.
- Mark every finding VERIFIED (you read it in a named file or page) or GUESS (you did not). Say 'I could not open X' instead of guessing.
- Never say a test passed, a page opened, a payment worked or a build ran unless you actually saw the output. 'Smoke test' here means a desk-check on paper: walk each screen and flow in the code and pages and say where it would break. It is not a real test.
- Do not read the replies/ folders. You must judge on your own.
- No secrets, keys, personal phone numbers or emails, PAN or bank details in your reply. If you find one, name the file and line, not the value.
- No legal wording for the product. Say 'draft for the owner and a lawyer'.
- Your suggestions and code patches are leads only. Nothing you write is merged or deployed without CI and two independent audits.

## Evidence words
VERIFIED = read in a named file or page. GUESS = not read. Severity Critical/Major = data loss, privacy leak, false success message, broken main flow, wrong money or maths, false legal or privacy statement. Minor = the rest.

## IDs
Prompt ID P05-001 (product, serial). Finding ID P05-001-F01. Reply starts with the line 'PROMPT ID: P05-001'. Stored at ai-prompts/P05/replies/P05-001-R-<AI>.md.

## Who stores what
The project manager (Claude) saves each reply to its path, with the AI name, the paste time and the GitHub commit time. A reply is a lead, never a gate. Release gates stay as in GATES.md: green CI and two independent audit PASSes on the exact commit.

## Public repo warning
ops-register is public. Never put secrets, keys, personal contact details, PAN or bank details in a prompt or a reply.
