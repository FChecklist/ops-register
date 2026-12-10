# Priority audit: P1, P2, P3, P4, P12 (read-only, 10 Dec 2026)

Status words: DONE / PARTIAL / PENDING. Nothing here is deployed, committed or sent.

## P1 Daily marketing (dailymarketingactivities)
- Local repo: `C:/ct/daily-marketing-activities` (GitHub `FChecklist/daily-marketing-activities`), head c8db87b. `wrangler.toml` binds D1 `dailymarketing` (id 984c83b7-01e0-40e4-896a-1675e6e64bb9).
- Present: CHANGELOG.md, KNOWLEDGE.md, version.json, migrations/, functions/, scripts/, test/.
- MISSING: `DAILY_MARKETING_RULES.md` (named in the directive, not in repo). `dailymarketingactivities` has no local folder under that name; the registry name is `DAILY_MKTG`.
- MISSING: `.marketing/brand-manifest.json` in any brand repo (none created; needs owner yes to commit to brand repos).
- Status: PARTIAL (repo and D1 binding exist; bi-directional sync and 06:00/18:00 drift check not built).

## P2 Infisuite Outlook and Excel (rajatagarwal@infisuite.com)
- No Outlook or Excel connector is available to this session (only Gmail, Yahoo, Google Drive and Calendar connectors are listed). Outlook desktop is not reachable from here.
- Status: PENDING, blocked on access. Needs the owner to connect Outlook or give the Excel file path.

## P3 Partner Circle and API Hub
- Local repos: `C:/ct/partner-circle` (head 80168fc, version.json 1.0.6), `C:/ct/api-hub` (head ca44a48, audit fixes).
- Registry: both listed under UNASSIGNED in PROJECTS.json; `partner-circle` is not in any group. Directive says `partnercirlce.pages.dev` (typo) vs `partnercircle.pages.dev`: exact Pages slug not verified (Cloudflare Pages not inventoried in this scan).
- Status: PARTIAL (repos exist, attribution and commission engine not audited in this pass).

## P4 Moneypenny credits, IT Services, Razorpay
- Local repos: `C:/ct/moneypenny` (head 393e466, v0.4.2 fix round), `C:/ct/itservices-site` (head cf8c18a, ALLOWED list includes luckydraw.corporatetambola.com).
- Registry: MONEYPENNY status needs_confirmation; IT_SERVICES needs_confirmation.
- Live state from NOW.md (7 Dec): Moneypenny 0.5.4 live, FX stale since 4 Dec; IT Services 0.3.0 live; Razorpay real payment not yet proven. Owner decisions pending (refund flag, FX refresh).
- Status: PARTIAL. No payment or money movement done here (owner rule).

## P12 Moneypenny chats
- No local `moneypenny-chat` folder. Registry names `FChecklist/moneypenny-chat` and Worker `moneypenny-chat`; D1 `moneypenny-chat` listed under UNASSIGNED.
- Status: PENDING (repo not cloned locally; per-site audit not done).

## Owner answers (10 Dec, recorded)
- Emails: the registry spelling is correct: `rajatoagarwal@gmail.com` and `rajatkamalagarwal@gmail.com`. The directive's `rajatogarwal@gmail.com` is wrong. PROJECTS.json unchanged.
- Partner Circle slug: `partner-circle` (from `C:/ct/partner-circle/wrangler.toml`, `name = "partner-circle"`), so `partner-circle.pages.dev`. Not verified live: no network from the audit laptop (curl returned 000).
- Owner decision: the agent takes commit decisions for ops-register and brand repos, on branches with PRs (never master).
- P2 found on this laptop:
  - Outlook (desktop, read-only check): account and store `rajatagarwal@infisuite.com`; inbox 259 items, 159 unread. Latest items include BSNL IBS / ERP tender threads and a Kakatiya University tender update.
  - Excel tracker: `C:/Users/Dell/OneDrive - INFISUITE TECHNOLOGIES LLP/Daily Outreach/KAM-Outreach.xlsx`, sheets KAM, Message, Copilot prompts.
  - KAM sheet, 853 rows: 788 first mails marked sent, 92 bounced, 18 replies marked yes, 770 no, 0 second emails sent. 64 duplicates and 1 invalid address were pre-marked not sent.
  - Power Automate flows (per memory `outlook-copilot-daily-outreach-2026-11-22`): flow A sends up to 100 mails a day from 05:00 IST; flow B writes replies and bounces back to the sheet. Flow state is not verifiable from this laptop. Owner rule: KAM work is separate and is never counted in product reports.

## Discrepancies for owner
1. Directive lists Google account `rajatogarwal@gmail.com`; PROJECTS.json lists `rajatoagarwal@gmail.com` and `rajatkamalagarwal@gmail.com`. Confirm the real address before any mapping.
2. `partnercirlce.pages.dev` spelling: confirm the real Pages slug.
3. Several registry groups still `needs_confirmation`.
4. Brand-repo `.marketing/brand-manifest.json` and CLAUDE.md edits need owner yes before commit.

## Not done in this pass (needs owner yes)
- Any commit, push or PR to any repo.
- Any D1 write (dailymarketing, moneypenny-chat, brand DBs).
- Any deletion on disk (see disk report).
