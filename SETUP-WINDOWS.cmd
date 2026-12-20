@echo off
setlocal
cd /d "%~dp0"
echo Untold Story V1.2.5 - First-time setup
where node >nul 2>&1
if errorlevel 1 goto missing
node -e "if(Number(process.versions.node.split('.')[0])<22)process.exit(1)"
if errorlevel 1 goto missing
where npm >nul 2>&1
if errorlevel 1 goto missing
node scripts/doctor.mjs >nul 2>&1
if not errorlevel 1 goto ready
if exist node_modules (
 echo Existing installation detected. Back it up before reinstalling.
 choice /M "Reinstall dependencies online"
 if errorlevel 2 exit /b 1
)
call npm ci --no-fund --no-audit
if errorlevel 1 goto fail
call npm run typecheck
if errorlevel 1 goto fail
call npm test
if errorlevel 1 goto fail
if not defined UNTOLD_BROWSER call npm run setup:browser
if errorlevel 1 goto fail
:ready
node scripts/doctor.mjs
if errorlevel 1 goto fail
echo Setup complete. Double-click RENDER-WINDOWS.cmd to create a video.
pause
exit /b 0
:missing
echo Please install Node.js 22 or 24 LTS and reopen this folder.
goto fail
:fail
echo Setup failed. Read the error above and see WINDOWS-SETUP-HINDI.md.
pause
exit /b 1
