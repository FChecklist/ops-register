# Audit B ROUND 3 (console-0414-B3): corporate-console PR 26 (release/0.4.14)

Head audited: 4d7644162cb991ec59b021d312f903d977c477f4 (verified equal to requested sha on fresh clone C:\ct\aud-console-b0414c, core.autocrlf=false, bun install --frozen-lockfile exit 0).

1. YES. public/pay-link.js:49: `if (r.j.covered) { $("msg").textContent = "Nothing is due on this link yet. Please ask the organizer to press Pay in their console."; return; }` (first load, after the line-48 check that requires paid === true for "Paid").
2. YES. public/pay-link.js:64 (start()): `if (s.j.ok && s.j.covered) { if (s.j.paid === true) return paidNow(); $("msg").textContent = "Nothing is due on this link yet. Please ask the organizer to press Pay in their console."; return; }` shows the message and does not set "Paid" unless paid === true.
3. YES. public/pay-link.js:20 (watch poll): `if (r.j && r.j.ok && r.j.paid === true) paidNow();` with no stop on covered alone; the interval keeps running until the 180-tick cap. Covered without paid === true keeps polling.
4. YES. `git grep -n "covered" -- public` returns 4 lines, all gated:
   - pay-link.js:20 comment plus the paid === true gate (poll).
   - pay-link.js:48 `covered && paid === true` gates the "Paid" title.
   - pay-link.js:49 covered-but-not-paid, shows the "Nothing is due" message, never "Paid".
   - pay-link.js:64 `covered` branch: "Paid" only via `paid === true` -> paidNow().
   Other "Paid" sites, not covered-gated, for information: pay-link.js:37 `if (r.j && r.j.paid) return paidNow();` after /pay/link/confirm (truthy check, not === true; not reached on the covered path). pay-link.js:16 is the paidNow definition.
5. YES. `bun test --isolate tests/release-0-4-14.test.ts`: 10 pass, 0 fail (53 expect calls). P1, P3, P4 filtered run (`--test-name-pattern "P1|P3|P4"`): 3 tests, 0 fail (17 expect calls).
6. (Information, reported.) On first load for a covered-but-not-paid link: (a) title reads "Pay for <game name>"; (b) message reads "Nothing is due on this link yet. Please ask the organizer to press Pay in their console."; (c) the amount-due line, e-mail row and "Pay now" button stay hidden (the early return at line 49 runs before they are shown). Does the page update by itself later? NO: first-load covered path never calls watch(), so no poll is started and a reload is needed to see any change. The same applies to the start() covered path (line 64), which also does not start watch(). Only the frame path (line 63) starts the poll.

Result: all steps YES.

CONSOLE0414-B3 PASS (all YES)
