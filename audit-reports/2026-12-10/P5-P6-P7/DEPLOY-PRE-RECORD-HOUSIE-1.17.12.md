# Pre-deploy record: Housie 1.17.12 (10 Dec 2026)
- Head: corporate-tambola b4f6d09cd1d5da06d1f98c13552337858450f584 (branch fix/claim-hold-keep-all-holds-1-17-12).
- Gate: Audit A PASS; Audit B items 1-10 YES; CI success on b4f6d09 (AUD-P5-PR62-FINAL-2026-12-10).
- Owner go-ahead: given in chat, 10 Dec 2026 ("Go ahead").
- Rollback id (live before deploy): 5958a622-82c5-49e3-94c8-15f023b2b08d (Pages deployment of 1.17.11, commit efa4eb1535ad). Previous 1.17.10 rollback was 68a39cdd.
- Order: (1) Pages deploy first (phone bundle cut 500; server still keeps 20, so no phone sees more holds than it can handle). (2) Worker apps/edge deploy second (server cap 500).
- Worker rollback: record the current live Worker version id before step 2 (not recorded yet; see the deploy log).
