#!/bin/bash
# copies the helper scripts to the partner laptop (C:\work\g3\replica\scripts)
source /c/ct/replica-scripts/p.sh
P 'mkdir C:\work\g3\replica\scripts\lib C:\work\g3\replica\secrets C:\work\g3\replica\run C:\work\g3\replica\data C:\work\g3\replica\logs C:\work\g3\replica\shots 2>nul & echo ok' >/dev/null
for f in /c/ct/replica-scripts/*.mjs /c/ct/replica-scripts/*.ps1 /c/ct/replica-scripts/*.cmd; do [ -f "$f" ] && PUT "$f" "C:/work/g3/replica/scripts/$(basename $f)"; done
for f in /c/ct/replica-scripts/lib/*; do PUT "$f" "C:/work/g3/replica/scripts/lib/$(basename $f)"; done
echo synced
