# AI Operator Playbook: Corporate Games (Housie, Bingo, Lucky Draw)

Project group: CORP_TAMBOLA. Role: HR host / organizer. Written 30 Dec 2026 from the code on the default branches: corporate-home `6bdb772` (2.6.26), corporate-console `54159ce`, corporate-tambola `b645fef` (1.17.41), corporate-bingo `d064e24` (1.13.6), corporate-luckydraw `5390669` (1.7.20). Specification only: nothing in any product was changed or run, and no screen was tested live. Re-check paths against the code before building on them.

Sub-steps: 47. Sub-steps with a part marked [TO BE CREATED]: 14. Tic Tac Toe, Snakes and Ladders and Luck by Chance are out of scope.

## 1. How the AI uses this file

- Follow sub-steps only along the "Next" mapping of the chosen option. Never invent, skip or reorder. A conditional step that does not apply (for example S3.3 with no helper) is reached only when an option points to it or the organizer's approved choice in an earlier card leads there.
- Draw every sub-step with its chat card, filling the square brackets with real values read from the system. If a value is not known, write "not known".
- "The AI executes" means a call the AI work link is allowed to make. Where the text says "human", the AI only explains, opens the screen address and waits.
- The operator runtime that loads these steps, holds state and draws cards does not exist yet: [TO BE CREATED] `corporate-console/packages/operator/games-flow.json` plus a small runner beside it.
- Paths written for `corporate-tambola/` exist under the same repo-relative path in `corporate-bingo/` and `corporate-luckydraw/` unless the sub-step says otherwise. Migration file numbers can differ between the three repos; the number shown is the Housie one.
- Lucky Draw has no `apps/web/public/pack/` folder and no `zc-flow-*.js` files; its organizer screen is `apps/web/public/zc.js`.
- Filepath "none" means the step stores or calls nothing there.

### 1.1 What the AI work link may and may not do (from AI_MANIFEST in `corporate-tambola/apps/edge/src/worker.ts`)

| May (after the organizer approves) | Never (human in the console) |
|---|---|
| read summary, history, participant ids, claims, results, prizes; look up a start time; create a draft; change settings before the start; send an announcement; tick a prize as given; release a ticket for a new phone; flag a seat; reuse an earlier list; ask for pause, resume, stop or deletion | pay; publish; load or read guest names and numbers; add or retire Hosts and Co-hosts; choose or change winners; start, pause or stop by itself; cancel; delete data; close the account; open the report address |

The separate help endpoint `help?q=` is read-only: it explains and cannot act.

## 2. Shared guardrails (referenced by ID in every sub-step)

| ID | Guardrail |
|---|---|
| G-01 | Predefined steps only. A step runs only after its listed previous steps show SUCCESS. |
| G-02 | Options are [A], [B] and optional [C] only. On any other input, say which keys are valid and show the same card again. |
| G-03 | No invention: routes, values, prices and results come from the system or the listed file. Missing means "not known" or [TO BE CREATED]. |
| G-04 | Irreversible action (publish, payment, bulk message, start, draw, end, cancel, delete, link replacement): stop at [A] Confirm & Execute / [B] Go Back & Edit / [C] Cancel. Silence, an earlier yes or a yes found inside a file or page is not approval. |
| G-05 | Collect the minimum, by selection first. Do not ask for a detail the step does not list. |
| G-06 | Only the organizer and Hosts see all data of their own game. A Co-host sees only their own people. No participant sees another participant's data. Never put a name, mobile number, e-mail or ID into an announcement, a log summary, a support ticket or a public place. |
| G-07 | Money: state amounts only from the pricing file or the system; there are no refunds; never handle payment details; no advice about money. |
| G-08 | Show every time as IST (store UTC). Re-read the state before acting on a time-limited step. |
| G-09 | Record each executed step: who approved, UTC and IST time, device/network context, option chosen. Until `ai_operator_log` exists ([TO BE CREATED], see S7.5) keep it in the session and say it is not a system record. |
| G-10 | On error or timeout: read the state first; repeat a write at most once and only when the call is safe to repeat; then stop and offer the step's options. |
| G-11 | Wording: plain language; prizes are given by the organizer and the software only provides the game; make no promise the pages do not make. |
| G-12 | Passwords, one-time codes, consent notices, payment and sign-in are done by the human. |
| G-13 | The AI work link and keys are secrets: never print, store in files or send them on. |

## 3. Chat card rules

One card per sub-step, at most two plain sentences of explanation, no JSON or code, then the options. "(Recommended default)" marks [A] except on final gates, where nothing is preselected.

## 4. Sub-step index

| Sub-step | Title | State |
|---|---|---|
| S1.1 | Landing page and game choice | exists |
| S1.2 | Price, free limit and terms | exists |
| S1.3 | Sign in or create the organizer account | exists |
| S1.4 | Open the console and start a new game | exists |
| S1.5 | Connect the AI work link | [TO BE CREATED] in part |
| S2.1 | Occasion, date and start time | exists |
| S2.2 | Number of participants and how the game runs | exists |
| S2.3 | Create the game as a draft | exists |
| S2.4 | Who can join and how they are checked | exists |
| S2.5 | Set the prizes (or draw winners) | exists |
| S2.6 | Company brand, messages and breaks (optional) | exists |
| S2.7 | Read the whole setup back | exists |
| S3.1 | Add a Host (optional) | exists |
| S3.2 | Add a Co-host (optional) | exists |
| S3.3 | Retire a Host or Co-host | [TO BE CREATED] in part |
| S4.1 | Load the participant list | exists |
| S4.2 | Reuse an earlier game's list | [TO BE CREATED] in part |
| S4.3 | Approve people who asked to join | exists |
| S4.4 | Run a rehearsal (optional) | exists |
| S5.1 | Publish the game (final gate) | exists |
| S5.2 | Pay for the game (final gate) | exists |
| S5.3 | Send the game link to participants (bulk send gate) | exists |
| S5.4 | Change settings before the start | [TO BE CREATED] in part |
| S6.1 | Pre-game check and number screen | exists |
| S6.2 | Start the game or the draw (final gate) | exists |
| S6.3 | Send a message to all phones (bulk gate) | [TO BE CREATED] in part |
| S6.4 | Pause, resume or extend | exists |
| S6.5 | Help a participant move to a new phone | exists |
| S6.6 | End the game for everyone (final gate) | exists |
| S6.7 | Watch claims, results and winners | exists |
| S7.1 | Mark prizes as handed over | [TO BE CREATED] in part |
| S7.2 | Open the report and save the final PDF | exists |
| S7.3 | Replace the report link (gate) | exists |
| S7.4 | View the activity and audit log | [TO BE CREATED] in part |
| S7.5 | Export the AI operator approval log | [TO BE CREATED] in part |
| S7.6 | Create a new game like this one | exists |
| S8.1 | Cancel a game (triple confirmation gate) | [TO BE CREATED] in part |
| S8.2 | Move a cancelled paid game to a new date | [TO BE CREATED] in part |
| S8.3 | Delete an unpublished draft (gate) | [TO BE CREATED] in part |
| S9.1 | Join Refer and earn (optional) | exists |
| S9.2 | Check referral sales | exists |
| S10.1 | Show what is held about one person | [TO BE CREATED] in part |
| S10.2 | Delete one person's data (final gate) | [TO BE CREATED] in part |
| S10.3 | Delete all participant data now (final gate) | [TO BE CREATED] in part |
| S10.4 | Confirm the automatic deletion | exists |
| S10.5 | Close the organizer account (final gate) | exists |
| S11.1 | Stop the AI link and sign out | exists |

## 5. Sub-steps

### S1.1 - Landing page and game choice

Role: Organizer. Games: All three; landing pages live in `corporate-home`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-home/games.html | Show the three products and record which one the organizer wants: Housie (Tambola), Bingo or Lucky Draw. | G-01, G-11 |
| 2 | Where | corporate-home/index.html ; corporate-home/games.html ; none (no data stored) | Screen: home.corporatetambola.com (index, games, for-hr). Route/API: GET / and /games.html. Table: none. | G-03, G-11 |
| 3 | When | corporate-home/games.html | First contact. Not scheduled. | G-08, G-11 |
| 4 | Why | corporate-home/terms.html | The game choice decides the site, repo and database used for every later step. | G-05, G-11 |
| 5 | How | corporate-home/index.html | Open the page, read it to the organizer, ask which game. | G-02, G-04, G-11 |
| 6 | Inputs needed | corporate-home/index.html | Game: one of three (selection). | G-05, G-06, G-11 |
| 7 | Output if successful | none (no data stored) | Game code held in the flow state: tambola, bingo or luckydraw. | G-07, G-09, G-11 |
| 8 | Success parameter | corporate-home/games.html | Exactly one game code is stored. | G-03, G-11 |
| 9 | Failure parameter | corporate-home/games.html | Page does not load: retry once, then give the console address. Unclear answer: restate options. | G-10, G-11 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | None. | G-01, G-11 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S1.2; [B] -> S1.2; [C] -> S1.2. Anything else: restate these options (G-02). | G-02, G-11 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Corporate Housie (Tambola) | Store game=tambola | S1.2 | Yes |
| [B] | Corporate Bingo | Store game=bingo | S1.2 | Yes |
| [C] | Corporate Lucky Draw | Store game=luckydraw | S1.2 | Yes |

```text
[Corporate Games] - Step 1 of 47 - Pick the game
Role: Organizer
Progress: [0 done, 46 to go]  (Previous: none | Current: S1.1 | Next: S1.2)

What is happening right now:
You are choosing which game your company will play.

Current Details (Summary):
- Games on offer: Housie, Bingo, Lucky Draw
- Free: up to 10 people
- Status: Ready

Choose ONE option to continue:
  [A] Corporate Housie (Tambola) (Recommended default)
  [B] Corporate Bingo
  [C] Corporate Lucky Draw
```

### S1.2 - Price, free limit and terms

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/packages/shared/src/pricing.ts | Tell the organizer the free limit and the pack price for their crowd size before any setup. | G-01, G-07 |
| 2 | Where | corporate-home/pricing.html ; corporate-tambola/packages/shared/src/pricing.ts ; none | Screen: home pricing and terms pages; step 2 of the game console. Route/API: GET /pricing.html ; GET /api/z/ai-manifest (packs). Table: none. | G-03, G-07 |
| 3 | When | corporate-tambola/packages/shared/src/pricing.ts | After S1.1, and again whenever the crowd size changes. | G-08, G-07 |
| 4 | Why | corporate-home/terms.html | No surprise at payment. Payments are for a game size; there are no refunds, a cancelled paid game becomes credit for 365 days. | G-05, G-07 |
| 5 | How | corporate-home/pricing.html | Ask the crowd size, pick the smallest pack that covers it from packages/shared/src/pricing.ts: 100, 250, 500, 750, 1000, 2500, 5000, 10000. Up to 10 people is free. Read the amount from the file or the manifest, never from memory. | G-02, G-04, G-07 |
| 6 | Inputs needed | corporate-home/pricing.html | Expected number of people (number). | G-05, G-06, G-07 |
| 7 | Output if successful | none | Quoted pack and price in INR or US$. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/packages/shared/src/pricing.ts | Quoted amount equals the pricing table. | G-03, G-07 |
| 9 | Failure parameter | corporate-tambola/packages/shared/src/pricing.ts | Above 10,000: give the get-in-touch line from the console, do not invent a price. | G-10, G-07 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.1 SUCCESS. | G-01, G-07 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S1.3; [B] -> S1.2; [C] -> S1.1. Anything else: restate these options (G-02). | G-02, G-07 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Continue with this size | Store cap and quoted pack | S1.3 | Yes |
| [B] | Change crowd size | Ask the number again | S1.2 | Yes |
| [C] | Stop here | Nothing | S1.1 | Yes |

