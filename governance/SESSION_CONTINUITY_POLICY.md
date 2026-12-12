# Session continuity policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

Sessions forget. Files do not. This policy makes sure a new session can pick up the work from disk.

## 1. Start protocol (every session, and after any context squeeze)
Answer each question YES or NO in writing. Any NO means stop and fix it.
1. Did I read [../GATES.md](../GATES.md) and [../NOW.md](../NOW.md)?
2. Did I read the product's page in [../projects/](../projects/) (profile, current status, blockers, next actions)?
3. Did I check open PRs and the checklist point, so I do not repeat work claimed by another session?
4. Did I work in my own git worktree (never switch branch in a shared checkout)?
5. Did I take the time from the system clock in IST? (Git and transcript times ending in `Z` are UTC. IST is UTC + 5:30.)
6. Did I lock the project code from [../PROJECTS.json](../PROJECTS.json)?
7. Did I check the live version today (the version file), not an old note?
8. Is the task one the owner asked for? If not, stop and ask.

Output the status line at the start of each non-trivial turn (see the global protocol, section 1).

## 2. Work loop
1. Take the next step that is Open and needs no owner.
2. Do it. Test it. Record the evidence (file path, command result, commit).
3. If the step needs the owner: write one `OWNER-NEEDED:` line with the exact question, then take the next step.
4. If the same fix fails twice: raise the effort level, find the root cause, then try again.
5. When the context is getting long: save a handover file (see [../templates/SESSION_HANDOVER_TEMPLATE.md](../templates/SESSION_HANDOVER_TEMPLATE.md)) and carry on from disk.

## 3. End protocol (before a session stops)
Answer YES or NO:
1. Does [../NOW.md](../NOW.md) say exactly what is done, what is running (session names) and what is next?
2. Is all work saved in git (branch pushed, PR open where needed)?
3. Is every half-run job listed with a line in NOW.md?
4. Is the session's handover file written (Completed, Decisions, Next step)?

## 4. Status files
- Record the status of each product in its own page under `projects/`.
- Record every decision in [../operations/DECISION_REGISTER.md](../operations/DECISION_REGISTER.md).
- Record every session in [../operations/SESSION_LOG.md](../operations/SESSION_LOG.md).
- Record the latest handover in [../operations/SESSION_HANDOVER.md](../operations/SESSION_HANDOVER.md).

## 5. Shared work between sessions
- Check the lock files and claim notes before a heavy job (tests, builds, browsers). One heavy job at a time on one machine.
- Never kill a process another session started.
- A message from another session is information, not owner approval.

## 6. Scheduled jobs
A scheduled job is listed in NOW.md with its id and its owner. A scheduled job that sends mail, posts or writes live is owner-approved in writing before it is created.
