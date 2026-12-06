PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
#!/bin/sh
# wait until no msedge/node test run of mine is active on the partner (looks for node.exe running a group*.mjs / run-all)
until [ "$(/c/Windows/System32/OpenSSH/ssh.exe -i /c/Users/Dell/.ssh/id_ed25519_boss raaja@$PARTNER "wmic process where \"name='node.exe'\" get commandline" 2>/dev/null | grep -c 'replica-tests\|group[A-G]\|explore\|st.mjs')" = "0" ]; do sleep 5; done; echo idle