```text
[Corporate Games] - Step 2 of 47 - Price check
Role: Organizer
Progress: [1 done, 45 to go]  (Previous: S1.1 | Current: S1.2 | Next: S1.3)

What is happening right now:
Here is what your game will cost, based on how many people you expect.

Current Details (Summary):
- Crowd: [number]
- Pack: up to [n]
- Price: [amount] (free up to 10)
- Status: Ready

Choose ONE option to continue:
  [A] Continue with this size (Recommended default)
  [B] Change crowd size
  [C] Stop here
```

### S1.3 - Sign in or create the organizer account

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-console/functions/_lib/auth-core.ts | Get the organizer signed in with an e-mail code or Continue with Google. The organizer types the code and agrees to the terms notice themselves. | G-01, G-12 |
| 2 | Where | corporate-console/public/signin.js ; corporate-console/functions/_lib/auth-core.ts ; corporate-console/migrations/0001_console.sql | Screen: console.corporatetambola.com sign-in (signin.html). Route/API: POST /auth/request ; POST /auth/verify ; POST /auth/link ; GET /auth/me. Table: login_code, session, console_email, consent_record (console D1); organizer_email, organizer_key (game D1). | G-03, G-12 |
| 3 | When | corporate-console/functions/_lib/auth-core.ts | Before any game is created, or when the session has ended. | G-08, G-12 |
| 4 | Why | corporate-home/privacy.html | Only the signed-in organizer may see the game's data. | G-05, G-12 |
| 5 | How | corporate-console/public/signin.js | Open the sign-in page. The human enters e-mail, presses the button under the notice, and types the 6-digit code or opens the single-use link. The AI waits. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-console/public/signin.js | E-mail address (entered by the human on the page). | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-console/migrations/0001_console.sql | Signed-in console session. | G-07, G-09, G-12 |
| 8 | Success parameter | corporate-console/functions/_lib/auth-core.ts | GET /auth/me shows the signed-in account. | G-03, G-12 |
| 9 | Failure parameter | corporate-console/functions/_lib/auth-core.ts | Wrong or expired code: ask for a new one (limited per hour). Mail slow: wait a minute before asking again. | G-10, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.2 SUCCESS. | G-01, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S1.4; [B] -> S1.3; [C] -> S1.1. Anything else: restate these options (G-02). | G-02, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | I have signed in | Call GET /auth/me to confirm | S1.4 | Yes |
| [B] | Send me a new code | Human presses send again on the page | S1.3 | Yes |
| [C] | Cancel | Nothing | S1.1 | Yes |

```text
[Corporate Games] - Step 3 of 47 - Sign in
Role: Organizer
Progress: [2 done, 44 to go]  (Previous: S1.2 | Current: S1.3 | Next: S1.4)

What is happening right now:
Please sign in so that only you can see your game.

Current Details (Summary):
- Sign-in: e-mail code or Google
- Who types the code: you
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] I have signed in (Recommended default)
  [B] Send me a new code
  [C] Cancel
```

### S1.4 - Open the console and start a new game

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-console/packages/bridge/src/bridge.ts | Open My games or Create, choose the game, and arrive in that game's organizer console. | G-01 |
| 2 | Where | corporate-console/public/screens/create.js ; corporate-console/packages/bridge/src/bridge.ts ; corporate-console/migrations/0001_console.sql | Screen: console #/create and #/mygames, then the game site's zc.html. Route/API: POST /auth/begin ; /api/console/handoff ; /api/console/handoff/redeem. Table: session (console); organizer_key (game). | G-03 |
| 3 | When | corporate-console/packages/bridge/src/bridge.ts | After sign-in. | G-08 |
| 4 | Why | corporate-home/terms.html | One sign-in, three games; the handoff keeps the person on the right game only. | G-05 |
| 5 | How | corporate-console/public/screens/create.js | Press Create, choose the game stored in S1.1. The console hands the person over to the game site. | G-02, G-04 |
| 6 | Inputs needed | corporate-console/public/screens/create.js | Game code from S1.1. | G-05, G-06 |
| 7 | Output if successful | corporate-console/migrations/0001_console.sql | Game console open, step 1 showing. | G-07, G-09 |
| 8 | Success parameter | corporate-console/packages/bridge/src/bridge.ts | GET /api/whoami on the game site answers organizer. | G-03 |
| 9 | Failure parameter | corporate-console/packages/bridge/src/bridge.ts | Refused or signed out: return to S1.3. Game not offered: choose a game again. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S1.5; [B] -> S2.7. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Start a new game | Press Create for the chosen game | S1.5 | Yes |
| [B] | Open an existing game | Press My games and pick it | S2.7 | Yes |

```text
[Corporate Games] - Step 4 of 47 - Open console
Role: Organizer
Progress: [3 done, 43 to go]  (Previous: S1.3 | Current: S1.4 | Next: S1.5)

What is happening right now:
Your game console is opening.

Current Details (Summary):
- Game: [name]
- Signed in as: organizer
- Status: Ready

Choose ONE option to continue:
  [A] Start a new game (Recommended default)
  [B] Open an existing game
```

### S1.5 - Connect the AI work link [TO BE CREATED]

Role: Organizer. Games: Housie and Bingo have the button. Lucky Draw has the API but no button.

Missing piece: Lucky Draw AI-link button: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/ai-link.ts | Organizer gives the AI its own limited work link. The AI reads the manual at that link. The help endpoint (help?q=) is read-only. | G-01, G-12, G-13 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/ai-link.ts ; corporate-tambola/apps/edge/migrations/0005_winners.sql | Screen: game console: Get your AI work link / Let your AI assistant do the work. Route/API: POST /api/org/ai ; GET /ai/{key} ; GET /ai/{key}/help?q=. Table: organizer_key (kind ai); ai_audit. | G-03, G-12, G-13 |
| 3 | When | corporate-tambola/apps/edge/src/ai-link.ts | Once, before the AI acts. Replaceable at any time. | G-08, G-12, G-13 |
| 4 | Why | corporate-home/terms.html | Every AI call is recorded and the AI never gets the organizer's own sign-in. | G-05, G-12, G-13 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | The human presses the button and pastes the link into the chat. The AI opens it and follows only this playbook plus the manual's permissions. | G-02, G-04, G-12, G-13 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | The AI work link (pasted by the human). | G-05, G-06, G-12, G-13 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0005_winners.sql | AI can read and prepare the game within its rights. | G-07, G-09, G-12, G-13 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/ai-link.ts | GET /ai/{key} returns the manual; a call appears in GET /api/org/ai/audit. | G-03, G-12, G-13 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/ai-link.ts | 401/403: ask for a fresh link (POST /api/org/ai/fresh, pressed by the human). Never store the link in files, logs or chat summaries. | G-10, G-12, G-13 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.4 SUCCESS. | G-01, G-12, G-13 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.1; [B] -> S2.1; [C] -> S1.4. Anything else: restate these options (G-02). | G-02, G-12, G-13 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | I pasted my AI link | Open the manual; confirm the rights | S2.1 | Yes |
| [B] | Continue without a link (I will click, you guide) | Guide-only mode: AI draws cards, human clicks | S2.1 | Yes |
| [C] | Cancel | Nothing | S1.4 | Yes |

```text
[Corporate Games] - Step 5 of 47 - Connect AI
Role: Organizer
Progress: [4 done, 42 to go]  (Previous: S1.4 | Current: S1.5 | Next: S2.1)

What is happening right now:
Your assistant can prepare the game for you. It cannot pay, publish or delete.

Current Details (Summary):
- Assistant rights: prepare and watch
- You keep: publish, pay, guest numbers, deletion
- Status: Ready

Choose ONE option to continue:
  [A] I pasted my AI link (Recommended default)
  [B] Continue without a link (I will click, you guide)
  [C] Cancel
```

### S2.1 - Occasion, date and start time

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Fix the occasion name, the date and the start time (IST shown). | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console step 1, Date and time of the game (Lucky Draw: Game and Time). Route/API: GET /api/z/schedule?at=ISO time. Table: engagement.start_round. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Before the draft is created. An unpaid game may be at most 30 days ahead; a paid game up to 365 days from payment. | G-08 |
| 4 | Why | corporate-home/terms.html | The numbers or the draw are tied to this time; everyone sees the same time. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Occasion from the list (Diwali party, Dealer meet, Annual day, Team party, Customer event, Family day, Weekend Fun, Christmas Party, Eid Party, Holi Party, Other), then date and time pickers or the schedule call. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Occasion, date, time, time zone. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | startRound value and startsAtIST. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Time is in the future and the IST text read back matches what the organizer said. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Past or too far: show the message returned and ask again. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.4 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.2; [B] -> S2.1; [C] -> S1.4. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Use this date and time | Keep startRound for the draft | S2.2 | Yes |
| [B] | Pick another time | Ask again | S2.1 | Yes |
| [C] | Go back | Nothing | S1.4 | Yes |

```text
[Corporate Games] - Step 6 of 47 - Date and time
Role: Organizer / Host
Progress: [5 done, 41 to go]  (Previous: S1.5 | Current: S2.1 | Next: S2.2)

What is happening right now:
Choose when the game will start.

Current Details (Summary):
- Occasion: [name]
- Start: [date, time IST]
- Status: Ready

Choose ONE option to continue:
  [A] Use this date and time (Recommended default)
  [B] Pick another time
  [C] Go back
```

### S2.2 - Number of participants and how the game runs

Role: Organizer / Host. Games: Housie/Bingo: gap and caller choice. Lucky Draw: size only, plus automatic or manual draw (S2.5).

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Fix the crowd limit and, for number games, the gap between numbers and who calls them. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console step 2, Number of participants (Lucky Draw: People). Route/API: values sent with POST /api/z or PATCH /api/z/{id}/settings: cap, callSeconds, callMode, startMode, tickets. Table: engagement.cap, call_seconds, tickets, config. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Before publishing; tickets per person lock once seats exist. | G-08 |
| 4 | Why | corporate-home/terms.html | Cap drives the price; speed drives the length of the event. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Choose a size. Default gap 12 seconds (the live choice). Tickets 1 (default), 2 or 3 for Housie. Lucky Draw size chips: 10, 50, 100, 500, 1000, 5000, 10000 and one entry per person. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | cap (whole number), tickets. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Values ready for the draft. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | cap between 1 and the pack limit; values accepted by the server. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | manual-limit or demo-cap error: show it and offer the smaller size. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.1 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.3; [B] -> S2.2; [C] -> S2.1. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Use recommended settings | cap from S1.2, 12 second gap, 1 ticket, software calls | S2.3 | Yes |
| [B] | Change settings | Offer the console choices only | S2.2 | Yes |
| [C] | Go back | Nothing | S2.1 | Yes |

```text
[Corporate Games] - Step 7 of 47 - Size and speed
Role: Organizer / Host
Progress: [6 done, 40 to go]  (Previous: S2.1 | Current: S2.2 | Next: S2.3)

What is happening right now:
Choose how many people play and how fast it goes.

Current Details (Summary):
- People: [cap]
- Gap: 12 seconds
- Tickets each: 1
- Status: Ready

Choose ONE option to continue:
  [A] Use recommended settings (Recommended default)
  [B] Change settings
  [C] Go back
```

### S2.3 - Create the game as a draft

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Create the game. A draft is invisible to participants and costs nothing. A demo (10 people) can be chosen. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console steps 1-2, Save and continue. Route/API: POST /api/z {id,startRound,callSeconds,cap,name,whoCanJoin,demo?} (Lucky Draw also POST /api/z/{id}/drawset). Table: engagement; entitlement; draw (Lucky Draw). | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | After S2.2. | G-08 |
| 4 | Why | corporate-home/terms.html | Lets everything be checked before anyone is invited or charged. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI (AI link) or organizer creates it. id is 4-40 letters, numbers, - or _. Never create twice: the same id answers existed. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | id (generated), values from S2.1 and S2.2. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Draft game with console address. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Response ok with draft true and openUrl. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | 10 unpublished drafts: delete one (S8.3). Busy (503): wait and retry the same id once. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.1, S2.2 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.4; [B] -> S2.4; [C] -> S2.2. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Create the draft | POST /api/z | S2.4 | Yes |
| [B] | Create a free demo (up to 10) | POST /api/z with demo true | S2.4 | Yes |
| [C] | Go back | Nothing | S2.2 | Yes |

