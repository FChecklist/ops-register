# Work plan: 28 Nov 2026 19:00 IST to 2 Dec 2026 12:00 IST (about 89 hours), 20 segments
Owner order: work non-stop, never ask, skip any blocker and do the rest, evaluate machines every 30 minutes. Source of truth for status: this repo (products.csv, pending.csv). Prompt: BOSS-PROMPT.md. 30-minute task: `p1-eight-hour-push-tick`. Hourly: `boss-hourly-full-review`.

## Machines (decide every 30 minutes, free RAM first)
| Machine | Role | Notes |
|---|---|---|
| M1 boss laptop (this one) | control, sessions, light audits, deploys with wrangler/gh | free RAM ~700 MB; one session at a time beyond the boss; internet is the weak point |
| M2 partner laptop (ssh raaja@192.168.50.2 over cable (Tailscale 100.75.23.44 offline)) | builds, tests, smoke runs, one heavy job at a time | did not answer ssh on 28 Nov; retry each tick; if internet is down on M2, share M1's connection (Windows Internet Sharing on the cable adapter) |
| M3 OnePlus phone (adb ONTK95DII7RCFEBY) | mobile/browser checks, SMS, `adb shell am kill-all` to free RAM | via cable; adb reverse proxy to M1 internet if needed |
Rule: heavy build/test -> M2 when it answers, else M1 light version or queue it. If M1 internet drops: laptop task NetWatch15 reconnects Wi-Fi every 15 min on its own (log C:\ct\automation\net-watch.log); sessions retry every 5 min and continue with offline work (docs, code, tests that need no network).

## Every 30 minutes (the tick) check
1 sessions (restart failed/stale, close finished); 2 RAM and reachability of 3 machines, assign next job; 3 `git pull` ops-register, read pending.csv; 4 results of builders -> start a DIFFERENT auditor; audit PASS -> merge + deploy session; 5 live version reads of deployed sites vs register; 6 update register, memory, this plan; 7 one-line report per segment (faults first, % done).

## Work order (priority; skip blockers, continue down the list)
Day 1 (28 Nov evening to 29 Nov):
1. Lucky Draw 1.5.3 live (done, deployment c505c281, rollback 11928906). Register update.
2. Housie + Bingo gap builds from plans/games-gap/CHANGE-DOCUMENT.md: Housie first (claim-window option, 3-ticket strip, messages), then Bingo (more cards, employee-ID join, winners cap, approval lapse). Each: builder PR -> different auditor -> deploy -> live read -> register.
3. Daily marketing activities: keep 30-min check; ramp senders (~10/day each), check bounces/replies, daily leads, videos, blogs; tina@ Google send adapter; lisa@/jia@ mailboxes (skip if blocked).
4. Townhall Wave 1 (shared contracts, quorum/proxy base: TR-4 TR-5 VL-2 VL-3 AT-1..3) in repos voter-list/attendance/meeting/election; repo split steps 3-9 of CHANGE-DOC section 4 (private first, secret scan, LICENSE, then public); rotate payment key_hash before public.
Day 2 (30 Nov):
5. Townhall Wave 2 (valid-meeting/election core), 1,000,000-case Pareto smoke run (script on M2).
6. Language layer Phase 1a-1c (shared module, dropdown, IP default) on home, console, bingo, housie, luckydraw behind flag.
7. Register: SEO/AEO/GEO checklist ticks per site/page; add version.json to townhall-records, projexa, dpdp, startup sites.
Day 3 (1 Dec):
8. Townhall Wave 3, tickets in chosen language (Phase 2), Spanish/French/German texts.
9. Segments 3-15 status pass: DPDP Veridian (dpdp site, Supabase to Cloudflare), Lal Kitab/Jyotish engine, Rajat Sir startup, Lucifer, Veda Advisors (details unknown: skip), Partner Circle, Moneypenny chat/credits, IT Services, Razorpay/PayPal, API Hub, Infrastructure registry: read live versions, fill register, pick the top open item each, build/audit/deploy where possible. PROJEXA last.
Day 4 until 2 Dec 12:00 IST: finish open audits and deploys, final live version reads for every row, update register and memory, write final report (done / not done / blockers) in this repo as FINAL-2dec.md.

