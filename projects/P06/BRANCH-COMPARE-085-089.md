# P06-A: fix/townhall-085 vs fix/townhall-089 (13 Dec 2026, read-only)

State: diverged. fix/townhall-085 is 4 ahead and 14 behind fix/townhall-089 (the coordinator's count is the reverse view). The 0.3.9 build session still owns fix/townhall-089. Nothing was merged or pushed to either branch.

## The four commits on 085 that 089 lacks

1. 839bf1d "site(P06): 0.8.4 style follow-ups (on 0.8.3 head f322529)". Site only: version 0.8.4 across site footers, version.json, health.json, KNOWLEDGE-MAP, the generator VERSION constants, test pins; CHANGELOG 0.8.4 entry; the rwa llms test pins five rupee figures.
2. b50b40d "site(P06): 0.8.5 home product pages link to the HOA site (step 90)". Site and tests: the four home product pages link to the HOA site; the market-link test allows that one link on those four pages; version 0.8.5.
3. cd95325 (commit message "x"). Same content as 2, with a placeholder message. Should not be merged as is; the 085 head commit ad2cc81 is the clean one.
4. ad2cc81 "site(P06): 0.8.5 home product pages link to the HOA site (step 90)". Site and tests, same as 2 and 3 (the audited release head, CI 49021840731).

Files changed on 085 (vs f322529): CHANGELOG.md, KNOWLEDGE-MAP.md, scripts/make-site.ts, make-rwa.ts, make-strata.ts, apps/api/test/site-home.test.ts, site-hoa-states.test.ts, site-rwa.test.ts, site-strata.test.ts, site/*.html (site pages), site/version.json, site/health.json. No apps/api/src change.

## What 089 changes (for comparison)

apps/api/src/handler.ts, core.ts, payments.ts, public-mask.ts (new); apps/api/public assets and version files; apps/api/test (public-log-mask.test.ts new, hardening-039.test.ts new, and changes to e2e, security, features, ledger, lifecycle, offline tests); CHANGELOG.md.

## Conflicts

- Only one file is changed on both sides: CHANGELOG.md. Both add entries near the top: 085 adds 0.8.4 and 0.8.5 site entries; 089 adds 0.3.9 app entries. Resolve by keeping both entries, site first or app first, with no text lost.
- The test files overlap only by name pattern: 085 changes site-*.test.ts, 089 does not change them. No conflict.
- Version files do not overlap: 085 changes site/version.json; 089 changes apps/api/public/version.json and release.json.
- No conflict with the 0.3.9 code: the 085 commits do not touch apps/api/src.

## Proposed merge order and one release branch

1. Keep fix/townhall-089 as the app line and fix/townhall-085 as the site line until the 0.3.9 audits pass.
2. Single release branch (created by the coordinator or the 0.3.9 session, not by this session): start from fix/townhall-089 at its audited head; merge fix/townhall-085 at ad2cc81 (not cd95325); resolve CHANGELOG.md keeping both entries; do not change any site test or site file in the resolution.
3. Use ad2cc81 as the site source and drop commit cd95325 from the release history (it is only a placeholder-message duplicate of b50b40d).
4. Run CI on the release branch; both test suites run together (1425 site-and-app tests were green on the two heads separately; the combined run must be checked).
5. Two audits on the exact release head, then the coordinator's diff check and deploy. Site and app deploy separately even from one branch: the site (townhall-site Pages project) and the app (apps/api project, not yet deployed) are different projects.

Rollback ids: site 0.8.5 deploy d7944ec6 (coordinator record); previous site deploy fdbe0a5f (0.8.4) per the coordinator's record. App: none (not deployed).