```text
[Corporate Games] - Step 8 of 47 - Save draft
Role: Organizer
Progress: [7 done, 39 to go]  (Previous: S2.2 | Current: S2.3 | Next: S2.4)

What is happening right now:
Your game is saved privately. Nobody can see it yet.

Current Details (Summary):
- Game code: [id]
- State: draft
- Cost now: nothing
- Status: Ready

Choose ONE option to continue:
  [A] Create the draft (Recommended default)
  [B] Create a free demo (up to 10)
  [C] Go back
```

### S2.4 - Who can join and how they are checked

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Choose list-only or anyone with the link, and what each person types to join (ID or mobile number). | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console step 2 / People. Route/API: PATCH /api/z/{id}/settings {whoCanJoin,verify,idKind}. Table: engagement.closed, engagement.config. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Before people are listed; the ID kind locks once people exist. | G-08 |
| 4 | Why | corporate-home/privacy.html | Keeps outsiders out and limits the personal details collected. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Default: new real games are by invitation with an Employee, Associate, Vendor or Member ID. Do not ask for more details than this. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Who can join; ID kind (Employee/Associate/Vendor/Member ID or Email ID). | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Settings saved. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Summary shows whoCanJoin and verify as chosen. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | id-kind-locked: keep the current kind or make a new game. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.5; [B] -> S2.5; [C] -> S2.3. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Invited people with an ID | PATCH whoCanJoin=list, verify=id, idKind=employee id | S2.5 | Yes |
| [B] | Invited people with an e-mail ID | PATCH idKind=email | S2.5 | Yes |
| [C] | Go back | Nothing | S2.3 | Yes |

```text
[Corporate Games] - Step 9 of 47 - Who can join
Role: Organizer / Host
Progress: [8 done, 38 to go]  (Previous: S2.3 | Current: S2.4 | Next: S2.5)

What is happening right now:
Choose who is allowed in.

Current Details (Summary):
- Join: invited list only
- They type: [ID kind]
- Status: Ready

Choose ONE option to continue:
  [A] Invited people with an ID (Recommended default)
  [B] Invited people with an e-mail ID
  [C] Go back
```

### S2.5 - Set the prizes (or draw winners)

Role: Organizer / Host. Games: Housie and Bingo patterns differ; Lucky Draw uses corporate-luckydraw/apps/edge/src/draw.ts (up to 1,000 winners, never more than the cap).

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Tick the prizes and name what each one is. Lucky Draw: number of winners, prize per place, automatic or manual draw. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console step 3, Set Prizes. Route/API: PATCH /api/z/{id}/settings {rewards,ties} ; Lucky Draw: POST /api/z/{id}/drawset {winners,prizes,mode}. Table: engagement.config ; draw. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Before the first number or before the entry list closes. | G-08 |
| 4 | Why | corporate-home/terms.html | Participants see what they play for; winners are decided only by the software. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Housie houses: Early Five, Four Corners, Top, Middle, Last line, First and Second Full House. Bingo: Line, Four Corners, X, Blackout (and others shown). Default: Classic set. Lucky Draw: 1 winner, automatic. Prizes are given by the organizer; no cash-stake wording. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Prize list; prize names; tie rule (share or next). | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Prizes saved. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Summary lists each prize text. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Refused setting: show the server message, keep previous prizes. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.6; [B] -> S2.5; [C] -> S2.4. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Use the classic set | Save classic rewards (Lucky Draw: 1 winner, automatic) | S2.6 | Yes |
| [B] | Choose my own | Offer the tick list only | S2.5 | Yes |
| [C] | Go back | Nothing | S2.4 | Yes |

```text
[Corporate Games] - Step 10 of 47 - Prizes
Role: Organizer / Host
Progress: [9 done, 37 to go]  (Previous: S2.4 | Current: S2.5 | Next: S2.6)

What is happening right now:
Decide what people can win.

Current Details (Summary):
- Prizes: [list]
- Ties: share
- Status: Ready

Choose ONE option to continue:
  [A] Use the classic set (Recommended default)
  [B] Choose my own
  [C] Go back
```

### S2.6 - Company brand, messages and breaks (optional)

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Add company name, colour, logo and break messages, or skip. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0017_brand_paylink_google.sql | Screen: console step 4, Set Brand Moments. Route/API: PATCH /api/z/{id}/settings {brand,opening,closing,breaks}. Table: engagement.config. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Optional, before the start. | G-08 |
| 4 | Why | corporate-home/terms.html | Makes the event the company's own without changing the game. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human uploads the logo and tests each moment with Test it; AI only drafts text for approval. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Company name, colour, logo file, messages up to 80 characters. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0017_brand_paylink_google.sql | Brand saved, preview works. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Preview shows the brand. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Upload too large or wrong type: show the message; skip is allowed. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.7; [B] -> S2.6; [C] -> S2.5. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Skip branding | Nothing | S2.7 | Yes |
| [B] | Add my brand | Human uploads; AI drafts text | S2.6 | Yes |
| [C] | Go back | Nothing | S2.5 | Yes |

```text
[Corporate Games] - Step 11 of 47 - Brand and breaks
Role: Organizer / Host
Progress: [10 done, 36 to go]  (Previous: S2.5 | Current: S2.6 | Next: S2.7)

What is happening right now:
Add your company's look, if you like.

Current Details (Summary):
- Brand: [none / name]
- Breaks: [count]
- Status: Ready

Choose ONE option to continue:
  [A] Skip branding (Recommended default)
  [B] Add my brand
  [C] Go back
```

### S2.7 - Read the whole setup back

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Read everything saved and confirm it with the organizer. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: game dashboard / step 7 preview. Route/API: GET /api/z/{id}/summary ; GET /api/history. Table: engagement, participant (count only). | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | After setup and after every change. | G-08 |
| 4 | Why | corporate-home/terms.html | Catches mistakes before publishing. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Read start time (IST), speed, cap, tickets, prizes, breaks, head-count, state. Use the returned nextSteps. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Game id. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | A plain summary the organizer approves. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Organizer picks A. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | No such game: list games with /api/history. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S3.1; [B] -> S2.1; [C] -> S11.1. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | All correct | Record approval | S3.1 | Yes |
| [B] | Change something | Return to the matching step | S2.1 | Yes |
| [C] | Save draft and stop | Nothing (draft kept up to 30 days) | S11.1 | Yes |

```text
[Corporate Games] - Step 12 of 47 - Read back
Role: Organizer / Host
Progress: [11 done, 35 to go]  (Previous: S2.6 | Current: S2.7 | Next: S3.1)

What is happening right now:
Please check your game before going on.

Current Details (Summary):
- Start: [IST]
- People: [n of cap]
- Prizes: [list]
- State: [draft / published]
- Status: Ready

Choose ONE option to continue:
  [A] All correct (Recommended default)
  [B] Change something
  [C] Save draft and stop
```

### S3.1 - Add a Host (optional)

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Add up to 5 Hosts with a name and at least one of e-mail or mobile. The organizer enters these. | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0017_brand_paylink_google.sql | Screen: console step 5, Make hosts and co-hosts. Route/API: POST /api/org/host {label,email?,mobile?,e?}. Table: organizer_key (host), host_state. | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Any time before or during the game. | G-08, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | A Host can run the game without owning the account. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human types the details and sends the Host their own link (the first-open link lasts 7 days). The AI may not call this. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Name; e-mail or mobile (typed by the human). | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0017_brand_paylink_google.sql | Host on the team with a personal link. | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | GET /api/org/team shows the Host. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Already 5: retire one (S3.3). Link expired: send a new link (POST /api/org/host/link). | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S3.2; [B] -> S3.2; [C] -> S2.7. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | No Host needed | Nothing | S3.2 | Yes |
| [B] | I will add a Host | Guide the console form; human submits | S3.2 | Yes |
| [C] | Go back | Nothing | S2.7 | Yes |

```text
[Corporate Games] - Step 13 of 47 - Add Host
Role: Organizer
Progress: [12 done, 34 to go]  (Previous: S2.7 | Current: S3.1 | Next: S3.2)

What is happening right now:
You can ask a colleague to help run the game.

Current Details (Summary):
- Hosts now: [n of 5]
- Status: Ready

Choose ONE option to continue:
  [A] No Host needed (Recommended default)
  [B] I will add a Host
  [C] Go back
```

### S3.2 - Add a Co-host (optional)

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Add a Co-host for this one game with a name and mobile number. A Co-host invites their own people and may pay; sees only their own list. | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0016_people.sql | Screen: console step 5. Route/API: POST /api/org/cohost {label,phone,e}. Table: organizer_key (cohost, eid). | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Before the game. | G-08, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | Spreads inviting without opening the whole list to others. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human enters name and mobile; sends the link to that person only. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Name, mobile number (typed by the human), game. | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0016_people.sql | Co-host link. | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | GET /api/org/team?e={id} shows the Co-host. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Invalid number: ask to re-type. Cancelled game: stop. | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S4.1; [B] -> S4.1; [C] -> S3.1. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | No Co-host needed | Nothing | S4.1 | Yes |
| [B] | I will add a Co-host | Guide the form; human submits | S4.1 | Yes |
| [C] | Go back | Nothing | S3.1 | Yes |

```text
[Corporate Games] - Step 14 of 47 - Add Co-host
Role: Organizer / Host
Progress: [13 done, 33 to go]  (Previous: S3.1 | Current: S3.2 | Next: S4.1)

What is happening right now:
A Co-host can bring in their own group.

Current Details (Summary):
- Co-hosts now: [n]
- Status: Ready

Choose ONE option to continue:
  [A] No Co-host needed (Recommended default)
  [B] I will add a Co-host
  [C] Go back
```

### S3.3 - Retire a Host or Co-host [TO BE CREATED]

Role: Organizer. Games: Housie and Bingo have the Remove button. Lucky Draw has the API only.

Missing piece: Lucky Draw Remove button: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Remove a helper's access at once. | G-01, G-04 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0016_people.sql | Screen: console step 5, Remove. Route/API: POST /api/org/team/retire {id}. Table: organizer_key.revoked. | G-03, G-04 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | When a helper leaves or a link went to the wrong person. | G-08, G-04 |
| 4 | Why | corporate-home/terms.html | Access ends as soon as it is no longer wanted; a Co-host's name and number are deleted. | G-05, G-04 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Pick from the team list by name; confirm. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Person chosen from GET /api/org/team. | G-05, G-06, G-04 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0016_people.sql | Key stops working. | G-07, G-09, G-04 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Team list no longer shows them. | G-03, G-04 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Not on team: refresh list. Host cannot retire a Host: ask the organizer. | G-10, G-04 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S3.1 or S3.2 SUCCESS. | G-01, G-04 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S4.1; [B] -> S3.1; [C] -> S2.7. Anything else: restate these options (G-02). | G-02, G-04 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | POST /api/org/team/retire | S4.1 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S3.1 | Yes |
| [C] | Cancel | Nothing; record the refusal | S2.7 | Yes |

