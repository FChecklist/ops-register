# UX and code review against the owner UX standard (23 Dec 2026)

Brief: `FChecklist/ops-register`, branch `ux/owner-standard-2026-12-23`, `governance/UX-STANDARD-2026-12-23.md` (rules R1 to R9, rows G1, G2, T1, D1, J1, S1, V1, SV1).
Mode: read-only. Nothing was committed, branched, deployed, written to a database, e-mailed or paid. No form was submitted on a live site.
Method: GitHub API (trees and raw contents) on each repo's default branch; a script counted input constructs in the user-facing sources; the main flow of each product was then read by hand.

Commits read (default branch, 23 Dec 2026):

| Repo | Default branch | Commit |
|---|---|---|
| corporate-tambola | master | 1c2d10e0bb |
| corporate-bingo | master | 31e2fbbd5b |
| corporate-luckydraw | feat/luckydraw-on-engine-2026-10-31 | 449cebfeaf |
| corporate-console | claude/master-console-complete-882589 | 2f3ddcf9c2 |
| townhall-records | townhall-items-2026-11-02 | d3d3444d90 |
| veridian-dpdp | main | 4b4411ee10 |
| projexa | main | 60423e99a2 |
| rajatsir-site | master | d35bfe5cc9 |
| startup-coach-site | master | e53cfc85b9 |
| vastu-draw | main | 34eacb0a9d |
| sumeet-vastu | main | d3d7d507ac |
| corporate-home | home-bar-qa | a3427830a8 |

Note: four repos have a feature branch set as the default branch (luckydraw, console, townhall, home). The review followed the instruction (default branch). Whether that branch is what is live was not checked.

How to read the numbers:
- "Total inputs" and "Free-text inputs" are a script count of input constructs in the source (`<input>`, `<select>`, `<textarea>`, and the same made in JavaScript or React). A row template that draws many rows counts once. Tap chips built as `<button role="radio">` are not in the count. Owner, partner and help-desk screens and older flows that are still in the repo are in the count. Free text = text, e-mail, phone, textarea. Number fields are listed apart.
- "Prefilled" is an estimate for the main flow only, made by reading the starting values in the code.
- "Taps to publish" is an estimate from the code for the shortest path, not a measured run.

---

## (a) Summary table