## Always
Builder != auditor; no deploy without AUDIT: PASS and recorded rollback id; version + notes + date every change; Cloudflare only; money items parked as OWNER-ACT in pending.csv; never print secrets.

## Tick 29 Nov 05:10 IST (BOSS)
- M1 free RAM 106 MB (CRITICAL), M2 2.2 GB free and idle (0 claude jobs, STATUS.txt path missing), phone reachable (kill-all done), proxy 301 OK.
- Watchdog logs stale: M1 last 28 Nov 21:32, M2 last 28 Nov 17:41, phone log path not read (adb path mangled by Git Bash).
- 8 PM/BOSS review sessions left idle; no builder PR waiting for audit seen. Usage: 5h 1%, weekly 13%.

## Tick 29 Nov 09:05 IST (BOSS)
- M1 free RAM 656 MB (ok, no new local session started). M2 reachable over cable, 0 claude jobs, idle. Phone online (adb), proxy 301 OK.
- Watchdog: M1 net-watch.log has no entry after 28 Nov 21:32 (8 h+ silent: task may have stopped; earlier outage 20:50-21:18 recovered). Partner/phone logs not re-read this tick.
- 20 sessions listed, only e-mail morning run active; no builder PR waiting for audit. Biggest idle gap: no builder for Housie/Bingo gap builds; Townhall Wave 0 auditor missing. Usage: 5h 0%, weekly 13%.
- Versioning check: no new product change since last tick found (nothing to verify).

## Tick 29 Nov 09:25 IST (BOSS, light tick, M1 slow: shell commands timing out)
- M2 reachable over cable; M1 + M2 watchdog logs both silent since 28 Nov 21:32 / 21:41 (tasks look stopped, 12 h): FAULT, restart NetWatch15 on both. Phone online (adb). Proxy check (cloudflare via 127.0.0.1:3128) timed out: internet/proxy suspect.
- 20 sessions, none building; no builder PR waiting for audit. Usage 5h 3%, weekly 13%. Next builder to start (one at a time, M2 first): Housie gap build.
- Versioning: no new product change since last tick.

## Tick 29 Nov 12:45 IST
- M1 free 1.9 GB, net ok (11:01 outage, back in 15 s); GitHub API from M1 timed out once. M2 free ~1.4 GB, 1 job (TR-4 audit round 3, owned by BOSS all-report session). Phone ok. Usage 5h 23%, weekly 15%.
- Live version.json read matches register: home 2.2.1, console 0.4.1, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.0, dpdp 0.1.0, startup 1.1.0.
- Open: townhall-records PR 8 (head 0f4e6be) not merged until audit PASS; console CHANGELOG/rollback-id fault; LinkedIn morning sent 0.

## Tick 29 Nov 22:20 IST
- A7 merged; A8 = attendance PR 12 (0.13.0), failed audit once, fix on M2 (owned by BOSS all-report session: do not duplicate). 8 live version reads match register. No deploy.
- Console 0.4.2: mailbox forwarding recorded 23 Nov (not re-tested); still needs version bump, audit, deploy; check OWNER_NOTICE_EMAIL in Pages project first.

## Tick 29 Nov 23:45 IST
- Attendance split 10 of 16 merged (0.13.0); voter-list slow-upload fix running on M2; next A9. No deploy. 5h usage 77%: no new job started.

## Tick 30 Nov 04:45 IST
- M1 1.5 GB, M2 1.2 GB (1 job, BOSS all-report session: elections Wave 2), phone ok. No new session, no deploy.
- Marketing send ramp held: high tina bounce rate (bad addresses) and tia bounces not read.

## Tick 30 Nov 07:50 IST
- M1 1.2 GB, M2 1.4 GB (1 job, BOSS all-report session: meeting postpone/adjourn), phone 3.0 GB ok; proxy 301; M1 net drop 03:01 only since last log, recovered.
- 8 live version reads: home 2.2.1, console 0.4.2, housie 1.13.0 and the others answer. voter-list 0.16.0 version files ok; VERSION-MAP row added.
- Started audit 1 of 2 on DPDP home PR compliance-tracker#2219 (no audit before; static). No deploy. 5h usage 33%, weekly 36%.

