# DPDP-REV-2: read-only review of P07 DPDP (dpdp.veridian-aios.com)

[Model: Haiku 5.5 | Effort: medium | Project: P07 DPDP | Domain: audit (read-only) | Checklist: none (read-only, no registry write) | Version: 0.2.10 (live site GET 20 Dec 2026 06:44 UTC; registry 0.2.10; readiness file 17 Dec says 0.2.3 live / 0.2.7 pending, out of date)]

Date of review: 20 Dec 2026. Scope: static review of FChecklist/veridian-dpdp and FChecklist/compliance-tracker (folder dpdp-app/ and the DPDP migrations and functions) through `gh api`, plus the ops registry notes in C:\ct\ops-reg-ai. No clone was made: C: had 1.7 GB free (below the 2 GB rule). No test run, no deploy, no merge, no DB write, no mail, no sign-up. The only live contact was a plain GET of `/version.json` and `/act/` (both 200). No secret value was read or printed; secrets are named only.

Labels: FACT = seen in a file or a live GET (path and line given). GUESS = inference, not verified. Ratings: Critical / Major / Minor.

---

## 1. Verdict on the two owner requirements

| # | Requirement | Verdict | One-line reason |
|---|---|---|---|
| 5 | Email to all recipients every Monday 09:00 IST | **PARTLY BUILT (not live)** | Code, cron rows and dedupe are written. The digest cron fires at 06:00 IST, not 09:00. Nothing is deployed or confirmed live. |
| 6 | Replies collected automatically, dashboards update | **PARTLY BUILT (collection only)** | Inbound mail is classified and ticketed in code. A reply changes no obligation and no dashboard. No screen reads the tickets. Dashboards load on page open or after a user write, not live. |

---

## 2. Inventory: every recurring email or scheduled process in DPDP

Times: cron is UTC; IST = UTC + 5:30. "Live" means verified. The readiness file (17 Dec) says the Supabase edge-function deploy for mail is NOT done, and the Monday README says Vault secrets, cron and migrations were not applied. So unless the owner has done it since 17 Dec, no scheduled mail job is live. I could not read the production DB or the cron table, so this is GUESS for each row except where marked FACT.