| # | Product (repo, row) | Total inputs (script) | Free-text inputs (script) | Prefilled, main flow (estimate) | Taps to publish (estimate) | Top 3 gaps |
|---|---|---|---|---|---|---|
| 1 | Housie (corporate-tambola, G1/G2) | 182 | 103 | about 64% (9 of 14 answers) | about 15 taps + 3 typed fields (budget, e-mail, mobile), after 2 taps in the console | No quick start (G1); date and time start empty; e-mail and mobile typed at publish |
| 2 | Bingo (corporate-bingo, G1/G2) | 124 | 81 | about 60% (6 of 10) | about 14 taps + 2 typed fields | No quick start and no budget field (G1); date and time start empty; e-mail and mobile typed at publish |
| 3 | Lucky Draw (corporate-luckydraw, G1/G2) | 64 | 47 | about 70% (7 of 10) | about 10 taps + 3 typed fields (name, prizes, mobile) | Prizes are a free-text box; draw name is free text with no default; chips and small buttons under 44 px |
| 4 | Games console (corporate-console, G1/G2) | 10 | 5 | 0% (0 of 1: no game ticked) | 2 taps (choose game, Continue), then the game's own steps | Game radio not prefilled; 7 steps in total before pay (R1); chips 28 px high |
| 5 | Townhall (townhall-records, T1) | 125 | 87 (+7 number) | about 53% (9 of 17) on the 5 start screens | about 6 taps + 6 typed fields to start; the agenda publish comes later in the Team Desk (not counted) | Only 2 of the 4 products can be chosen (T1, R3); many typed "reason" fields; society details all typed |
| 6 | DPDP (veridian-dpdp, D1) | 98 | 53 (+3 number) | partial, not measured | 2-step first-visit wizard: about 3 taps | Free text where a list would do (where kept, role, purpose, recipients); dropdowns start at "Choose..."; nominee relationship typed |
| 7 | Projexa (projexa, J1) | 667 | 314 (+71 number) | not measured (652 files) | New project: 1 tap (all 4 fields optional) | Vendor type and trade typed; drawing discipline typed; only 4 radio groups in the whole app against 314 text fields |
| 8 | Rajat Sir site (rajatsir-site, S1) | 18 (3 are hidden spam traps) | 13 (10 real) | 0% | Enquiry: 3 taps + 2 typed fields + e-mail code | Nothing prefilled; "What is your project about" typed; role radio and both dropdowns start empty |
| 9 | Startup Coach (startup-coach-site, S1) | 9 (1 hidden spam trap) | 5 (4 real) | about 12% (only the count) | 4 taps + 4 typed fields | 3 separate consent ticks; 4 typed fields before pay; laptop-first CSS order |
| 10 | Vastu Draw (vastu-draw, V1) | 49 | 11 (+8 number) | about 50% on step 1 | 10 steps: at least 11 taps plus the drawing | A laptop layout exists (rule says mobile only); tap targets 38 px and 30 px; pinch zoom of the page is switched off |
| 11 | Sumeet Vastu (sumeet-vastu, SV1) | 49 | 1 | about 60% (every radio group has a default) | 5 steps: about 12 taps plus the tracing | 6 confirm ticks start empty (by design); title row 36 px; wall length is typed |
| 12 | Games home (corporate-home, G1/G2) | 1 (language dropdown) | 0 | not applicable | 1 tap to the console | No gap against R2; game choice is by link cards and asked again in the console (R3, small); `.linkbtn` 24 px high |

---

## (b) Detailed gaps with evidence

File paths are in the named repo at the commit in the table above.

### 1. Housie (corporate-tambola)

Flow today: sign in at home, choose the game in the console, then five steps in `/zc.html?flow=new` (the default since 1.8.2, `apps/web/public/zc-mode.js:1`): 1 Date and time, 2 Who is this game for, 3 Tickets and prizes, 4 Brand and Breaks (optional), 5 Check and publish (`apps/web/public/pack/zc-flow.js:15-21`).

- H1 (G1, R1). No quick start. G1 asks for one screen with only tickets, budget and participants. Today those three answers sit on two different steps (size on step 2, `pack/zc-flow.js:529-532`; tickets and budget on step 3, `zc-flow-prizes.js:85-96`) and the organizer must also pass step 1 and step 5. An older one-page "Quick setup" form still exists in the previous screens but no link leads to it (`zc.js:20-21`, `zc.js:1679-1701`). OWNER DECISION NEEDED (OD-1).
- H2 (R4). Date and time are not prefilled: `form = { occ: "Team party", oname: "", date: "", time: "", zone: "Asia/Kolkata" }` (`pack/zc-flow.js:415`). Occasion and zone are prefilled. Lucky Draw already prefills a date three days ahead (corporate-luckydraw `apps/web/public/zc.js:104`). OWNER DECISION NEEDED (OD-3).
- H3 (R4). The time zone is fixed to India time at the start, not taken from the device (`pack/zc-flow.js:415`). Townhall already reads the browser zone (townhall-records `start.js:45`).
- H4 (R2). Time zone "Other" is a typed field ("Time zone name, for example Asia/Tokyo", `pack/zc-flow.js:449`). A full dropdown of zone names would do.
- H5 (R4). Budget starts empty (`zc-flow-prizes.js:11`, field at `zc-flow-prizes.js:96`). This is one of the three G1 answers, so typing it is allowed; noted only.
- H6 (R4). "Your email ID" and "Your mobile number" start empty at publish (`pack/zc-flow.js:711`, fields at `738-739`). The organizer has already signed in with an e-mail in the console (corporate-console `public/screens/signin.js:19`). OWNER DECISION NEEDED (OD-6).
- H7 (R2). Brand step: company name, break title and break link are typed (`pack/zc-flow.js:639`, `654-655`). The step is optional, and these cannot be a choice; noted only.
- H8 (R3). The 3-ticket choice is in the page but hidden "by owner order" (`zc-flow-prizes.js:86`). No action; listed so the owner knows it is still hidden.
- H9 (R6, pass). Publish is the last step and every step can be reopened from the step bar (`pack/zc-flow.js:370-373`, `730`).
- H10 (G1 device, not verified by eye). The flow's CSS is written laptop first with phone overrides (`apps/web/public/pack/zc-flow.css:21`, `68`, `109`, `131`, `159-168` are all `max-width: 480px`). The result at 360 px was not viewed.

