@echo off
rem usage: reprep.cmd housie|bingo|luckydraw   -- stop that game, rebuild its run copy (applies the replica patches incl. the beacon stand-in), start it again. One game at a time.
powershell -NoProfile -ExecutionPolicy Bypass -File C:\work\g3\replica\scripts\svc.ps1 stop %1
cd /d C:\work\g3\replica
node scripts\prepare-game.mjs %1
powershell -NoProfile -ExecutionPolicy Bypass -File C:\work\g3\replica\scripts\svc.ps1 start %1
