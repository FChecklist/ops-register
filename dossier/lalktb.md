# Jyotish / Lal Kitab Horary (LALKTB, LALKITAB group) — dossier (written 2026-12-10; update in place)

Version: 1.1.0 (checklist); engine 0.1.0 proposed. Words: Built / Audited / Live / Proven. Nothing here is Proven. Commercial release is NOT approved; see plans/P11-LALKTB-commercial-release-plan-2026-12-10.md and checklists/CL-LALKTB.csv.

## 1. Identity (manifest, as far as checked)
- Name: Lal Kitab Horary / Jyotish. Project code LALKTB (owner confirmed 2026-12-10 per HANDOUT-P10-P11-2026-12-10.md). Group LALKITAB in PROJECTS.json (needs_confirmation).
- Domains listed for the group: lalkitabhorary.com, astrovastu.lalkitabhorary.com. home.lalkitabhorary.com is NOT in the group list (owner to confirm).
- Market: India (owner rule).

## 2. Repos (PUBLIC, checked 2026-12-10)
| Repo | Licence | Contents | Notes |
|---|---|---|---|
| FChecklist/jyotish-engine | AGPL-3.0 | research engine: core/, rules/, data/, docs/, tests/ | No VERSION file, no site code, no wrangler.toml. Owner personal lines removed from current files (PRs 6 and 7 merged). Git history NOT rewritten. data/gautam/ holds third-party teacher transcripts (licence open). |
| FChecklist/jyotish-code | none | rules data (23 files in rules/, about 24,171 rules per README) | No LICENSE. Book and web-derived rules; permission not recorded. |

## 3. Cloudflare (read-only, checked 2026-12-10)
- Workers: none for Lal Kitab. Five Workers exist on the account; none is a Lal Kitab site.
- D1 `jyotish-rules`: production, created 2026-11-14, reports 0 tables, about 37 MB file size. Rules not loaded.
- Pages project for Lal Kitab: not found; not readable from this machine.

## 4. Live hosts (checked 2026-12-10)
- home.lalkitabhorary.com, lalkitabhorary.com, astrovastu.lalkitabhorary.com: no connection from the audit machine (saved: audit-reports/2026-12-10/2026-12-10-live-checks.txt). Not proven missing; owner check needed.

## 4a. Hosting map (2026-12-11)

| Host | Repo / project | Status checked | Source |
|---|---|---|---|
| home.lalkitabhorary.com | not in PROJECTS.json group list; no Pages project found | no connection from audit machine | audit-reports/2026-12-10/2026-12-10-live-checks.txt |
| lalkitabhorary.com | LALKITAB group; no Pages or Worker found | no connection from audit machine | same |
| astrovastu.lalkitabhorary.com | LALKITAB group; no Pages or Worker found | no connection from audit machine | same |

Cloudflare Workers on the account (read-only list, 2026-12-10): vastu-draw-sync, corporate-console-cron, moneypenny-chat, moneypenny, corporate-tambola-cron. None serves a Lal Kitab host. Owner to name the Cloudflare project for each host.

## 5. Evidence today
- Privacy: owner birth time and personal chart results removed from current files (PR 6 merged); family names replaced with neutral labels (PR 7 merged).
- Checklist: checklists/CL-LALKTB.csv (100 points).

## 6. Open (see checklist)
- Licence decision (AGPL kept or relicense; contributor check first).
- Third-party material: data/gautam transcripts and book/web-derived rules need a licence or permission, or removal.
- Live hosts and hosting (which Cloudflare project serves each host).
- D1 schema and load plan for the rules.
- Engine tests not run; no CI.
- Disclaimer (not financial, medical or legal advice), wording rules, price, payment route.
- Jyotish-Private (family reports) must stay out of every repo: not re-verified.

## 7. Owner needed before any commercial release
Licence; third-party clearance; live host confirmation; data plan; disclaimer and wording; free or paid; deploy approval (GATE D). Nothing is deployed or published by this dossier.
