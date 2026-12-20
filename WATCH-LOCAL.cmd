@echo off
cd /d "%~dp0"
node scripts/watch-local.mjs
if errorlevel 1 pause
