# BOSS addendum: console-049-B step 4

Head: 14f0633ec8aa65cb70df549a294b12cc1fd9f288

Step 4 was marked NO: "the amount sent to Moneypenny is the browser `price`".

What the code actually does:
- The console forwards `credits` (pay-core.ts gp()) only as a stale-price guard.
- Live Moneypenny 0.5.0 compares that value with its own catalogue price and refuses any difference with 409 price_changed (gamepay.js:211-212).
- The game row and the order use only Moneypenny's own figures (:220, :223, :151-154).

So a lower price can never be charged. Confirmed independently by audit A (console-049-A.md). The same line was already in live 0.4.8.

Verdict: step 4 is not a fault and counts as YES. Audit B still waits for a re-run on the fix-round head, because the head will change.
