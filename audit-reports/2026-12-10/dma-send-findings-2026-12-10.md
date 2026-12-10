# dailymarketingactivities: send findings, 10 Dec 2026 (read-only)

| Question | Finding | Evidence |
|---|---|---|
| What sent the 4 Dec mail | Daily sender in the marketing database. 309 attempts 12:09-12:29 IST (06:39-06:59 UTC) under sender IDs lisa, jia, riya, tia. 145 ok (provider message id), 164 failed (no provider id). First-contact mails. | D1 `sends` grouped by sender, kind, result (counts only, no addresses) |
| Who triggered it | Unknown. No `activity_runs` rows; `audit_log` not checked for this window. | D1 `activity_runs` empty |
| Sends since 4 Dec | None. Last send 2026-12-04T06:59:04Z; total 1,628 rows. | D1 `sends` max(sent_at) |
| Is SEND_ENABLED on in production | Not verified. Needs a Cloudflare dashboard check. | not readable from CLI |
| KAM flow A (Infisuite) | Tracker shows 100 first mails a day 24-30 Nov, 82 on 1 Dec, none after. Local Outlook Sent Items: last item 27 Feb 2026 (local copy likely stale). | KAM-Outreach.xlsx column F; Outlook COM |

Owner decisions open: (1) was the 4 Dec run intended; (2) confirm SEND_ENABLED is not 1 in production; (3) decide what to do with 164 failed reservations; (4) confirm KAM flow A state in Power Automate.
