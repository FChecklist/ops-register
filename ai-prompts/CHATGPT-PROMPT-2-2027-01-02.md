Round 2. Your direction is accepted: launch, sell, measure. But your first answer relied on 17 December records and skipped most of what I asked for. Correct it.

## Facts checked on 2 January 2027 (these replace your older figures)
- Live versions this morning: DPDP 0.10.0, Housie 1.17.44, Bingo 1.13.8, Lucky Draw 1.7.24, games home 2.6.26, console 0.5.19, TownHall 0.8.6, Rajat Sir 1.7.10, Vastu Draw 1.6.0, PROJEXA 0.4.1. All sites answered. A game release is running today, so read VERSIONS.csv before quoting a version.
- DPDP 0.10.0 was released on 31 December from veridian-dpdp. Its README still says the live deploy comes from compliance-tracker. Treat the README as out of date and list it as a document fix.
- Vastu Draw 1.2.0 audit failures are history; the live version is 1.6.0.
- TownHall: my current prices are three products at US$49, US$59 and US$69, a further meeting US$10 and a further election US$20. The prices you quoted from the README are not my decision. Check what the live site shows, and give INR for India.
- Open work: 354 points. 131 the coding agent can finish alone, 33 wait for a release, 74 wait for me, 94 need a live test, 22 are parked or done. Records not yet merged are on ops-register branch merge/records-2027-01-02 (pull request 634).
- E-mail DNS: townhall-records.com has SPF and DMARC reject; veridian-aios.com SPF and DMARC quarantine; corporatetambola.com SPF and DMARC none; rajatsir.com SPF, no DMARC record found. DKIM not checked.
- The current e-mail runbook (marketing-ledger, email/RUNBOOK-AI.md) does require a one-word opt-out ("reply stop"). I found no postal address rule. Do not repeat "no unsubscribe line" unless you can quote the file and line.

## What was missing from your answer. Deliver all of it.
1. SEO, AEO and GEO findings for every product: you gave none. Open the robots.txt, llms.txt, sitemap.xml and page files listed in the first prompt. For each finding give file path, what is wrong, exact fix, and severity.
2. A findings table: ID, product, problem, evidence, severity, fix.
3. The first customer journey for each product, step by step: where a stranger finds it, what they see, sign up, try, pay, get support. Mark the step where it breaks.
4. Offer and price for each product in INR and US$, with one headline and one call to action each. Mark any price you are proposing, as opposed to one you read.
5. Revenue estimate for 30, 60 and 90 days for each product, with every assumption shown (contacts, reply rate, demo rate, close rate, price).
6. Send-ready drafts: one first e-mail and one follow-up for each of the five segments, one 15-second video script per brand, and captions with tags for LinkedIn, Facebook and YouTube.
7. The daily dashboard: exact columns, and where each number comes from.

## Change your plan
- Do not wait until 18 January to start selling. Put small, hand-picked outreach in week 1 for any product whose buying journey works, while fixes run alongside.
- Give week 1 day by day, with the number of contacts per segment and the reply or bounce figure that would make us stop or increase.
- Keep Veda Advisors in the plan. It was missing from your calendar.
- Games: India is the main market. Treat the USA as second.
- Claude Code tasks must be changes, not reading lists: repo, branch, files, exact change, how to test it, and which product's revenue it unblocks. Order them by revenue impact. Skip anything that does not help someone find, try or pay for a product.

## Decided: Lucifer Tech
Lucifer Tech is a separate business from TownHall Records. Its market is the USA, focused on Florida.
- Do the market work for Florida: which associations (HOA and condominium), which rules apply to them now, who decides on a purchase, and where they can be reached. Cite a source for each figure and rule.
- Give its offer, price in US$, first customer journey, first e-mail and 15-second video script for Florida.
- The current site (lucifertech.com, repo lucifer-site) speaks of all 50 states. List every line to change for a Florida focus, and every claim on it that has no evidence.
- Keep it clearly apart from TownHall: different offer, different sender, different pages. Say how to avoid the two selling against each other.

## Rules
- Mark every statement VERIFIED (file path and line, or URL) or NOT VERIFIED. No percentage without the method behind it.
- Do not open, copy or list contact lists, e-mail addresses, phone numbers or secrets.
- Only INR and US$. Only 3 games. Customer-facing text does not use "we", "our" or "us".
- Plain language. No emojis, no images.
- If the answer is too long for one message, send it in numbered parts: findings first, then revenue plan, then drafts, then Claude Code tasks.
