# Daily Marketing Activities (dailymarketingactivities.pages.dev) and the marketing-ledger plans dossier (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today. Facts are only from existing records (ops-register, the repo, marketing-ledger, memory notes).

## 1. Identity

- Name: Daily Marketing Activities (DMA). The control system for all marketing: one database, one rule set, one sender. It sits behind an owner login and is not public.
- Repo: FChecklist/daily-marketing-activities. Local clone: C:\ct\daily-marketing-activities (11 commits, no tags).
- Hosting: Cloudflare Pages project "dailymarketingactivities" (address dailymarketingactivities.pages.dev) with Pages Functions under /api and a D1 database named "dailymarketing" (its id is in the repo's wrangler.toml).
- Login: owner login using a secret named OWNER_TOKEN; the session cookie is named __Host-dma. Values never written here.
- Related, outside this repo: marketing-ledger (private repo FChecklist/marketing-ledger, branch main; local C:\ct\marketing-ledger) holds the plans, daily ad, e-mail lane, LinkedIn runbook, SMS ledger, video and social files.
- Secret and setting NAMES for DMA: OWNER_TOKEN, CF_ACCOUNT_ID, CF_EMAIL_TOKEN, SEND_ENABLED (must be exactly "1" to send for real), SENDER_CONFIG (per-sender settings), URL_LUCIFERTECH and the other URL_* settings (URL_GAMES, URL_TOWNHALL, URL_DPDP, URL_RAJATSIR). Cloudflare deploy token: location: C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN.
- Gotcha recorded in the repo: plain Pages variables were wiped by each "wrangler pages deploy". Store them as secret_text instead.

## 2. Now (2 Dec 2026)

- Live version: 0.4.0 plus segments and the tia sender made live (deploy d94d0c39, rollback e4f9f273). Built, Audited, Live. Proven: partly (mails are going out per the 2 Dec marketing status, see below).
- Marketing status on 2 Dec (MARKETING-STATUS-2026-12-02.md):
  - tina (Lucifertech, Google Apps Script): 962 sent, 282 bounced, bounce 22.7 percent.
  - tia (Corporate Tambola, Cloudflare Email): 670 sent.
  - Instagram: blocked.
  - SMS: last one sent 27 Nov.
  - LinkedIn: far below the 100 messages a day target.
- Contacts in the database: 75,089; 350 are put in a segment; 73,206 still "other".
- Senders: tina (code LT-01, Lucifertech), tia (CT-02, Corporate Tambola), lisa (Townhall for US HOAs) and jia (DPDP for CA firms). For lisa and jia no mailbox is recorded (unchecked), so they are not sending.
- Tests: 99 pass, 0 fail (earlier 86).
- The live cap for tina is 99 a day according to a 29 Nov memory note (the Apps Script holds the real value); the 2 Dec log says 60. Unchecked which is right.

## 3. Version history

Per-row detail (date, commit, deploy) is in version-history-part3.csv, item "daily-marketing-activities" (7 rows).

| Version | Date | What | Deploy |
|---|---|---|---|
| 0.1.0 | 27 Nov | Step 1: D1 schema, rules in code and tests, API, owner login, plain dashboard, import tool (dry run) | not deployed |
| 0.2.0 | 27 Nov (CHANGELOG says 28 Nov) | One database for all marketing activities (registry tables, generic API, export) | not deployed |
| 0.2.1 | 27 Nov | Fixes from the independent audit of PR1 | c141c054-ec56-4757-a0ea-083499d059f8, first deploy |
| 0.3.0 | 28 Nov | Step 2: the daily sender, dry run by default | 12e88b84 (rollback c141c054) |
| 0.3.0 + URL config | 28 Nov | Same code, URL settings added | cce0768b |
| 0.4.0 | 28 Nov | Per-sender config, one template per sender, dry-run classifier | e19a1dad (rollback cce0768b) |
| 0.4.0 + segments and live tia | 28 Nov | Same version number, segments applied, tia live | d94d0c39 (rollback e4f9f273) |

## 4. How it works

- Tables: contacts, sends, replies, activities, videos, blogs, posts, plus registry tables (marketing_activities, rules, timetable, checklists, playbooks, assets, accounts_access with secret NAMES only, channels, activity_runs).
- Mail rules (owner, 27 Nov): one mail per address per 6 months; a second only after a human reply and only from the same first sender; stop, bounce and invalid are forever; no unsubscribe line and no "agree" wording; plain template, one link, under 200 words.
- The sender reserves the address first (writing the 6-month lock), then calls the mailer; if the send fails the lock stays and the row is marked failed. Real sending needs SEND_ENABLED exactly "1" and that sender enabled in SENDER_CONFIG. The default daily cap per sender is 10 in the code; the real caps are set in config.
- Credentials are refused by the API everywhere (tokens, passwords, long key-like strings come back as an error naming the field, never the value).
- Segments: tina and tia mail only the segment hr_admin_india. A dry-run classifier (GET /api/classify, scripts/classify.mjs) counts only; no apply step exists.
- Mail provider: Cloudflare Email is the default for everything except Lucifertech, which uses Google Apps Script (owner, 17 Nov).

Daily plan (marketing-ledger/DAILY-MARKETING-PLAN-2026-11-13.md, 15 or more points): video 08:00, LinkedIn post 09:30, YouTube 09:45, Instagram 10:00, Facebook 10:15, tina mail 09:00 to 14:00, tia mail 09:00 to 16:00, sheet update 16:45, metrics 16:00, errors 16:15, SMS 99 a day, LinkedIn messages 100 a day. SEO work on Thursday (home site) and Monday (games). The daily ad is Tambola only, for six months from 14 Nov. Owner rulings: tina 20 to 50 or more a day, every day of the year; tia follows 48 hours later; no unsubscribe, one mail per 6 months (27 Nov); LinkedIn runbook v2 (23 Nov); SMS text v2 (23 Nov) with a ledger in Drive; Lisa and Jia lanes (26 Nov); KAM outreach is separate work and never mixed into product reports.

marketing-ledger layout (read START-HERE.md and CLAUDE.md there first): folders api-hub, api-runner, api-spend, boss (about 101 files: AUDIT-, DEPLOY-, PLAN-), compendium, digital-marketing, email, facebook, instagram, linkedin, moneypenny-chat, partner-circle, plans (41 files, VERSION-MAP.md), registry, reports, scripts, secrets (never read or copy from this folder), sms, suite-smoke, ui-freeze, video, youtube.

## 5. How to build, test, deploy, roll back

- Test: bun test (99 pass).
- Deploy checklist (from the repo's KNOWLEDGE.md): apply the D1 migrations; set the OWNER_TOKEN secret; run sync-public; then "wrangler pages deploy public --project-name dailymarketingactivities --branch main". Record the current deployment id first. Preview with a branch name that is not main.
- Rollback: Cloudflare dashboard, Pages, dailymarketingactivities, Deployments, roll back to the previous id (e4f9f273 for the current one).
- Never deploy with sending switched on for a new sender without the owner's go. SEND_ENABLED stays absent or not "1" unless intended.
- marketing-ledger pushing: the local clone's main is diverged (an unpushed deletion commit exists). Never push local main. Push only from a temporary worktree built from origin/main. Never commit e-mail addresses, phones or keys; run scripts/check-no-addresses.ps1 first.

## 6. Tests

- 99 pass, 0 fail at 0.4.0 (86 at 0.2.x). Live journey: unchecked; the send counts above come from the 2 Dec status, not from a new live check.

## 7. Audit history

- PR1 (0.2.0): first audit FAIL, Medium findings only; fixed in 0.2.1 (M1 no-secrets guard on every endpoint, M2 login lock, M3 doc fix, L1 to L7 smaller items), then PASS.
- PR3 (0.3.0) and PR4 (0.4.0): audits recorded in audits.csv; exact verdicts unchecked in this note.

## 8. Owner rulings that apply

- Daily ad Tambola only, six months from 14 Nov. Daily budget rule: each 06:00 to 05:59 IST window may use up to 15 percent of weekly tokens and USD 20 of API (19 Nov).
- E-mail: tina 20 to 50 a day every day, tia 48 hours later, no gates; no unsubscribe line; one mail per address per 6 months; a reply unlocks a second from the same sender; stop replies still stop (27 Nov).
- Generic-first: generic role addresses first because of the 54 percent bounce found on 15 Nov.
- Default provider Cloudflare Email except Lucifertech (17 Nov).
- LinkedIn: 100 or 200 a day target (runbook v2, 23 Nov and master plan 26 Nov).
- Tone: flowery, favour the user, no blunt "We do not" (1 Nov). Link-not-opening RCA (17 Nov): read it before cold outreach on a new domain.
- Market focus: Townhall USA HOA (lisa), DPDP CA/CS (jia), Bingo USA, Housie India, Rajat Sir east India and Bangladesh, PROJEXA UAE.

## 9. Known faults and pending work

- tina bounce 22.7 percent (282 of 962). Needs list cleaning.
- Instagram blocked; SMS stopped after 27 Nov; LinkedIn far below target.
- lisa and jia have no mailbox recorded.
- 73,206 contacts still "other" (not segmented).
- 0.2.0 date in the CHANGELOG (28 Nov) is after the 0.2.1 date (27 Nov); minor.
- The middle deploy e4f9f273 (rollback target of d94d0c39) is not described in my notes (unchecked).
- Pending lines 10, 11, 111, 160, 212 in pending.csv.
- Sheets (ids are not secrets): Campaign Matrix 1dPUKSXf1It56kpAzwADHlC2r3bIbsMGLx5VQr_NP5iY; e-mail control sheet 1QoKEiJ4vkw1q_um9Gm_-9m9Ze13z2NPuKY5DGHj_KQM. Never type in the formula columns AR to AT of the e-mail sheet; use the Status column L.

## 10. Where to find more

- Repo: README.md, KNOWLEDGE.md (deploy checklist, rules), CHANGELOG.md.
- ops-register: MARKETING-STATUS-2026-12-02.md, pending.csv, checklist-50.csv.
- marketing-ledger: START-HERE.md, plans/VERSION-MAP.md, DAILY-MARKETING-PLAN-2026-11-13.md, boss/, email/, linkedin/, sms/.
- Memory notes: email-daily-rules-owner-2026-11-11, feedback-cold-mail-no-unsubscribe-one-per-6-months-2026-11-27, email-live-cap-99-2026-11-29, mail-provider-default-cloudflare-2026-11-17, linkedin-runbook-v2-widen-pool-2026-11-23, sms-outreach-ledger-2026-11-23, marketing-master-plan-2026-11-26, daily-ad-tambola-only-six-months-2026-11-14, link-not-opening-rca-2026-11-17.
- Other dossier files: platform-cloudflare-domains.md, machines-and-routes.md.

## 11. First 5 steps for a fresh session

1. Read GATES.md, NOW.md and MARKETING-STATUS-2026-12-02.md.
2. Read marketing-ledger START-HERE.md and CLAUDE.md before touching that repo; use a temporary worktree from origin/main.
3. Before any send change, read the mail rules in section 4 and the link-not-opening RCA.
4. Check live counts from the dashboard (owner login) instead of trusting this file's numbers; record the date you checked.
5. After any change, update this file and the e-mail control sheet's Status column (never the formula columns).
