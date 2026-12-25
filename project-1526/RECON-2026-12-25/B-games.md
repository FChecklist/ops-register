# B-games reconciliation (merged code only, read-only)

Points: 184

| Verdict | Count |
|---|---|
| BUILT | 35 |
| PARTLY | 70 |
| NOT_BUILT | 21 |
| CANNOT_CHECK | 58 |

Needs: CODE 42, AUDIT 16, LIVE_TEST 49, OWNER 52, NONE 25

## Top 10 gaps

1. Winners can still be changed or removed by Organizer/Host (bingo worker.ts:2159, winners.ts:165) - REG-S0388.
2. One game link rule unmet: personal /j/ links still issued; Housie still accepts whoCanJoin 'anyone' (worker.ts:1711) - S0213/0338/0458/1315.
3. Lucky Draw Terms say no e-mail is taken while the code takes Email IDs and mails them; refund sentence also missing - AUD-LKD-03, S1740, S0499.
4. Own sign-in not proven off (LOGIN_VIA_CONSOLE) while PAY_VIA_CONSOLE and CLAIM_HOLD are '1' in repo config; rule says switches stay off until owner yes - S0326/0620/0631.
5. Bingo approval and family-cutoff rules dormant (approvals.ts:25 = 2099) - S0351/0430/1452.
6. Moneypenny chat is on no site - S0517/0520/0526.
7. Report PDFs carry no Devanagari mark (Latin-1 PDF writer) - S0397/0641/1642.
8. Payee sentence missing on all three partner pages - P1-PAYEE.
9. Housie still shows 'Rs', a 'Cash prize' option, seat/invite-link wording and 'Demo game' labels - S0445/0636/0639/0513/1000.
10. Accessibility and footer: 38-40 px targets, no /changes link on the three game sites - S0482/0486/0556/0908.

## Limits

- No tests were run and nothing was checked live. BUILT means the code does the step; it does not meet done_when (audit on the same head plus register evidence row).
- Many BUILT items are merged but not deployed (the changelogs say so).
- Word and wording checks scanned page HTML and a few scripts, not every server message.
- Chat code, the games-bar source folder, private 21 Dec audit text, GitHub PR/branch state and databases were not available.
- Evidence prefixes: bingo/ ld/ tambola/ home/ console/ core/ = corporate-* repos; mnp/ = moneypenny; rajatsir/ = rajatsir-site; ops/ = ops-register.
