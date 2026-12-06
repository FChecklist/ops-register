# Branch merges 6 Dec 2026 (owner order: live code onto default branches)

## 1. Moneypenny (FChecklist/moneypenny, default master)
- Chain, all ancestors of one head: master 3f09172 (0.2.0) <- claude/game-pay-chain-085185, mnp-paid-path (0.3.x/0.4.x), mnp-returned-credit-365 (0.4.2) <- PR #8 (feat/currency-inr-usd-2026-12-06, 0.5.0) merged 5 Dec 19:51:18Z into mnp-returned-credit-365. Branch head 28d35c5 = merge of PR #8. Because the whole chain is one linear line, ONE PR (#9, mnp-returned-credit-365 -> master) carries all of it; no intermediate PR was needed.
- Provenance proof: deploy record (dossier 6 Dec 01:20 IST): head be7931623f66, Worker version 2ef05323-becb-4206-a1d5-5da6d9df5039, wrangler message "0.5.0 be79316". be79316 is contained in 28d35c5, and `git diff be79316 28d35c5` is empty (tree identical). Local deploy worktree C:\ct\dep-mnp050 head is be79316.
- PR #9 merged (normal merge commit) a1d739295bfd. Conflicts: none (master was an ancestor).
- Sanity (node --test, one file at a time, KNOWLEDGE.md recipe is `npm test` = node --test; run per file): before on master 3f09172: test/abuse.test.js 15/15. After on a1d7392: abuse.test.js 15/15, returned-expiry.test.js + currency.test.js 14/14; package.json 0.5.0.
- Tree equality: `git diff origin/master origin/mnp-returned-credit-365` empty: PASS.
- Not done (not ordered): CHANGELOG headings 0.4.2/0.5.0 still say "not deployed"; open old PRs #1,#2,#3,#6 untouched.

## 2. Home (FChecklist/corporate-home, default home-bar-qa)
- Live 2.6.4 = deployment de2a9f6b, commit ce27a94d1419 per version-reconcile.md; branch home-2.6.4-refund-words head is exactly ce27a94d1419db72887c079ac64fd09ee0c922a4 (verified). home-2.6.2 is an ancestor of it; default was c5002eb (2.6.2).
- PR #20 (home-2.6.4-refund-words -> home-bar-qa) merged (normal merge commit) 97e1a3756fc2. Conflicts: none (trial merge before: clean).
- Sanity (repo recipe: `node tools/build.mjs` then `node tests/visible-games.mjs`; run on this laptop): before on c5002eb: built v2.6.2, 8 groups passed. After on 97e1a37: built v2.6.4, 8 groups passed.
- Tree equality: `git diff origin/home-bar-qa origin/home-2.6.4-refund-words` empty: PASS.
- PR 19 (home-2.6.5-open-console, head 056f714ee484) left open and untouched; its base is still the branch home-2.6.4-refund-words (now fully contained in home-bar-qa). Not merged, not deployed. Owner may retarget it to home-bar-qa later.

No live deployment, secret or database touched; no Vercel; no force-push, no branch deletion. Partner laptop not needed (RAM was enough). Scratch clones: C:\ct\merge-work\{mnp,home}.
