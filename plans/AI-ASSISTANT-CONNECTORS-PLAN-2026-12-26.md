# "Add to ChatGPT / Claude / Gemini / Copilot / Grok" for DPDP, Games and Townhall: plan

Date: 26 December 2026. Stage: **plan only**. Nothing was built, deployed, signed in to or sent.
Status of facts: platform and tenderkart facts come from public pages read on 26 Dec 2026; code facts come from a read-only survey of each repo's default branch (large files searched rather than read in full; tests counted, not run). "UV" means unverified.

## 1. Short answer

- One technology covers all five assistants: a **remote MCP server** (Streamable HTTP) with **OAuth 2.1**. There is no separate "plugin" to write per assistant.
- A user can add it themselves today in **Claude** (all plans) and **Grok**. In **ChatGPT** anyone can install a *reviewed directory plugin*; adding a custom server by URL is documented for Business and Enterprise/Edu (Plus/Pro: UV). **Gemini** has no user route outside the US. **Consumer Copilot** has no user route we could find; Microsoft 365 Copilot needs a company admin.
- DPDP and the three games already have AI-link APIs with human-only actions, so their MCP servers are mostly a wrapper plus sign-in. Townhall has no AI door yet and is mostly not live.

## 2. What tenderkart.in does

| Item | Finding |
|---|---|
| "Add to Claude" | Opens its Claude directory listing, `https://claude.ai/directory/tenderkart`; the user clicks Connect and signs in to Tenderkart |
| "Add to ChatGPT" | Opens its ChatGPT plugin page, `https://chatgpt.com/plugins/plugin_asdk_app_6abd373184f08191b86f08bdca735b4a` |
| After connecting | Buttons become "Ask Claude" / "Ask ChatGPT" and open a new chat with a prefilled tender question |
| Server | `https://tenderkart.in/mcp`, Streamable HTTP; unauthenticated calls get 401 |
| Sign-in | OAuth authorization code with PKCE, refresh tokens, dynamic client registration; API keys also accepted. Access token 1 hour, refresh 90 days, rotating |
| Scopes | `filters:read`, `tenders:read`, `documents:read`, `offline_access` |
| Tools (8, stated read-only) | `list_filters`, `list_filter_tenders`, `search_tenders`, `resolve_tenders`, `get_tender`, `list_tender_documents`, `prepare_tender_document_download` (30-minute link), `read_tender_document` |
| Price and limits | MCP add-on Rs 10,000 a year on top of a paid plan; 30 requests a minute; monthly search and download allowances; failed calls not counted |
| Privacy | States that each tool call is logged for 180 days and can be disconnected in Settings |

