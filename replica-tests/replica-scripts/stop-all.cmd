@echo off
rem Stops every part (only the process trees this replica started, recorded in pids\*.pid; never by image name).
powershell -NoProfile -ExecutionPolicy Bypass -File C:\work\g3\replica\scripts\svc.ps1 stop all