| Job | What it does | Who gets it | When (UTC / IST) | Deployed / live | Source (FACT) |
|---|---|---|---|---|---|
| **Monday digest** (`dpdp-monday-digest`) | Weekly digest with each person's due steps, a one-click sign-in link, action buttons, the AI work link and "what your AI changed"; plus the ICP weekly checklist (migration 0763). Statutory-only view for people who stopped the weekly mail. | Every active member of an org who has jobs due or who has AI changes to report; unsubscribed people get the statutory-only view. | `30 0 * * 1` = Mon 06:00 IST | NOT live (GUESS: edge fn not deployed; cron not confirmed) | veridian-dpdp `db/reference-migrations-from-compliance-tracker/0606_dpdp_wo011_step4_timer.sql:1003-1016`; `supabase/functions/dpdp-monday-email/README.md` table |
| **Monday retry** (`dpdp-monday-retry`) | Re-runs the Monday digest if the week is not done. | Same as Monday digest | `30 1,3,6 * * 1` = Mon 07:00, 09:00, 12:00 IST | NOT live (GUESS) | `0654_dpdp_wo015_digest_indexes_self_signup.sql:138-150` |
| **Legal clocks** (`dpdp-legal-clocks`) | Sends the 72-hour data-leak clock notice and the 90-day rights clock notice. | Owner + active coordinators (`dpdp.org_notice_recipients`, 0606:183-200) | `30 3 * * *` = daily 09:00 IST | NOT live (GUESS) | 0606:1019-1030 |
| **Operator daily digest** (`dpdp-operator-digest`, migration 0667) | One email to the operator listing tickets from the last 25 h (class, sender, subject, age). Quiet day sends nothing. | Operator (owner) only | `30 3 * * *` = daily 09:00 IST | NOT live (GUESS) | `supabase/functions/dpdp-inbound-mail/operator-digest.ts` header; CT `drizzle/0667_dpdp_operator_daily_digest.sql:103-105` (CT git date 1 Oct 2026) |
| **Inbound mail classifier** (event-driven, no schedule) | Receives mail from the one public address, classifies it, creates a ticket, emails the operator at once for grievance and data-request tickets, acknowledges legal-clock replies. | Operator; sender gets an acknowledgment only for legal-clock classes | per incoming mail | NOT live (GUESS: no deploy; Resend domain unverified per readiness) | `supabase/functions/dpdp-inbound-mail/README.md`; `classify.ts`, `handler.ts`, `resend-inbound.ts` |
| Inbound reconcile job | Re-checks received mail against the provider (Svix/Resend). | Operator | schedule not located | UNKNOWN | `resend-inbound.ts` (job router) |
| **Cloudflare inbound Worker** (optional alternative) | Parses mail and POSTs it to the inbound function; forwards on failure. | — | per incoming mail | Not deployed (GUESS) | `workers/dpdp-inbound-mail/README.md` |
| **Audit lifecycle** (`dpdp-audit-lifecycle`, migration 0731) | Daily audit-trail job: records heads, mails the audit summary, and runs the **day-365 deletion**. | Operator / audit recipients (recipient list not read in full) | `20 0 * * *` = daily 05:50 IST | NOT live (GUESS) | `0731_dpdp_audit_trail.sql:919-921`; `supabase/functions/dpdp-audit-lifecycle/index.ts:3-6` |
| **Retention sweep** (`dpdp-retention-sweep`, migration 0724) | Data retention sweep and offboarding. Deletes data. | Nobody (no mail) | `10 2 * * *` = daily 07:40 IST | NOT live (GUESS); **destructive when on** | `0724_dpdp_retention_sweep_and_offboarding.sql:280` |
| **Sales lifecycle** (`dpdp-sales-lifecycle`, migration 0673, function `dpdp-lifecycle-email`) | Trial reminders (10, 3, 0 days), renewal reminders (30, 7 days), owner only. Billing-due mail (job `billing_due`) is weekly via migration 0734. | Organisation owner only | `0 4 * * *` = daily 09:30 IST; billing-due `30 4 * * 1` = Mon 10:00 IST | NOT live (GUESS) | `supabase/functions/dpdp-lifecycle-email/index.ts:1-2`; `0673_...sql:499-501`; `0734_...sql:1359-1361` |
| **Partner payout / notice emails** (`dpdp-partner-email`, migrations 0674, 0723) | Partner notice emails from the outbox every 30 min; monthly partner statements on the 11th at 09:00 IST. Partner only, no client name. | Sales partner only | outbox every 30 min; statements 11th 09:00 IST | NOT live (GUESS) | `supabase/functions/dpdp-partner-email/index.ts:2-4` |
| **Invoice email** | Sends the invoice when the owner approves a payment (event-driven, JWT on). Not scheduled. | The payer | on approval | Not live (GUESS); last code change 11 Dec 2026 (veridian-dpdp git) | `supabase/functions/dpdp-invoice-email/index.ts:1-8` |
| Payment confirmation | Sends a receipt when the payment webhook books a payment. | The payer | event | Not live (GUESS) | `supabase/functions/dpdp-pay` (sender noted in lifecycle header) |
| Billing banner (migration 0656) | Adds a "payment due" line inside other emails when the account is due (SQL condition, no job of its own). | Inside the Monday digest and others | with the email it sits in | Not live (GUESS) | `0656_dpdp_wo016_monday_billing_banner.sql` (note: the condition is added in another file) |
| Tracking beacon (`dpdp-track`) | Visitor-journey beacon and owner reports. Sends **no mail**; owner reads a report. | Owner (screen) | per page view | Not live (GUESS) | `supabase/functions/dpdp-track/handler.ts:1-12` |
| Sign-in magic link (console, PR 44) | Console sign-in link email. | The person signing in | on request | **Code shipped with flag OFF** (`CONSOLE_SIGNIN_ROUTE_ENABLED = false`); both functions answer 404 | `dpdp-app/src/lib/console-signin-route.ts:11`; `dpdp-app/functions/api/console/_signin-wiring.ts:3,14` (PR 44: not verified) |
| AI work link (WO-DPDP-013) | Link inside the Monday email to read, edit and work with AI; also the "what your AI changed" block. | Each digest recipient | inside the Monday digest | Not live (GUESS); the email that carries it is not live | `supabase/functions/dpdp-monday-email/index.ts:43-48` (switches), `ai-link-email.ts`; migrations 0663, 0664, 0665 |
| Device reminders | Browser notifications, not email. | The user's device | local | Not server-side | `dpdp-app/src/lib/device-copy/reminders.mjs` |

