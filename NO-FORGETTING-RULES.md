# How BOSS must not forget (owner question 2 Dec 2026). Applies to every session, including after a context reset.

Cause: an AI session has a limited working memory. When it fills, the older part is squeezed into a short summary and details are lost (this happened to the BOSS session on 2 Dec: Moneypenny chat and credits were built in Nov, but the squeezed session only remembered "chat build not evidenced").

Rules (mandatory):
1. NEVER write "not built", "not evidenced", "unknown" or "not started" about anything until you have searched ALL FIVE places: (a) memory index + index-archive (grep the keyword), (b) ops-register products.csv / releases.csv / pending.csv / audits.csv, (c) marketing-ledger (grep -ril keyword; plans/, boss/, <product>/LOG.md), (d) the product's own repo (CHANGELOG, KNOWLEDGE.md, git log), (e) the live site (/version.json). Quote what each said. Wrong "not built" claims cost the owner time.
2. Start of every session and after every context reset: read NOW.md, MASTER-PLAN-100-2026-12-02.md, BOSS-PROMPT.md, then run `grep -ri <topic>` before answering any question about status.
3. Write down as you go, not at the end: after every merge/deploy/decision, one row in releases.csv/audits.csv/pending.csv AND one line in NOW.md AND a memory note for owner rulings. A fact that is not written in git does not exist for the next session.
4. Every product repo keeps KNOWLEDGE.md (what it is, how it works, live version, rollback id, open faults, owner rulings). A session works from that file, not from memory of chat.
5. Owner rulings (verbatim, with date) go to the memory folder AND ops-register OWNER-RULINGS section of BOSS-PROMPT.md. Never paraphrase a ruling away.
6. Keep each session short: one task per builder/auditor session, hand over by file (brief in, report out). BOSS does not hold detail in its head; it holds the index.
7. Before a context squeeze is likely (long session), run `/compact` with a focused summary or save a "state" file (NOW.md) first; after the squeeze, re-read it.
8. Verify then claim: status words Built / Audited / Live / Proven with evidence (sha, deploy id, URL) or say "unchecked".
