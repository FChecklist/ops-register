PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
#!/bin/sh
# usage: sh rt.sh A|B|C|D|E|G|F|ALL [ONLY=R04,R05]
# Runs one test group on the partner laptop (F on this laptop with the phone), prints one line per case and a last GROUP line.
# NEEDS: the Bash tool timeout set to 600000 (a group takes 2 to 8 minutes).
G=$1; shift; HERE=/c/ct/replica-tests; S=/c/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad
SSH="/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes raaja@$PARTNER"
[ "$G" = "F" ] && { cd $HERE && E=""; for v in "$@"; do export "$v"; done; node groupF.mjs 2>&1 | tee $S/run-groupF.out | grep -a "^RESULT\|^phone http_proxy\|SETUP FAILED"; exit 0; }
sh $HERE/push.sh >/dev/null 2>&1
if [ "$G" = "ALL" ]; then CMD="node run-all.mjs"; else CMD="node group$G.mjs"; fi
E=""; for v in "$@"; do E="$E set $v&&"; done
$SSH "cd /d C:\work\g3\replica-tests &&$E $CMD" > $S/run-$G.out 2>&1
grep -a "^RESULT\|^ID \|^TOTAL\|^[A-Z][0-9][0-9] " $S/run-$G.out | cut -c1-260
P=$(grep -ac "^RESULT .* PASS" $S/run-$G.out); F=$(grep -ac "^RESULT .* FAIL" $S/run-$G.out); B=$(grep -ac "^RESULT .* BLOCKED" $S/run-$G.out)
echo "GROUP $G: $P PASS, $F FAIL, $B BLOCKED  (full log: $S/run-$G.out)"