### 2. Bingo (corporate-bingo)

Same shared five-step flow (`apps/web/public/pack/zc-flow.js:15`).

- B1 (G1). No quick start, and no budget field at all. Step 3 is a tick list per prize with a "how many" dropdown, a prize dropdown, and typed "Write the prize" and "Worth up to" fields (`pack/zc-flow.js:536-550`). The budget planner is Housie only (`corporate-tambola zc-flow-prizes.js:1`). OWNER DECISION NEEDED (OD-1, OD-4).
- B2 (R4). Date and time start empty (`pack/zc-flow.js:422`).
- B3 (R4). E-mail and mobile start empty at publish (`pack/zc-flow.js:679`, `705-706`).
- B4 (R3). The "Employee ID or Email ID" choice is switched off for Bingo (`apps/web/public/zc-flow-game.js:8`, `idKind: false`), so the organizer has no visible choice there. Housie shows it as a radio (`corporate-tambola zc-flow-tambola.js:151`).
- B5 (R2). Time zone "Other" is typed (`pack/zc-flow.js:458`).

### 3. Lucky Draw (corporate-luckydraw)

Own six-step console: Game, People, Time, Prizes, Brand and Breaks, Check and publish (`apps/web/public/zc.js:17`). Best prefilled of the three games (`zc.js:102-112`: size 100, date +3 days, 1 winner, auto start, e-mail from sign-in).

- L1 (R2). Prizes are one free-text box, "Prize for each place, one per line" (`zc.js:199`). A list of common prizes plus "Other" would do. OWNER DECISION NEEDED (OD-5).
- L2 (R4). "Name of the draw" starts empty (`zc.js:107`, field at `zc.js:196`). Housie and Bingo make the name from the chosen occasion instead (`corporate-tambola pack/zc-flow.js:433-440`).
- L3 (R2). Size has chips and also a typed box "Or type a number" (`zc.js:197`). A count of people is allowed as text by R2; noted only.
- L4 (R4). Mobile number starts empty at publish (`zc.js:111`, `203`).
- L5 (R5). Small tap targets in `apps/web/public/zc.css`: `.zc-pillbtn` 4 px padding and 12 px text (line 27), `.zc-chip` min-height 38 px (line 51), `.zc-btn-s` 40 px (line 78), `.zc-mini` 34 px (line 82).
- L6 (G1). No quick start; six steps. Same decision as OD-1.
- L7 (R3). "Who can register?" is a fixed sentence, "Only the people on your ID list" (`zc.js:197`); there is no choice on screen.

### 4. Games console (corporate-console)

- C1 (R4). Step 1 "Choose your game" is a radio group with nothing ticked on load, by an earlier ruling ("nothing ticked on load", `public/screens/create.js:1-2`; "boss ruling 29 Oct 2026", `create.js:4`). R3 is met (radio cards, `create.js:81-83`). R4 is not. OWNER DECISION NEEDED (OD-2).
- C2 (R1). The console itself says the path is seven steps before the game runs: choose, five game steps, pay (`public/core/steps.js:4-11`, `39-41`).
- C3 (R5). `.chip, .role` min-height 28 px (`public/core/app.css:96`); `.linklike` 13 px text with 0 padding (`app.css:268`).
- C4 (R3, pass). Laptop or mobile preview is a radio (`public/screens/playerview.js:17`); My games filter is a radio group (`public/screens/mygames.js:22`).
- C5 (G1 device, not verified by eye). CSS is laptop first with `max-width` overrides (`app.css:55`, `163`, `173`, `251`, `302`).

