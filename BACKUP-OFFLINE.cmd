@echo off
setlocal
cd /d "%~dp0"
node scripts/doctor.mjs
if errorlevel 1 goto fail
if defined UNTOLD_BROWSER (
 echo Custom browser detected. Keep a separate copy of that browser for restore.
)
set "DEST=%~dp0..\Untold-Story-Offline-%RANDOM%-%RANDOM%"
if exist "%DEST%" goto fail
robocopy "%CD%" "%DEST%" /E /R:1 /W:1 /XJ /XD .git out .cache /XF .env .npmrc *.tmp
if errorlevel 8 goto fail
echo Backup folder: "%DEST%"
echo Keep your Node.js installer separately. Restore on the same Windows architecture.
pause
exit /b 0
:fail
echo Backup failed. Check available space and local setup.
pause
exit /b 1
