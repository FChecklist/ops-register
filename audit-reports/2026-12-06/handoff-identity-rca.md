# Console hand-off identity RCA (6 Dec 2026)

Observed: console signed in as organizer A; "Start" on Corporate Housie lands on
`housie.../zc.html?new=1&flow=old`; header reads "Signed in as Organizer test.organizer250@example.com".

Read only. No sign-in, no deploy, no payment. Code read at: corporate-tambola `348612e`
(1.17.7, live zc.js/signin.js/keep.js checked by curl: the same logic), corporate-bingo
`438230c` (1.8.4), corporate-luckydraw PR 21 head `9c86265`.

## Verdict

- Does the hand-off replace an existing session? **Yes, in all three games, for that tab.**
  - Housie `apps/web/public/signin.js:26-31`: redeem -> `sessionStorage ctz-org = key`, `ctz-tab = 1`.
  - `keep.js:9-16`: while `ctz-tab=1`, `ctz-org`/`ctz-alt` are read ONLY from sessionStorage; the
    old device key in localStorage is ignored. `zc-mode.js:17` does the same.
  - Server `apps/edge/src/console-bridge/bridge.ts:222-246`: the token row stores the `org` of the
    key the console presented; redeem mints a key for exactly that org. So games are created under A.
  - Bingo (`signin.js:26-29`, `keep.js:10-16`) and Lucky Draw (`signin.js:21-24`, `keep.js:10-16`):
    same tab-only pattern. No identity bug found.
- **Real bug: yes, but a wrong LABEL and a wrong PREFILLED contact e-mail, Housie only. Not a wrong owner.**

## The bug (Housie)

1. `apps/web/public/zc.js:2476`
   `S.email = wh.email || ss.get("ctz-login-email") || ss.get("ctz-email") || ""`
   `ctz-email` is a device-kept key (`keep.js:6` KEEP list, not in the tab-only list at `keep.js:10`).
   It holds the contact e-mail last typed when publishing a game on this browser
   (`zc.js:2170`, `pack/zc-flow.js:748`), here a test run's `test.organizer250@example.com`.
   When `/api/whoami` gives no `email`, the header shows that old address as "Signed in as".
2. `apps/edge/src/worker.ts:503-511` `orgEmail()`: if `orgmail/<org>` is absent it falls back to the
   contact e-mail of a recent game of the org. If A's org ran a test game with that contact address,
   whoami itself returns it. (Which of 1 or 2 fired cannot be told without signing in; both are display/prefill.)
3. Side effect that matters: `zc.js:59` (`contact.email = ss.get("ctz-email")`) and
   `pack/zc-flow.js:710` prefill the new game's contact e-mail from the same old key, so A's new game
   would send its organizer mails/invoice to the test address unless A changes the field.

## Minimal fix

- `keep.js`: add `"ctz-email": 1` (and `ctz-phone`) to `TAB`, so a console tab never reads or writes the
  device's old contact e-mail; on hand-off `signin.js` also does `sessionStorage.removeItem("ctz-email")`.
- `zc.js:2476`: in a console tab use `wh.email || ""` only (no fallback); label without e-mail if unknown.
- `worker.ts:orgEmail`: for `/api/whoami` use only `orgmail/<org>`, never a game contact; and the console
  hand-off (`bridge.ts` redeem) could write `orgmail/<org>` from the console's verified e-mail if missing.

## Test

`apps/web/test/console-handoff.test.ts`: localStorage `ctz-email=old@x`, `ctz-org=old key`; run signin.js
hand-off with a redeem stub returning key K and whoami stub `{kind:"master"}` (no email) ->
expect `CTK.get("ctz-org")===K`, header has no `old@x`, contact field empty. Edge test: whoami for an org
with no `orgmail/` but a game contact returns no `email`. Mutation: restore the fallback -> test fails.

Bingo, Lucky Draw: no change needed (header does not show a fallback e-mail; LD prefill uses whoami only).
