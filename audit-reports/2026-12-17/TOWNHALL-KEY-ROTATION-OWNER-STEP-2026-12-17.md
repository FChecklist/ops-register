# Townhall payment key rotation: one step for the owner (17 Dec 2026)

Do this in the payment ledger, not in git. Do not paste the key or its hash into chat, a file, or a commit.

**One step:** In the payment ledger, rotate the Townhall site key (the `key_hash` for the Townhall site), issue a new key, and store it in the secret store. Then reply to the PM with "rotation done" and the new key's row id. Nothing else.

Before rotating (for the owner, not the PM): payments stay OFF until the new key is stored and tested.

After the owner replies "rotation done", the PM confirms and only then the public history rewrite (removing the old literal from `townhall-records` `docs/payments/0013_townhall_site.sql` line 4 from git history) may be done. The history rewrite is not to be done before that confirmation.
