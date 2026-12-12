# P09 Rajat Sir startup coach

| Field | Value |
|---|---|
| Priority | P09 (owner list) |
| Project code | RAJATSIR (group in [PROJECTS.json](../../PROJECTS.json); **needs_confirmation**) |
| Type | Website: free booking for the startup coaching page |
| Objective | Free booking works end to end on both addresses. Checkout stays closed (no payment in R1). |
| Domains | rajatsir.com; **startup address to confirm**: `startup.rajatsir.com` (PROJECTS.json and VERSIONS.csv) or `startupcoach.rajatsir.com` (owner decision of 10 Dec 2026, per plan). **Do not change anything until the owner answers.** |
| Repos | `FChecklist/rajatsir-site` (default `master`), `FChecklist/startup-coach-site` (default `master`, 1 open PR) |
| Release branch | `release/1.4.0-startupcoach-2026-12-10` (text merged for release 1.4.0) |
| Live | 1.4.0 on startup.rajatsir.com (2 Dec 2026; PR 10 78fbf0a; deploy 73b301de; rollback c2464dde) per VERSIONS.csv |
| Turnstile | Public site key still needed from the Cloudflare widget `rajatsir-one-page` (owner copies it). Deploy waits for it. |
| Payment | none in R1. Owner decision (11 Dec): release without moving payments to IT Services (later list). |
| Checklist | [CL-RAJATSIR](../../checklists/CL-RAJATSIR.csv) (13 points) |
| Test run | "196 run, 194 pass, 2 skipped, 0 fail" on commit e9a0fa1 (plan section 36, 00:40 IST 12 Dec). Counts from the plan, not re-run for this document. |