### Which was added most recently?

Git history is not useful for most DPDP files: the veridian-dpdp repo was created on 3 Nov 2026 as a code-only copy (its CHANGELOG says so), and nearly every mail file shows that single import date. Dated sources I could use:

- Most recent **addition** to the Monday email: ICP weekly block, migration `compliance-tracker/drizzle/0763_dpdp_icp_monday_block.sql`, dated **14 Nov 2026** (CT git). It adds the ICP checklist to the Monday email.
- Operator daily digest (0667): **1 Oct 2026** (CT git).
- Most recent **code change** to a mail function: `dpdp-invoice-email`, **11 Dec 2026** (veridian-dpdp git).
- The AI work link and console sign-in dates are not recoverable from git; order is by migration number only (0663 to 0665 AI link, PR 44 for console sign-in: GUESS).

Which one the owner meant ("email and one more process") is not known. The two strongest candidates from the dates are the ICP weekly block (14 Nov) and the operator digest (1 Oct). This is GUESS.

---

## 3. Requirement 5: Monday email at 09:00 IST to all recipients

| Item | Verdict | Evidence (FACT unless marked) | Gap | Severity |
|---|---|---|---|---|
| Recipient selection | BUILT (per membership) | Digests are built per membership: every active member with due jobs or AI changes. Owner and staff rows come from `dpdp_timer_build_monday_digests` (0606, around lines 380-420, roleKind owner / coord / staff). Legal clocks use `dpdp.org_notice_recipients` (0606:183-200: owner plus active coordinators only). | "All recipients" is not defined in the spec. Legal clocks go to owner and coordinators only, not every member. Owner must confirm. | Minor |
| Opt-out / unsubscribe | BUILT, with a rule to confirm | `?action=unsubscribe&t=` GET to a page, POST = RFC 8058 one-click (index.ts header; handler). `dpdp.unsubscribe` sets `unsubscribed_at` and **`statutory_only = true`** (0606:871-875). So an unsubscribed person still gets statutory notices. | Owner decision: is "stop the weekly email" meant to keep statutory notices? Current design: yes. | Minor (policy) |
| Duplicate protection | BUILT | Unique index on (membership, kind, period_key) (0606:82-86); a per-week `alreadySentThisWeek` skip; `dpdp_timer_record_email_send` returns `duplicate`; legal clock period key includes the membership id. Retry job checks `dpdp_timer_monday_done`. | None found. | — |
| Rate limits | PARTLY | Only an org concurrency of 4 and a 110 s budget (index.ts `ORG_CONCURRENCY`, `TIME_BUDGET_MS`). No per-recipient or per-minute send cap. Resend account limits not checked. | No send throttle; a large org could hit provider limits, and a failed send is retried next run. | Minor |
| Schedule | NOT MET | Cron `30 0 * * 1` (0606:1003-1005) = **Mon 06:00 IST**. Owner asked 09:00 IST. The retry cron at 09:00 IST is only a retry. The legal-clocks cron is 09:00 IST daily but it is not the weekly digest. | Digest is one of: move the cron to `30 3 * * 1` (09:00 IST) or get owner agreement to 06:00. This is a spec mismatch. | **Major** |
| Timezone handling | BUILT | Cron is UTC; code uses `istYmd` for IST dates (render.ts, index.ts). | Cron is hard-coded UTC; a DST change does not apply in India, so acceptable. | Minor |
| Secrets (names only) | Named in code | `DPDP_TIMER_SECRET` (function secret, optional), Vault `dpdp_timer_secret`, Vault `dpdp_timer_url`, `RESEND_API_KEY`, `DPDP_EMAIL_FROM`, `APP_ORIGIN`, `DPDP_FUNCTION_URL`, `DPDP_ACTION_PATH`, `DPDP_UNSUBSCRIBE_PATH`, `DPDP_EMAIL_AI_LINK_ENABLED`, `DPDP_EMAIL_AI_CHANGES_ENABLED`, `DPDP_EMAIL_AI_LINK_LEVEL`, `DPDP_EMAIL_AI_LINK_DAYS`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (platform). README steps 1-2 (monday-email README). | If `DPDP_EMAIL_FROM` is still the old `send.` subdomain value, mail keeps using it (README warns). | Major (if stale secret exists) |
| Deploy state | **NOT DEPLOYED** | Readiness file (`ops-reg-ai/audit-reports/2026-12-17/RELEASE-READINESS-P06-P07-2026-12-17.md`, P07 table): "Supabase edge function deploy for mail (0.2.4 to 0.2.7): Not done", owner item. Monday README: "Nothing below was applied or deployed". The readiness file does not explicitly say whether Vault secrets and cron are done; the README says they are owner steps. | Owner must do the deploy and the Vault and cron steps. | **Critical** |
| Mail gate (test vs live) | BUILT, state UNKNOWN | Every send calls `mailGate` (`_shared/mail-gate.ts:33`). In TEST mode only the owner allowlist gets mail. Table default is `LIVE` (0735:34), but the live `dpdp.platform_mode` row cannot be read by me. | If the platform is still in TEST, no real person gets mail. Owner to confirm mode. | Critical (until confirmed) |
| Dry run | BUILT | No `RESEND_API_KEY` (or `dryRun:true`) = dry run: rows recorded as `dry_run`, nothing sent (index.ts run handler). | — | — |
| Resend sending domain | NOT VERIFIED | README: `veridian-aios.com` must be a verified sender in Resend; until then each row is `failed`. | Owner action. | **Critical** |
| Failure handling | BUILT | One failed send is marked `failed` and the run continues (index.ts `deliver`). Retry cron re-runs the week. | — | — |
| Tests covering it | **MISSING** | No test file exists for `supabase/functions/dpdp-monday-email/` (tree listing: README, index.ts, render.ts, ai-link-email.ts only). The shared `mail-taxonomy.test.ts` and `src/lib/mark139-mail.test.ts` cover the mail class and the १३९ mark, not the digest. | No automated check that the 06:00 vs 09:00 time, recipient rule or dedupe works. | **Major** |

