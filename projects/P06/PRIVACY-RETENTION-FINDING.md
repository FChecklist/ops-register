# P06-F: private retention, what the code does (13 Dec 2026, read-only)

Two documents disagree:
- docs/PRIVACY.md (townhall-records): "The retention period for private data is an open owner/lawyer decision (OPEN-QUESTIONS #4, #18)."
- docs/COMPLIANCE-MAP.md: "Private details are erased automatically after the retention period (default 365 days after the report, never shorter than the pack's record-keeping period); erasure on request any time."

What the code does (apps/api/src/handler.ts at 87cf24d86d27, the 0.3.9 branch; not in any deployed version yet):
1. An automatic retention step exists. It runs inside the internal tick route (POST /api/internal/tick, called every minute by apps/cron/worker.mjs). For each event published before the retention period ends, it destroys the event key (event_keys.wrapped_key set to NULL, destroyed_ms recorded, a key_destroyed log entry written). The private details become unreadable. The public record is not changed.
2. The period is the rule parameter privacy.retentionDays; if missing, the code uses 365 days after the report's publication. retention.years (years times 365) is also honoured, whichever is longer.
3. Erasure on request exists: POST /api/events/:id/privacy/erase (staff, erase_data permission), and the per-subject key path (contacts erased for one person when that person's key is destroyed).

So the statement in COMPLIANCE-MAP is true of the code (automatic erasure after 365 days by default, on the 0.3.9 branch), and the statement in PRIVACY.md is true of the owner's decision (the period is not decided by the owner or a lawyer; 365 is a code default, not an approved value).

One true statement for both documents (to be approved by the owner and lawyer, not written by this session as a legal position):
"Private details are erased automatically by the system once the retention period after publication has passed. The period is set per event by the retention rule. Until the owner and a lawyer confirm the period, the system uses 365 days after publication as the default, which is a technical default and not a confirmed legal period. Erasure on request is also available."

Action for docs: PRIVACY.md should replace "open owner/lawyer decision" with the statement above and mark the 365-day default as unconfirmed; COMPLIANCE-MAP should keep its erasure row but say "default 365 days, unconfirmed by owner or lawyer". Both wordings are for owner and lawyer approval.

Not verified: whether the tick route has run on any deployed environment (no deployed app yet); the live effect depends on the cron worker being deployed (see the deploy plan).
