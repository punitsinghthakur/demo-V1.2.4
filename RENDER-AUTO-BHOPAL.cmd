@echo off
cd /d "%~dp0"
echo Select Bhopal part 1, 2 or 3
set /p PART=Part:
if "%PART%"=="1" goto run
if "%PART%"=="2" goto run
if "%PART%"=="3" goto run
echo Invalid choice
exit /b 1
:run
call npm run render -- stories/bhopal-part-0%PART%.json
pause