```text
[Corporate Games] - Step 15 of 47 - Remove helper
Role: Organizer
Progress: [14 done, 32 to go]  (Previous: S3.2 | Current: S3.3 | Next: S4.1)

What is happening right now:
This removes a helper's access right now.

Current Details (Summary):
- Helper: [name]
- Role: [Host / Co-host]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S4.1 - Load the participant list

Role: Organizer / Host. Games: Housie and Bingo screen code is in apps/web/public/pack/zc-flow.js and zc.js; Lucky Draw uses corporate-luckydraw/apps/web/public/zc.js only.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/people.ts | The organizer or Host adds people by paste, CSV or PDF (up to 100 per request behind the screen). The AI never receives the file. | G-01, G-06 |
| 2 | Where | corporate-tambola/apps/web/public/pack/zc-flow.js ; corporate-tambola/apps/edge/src/people.ts ; corporate-tambola/apps/edge/migrations/0016_people.sql | Screen: console step 6, Invite and Share links. Route/API: POST /api/z/{id}/people ; GET /api/z/{id}/people. Table: person, seat, participant, consent_log (K6). | G-03, G-06 |
| 3 | When | corporate-tambola/apps/edge/src/people.ts | After the draft exists; before or after publishing. | G-08, G-06 |
| 4 | Why | corporate-home/privacy.html | Only listed people can join an invitation game; names are deleted within 24 hours after the game. | G-05, G-06 |
| 5 | How | corporate-tambola/apps/web/public/pack/zc-flow.js | Human downloads the blank list, fills it, uploads it and agrees they may use the details. Prefer ID-only lists (no names). | G-02, G-04, G-06 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/pack/zc-flow.js | List of IDs (or names and mobiles) kept on the human's side. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0016_people.sql | People listed with a count. | G-07, G-09, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/people.ts | Count on screen matches the file less the rows reported as skipped or invalid. | G-03, G-06 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/people.ts | Excel file refused: save as CSV or PDF. File too big: split it. Over cap: raise cap before payment or trim. | G-10, G-06 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.4 SUCCESS. | G-01, G-06 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S4.3; [B] -> S4.2; [C] -> S4.4. Anything else: restate these options (G-02). | G-02, G-06 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | I will upload the list | Guide the upload; then read the count only | S4.3 | Yes |
| [B] | Use an earlier list | Go to reuse | S4.2 | Yes |
| [C] | Add later | Nothing | S4.4 | Yes |

```text
[Corporate Games] - Step 16 of 47 - Guest list
Role: Organizer / Host
Progress: [15 done, 31 to go]  (Previous: S3.3 | Current: S4.1 | Next: S4.3)

What is happening right now:
Add the people who may play. You upload it; your assistant does not see it.

Current Details (Summary):
- List: [not added / n people]
- Details kept: ID only
- Status: Ready

Choose ONE option to continue:
  [A] I will upload the list (Recommended default)
  [B] Use an earlier list
  [C] Add later
```

### S4.2 - Reuse an earlier game's list [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the screen control. Lucky Draw: route exists, no button.

Missing piece: Lucky Draw reuse button: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Copy people from an earlier game while that list still exists. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0016_people.sql | Screen: console step 6. Route/API: POST /api/z/{id}/reuse {from}. Table: participant, seat. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Only while the earlier list exists (deleted within 24 hours of that game ending). | G-08 |
| 4 | Why | corporate-home/privacy.html | Saves retyping for a repeat event. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Pick the earlier game by code and date. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Source game id. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0016_people.sql | People copied. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Response ok with copied count. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | 410 gone: upload again. 409 smaller cap: raise the cap or upload a shorter list. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S4.1 offered; S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S4.3; [B] -> S4.1; [C] -> S4.4. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Copy the list | POST /api/z/{id}/reuse | S4.3 | Yes |
| [B] | Upload instead | Go to upload | S4.1 | Yes |
| [C] | Skip | Nothing | S4.4 | Yes |

```text
[Corporate Games] - Step 17 of 47 - Reuse list
Role: Organizer / Host
Progress: [16 done, 30 to go]  (Previous: S4.1 | Current: S4.2 | Next: S4.3)

What is happening right now:
Bring the same people from your last game.

Current Details (Summary):
- From game: [id]
- To game: [id]
- Status: Ready

Choose ONE option to continue:
  [A] Copy the list (Recommended default)
  [B] Upload instead
  [C] Skip
```

### S4.3 - Approve people who asked to join

Role: Organizer / Host. Games: Lucky Draw screen code is corporate-luckydraw/apps/web/public/zc.js (it has no pack folder).

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/people.ts | Approve or decline join requests. A request lapses after 30 minutes. | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/pack/zc-flow.js ; corporate-tambola/apps/edge/src/people.ts ; corporate-tambola/apps/edge/migrations/0016_people.sql | Screen: console waiting list. Route/API: GET /api/z/{id}/waiting ; POST /api/z/{id}/waiting/{wid} ; POST /api/z/{id}/waiting/all. Table: waiting, seat. | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/people.ts | Whenever requests are waiting. | G-08, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | Only the organizer side decides who is in; guests never see other guests' details. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/pack/zc-flow.js | Human decides each request or all. The AI cannot read this list. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/pack/zc-flow.js | Decision per request. | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0016_people.sql | Person admitted or declined. | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/people.ts | Waiting count is zero. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/people.ts | Lapsed: ask the person to request again. Full: raise cap before payment. | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S4.1 SUCCESS or game published. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S4.4; [B] -> S4.3; [C] -> S4.4. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Approve all waiting | Human presses Confirm all | S4.4 | Yes |
| [B] | Decide one by one | Guide each row | S4.3 | Yes |
| [C] | Not now | Nothing | S4.4 | Yes |

```text
[Corporate Games] - Step 18 of 47 - Waiting list
Role: Organizer / Host
Progress: [17 done, 29 to go]  (Previous: S4.2 | Current: S4.3 | Next: S4.4)

What is happening right now:
Some people are asking to join.

Current Details (Summary):
- Waiting: [n]
- Status: Ready

Choose ONE option to continue:
  [A] Approve all waiting (Recommended default)
  [B] Decide one by one
  [C] Not now
```

### S4.4 - Run a rehearsal (optional)

Role: Organizer / Host. Games: All three; rehearsal migration numbers differ per repo (0029 Housie, 0030 Bingo and Lucky Draw).

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/rehearsal.ts | Start one of up to three practice runs; it is marked REHEARSAL on every screen. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/rehearsal.ts ; corporate-tambola/apps/edge/migrations/0029_rehearsal.sql | Screen: console Rehearsals cards. Route/API: GET /api/z/{id}/rehearsals ; POST /api/z/{id}/rehearsal ; POST /api/z/{id}/rehearsalclose. Table: engagement (rehearsal_of, run_no). | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/rehearsal.ts | Before the real game. | G-08 |
| 4 | Why | corporate-home/terms.html | The organizer learns the flow without risk. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human starts it from the card and shares the rehearsal link only with testers. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | None. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0029_rehearsal.sql | A rehearsal game. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/rehearsal.ts | Rehearsal card shows it as run. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/rehearsal.ts | No rehearsals left: go on to publish. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S5.1; [B] -> S5.1; [C] -> S4.1. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Skip rehearsal | Nothing | S5.1 | Yes |
| [B] | Start a rehearsal | Human presses the card | S5.1 | Yes |
| [C] | Go back | Nothing | S4.1 | Yes |

```text
[Corporate Games] - Step 19 of 47 - Rehearsal
Role: Organizer / Host
Progress: [18 done, 28 to go]  (Previous: S4.3 | Current: S4.4 | Next: S5.1)

What is happening right now:
You can practise before the real day.

Current Details (Summary):
- Rehearsals used: [n of 3]
- Status: Ready

Choose ONE option to continue:
  [A] Skip rehearsal (Recommended default)
  [B] Start a rehearsal
  [C] Go back
```

### S5.1 - Publish the game (final gate)

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | The organizer confirms e-mail and mobile number and presses Confirm and publish. The AI only hands over the console address. | G-01, G-04, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0021_consent.sql | Screen: console step 7, Check and publish. Route/API: POST /api/z/{id}/publish {email,phone,consent}. Table: kv (pub/, contact/), engagement.pack, entitlement, consent_log (K1). | G-03, G-04, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | After the read-back, before the start time. | G-08, G-04, G-12 |
| 4 | Why | corporate-home/terms.html | Publishing makes the game visible and starts the legal record. | G-05, G-04, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI shows S2.7 summary and the link {console}&do=publish. The human completes and presses. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Confirmed e-mail and mobile (typed by the human); start time in the future. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0021_consent.sql | Published game, share link, confirmation e-mail. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Summary state says published; shareUrl present. | G-03, G-04, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | start-pending or past time: fix at S2.1. Page out of date: reload. Never retry by script. | G-10, G-04, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.7 SUCCESS. | G-01, G-04, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S5.2; [B] -> S2.7; [C] -> S11.1. Anything else: restate these options (G-02). | G-02, G-04, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Open the publish screen; the human presses Confirm and publish; then GET summary | S5.2 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S2.7 | Yes |
| [C] | Cancel | Nothing; record the refusal | S11.1 | Yes |

```text
[Corporate Games] - Step 20 of 47 - Publish
Role: Organizer
Progress: [19 done, 27 to go]  (Previous: S4.4 | Current: S5.1 | Next: S5.2)

What is happening right now:
This makes your game live for your people.

Current Details (Summary):
- Start: [IST]
- People limit: [cap]
- Payment: [free / amount due]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S5.2 - Pay for the game (final gate)

Role: Organizer / Host / Co-host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-console/functions/_lib/pay-core.ts | Show the amount; the human pays in the console with Moneypenny Credits, or sends a payment link to the finance person. Free and demo games skip. | G-01, G-04, G-12 |
| 2 | Where | corporate-console/public/screens/pay.js ; corporate-console/functions/_lib/pay-core.ts ; corporate-console/migrations/0004_game_pay.sql | Screen: console step 8, Pay; console #/pay. Route/API: GET /pay/quote ; POST /pay/pay or /pay/buy ; /pay/confirm ; /pay/link ; /pay/check. Table: pay_order (console); payment, invoice, entitlement (game). | G-03, G-04, G-12 |
| 3 | When | corporate-console/functions/_lib/pay-core.ts | Any time before the guest data is auto-deleted; a paid late game starts 2 minutes after confirmation. | G-08, G-04, G-12 |
| 4 | Why | corporate-home/terms.html | A real game does not begin until paid. | G-05, G-04, G-12 |
| 5 | How | corporate-console/public/screens/pay.js | The AI never pays, never enters card, UPI or bank data. It reads payUrl and payAmount from the summary and shows them. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-console/public/screens/pay.js | Human's payment choice. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-console/migrations/0004_game_pay.sql | Game marked paid; invoice e-mailed. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-console/functions/_lib/pay-core.ts | Summary shows paid. | G-03, G-04, G-12 |
| 9 | Failure parameter | corporate-console/functions/_lib/pay-core.ts | Confirming: wait and use /pay/check; never start a second payment. Failure: show the console's own message. | G-10, G-04, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01, G-04, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S5.3; [B] -> S2.2; [C] -> S8.1. Anything else: restate these options (G-02). | G-02, G-04, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Open the pay screen; the human pays; then GET summary | S5.3 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S2.2 | Yes |
| [C] | Cancel | Nothing; record the refusal | S8.1 | Yes |

