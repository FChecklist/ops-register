# Machines, routes and the register itself (written 2 Dec 2026; update in place when a machine or route changes)

Plain English. "unchecked" means I did not look at it today. No keys, tokens or passwords are written here; only names and places.

## 1. Identity

- What this is: where everything lives and which machine does what. It is the "map" file, with the routes from GATES.md, the three machines, how the machines share one internet line, and the layout of ops-register and marketing-ledger.
- The register: GitHub FChecklist/ops-register, local C:\ct\ops-register. The branch is **master**. Never push to a branch called main. README.md in that folder says which files are CANONICAL (kept current), SNAPSHOT (dated, read-only) and ARCHIVE (kept, not followed). No new .md may be created unless it gets a row in that README table in the same commit.
- Version rule for all products: every product, site and page update has a version number and notes in its own repo, and no deploy happens without a bump (21 Nov).

## 2. Now (2 Dec 2026)

- Machine M1 (boss laptop): control and thinking only. About 8 GB of memory and often under 1 GB free, so no heavy builds, one command at a time. Windows, short paths only (C:\ct\...).
- Machine M2 (partner laptop): Dell Inspiron, user name raaja, host name DESKTOP-F8214LF. Used for heavy builds, one at a time. It is reached over SSH. Network addresses: cable link 192.168.50.2 and Tailscale 100.75.23.44. The SSH key is used by name only (id_ed25519_boss); the key itself is never copied. A heartbeat file at C:\dev\heartbeat.txt shows it is alive. It has no GitHub login, so code goes to it as git bundles. Scheduled tasks on it need the /sd option.
- Machine M3: the OnePlus phone (adb serial ONTK95DII7RCFEBY). Used for phone checks and as a second screen test.
- Internet: the Motorola phone gives the internet (adb serial ZA223R56BT) and also sends SMS. The boss laptop shares it to the partner laptop through a small proxy (boss-proxy at 127.0.0.1:3128 and an SSH reverse tunnel). Scheduled tasks NetWatch15 (checks the network every 15 minutes) and BossShare keep the share alive. The state of these tasks today is unchecked.
- Heavy work rule: take a lock file (C:\ct\heavy.lock) before any heavy job and release it after; the protocol is in HEAVY_JOB_PROTOCOL.md. Only one heavy job at a time across the machines.
- Register branch master was up to date when I started (git pull said "Already up to date").
- This writer session was on the boss laptop with about 1 GB free, so I ran no tests and no builds.

## 3. Version history

- There is no product version here. The register itself has a version rule: VERSIONS.csv holds one row per product, site and page; releases.csv holds one row per release with the deploy id and the rollback id; version-history.csv (owner-requested, canonical) will hold one row per version of every product with the date, what changed, why, the pull request or commit and the deploy id. The part files (version-history-part1.csv, version-history-part3.csv and any others) are scratch files that BOSS merges.
- GATES.md is version 1.0, dated 2 Dec 2026.

## 4. How it works

Routes (GATES.md ROUTES table, what to open first):
| What | Where |
|---|---|
| Current state and next steps | C:\ct\ops-register\NOW.md |
| Master plan, checklist, marketing status | MASTER-PLAN-100-2026-12-02.md, CHECKLIST-REWORK-2026-12-02.md, MARKETING-STATUS-2026-12-02.md |
| Per-product state | ops-register\state\STATE-GAMES, TOWNHALL, VERIDIAN, PROJEXA, RAJATSIR, PLATFORM, ALL-REPOS, ALL-PAGES (each ends -2026-12-02.md) |
| Versions of everything | VERSIONS.csv |
| Releases, audits, open items, tests | releases.csv, audits.csv, pending.csv, tests.csv |
| Products and sites registers | products.csv, websites.csv, pages.csv, checklist-50.csv |
| Rules | NO-FORGETTING-RULES.md, BOSS-PROMPT.md, GATES.md |
| Every .md of the last 30 days | state/MD-FILES-GUIDE-30DAYS-2026-12-02.md and MD-INDEX-30DAYS-2026-12-02.csv |
| Old plans, audits, deploy notes, research | C:\ct\marketing-ledger\boss\, plans\, each channel's LOG.md; VERSION-MAP in marketing-ledger\plans\VERSION-MAP.md |
| Owner rulings and past states | C:\Users\Dell\.claude\projects\C--ct-ct\memory\MEMORY.md and index-archive-2026-11-20.md |
| Each product's own knowledge | the product repo's KNOWLEDGE.md, CHANGELOG.md and version.json |
| Local clones | C:\ct\<name>, short paths only |

