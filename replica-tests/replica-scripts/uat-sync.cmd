@echo off
rem usage: uat-sync.cmd console home housie ...   -- one part at a time: stop, rebuild run copy from src\<repo> branch live, start. Logs to logs\uat-sync.log (run it DETACHED).
cd /d C:\work\g3\replica
for %%P in (%*) do (
  echo === %%P %date% %time%
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\svc.ps1 stop %%P
  if "%%P"=="console" (node scripts\prepare-console.mjs) else if "%%P"=="home" (node scripts\prepare-home.mjs) else (node scripts\prepare-game.mjs %%P)
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\svc.ps1 start %%P
  echo === done %%P %date% %time%
)
echo ALLDONE
