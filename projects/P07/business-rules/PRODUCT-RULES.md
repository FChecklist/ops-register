# Product rules: DPDP (P07)

| Rule | Status | Evidence |
|---|---|---|
| R1. Only India is written for the seller's place; no street, city, or personal Gmail on public pages | YES on public pages (test) | release-0-2-2.test.ts; owner ruling X8. Backup mailbox kept for now (owner, 11 Dec) |
| R2. Rupee sign, never "Rs", in money text | YES in mail (test) | release-0-2-3.test.ts; mark139-mail.test.ts |
| R3. The 139 mark (Devanagari) first on every page and in every e-mail, with lang="hi" translate="no" class "notranslate" | YES on live 0.2.7 | mark139-mail.test.ts (page and mail tests); live home page checked 12 Dec |
| R4. No "I accept" or consent tick box | YES (test) | release-0-2-2.test.ts VP-4 |
| R5. No "erase" wording on signed-in screens; use "delete" | UNKNOWN for console screens | console not built |
| R6. No claim of an uneditable record held for 10 years | YES (test) | release-0-2-2.test.ts VP-6 |
| R7. No secret in repo or built files | YES (scan) | CI bundle key scan; git grep 5301961: no real key pattern |
| R8. Public pages carry canonical, sitemap, robots | YES | release tests; live /sitemap.xml 200 |
| R9. Every new e-mail carries the mark | YES (test) | mark139-mail.test.ts EXPECTED_SENDERS |

Decision DEC-P07-001: no internal documents public. DEC-P07-002: product repo private (option B).
