import csv, io
OUT = r"C:\ct\ops-register\replica-tests"
cases = {r[0]: r for r in csv.reader(open(r"C:\ct\replica-tests\cases.csv", encoding="utf8"))}
GROUPS = [
 ("A", "console-signin-home-mygames-billing", "partner", ["R01","R02","R03","R10","R11","R12","R13","R14","R15","R16","R17"], 6, "Console 0.4.12 sign-in, Home, My games, Billing. Uses fake organizers demo1 (seeded games), demo2 (pay-page tests), demo3 (empty)."),
 ("B", "create-and-mandatory-choice", "partner", ["R04","R05","R06","R07","R08","R09"], 5, "Create New: nothing ticked, forced Continue, server refusal, hand-off to each game's own first screen."),
 ("C", "pay-and-copylink-and-refund", "partner", ["R18","R19","R20","R21","R22","R23","R24","R25","R26"], 12, "Pay in the same tab with the local Razorpay stand-in, failure, abandon, double tap, copy payment link, refund as Moneypenny Credit, credit use."),
 ("D", "handoffs-and-sites", "partner", ["R27","R28","R29","R30","R31","R41","R42"], 8, "Open control room from My games, home Open Console (needs Home 2.6.5), start buttons on the four sites, legal words, headers."),
 ("E", "gameplay", "partner", ["R32","R33","R34","R35"], 4, "Fake games played. R32-R34 need the internet random beacon and are BLOCKED while the laptop has no internet; R35 (free game for 10) always runs."),
 ("F", "phone", "main laptop + OnePlus", ["R36","R37","R38","R39","R48"], 6, "OnePlus over USB (adb) opening the replica through an ssh tunnel and adb reverse."),
 ("G", "a11y", "partner", ["R40"], 3, "Keyboard: Tab order, arrow keys on the radios, visible focus."),
 ("H", "ticket-and-card", "partner", ["R43","R44","R45","R46","R47"], 3, "Housie ticket rules, claims, Bingo card, print view, Lucky Draw entry. R44-R47 BLOCKED until the beacon is reachable."),
]
for g, name, where, ids, mins, intro in GROUPS:
    L = []
    L.append(f"# RUNSHEET {g}: {name}\n")
    L.append(f"{intro} About {mins} minutes. Fake data only. Never type a real code or secret. Do not fix anything: only run and paste back.\n")
    L.append("Cases in this sheet:\n")
    for i in ids:
        r = cases.get(i)
        if r: L.append(f"- {i} ({r[1]}): expected: {r[4]}")
    L.append("")
    run = f"sh /c/ct/replica-tests/rt.sh {g}"
    steps = [
     ("Check the partner laptop answers and the replica is healthy.", "main laptop, any folder",
      '/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@192.168.50.2 "cd /d C:\\work\\g3\\replica && node scripts\\health.mjs"',
      "Do not use plain `ssh` (the shell wrapper cuts the output). Without a healthy replica every test would fail for the wrong reason.",
      'last lines are `ALL OK  (13 checks, ...)`. If it says FAIL on any line: STOP, paste the FAIL lines, do nothing else.', "the `ALL OK` line (or the FAIL lines)"),
     ("Check there is enough free memory.", "main laptop, any folder",
      '/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss raaja@192.168.50.2 "powershell -NoProfile -Command \\"[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024)\\""',
      "The partner has about 0.5 GB spare; the test browser needs about 300 MB.",
      "a number. YES/NO: is the number 300 or more? If NO: STOP and paste the number.", "the number"),
    ]
    if g == "F":
        steps.append(("Check the phone is connected and its proxy setting is empty.", "main laptop",
          '"/c/Users/Dell/AppData/Local/Microsoft/WinGet/Packages/Google.PlatformTools_Microsoft.Winget.Source_8wekyb3d8bbwe/platform-tools/adb.exe" -s ONTK95DII7RCFEBY shell settings get global http_proxy',
          "The phone must not be left pointing at a proxy by an earlier test.", "`:0` (or `null`). If the command says device not found: STOP, paste it.", "the one line printed"))
    steps.append((f"Run group {g}. Set the Bash tool timeout to 600000 ms (10 minutes).", "main laptop, any folder", run,
      f"This runs every case of group {g}, writes the rows into results-<date>.csv on the partner (C:\\work\\g3\\replica-tests) and prints one RESULT line per case.",
      f"one `RESULT <id> PASS|FAIL|BLOCKED <evidence>` line for each of: {', '.join(ids)}; then `GROUP {g}: n PASS, n FAIL, n BLOCKED`.", "ALL the RESULT lines and the GROUP line, exactly as printed"))
    steps.append(("Count: YES/NO, did every id of this sheet print a RESULT line?", "your own check", "(no command)", "A missing line means the group crashed.", "YES. If NO: run step 4 once more; if still NO paste the last 20 lines of the output.", "YES or NO"))
    steps.append(("If a case says FAIL, run only that case once more (replace R12 by the failing id).", "main laptop", f"sh /c/ct/replica-tests/rt.sh {g} ONLY=R12",
      "A real defect fails again; a one-off slow start does not.", "the same RESULT line again (FAIL again = report FAIL; PASS now = report PASS and say 'passed on second run')", "the RESULT line(s) of the second run. Skip this step if nothing failed."))
    if g != "F":
        steps.append(("Show the table of all cases so far.", "main laptop",
          '/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss raaja@192.168.50.2 "cd /d C:\\work\\g3\\replica-tests && node table.mjs"',
          "One table, one line per case, shows which are PASS, FAIL, BLOCKED or NOT RUN.", "a table ending in `TOTAL 48:  PASS ..`", "the last line starting with TOTAL"))
    L.append("## Steps\n")
    for n, (what, where_, cmd, why, exp, paste) in enumerate(steps, 1):
        L.append(f"**{n}. {what}**")
        L.append(f"- WHERE: {where_ if n > 1 or g != 'F' else where_}")
        L.append(f"- WHAT TO RUN: `{cmd}`" if cmd != "(no command)" else "- WHAT TO RUN: nothing")
        L.append(f"- WHY: {why}")
        L.append(f"- EXPECT: {exp}")
        L.append(f"- PASTE BACK: {paste}\n")
    L.append("## Final answer to send back\n")
    L.append(f"One line per case: `<id> PASS|FAIL|BLOCKED` plus the evidence text printed, then the GROUP line. Do not interpret FAIL or BLOCKED; the evidence line says why. Screenshots (if you want to look): partner `C:\\work\\g3\\replica-tests\\shots\\<date>\\<id>.png`" + (" ; phone: `C:\\Users\\Dell\\AppData\\Local\\Temp\\claude\\s\\023858688401\\scratchpad\\replica-phone\\`" if g == "F" else "") + ".\n")
    if g in ("E", "H"):
        L.append("BLOCKED on the beacon is a correct and expected answer today (the laptops have no internet). It turns into a real run by itself the day `api.drand.sh` is reachable through the proxy; the beacon check is the first line of each case.\n")
    open(f"{OUT}\\RUNSHEET-{g}-{name}.md", "w", encoding="utf8").write("\n".join(L))
print("ok")
