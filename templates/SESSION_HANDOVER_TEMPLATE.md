# Session handover: <PROJ_CODE or area>, <date and IST time>

Save as `handoff/HANDOFF-<PROJ_CODE>.md` in your own worktree, push it, and link it in `operations/SESSION_HANDOVER.md`. Keep it short.

## Who and what
- Session name and id (if known): UNKNOWN is allowed.
- Task (one sentence, as the owner worded it):
- Working folder and branch:
- Status line: [Model: <name> | Effort: <level> | Project: <PROJ_CODE> | Domain: <category> | Checklist: <CL-AREA> | Version: <vX.Y.Z>]

## Completed
Numbered. Each item has evidence (SHA, PR number, file path, test count, date).

## Decisions
Each decision: what, why in one sentence, who decided (owner, or "recommended option, owner delegated"), and the line in operations/DECISION_REGISTER.md.

## Open and blocked
- OWNER-NEEDED: one line per question, exact wording.
- BLOCKED: what, and what unblocks it.

## Next step
One step, specific enough for a new session with no memory. Name the file to open first.

## Do not repeat
Work already in an open PR or merged (PR numbers).

## Checks before you stop
- Pushed? YES/NO
- NOW.md line written? YES/NO
- Heavy jobs still running (names, PIDs)? NONE / list