### 5. Townhall (townhall-records)

Flow: `/start/` has five screens (Meeting or election, Your society, The rules, When and where, You and the terms; `apps/api/public/assets/start.js:9`), then an e-mailed code, then the Team Desk for rules, flat list, agenda and helpers (`start.js:279`).

- T1 (T1, R3). The organizer can choose only "A meeting" or "An election" (`start.js:65`). T1 says the organizer publishes the product they choose: voter list, attendance, meetings or elections. Voter list and attendance have marketing pages (`site/voter-list.html`, `site/attendance.html`) but cannot be chosen as the thing to start. OWNER DECISION NEEDED (OD-7).
- T2 (R4, R2). Society name, address and registration number are all typed and start empty (`start.js:43`, `104-106`). The hint tells the person to type the words "not yet registered" (`start.js:111`); a tick box would do. OWNER DECISION NEEDED (OD-9).
- T3 (R2). Typed "reason" fields where a short list plus "Other" would do: reason for a schedule change (`desk-setup.js:68`), reason for changing the rules (`desk-setup.js:112`), reason for a flat change (`desk-setup.js:224`), reason for replacing the list (`desk-setup.js:258`). OWNER DECISION NEEDED (OD-8).
- T4 (R4). Venue starts empty and is required (`start.js:175`, `188`). "Online" must be typed by hand (`start.js:182`); a radio "In a hall / Online" would do.
- T5 (R4). No rule pack is chosen at the start (`packId: ""`, `start.js:44`) although the country is already guessed from the device (`start.js:41`); the organizer must search and pick (`start.js:135`, `168`).
- T6 (R4, pass). Kind, type, title, society kind, country, time zone and all times are prefilled (`start.js:42-48`).
- T7 (R5). `.top select` min-height 36 px (`apps/api/public/assets/townhall.css:163`); `.deskhead .btn` 36 px (`townhall.css:167`).
- T8 (T1 device, not verified by eye). CSS is laptop first with `max-width:760px` overrides (`townhall.css:105`, `118`, `129`, `150`, `157`, `165`, `186`).
- T9 (R6). "Publish" here means two different things: publishing the agenda, and "Close the meeting and publish" at the end (`desk-day.js:331-333`). Start has no publish step; it ends with "Start my event and e-mail me the code" (`start.js:239`).

### 6. DPDP (veridian-dpdp)

Laptop first is the rule (D1), so desktop CSS order is not a gap here.

- D1 (R2). Record of processing form: "Where it is kept" (`dpdp-app/src/components/IcpWeek.tsx:218`), "Who looks after it? (a role, not a name)" (`IcpWeek.tsx:219`), "Why do you hold it?" (`IcpWeek.tsx:223`), "Who else receives it?" (`IcpWeek.tsx:228`) are typed. Each has a small set of usual answers (the placeholders already name them). OWNER DECISION NEEDED (OD-10).
- D2 (R4). Six dropdowns on the same form start at "Choose..." (`IcpWeek.tsx:221-225`, `231`).
- D3 (R2). Evidence form: "Where the original is kept" typed (`ProvePanel.tsx:141`); "Why withdraw it" typed (`ProvePanel.tsx:154`); "How it was deleted, or why it is not needed" typed (`ProvePanel.tsx:292`).
- D4 (R2). Nominee "Relationship" typed (`MyData.tsx:124`). A dropdown would do.
- D5 (R2). First-visit wizard asks for e-mails in a paste box per area (`onepage/FirstVisitWizard.tsx:146`, `149`). E-mail addresses cannot be a choice; noted only. "We don't have this" is a tick box (`FirstVisitWizard.tsx:155`), which meets R2.
- D6 (R3, pass). Client kind is a radio (`CaClients.tsx:66-69`); request kind is a radio (`MyData.tsx:90`).
- D7 (R5). Many fields use fixed inline widths (`IcpWeek.tsx:169` width 280, `IcpWeek.tsx:183` width 240). Mobile is second here; behaviour at 360 px was not viewed.

