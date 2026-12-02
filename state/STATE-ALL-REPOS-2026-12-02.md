# STATE OF ALL GITHUB REPOS, 2 Dec 2026

Prepared by a read-only investigator (BOSS lane "inventory"). Owner order: "check every github repo". Nothing was changed anywhere.
Source: `gh repo list FChecklist --limit 300` (57 repos, saved C:\ct\state-read\all\repos.json) plus per-repo reads of the root file list, workflows, open PR count, README, CHANGELOG, version.json, package.json, tags (saved C:\ct\state-read\all\scan.json), the repo list file in the scratchpad (repos.txt, 57 lines, same 57), the domain-registry repo (shallow clone C:\ct\state-read\domain-registry, snapshot 26 Nov), C:\ct\ops-register\products.csv, and live `curl`-style checks of every address (see STATE-ALL-PAGES-2026-12-02.md). Live version = what /version.json says on 2 Dec, not what the CHANGELOG head says.
Reading notes: "KNOW" = KNOWLEDGE.md in the repo ROOT of the default branch; "CI" = at least one file in .github/workflows (number in brackets); "open PRs" = GitHub open pull requests now; "last push" = GitHub pushedAt (any branch).

## 1. Totals

| item | count |
|---|---|
| repos total | 57 (47 public, 10 private; 1 archived: claude-control) |
| open pull requests, all repos | 198 |
| repos with 10 or more open PRs | corporate-tambola 27, compliance-tracker 24, snakes 19, luck-by-chance 17, bingo 10, tic-tac-toe 10, veda-advisors 10 |
| repos with NO description | 10 |
| repos with NO README | 9 |
| repos with KNOWLEDGE.md in root | 6 (voter-list, attendance, daily-marketing-activities, moneypenny, mom-app, monopoly) |
| repos with CHANGELOG.md in root | 19 of 57 (38 without) |
| repos with CI workflow | 22 of 57 (35 without) |
| repos whose default branch is not main/master | 5 (see faults) |

Per product group: Games 14, Townhall 5, Veridian 4, RajatSir 3, PROJEXA 3, Moneypenny 4, API Hub 2, Marketing 4, Internal 4, Other 8, Retired candidates 6. (Where a repo serves two groups, it sits in the group that owns the live address.)

## 2. FAULTS FIRST (repos)