## Audit result 30 Nov 08:05 IST: compliance-tracker PR 2219 (DPDP home) AUDIT: FAIL
- Live dpdp home carries the unmerged head text, not main: released outside main, without a passed audit. Do NOT deploy dpdp-app from main or from this head until main is merged into the head and re-audited; check whether Identify/Classify/Prove app screens (PR 2207) are on the live site.

## Tick 30 Nov 12:50 IST
- M1 1.5 GB, M2 1.4 GB (1 job, BOSS all-report session), phone 3.0 GB; proxy 301; M1, M2, phone watchdogs current (M2 clock is US Central, its log is not stale).
- Live: home 2.2.1, console 0.4.2, townhall-records.com 0.3.0, housie/bingo/luckydraw answer. Merged, not deployed: home 2.4.0, signoff 0.6.1, voter-list 0.18.1 (all audit PASS).
- VERSION-MAP rows were missing for these and DPDP 0.2.0: added. No deploy, no new job.
- FAULTS: LinkedIn 109 messages in 3 days, 0 real opens (link likely blocked/unrated); tina@ bounce 17-25% a day.

## Tick 30 Nov 13:45 IST
- M1 1.2 GB, M2 1.5 GB (1 job, BOSS all-report session: signer web page + fix), phone 3.0 GB; proxy 301; three watchdogs current. 5h usage 28%, weekly 42%. No new session, no deploy.
- Live: home 2.2.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.0, dpdp 0.2.0.
- Voter List 0.19.0 version files ok; VERSION-MAP row was missing, added.
- Home 2.4.0 (switch off) is clean on top of the live commit (only PR 11 + PR 10 merge); left to ship with language phase 1b.
- lalkitabhorary.com and lucifertech.in do not answer (lucifertech.com is the right Lucifer address and answers).

## Tick 30 Nov 17:45 IST
- townhall-records PR 11 (signin version file) AUDIT PASS, merged. voter-list PR 28 (election screens) failed audit, fix running on M2 (BOSS all-report session). No deploy.
- Marketing: LinkedIn 100 sent today; tina@ 98 sent, 21 bounced; tia@ 59 sent.

## Tick 30 Nov 20:50 IST
- M1 0.9 GB, M2 1.2 GB (1 job, BOSS all-report session), phone 3.0 GB; proxy 301; watchdogs current.
- DEPLOYED: Townhall Records home 0.3.1 (Pages townhall-site 8276ca6b, rollback 82701076); live checks pass.
- corporate-home PR 12 (2.4.1, llms.txt) open, audit with BOSS all-report session: not duplicated. DPDP PR 2219 still needs a builder.

## Tick 30 Nov 21:45 IST
- M1 1.4 GB, M2 1.2 GB (no claude.exe; full mutation check for the BOSS all-report session reported running), phone 3.0 GB; proxy 301; watchdogs current (M1 hourly OK, phone OK). 5h usage 6%, weekly 48%.
- Live: home 2.2.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.1. No PR changed since 20:45; no new session, no deploy.
- Open: corporate-home PR 12 (2.4.1) no audit comment yet (owned by BOSS all-report session).

## Tick 30 Nov 22:40 IST
- M1 1.6 GB, M2 1.9 GB (0 claude jobs, idle), phone 3.1 GB; proxy 301; three watchdogs current. 5h usage 6%, week 48%.
- Live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.1, dpdp 0.2.0, startup 1.1.0. No PR changed except corporate-home 12 (merged, live).
- Versioning FAIL: corporate-home 2.4.1 CHANGELOG still says not deployed (docs/KNOWLEDGE.md has the 2.4.1 entry); missing VERSION-MAP row added (bf80b1e9).
- Home robots.txt blocks AI training crawlers only, on purpose; search crawlers are allowed. Not a fault.
- llms.txt missing: townhall-records.com, startup.rajatsir.com.

