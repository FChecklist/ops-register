PARTNER=${PARTNER:-$(sh /c/ct/replica-tests/partner-ip.sh)}
# helpers: source this
KEY=/c/Users/Dell/.ssh/id_ed25519_boss
P() { ssh -i $KEY -o BatchMode=yes raaja@$PARTNER "$@" 2>&1 | grep -v -i "post-quantum\|store now\|may need to be upgraded\|openssh.com/pq"; }
PUT() { scp -q -i $KEY -o BatchMode=yes "$1" "raaja@$PARTNER:$2" 2>&1 | grep -v -i "post-quantum\|store now\|may need to be upgraded\|openssh.com/pq"; }
