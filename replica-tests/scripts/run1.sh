PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
#!/bin/sh
# sh run1.sh groupA.mjs [ENVVAR=val ...]  : run one group on the partner, full output to scratchpad run-<group>.out (the console shows only RESULT lines)
S=/c/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad
G=$1; shift; E=""; for v in "$@"; do E="$E set $v&&"; done
/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@$PARTNER "cd /d C:\work\g3\replica-tests &&$E node $G" > $S/run-$G.out 2>&1
"C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- grep -a "RESULT\|^==\|Error\|error" $S/run-$G.out | cut -c1-300
