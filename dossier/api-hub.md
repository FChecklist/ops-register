# API Hub dossier (written 2 Dec 2026; update in place after every release)

Sources: ops-register (README, GATES, NOW, VERSIONS.csv, releases.csv, audits.csv, pending.csv, checklist-50.csv rows 40-41, BOSS-PROMPT, STATE-PLATFORM section 4, STATE-CLOUDFLARE, STATE-ALL-REPOS), repo FChecklist/api-hub (PRIVATE; fresh blobless clone with full history at C:\ct\docs2\api-hub; README, CHANGELOG.md, KNOWLEDGE.md and package.json were read through `gh api` on the branches named below; the heavy checkout of the whole suite-wiring branch timed out on the flaky network and was not completed), memory (api-hub-one-portal-plan-2026-11-14). Live facts are what STATE-PLATFORM recorded on 2 Dec 2026 ("STATE"). No live re-check was done for this dossier. Unconfirmed = "unchecked".

## 1. Identity
- **What it is.** One place where every product shows, in plain words, what an AI assistant may do with it. Each product adds ONE manifest file; the build turns all manifests into a small static website: a Hub page (one plain-words card per product), one page per product with every function's Instruction Card (what, why, when, when not, how, can, must never, what to say, what to show, if wrong, next, plus a four-part screen: text with numbered choices, picture, phone page, widget), `llms.txt`, `openapi.json`, `mcp-tools.json`, `status.json` (the global off-switch, never cached) and example screen pictures. Nothing in it moves money; for money, the AI may only ASK and a person approves in the product.
- **Who it is for.** AI assistants and the owner's team (a "one portal for AI" idea, owner order 14 Nov 2026). Customers do not use it directly. Owner decisions still pending: the Hub's own domain name (suggested api.veridian-aios.com), which product comes second, deploy go-ahead.
- **Address.** https://veridian-api-hub.pages.dev (no custom domain; checklist 41: domain choice open).
- **Repo.** FChecklist/api-hub (PRIVATE). **The GitHub default branch is `boss16/ignore-wrangler-cache`, not a release branch** (STATE-ALL-REPOS R5). Branches: `master`; `claude/magical-tesla-eutoh4` (the version files, PR #1, open: commit 9a54eb3); `suite-wiring-moneypenny-monopoly` (newest work, ca44a48, NOT merged). 43 commits across branches, 14 to 21 Nov 2026.
- **Hosting.** Cloudflare Pages project `veridian-api-hub` (static; latest deployment 41d01501 of 2026-11-16 per STATE-CLOUDFLARE). Deployed by hand upload of the built `dist/`; no GitHub deploy workflow.
- **Local clone.** C:\ct\api-hub (branch `suite-wiring-moneypenny-monopoly`, commit ca44a48, 19 Nov: this is the NEWEST work and the right place to start). Fresh doc clone: C:\ct\docs2\api-hub (partial; read only).
- **Related.** `FChecklist/games-ai-gateway` (local C:\ct\games-ai-gateway, branch wip-live-c6897f2-fixes, 0.1.0, 14 Nov, "WIP, not verified", nothing deployed): the API through which an AI organises/hosts a Tambola game by key; the Hub's Tambola manifest is generated from its actions. Hand-over rule: the AI never pays and never presses live buttons.

## 2. Now
| Item | Value |
|---|---|
| Live version | **No version is published.** The version file (0.1.0) lives in the repo root only; the build does not copy it into `dist/`; `/version.json` answers the generic Hub page (STATE). 0.1.0 is a label for the repo at commit d8295c4 (16 Nov). |
| Live build | The repo's README and KNOWLEDGE say the live copy is the build of commit 241c894 (14 Nov 23:01 IST). That is contradicted by the live status.json which lists 9 products (see Contradictions): the real live build is later, probably the 16 Nov deployment 41d01501. Exact commit: unchecked. |
| Deploy id | 41d01501 (STATE-CLOUDFLARE: latest Pages deployment 2026-11-16) |
| Rollback id | Not recorded anywhere. Previous deployment unchecked: read the Pages deployment list. |
| Branch that deploys | None. Hand upload by BOSS (with the owner's yes) of a locally built `dist/`. |
| Switches and flags | `status.json` hub mode = "on" (the global off-switch; the Tambola gateway also reads it). Every product's status = "Testing"; `api.deployed` is decided per product with evidence (a GET with no key) and a product cannot be marked Live unless deployed. No money or payment switch exists here by design. |
| Live content (STATE) | status.json: hub mode on; **9 products, all "Testing"**: bingo, compliance, dpdp, luckbychance, partner, projexa, snakesladders, tambola, tictactoe; plus a planned entry voterlist (no API yet). llms.txt about 40 KB, openapi.json about 1.6 MB, mcp-tools.json about 293 KB, all 200. |
| NOT on the live Hub | Moneypenny (13 functions), IT Services (3, read only), Corporate Monopoly (15), Lucky Draw, console, Housie page name, Rajat Sir, Townhall apps. Their manifests exist on branch `suite-wiring-moneypenny-monopoly` only. `/products/moneypenny` and `/products/itservices` serve the generic Hub page. |
| Honest status | Built + Audited (4 rounds) + Live (older build). NOT Proven: no key issue test, no real AI run through the live Hub (a first real-model run was recorded 16 Nov). Release about 65 percent, commercial about 15 percent. |

## 3. Version history
Only ONE numbered version exists. Before it the work was unnumbered, 14 to 16 Nov. No version has been bumped since; the 19 Nov suite-wiring commits are unnumbered and not live.

| Version | Date | What changed | Why | PR / commit | Deploy |
|---|---|---|---|---|---|
| 0.1.0 | 2026-11-16 (label; files committed 2026-11-21 IST) | First numbered version, a label for the repo as it stood at d8295c4 (same number as package.json). Repo had 40 commits, 14 to 16 Nov. Not deployed as a whole. | Version numbering became mandatory (owner 21 Nov). | commit 9a54eb3 on `claude/magical-tesla-eutoh4` (PR #1, open) | none as 0.1.0; the live copy is an older or equal build (see section 2) |
Unnumbered milestones (from CHANGELOG, git log):
| Date | Milestone | Commit |
|---|---|---|
| 2026-11-14 | First build: manifest schema and validator, Tambola converter, build tool, Hub page, global off-switch, 79 tests; audit round 1 fixes (honest off-switch wording, 390 px fit, ten-shape secret guard); fairness line "No one knows the next number" only because the game code proves it; scripted card follower and mock gateway. | b8faefb, 8cba311, 241c894 (the live-copy commit named in README), e47a3cb |
| 2026-11-15 | Products added: DPDP AI link (12 functions), PROJEXA (16 functions from its own MCP tools), Compliance / Veridian AI OS (35), the four other games (Bingo, Tic Tac Toe, Snakes and Ladders, Luck by Chance), Partner Circle (15, not deployed); planned entries (Voter List first); card test with deliberately broken cards; money and secret guards; audit rounds 2 and 3. | 9c13119, 8884711, c67ed76, 5dc4a26, 211df30, f4e6b47 |
| 2026-11-16 | Round 4 audit fixes; committed per-product snapshots checked on every build; `api.deployed` decided from evidence; fast-path line in llms.txt; mock server and first real-model run recorded; `.wrangler` cache ignored (the default-branch tip). | c980a04, bb356ec, 5c08700, a73cd46, d8295c4 |
| 2026-11-19 | Suite wiring: Moneypenny and Monopoly manifests, IT Services read-only entry, "Suite wiring" page, safeguards, contract check; api-runner audit fixes. NOT merged, NOT live. | 98bca99, ca44a48 |

## 4. How it works
- **Source layout (from README).** `manifests/<code>.json` (one per product), `planned/` (products with no API yet), `snapshots/` (committed per-product snapshots, checked on every build), `src/` (cli: `node src/cli.mjs validate|build`), `tools/convert-*.mjs` (converters that READ the product folders), `test/*.test.mjs`, `docs/HUB-DESIGN.md` and fix tables of the audit rounds.
- **What the build refuses.** A function missing any card field, numbered how-steps with an example call and answer, its four-part screen, the read/write and money flags, or where its API lives and which key levels may use it; a money step that does not need a person; a key level that may "do" a money step; a product marked Live that is not deployed; anything that looks like a key or secret; the words we/our/us or a dollar sign in a card; a function whose money flag is "none" but whose text mentions payment unless a named reviewer and reason are recorded.
- **Products and how the manifests are made (README on the suite-wiring branch).** Tambola 30 functions; DPDP 12; PROJEXA 16 (computed 40 direct and 79 ask-only changes); Compliance 35; Bingo 23, Tic Tac Toe 22, Snakes and Ladders 23, Luck by Chance 22; Partner Circle 15 (not deployed; AI never touches a payout); Moneypenny 13 (7 reads, 6 ask-only; not deployed); IT Services 3 (statements and status only); Monopoly 15 (6 reads, 9 ask-only; not deployed); Voter List planned. Cards and screens are hand-written; paths, levels and money flags are made by machine from each product's own definitions.
- **Data.** None: a static site. **Roles.** The owner's team (builds and uploads); AI assistants (read the Hub); products' own keys decide what an AI may do.
- **Integrations.** Reads (never writes) the product folders for the converters. The DPDP AI link and PROJEXA work link are real product APIs. Moneypenny, IT Services, Monopoly manifests describe the money chain but are not on the live Hub. No Moneypenny Chat or credits are used by the Hub itself.

## 5. How to build, test, deploy, roll back
- **Clone.** Use C:\ct\api-hub (branch `suite-wiring-moneypenny-monopoly`) or a fresh clone of that branch; NOT the GitHub default branch (an older tip). Node 20 or newer (built on Node 26); `bun` only for some converters. Nothing to install (no dependencies).
- **Commands (from package.json).** `npm test` = `node --test --test-concurrency=1 test/*.test.mjs`; `npm run validate`; `npm run build` (writes `dist/`; fails and writes nothing if a manifest is incomplete); `npm run convert:tambola|dpdp|projexa|compliance|games|partner` (and moneypenny/monopoly/itservices on the suite-wiring branch); `npm run snapshot` (after a deliberate hand edit, then READ the git diff). The converters need the product folders next to it, or `--gateway`, `--source`, env `GATEWAY_DIR`, `CT_DPDP`, `CT_COMPLIANCE_TRACKER`.
- **Release rule.** Each deployed change: bump `package.json`, `version.json` (repo root), add a CHANGELOG.md entry (IST dates) and update KNOWLEDGE.md in the same PR. The build does not copy version.json to `dist/` (a gap: add it so the live Hub can show its version).
- **Deploy (BOSS, only after two independent AUDIT: PASS on the exact head and the owner's yes for the deploy go-ahead).** `npm run build`, then upload `dist/` to the Pages project `veridian-api-hub`: the pattern used for other static projects is `npx wrangler@3 pages deploy dist --project-name veridian-api-hub --branch main --commit-dirty=true` (the exact command used for earlier Hub deploys is not recorded: unchecked). Record the current deployment id from Cloudflare first (rollback id). After: GET `/status.json` (must show the expected product count), `/llms.txt`, `/openapi.json`, `/mcp-tools.json`, `/products/<code>`; STATE's goal after the suite wiring is 12 or more products.
- **Rollback.** Cloudflare dashboard, Pages `veridian-api-hub`, Deployments, "Rollback to this deployment" on the recorded id (the id before 41d01501 is unchecked).
- **Gotchas.** (1) RAM about 1 GB: build is light but tests are many; one command at a time. (2) Windows: short paths; the DPDP converter needs a Node that imports .ts. (3) The money honesty checks are nets for honest mistakes, not controls: a new product that says "money: none" must be read by the owner before it is published. (4) Do not use the GitHub default branch. (5) The Hub's llms.txt says "NOT DEPLOYED" first for any undeployed product: keep `api.deployed` true only with a proof URL. (6) Hub PRs also change what AI keys appear to be allowed to do: any widening of an AI key level needs the owner.

## 6. Tests
- **Run:** `npm test` (Node built-in test runner, concurrency 1). 79 tests at the first build (14 Nov), many more after (card test, drift checks, claims and secret checks with deliberately broken twins, converter tests). Current count: unchecked (not run). The DPDP converter tests "skip loudly if the product folder is missing". tests.csv has no API Hub row. Known pre-existing failures: none recorded.

## 7. Audit history
| Date | Item | Verdict | File |
|---|---|---|---|
| 2026-11-14 | Round 1 (H1, M1-M5, L1-L5) and round 2 | fixed after FAIL findings | marketing-ledger api-hub/HUB-ROUND2-AUDIT |
| 2026-11-15 | Round 3 (secret guard, DPDP D1/D4, money M6a, card test C1) | fixed | HUB-ROUND3-AUDIT |
| 2026-11-16 | Round 4 (F1, F2, M1-M3, L1-L5) | fixed | HUB-ROUND4-AUDIT, STEP1 |
| 2026-11-19 | api-runner audit of 98bca99 | fixed in ca44a48 (verified against the code) | not recorded as a file here |
No PASS pair on the exact head of any Hub commit is recorded; no audit file exists for the suite-wiring branch or the version PR (STATE-PLATFORM "audit files missing").

## 8. Owner rulings that apply
| Date | Ruling |
|---|---|
| 2026-11-14 | One single API portal; every business, website, product shows its API on it so AI can work; step by step; fronts existing product APIs (does not replace them); read first, writes confirmed, money never by AI alone; the API must also hand the AI a SCREEN to show the user; every function needs a complete Instruction Card. "Yes, start." |
| 2026-11-14 night | Owner added the screen requirement and the Instruction Card requirement (see memory note). |
| 2026-11-16 | Owner decisions recorded in the Hub docs (fairness line only where code proves it). |
| 2026-12-02 (checklist 40-41, BOSS) | Register the products; Testing becomes Live only where true; one key flow test; domain decision after products are registered (BOSS). |
| Always | Hosting Cloudflare only (BOSS-PROMPT); no spend; payments only via IT Services + Razorpay (the Hub only describes). |

## 9. Known faults and pending work
| Id | Item |
|---|---|
| STATE A1 (High) | The Hub shows no money-chain products (Moneypenny, IT Services, Monopoly) until the suite-wiring branch is merged, rebuilt and uploaded. |
| STATE A2 (Medium) | No key / usage / limits portal, only a static catalogue. |
| STATE A3 (Medium) / pending "api hub registration" | No Hub entry for Rajat Sir, Townhall apps, console, Lucky Draw. Builder B6 (queued, not started) registers them. |
| STATE A4 (Low) | No `version.json` served (404 returns the generic page). |
| checklist 40 | Register the 9 products (Testing to Live where true) and test one key flow. |
| checklist 41 | Hub landing and docs correct; domain decided. |
| "api hub" (pending.csv, 28 Nov) | Portal name, second product, deploy go-ahead wait on the owner. |
| Default branch | GitHub default is a non-release branch (pending "default branches"). |
| Warnings to review | The Hub warns that a PROJEXA Level 1 link can change anything with no undo; review before wider use. |
In flight: nothing (B6 not started). Owner decisions waiting: portal name/address, second product, deploy go.

## 10. Where to find more
- ops-register: state/STATE-PLATFORM-2026-12-02.md section 4; checklist-50.csv rows 40-41; pending.csv "api hub", "api hub registration", "default branches".
- Repo (branch suite-wiring): README.md (how it works, how to add a product), docs/HUB-DESIGN.md, the fix tables of audit rounds 1-4; on `claude/magical-tesla-eutoh4`: CHANGELOG.md and KNOWLEDGE.md (version rules).
- marketing-ledger: C:\ct\marketing-ledger\api-hub\API-HUB-PLAN-2026-11-14.md, HUB-ROUND2/3/4-AUDIT, STEP1.
- Memory: api-hub-one-portal-plan-2026-11-14, owner-issued-tokens-location (where API tokens are), ai-link-dictionary-oauth-state-2026-10-07, product-registry-codes-2026-11-12.
- Contradictions found: VERSIONS.csv says "UNCHECKED, 9 products Testing" (true per STATE); the README and KNOWLEDGE say the live copy is the build of 241c894 (14 Nov), but the live Hub shows 9 products that were added on 15-16 Nov and STATE-CLOUDFLARE shows a Pages deployment on 16 Nov; STATE-ALL-REPOS lists the last activity as 21 Nov while the real newest work is 19 Nov; README on the suite-wiring branch says IT Services is "Testing, deployed (read only)" while the live Hub does not list it; websites.csv "api hub site" row is all "unverified".

## 11. First 5 steps for a fresh session working on this product
1. `cd C:\ct\ops-register; git pull origin master`; answer GATE 0; read NOW.md, this file, STATE-PLATFORM section 4; check pending.csv for builder B6 (Moneypenny + API Hub) before starting anything.
2. `curl https://veridian-api-hub.pages.dev/status.json` today and count products (expect 9 plus a planned voterlist); read the Cloudflare Pages deployment list for `veridian-api-hub` and note the live id.
3. Work in C:\ct\api-hub (branch `suite-wiring-moneypenny-monopoly`) or a fresh clone of it; run `npm run validate` then `npm test` one command at a time; read README and docs/HUB-DESIGN.md.
4. If adding or updating a product: add ONE manifest (or re-run its converter), run the build checks, bump version in package.json + version.json + CHANGELOG + KNOWLEDGE, open a PR to a RELEASE branch (decide with BOSS which; the default branch is wrong), with the NOT-verified list. Do not deploy.
5. After two independent AUDIT: PASS on the exact head and the owner's yes, BOSS records the current deployment id, builds `dist/`, uploads it, checks `/status.json` for the new product count and `/llms.txt`, then does Gate R and adds a real VERSIONS.csv row with the Hub version.
