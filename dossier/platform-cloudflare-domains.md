# Platform: Cloudflare account, Pages projects, workers, zones, domains (written 2 Dec 2026; update in place after every release)

Plain English. Status words: Built, Audited, Live, Proven. "unchecked" means I did not look at it live today. Source: state/STATE-CLOUDFLARE-2026-12-02.md (a read-only API read by BOSS on 2 Dec), STATE-PLATFORM, STATE-ALL-REPOS, the memory notes and ai-os/DOMAIN_OWNERSHIP.yaml in the compliance-tracker repo. I did not call Cloudflare myself for this file.

## 1. Identity

- What this is: the shared ground every Corporate Tambola, Townhall, Moneypenny and marketing product stands on. It is not one product with one version; the rows for it in VERSIONS.csv are the individual products.
- Hosting rule (owner): Cloudflare only (Pages direct upload, D1 databases, Workers with a SQLite Durable Object, Email Routing and the Cloudflare Email Service). Vercel is locked: BOSS never deploys there. Vercel still hosts PROJEXA (projexa-ai.com), which is outside Cloudflare.
- Account identifier and tokens: values are never written in this register. Tokens live in C:\ct\ct\.env.local under these variable names: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_TOKEN, CLOUDFLARE_FULL_TOKEN, SUPABASE_ACCESS_TOKEN, RESEND_API_KEY and the RAZORPAY_* group (exact names in the memory note owner-issued-tokens-location.md). The same names also exist as Windows user environment variables and as GitHub secrets in compliance-tracker. For each deploy say only "location: C:\ct\ct\.env.local variable NAME".
- Repos: 57 in the FChecklist GitHub account (47 public, 10 private), 198 open pull requests in total (STATE-ALL-REPOS).
- Registry codes and the nine live site codes are in products.csv and websites.csv; I did not copy them here.

## 2. Now (2 Dec 2026)

- 25 Cloudflare Pages projects, 3 Workers (corporate-tambola-cron, moneypenny, moneypenny-chat), 6 zones. Not a Cloudflare zone: projexa-ai.com.
- Pages projects (latest deploy id and date in the 2 Dec read; "main" is the production branch for all). A later deploy may exist after that read, for example voter-list went to 0.27.0, deploy 6206b7f9, later on 2 Dec.

| Project | Addresses | Deploy | Date |
|---|---|---|---|
| corporatetambola-home | corporatetambola.com, home. and www. | 1953cc6f | 2 Dec |
| corporate-bingo | bingo.corporatetambola.com | 003dc1b8 | 1 Dec |
| corporate-tambola (Housie) | housie.corporatetambola.com | f6211af7 | 1 Dec |
| corporate-luckydraw | luckydraw.corporatetambola.com | 9e527f20 | 1 Dec |
| corporate-console | console.corporatetambola.com | 6888f90a | 1 Dec |
| rajat-agarwal-startup-coach | startup.rajatsir.com, www.rajatsir.com | c2464dde | 1 Dec |
| veridian-dpdp-app | veridian-aios.com, www., app., dpdp. | 84a4c821 | 1 Dec |
| townhall-site | hoa.townhall-records.com, townhall-records.com, www. | 55a0a135 | 1 Dec |
| voter-list | voterlist.townhall-records.com | 6321127e (0.26.1); 0.27.0 is 6206b7f9 | 1 and 2 Dec |
| dailymarketingactivities | pages.dev only | d94d0c39 | 28 Nov |
| corporate-luck-by-chance | luck.corporatetambola.com | dfd7b7c3 | 27 Nov |
| corporate-snakes-and-ladders | snakes.corporatetambola.com | c41b23d7 | 27 Nov |
| corporate-tic-tac-toe | tictactoe.corporatetambola.com | e6a326c6 | 27 Nov |
| itservices-rajat-agarwal | pages.dev only | b533b4c2 | 20 Nov |
| mom-app | mom-app-ew7.pages.dev | 58d59817 | 17 Nov |
| veridian-api-hub | pages.dev only | 41d01501 | 16 Nov |
| review-demos-x7k2 | pages.dev only | e30d4533 | 9 Nov |
| growth-partner | growth-partner-6q9.pages.dev | 7bd6e58e | 9 Nov |
| vedaadvisors | pages.dev only | f74d277b | 4 Nov |
| corporate-games | games.corporatetambola.com | 69086f62 | 3 Nov |
| lucifer-site | lucifertech.com, www. | 5473ea83 | 3 Nov |
| proof-forge | pages.dev only | 9f594b75 | 15 Oct |
| shobhakamalsolutions | pages.dev only | b0616318 | 13 Oct |
| projexa-static | pages.dev only | 0b740063 | 5 Oct |
| projexa-link-pages | pages.dev only | fd630b71 | 27 Sep |