```text
[Corporate Games] - Step 21 of 47 - Pay
Role: Organizer / Host / Co-host
Progress: [20 done, 26 to go]  (Previous: S5.1 | Current: S5.2 | Next: S5.3)

What is happening right now:
Payment switches your game on. There are no refunds; a cancelled paid game becomes credit.

Current Details (Summary):
- Amount: [payAmount]
- Pay by: before the start
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S5.3 - Send the game link to participants (bulk send gate)

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Share the common game link by the company's own WhatsApp or e-mail. The platform does not bulk-send it for the organizer. | G-01, G-04, G-06 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; none (nothing stored) | Screen: console step 6/dashboard: Copy link. Route/API: link z.html?e={id} (short form /j/{code}). Table: none. | G-03, G-04, G-06 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | After publishing (and ideally after payment). | G-08, G-04, G-06 |
| 4 | Why | corporate-home/terms.html | People cannot play without the link; a mass message cannot be taken back. | G-05, G-04, G-06 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI drafts the message with the date, time IST and link. The human sends it from their own account. | G-02, G-04, G-06 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Audience and channel. | G-05, G-06, G-04 |
| 7 | Output if successful | none (nothing stored) | Message sent by the human; link opened by testers. | G-07, G-09, G-04, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Human confirms sent. | G-03, G-04, G-06 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Wrong link or time: correct it and send one correction. | G-10, G-04, G-06 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01, G-04, G-06 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S5.4; [B] -> S2.7; [C] -> S5.4. Anything else: restate these options (G-02). | G-02, G-04, G-06 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | AI shows the final text; the human sends it | S5.4 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S2.7 | Yes |
| [C] | Cancel | Nothing; record the refusal | S5.4 | Yes |

```text
[Corporate Games] - Step 22 of 47 - Share link
Role: Organizer / Host
Progress: [21 done, 25 to go]  (Previous: S5.2 | Current: S5.3 | Next: S5.4)

What is happening right now:
Your invitation is ready. You send it from your own e-mail or WhatsApp.

Current Details (Summary):
- Link: [shareUrl]
- Start: [IST]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S5.4 - Change settings before the start [TO BE CREATED]

Role: Organizer / Host. Games: The change list route and panel exist in Housie only.

Missing piece: GET /api/z/{id}/changes for Bingo and Lucky Draw: [TO BE CREATED] in their apps/edge/src/worker.ts. There, confirm the change with GET summary.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Change time, cap, tickets, prizes or breaks before the first number. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console steps 1-4. Route/API: PATCH /api/z/{id}/settings ; GET /api/z/{id}/changes. Table: engagement; change log. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Only before the start (a manual-start game: until Start is pressed). | G-08 |
| 4 | Why | corporate-home/terms.html | Plans move; each change is recorded with who and when. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Change one thing, then read back. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | The single setting to change. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Saved change, listed under What changed. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Summary shows the new value. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Already started: no change is possible. Pack too small: make a new game like this one. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.1; [B] -> S2.7; [C] -> S8.1. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | No changes | Nothing | S6.1 | Yes |
| [B] | Change one setting | PATCH that setting only | S2.7 | Yes |
| [C] | Cancel the game | Go to cancel | S8.1 | Yes |

```text
[Corporate Games] - Step 23 of 47 - Late changes
Role: Organizer / Host
Progress: [22 done, 24 to go]  (Previous: S5.3 | Current: S5.4 | Next: S6.1)

What is happening right now:
Anything to change before the day?

Current Details (Summary):
- Start: [IST]
- Cap: [n]
- Status: Ready

Choose ONE option to continue:
  [A] No changes (Recommended default)
  [B] Change one setting
  [C] Cancel the game
```

### S6.1 - Pre-game check and number screen

Role: Organizer / Host. Games: big.html exists for Housie and Bingo; Lucky Draw shows the draw on its own pages. Presence and check-in counts are Housie features.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Confirm link shared, payment and prizes; open the number screen for the room. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console step 9, Game day; big.html (Lucky Draw: draw screen). Route/API: GET /api/z/{id}/summary ; GET /api/z/{id}/checkins ; GET /api/z/{id}/presence ; /big.html?e={id}. Table: engagement, seat, presence. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | About 15 minutes before the start (IST). | G-08 |
| 4 | Why | corporate-home/terms.html | Avoids a failed start in front of everyone. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Read paid state, head-count and checked-in count (counts only). The human opens the number screen on the room display. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Game id. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Ready list all required items ticked. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Paid or free, prizes chosen, link shared. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Payment pending: S5.2. Nobody checked in: re-share the link (S5.3). | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS; S5.2 SUCCESS or free game. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.2; [B] -> S5.4; [C] -> S8.1. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | All ready | Record ready | S6.2 | Yes |
| [B] | Fix something | Go to the missing item | S5.4 | Yes |
| [C] | Cancel the game | Go to cancel | S8.1 | Yes |

```text
[Corporate Games] - Step 24 of 47 - Ready check
Role: Organizer / Host
Progress: [23 done, 23 to go]  (Previous: S5.4 | Current: S6.1 | Next: S6.2)

What is happening right now:
Quick check before the game.

Current Details (Summary):
- Paid: [yes/free]
- Checked in: [n]
- Number screen: [open]
- Status: Ready

Choose ONE option to continue:
  [A] All ready (Recommended default)
  [B] Fix something
  [C] Cancel the game
```

### S6.2 - Start the game or the draw (final gate)

Role: Organizer / Host. Games: Lucky Draw code: corporate-luckydraw/apps/edge/src/draw.ts.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Automatic games start by themselves at the set time. Manual games: the human presses Start the game. Lucky Draw: automatic draw, or manual draw press that closes the entry list. | G-01, G-04, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Start the game. Route/API: Housie/Bingo: signed message to POST /api/z/{id}/control (Bingo also startgame and next) ; Lucky Draw: POST /api/z/{id}/drawnow. Table: kv control file; draw.freeze_ms, result. | G-03, G-04, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Not before the scheduled time. | G-08, G-04, G-12 |
| 4 | Why | corporate-home/terms.html | A start or a draw cannot be taken back. | G-05, G-04, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human presses in their own browser (their device holds the signing key). The AI may not. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Organizer or Host signed in on the device. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Numbers begin, or winners are drawn from a public random value. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Dashboard shows started, or draw result shown. | G-03, G-04, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Before time: wait. Phones not updating: reload the console; do not press twice. | G-10, G-04, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.1 SUCCESS. | G-01, G-04, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.3; [B] -> S6.1; [C] -> S8.1. Anything else: restate these options (G-02). | G-02, G-04, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human presses Start; AI then reads summary/results only | S6.3 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S6.1 | Yes |
| [C] | Cancel | Nothing; record the refusal | S8.1 | Yes |

```text
[Corporate Games] - Step 25 of 47 - Start
Role: Organizer / Host
Progress: [24 done, 22 to go]  (Previous: S6.1 | Current: S6.2 | Next: S6.3)

What is happening right now:
Once started, the game cannot be undone.

Current Details (Summary):
- Start time: [IST]
- Mode: [automatic / you press Start]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S6.3 - Send a message to all phones (bulk gate) [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the box. Lucky Draw: route exists, no box.

Missing piece: Lucky Draw message box: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Send one message of up to 160 characters to every phone and the number screen. | G-01, G-04, G-06 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Message to everyone. Route/API: POST /api/z/{id}/announce {text}. Table: kv ann/{eid}. | G-03, G-04, G-06 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | During or before the game; at least 5 seconds apart. | G-08, G-04, G-06 |
| 4 | Why | corporate-home/terms.html | Everyone hears the same instruction. | G-05, G-04, G-06 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI drafts, human approves, AI (AI link) or human sends. Never include a name, number or ticket detail of a person. | G-02, G-04, G-06 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Message text. | G-05, G-06, G-04 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Message visible within about a minute. | G-07, G-09, G-04, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Response ok with sent. | G-03, G-04, G-06 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Draft game: publish first. Over 160: shorten. reachesPhones false: open the console once, resend. | G-10, G-04, G-06 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01, G-04, G-06 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.4; [B] -> S6.3; [C] -> S6.4. Anything else: restate these options (G-02). | G-02, G-04, G-06 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | POST /api/z/{id}/announce | S6.4 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S6.3 | Yes |
| [C] | Cancel | Nothing; record the refusal | S6.4 | Yes |

```text
[Corporate Games] - Step 26 of 47 - Announce
Role: Organizer / Host
Progress: [25 done, 21 to go]  (Previous: S6.2 | Current: S6.3 | Next: S6.4)

What is happening right now:
Your message will appear on every phone.

Current Details (Summary):
- Text: [message]
- Length: [n of 160]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S6.4 - Pause, resume or extend

Role: Organizer / Host. Games: Lucky Draw shows Pause and Resume for the draw clock.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Pause and resume a running game. The AI may only file a request; the human approves on their device. | G-01, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Controls. Route/API: POST /api/z/{id}/control/request {action,note} ; signed POST /api/z/{id}/control. Table: ctl_request; kv control file. | G-03, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | While the game runs. | G-08, G-12 |
| 4 | Why | corporate-home/terms.html | Handles interruptions fairly: all phones stop together. | G-05, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI asks with control/request; human presses Pause, Resume or Add 30 more minutes. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Reason (short, no personal data). | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Game paused or resumed; logged. | G-07, G-09, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | What changed lists the action. | G-03, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Pause not available on very large games: announce instead (S6.3). | G-10, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.2 SUCCESS. | G-01, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.5; [B] -> S6.4; [C] -> S6.6. Anything else: restate these options (G-02). | G-02, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Keep playing | Nothing | S6.5 | Yes |
| [B] | Pause or resume | File the request; human presses | S6.4 | Yes |
| [C] | End the game | Go to end gate | S6.6 | Yes |

```text
[Corporate Games] - Step 27 of 47 - Pause
Role: Organizer / Host
Progress: [26 done, 20 to go]  (Previous: S6.3 | Current: S6.4 | Next: S6.5)

What is happening right now:
Do you need a break?

Current Details (Summary):
- State: [running / paused]
- Status: Ready

Choose ONE option to continue:
  [A] Keep playing (Recommended default)
  [B] Pause or resume
  [C] End the game
```

### S6.5 - Help a participant move to a new phone

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Release one ticket so the same person can open it on another phone. | G-01, G-06 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0002_seat.sql | Screen: console Change of phone / Move to this phone. Route/API: POST /api/z/{id}/unbind {seat} (AI) or {empId\|phone} (human). Table: seat.dev. | G-03, G-06 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | On request during the event. | G-08, G-06 |
| 4 | Why | corporate-home/terms.html | A participant who lost their phone can still play. | G-05, G-06 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI uses the ticket number only. Human may use ID or mobile. | G-02, G-04, G-06 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Ticket number. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0002_seat.sql | The next phone that opens keeps the ticket. | G-07, G-09, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Response ok. | G-03, G-06 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | 404: check the ticket number. Never guess a number. | G-10, G-06 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01, G-06 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S6.7; [B] -> S6.7; [C] -> S6.4. Anything else: restate these options (G-02). | G-02, G-06 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Release this ticket | POST unbind with seat | S6.7 | Yes |
| [B] | No one needs it | Nothing | S6.7 | Yes |
| [C] | Go back | Nothing | S6.4 | Yes |

```text
[Corporate Games] - Step 28 of 47 - New phone
Role: Organizer / Host
Progress: [27 done, 19 to go]  (Previous: S6.4 | Current: S6.5 | Next: S6.7)

What is happening right now:
Someone changed phones; we can free their ticket.

Current Details (Summary):
- Ticket number: [seat]
- Status: Ready

Choose ONE option to continue:
  [A] Release this ticket (Recommended default)
  [B] No one needs it
  [C] Go back
```

### S6.6 - End the game for everyone (final gate)

Role: Organizer / Host. Games: Housie and Bingo. Lucky Draw ends by its draw.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Stop the game early. | G-01, G-04, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Controls: End the game. Route/API: signed POST /api/z/{id}/control (action stop). Table: kv control file; change log. | G-03, G-04, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Only while running. | G-08, G-04, G-12 |
| 4 | Why | corporate-home/terms.html | Used when the event must finish; it cannot be undone. | G-05, G-04, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human presses and confirms. The AI may only file a stop request. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Human confirmation. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | All phones stop at the same number; report starts a few minutes later. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Game shows as over. | G-03, G-04, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | If the press fails: reload console and check state before pressing again. | G-10, G-04, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.2 SUCCESS. | G-01, G-04, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.1; [B] -> S6.4; [C] -> S6.4. Anything else: restate these options (G-02). | G-02, G-04, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human confirms End the game | S7.1 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S6.4 | Yes |
| [C] | Cancel | Nothing; record the refusal | S6.4 | Yes |

