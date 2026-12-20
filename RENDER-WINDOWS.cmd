@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules\remotion (
 echo Run SETUP-WINDOWS.cmd first.
 pause
 exit /b 1
)
node scripts/wizard.mjs
set RESULT=%ERRORLEVEL%
echo Render exit code: %RESULT%
pause
exit /b %RESULT%