- Zones and what they hold:
  - corporatetambola.com (29 records): CNAMEs for bingo, console, games, home, housie, luck, luckydraw, snakes, tictactoe, www and the bare name; AAAA for moneypenny (the Worker address); mail records (MX route1/2/3.mx.cloudflare.net, cf-bounce, DKIM, SPF, DMARC p=none, a resend record set, and send.corporatetambola.com for the bulk sender).
  - townhall-records.com (17 records): hoa, bare and www go to townhall-site.pages.dev; voterlist goes to voter-list.pages.dev; DMARC is p=reject here.
  - veridian-aios.com (30 records): bare, www, app and dpdp go to veridian-dpdp-app.pages.dev; CAA records allow sectigo, pki.goog and letsencrypt.
  - lucifertech.com (7 records): bare and www go to lucifer-site.pages.dev; mail is Google.
  - rajatsir.com (91 records): mostly old cPanel records pointing at the old host; only startup. and www are Cloudflare Pages.
  - lalkitabhorary.com (7 records): A records to 127.0.0.1 (placeholder, nothing live) plus mail routing.
- Addresses that do NOT exist (NXDOMAIN) and need a Pages project first: attendance, meetings, elections, voter-list (with a hyphen), meeting, election, voters on townhall-records.com.
- Stray or old projects needing an owner decision before anything is deleted: mom-app (serves an unrelated page; the MoM idea was dropped), review-demos-x7k2, growth-partner, shobhakamalsolutions, projexa-static, projexa-link-pages, proof-forge, vedaadvisors (the Veda segment), plus dailymarketingactivities and itservices-rajat-agarwal (these two are real and in use). The three hidden games (tictactoe, snakes, luck) are still deployed as placeholders.
- Not checked in the 2 Dec read and still unchecked here: anything behind a login, Cloudflare dashboard-only settings (Web Analytics, the content of Email Routing rules, WAF), Worker routes and Worker secrets or variables (never read).

## 3. Version history

- No version of its own. Per-product versions are in VERSIONS.csv and in the product dossier files. The Page project table above is a snapshot of the last deploy id per project; use releases.csv for history.
- Domain history that matters: voterlist.townhall-records.com was added 1 Dec; hoa became the main Townhall address 1 Dec; projexa-ai.com and www were found moved between Vercel projects twice (27 Jul and 16 Aug) before the ownership record below was made.

## 4. How it works

- Pages projects use direct upload (wrangler pages deploy). There is no Git link, so merging never deploys. Every deploy is a deliberate act and gets a deploy id, which the register keeps as the rollback.
- Owner's domain map (1 Dec): townhall-records.com is for hoa; veridian-aios.com is for dpdp; corporatetambola.com is for home (games under sub-addresses); projexa-ai.com is for projects; rajatsir.com is for startup. Market focus: Townhall is USA HOA only.
- Email: Cloudflare Email Routing and Email Service. The default sending provider is Cloudflare Email, except Lucifertech which uses Google (17 Nov). Resend ran out of its monthly quota on 21 Nov and fails; Cloudflare is the fallback.
- Payments: IT Services is the one payee (itservices-rajat-agarwal.pages.dev, D1 database itservices-payments, site codes TAM BNG TTT SNL LBC LDR DPD COA ITS; Townhall is not in the list), Razorpay is the one gateway, Moneypenny credits are the spending layer.
- API Hub: veridian-api-hub.pages.dev, 9 products, status "Testing".
- Partner Circle 1.0.7 is built but not deployed. (Its audit file: unchecked.)
- Domain ownership record: ai-os/DOMAIN_OWNERSHIP.yaml in the compliance-tracker repo is the single canonical record of which Vercel project owns each production domain. Today it says projexa-ai.com, www.projexa-ai.com and projects.projexa-ai.com belong to the Vercel project "projexa". veridian-aios.com is on Cloudflare Pages (project veridian-dpdp-app) and is not listed as a Vercel domain. Rule: read that file before any custom-domain change; never run "vercel domains rm" (it removes team ownership, not just one project). A workflow, domain-drift-check.yml, checks the live Vercel state every 15 minutes and fails when it stops matching the file; it cannot prevent a manual change. Vercel credits are exhausted and Vercel deploys are locked (R76), so no session may deploy there.

