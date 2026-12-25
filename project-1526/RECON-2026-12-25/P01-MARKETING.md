# P01 Daily marketing status, 18-25 December 2026

Read-only review on 25 Dec (early morning IST; later runs that day are not covered). Counts and campaign facts only.
Sources: marketing-ledger (LOG files, origin/main and local), scheduled-run session reports, local ad files. Nothing was checked live on the Google Sheet, mailboxes or social pages, so all figures are reported-only.

## Plan in force

| Lane | Plan |
|---|---|
| Daily 15-second Corporate Tambola ad | 1 a day: LinkedIn page, Facebook, YouTube (Instagram unusable) |
| E-mail tina@ (Lucifertech, LT-01) | cap 60 a day, 09:00-14:00 (19 Nov order); timer has queued up to 99 |
| E-mail tia@ (Corporate Tambola, CT-02) | follows tina@ |
| LinkedIn messages | 100 a day, plus connection requests on weekdays (about 15) |
| SMS | 99 a day from the owner's phone |
| Daily metrics, plan-sheet tick, replies report | every day |

## Per day

| Date | tina@ sent | tia@ sent | LinkedIn msgs | SMS | Ad posted |
|---|---|---|---|---|---|
| 18 | ran 10:30-13:50, count not read | about 45 log lines to 15:15 | 0 | 0 | none (browser failed) |
| 19 | 68 for 19+20 together | about 107 for 19+20 (18 15:00 to 20 15:30) | 0 | 0 | LinkedIn submitted; Facebook unconfirmed; YouTube wrong channel, set private |
| 20 | (in 19) | (in 19) | 0 | 0 | none |
| 21 | 6 for 21+22 together | about 113 for 21+22 | 0 | 0 | none (low RAM) |
| 22 | (in 21) | (in 21) | 0 | 0 | none (low RAM) |
| 23 | 1 | at least 49 by 15:00, about 12 more later | 0 | 0 | none (low RAM) |
| 24 | 1 | 56 logged | 0 | 0 | none (low RAM) |
| 25 | 1 queued | 92 queued, not yet sent | not yet run | not yet run | none (low RAM) |

E-mail day figures are differences between cumulative Sheet totals, so they are approximate. The 18 Dec morning and afternoon reads of the tia@ total disagree (1588 and 1583).

Cumulative totals

| Read | tina@ sent | tina@ bounced | fresh pool | tia@ sent | tia@ queued | tia@ errors |
|---|---|---|---|---|---|---|
| 18 Dec 15:00 | 1960 | 927 | 221 | 1583 | 254 | 10 |
| 21 Dec 08:36 | 2028 | 1000 | 77 | 1694 | 247 | 12 |
| 23 Dec 15:00 | 2035 | 1002 | 73 | 1856 | 158 | 15 |
| 25 Dec 08:37 | 2036 | 1002 | 71 | 1924 | 92 | 15 |

LinkedIn ledger total stayed at 1066 (one 24 Dec report line says 1042: unexplained). Replies 8, stops 5 (tracking status); no new human reply seen after 16 Dec.

Site traffic (Housie telemetry, the only site reporting): 24 views on 17 Dec, 6 on 20, 7 on 21, 0 on 22, 6 (22 Dec window), 0 on 24. All direct; no visits from LinkedIn, YouTube, Instagram, Facebook or e-mail. No demo or sales source exists.

## Failures

1. LinkedIn: 0 of about 800 planned messages (18-25, 100 a day; 25th still open). Cause: free laptop RAM below the 900 MB rule; held on every run.
2. SMS: 0 of about 700 (18-24). Cause: the required phone was not connected.
3. Ads: 8 built or due, 1 day partly posted (19 Dec); none confirmed live.
4. tina@: pool exhausted (71 left against a 600 threshold; the 24 Dec queue found 1 of 99). Bounce share 32-33% against the 5% safety line.
5. tia@: 15 rows failing (Cloudflare address unavailable).
6. Warm lead from 9 Dec (call-back request) still unanswered.
7. Morning e-mail runs blocked or held on 19, 20, 21, 22, 23, 25 (Chrome unreachable, or bounce hold).
8. Plan sheet not ticked on most days; the 06:00 review was partial on 23 Dec and left no report on the other days; the 20:30 watchdog mostly left none.
9. Ledger: local main has diverged from GitHub, so e-mail log entries of 18-25 and several ad log lines exist only on this laptop (the 24 Dec e-mail morning note is on GitHub).

## Gaps and conflicts

- Owner decision of 24 Dec (keep sending from tina@ despite bounces over 5%) is recorded in this project's memory, but the 25 Dec e-mail run still held and asked again. The scheduled task needs that rule.
- Cap conflict: 60 (19 Nov) against 99 queued by the timer on 16-19 Dec.
- No results measurement: no UTM visits, demos or sales recorded.
- The dailymarketingactivities app: no send record this week; its live send state is unverified.
- No marketing lane found running for Townhall, DPDP, PROJEXA, Vastu Draw or Sumeet.

## Plan

| # | Action | Who | When |
|---|---|---|---|
| 1 | Put the 24 Dec "keep sending" decision and one cap figure into the e-mail task file | owner confirms cap; agent | today |
| 2 | Refill the tina@ pool with verified addresses (MX and role-address check first), at least 600; sending more is not possible without it | agent prepares, owner approves | 1-2 days |
| 3 | Post the ad without the laptop browser: schedule a week ahead in Meta Business Suite, LinkedIn and YouTube Studio in one session when RAM is free (partner laptop as alternative) | agent, owner signs in | this week |
| 4 | Fix YouTube channel selection and check the 19 Dec private upload and Facebook post | agent | with 3 |
| 5 | LinkedIn: move to a machine with free RAM or lower the target to a number that can run; do not burst to catch up | owner decides | this week |
| 6 | SMS: connect the required phone, or pause the task | owner | today |
| 7 | Answer the 9 Dec call-back lead | owner | today |
| 8 | Reconcile marketing-ledger from a clean worktree and push the local-only log entries | agent | this week |
| 9 | Deploy home-site telemetry and UTM counting so e-mail and social results can be read | agent, owner approves deploy | next week |