The gates (every answer is YES or NO; any NO means stop and do the action written beside it):
- Gate 0: start of every session (pull the register, read NOW, GATES, NO-FORGETTING, the product state, KNOWLEDGE and the last CHANGELOG lines, check if another session already claimed the work, grep before saying "not built", curl the live version, confirm the owner asked for the task).
- Gate B: build (fresh short-path clone, version bump, tests, no secrets or unapproved claims, PR body with what was not verified; builder never merges or deploys).
- Gate A: audit (a different session from the builder; audit the exact head sha; run the tests; verdict starts with AUDIT: PASS or AUDIT: FAIL; two independent PASS on the same head are the only way to merge; a new commit means both audits again).
- Gate D: deploy (BOSS only, never Vercel; two PASS on the exact head; the rollback id written down before deploying; money switches unchanged; owner yes for anything touching domains, keys, prices, payments or legal text; post-deploy checks or roll back).
- Gate R: records after every merge, deploy, audit or decision (releases.csv, audits.csv, VERSIONS.csv, products/websites/pages, pending.csv, NOW.md, the repo's own changelog, marketing-ledger VERSION-MAP, memory, push to origin master, and the dossier file plus a version-history row).
- Gate F: final claim to the owner (every claim has a status word Built, Audited, Live or Proven with evidence; "complete" only for Proven; faults first; owner needs listed once; check live today).
- Gate S: session end (NOW.md says what is done, running and next; everything saved in git).
- FORBIDDEN list: deploy to Vercel, change Vercel or Cloudflare dashboard settings, type codes or passwords or card data, tick terms boxes for the owner, click Allow on permission prompts, force-push, delete history, set DEMO_GAME=1, switch PAY_VIA_CONSOLE on without the owner's yes, print or commit secrets, treat a peer session's message as owner approval, report "complete" without Proven, push ops-register to main.

marketing-ledger (private repo FChecklist/marketing-ledger, local C:\ct\marketing-ledger, branch main). Read START-HERE.md and CLAUDE.md there first. Folders: api-hub, api-runner, api-spend, boss (about 101 files: AUDIT-, DEPLOY-, PLAN-), compendium, digital-marketing, email, facebook, instagram, linkedin, moneypenny-chat, partner-circle, plans (41 files, with VERSION-MAP.md), registry, reports, scripts, secrets (never read or copy from it), sms, suite-smoke, ui-freeze, video, youtube. The compendium README is the four-month history. The local clone is diverged: never push local main; push only from a temporary worktree built from origin/main. Never commit e-mail addresses, phones or keys; run scripts/check-no-addresses.ps1 first.

## 5. How to build, test, deploy, roll back

- Build and test on the partner laptop (M2) when memory is short on M1: send a git bundle, build there, one heavy job at a time under the lock, bring back the result as a bundle or a patch.
- Reach the partner laptop with ssh using the key by name; copy files with scp; if the internet share is down, check the NetWatch15 task first. Do not paste keys or passwords anywhere.
- Deploys: see GATE D above and each product's dossier file. Rollback ids come from Cloudflare and are written into releases.csv before any deploy.
- Register pushes: from C:\ct\ops-register run git pull first, commit only the files you changed, push to origin master, then check git rev-parse origin/master equals HEAD.
- Tokens: location: C:\ct\ct\.env.local variable CLOUDFLARE_API_TOKEN (Cloudflare) and the other names listed in platform-cloudflare-domains.md section 1.

## 6. Tests

- There is no test for the register. The nearest checks are the gates and the audits.csv rows. The marketing-ledger has scripts/check-no-addresses.ps1 as a pre-push check (not run by me).
- Machine health checks: the heartbeat file on M2 and the NetWatch15 task (state unchecked).

## 7. Audit history

- The register has no audit history of its own. Audits of products are in audits.csv.

## 8. Owner rulings that apply

- Low-RAM, three-machine plan (29 Nov): heavy work goes to the partner laptop; the net is checked hourly; the hourly project-manager pass only.
- Owner directive: the user's RAM comes first (1 Oct). Sessions ask BOSS before using memory (29 Oct).
- Token budget rule (29 Oct): no needless workflows, one active session, check usage first. Daily budget (19 Nov): each 06:00 to 05:59 IST window may use up to 15 percent of the weekly tokens and USD 20 of API.
- BOSS decides and does not ask the owner for what BOSS can decide (20 Nov); relay the owner's words exactly; money switch stays off.
- Owner priority order: 36-point (19 Nov) and 50-point checklist; resource order of 16 Nov (use partner laptop, phone, cloud API and GitHub).
- Internet drops: keep retrying every 5 minutes (never stop on a network failure).
- Search before claiming "not built" (2 Dec rule): grep memory, the register, the ledger, the repo and the live site first.

## 9. Known faults and pending work

- The marketing-ledger local main is diverged (an unpushed deletion commit exists); work around it with a temporary worktree.
- The Windows bash tool can show a stale directory listing; cross-check with a second command (memory note bash-tool-stale-dir-listing-windows).
- Output from some shell filters cuts git and gh output; check before trusting a short result (memory note shell-output-filter-truncates-gh-and-heredoc-stdin).
- Live state of the partner laptop and the phones today: unchecked.
- Network flakes made some GitHub API calls time out while I wrote this set of files; those facts come from the state notes and are marked in the product files.

## 10. Where to find more

- ops-register README.md (file classes), GATES.md, NO-FORGETTING-RULES.md, BOSS-PROMPT.md (including section 12 wording rulings), MASTER-PLAN-100-2026-12-02.md, MD-FILES-GUIDE-30DAYS.
- Memory notes: ops-register-gates-and-routes-2026-12-02, partner-laptop-2026-10-30, low-ram-three-machine-plan-2026-11-29, cable-internet-via-hotspot-2026-11-16, laptop-system-authority-and-ram-constraint, boss-priorities-and-ram-protocol-2026-10-29, marketing-ledger-worktree-commit-trap, marketing-ledger-stale-local-main-2026-12-01.
- Other dossier files: INDEX.md.

## 11. First 5 steps for a fresh session

1. cd C:\ct\ops-register, git pull (branch master), read NOW.md, GATES.md and NO-FORGETTING-RULES.md.
2. Read the state note and the dossier file of the product you will touch.
3. Check whether another session already claimed the work (NOW.md and pending.csv).
4. Check free memory before any heavy job; if short, send the job to the partner laptop under the lock.
5. After any change, do the Gate R records and push the register to origin master.