**Requirement 5 verdict: PARTLY BUILT, not live.** Blockers: Resend domain, edge deploy with `--no-verify-jwt`, Vault secrets, cron migrations, platform mode, and the 06:00 vs 09:00 decision.

---

## 4. Requirement 6: replies collected automatically, dashboards update

| Item | Verdict | Evidence | Gap | Severity |
|---|---|---|---|---|
| Reply-To tagging | BUILT | Each outbound mail carries `Reply-To dpdp+<tag>.<ref>@veridian-aios.com` (`_shared/mail-taxonomy.ts`, `mail-outbound.ts`; Monday index header lines ~20-30). Tags: mon, clk, prt, grv, dsr, rev, sal, inv, sup. | Tags only work if the Resend inbound route is live. | Critical (until live) |
| Receiving | BUILT in code, NOT live | Primary: Resend inbound, Svix-signed webhook to `dpdp-inbound-mail`. Optional: Cloudflare Email Worker. Both end in `handleInbound`. Secrets: `DPDP_INBOUND_SECRET`, `DPDP_RESEND_WEBHOOK_SECRET`, `RESEND_API_KEY`, `FALLBACK_FORWARD_TO`. Deploy with `--no-verify-jwt` (index.ts:12-16). Without a usable secret it answers 503. | Not deployed (readiness); DNS MX and webhook setup not verified. | **Critical** |
| Classifier | BUILT, tested | Pure, deterministic classifier (`classify.ts`, 854 lines): first match wins; machine mail goes to `auto`; grievance and data-request to operator at once. | Classification rules depend on text; false negatives possible (GUESS: low, rules are explicit). | Minor |
| Tickets | BUILT (table) | Written to `dpdp.mail_inbound` (migration 0662); ticket numbers G-, D-, R-, M-, K-, S-, T-, I-, P-, H-, A-. Outbound trace in `dpdp.mail_outbound` (migration 0662). | Ticket table is a log, not a work queue. | Minor |
| Reply becomes data (obligation, step, dashboard) | **NOT BUILT** | The inbound handler writes only the ticket and emails the operator (`handler.ts`: `deps.rpc`, send). Nothing in `handler.ts` or `resend-inbound.ts` updates `dpdp.obligation` or any step. A reply is text for a human to read. | Replies never update a dashboard or a step. Only the **action buttons** in the Monday email (done / cannot, minted by `dpdp_timer_issue_action_tokens`, index.ts ~line 276) change a step, and that is a link click, not a reply. | **Major** (for spec "dashboards update") |
| Dashboards | NOT auto-updating | `FirmDashboard.tsx` (2 KB) and `ClientDashboard.tsx` read props; `dashboard-rules.ts` does the maths; no polling, realtime or interval found in `FirmDashboard.tsx`, `DashboardParts.tsx`, `OnePageView.tsx` (refetch on page load and after user write: `OnePageView.tsx:23, 67-81`). | Updates on reload or after a click, not automatically. | Major |
| Inbound-ticket screen (owner) | **NOT BUILT** | No file in either repo's tree is an inbox or ticket screen for `dpdp.mail_inbound`. (`projexa-link-pages/ai-inbox.html` is PROJEXA, not DPDP.) | The owner reads tickets only through the daily operator email (once a day). | **Major** |
| Operator alert for grievance / data request | BUILT | Email at once (`resend-inbound.ts`, operator-digest). | Needs the inbound deploy. | — |
| Tests covering it | BUILT (names only) | `supabase/functions/dpdp-inbound-mail/classify.test.ts`, `handler.test.ts`, `operator-digest.test.ts`, `resend-inbound.test.ts`; `workers/dpdp-inbound-mail/src/handler.test.ts`, `pipeline.test.ts`, `text.test.ts`; `supabase/functions/_shared/mail-taxonomy.test.ts`. | No test that a reply changes any obligation or dashboard (because none does). Tests run only in CI/bun; none run here (static review). | Major (no end-to-end reply test) |

