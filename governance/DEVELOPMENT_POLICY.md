# Development policy

**Status:** DRAFT for owner review. **Date:** 12 Dec 2026.

## 1. Branches and pull requests
1. Start from the default branch (`master` or `main`, per product; see [../portfolio/PORTFOLIO_INVENTORY.md](../portfolio/PORTFOLIO_INVENTORY.md)).
2. Work on one branch per topic. Name it clearly, for example `fix/home-terms-credit-2026-12-11`.
3. Open a pull request. Write what changed, what was **not** verified, and the exact registry rows to add.
4. Never push to `master` or `main`. Never force-push. Never delete history.
5. The coordinator merges. A builder never merges and never deploys.

## 2. Commits
Use conventional commits with the project code:
- `feat(<PROJ>): ...` new feature
- `fix(<PROJ>): ...` bug fix
- `audit(<PROJ>): ...` audit notes
- `refactor(<PROJ>): ...` same behaviour, cleaner code
- `mktg(<PROJ>): ...` marketing content

Commit only the files you changed. Keep each commit small and atomic.

## 3. Before you change code
1. Lock the project code from [../PROJECTS.json](../PROJECTS.json). If the code is not registered, stop and ask (see [../governance/MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md)).
2. Read the product page: [../projects/](../projects/) (profile, current status, blockers).
3. Check open PRs and the checklist point first. Do not redo work that is already in an open PR.
4. Decide the version bump (see [VERSIONING_POLICY.md](VERSIONING_POLICY.md)).

## 4. Comments and docblocks (global protocol, section 3C)
- Add plain-English inline comments that say **why** the logic exists. A non-technical owner must be able to follow the flow.
- Add a file header with: project code, version, change ID, date and purpose.
- Update the product's `README.md` or `docs/` when a page, endpoint, environment variable or workflow is added. See [PRODUCT_DOCS_STANDARD.md](PRODUCT_DOCS_STANDARD.md).

## 5. Diffs and idempotency
- Prefer targeted diffs over full-file rewrites.
- Schedulers, marketing posts, e-mails and database updates must be idempotent. A re-run must not duplicate a post, a message or a record. Log an id for each send.

## 6. Dependencies
- Do not add a dependency without a reason written in the PR.
- Do not add a paid service or a new account. That is on the approval list.

## 7. Done means
A change is done when the checklist point shows the right status word with evidence, tests are recorded in `tests.csv`, the change is in `releases.csv` (after release), and the three-place sync is complete. See [../governance/MASTER_OPERATING_RULES.md](MASTER_OPERATING_RULES.md), section 6.