Sources: [mcp-setup](https://tenderkart.in/mcp-setup), [auth.md](https://tenderkart.in/auth.md), [pricing](https://tenderkart.in/pricing), [privacy](https://tenderkart.in/privacy), [terms](https://tenderkart.in/terms), [resource metadata](https://tenderkart.in/.well-known/oauth-protected-resource/mcp), [server metadata](https://tenderkart.in/.well-known/oauth-authorization-server).

**Could not be seen:** tool input schemas and annotations (need sign-in), the two directory listing pages themselves, live client registration, the connected-state screens. "Read-only" is the site's own statement.

**What to copy:** two buttons on the product page, a setup page with the server URL for other assistants, scoped read access first, a per-call log, and disconnect in Settings.

## 3. The five platforms (26 December 2026)

| | Ordinary user today | How it is added | Listing / review | Sign-in the server needs | Cost and limits |
|---|---|---|---|---|---|
| **Claude** | Yes. Free: 1 custom connector; paid: more. Team/Enterprise: owner adds | Settings > Connectors > Add custom connector > URL. A prefill link exists: `claude.ai/customize/connectors?modal=add-custom-connector&connectorName=NAME&connectorUrl=URL` (test it) | Submit from a paid plan; needs tool titles and read-only/destructive hints, docs, privacy, support, icon. Automatic scan, sometimes human review; timing not published | OAuth with protected resource metadata; CIMD, DCR or own client ID. Callback `https://claude.ai/api/mcp/auth_callback` | No listing fee stated; result about 150,000 characters; 240 s per call |
| **ChatGPT** ("apps" are now "plugins") | Directory plugins: yes. Custom URL: Business, Enterprise/Edu documented; Plus/Pro UV | chatgpt.com/plugins > + > custom MCP server | Verified identity, domain check, tool scan, test cases, video, demo account, privacy/terms; fee and time not stated | OAuth with PKCE (static client, CIMD, DCR). No API keys. Copy the callback the screen shows | **Commerce: physical goods only**; no selling or linking to subscriptions or credits; 13+ |
| **Gemini** | **Not in India or the EU.** US only, 18+, personal account, English | Settings > Connected Apps > Custom apps > URL | Connected Apps Platform (preview), Google console submission | OAuth with dynamic registration endpoint required | "Dozens of tools" discouraged; tool list is captured at registration. Gemini Enterprise: admin only |
| **Grok** | Yes, custom connector (paid-plan requirement UV) | grok.com/connectors > New > Custom > URL | No public third-party listing found | Not documented (UV) | Limits and usage rules not published or not readable (UV) |
| **Microsoft** | Consumer Copilot: **no route found** (UV). Work: admin only | Microsoft 365 admin center, or Copilot Studio > Add a tool > MCP | Partner Center to Agent Store; agents answer within 9 s; Teams store guidance bars gambling, politics and religion content | OAuth 2.1 or Entra ID | Users need a Microsoft 365 Copilot licence |

Sources:
- MCP: [authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [client registration](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration)
- Claude: [custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp), [authentication](https://claude.com/docs/connectors/building/authentication), [directory vs custom](https://claude.com/docs/connectors/building/directory-vs-custom), [submission](https://claude.com/docs/connectors/building/submission), [directory policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy), [usage policy](https://www.anthropic.com/legal/aup)
- ChatGPT: [plugins](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt), [developer mode](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt), [auth](https://developers.openai.com/apps-sdk/build/auth), [submission](https://developers.openai.com/plugins/deploy/submission.md), [guidelines](https://developers.openai.com/plugins/plugin-guidelines.md), [usage policies](https://openai.com/policies/usage-policies/)
- Gemini: [consumer custom apps](https://support.google.com/gemini/answer/17209137), [server guide](https://developers.google.com/connected-apps/mcp/server-optimization), [OAuth](https://developers.google.com/connected-apps/mcp/oauth), [Enterprise](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server)
- Grok: [connectors](https://docs.grok.com/grok/connectors), [API remote MCP](https://docs.grok.com/docs/guides/tools/remote-mcp-tools)
- Microsoft: [federated connectors](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/set-up-custom-federated-connectors), [Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent), [MCP plugins](https://learn.microsoft.com/en-us/plugins/plugin-mcp-apps), [certification](https://learn.microsoft.com/en-us/legal/marketplace/certification-policies), [Teams store rules](https://learn.microsoft.com/en-us/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/teams-store-validation-guidelines)

**Effect on our products.** Election tools must be administration and facts only, never campaigning (barred by ChatGPT; deception barred by Claude). Games must be presented as event games with no real-money wagering; free-to-play draws are not addressed in the rules read, so a review refusal is possible. Do not submit games or elections to the Microsoft store.

## 4. Shared build pattern

**One shared code package, one server per product family**, each on the product's own domain (proposed: `app.veridian-aios.com/mcp`, `mcp.corporatetambola.com/mcp`, `mcp.townhall-records.com/mcp`). Separate servers keep tenants, logs, listings and brands apart; shared code avoids three copies of the sign-in logic. Each server calls the product's existing API and holds no copy of business data.

Features of the shared package:
1. **OAuth 2.1**: protected resource metadata, server metadata, PKCE, audience-checked tokens; client registration by CIMD, dynamic registration and manual client ID (Gemini needs dynamic registration).
2. **Sign-in reuses the product's own method** (magic link or e-mail code) on the product's page. The assistant never sees a password or code. The consent screen names the assistant, the organisation or event, and the access level: **Read**, **Edit small things**, **Draft for my approval**.
3. **Tokens** short-lived with rotating refresh; a "Connected assistants" page to list and disconnect. AI link keys stay as they are and are not used as MCP sign-in.
4. **Tool design**: few, job-shaped tools (aim under 20 per server), plain names with a product prefix, strict input schemas, title and read-only/destructive hints on each, small paged results, errors that say what to do next, an idempotency key on every write.
5. **Confirmations**: anything destructive, legal-weight, public or costing money is created as a **draft** and returns a link; the person approves it on our site. The server enforces this; it does not rely on the assistant asking.
6. **Tenant isolation**: organisation or event comes from the token, never from a tool argument alone; every call re-checks the role; tests try to read another tenant and must fail.
7. **Consent and audit**: record who connected which assistant, scopes, time; log each call (tool, record ids, outcome, not content); user can see and export it; set a retention period (tenderkart uses 180 days).
8. **Personal data**: tool results go to the AI company, so return counts and names only where the job needs them; mask phone and e-mail by default; no bulk export of people through chat; rosters are uploaded in the browser; say this in the consent screen and privacy notice; honour erasure in our logs.
9. **Text from users** (event names, notes, voter entries) is returned marked as data, so an assistant does not take it as instructions.
10. **Rate limits** per token, per organisation and per tool; daily write cap; a switch to disable writes or the whole connector.
11. **Website**: "Add to Claude" (prefill link), "Add to ChatGPT" (directory link once approved; until then "coming soon" or instructions for eligible plans), and a setup page with the URL for Grok and others. No button for Gemini or consumer Copilot yet.

**Per-platform differences to handle**: callback addresses (section 3); Gemini snapshots tool schemas, so breaking changes need a new path; Microsoft needs answers within 9 s; ChatGPT forbids purchase links; on-screen cards (MCP Apps) are optional and left to a later stage.

**Testing**: unit tests per tool; protocol tests with the MCP Inspector; sign-in tests per client; cross-tenant and wrong-role tests; prompt-injection cases in stored text; "AI cannot pay, vote, sign or publish" tests; five positive and three negative cases per product (ChatGPT asks for these); then a manual run in Claude, ChatGPT and Grok on a test tenant. Reviewers need a demo account that works without access to our e-mail; plan this early.

## 5. Product mapping

### 5a. DPDP (veridian-dpdp, app.veridian-aios.com, 0.6.0)

Existing: an AI-link API (context, jobs, playbook, law text, reports, history, registers, suggestions, small actions, drafts that a person confirms, three access levels, per-link rate limit) and the database functions the app itself calls. Data is server side.

| Journey | Tools | Level |
|---|---|---|
| Understand where we stand | `dpdp_get_context`, `dpdp_list_jobs`, `dpdp_get_job`, `dpdp_get_playbook`, `dpdp_get_law` | Read |
| Reports and history | `dpdp_report` (summary, by person, law, part), `dpdp_history`, `dpdp_get_register` | Read |
| Day-to-day running | `dpdp_add_note`, `dpdp_set_due_date`, `dpdp_assign_job`, `dpdp_mark_not_applicable` | Edit |
| Legal-weight steps (mark done, breach, request, erasure, policy, officer) | `dpdp_draft_action`, `dpdp_list_drafts`, `dpdp_suggest` | Draft, person confirms |
| Firm setting up a client | `dpdp_draft_client_org`, `dpdp_org_setup_status` (needs new API beyond the AI link) | Draft |
| Evidence pack, exports | `dpdp_request_export` returns a signed-in download link | Read |

**Stays in the browser:** sign-up and sign-in, Terms acceptance, choosing a plan and paying, payment proof, confirming drafts, publishing the public page, accepting invitations, uploading evidence files, consent given by a data subject.
**Billing rule kept:** only CA, CS, auditor and lawyer firms are charged. Their clients are never billed and never shown a price or upgrade message through the connector.

### 5b. Games (corporatetambola.com)

Existing: Housie, Bingo and Lucky Draw each have an AI-link API with role keys; Housie has a catalogue marking each action as AI, hand-over to organizer, or human only. State is server side (one database per game). The console handles e-mail sign-in and billing. `corporate-home` is marketing; `game-core` is a rules library. Route lists differ between games, so each game is checked separately. One server, with a `game` argument.

| Journey | Tools | Level |
|---|---|---|
| Home: what to play, prices page | `games_about` | No sign-in |
| Console: my account, team, events, credits balance | `games_whoami`, `games_list_events`, `games_team_status`, `games_credit_status` | Read |
| Create and set up an event | `games_create_draft`, `games_update_settings`, `games_clone`, `games_schedule` (and `games_draw_set` for Lucky Draw) | Edit |
| Publish and invite | `games_draft_publish`, `games_join_link` | Draft, organizer taps |
| Run on the day | `games_status`, `games_claims`, `games_announce`, `games_draft_cancel_or_reopen`, `games_draft_draw` | Read; anything affecting winners needs a tap |
| After | `games_results`, `games_summary`, `games_report_link` | Read |

**Stays in the browser:** payment, sign-in, players joining and marking, guest names entry, caller audio and big screen, pause/control approval from the organizer's device, report PDF. Numbers and draws remain computed by the product, never by the assistant.

### 5c. Townhall (repos from PROJECTS.json: townhall-records, voter-list, attendance, meeting, election)

Existing: `townhall-records`, `voter-list` and `attendance` have server APIs, server state and e-mail-code sign-in. **No AI door was found.** `meeting` and `election` hold only a README. Version files and READMEs say the apps are not deployed or preview only (attendance release state UV). The home page is live at townhall-records.com.
Two apps cover meetings and elections (`townhall-records` and `voter-list`): choose one before writing tools. Proposed: `voter-list` as the base, with the `attendance` service. HOA, strata and RWA are variants of the same tools (a "society type"), not separate servers.

| Journey | Tools (proposed) | Level |
|---|---|---|
| Home / console: my societies and role | `th_about`, `th_list_societies`, `th_get_society` | Read |
| HOA / strata / RWA set-up | `th_draft_society`, `th_set_rules` | Edit / draft |
| Voter list | `th_roll_stats`, `th_find_record` (masked), `th_run_checks`, `th_draft_record_decision`, `th_draft_publish_or_freeze` | Draft for publish and freeze |
| Attendance | `th_open_session_draft`, `th_attendance_status`, `th_quorum` | Read / draft |
| Meetings | `th_draft_agenda`, `th_draft_notice`, `th_list_motions`, `th_draft_minutes`, `th_list_actions` | Draft |
| Elections | `th_election_timeline`, `th_draft_notice`, `th_nomination_status`, `th_turnout`, `th_declared_results` | Read and draft only |

**Stays in the browser, always:** casting a vote, ballot codes, proxy signing, marking oneself present, identity proof and photos, opening/closing/counting/declaring an election, payment, erasure, team changes. No tool returns how anyone voted or a live count during polling.
**Needs building first:** a scoped, revocable delegate access for these apps (their current sign-in is built for a browser).

## 6. Rollout and effort

Effort is a planning estimate in developer working days with AI assistance. It is not measured and excludes platform review waits.

| Stage | Content | Days | Gate to next |
|---|---|---|---|
| 0 | Confirm platform unknowns on test accounts (Claude link, ChatGPT plan, Grok sign-in) | 1 | Owner says build |
| 1 | Shared package (sign-in, consent, audit, limits) + DPDP read tools; custom connector on a preview | 5 to 7 | Isolation and sign-in tests pass; independent audit |
| 2 | DPDP edit and draft tools, "Add to Claude" button, connected-assistants page, privacy text | 4 to 6 | Owner go-live approval |
| 3 | Claude directory and ChatGPT submission for DPDP | 2 to 3 | Approval |
| 4 | Games server: Housie first, then Bingo, Lucky Draw | 6 to 9 | Same gates |
| 5 | Townhall: after the chosen app is live; delegate access, then tools | 8 to 12 | Same gates |
| Later | Gemini when offered in India; Microsoft if a business customer asks; on-screen cards | open | |

Each stage that ships needs its own version, test, checklist and release records under the usual rules, and project codes for the product groups confirmed where still pending.

## 7. Decisions for the owner (A is recommended)

1. **Order.** A: DPDP first, then Games, Townhall only after it is live. B: Games first. C: all together.
2. **Money.** A: connector included at no extra charge at launch; no payment, price or upgrade message inside any assistant; payment stays on our sites. B: paid add-on later, sold only on our site (check each platform's rules first).
3. **First release reach.** A: "Add to Claude" custom connector plus a setup page first, directory submissions once it has run on real use. B: wait and launch Claude and ChatGPT listings together.

## 8. Not checked

No account was created and no connector added. Tool behaviour of live APIs was not exercised. ChatGPT Plus/Pro custom servers, Grok sign-in and rules, Microsoft consumer support, review times and fees are UV. Bingo and Lucky Draw payment routing was not confirmed. Which DPDP database changes are applied live must be checked before building on them.
