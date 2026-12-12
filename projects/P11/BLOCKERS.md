# P11 blockers and owner items

| # | Item | Type |
|---|---|---|
| 1 | Hosting choice (two options with cost) | OWNER-NEEDED |
| 2 | Licence and third-party material | OWNER-NEEDED |
| 3 | Data handling for public repos (no personal data) | Open (builder check on each PR) |
| 4 | Merge, fix or close for jyotish-engine PRs 1 to 5 | OWNER-NEEDED for merges |
| 5 | Git history rewrite (not done; needs owner approval) | OWNER-NEEDED if wanted |
| 7 | Personal data in a PUBLIC repo: the owner first name appears in jyotish-engine public docs (not quoted here). Owner to decide scrub; history rewrite not done | OWNER-NEEDED |
| 6 | Other owner items in the 100-step count (33) | OWNER-NEEDED; list not in this repo |

## Owner ask: hosting choice (one page, 12 Dec 2026)
Decide in one reply. Nothing is bought, moved or DNS-changed until you say so.

| Option | What it is | Cost (source) | Notes |
|---|---|---|---|
| A. Cloudflare Pages + Workers (same stack as the other products) | Static site on Pages; engine as a Worker if needed | Free tier: 100,000 Worker requests/day, static Pages requests free and unlimited; paid Workers plan from $5/month minimum. Source: https://developers.cloudflare.com/workers/platform/pricing/ | Cheapest to start; same team tooling; domain DNS stays with owner |
| B. Vercel | Hosted static/Next site | Price not checked in this pass (UNVERIFIED) | Another vendor to manage; check plan limits before choosing |

Recommendation: Option A, starting on the free tier, with a $5/month paid plan only if traffic passes the free limit. The lalkitabhorary.com domain did not accept connections from this laptop (12 Dec), so the current DNS target is unknown: owner to confirm.
Owner items: (1) pick A or B, (2) confirm which domain belongs to LALKTB (CL-LALKTB-002/003), (3) say yes or no to any DNS change (not made).
