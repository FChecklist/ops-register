# P04 current status (as of 12 Dec 2026)

| Item | Status | Evidence |
|---|---|---|
| Moneypenny credits | Live 0.5.4 (commit ab16b62; Worker version 6e7d502f-af13-4870-a976-3b531c6855d8) | [NOW.md](../../NOW.md) 7 Dec 2026; VERSIONS.csv |
| IT Services payee site | Live 0.3.0 (commit 6aae551, PR 9, two audits PASS) | VERSIONS.csv row `itservices-rajat-agarwal.pages.dev` |
| Payment chain (console, Moneypenny, IT Services) | **DISCREPANCY.** VERSIONS.csv says "INR+US$ chain live end to end; not proven until the first real US$ payment". The checklist index describes the payment switches as "all OFF". Check the live switches before any claim. | [../../checklists/DISCREPANCIES.md](../../checklists/DISCREPANCIES.md) |
| Razorpay proof | Not proven (no real payment walked) | [CL-MONEYPENNY-PAYMENTS](../../checklists/CL-MONEYPENNY-PAYMENTS.csv) |
| Moneypenny and console expose a live commit | No: "expose no live commit" (COMPLETION-PLAN section 39) | branch `coord/sessions-24h-2026-12-11` |
| S-A step count for P4 | DONE 20, TODO 60, BLOCKED 8, OWNER 12 | SESSIONS-24H section 2 |

Proven: 0 points.

USB status: NOT STARTED. Evidence: no USB register for this product exists in ops-register (12 Dec 2026). Product repo docs not inspected in this session (UNKNOWN).
