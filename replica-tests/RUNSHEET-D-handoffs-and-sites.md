# RUNSHEET D: handoffs-and-sites

Open control room from My games, home Open Console (needs Home 2.6.5), start buttons on the four sites, legal words, headers. About 8 minutes. Fake data only. Never type a real code or secret. Do not fix anything: only run and paste back.

Cases in this sheet:

- R27 (handoff-housie): expected: Lands on the game control room (not the wizard; no loop)
- R28 (handoff-bingo): expected: Control room opens
- R29 (handoff-ld): expected: Control room opens
- R30 (site-home-open-console): expected: Top-bar button reads exactly Open Console with a space
- R31 (site-links): expected: All go to the console Create page
- R41 (legal-words): expected: No address; India only; no USD word; refund wording right
- R42 (security-headers): expected: No razorpay host in game CSP; consoles frame rules as designed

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

**3. Run group D. Set the Bash tool timeout to 600000 ms (10 minutes).**
- WHERE: main laptop, any folder
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh D`
- WHY: This runs every case of group D, writes the rows into results-<date>.csv on the partner (C:\work\g3\replica-tests) and prints one RESULT line per case.
- EXPECT: one `RESULT <id> PASS|FAIL|BLOCKED <evidence>` line for each of: R27, R28, R29, R30, R31, R41, R42; then `GROUP D: n PASS, n FAIL, n BLOCKED`.
- PASTE BACK: ALL the RESULT lines and the GROUP line, exactly as printed

**4. Count: YES/NO, did every id of this sheet print a RESULT line?**
- WHERE: your own check
- WHAT TO RUN: nothing
- WHY: A missing line means the group crashed.
- EXPECT: YES. If NO: run step 4 once more; if still NO paste the last 20 lines of the output.
- PASTE BACK: YES or NO

**5. If a case says FAIL, run only that case once more (replace R12 by the failing id).**
- WHERE: main laptop
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh D ONLY=R12`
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
