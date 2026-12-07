@echo off
cd /d C:\work\g3\replica-tests\uat1m
node load-d1.mjs ALL-STEPS.csv > d1.log 2>&1
echo done >> d1.log
