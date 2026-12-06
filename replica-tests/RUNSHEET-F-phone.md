# RUNSHEET F: phone

OnePlus over USB (adb) opening the replica through an ssh tunnel and adb reverse. About 6 minutes. Fake data only. Never type a real code or secret. Do not fix anything: only run and paste back.

Cases in this sheet:

- R36 (phone-layout): expected: Cards stack; buttons big; no sideways scroll
- R37 (phone-create): expected: Radio ticks; Continue enables
- R38 (phone-pay): expected: Pay page opens; payment window fits the screen
- R39 (phone-slow): expected: Page still usable; no blank screen
- R48 (ticket-card-phone): expected: Numbers readable; tap to mark works; no sideways scroll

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

**3. Check the phone is connected and its proxy setting is empty.**
- WHERE: main laptop
- WHAT TO RUN: `"/c/Users/Dell/AppData/Local/Microsoft/WinGet/Packages/Google.PlatformTools_Microsoft.Winget.Source_8wekyb3d8bbwe/platform-tools/adb.exe" -s ONTK95DII7RCFEBY shell settings get global http_proxy`
- WHY: The phone must not be left pointing at a proxy by an earlier test.
- EXPECT: `:0` (or `null`). If the command says device not found: STOP, paste it.
- PASTE BACK: the one line printed

**4. Run group F. Set the Bash tool timeout to 600000 ms (10 minutes).**
- WHERE: main laptop, any folder
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh F`
- WHY: This runs every case of group F, writes the rows into results-<date>.csv on the partner (C:\work\g3\replica-tests) and prints one RESULT line per case.
- EXPECT: one `RESULT <id> PASS|FAIL|BLOCKED <evidence>` line for each of: R36, R37, R38, R39, R48; then `GROUP F: n PASS, n FAIL, n BLOCKED`.
- PASTE BACK: ALL the RESULT lines and the GROUP line, exactly as printed

**5. Count: YES/NO, did every id of this sheet print a RESULT line?**
- WHERE: your own check
- WHAT TO RUN: nothing
- WHY: A missing line means the group crashed.
- EXPECT: YES. If NO: run step 4 once more; if still NO paste the last 20 lines of the output.
- PASTE BACK: YES or NO

**6. If a case says FAIL, run only that case once more (replace R12 by the failing id).**
- WHERE: main laptop
- WHAT TO RUN: `sh /c/ct/replica-tests/rt.sh F ONLY=R12`
- WHY: A real defect fails again; a one-off slow start does not.
- EXPECT: the same RESULT line again (FAIL again = report FAIL; PASS now = report PASS and say 'passed on second run')
- PASTE BACK: the RESULT line(s) of the second run. Skip this step if nothing failed.

## Final answer to send back

One line per case: `<id> PASS|FAIL|BLOCKED` plus the evidence text printed, then the GROUP line. Do not interpret FAIL or BLOCKED; the evidence line says why. Screenshots (if you want to look): partner `C:\work\g3\replica-tests\shots\<date>\<id>.png` ; phone: `C:\Users\Dell\AppData\Local\Temp\claude\s\023858688401\scratchpad\replica-phone\`.
