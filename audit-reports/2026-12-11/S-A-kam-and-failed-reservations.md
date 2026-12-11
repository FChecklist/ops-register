# S-A, 11 Dec 2026: KAM mail check, failed send reservations, merges

Read-only checks unless stated. Times IST from Get-Date.

## 1. Was KAM mail going out? (Outlook, rajatagarwal@infisuite.com, read only)
- Sent Items: 30 Nov 100 mails, 1 Dec 85 mails, nothing after 1 Dec 16:15 (Outlook time).
- KAM tracker (local copy): 82 first mails on 1 Dec. Small difference (85 vs 82), same stop date.
- Outbox: 8 old items from 24 Jul 2025 (unrelated), no KAM mail stuck.
- Inbox since 1 Dec: 0 bounce-like notices, 11 other threads (BSNL, tender). No KAM replies or bounces since 1 Dec.
- Conclusion: no KAM mail has gone out since 1 Dec, and no bounce or reply has arrived since then. The flow is reported on, so it is either stopped, failing, or not sending. Cloud run history is needed (owner).

## 2. What the 164 "failed" send reservations are (marketing database, read only)
- Before sending, the sender writes a row to `sends` (a reservation). If the send fails, the row stays marked `failed`.
- 164 failed rows, covering 117 contacts.
- 33 of those contacts are still locked for 6 months (lock_until after 11 Dec).
- The other 131 rows belong to contacts still marked `new` (not locked).
- Decision needed (database write): release the locks, or keep them until the cause of the failure is known.

## 3. Merges (owner approved, state checked clean)
- ops-register PR #35 (P1 brand map, ASTROVASTU = vastu-draw.pages.dev) merged.
- ops-register PR #37 (VDRW group, vastu-draw.pages.dev) merged.

## 4. Marketing site
- SEND_ENABLED secret removed; redeploy 680903a2 at c8db87b (rollback 0899053f). Login gate checked.

## 5. New contacts
- Owner approved saving a new contact batch. Research has not started; a local staging file exists (0 rows). Next: a pilot batch of 10 verified rows (HOA, USA) before the full 50, each with a source URL.

## Owner decisions open
1. Check the KAM flow run history in Power Automate (screenshot or export).
2. Release or keep the 33 locks on failed reservations?
3. Start the 10-row pilot contact batch now?
