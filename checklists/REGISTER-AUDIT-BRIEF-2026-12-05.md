# Brief: independent full audit of the priority-1 step register (5 Dec 2026)

Owner order (5 Dec, verbatim): "do 2 independent and complete audit of the 1000 point checklist you made for priority 1 - end to end for games from home, console, bingo, housie, luckydraw, various options, 4 modes of play, rules, claims, brand breaks, results, emails, payment, moneypenny credits, refund, cancellation and make as many permutation and combination possible and do a non real test smoke test and save all the results in priority 1, update the work, github and database".

## Input
- Register: `checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv` (1,740 rows, S0001-S1740; columns step_id, area, sub_area, step, permutation, expected, evidence_status, evidence, what_where_why_how, last_checked_date, existing_row_ref, needs_check). Also in D1 `corporate-games-master-console` table `ops_step_register`.
- Summary: `checklists/STEPS-1000-SUMMARY-2026-12-05.md`. History: NOW.md, BOSS-PROMPT.md (owner rulings, sections 12-13), dossier/*.md, audits.csv, releases.csv, TEST-HOUSIE-4MODES-2026-12-04.csv, TEST-*-RULES-2026-12-04.md, audit-reports/.

## What is live now (check /version.json yourself)
home 2.6.3, console 0.4.6, Housie 1.17.3, Bingo 1.8.1, Lucky Draw 1.6.1, Moneypenny paid path 0.4.1, IT Services. In progress, not live: Housie 1.17.4 (h1174), console 0.4.7 (console-cancel-credit), home 2.6.4 (home-2.6.4-refund-words), Moneypenny returned credit 365 days (mnp-returned-credit-365).

## Owner rules that decide PASS/FAIL
- Every game only through console.corporatetambola.com; money chain any site -> console -> Moneypenny -> IT Services by Rajat Agarwal -> Razorpay.
- Refund = Moneypenny games credit, 365 days from the cancellation date, only for a complete payment, ends at the end of the 365th day; no refund if not paid. Payment notes kept for ever.
- Wording: India only, no address, rupee sign, "Free up to 10 people" the only free wording, no tick boxes, Devanagari १३९ mark, kind words.
- Brand breaks: test as designed, NEVER change them.

## Method (non-real smoke test = no real money, no real customers)
1. Audit EVERY row. For each: re-check the claim against today's code and live state; do not trust the stored evidence_status. PASS rows: confirm the evidence still holds (code unchanged since, live version still has it) - re-run only if cheap and harmless.
2. Allowed checks: reading code at the live commit; the repos' own test suites (one file at a time, `bun test --isolate`); local harness / fake Moneypenny / fake host; live read-only GETs (version.json, health, public pages, /api/... GETs that change nothing); live FREE games (10 people or fewer) created through the console only if needed and clearly named TEST, cleaned up after. NEVER: real payments, Razorpay, sending mail to real people, changing settings/secrets, deploying, editing product repos.
3. Permutations: for every area, list the combinations that matter (role Organizer/Host/Co-host/player x mode 1-4 x free/paid/unpaid/cancelled x before/during/after start x desktop/mobile x flag on/off ...), test as many as feasible, and add every meaningful combination that has NO row yet as a new row (ids A-NEW-0001.. for auditor A, B-NEW-0001.. for auditor B).
4. RAM: the laptop has about 1 GB free. Check free RAM before every heavy step. Run heavy suites/browsers on the partner laptop (`ssh -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@192.168.50.2`, Windows; work only in a NEW folder you create under C:\work\g3\aud-reg-<A|B>; run scripts via an scp'd .ps1 with `powershell -ExecutionPolicy Bypass -File`; never delete existing folders there).
5. Independence: auditor A and auditor B must not read each other's output files.

## Output (do NOT edit the register itself)
- `checklists/REGISTER-AUDIT-<A|B>-2026-12-05.csv` with columns: step_id, verdict (PASS / FAIL / PARTIAL / NEEDS-MONEY / NEEDS-OWNER / NOT-APPLICABLE), method (code / test / live-get / live-free-game / harness / doc), evidence (file:line, test name + result, URL + response, commit), notes. One row per register row, plus the new rows (step text, area, permutation, expected, verdict, evidence).
- `checklists/REGISTER-AUDIT-<A|B>-2026-12-05.md`: summary table by area (counts per verdict), every FAIL with reproduction and severity (High/Medium/Low), rows whose stored status was wrong, and the last line exactly "REGISTER AUDIT <A|B>: DONE".
- Do not commit or push; the BOSS merges both into the register, git and D1.