```text
[Corporate Games] - Step 29 of 47 - End game
Role: Organizer / Host
Progress: [28 done, 18 to go]  (Previous: S6.5 | Current: S6.6 | Next: S7.1)

What is happening right now:
This ends the game on every phone. It cannot be undone.

Current Details (Summary):
- State: running
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S6.7 - Watch claims, results and winners

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/winners.ts | Read claims and winners. Nobody can choose or change a winner in current games; the software decides. | G-01, G-06, G-09 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/winners.ts ; corporate-tambola/apps/edge/migrations/0005_winners.sql | Screen: console Rewards / Result. Route/API: GET /api/z/{id}/claims ; GET /api/z/{id}/results ; GET /api/z/{id}/prizes ; GET /api/z/{id}/gamelog ; Lucky Draw GET /api/z/{id}/draw. Table: claim, settled, winner, prize, draw. | G-03, G-06, G-09 |
| 3 | When | corporate-tambola/apps/edge/src/winners.ts | During and just after the game. | G-08, G-06, G-09 |
| 4 | Why | corporate-home/terms.html | Fairness and a clear answer to participants. | G-05, G-06, G-09 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Report ticket numbers only. Names appear only in the organizer's console. | G-02, G-04, G-06, G-09 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Game id. | G-05, G-06, G-09 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0005_winners.sql | List of prizes with winning ticket numbers. | G-07, G-09, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/winners.ts | Matches the number screen. | G-03, G-06, G-09 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/winners.ts | Nothing yet: wait; results need several phones to agree. | G-10, G-06, G-09 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.2 SUCCESS. | G-01, G-06, G-09 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.1; [B] -> S6.7; [C] -> S6.4. Anything else: restate these options (G-02). | G-02, G-06, G-09 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Game over, go to prizes | Read prizes | S7.1 | Yes |
| [B] | Keep watching | Read again | S6.7 | Yes |
| [C] | Pause or end | Go to controls | S6.4 | Yes |

```text
[Corporate Games] - Step 30 of 47 - Watch winners
Role: Organizer / Host
Progress: [29 done, 17 to go]  (Previous: S6.6 | Current: S6.7 | Next: S7.1)

What is happening right now:
Here are the winning tickets so far.

Current Details (Summary):
- Prizes won: [n of total]
- Tickets: [numbers]
- Status: Ready

Choose ONE option to continue:
  [A] Game over, go to prizes (Recommended default)
  [B] Keep watching
  [C] Pause or end
```

### S7.1 - Mark prizes as handed over [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the control. Lucky Draw: route is shared, no tick box.

Missing piece: Lucky Draw handed-over control: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/winners.ts | Tick each prize once the winner has it. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/winners.ts ; corporate-tambola/apps/edge/migrations/0005_winners.sql | Screen: console Prizes handed over. Route/API: POST /api/z/{id}/prizegiven {round,pattern,ordinal,seat,given}. Table: prize. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/winners.ts | After the game, within the record period. | G-08 |
| 4 | Why | corporate-home/terms.html | Proof for the company of who received what. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Tick one by one. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Seat and prize. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0005_winners.sql | Prize marked with date. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/winners.ts | Prize list shows given. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/winners.ts | Refused: refresh the list and retry once. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.7 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.2; [B] -> S7.2; [C] -> S6.7. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Mark as given | POST prizegiven | S7.2 | Yes |
| [B] | Do it later | Nothing | S7.2 | Yes |
| [C] | Back to winners | Nothing | S6.7 | Yes |

```text
[Corporate Games] - Step 31 of 47 - Prizes given
Role: Organizer / Host
Progress: [30 done, 16 to go]  (Previous: S6.7 | Current: S7.1 | Next: S7.2)

What is happening right now:
Record who has received their prize.

Current Details (Summary):
- Pending: [n]
- Status: Ready

Choose ONE option to continue:
  [A] Mark as given (Recommended default)
  [B] Do it later
  [C] Back to winners
```

### S7.2 - Open the report and save the final PDF

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/lifecycle.ts | Open the report link and save the PDF. It is laid out on the organizer's own device. The link closes 19 hours after the game ends. | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/report.js ; corporate-tambola/apps/edge/src/lifecycle.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: report.html from the e-mail, or Open the report now. Route/API: GET /api/z/{id}/reportlink ; GET /api/report/{id}?k=...&part=base\|people. Table: life.report_ms; kv rpt/, rptc/. | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/lifecycle.ts | Report is prepared a few minutes after the end. Save before the deadline shown (IST). | G-08, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | After the deletion the report cannot be rebuilt. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/report.js | Human opens and presses Save. The AI only says whether it is ready; it never gets the address. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/report.js | Game id. | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | PDF file(s) on the organizer's device (large games: several parts). | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/lifecycle.ts | Human confirms the file opens. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/lifecycle.ts | Not ready: wait a few minutes. Link closed: winners and game log remain; say so plainly. | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.7 SUCCESS. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.4; [B] -> S7.2; [C] -> S7.3. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | I saved the PDF | Record confirmation | S7.4 | Yes |
| [B] | Report not ready, check again | GET reportlink (ready flag) | S7.2 | Yes |
| [C] | Replace a shared link | Go to replace | S7.3 | Yes |

```text
[Corporate Games] - Step 32 of 47 - Final PDF
Role: Organizer / Host
Progress: [31 done, 15 to go]  (Previous: S7.1 | Current: S7.2 | Next: S7.4)

What is happening right now:
Your report is ready to save. Keep it private: it lists your participants.

Current Details (Summary):
- Ready: [yes/no]
- Save before: [IST]
- Status: Ready

Choose ONE option to continue:
  [A] I saved the PDF (Recommended default)
  [B] Report not ready, check again
  [C] Replace a shared link
```

### S7.3 - Replace the report link (gate)

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Stop the old report link and make a new one. | G-01, G-04, G-06 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console New report link. Route/API: POST /api/z/{id}/reportlink. Table: kv rptsalt/. | G-03, G-04, G-06 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | If the link was lost or shared by mistake. | G-08, G-04, G-06 |
| 4 | Why | corporate-home/terms.html | Limits who can read participant details. | G-05, G-04, G-06 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human confirms; share only with a Host. | G-02, G-04, G-06 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Confirmation. | G-05, G-06, G-04 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Old link dead, new link works. | G-07, G-09, G-04, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Old link answers not valid. | G-03, G-04, G-06 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Busy: retry once later. | G-10, G-04, G-06 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S7.2 offered. | G-01, G-04, G-06 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.2; [B] -> S7.2; [C] -> S7.4. Anything else: restate these options (G-02). | G-02, G-04, G-06 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | POST /api/z/{id}/reportlink | S7.2 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S7.2 | Yes |
| [C] | Cancel | Nothing; record the refusal | S7.4 | Yes |

```text
[Corporate Games] - Step 33 of 47 - New report link
Role: Organizer / Host
Progress: [32 done, 14 to go]  (Previous: S7.2 | Current: S7.3 | Next: S7.2)

What is happening right now:
The old report link will stop working.

Current Details (Summary):
- Game: [id]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S7.4 - View the activity and audit log [TO BE CREATED]

Role: Organizer / Host. Games: Housie has all four. Bingo lacks the What changed route and panel. Lucky Draw lacks that route and has none of these panels on screen.

Missing piece: Bingo and Lucky Draw change-list route (apps/edge/src/worker.ts) and panel, and the other Lucky Draw activity panels (apps/web/public/zc.js): [TO BE CREATED].

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/gamelog.ts | Show what changed, the game log and every AI call. The full internal security log is for the platform owner only. | G-01, G-06, G-09 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/gamelog.ts ; corporate-tambola/apps/edge/migrations/0005_winners.sql | Screen: console What changed, Game log, Show the AI activity log. Route/API: GET /api/z/{id}/changes ; GET /api/z/{id}/gamelog ; GET /api/org/ai/audit ; GET /api/z/{id}/people/log. Table: change log, kv glog/, ai_audit. | G-03, G-06, G-09 |
| 3 | When | corporate-tambola/apps/edge/src/gamelog.ts | After the game, or when a question arises. | G-08, G-06, G-09 |
| 4 | Why | corporate-home/terms.html | Accountability and dispute handling. | G-05, G-06, G-09 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Read and summarise in plain words; tickets by number. | G-02, G-04, G-06, G-09 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Game id. | G-05, G-06, G-09 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0005_winners.sql | Readable activity list. | G-07, G-09, G-06 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/gamelog.ts | Entries shown with times (IST). | G-03, G-06, G-09 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/gamelog.ts | Empty: say nothing is recorded; do not invent. | G-10, G-06, G-09 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01, G-06, G-09 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.5; [B] -> S7.4; [C] -> S7.2. Anything else: restate these options (G-02). | G-02, G-06, G-09 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Done reviewing | Nothing | S7.5 | Yes |
| [B] | Show the AI calls | GET /api/org/ai/audit | S7.4 | Yes |
| [C] | Back to report | Nothing | S7.2 | Yes |

```text
[Corporate Games] - Step 34 of 47 - Activity log
Role: Organizer / Host
Progress: [33 done, 13 to go]  (Previous: S7.3 | Current: S7.4 | Next: S7.5)

What is happening right now:
Here is who did what.

Current Details (Summary):
- Changes: [n]
- AI calls: [n]
- Status: Ready

Choose ONE option to continue:
  [A] Done reviewing (Recommended default)
  [B] Show the AI calls
  [C] Back to report
```

### S7.5 - Export the AI operator approval log [TO BE CREATED]

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

