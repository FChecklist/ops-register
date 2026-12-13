# P10 next actions (VDRW, Vastu Draw)

Updated 12 Dec 2026. Source for the flowchart rows is the Gaps sheet, portfolio/FLOWCHART-GAPS-2026-12-12.csv, product "6. Vastu Draw" (9 rows). Each row is decided once below. Counts come from checklists/CL-VDRW.csv.

## Flowchart rows: decision

| Row | Gap (short) | Decision | Evidence or link | Owner needed |
|---|---|---|---|---|
| R08 | Live site matches the release commit | CLOSED for 1.0.5 (checked live 12 Dec). Repeats on every release as CL-VDRW-096 | live /version.json 1.0.5; CL-VDRW-096 | no |
| V03 | Start or open a plan; draw by hand; import | PARTLY NEW. Draw-by-hand is tested in CI (vastu-draw PR 25: two clicks make a wall). Import (PDF or image) is NEW, next step | vastu-draw PR 25 | no |
| V05 | Plan saved locally in drawing format 2; reload | CLOSED when PR 25 passes in CI: saved copy is format 2 and the wall is still there after reload | vastu-draw PR 25 CI | no |
| V06 | Plan synced to another device | ALREADY TRACKED: CL-VDRW-055, 066. Needs the relay deployed and two owner devices | BLOCKERS item 2 and flowchart owner ask | yes |
| V07 | Relay deletes the plan after 7 days (alarm) | ALREADY TRACKED: CL-VDRW-083. Live deletion test needs the relay deployed. Code rule already checked (7 days after last save or delete) | BLOCKERS "Relay timer" | yes |
| V10 | Old mobile number in git history | CLOSED: owner decision, no history rewrite (repo private; number was public earlier) | projects/P10/BLOCKERS.md facts section | no |
| V11 | Opens the drawing app (no sign-in) | CLOSED: smoke test loads the app with no console errors and no sign-in step (vastu-draw PR 24, CI SUCCESS) | vastu-draw PR 24 CI | no |
| V14 | Docs say "1.0.0 first paid release" | CLOSED: fixed in vastu-draw PR 14 (VERSIONING and terms draft say free) | vastu-draw PR 14 | no |
| V17 | Contact e-mail spelling and address type | ALREADY TRACKED: BLOCKERS item 8 (grievance email spelling). Owner only | projects/P10/BLOCKERS.md | yes |

## Step order (builder, no owner needed)

1. Merge and deploy: vastu-draw PR 23 (1.0.6, attribution link, CL-VDRW-026) on coordinator deploy; PR 24 (Playwright smoke) and PR 25 (draw and reload test) after CI.
2. Import test (V03): open a PDF or image plan in CI with a small fixture; check the plan loads. Two audits before merge.
3. Remaining builder test rows: CL-VDRW 044, 045, 051, 054, 056, 057, 058, 077–079, 089, 090. Each as a real browser test in CI where it is a UI check, otherwise a node test. Two audits per change.
4. Relay rows (055, 083, 084, 085) wait for the relay release and the owner's go.

## Owner-only (see projects/P10/BLOCKERS.md)

- Two-device sync test (V06) and live deletion test (V07): both need the relay deployed.
- Device tests (CL-VDRW 059–070), grievance email spelling (V17), compass and wording sign-offs (accepted by delegation, recorded in DEC-P10-004).

## Wiring gaps (from the USB registers, once)

1. Unused or unclear files: sync-relay/pages/functions/r/[[path]].js and sync-relay/pages/wrangler.toml are the Pages side of the relay; which Pages project uses them is UNKNOWN (no access). Owner or coordinator to confirm.
2. Missing tests: import of PDF, image and DXF (no test; flowchart V03); compass 10-degree message (no test; CL-VDRW-073); ten-step walk beyond steps 1 and 2 (CL-VDRW-054); sample page; compare view; area chart; report output (CL-VDRW-053 scans text only).
3. Missing documents: LOGIC_DOCS (processing logic, business logic, calculations, conditional scenarios, workflow specifications) and a data dictionary. The conditional scenarios are the compass messages.
4. Per-file last-changed commits are not in FILE_PATH_REGISTER (recorded as approximate). Fix with one git log pass.
5. Relay Durable Object storage: storage is UNKNOWN until the relay is deployed and read.

## Added 13 Dec 2026: ChatGPT portfolio audit actions (see portfolio/CHATGPT-PORTFOLIO-AUDIT-EVALUATION-2026-12-13.md)
- P10-A: merge ops-register PR 209 so CL-VDRW.csv and the report both show 79; the repository is public by owner decision (DEC-PORT-001).
- P10-B: owner: turn Tailscale off on the phone for the device rows; Cloudflare relay binding and Worker deploy; evidence files.
