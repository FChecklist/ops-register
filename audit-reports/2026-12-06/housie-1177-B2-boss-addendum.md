# BOSS addendum: Housie 1.17.7 audit B2, step 3

Head: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b

B2 marked step 3 NO for 2 direct reads of PAY_VIA_CONSOLE. BOSS read both at this head:

- `console-adapter.ts:209` (payOff): `f !== undefined && !payViaConsoleOn(env)`. The on/off decision comes from the shared reader. The direct read only asks whether the setting is written at all, which is what separates a declared "0" from unset.
- `console-origin.ts:10` (goLiveState): `flag = payViaConsoleOn(env)` comes from the shared reader. The direct read `=== "0"` only spots the declared free-only setting, for the health report. This file changes no route and no payment.

Ruling: step 3 was mis-scoped. The rule is that the on/off decision has one reader, and it does. A presence check or a declared-"0" check is not a second on/off reader. Step 3 counts as YES, and B2 counts as PASS on steps 1-6.

AUDIT: PASS (BOSS addendum) Head audited: 1eee13f01716a77fc01fd18d667f5fb3a4da8d3b
