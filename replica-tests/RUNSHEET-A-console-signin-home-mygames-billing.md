# RUNSHEET A: console-signin-home-mygames-billing

Console 0.4.12 sign-in, Home, My games, Billing. Uses fake organizers demo1 (seeded games), demo2 (pay-page tests), demo3 (empty). About 6 minutes. Fake data only. Never type a real code or secret. Do not fix anything: only run and paste back.

Cases in this sheet:

- R01 (console-signin): expected: Lands on Home with "Your next game" card
- R02 (console-home): expected: Next-game card then To do (max 3) then big "Create a new game"
- R03 (console-nav): expected: Home | My games | Create New | Billing | Account
- R10 (mygames-order): expected: Chips All|Next and Current|Completed|Draft; "C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- next game card on top; sections Other coming-up/Drafts/Completed
- R11 (mygames-control): expected: Each has an "Open control room" button
- R12 (mygames-completed): expected: Collapsed one line each with View report
- R13 (mygames-empty): expected: Friendly empty state and Create button
- R14 (billing-topay): expected: To pay row with Pay and small copy payment link; paid items collapsed
- R15 (billing-currency-inr): expected: Amounts in rupees; GST shown as per game rules
- R16 (billing-currency-usd): expected: Amounts in US$ with no GST; label "US$" never "USD"
- R17 (billing-switch): expected: Amounts switch; Housie pack table values only

## Steps

**1. Check the partner laptop answers and the replica is healthy.**
- WHERE: main laptop, any folder
- WHAT TO RUN: `/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@192.168.50.2 "cd /d C:\work\g3\replica && node scripts\health.mjs"`
- WHY: Do not use plain `ssh` (the shell wrapper cuts the output). Without a healthy replica every test would fail for the wrong reason.
- EXPECT: last lines are `ALL OK  (13 checks, ...)`. If it says FAIL on any line: STOP, paste the FAIL lines, do nothing else.
- PASTE BACK: the `ALL OK` line (or the FAIL lines)

**2. Check there is enough free memory.**
- WHERE: main laptop, any folder
- WHAT TO RUN: `/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss raaja@192.168.50.2 "powershell -NoProfile -Command \"[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024)\""`
- WHY: The partner has about 0.5 GB spare; the test browser needs about 300 MB.
- EXPECT: a number. YES/NO: is the number 300 or more? If NO: STOP and paste the number.
- PASTE BACK: the number

**3. Run group A. Set the Bash tool timeout to 600000 ms (10 minutes).**
- WHERE: main laptop, any folder
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh A`
- WHY: This runs every case of group A, writes the rows into results-<date>.csv on the partner (C:\work\g3\replica-tests) and prints one RESULT line per case.
- EXPECT: one `RESULT <id> PASS|FAIL|BLOCKED <evidence>` line for each of: R01, R02, R03, R10, R11, R12, R13, R14, R15, R16, R17; then `GROUP A: n PASS, n FAIL, n BLOCKED`.
- PASTE BACK: ALL the RESULT lines and the GROUP line, exactly as printed

**4. Count: YES/NO, did every id of this sheet print a RESULT line?**
- WHERE: your own check
- WHAT TO RUN: nothing
- WHY: A missing line means the group crashed.
- EXPECT: YES. If NO: run step 4 once more; if still NO paste the last 20 lines of the output.
- PASTE BACK: YES or NO

**5. If a case says FAIL, run only that case once more (replace R12 by the failing id).**
- WHERE: main laptop
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh A ONLY=R12`
- WHY: A real defect fails again; a one-off slow start does not.
- EXPECT: the same RESULT line again (FAIL again = report FAIL; PASS now = report PASS and say 'passed on second run')
- PASTE BACK: the RESULT line(s) of the second run. Skip this step if nothing failed.

**6. Show the table of all cases so far.**
- WHERE: main laptop
- WHAT TO RUN: `/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss raaja@192.168.50.2 "cd /d C:\work\g3\replica-tests && node table.mjs"`
- WHY: One table, one line per case, shows which are PASS, FAIL, BLOCKED or NOT RUN.
- EXPECT: a table ending in `TOTAL 48:  PASS ..`
- PASTE BACK: the last line starting with TOTAL

## Final answer to send back

One line per case: `<id> PASS|FAIL|BLOCKED` plus the evidence text printed, then the GROUP line. Do not interpret FAIL or BLOCKED; the evidence line says why. Screenshots (if you want to look): partner `C:\work\g3\replica-tests\shots\<date>\<id>.png`.