## Tick 30 Nov 23:45 IST
- M1 1.5 GB, M2 1.7 GB (no node or claude job), phone 3.0 GB; proxy 301; three watchdogs current; GitHub from M1 timed out for part of the tick. 5h usage 13%, weekly 49%.
- Live: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.2, dpdp 0.2.0, startup 1.1.1.
- Versioning FAIL: startup 1.1.1 and townhall home 0.3.2 version files (status/release date). Sent to the BOSS all-report session as patch releases; VERSION-MAP rows added. No deploy, no new session.

## Tick 1 Dec 00:40 IST
- M1 1.5 GB, M2 1.5 GB, phone 3.0 GB; proxy 301; watchdogs M1 and phone current (M2 log time is US Central). 5h usage reset (0 to 14%), week 49%.
- Live reads match register: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.2. llms.txt 200 on townhall-records.com and startup.rajatsir.com.
- Register: 18 stale pending rows closed (PRs already merged or closed).
- Started on M2: startup 1.1.3 (canonical, sitemap and robots name www, which 301s to startup). Next tick: fetch C:\dev\rs113-out.bundle, push, PR, different auditor, deploy from a fresh worktree.
- Marketing sending stays held (bad addresses, tia bounces unread). No deploy.

## Tick 1 Dec 01:40 IST
- M1 1.5 GB, M2 1.5 GB, phone 3.0 GB; proxy 301. 5h usage 2%, week 49%. 8 live version reads match.
- LIVE: startup 1.1.3 (rajatsir-site PR4, audit PASS, deploy 92863d81, rollback 1d3e1a8f). No other change; no builder PR waiting. Marketing sending stays held.

## Tick 1 Dec 02:50 IST
- M1 1.4 GB, M2 1.6 GB, phone 2.9 GB; proxy 301; watchdogs current. GitHub from M1 timed out twice (retried). 5h usage 3%, week 49%.
- Live: home 2.4.1, console 0.4.2, housie/bingo/luckydraw answer, townhall 0.3.3, dpdp 0.2.0 (dpdp.veridian-aios.com), startup 1.1.3.
- Started on M2 (task rsflaky): rajatsir-site month-boundary flaky test, test-only. Next tick: fetch C:\dev\rsflaky-out.bundle, push, PR, different auditor. No deploy needed.

## Tick 1 Dec 04:45 IST
- M1 1.0 GB, M2 1.7 GB (idle at 04:45), phone 2.9 GB; proxy 301; three watchdogs current, no outage. 5h usage 8%, week 50%. 8 live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3.
- voter-list 0.25.0 merged (PR30), versioning PASS; audit comment posted about 1 minute after the merge (audit passed earlier per the comment). Not deployed.
- Sent BOSS all-report session its next step: attendance pause refresh when hidden + count-only poll. No deploy. Marketing sending stays held.

## Tick 1 Dec 05:45 IST
- M1 1.1 GB, M2 1.3 GB (1 job, BOSS all-report session: second audit of attendance PR 18), phone 2.9 GB; proxy 301; three watchdogs current, no outage. 5h usage reset, week 50%.
- 8 live reads match register: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3.
- attendance PR 18 (0.19.0): first audit FAIL (window change from another device not picked up), fixed, second audit running; tests green. Version files present; VERSION-MAP row due at merge. No deploy, no new job.
- Search gaps closed: game sites block listing on purpose. Marketing sending stays held.

## Tick 1 Dec 06:45 IST
- M1 0.97 GB, M2 1.05 GB (1 job: townhall ledger test fix, owned by BOSS all-report session; bun test running), phone 2.9 GB; proxy 301; watchdogs current, no outage. 5h usage 7%, week 51%.
- 8 live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3.
- Versioning PASS: attendance 0.19.0 and signin 0.1.1 have version file, changelog and VERSION-MAP row (release date blank, not deployed).
- No new builder PR waiting for audit; old open PRs (corporate repos, 'Mark 139', 20-25 Nov drafts) are not part of this plan's queue. No deploy, no new job.