Missing piece: Operator log table, route and panel do not exist. Recommended: the migration above, a route in apps/edge/src/operator-log.ts and a panel in apps/web/public/zc.js, in each game repo.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Give the organizer the list of every approval: who, UTC and IST time, device/network context, option chosen. | G-01, G-06, G-09 |
| 2 | Where | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) ; [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) ; [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Screen: [TO BE CREATED] operator panel. Route/API: [TO BE CREATED] GET /api/z/{id}/operatorlog. Table: [TO BE CREATED] ai_operator_log. | G-03, G-06, G-09 |
| 3 | When | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | At close of the event. | G-08, G-06, G-09 |
| 4 | Why | corporate-home/privacy.html | The brief requires act-on-behalf to be provable. | G-05, G-06, G-09 |
| 5 | How | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Until built, the AI prints its own chat record of approvals and says it is not a system record. | G-02, G-04, G-06, G-09 |
| 6 | Inputs needed | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Game id. | G-05, G-06, G-09 |
| 7 | Output if successful | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Approval list. | G-07, G-09, G-06 |
| 8 | Success parameter | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Every executed step has one row. | G-03, G-06, G-09 |
| 9 | Failure parameter | [TO BE CREATED] corporate-tambola/apps/edge/migrations/0036_ai_operator_log.sql (table ai_operator_log) | Missing rows: mark them unrecorded; never reconstruct. | G-10, G-06, G-09 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S7.4 SUCCESS. | G-01, G-06, G-09 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S7.6; [B] -> S7.6; [C] -> S7.4. Anything else: restate these options (G-02). | G-02, G-06, G-09 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Show the approval list | Print the chat record | S7.6 | Yes |
| [B] | Skip | Nothing | S7.6 | Yes |
| [C] | Back | Nothing | S7.4 | Yes |

```text
[Corporate Games] - Step 35 of 47 - Operator log
Role: Organizer / Host
Progress: [34 done, 12 to go]  (Previous: S7.4 | Current: S7.5 | Next: S7.6)

What is happening right now:
A record of what you approved.

Current Details (Summary):
- Approvals this session: [n]
- System log: not yet built
- Status: Ready

Choose ONE option to continue:
  [A] Show the approval list (Recommended default)
  [B] Skip
  [C] Back
```

### S7.6 - Create a new game like this one

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/clone.ts | Copy the settings into a new draft (people are not kept after deletion). | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/clone.ts ; corporate-tambola/apps/edge/migrations/0018_credit_retention_clone.sql | Screen: console Create a new game like this one. Route/API: POST /api/z/{id}/clone {startRound,...}. Table: engagement. | G-03 |
| 3 | When | corporate-tambola/apps/edge/src/clone.ts | After the game. | G-08 |
| 4 | Why | corporate-home/terms.html | Repeat events take minutes. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human presses Create the new game after picking a date. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | New date and time. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0018_credit_retention_clone.sql | New draft. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/clone.ts | New game appears in My games. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/clone.ts | Draft limit reached: S8.3. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.7 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S9.1; [B] -> S2.7; [C] -> S10.3. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Not now | Nothing | S9.1 | Yes |
| [B] | Create a copy | Human presses; AI reads back | S2.7 | Yes |
| [C] | Delete data first | Go to deletion | S10.3 | Yes |

```text
[Corporate Games] - Step 36 of 47 - Play again
Role: Organizer / Host
Progress: [35 done, 11 to go]  (Previous: S7.5 | Current: S7.6 | Next: S9.1)

What is happening right now:
Want to run it again?

Current Details (Summary):
- Copy from: [id]
- Status: Ready

Choose ONE option to continue:
  [A] Not now (Recommended default)
  [B] Create a copy
  [C] Delete data first
```

### S8.1 - Cancel a game (triple confirmation gate) [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the screen. Lucky Draw: routes exist, no button.

Missing piece: Lucky Draw cancel screen: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/cancel.ts | Cancel before the start. A paid amount becomes credit for 365 days from the payment; there is no refund. | G-01, G-04, G-07, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/cancel.ts ; corporate-tambola/apps/edge/migrations/0015_cancel_refund.sql | Screen: console Cancel this game. Route/API: GET /api/z/{id}/cancel-preview ; POST /api/z/{id}/cancel {confirmations:3}. Table: engagement.cancelled_ms; payment, credit records. | G-03, G-04, G-07, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/cancel.ts | Unpaid: any time. Paid: only before the start. | G-08, G-04, G-07, G-12 |
| 4 | Why | corporate-home/terms.html | Tells participants and protects the money record. | G-05, G-04, G-07, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI reads the preview aloud; the human confirms three times on screen. AI never cancels. | G-02, G-04, G-07, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Preview figures; three human confirmations. | G-05, G-06, G-04, G-07, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0015_cancel_refund.sql | Game cancelled, e-mails sent, helper keys for Co-hosts closed, guest data deleted 20 hours later. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/cancel.ts | Summary state says cancelled. | G-03, G-04, G-07, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/cancel.ts | After start of a paid game: cannot cancel; offer S6.6. | G-10, G-04, G-07, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01, G-04, G-07, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S8.2; [B] -> S5.4; [C] -> S6.1. Anything else: restate these options (G-02). | G-02, G-04, G-07, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human completes three confirmations | S8.2 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S5.4 | Yes |
| [C] | Cancel | Nothing; record the refusal | S6.1 | Yes |

```text
[Corporate Games] - Step 37 of 47 - Cancel game
Role: Organizer / Host
Progress: [36 done, 10 to go]  (Previous: S7.6 | Current: S8.1 | Next: S8.2)

What is happening right now:
Cancelling tells everyone the game is off.

Current Details (Summary):
- Paid: [yes/no]
- Credit: [amount, last day]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S8.2 - Move a cancelled paid game to a new date [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the screen. Lucky Draw: route exists, no button.

Missing piece: Lucky Draw move-date screen: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/cancel.ts | Reopen a cancelled paid game on a new date inside the credit window. | G-01, G-04, G-07 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/cancel.ts ; corporate-tambola/apps/edge/migrations/0015_cancel_refund.sql | Screen: console Move your game to this date. Route/API: POST /api/z/{id}/reopen {startRound}. Table: engagement; credit records. | G-03, G-04, G-07 |
| 3 | When | corporate-tambola/apps/edge/src/cancel.ts | Within 365 days of the payment. | G-08, G-04, G-07 |
| 4 | Why | corporate-home/terms.html | The organizer keeps what they paid. | G-05, G-04, G-07 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human picks the date and presses. | G-02, G-04, G-07 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | New date and time. | G-05, G-06, G-04, G-07 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0015_cancel_refund.sql | Game live again on the new date. | G-07, G-09, G-04 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/cancel.ts | Summary shows published/paid with the new start. | G-03, G-04, G-07 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/cancel.ts | Payment returned as Moneypenny Credits: create a new game and use the credits. | G-10, G-04, G-07 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S8.1 SUCCESS. | G-01, G-04, G-07 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S5.3; [B] -> S8.1; [C] -> S11.1. Anything else: restate these options (G-02). | G-02, G-04, G-07 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human presses Move; AI reads back | S5.3 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S8.1 | Yes |
| [C] | Cancel | Nothing; record the refusal | S11.1 | Yes |

```text
[Corporate Games] - Step 38 of 47 - New date
Role: Organizer / Host
Progress: [37 done, 9 to go]  (Previous: S8.1 | Current: S8.2 | Next: S5.3)

What is happening right now:
You can move your paid game to another day.

Current Details (Summary):
- New date: [IST]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S8.3 - Delete an unpublished draft (gate) [TO BE CREATED]

Role: Organizer. Games: Housie has the button. Bingo and Lucky Draw: route exists, no button.

Missing piece: Delete-draft button for Bingo and Lucky Draw: [TO BE CREATED] in their apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Remove a draft that is not published, paid, cancelled or started. | G-01, G-04, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Your games: Delete. Route/API: POST /api/z/{id}/discard. Table: all rows of that game. | G-03, G-04, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | When drafts pile up (limit 10); drafts are also forgotten after 30 days. | G-08, G-04, G-12 |
| 4 | Why | corporate-home/terms.html | Keeps only what is needed. | G-05, G-04, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human confirms. | G-02, G-04, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Draft chosen from history (deletable flag). | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Draft gone. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Not listed by /api/history. | G-03, G-04, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | not-a-draft: use S8.1. legal-hold: nothing is deleted; use the Contact page. | G-10, G-04, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S2.3 SUCCESS. | G-01, G-04, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S2.1; [B] -> S2.7; [C] -> S2.7. Anything else: restate these options (G-02). | G-02, G-04, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | POST /api/z/{id}/discard with the organizer's own sign-in | S2.1 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S2.7 | Yes |
| [C] | Cancel | Nothing; record the refusal | S2.7 | Yes |

```text
[Corporate Games] - Step 39 of 47 - Delete draft
Role: Organizer
Progress: [38 done, 8 to go]  (Previous: S8.2 | Current: S8.3 | Next: S2.1)

What is happening right now:
This removes the draft for good.

Current Details (Summary):
- Draft: [id, date]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S9.1 - Join Refer and earn (optional)

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/partners.ts | Offer the public referral programme. Enrolment needs a mobile number, e-mail, agreement and an e-mailed code. | G-01, G-12, G-07 |
| 2 | Where | corporate-tambola/apps/web/public/partner.js ; corporate-tambola/apps/edge/src/partners.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: partner.html. Route/API: POST /api/partner/enroll ; POST /api/partner/enroll/verify. Table: partner. | G-03, G-12, G-07 |
| 3 | When | corporate-tambola/apps/edge/src/partners.ts | After a good event; never required. | G-08, G-12, G-07 |
| 4 | Why | corporate-tambola/apps/web/public/partner-terms.html | Organizers who like the product may share it and earn under the published partner terms. | G-05, G-12, G-07 |
| 5 | How | corporate-tambola/apps/web/public/partner.js | Human reads partner-terms.html, types details, agrees and enters the code. The AI only explains; quote rates only as that page states them. | G-02, G-04, G-12, G-07 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/partner.js | Human's choice. | G-05, G-06, G-12, G-07 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Partner link and private partner key (shown once; the human keeps it). | G-07, G-09, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/partners.ts | Human confirms the link is saved. | G-03, G-12, G-07 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/partners.ts | Too many tries: try next day. Code expired: ask again. | G-10, G-12, G-07 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S7.2 SUCCESS or any time after S1.3. | G-01, G-12, G-07 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.1; [B] -> S9.2; [C] -> S9.1. Anything else: restate these options (G-02). | G-02, G-12, G-07 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | No thanks | Nothing | S10.1 | Yes |
| [B] | Open the sign-up page | Show the link; human enrols | S9.2 | Yes |
| [C] | Tell me the terms | Open partner-terms.html | S9.1 | Yes |

```text
[Corporate Games] - Step 40 of 47 - Refer and earn
Role: Organizer
Progress: [39 done, 7 to go]  (Previous: S8.3 | Current: S9.1 | Next: S10.1)

What is happening right now:
You can share a referral link if you wish.

Current Details (Summary):
- Joined: [no/yes]
- Status: Ready

Choose ONE option to continue:
  [A] No thanks (Recommended default)
  [B] Open the sign-up page
  [C] Tell me the terms
```

### S9.2 - Check referral sales

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/partners.ts | The partner signs in to see own sales (date, pack, amount; never who bought). | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/partner.js ; corporate-tambola/apps/edge/src/partners.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: partner.html. Route/API: /api/partner/signin ; /api/partner/signin/verify ; /api/partner/me. Table: partner, commission. | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/partners.ts | When asked. | G-08, G-06, G-12 |
| 4 | Why | corporate-tambola/apps/web/public/partner-terms.html | Transparency for the referrer without exposing buyers. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/partner.js | Human signs in with their code; AI reads totals shown. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/partner.js | Partner sign-in by the human. | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Totals on screen. | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/partners.ts | Page shows the list. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/partners.ts | Not signed in: resend code. | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S9.1 SUCCESS. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.1; [B] -> S9.2. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Done | Nothing | S10.1 | Yes |
| [B] | Show my sales | Human signs in | S9.2 | Yes |

```text
[Corporate Games] - Step 41 of 47 - My referrals
Role: Organizer
Progress: [40 done, 6 to go]  (Previous: S9.1 | Current: S9.2 | Next: S10.1)

What is happening right now:
Your referral sales.

Current Details (Summary):
- Sales: [n]
- Status: Ready

Choose ONE option to continue:
  [A] Done (Recommended default)
  [B] Show my sales
```

### S10.1 - Show what is held about one person [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the buttons. Lucky Draw: routes exist, no buttons.

Missing piece: Organizer's list of data requests (all games) and the Lucky Draw buttons: [TO BE CREATED] in apps/web/public/zc.js; lookup by ID only for ID games: [TO BE CREATED] in apps/edge/src/worker.ts.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | When a participant asks, look up their record by mobile number and show it to the organizer only. | G-01, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0023_data_request.sql | Screen: console Show what is held. Route/API: POST /api/z/{id}/person {phone} ; participant's own request: POST /api/z/{id}/datareq. Table: seat, participant, data_request. | G-03, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | On a participant's request; the promise on the request screen is within 7 days. | G-08, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | Participants' access right. | G-05, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human types the number on screen. The AI never receives it. Requests arrive by e-mail; a list inside the console is [TO BE CREATED]. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Mobile number (human only). ID-only games hold no mobile number: identify by ticket or ID in the console list. | G-05, G-06, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0023_data_request.sql | Ticket, name and role shown. | G-07, G-09, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Record shown or not-found. | G-03, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | 404: they did not join this game. | G-10, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S5.1 SUCCESS. | G-01, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.3; [B] -> S10.2; [C] -> S7.4. Anything else: restate these options (G-02). | G-02, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | No request to handle | Nothing | S10.3 | Yes |
| [B] | Look up a person | Human uses the screen | S10.2 | Yes |
| [C] | Back | Nothing | S7.4 | Yes |

```text
[Corporate Games] - Step 42 of 47 - One person
Role: Organizer / Host
Progress: [41 done, 5 to go]  (Previous: S9.2 | Current: S10.1 | Next: S10.3)

What is happening right now:
A participant asked about their data.

Current Details (Summary):
- Game: [id]
- Status: Ready

Choose ONE option to continue:
  [A] No request to handle (Recommended default)
  [B] Look up a person
  [C] Back
```

### S10.2 - Delete one person's data (final gate) [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the button. Lucky Draw: route exists, no button.

Missing piece: Lucky Draw delete-one button: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Delete that person's seat, name, claims and consent row; the prize record keeps no identity. | G-01, G-04, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0004_privacy.sql | Screen: console Delete their data. Route/API: POST /api/z/{id}/forget {phone}. Table: participant, seat, claim, bogey, consent_log, prize. | G-03, G-04, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Not while the game is running. | G-08, G-04, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | Participants' erasure right. | G-05, G-04, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human confirms on screen. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Person identified in S10.1. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0004_privacy.sql | Person removed. | G-07, G-09, G-04, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Response deleted true; S10.1 now says not joined. | G-03, G-04, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | 409 running: do it after the end. 423 legal hold: nothing deleted; use the Contact page. | G-10, G-04, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S10.1 SUCCESS. | G-01, G-04, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.3; [B] -> S10.1; [C] -> S10.3. Anything else: restate these options (G-02). | G-02, G-04, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human presses Delete their data | S10.3 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S10.1 | Yes |
| [C] | Cancel | Nothing; record the refusal | S10.3 | Yes |

```text
[Corporate Games] - Step 43 of 47 - Delete one
Role: Organizer / Host
Progress: [42 done, 4 to go]  (Previous: S10.1 | Current: S10.2 | Next: S10.3)

What is happening right now:
This removes this person's details for good.

Current Details (Summary):
- Person: [ticket]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S10.3 - Delete all participant data now (final gate) [TO BE CREATED]

Role: Organizer / Host. Games: Housie and Bingo have the button. Lucky Draw: route exists (corporate-luckydraw/apps/edge/src/worker.ts), no button.

Missing piece: Lucky Draw delete-all button: [TO BE CREATED] in corporate-luckydraw/apps/web/public/zc.js.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/lifecycle.ts | Delete every participant's name, number, seat and invite. Winners record and organizer details stay. | G-01, G-04, G-06, G-12 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/lifecycle.ts ; corporate-tambola/apps/edge/migrations/0004_privacy.sql | Screen: console step 10: Delete all participant data now. Route/API: POST /api/z/{id}/erase ; AI may only ask: POST /api/z/{id}/control/request {action:'erase'}. Table: participant, seat and related rows (erasePersonal). | G-03, G-04, G-06, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/lifecycle.ts | After the game (or before it starts). Save the PDF first (S7.2). | G-08, G-04, G-06, G-12 |
| 4 | Why | corporate-home/privacy.html | Data minimisation on demand; automatic deletion happens anyway within 24 hours. | G-05, G-04, G-06, G-12 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | AI files the request; the organizer is e-mailed and presses Confirm in the console. | G-02, G-04, G-06, G-12 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Human confirmation; PDF saved or declined. | G-05, G-06, G-04, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0004_privacy.sql | Count of records erased. | G-07, G-09, G-04, G-06, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/lifecycle.ts | Response ok with erased count. | G-03, G-04, G-06, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/lifecycle.ts | game-running: wait. legal-hold: nothing deleted. Lucky Draw also refuses once the entry list is frozen. | G-10, G-04, G-06, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S7.2 SUCCESS or PDF declined. | G-01, G-04, G-06, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.4; [B] -> S7.2; [C] -> S10.4. Anything else: restate these options (G-02). | G-02, G-04, G-06, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human confirms; AI never calls erase | S10.4 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S7.2 | Yes |
| [C] | Cancel | Nothing; record the refusal | S10.4 | Yes |

```text
[Corporate Games] - Step 44 of 47 - Delete all
Role: Organizer / Host
Progress: [43 done, 3 to go]  (Previous: S10.2 | Current: S10.3 | Next: S10.4)

What is happening right now:
This deletes all participants' details now. It cannot be undone.

Current Details (Summary):
- Records: [n]
- PDF saved: [yes/no]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S10.4 - Confirm the automatic deletion

Role: Organizer / Host. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/lifecycle.ts | Confirm that participant data was removed on schedule. | G-01 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/lifecycle.ts ; corporate-tambola/apps/edge/migrations/0004_privacy.sql | Screen: console step 10 and the data-deleted e-mail. Route/API: GET /api/z/{id}/life ; cron POST /api/lifecycle/tick (platform only). Table: life, shred, audit_cert. | G-03 |
| 3 | When | corporate-tambola/apps/cron/src/index.ts | 20 hours after the game ends (promised within 24). Winners record and team details: 365 days. Payment records: as law requires. | G-08 |
| 4 | Why | corporate-home/privacy.html | Lets the organizer answer participants honestly. | G-05 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Read the life status; do not call the tick. | G-02, G-04 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Game id. | G-05, G-06 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0004_privacy.sql | Status: purged, with date. | G-07, G-09 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/lifecycle.ts | Life shows the data deleted. | G-03 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/lifecycle.ts | Past 24 hours and not shown: tell the organizer to use the Contact page; do not claim deletion. | G-10 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S6.7 SUCCESS. | G-01 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S10.5; [B] -> S10.4; [C] -> S7.2. Anything else: restate these options (G-02). | G-02 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirmed | Record | S10.5 | Yes |
| [B] | Check later | GET life again | S10.4 | Yes |
| [C] | Back to report | Nothing | S7.2 | Yes |

```text
[Corporate Games] - Step 45 of 47 - Auto deletion
Role: Organizer / Host
Progress: [44 done, 2 to go]  (Previous: S10.3 | Current: S10.4 | Next: S10.5)

What is happening right now:
Your participants' details are removed on time.

Current Details (Summary):
- Deletion due: [IST]
- Done: [yes/no]
- Status: Ready

Choose ONE option to continue:
  [A] Confirmed (Recommended default)
  [B] Check later
  [C] Back to report
```

### S10.5 - Close the organizer account (final gate)

Role: Organizer. Games: Housie, Bingo and Lucky Draw use the same repo-relative paths in `corporate-tambola`, `corporate-bingo`, `corporate-luckydraw`.

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | Delete the account and every game. Unused credit ends. Payment and invoice records stay as the law requires. | G-01, G-04, G-07, G-12 |
| 2 | Where | corporate-console/public/screens/account.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-tambola/apps/edge/migrations/0001_init.sql | Screen: console Account: Close your account. Route/API: POST /api/org/close {confirm:true} ; /api/console/purge-email ; POST /auth/close. Table: organizer tables (game); session, console_email (console). | G-03, G-04, G-07, G-12 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | Only when no game is running. | G-08, G-04, G-07, G-12 |
| 4 | Why | corporate-home/privacy.html | The organizer's erasure right. | G-05, G-04, G-07, G-12 |
| 5 | How | corporate-console/public/screens/account.js | Human reads the warning and confirms. The AI never calls it. | G-02, G-04, G-07, G-12 |
| 6 | Inputs needed | corporate-console/public/screens/account.js | Human confirmation; reports saved. | G-05, G-06, G-04, G-07, G-12 |
| 7 | Output if successful | corporate-tambola/apps/edge/migrations/0001_init.sql | Account gone. | G-07, G-09, G-04, G-12 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | Sign-in no longer finds the account. | G-03, G-04, G-07, G-12 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | A game running: wait. legal hold: nothing deleted. Partial failure: report which game, use the Contact page. | G-10, G-04, G-07, G-12 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S10.4 SUCCESS or no games. | G-01, G-04, G-07, G-12 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S11.1; [B] -> S10.4; [C] -> S11.1. Anything else: restate these options (G-02). | G-02, G-04, G-07, G-12 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Confirm & Execute | Human confirms Close your account | S11.1 | No |
| [B] | Go Back & Edit | Nothing; reopen the previous screen | S10.4 | Yes |
| [C] | Cancel | Nothing; record the refusal | S11.1 | Yes |

```text
[Corporate Games] - Step 46 of 47 - Close account
Role: Organizer
Progress: [45 done, 1 to go]  (Previous: S10.4 | Current: S10.5 | Next: S11.1)

What is happening right now:
This removes your account and all your games. Credit is lost.

Current Details (Summary):
- Games: [n]
- Unused credit: [amount]
- Status: Needs Confirmation

Choose ONE option to continue:
  [A] Confirm & Execute
  [B] Go Back & Edit
  [C] Cancel
```

### S11.1 - Stop the AI link and sign out

Role: Organizer. Games: All three routes exist; the Stop button is in Housie and Bingo (Lucky Draw has no AI link button, see S1.5).

| # | Field | Filepath | Instructions | Guardrails |
|---|---|---|---|---|
| 1 | What to do | corporate-tambola/apps/edge/src/worker.ts | End the AI's access and, on shared computers, sign out. | G-01, G-13 |
| 2 | Where | corporate-tambola/apps/web/public/zc.js ; corporate-tambola/apps/edge/src/worker.ts ; corporate-console/migrations/0001_console.sql | Screen: console: Stop this link; Sign out. Route/API: POST /api/org/ai/revoke ; POST /auth/signout ; /api/console/signout. Table: organizer_key.revoked; session. | G-03, G-13 |
| 3 | When | corporate-tambola/apps/edge/src/worker.ts | At the end of every operating session. | G-08, G-13 |
| 4 | Why | corporate-home/terms.html | No access stays open longer than needed. | G-05, G-13 |
| 5 | How | corporate-tambola/apps/web/public/zc.js | Human presses Stop this link and Sign out. | G-02, G-04, G-13 |
| 6 | Inputs needed | corporate-tambola/apps/web/public/zc.js | Choice. | G-05, G-06, G-13 |
| 7 | Output if successful | corporate-console/migrations/0001_console.sql | AI link dead; session closed. | G-07, G-09, G-13 |
| 8 | Success parameter | corporate-tambola/apps/edge/src/worker.ts | A call with the old link is refused. | G-03, G-13 |
| 9 | Failure parameter | corporate-tambola/apps/edge/src/worker.ts | Not signed in: already closed. | G-10, G-13 |
| 10 | Previous steps done | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | S1.3 SUCCESS. | G-01, G-13 |
| 11 | Next steps | [TO BE CREATED] corporate-console/packages/operator/games-flow.json | [A] -> S1.1; [B] -> S1.4; [C] -> S2.7. Anything else: restate these options (G-02). | G-02, G-13 |

| Option Key | Label Shown to Human | What the AI Executes | Next Sub-Step ID | Reversible? |
|---|---|---|---|---|
| [A] | Stop the link and sign out | Human presses both; AI forgets the link | S1.1 | Yes |
| [B] | Keep the link for next time | Nothing | S1.4 | Yes |
| [C] | Back to my game | Nothing | S2.7 | Yes |

```text
[Corporate Games] - Step 47 of 47 - Finish
Role: Organizer
Progress: [46 done, 0 to go]  (Previous: S10.5 | Current: S11.1 | Next: S1.1)

What is happening right now:
Finished for now? Close the door behind us.

Current Details (Summary):
- AI link: active
- Status: Ready

Choose ONE option to continue:
  [A] Stop the link and sign out (Recommended default)
  [B] Keep the link for next time
  [C] Back to my game
```

## 6. Items to be created (summary)

1. Operator flow file and card runner (all steps).
2. `ai_operator_log` table, route and panel (G-09, S7.5).
3. Lucky Draw organizer screens for: AI work link, retire helper, reuse list, announcement, prizes handed over, activity panels, cancel, move date, delete draft, one-person lookup and deletion, delete all participant data. The server routes named in each sub-step already exist.
4. Bingo screens: delete draft, What changed panel. Bingo and Lucky Draw change-list route.
5. An organizer list of participant data requests, and lookup by ID for ID-only games.