| # | severity | fault | evidence | where it is recorded |
|---|---|---|---|---|
| R1 | HIGH | Moneypenny Chat is not on the default branch. main holds only a README (1 file); the real code (CHANGELOG 0.4.6, round 11) is on unmerged branch cloud/chat-c1-c3-2026-11-25 (PR #1 open); local copy C:\ct\townhall-patches\moneypenny-chat is at 0.4.1. Not deployed anywhere; no address answers. | gh api contents (root = README only); gh pr list: #1 OPEN, #2 MERGED | not in ops-register as a fault |
| R2 | HIGH | Same pattern for Moneypenny itself: 4 open PRs incl. go-live prep 0.3.0 ("dark, nothing deployed"), CHANGELOG head 0.2.0 says "not deployed"; moneypenny.pages.dev shows a "Connect with Moneypenny" page, the API answers 401 (needs signed headers). Partner Circle: v1 PR #1 still open, no site anywhere. | gh pr list; crawl | MASTER-PLAN-100 |
| R3 | HIGH | Pull-request pile-up: 198 open PRs in total, 27 on corporate-tambola, 24 on compliance-tracker, 19 / 17 / 10 / 10 on the other games. Nobody can tell which PRs are live-merged, superseded or abandoned. | gh api pulls (open) per repo | not tracked |
| R4 | HIGH | Public repos that say they are private: corporate-internal-notes ("private, owner and maintainers only", is PUBLIC), corporate-tambola (description "(private)"), jyotish-engine (README "(private)"), veridian-dpdp (README "Private repository"), Corporate-Games index (says every product has a PRIVATE repo). Decide and fix the wording or the visibility. | repo list visibility vs README text | not tracked |
| R5 | MEDIUM | Default branch is not the release branch in 5 repos: corporate-home = home-bar-qa, corporate-luckydraw = feat/luckydraw-on-engine-2026-10-31, corporate-console = claude/master-console-complete-882589, townhall-records = townhall-items-2026-11-02, api-hub = boss16/ignore-wrangler-cache. New PRs and clones start from a feature branch. | gh repo list defaultBranchRef | not tracked |
| R6 | MEDIUM | KNOWLEDGE.md missing from 51 of 57 repo roots, including every game repo, console, home, PROJEXA, rajatsir-site, townhall-records and moneypenny-chat (its KNOWLEDGE.md exists only in the unmerged branch / local copy; the moneypenny repo does have one). Rule NO-FORGETTING depends on it. | root file lists | ops-register gap |
| R7 | MEDIUM | CHANGELOG heads say "NOT deployed" while the live site shows that version: corporate-home 2.5.0, corporate-console 0.4.3, voter-list 0.26.1 (live host serves it). The records disagree with the live state. | CHANGELOG head vs /version.json | not tracked |
| R8 | MEDIUM | No CI workflow in 35 repos, incl. bingo, snakes, tic-tac-toe, luck-by-chance, townhall-records, rajatsir-site, itservices-site (the payee), api-hub, partner-circle. | .github/workflows 404 | not tracked |
| R9 | MEDIUM | Empty or shell repos: global-revenue-engine (0 files, no default branch), election and meeting (README only), cg-journey-tmp ("will be deleted"). | root lists | retire list below |
| R10 | MEDIUM | Version numbers disagree in places: veridian-ui-kit tag v0.7.0 vs latest release v0.3.1; game repos carry only a few date-named tags from 31 Oct - 1 Nov (bingo 4 tags, console 3, luckydraw 1; first listed e.g. bingo-release-2026-10-31, console-release-2026-11-01) and I saw no tag for the live version, so a rollback by tag is not possible (rollback ids live only in ops-register); tag lists for corporate-tambola and corporate-home timed out: unchecked. | gh api tags/releases | releases.csv |
| R11 | LOW | townhall-records README still says AOA/RWA and "India Rs 499 per meeting / Rs 1499 per election", against the owner rule of 1 Dec (USA HOA, US$ only). | README first lines | owner rule in memory |
| R12 | LOW | corporate-luckydraw has no description and its README still describes "75-ball Bingo" (copied text). | README | not tracked |

## 3. Repos by product group (one row per repo)

### Games (14)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| corporate-home | Corporate Games home site (home.corporatetambola.com) | public | 2026-12-02 | 2.5.0 (version.json) | C:\ct\h3-home | 4 | home.corporatetambola.com 2.5.0 (live) | yes(1) | NO | yes | Default branch is home-bar-qa (not master). CHANGELOG head says "2.5.0 NOT deployed" but live shows 2.5.0: stale text. home/terms is 404 (see page report). |
| corporate-bingo | Corporate Bingo, a software product of IT Services by Rajat Agarwal | public | 2026-12-01 | 1.7.0 (version.json) | C:\ct\bg16 | 10 | bingo.corporatetambola.com 1.7.0 (live) | NO | NO | yes | 10 open PRs, no CI workflow. Legal links redirect to home/terms which is 404. |
| corporate-tambola | Corporate Tambola (private) | public | 2026-12-01 | 1.16.0 (CHANGELOG) | C:\ct\tb12 / C:\ct\hsfix2 | 27 | housie.corporatetambola.com 1.16.0 (live) | yes(1) | NO | yes | 27 open PRs (largest queue). Description says "(private)" but repo is PUBLIC. Tag list not fully read (GitHub timed out); first tag listed is tambola-v1.8.3. No version.json in repo root (site build writes it). |
| corporate-luckydraw | (no description) Corporate Lucky Draw | public | 2026-12-01 | 1.5.5 (version.json) | C:\ct\luckydraw-ro | 4 | luckydraw.corporatetambola.com 1.5.5 (live) | yes(1) | NO | yes | No description. README still says "75-ball Bingo" (copied text). Default branch is feat/luckydraw-on-engine-2026-10-31. |
| corporate-console | Corporate Games master console | public | 2026-12-01 | 0.4.3 (CHANGELOG) | C:\ct\h3-console | 7 | console.corporatetambola.com 0.4.3 (live) | yes(2) | NO | yes | Default branch is claude/master-console-complete-882589 (not master). CHANGELOG head says "0.4.3 not deployed" but live shows 0.4.3: stale text. Live console pages have no terms/privacy links. |
| corporate-snakes-and-ladders | Corporate Snakes and Ladders, a software product of IT Services by Rajat Agarwal | public | 2026-12-01 | 1.3.1 (CHANGELOG) | C:\ct\snakesladders | 19 | snakes.corporatetambola.com ("Coming soon" page; build 1.3.1) | NO | NO | yes | 19 open PRs, no CI. Live page is a one-page Coming soon. |
| corporate-tic-tac-toe | Corporate Tic Tac Toe, a software product of IT Services by Rajat Agarwal | public | 2026-12-01 | 1.3.2 (CHANGELOG) | C:\ct\tictactoe | 10 | tictactoe.corporatetambola.com ("Coming soon"; build 1.3.2) | NO | NO | yes | 10 open PRs, no CI. Live page is Coming soon. |
| corporate-luck-by-chance | Corporate Luck by Chance, a software product of IT Services by Rajat Agarwal | public | 2026-12-01 | 1.5.6 (version.json) | C:\ct\luckbychance | 17 | luck.corporatetambola.com ("Coming soon"; build 1.5.6) | NO | NO | yes | 17 open PRs, no CI. Live page is Coming soon. |
| corporate-games-site | Corporate Games hub website, IT Services by Rajat Agarwal | public | 2026-11-25 | - | C:\ct\corporate-games | 1 | old hub (redirect-only now; corporate-games.pages.dev 301 to home.) | NO | NO | NO | Duplicate of corporate-home; no README, no CHANGELOG, no description of source. Retire candidate. |
| games-testing | (no description) games-testing | public | 2026-11-19 | - | C:\ct\games-testing | 0 | - | yes(1) | NO | NO | Test notes and runners. Public. No description. |
| Corporate-Games | Index of the Corporate Games products of IT Services by Rajat Agarwal | public | 2026-11-14 | - | C:\ct\corporate-games-index | 1 | - | NO | NO | NO | Index README of the games. States each product has a PRIVATE repo; most are public. |
| corporate-game-core | Common game engine for Corporate Games (extracted from Tambola 1.9.0) | public | 2026-11-14 | 0.9.11 (package.json) | - | 0 | - | NO | NO | NO | Common engine 0.9.11, public. |
| games-t99-cloud | (no description) games-t99-cloud | public | 2026-11-14 | - | - | 1 | - | yes(2) | NO | NO | Cloud sampling lane for the 99.99 programme. No description. 1 open PR. |
| corporate-internal-notes | Internal release notes for Corporate Games (private, owner and maintainers only) | public | 2026-11-02 | - | - | 0 | - | NO | NO | NO | Description says "private, owner and maintainers only" but repo is PUBLIC. Mismatch: fix first. |

### Townhall (5)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| voter-list | Townhall Records Voter List: build, clean, review, publish and freeze a society's voter li | public | 2026-12-02 | 0.26.1 (CHANGELOG) | C:\ct\townhall-patches\voter-list (+aud-vl33*) | 2 | voterlist.townhall-records.com (200; version.json says 0.26.1 "not deployed yet") | yes(1) | yes | yes | Live host is voterlist. (no hyphen); registry says voter-list. which does not resolve. Live page has no privacy link. CHANGELOG head "not deployed yet" while the page is live: record is stale. |
| townhall-records | Townhall Records: meetings and elections for associations (RWA/AOA/HOA) | public | 2026-12-01 | 0.4.0 (CHANGELOG) | C:\ct\townhall-records-ro | 2 | hoa.townhall-records.com 0.4.0 (live); apex 301 to hoa. | NO | NO | yes | Default branch townhall-items-2026-11-02. README still says AOA/RWA and India Rs 499/Rs 1499 pricing: conflicts with the 1 Dec rule (USA HOA, US$ only). No CI. |
| attendance | Townhall Records: attendance product (separate repo) | public | 2026-12-01 | 0.19.0 (version.json) | none (branch in voter-list clone) | 0 | attendance.townhall-records.com (DNS fails: not live) | yes(1) | yes | yes | 0.19.0 library "not released"; has KNOWLEDGE, CHANGELOG, version.json, CI. |
| election | Townhall Records: election product (separate repo; see PLAN-townhall-five-repos) | public | 2026-11-28 | - | none | 0 | elections.townhall-records.com (DNS fails: not live) | NO | NO | NO | Empty shell: only a README with 1 line. Retire or fill (plan said five repos; code lives in townhall-records and voter-list branches). |
| meeting | Townhall Records: meeting product (separate repo; see PLAN-townhall-five-repos) | public | 2026-11-28 | - | none | 0 | meetings.townhall-records.com (DNS fails: not live) | NO | NO | NO | Empty shell: only a README with 1 line. Same as election. |

### Veridian (4)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| compliance-tracker | ComplianceTrack - Multi-tenant SaaS Compliance Management Platform. One Portal. One Truth. | public | 2026-12-01 | 0.2.0 (package.json) | C:\ct\ct (+dpdp-pay and 11 other clones) | 24 | veridian-compliance-ai.vercel.app (200, 18 pages answer; Vercel supposed locked) | yes(22) | NO | yes | 24 open PRs, 22 CI workflows. Vercel site still answers 200: check it is only the owner-approved paused state. Public. |
| veridian-dpdp | Veridian DPDP (copy from compliance-tracker, 3 Nov 2026) | public | 2026-11-25 | 0.1.0 (CHANGELOG) | C:\ct\veridian-dpdp | 1 | dpdp.veridian-aios.com 0.2.1 (live; apex 301 to it) | yes(4) | NO | yes | README says "Private repository" but it is PUBLIC (mismatch). Copy of compliance-tracker (3 Nov). Registry also names dpdp-pay: that is only a local clone of compliance-tracker (C:\ct\dpdp-pay), not a GitHub repo; confirm which copy is the source of truth. |
| veridian-ui-kit | (no description) @fchecklist/veridian-ui-kit | public | 2026-08-28 | 0.7.0 (package.json) | - | 1 | - | NO | NO | NO | Shared UI package. Tag v0.7.0 but latest GitHub release is v0.3.1 (mismatch). Public. |
| veridian-bridge | Read bridge: Supabase state exports for Claude Chat | public | 2026-08-24 | - | - | 1 | - | NO | NO | NO | One file, Supabase state exports for Claude Chat. Public: check what the exports hold. |

### RajatSir (3)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| rajatsir-site | Rajat Sir, Startup Coach: startup.rajatsir.com (React + Cloudflare Pages + D1) | private | 2026-12-01 | 1.3.1 (CHANGELOG) | C:\ct\rajatsir-site | 0 | startup.rajatsir.com 1.3.1 (live) | NO | NO | yes | Private. No CI, no KNOWLEDGE.md. Pages project rajat-agarwal-startup-coach now serves this same build. |
| startup-coach-site | (no description) Rajat Agarwal, Startup Coach: single-page website | public | 2026-11-25 | - | C:\ct\startup-coach-site | 1 | rajat-agarwal-startup-coach.pages.dev (200; same build as rajatsir-site) | NO | NO | NO | Old repo of the Startup Coach page; superseded by rajatsir-site. Retire candidate. Public. |
| proof-forge | (no description) Proof Forge | public | 2026-11-25 | - | C:\ct\proof-forge | 1 | proof-forge.pages.dev (200; build 1.0.0+769aba6, 15 Oct; page shows a Rs 1 cycle) | yes(2) | NO | NO | Not in the product list; live but stale. Owner decision: product or test. |

### PROJEXA (3)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| projexa | PROJEXA --- Construction Intelligence AI OS. Frontend for the AI-native construction ERP,  | public | 2026-12-01 | 0.2.2 (CHANGELOG) | C:\ct\projexa (+23 worktree clones) | 7 | projects.projexa-ai.com 0.2.2 (live; apex 308 to projects.) | yes(3) | NO | yes | 7 open PRs; no KNOWLEDGE.md; no terms/privacy link on live site (owner waits, P13). Public. |
| global-revenue-engine | Global Revenue Engine (Sumeet project) | public | 2026-07-11 | - | - | 0 | - | NO | NO | NO | EMPTY repository (no files, no default branch). Delete or fill. |
| sumeet-spec | Spec/memory doc for Sumeet's project (ChatGPT-authored) | public | 2026-07-09 | - | - | 0 | - | NO | NO | NO | One spec file (ChatGPT-authored) for the Sumeet project. Public: should be private. |

### Moneypenny (4)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| moneypenny | Corporate Moneypenny: internal credit ledger (all rights reserved) | public | 2026-11-27 | 0.2.0 (CHANGELOG) | C:\ct\moneypenny | 4 | moneypenny.pages.dev (page "Connect with Moneypenny", 200); API moneypenny.corporatetambola.com answers 401 | yes(1) | yes | yes | CHANGELOG head 0.2.0 "not deployed"; open PRs include 0.3.0 go-live prep ("dark, nothing deployed"). Credit ledger code is PUBLIC (note). No version.json. |
| moneypenny-chat | Moneypenny Chat: Need help, Suggest an option or feature, Stuck: tell where. One modular i | public | 2026-11-25 | - | C:\ct	ownhall-patches\moneypenny-chat (head 0.4.1; GitHub branch has 0.4.6) | 1 | not live (no address found; moneypennychat.pages.dev does not resolve) | NO | NO | NO | DEFAULT BRANCH HAS ONLY A README. The real chat code (CHANGELOG 0.4.6, round 11) sits on unmerged branch cloud/chat-c1-c3-2026-11-25 (PR #1 open). Public. |
| partner-circle | Partner Circle: one dashboard over Moneypenny and Monopoly | public | 2026-11-25 | 1.0.0 (package.json) | C:\ct\partner-circle | 2 | not live (partnercircle.pages.dev and partner-circle.pages.dev do not resolve) | NO | NO | NO | No README. v1 PR #1 still open; 1.0.7 merged. No CHANGELOG/KNOWLEDGE in root. Public. |
| monopoly | Office target-and-reward game engine (all rights reserved). Not live. | public | 2026-11-25 | 0.1.0 (CHANGELOG) | C:\ct\monopoly | 1 | not live (README: "Not live") | yes(2) | yes | yes | Office target-and-reward game; 0.1.0; has KNOWLEDGE and CHANGELOG. |

### API Hub (2)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| api-hub | API Hub: manifests and wiring for the Corporate suite's AI API (private) | private | 2026-11-21 | 0.1.0 (package.json) | C:\ct\api-hub | 1 | not live (no address found) | NO | NO | NO | Private. Default branch boss16/ignore-wrangler-cache (not main). PR #1 "version files 0.1.0" open since 21 Nov. No KNOWLEDGE/CHANGELOG. |
| games-ai-gateway | Games AI gateway: one key-based API for AI assistants (private) | private | 2026-11-20 | 0.1.0 (package.json) | C:\ct\games-ai-gateway | 0 | not live (unchecked) | yes(1) | NO | NO | Private AI gateway for games; version 0.1.0 in package.json; 0 PRs. |

### Marketing (4)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| marketing-ledger | (no description) marketing-ledger (private) | private | 2026-12-02 | - | C:\ct\marketing-ledger | 9 | - | yes(8) | NO | NO | Private memory of all marketing; 9 open PRs; no KNOWLEDGE/CHANGELOG (it is the ledger itself). |
| daily-marketing-activities | Marketing engine: D1 email DB + dashboard (Cloudflare Pages) | private | 2026-11-28 | 0.4.0 (version.json) | C:\ct\daily-marketing-activities | 0 | dailymarketingactivities.pages.dev 0.4.0 (302 to login) | NO | yes | yes | Private. README is a bootstrap line only ("Bootstrap commit so pull requests have a base"); has KNOWLEDGE, CHANGELOG, version.json. 0 open PRs. |
| corporate-push | Notify-me web push service (Cloudflare Worker + D1) | private | 2026-11-25 | - | C:\ct\corporate-push | 1 | worker address unknown (not checked) | NO | NO | NO | Private. README is one line. No CHANGELOG/KNOWLEDGE. |
| lucifer-site | (no description) no README | private | 2026-11-16 | - | C:\ct\lucifer-site | 0 | lucifertech.com (200, 3 pages) | NO | NO | NO | Private, no README, no description, no version file, no CI. |

### Internal (4)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ops-register | (no description) no README | private | 2026-12-02 | - | C:\ct\ops-register | 0 | - | NO | NO | NO | Master register (CSV + plans). No README. Default branch master. |
| ledger-reports | Owner-only ledger reports (A Razorpay / B central / C websites) of IT SERVICES BY RAJAT AG | private | 2026-12-01 | - | C:\ct\ledger-reports | 0 | - | yes(2) | NO | NO | Private owner reports of the 3 payment ledgers. CI 2 workflows. |
| scheduler | Scheduled housekeeping and website checks for the products of IT Services by Rajat Agarwal | public | 2026-11-30 | - | C:\ct\scheduler | 0 | - | yes(4) | NO | NO | Public by design (free Actions minutes). 4 workflows run housekeeping and website checks. |
| domain-registry | Private inventory of all domains, sites and pages.dev/vercel addresses (no secrets) | private | 2026-11-26 | - | C:\ct\state-read\domain-registry (new shallow clone, read-only) | 0 | - | NO | NO | NO | Private snapshot of 26 Nov; already out of date (lists voter-list. which does not resolve; says mom-app.pages.dev is the real MOM site but it serves a Chinese page). |

### Other (8)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| itservices-site | (no description) no README | public | 2026-11-25 | - | C:\ct\itservices-site | 3 | itservices-rajat-agarwal.pages.dev (200, 9 pages) | NO | NO | NO | The payee and central ledger site. No description, README, CHANGELOG, version.json or CI. 3 open PRs. Public repo with the payment functions (note). |
| mom-app | MOM (Minutes of Meeting): numbered action points, owners, history and sharing on Cloudflar | public | 2026-11-25 | 2.0.0 (CHANGELOG) | C:\ct\mom-app | 1 | mom-app.pages.dev (200) but it serves a Chinese page "AI rehabilitation system" | yes(1) | yes | yes | Registry says this is the real MOM site: it is not (wrong content, or the name is not ours). mom.projexa-ai.com 404, mom.veridian-aios.com no DNS. |
| jyotish-engine | jyotish-engine | public | 2026-11-23 | - | C:\ct\jyotish-engine | 5 | lalkitabhorary.com has no site (127.0.0.1 placeholder; connection refused) | yes(1) | NO | NO | README says "(private)" but repo is PUBLIC (mismatch). 5 open PRs. |
| jyotish-code | jyotish-code | public | 2026-11-16 | - | - | 0 | - | NO | NO | NO | Rules database (24,171 rules), PUBLIC. Own IP: should probably be private. |
| veda-advisors | Veda Advisors - Custom Website for Rajat Rajkamal Agarwal, Startup Fundraising Advisor | public | 2026-08-31 | 0.2.0 (package.json) | - | 10 | vedaadvisors.pages.dev (200); vedaadvisors.com timed out (domain on Wix, 404 on 26 Nov) | yes(4) | NO | NO | Veda Advisors website; 10 open PRs, 4 workflows, no README; last push 31 Aug. |
| infisuite-reverse-engineering | Reverse-engineered documentation of infisuite CRM/Billstack/Contracts/Ticketing systems | public | 2026-07-27 | - | - | 0 | - | NO | NO | NO | Reverse-engineered docs of a third-party system. Public: should be private. |
| odoo-reverse-engineering | Reverse-engineered documentation of Odoo ERP (every app/module) from the live front end | public | 2026-07-20 | - | - | 0 | - | NO | NO | NO | Reverse-engineered docs of Odoo. Public: should be private. |
| zoho-reverse-engineering | Reverse-engineering documentation of Zoho CRM and Zoho Projects (Owner directive 2026-07-2 | public | 2026-07-20 | - | - | 0 | - | NO | NO | NO | Reverse-engineered docs of Zoho. Public: should be private. |

### Retired (6)

| repo | what it is | vis | last push | latest version | local clone | open PRs | live address | CI | KNOW | CHLOG | note / fault |
|---|---|---|---|---|---|---|---|---|---|---|---|
| cg-journey-tmp | temporary test runner, will be deleted | public | 2026-11-01 | 0.9.11 (package.json) | - | 0 | - | NO | NO | NO | Says "will be deleted" (1 Nov). Delete. |
| veridian-brain | VERIDIAN AI OS 'Brain' -- Phase A groundwork scaffold. Not yet extracted from compliance-t | public | 2026-09-01 | 0.0.0 (package.json) | - | 0 | - | NO | NO | NO | One commit since July; scaffold never extracted. |
| veridian-scripts | Historical snapshot (through 2026-08-17) of the now-decommissioned VERIDIAN-DEV /opt/verid | public | 2026-09-01 | - | - | 9 | - | NO | NO | NO | Frozen snapshot of a deleted server (338 root items), 9 open PRs, public. Archive it. |
| veridian-ai-os | Historical snapshot (through 2026-08-18) of the now-decommissioned VERIDIAN-DEV /opt/verid | public | 2026-09-01 | - | - | 7 | - | NO | NO | NO | Frozen snapshot of a deleted server, 7 open PRs, public. Archive it. |
| claude-control | Cross-project controller/coordination ledger (CONTROLLER.yaml) spanning compliance-tracker | public | 2026-08-18 | - | - | 3 | - | yes(1) | NO | NO | Already archived. |
| zai-sap-reports-queue | Closed-ended SAP-parity report tasks queued for Z.ai free-session workers | public | 2026-07-29 | - | - | 0 | - | NO | NO | NO | Z.ai task queue, July. Public. |

## 4. Lists the owner asked for

### 4.1 Repos with no description (10)
ops-register, marketing-ledger, corporate-luckydraw, itservices-site (the payee!), startup-coach-site, proof-forge, games-testing, lucifer-site, games-t99-cloud, veridian-ui-kit. (global-revenue-engine and sumeet-spec do have one-line descriptions.)

### 4.2 Repos with no README (9)
ops-register, partner-circle, itservices-site, corporate-games-site, lucifer-site, veda-advisors, veridian-bridge, global-revenue-engine (empty), sumeet-spec. Another 6 have a README of one line only (election, meeting, moneypenny-chat, corporate-push, daily-marketing-activities "Bootstrap commit", jyotish-code).

### 4.3 Repos with no KNOWLEDGE.md in the root (51)
Everything except the six named in section 1. Priority to add: corporate-home, corporate-console, corporate-bingo, corporate-tambola, corporate-luckydraw, corporate-snakes-and-ladders, corporate-tic-tac-toe, corporate-luck-by-chance, townhall-records, voter-list branch work, projexa, rajatsir-site, itservices-site, api-hub, partner-circle, moneypenny-chat (merge the branch first), veridian-dpdp, lucifer-site, marketing-ledger.

### 4.4 Stale (more than 30 days since last push) but looks live or in use
| repo | last push | why it looks live |
|---|---|---|
| veda-advisors | 31 Aug | vedaadvisors.pages.dev answers 200 (title VEDA ADVISORS, lang en-IN); vedaadvisors.com timed out (domain on Wix; 404 on 26 Nov); 10 open PRs, 4 workflows |
| veridian-ui-kit | 28 Aug | shared package used by compliance-tracker and PROJEXA (tag v0.7.0) |
| veridian-bridge | 24 Aug | Supabase state exports; public; unknown consumer |
| veridian-brain / veridian-scripts / veridian-ai-os | 1 Sep | declared frozen/decommissioned; still public with open PRs (9 and 7) |
| zai-sap-reports-queue, infisuite-/odoo-/zoho-reverse-engineering, global-revenue-engine, sumeet-spec | Jul | no live address; archive or make private |
Everything not listed here was pushed since 1 Nov 2026 (the oldest of those: cg-journey-tmp 1 Nov, corporate-internal-notes 2 Nov, Corporate-Games and corporate-game-core 14 Nov); the main product repos were all pushed on 1-2 Dec.

### 4.5 Public repos that should maybe be private (only noted; no secrets were read)
| repo | reason |
|---|---|
| corporate-internal-notes | its own text says PRIVATE, owner only |
| corporate-tambola | description says "(private)"; live paid product (pay routes sit in the repo) |
| moneypenny, moneypenny-chat, partner-circle, monopoly | credit ledger / payout rules are money logic; "all rights reserved" but world-readable |
| itservices-site | the payee site: ledger functions and SITE_CODES public |
| compliance-tracker, veridian-dpdp | commercial product source; CLAUDE.md names infrastructure projects |
| jyotish-engine, jyotish-code | 24,171-rule database and engine marked "private" in README |
| infisuite-, odoo-, zoho-reverse-engineering | reverse-engineered third-party system documentation |
| sumeet-spec, global-revenue-engine | client (Sumeet) project material |
| veridian-scripts, veridian-ai-os, veridian-bridge | server automation snapshots and Supabase exports: run a secret scan before keeping public |
| lucifer-site | already private (registry suggests making it public: only after a secret scan) |
Rule of thumb already stated by the owner: repos public so CI minutes are free; the scheduler repo is public on purpose. A secret scan is the gate, not the visibility.

### 4.6 Duplicates and retire candidates
| candidate | duplicate of / reason | suggested action (owner decides) |
|---|---|---|
| corporate-games-site | corporate-home (the live hub; registry itself flags two repos feed the hub) | archive |
| startup-coach-site | rajatsir-site (same Pages project now serves 1.3.1 from rajatsir-site) | archive |
| veridian-dpdp vs compliance-tracker vs local dpdp-pay | veridian-dpdp is a 3 Nov copy; dpdp-pay is a clone of compliance-tracker | pick one source of truth, record in ops-register |
| election, meeting (and attendance, voter-list) | five-repo Townhall plan; only voter-list and townhall-records hold code; the others are shells or unreleased libraries | fill or archive |
| mom-app | live name mom-app.pages.dev serves an unrelated Chinese page | check the Pages project name and the repo; maybe re-deploy under our own name |
| cg-journey-tmp | "will be deleted" | delete |
| veridian-brain, veridian-scripts, veridian-ai-os, claude-control (already archived) | frozen history | archive the other three |
| global-revenue-engine | empty | delete or fill |
| proof-forge | live since 15 Oct, not in the product list | owner: product or retire |
| games-testing, games-t99-cloud, Corporate-Games index | support repos for the 99.99 programme and index | keep; add descriptions |

### 4.7 Local clones
112 git folders under C:\ct were mapped to repos (list: C:\ct\state-read\all\clones.txt). Repos with MANY copies (cleanup candidate when disk is short): projexa 24, compliance-tracker 13, corporate-tambola 9, corporate-bingo 7. Repos with NO local clone: attendance, election, meeting, jyotish-code, veridian-brain/-scripts/-ai-os, veda-advisors, veridian-ui-kit, veridian-bridge, claude-control, zai-sap-reports-queue, the three reverse-engineering repos, sumeet-spec, global-revenue-engine, corporate-game-core, games-t99-cloud, corporate-internal-notes, cg-journey-tmp. (Corporate-Games index is at C:\ct\corporate-games-index; moneypenny-chat at C:\ct	ownhall-patches\moneypenny-chat; dpdp-pay at C:\ct\dpdp-pay is a clone of compliance-tracker.) domain-registry had none; a shallow read-only clone was made at C:\ct\state-read\domain-registry.

### 4.8 What I could not check
- Cloudflare Pages project list and DNS records (no token used, per rules); addresses were checked by live requests only.
- Worker addresses for corporate-push, games-ai-gateway, moneypenny-chat, api-hub: none known; unchecked.
- GitHub branch protection and secrets were not read.
- daily-marketing-activities PR count: first call failed, second call returned 0 open.