### 7. Projexa (projexa)

652 screen files; only the pattern and a sample of forms were read.

- J1 (R2). Vendor "Type" and "Trade" are typed (`src/components/VendorCreateClient.tsx:64-65`). The placeholders ("Subcontractor", "Electrical") show these are lists. OWNER DECISION NEEDED (OD-11).
- J2 (R2). Drawing "Discipline" is typed (`src/components/DrawingCreateClient.tsx:468`).
- J3 (R2, pattern). Script count across the app: 314 text, 71 number, 181 dropdown, 74 date or file, 23 checkbox, 4 radio. Text fields outnumber choice controls. Forms with only typed fields include `ScopeCreateClient.tsx:402-527` (7 text) and `BoqLineGrid.tsx` (7 text). Each needs a field-by-field look that was not done here.
- J4 (R1, pass). New project needs no typing: all four fields are optional (`src/components/ProjectCreateClient.tsx:173-189`).
- J5 (R4). The same form prefills nothing: name, description, start date and target date start empty (`ProjectCreateClient.tsx:174-189`). Start date could be today.

### 8. Rajat Sir site (rajatsir-site)

- S1 (R4). The enquiry form prefills nothing. Role radio has no default (`src/components/EnquiryForm.tsx:100`); "Preferred time of day" and "Mode" start at "No preference" (`EnquiryForm.tsx:115-116`, `127-128`).
- S2 (R2). Call booking: "What is your project about?" is typed (`src/components/CallBooking.tsx:194`). A short list of topics would do. OWNER DECISION NEEDED (OD-12).
- S3 (R2). Enquiry "Anything we should know?" is a 2000-character text box (`EnquiryForm.tsx:142`). Optional; noted only.
- S4 (R2). "Your institute name" typed (`EnquiryForm.tsx:91`). Cannot be a choice; noted only.
- S5 (R2, pass). Day and time of the call are tap buttons, not typed (`CallBooking.tsx:141-165`).
- S6 (S1 device, pass in code). CSS has phone-up rules (`src/styles.css:211`, `251`, `269` are `min-width`).

### 9. Startup Coach (startup-coach-site)

- SC1 (R1). Three separate consent ticks, all required, before pay (`src/index.html:135-137`).
- SC2 (R4). Name, startup name, e-mail and mobile start empty (`src/index.html:127-130`). Only "Number of startups" has a default (`index.html:131`).
- SC3 (S1 device). CSS is laptop first with `max-width` overrides (`src/style.css:104-105`). Row S1 says mobile first.
- SC4 (R6, pass). Pay is the last control on the form (`src/index.html:141`).

### 10. Vastu Draw (vastu-draw)

Ten steps (`app.js:9`).

- V1 (V1). The rule says mobile only. The app ships a laptop layout: `index.html:10` loads `laptop.css`, `index.html:40` loads `laptop.js`, `laptop.css:1-9` styles `body.laptop`, and `laptop.js:45` switches by screen width. OWNER DECISION NEEDED (OD-13).
- V2 (R5). Base tap target is 38 px for every button, dropdown and field (`app.css:6`). "Sync" and "About this plan" buttons are 30 px (`app.css:59`, `app.css:71`). Laptop rail buttons are 32 px (`laptop.css:4`).
- V3 (R5). One hover-only style exists, on the laptop object list (`laptop.css:9`). It is a highlight only, not an action.
- V4 (R5). The page turns off pinch zoom (`index.html:5`, `user-scalable=no`).
- V5 (R2). Step 1 has three typed fields: client name, house or flat number, astrologer or expert (`app.js:404`). Names are allowed by R2; the expert name could be remembered from the last drawing (R4).
- V6 (R2, pass). Room names are tap buttons with a typed fallback (`app.js:407`); property and floor are dropdowns (`app.js:404`); north arrow on an imported plan is a dropdown (`import.js:265`).
- V7 (R2). North can be typed in degrees (`app.js:421`) and compass readings are typed numbers (`compass.js:36`). These are measurements; noted only.

