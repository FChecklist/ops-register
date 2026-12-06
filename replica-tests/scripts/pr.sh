PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
#!/bin/sh
# run a node script on the partner and print the output.  usage: sh pr.sh "script.mjs args"   (env: sh pr.sh "set ONLY=R01&& node ...")
K="-i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes"
S=/c/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad
"C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- ssh $K raaja@$PARTNER "cd /d C:\work\g3\replica-tests && node $1" > $S/pr.out 2>&1
"C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- grep -v "WARNING: connection\|may be vulnerable\|server may need\|openssh.com" $S/pr.out
