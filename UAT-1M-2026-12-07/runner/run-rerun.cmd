@echo off
cd /d C:\work\g3\replica-tests\uat1m
set OUT_DIR=C:\work\g3\replica-tests\uat1m\out2
set ONLY_VP=mobile360
node uat-crawl.mjs > out2\m360.log 2>&1
set ONLY_VP=
set ONLY_SITE=console
node uat-crawl.mjs > out2\con.log 2>&1
echo done > out2\DONE.txt