### 11. Sumeet Vastu (sumeet-vastu)

The closest of all twelve to the standard: 29 radio, 15 checkbox, 1 dropdown, 1 typed field.

- SV1 (SV1, pass). Mobile only is enforced: at 1000 px and wider the app is hidden and a note is shown (`styles.css:7-8`). Tap targets are 44 px by its own rule (`styles.css:2`, `13`, `20`, `22`).
- SV2 (R4). Six confirm ticks start empty: walls (`index.html:104`), open walls (`index.html:124`), rooms (`index.html:130`), bathrooms (`index.html:141`), stairs (`index.html:158`), centre (`index.html:188`). They are there so the person checks the drawing; prefilling them would remove the check. OWNER DECISION NEEDED (OD-14).
- SV3 (R2). One typed field: real length of a wall (`index.html:99`). A measurement; allowed.
- SV4 (R5). Title row min-height 36 px (`styles.css:18`). It holds a 44 px icon button, so the tap target itself is fine; noted only.

### 12. Games home (corporate-home)

- GH1 (R2, pass). No form inputs except the language dropdown (`i18n.js`).
- GH2 (R3). The games are link cards that all go to the console (`index.html:81-86`, `109-114`); the choice itself is made again in the console as a radio (see C1). Two places ask the same thing.
- GH3 (R5). `.linkbtn` has a 24 px minimum height and no padding (`site.css:487`). Other small targets in `site.css` were not traced.

---

## (c) OWNER DECISION NEEDED

Each item would change a specification or flow that exists today. None was implemented.

| ID | Product | Question | Option A (recommended) | Option B |
|---|---|---|---|---|
| OD-1 | Housie, Bingo, Lucky Draw (G1) | G1 asks for a quick start with only tickets, budget and participants. Today there are five or six steps. | Add a Quick start screen as the first screen of a traditional game: three answers, every other step filled by the system, then land on "Check and publish" with every step open to edit. Keep the step-by-step flow as the "customized" path (G2). | Keep the current steps for all games and only prefill more of them (OD-3, OD-6). |
| OD-2 | Console | The game radio is empty on load (ruling of 29 Oct 2026). R4 says prefill. | Tick the game the person came for (link `#/create/<id>` or the game site they came from); leave it empty only when the console cannot tell. | Keep nothing ticked, as ruled on 29 Oct. |
| OD-3 | Housie, Bingo | Date and time start empty. | Prefill a date three days ahead and a usual time (as Lucky Draw does), in the device's time zone; the organizer edits if needed. | Keep them empty so the organizer always chooses the date on purpose. |
| OD-4 | Bingo | Bingo has no budget field; G1 lists budget as one of the three answers. | Bring the Housie prize planner (budget in, prizes split by the system) to Bingo. | Keep Bingo's tick list of prizes; G1's budget answer then applies to Housie only. |
| OD-5 | Lucky Draw | Prizes are one free-text box. | One row per winner: a dropdown of usual prizes plus "Other" (typed only then). | Keep the text box (fastest for long lists pasted from a sheet). |
| OD-6 | Housie, Bingo, Lucky Draw | E-mail and mobile are typed at publish. | Prefill the e-mail from the console sign-in; keep mobile as typed. | Keep both typed, so the invoice address is always entered on purpose. |
| OD-7 | Townhall (T1) | The start screen offers Meeting or Election only; T1 names four products. | Step 1 shows four radio cards: Voter list, Attendance, Meeting, Election. Voter list and Attendance start a shorter setup. | Keep two kinds; treat voter list and attendance as parts of every meeting and election, and reword T1. |
| OD-8 | Townhall | Four "reason" fields are typed. They are part of the audit record. | Dropdown of usual reasons plus "Other (write it)"; the chosen words are stored as the reason. | Keep free text, so the record always holds the organizer's own words. |
| OD-9 | Townhall | The person is told to type "not yet registered". | Add a tick box "Not yet registered" that fills the field. | Keep as is. |
| OD-10 | DPDP | Where kept, who looks after it, why held, who receives it, nominee relationship, why withdrawn, how deleted are typed. | Dropdown of usual answers plus "Other (write it)" for each; stored text stays the same shape. | Keep free text; the law's record is in the firm's own words. |
| OD-11 | Projexa | Vendor type, vendor trade and drawing discipline are typed. | Dropdowns fed from a short master list per company, with "Add new". | Keep free text. |
| OD-12 | Rajat Sir site | "What is your project about?" is typed; role and time dropdowns start empty. | Topic dropdown plus optional note; leave role unticked (a wrong default is worse than none). | Keep as is. |
| OD-13 | Vastu Draw (V1) | The rule says mobile only; a laptop layout exists and works. | Keep the laptop layout as it is, and fix the phone layout first (44 px targets). Removing a working layout is a product change the rule does not clearly ask for. | Hide the app at laptop width with a note, as Sumeet Vastu does (`styles.css:8`). |
| OD-14 | Sumeet Vastu | Six confirm ticks start empty; R4 says prefill. | Keep them empty: they are the person's own check of the drawing. Record this as an allowed exception to R4. | Prefill them and let the person untick. |

