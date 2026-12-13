1. Builder: read the live payment switch state from the live site (GET only) and record it with the date.
2. Builder: add a live commit or version file to Moneypenny and console (branch and PR only).
3. Owner: one real payment, walked by the owner, to move the chain from Live to Proven.
4. Owner: confirm group codes.

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P04-A: Moneypenny 0.5.6 (6-hourly cron) was verified live on 12 and 13 Dec; record the live commit id in VERSIONS.csv. Payment switches stay OFF until the owner's one real payment.
- P04-B: reconcile the INR and US$ chain row in VERSIONS.csv with the payment checklist (switches OFF).
