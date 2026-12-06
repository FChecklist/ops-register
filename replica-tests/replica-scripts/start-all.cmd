@echo off
rem Starts every part ONE AT A TIME on its fixed port (each start checks free RAM first), then runs the health check.
powershell -NoProfile -ExecutionPolicy Bypass -File C:\work\g3\replica\scripts\svc.ps1 start all
node C:\work\g3\replica\scripts\health.mjs