## 5. How to build, test, deploy, roll back

- Any Pages deploy: record the current deployment id; preview with a non-main branch name; deploy; look; tag; write the register rows. Command shape: wrangler pages deploy <folder> --project-name <project> --branch main. The exact folder and extra steps are in each product's dossier (voter-list.md uses a throwaway clone for real database ids).
- Rollback: Cloudflare dashboard, Pages, the project, Deployments, roll back to the recorded id. For D1 databases use Time Travel with the bookmark you wrote down before any migration.
- Workers: wrangler deploy; rollback in the dashboard, Workers, Deployments.
- Never deploy to a Cloudflare project the register does not list without asking BOSS. Never change DNS in the dashboard without reading the ownership record and telling BOSS first.

## 6. Tests

- No platform test. What exists: the domain drift workflow (Vercel side) and per-product tests. Cloudflare state is checked by a read-only API read (the 2 Dec one) rather than by a test. Live "Proven" checks per product are in the product dossiers.

## 7. Audit history

- The 2 Dec read of Cloudflare found latest deploy ids matching the records for home 1953cc6f, bingo 003dc1b8, console 6888f90a, townhall-site 55a0a135, voter-list 6321127e and dpdp 84a4c821. No other platform audit file exists that I found.

## 8. Owner rulings that apply

- Cloudflare only; Vercel locked.
- Version numbering is mandatory: every product, site and page update gets a version and notes in its own git; no deploy without a bump (21 Nov).
- Payments only via IT Services and Razorpay (29 Oct).
- Sending provider default is Cloudflare Email (17 Nov).
- Open owner gates from MASTER-PLAN-100: G1 sign-in codes, G2 money switch-on, G3 prices, G4 invoicing and PayPal, G5 PROJEXA identity, G6 rotate the key hash found in a public file, G7 Vercel reconcile, G8 legal text, G9 small marketing acts.
- Do not delete or change anything in the stray list above without the owner's word.

## 9. Known faults and pending work

- A key hash sits in a public file in townhall-records (docs/payments/0013_townhall_site.sql), gate G6.
- Eight stray or old Pages projects (list above) and three hidden-game placeholders still deployed.
- The Townhall sub-addresses attendance, meetings and elections do not exist yet.
- lalkitabhorary.com points at 127.0.0.1 (nothing live).
- rajatsir.com carries 91 records, mostly legacy cPanel ones for the old host. Whether to clean them is not decided in any note I read.
- Worker routes and secrets are unchecked. Dashboard-only settings are unchecked.
- projexa-ai.com is outside Cloudflare; it has its own Vercel project and its own record in DOMAIN_OWNERSHIP.yaml.

## 10. Where to find more

- ops-register: state/STATE-CLOUDFLARE-2026-12-02.md, state/STATE-PLATFORM-2026-12-02.md, state/STATE-ALL-REPOS-2026-12-02.md, state/STATE-ALL-PAGES-2026-12-02.md, websites.csv, products.csv.
- compliance-tracker repo: ai-os/DOMAIN_OWNERSHIP.yaml, .github/workflows/domain-drift-check.yml.
- Memory notes: domain-product-map-owner-2026-11-02, product-and-domain-architecture-2026-10-29, owner-issued-tokens-location, use-cloudflare-api-before-dashboard (feedback-use-cloudflare-api-before-dashboard).
- Other dossier files: machines-and-routes.md and the product files in INDEX.md.

## 11. First 5 steps for a fresh session

1. Read GATES.md, NOW.md and this file.
2. Before any domain or DNS change read DOMAIN_OWNERSHIP.yaml in compliance-tracker and tell BOSS.
3. To see current state use the Cloudflare API read (token by variable name above), not the dashboard (owner rule, 14 Nov).
4. For a deploy follow the product's own dossier; record the current deploy id first.
5. Update this file, releases.csv and VERSIONS.csv in the same commit as any change.