**Requirement 6 verdict: PARTLY BUILT.** Collection and classification are written and tested in code, not live. Dashboard update from a reply is NOT BUILT, and dashboards do not update automatically.

---

## 5. Blockers to go live (owner actions, in order)

1. Decide the Monday time: keep 06:00 IST or change the cron to 09:00 IST (`30 3 * * 1`). (owner decision)
2. Verify `veridian-aios.com` as a sending domain in Resend; set the `RESEND_API_KEY` function secret (name only). Remove any stale `DPDP_EMAIL_FROM` secret pointing at `send.veridian-aios.com`.
3. Confirm the platform mode (`dpdp.platform_mode`): TEST or LIVE. In TEST only the owner allowlist gets mail.
4. Create Vault secrets `dpdp_timer_secret` and `dpdp_timer_url` (names only; the value stays in Vault).
5. Apply migrations in order: 0606, 0608, then the others listed (0654, 0667, 0673, 0724, 0731, 0734). Confirm each cron row exists. The 0724 retention sweep deletes data: apply only after the owner approves the deletion rules (D11 not approved, readiness step 68).
6. Deploy functions: `dpdp-monday-email` with `--no-verify-jwt` (plus `_shared/mail-taxonomy.ts` and `_shared/mail-outbound.ts`); `dpdp-inbound-mail` with `--no-verify-jwt`; `dpdp-audit-lifecycle`, `dpdp-lifecycle-email`, `dpdp-partner-email` with `--no-verify-jwt`; `dpdp-invoice-email` with JWT on.
7. Add `https://dpdp.veridian-aios.com/app/` to Supabase Auth redirect URLs (README step 5).
8. Set up Resend inbound: MX, webhook, `DPDP_RESEND_WEBHOOK_SECRET`, `DPDP_INBOUND_SECRET`.
9. Run the Monday dry run and check `dpdp.email_send` (README step 6). Then one real send to the owner allowlist.
10. Decide what a reply must do (create a task, update a step, or just a ticket). Until decided, reply capture stays a ticket queue.
11. Apply `db/console/0001_console_roles.sql` (readiness: NOT APPLIED).

Live-state check still needed by the owner or the next DB-permitted reviewer: `select * from cron.job;`, `select * from vault.secrets` (names only), edge function list, `dpdp.platform_mode`. I did not run these.

---

## 6. Versions and state conflicts

- Live site: `version.json` = 0.2.10, released 17 Dec 2026 (GET 20 Dec 06:44 UTC). FACT.
- Registry `VERSIONS.csv` and `releases.csv`: 0.2.10, PR 52, triple-sync complete. FACT.
- Readiness file 17 Dec: "Live version found 0.2.3", "0.2.7 PR #8 audits PASS", "release 0.2.7 deploy: owner decision". This is older than the live site. Conflict is resolved by the live GET (0.2.10). Edge-function versions are not in the static site, so their state is unknown.
- The DPDP project has no entry in `ops-reg-ai/PROJECTS.json` `projects` (only CMPL and PRJX). FACT. Project lock is not met for P07 in that file.

