@echo off
rem one command: all groups A B D C G E on the partner laptop, then the PASS/FAIL table. (Group F, the phone, is run from the main laptop: sh run-all.sh)
cd /d C:\work\g3\replica-tests
node run-all.mjs %1
