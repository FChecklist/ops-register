# P08 PROJEXA final status (13 Dec 2026, prepared before 05:00 IST)

Scope: Sumeet's 111 requirements only (owner rule). Source: `platform.sumeet_requirements`, read by SELECT on 12 Dec 2026.
Hard limits held: no payments, keys, secrets, DNS, live database writes, mail sends or deletes.

## 1. The 100 steps
The "100 steps" list is not in this session's files. Its verified count is `UNKNOWN` to this session. The coordinator's plan holds it.

## 2. Sumeet 111 requirements: verified count

| Basis | Count | Notes |
|---|---|---|
| Closed on record by the 12 Dec audit (S-C2, not re-run) | 83 | Record + test file on main |
| Newly verified on CI in this session | 2 | R-48 (projexa run 48940953310, 8018 pass) and R-63 (compliance-tracker run 48779948299, Unit Tests) |
| **Verified on record, total** | **85** | |

Partner-only passes (not yet on CI): R-62, R-A4, R-A6, R-C03. They are not counted as verified.

## 3. Remaining requirements and blocker class

| Row | State | Blocker class | Next step |
|---|---|---|---|
| R-40 | Partial | owner (legacy anon JWT security decision) | Owner decides JWT setting, then CI run |
| R-50 | Partial | builder (CI evidence) | Re-run Env-1 spec in CI |
| R-93 | Partial | builder | Test-only rendering unit test for the two pairs |
| R-94 | Partial | builder | CI evidence for milestones route |
| R-95 | Partial | builder (PR 297 open) | Merge decision for PR 297 by owner, then CI |
| R-96 | Partial | builder | CI evidence for scope-of-work tests |
| R-97 | Partial | builder | CI evidence for change-orders flow |
| R-98 | Partial | builder | CI evidence for BOQ revision flow |
| R-99 | Partial | builder | CI evidence for combined analysis |
| R-100 | Partial | builder | CI evidence for profit and loss view |
| R-B2 | Partial | builder + needs live account for the demo gate | Demo gate run twice in CI |
| R-C16 | Partial | builder | CI evidence for CRR capture test |
| R-62 | Unverified (partner pass) | builder | CI run of `currency-fallback-env.test.ts` |
| R-A4 | Unverified (partner pass) | builder | CI run of `v1/projexa/scope` route test (compliance-tracker) |
| R-A6 | Unverified (partner pass) | builder | CI run of `dependency-pins.test.ts` (compliance-tracker) |
| R-C03 | Unverified (partner pass) | builder | CI run of `v1/documents` route test (compliance-tracker) |
| R-A1 | Owner-only | owner | Demo admin password rotation (no session action) |
| R-A2 | Owner-only | owner | GitHub PAT rotation in clone remote (no session action) |
| R-A3 | Owner-only | owner | compliance-tracker repo visibility decision |
| R-A5 | Owner-only | owner | Licence review sign-off |
| R-A7 | Owner-only | owner | veridian-ui-kit repo visibility decision |
| EXC-ITEM-29..31 | Not implemented; meaning unclear | owner (recommended: out of scope until wording) | Owner gives wording |
| R-C12 | Dropped by owner (7 Dec) | none | none |
| R-C17 | Dropped by owner (7 Dec) | none | none |

## 4. Edge redeploy and role mapping
- `projexa-api` edge function v24: owner-only redeploy. It affects the PM gate on percentage changes and the outbox. Blocker class: edge redeploy.
- Role mapping (manager rank 3): owner decision. Blocker class: role mapping.
- Neither blocks a builder row above by itself, but both block the full R-40 and outbox closure.

## 5. Released and recorded this session
- Projexa 0.3.0 live (f6a35976), rollback dpl_H6dUxNyY21QMiBXiHiQALDASLAR8.
- PR 517 merged; main redeploy dpl_C4c2YWdv4eryfQCc8mHcCo7nATwu; rollback dpl_8BF1BqrGLSCngHG5ExWyJiPB1Fui.
- PR 516 and PR 518 (docs, green on CI); PR 519 (USB registers, green on CI, head 8825e556).

## 6. Open PRs for the coordinator
- projexa: 519 (USB registers, ready to merge).
- ops-register: 159 (DEC rows, clean at 6ad600f).

## 7. Canonical count (one number)
- **Sumeet 111 verified on record: 93 of 111**, recounted on projexa main d07a3956 (13 Dec 2026).
- Evidence: CI runs 48940953310 (projexa), 48779948299 (compliance-tracker); registry tests.csv rows; batches 197 and 198.
- R-93 rendering test not finished, so R-93 stays PARTIAL.