---

## (d) What could not be verified, and why

1. Screens at 360 px and 1280 px were not viewed. The live sites were only checked with a plain GET for a 200 answer (corporatetambola.com, console.corporatetambola.com, townhall-records.com, veridian-aios.com, projexa-ai.com, rajatsir.com, vastu-draw.pages.dev: all 200 on 23 Dec 2026). All R5 and device-priority findings come from reading CSS and are marked "not verified by eye" where that matters.
2. Taps to publish were counted from the code, not from a run. Publishing needs sign-in, consent ticks and form submits, which this review may not do. The number of consent ticks at publish is drawn by a separate consent module and was not counted (`corporate-tambola pack/zc-flow.js:715-726`).
3. The input totals are a script count (see "How to read the numbers"). They are right for comparing products and wrong as an exact count of what one person sees. React fields count as "prefilled" in the raw script output whenever they have a `value=` binding, so the prefilled column was done by hand for the main flow only.
4. Projexa: 652 screen files. Only the pattern, the new-project form and three create forms were read by hand. A field-by-field review of each module was not done.
5. DPDP: the first-visit wizard, the record forms and the evidence forms were read. Sign-up (`Screens.tsx:53`, `147`, `325-358`), billing, partner and owner screens were counted but not reviewed line by line. Which areas are prefilled with the owner's e-mail depends on data (`AREA_PREFILL_WITH_OWNER`), so no percent is given.
6. Bingo: whether step 3 prizes start ticked was inferred from the game's `popular` and `recommended` lists (`zc-flow-game.js`), not traced through the code.
7. Lucky Draw: whether "Name of the draw" is required to publish was not traced.
8. Housie's previous screens (`zc.js`, 2,532 lines, opened by `?flow=old` or by older links) and the participant pages (`z.js`, `play.js`) were counted but not reviewed; the review covers the default organizer flow.
9. "Traditional" and "customized" games (G1, G2) are not named anywhere in the game code that was read. The review treats today's five-step flow as the customized path and reports the missing quick start as the traditional path.
10. Four repos have a feature branch as the default branch. It was not checked that those branches match what is deployed.
11. The brief asks for one review file per product in `audit-reports/UX-REVIEW-2026-12-23/` and one PR per product. This session was read-only by instruction, so no branch, file in a repo, or PR was made. This file is the only output.
12. The registry files named in the standing instructions (NOW.md, GATES.md, VERSIONS.csv, checklists, tests.csv, releases.csv) were not read or updated: nothing was changed, so there is no version, test or release to record.