## Tick 1 Dec 07:40 IST
- M1 1.2 GB, M2 1.24 GB (1 claude job, BOSS all-report session: voter-list minutes signature check), phone 2.9 GB; proxy 301; watchdogs M1 and phone current, no outage (M2 log last line 30 Nov 19:56 US Central). 5h usage 13%, week 52%.
- 8 live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3. lucifertech.com 200; lalkitabhorary.com no answer.
- townhall-records PR16 (test only, no release): AUDIT FAIL twice, PASS on head 9ff4de5, then merged. Versioning PASS. No deploy, no new job. Marketing sending stays held.

## Tick 1 Dec 08:40 IST
- M1 1.4 GB, M2 1.2 GB (1 claude job), phone 2.9 GB; proxy 301; watchdogs current, no outage. 5h usage 17%, week 52%.
- Live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3. Townhall website row corrected from 0.3.1 (rollback id for 0.3.3 not recorded).
- voter-list PR31 (0.26.0): first audit FAIL, fixed, second audit with the BOSS all-report session; not merged. No new job, no deploy.

## Tick 1 Dec 10:40 IST
- M1 1.0 GB, M2 0.96 GB (1 claude job: audit of home PR14), phone 2.9 GB; proxy 301; three watchdogs current, no outage. 5h usage 0%, week 53%.
- Live reads: home.corporatetambola.com 2.4.1 (apex redirects), console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3.
- home PR14: AUDIT PASS is for a865c40; head is now 1bd090f (test-only commit), so NOT merged until a verdict names the new head. Owned by BOSS all-report session.
- Versioning PASS: voter-list 0.26.0 in VERSION-MAP, merged not deployed (migration 0031 first). Townhall 0.3.3 rollback id 7ec81b81 copied into websites.csv. No new session, no deploy.

## Tick 1 Dec 12:45 IST
- M1 1.25 GB, M2 1.57 GB (no claude job; 5 leftover bun test servers closed), phone 3.0 GB; proxy 301. M1 internet down 11:02 to 11:05, recovered by NetWatch15. 5h usage 11%, week 54%.
- 8 live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3. lucifertech.com 200; lalkitabhorary.com no answer.
- townhall-records PR18 (0.3.4): AUDIT FAIL on 106d72d; fix bundle ed78b56 waits on M2 (tp2-out.bundle), sent to the BOSS all-report session. voter-list 0.26.1 merged, not deployed. No deploy.
- Versioning: no new merge or release since 11:45 apart from entries already registered. corporate-tambola PR list read; other repo reads ok.

## Tick 1 Dec 13:40 IST
- M1 1.1 GB, M2 1.67 GB (no job), phone 2.8 GB; proxy 301; M1 and phone watchdogs current (M2 log read at 01:56 US Central = 13:26 IST); no new outage since 11:02-11:05. 5h usage 13%, week 54%.
- Live reads match: home 2.4.1, console 0.4.2, housie 1.13.0, bingo 1.6.0, luckydraw 1.5.3, townhall 0.3.3, dpdp 0.2.0, startup 1.1.3. lucifertech.com 200; lalkitabhorary.com no answer.
- PR18 merge verified on GitHub (ac1edc8). No new open PR since 30 Nov in the product repos except compliance-tracker 2219. Versioning: nothing new to check.
- Job sent to BOSS all-report session: Housie plain claim and tie messages (games gap list priority 1). No deploy.

## Tick 1 Dec 20:45 IST
- M1 0.93 GB, M2 about 2 GB (1 claude job + bun install, owned by BOSS all-report), phone 2.8 GB; proxy 301; three watchdogs current, no outage. 5h usage 0%, week 61%.
- Live: home 2.4.1, console 0.4.2, housie 1.14.0, bingo 1.6.1, luckydraw 1.5.3, townhall 0.4.0, voter-list 0.26.1, DPDP veridian-aios.com 0.2.0, startup 1.2.0, projexa 0.2.0. lucifertech.com 200; lalkitabhorary.com no answer.
- Open: corporate-tambola PR46 1.15.0 (each-file tests pending, no audit verdict yet); corporate-home PR15 2.5.0 held (audit FAIL). Both with BOSS all-report. No new job, no deploy.
- Versioning FAIL fixed: Bingo 1.6.1 missing from websites.csv and VERSION-MAP; added (rollback 63be8735).
