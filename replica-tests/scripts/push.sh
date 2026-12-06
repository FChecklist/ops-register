PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
#!/bin/sh
# main laptop -> partner: copy the test tree (no results/shots). usage: sh push.sh
K="-i /c/Users/Dell/.ssh/id_ed25519_boss -o BatchMode=yes"
"C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- /c/Windows/System32/OpenSSH/ssh.exe $K raaja@$PARTNER "cmd /c if not exist C:\work\g3\replica-tests\lib mkdir C:\work\g3\replica-tests\lib" >/dev/null 2>&1
cd /c/ct/replica-tests && for f in *.mjs *.cmd lib/*.mjs; do [ -f "$f" ] && scp $K "$f" "raaja@$PARTNER:/C:/work/g3/replica-tests/$f" 2>&1 | grep -iv "warning\|session\|server may\|openssh\|^$"; done; echo pushed
