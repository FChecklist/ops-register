
## console 0.4.13 builder report
- Repo corporate-console, branch release/0.4.13, head 03999f171e6099df00386631d4c185d37fa7272c, PR #25 (base claude/master-console-complete-882589, head 8e9485f9 = live tree 0.4.12 verified: diff vs release/0.4.12 empty). Not deployed, not merged.
- Bug: public/screens/mygames.js draw() passed null parts to append(); fixed with .filter(Boolean). Every other append/prepend/replaceChildren/el() call in public/ read: el() skips null; no other real spot.
- Tests: full suite one file at a time, 90 files, 1548 pass, 0 fail (new tests/release-0-4-13.test.ts: 6 tests). Older release tests had version-list indexes shifted by one.
- Mutations c0413-*: 5 of 5 caught. Earlier c0411/c0412 baseline run was still in progress at push time (44 caught so far, none red-not-caught listed except as noted); NOT YET RUN to completion: the rest of the c0411/c0412 mutations. Auditors re-run them.
- Sw cache console-shell-v5; releases.json stamp 2026-12-06T08:10:00Z (13:40 IST).

- Update: full c0411/c0412/c0413 baseline finished: 52 of 52 caught after fixing c0411-sw-cache-old (it still pointed at cache v4). Final head sha: see PR #25 (one commit after 03999f17).