---

## 7. Other findings (for the owner)

| Finding | Severity | Evidence |
|---|---|---|
| Retention sweep cron (02:10 UTC) and audit day-365 deletion run daily, with no approval recorded for the deletion test (D11). | Major | `0724_...sql:280`; `dpdp-audit-lifecycle/index.ts:6`; readiness D11 |
| `dpdp-audit-lifecycle` runs the day-365 deletion even in dry run ("the day-365 deletion still runs on schedule"). | Major | `dpdp-audit-lifecycle/index.ts:6` |
| Unsubscribe keeps statutory notices (by design). Owner must confirm it matches the promise to users. | Minor (policy) | `0606:871-875` |
| Operator digest and inbound email use one public address; sender and subject text (written by a stranger) is quoted into the operator email. Escaping was not verified in my read. | Minor | `operator-digest.ts` header comment (lines 14-16) |
| ICP weekly block (0763) adds a checklist to the Monday email. Not in the owner's original list; adds content to the same email. | Minor | `compliance-tracker/drizzle/0763_dpdp_icp_monday_block.sql` |

---

## 8. Verdict table

| Item | Verdict | Evidence | Gaps | Effort |
|---|---|---|---|---|
| Req 5a: Monday email to all recipients | PARTLY BUILT | 0606:1003-1016; `dpdp-monday-email/index.ts`; `0606:82-88` (dedupe); `0606:871-875` (opt-out) | Not deployed; no Resend domain; time 06:00 not 09:00; no digest test; platform mode unknown | M |
| Req 5b: Schedule and IST timezone | NOT MET | cron `30 0 * * 1` = 06:00 IST; legal-clocks daily 09:00 IST is separate | Cron time mismatch (Major) | S |
| Req 5c: Recipient selection | BUILT | `0606` digests per membership (380-420); legal `org_notice_recipients` 183-200 | "All recipients" definition | S |
| Req 5d: Opt-out and unsubscribe | BUILT | `index.ts` unsubscribe; `0606:871-875` | Statutory-only policy confirm | S |
| Req 5e: Duplicate protection | BUILT | `0606:82-88`; `alreadySentThisWeek` | None | — |
| Req 5f: Rate limits | PARTLY | index.ts concurrency 4, 110 s budget | No per-recipient throttle | S |
| Req 5g: Secrets (names) | BUILT in code | monday README steps 1-2 | Stale `DPDP_EMAIL_FROM` risk | S |
| Req 5h: Deploy and cron | NOT DEPLOYED | readiness P07 row: edge deploy NOT done; README: nothing applied | Vault, cron, deploy, Resend domain | M |
| Req 5i: Tests | MISSING for digest | no test file in `dpdp-monday-email/` | Add digest and time tests | M |
| Req 6a: Reply-To tagging | BUILT | `_shared/mail-taxonomy.ts`, `mail-outbound.ts` | Needs inbound live | S |
| Req 6b: Receive and classify | BUILT in code | `dpdp-inbound-mail/*.ts`, workers | Not deployed; DNS/MX unverified | M |
| Req 6c: Tickets | BUILT | `0662`; `dpdp.mail_inbound` | Log only | S |
| Req 6d: Reply updates data or dashboard | NOT BUILT | `handler.ts` writes only ticket and email | Spec decision and build | L |
| Req 6e: Dashboards update automatically | NOT BUILT | `OnePageView.tsx:67-81`; no polling | Add refresh or realtime | M |
| Req 6f: Owner ticket screen | NOT BUILT | no inbox or ticket screen in tree | Build screen | M |
| Req 6g: Tests | BUILT (inbound only) | `classify`, `handler`, `operator-digest`, `resend-inbound` tests | No end-to-end reply test | S |
| Other: retention and audit deletion | Risk | `0724:280`; `dpdp-audit-lifecycle/index.ts:6` | Approve deletion test first | S |

Method limits: static reading only; no `bun` or `node` run; no production DB or cron table read; no Supabase or Resend dashboard access; edge function state not checked. All "not live" marks for mail are GUESS from the readiness file and the README, unless the row says FACT.
