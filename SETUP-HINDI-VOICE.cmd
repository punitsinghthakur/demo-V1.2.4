@echo off
setlocal
cd /d "%~dp0"
call npm run narration:setup
if errorlevel 1 goto fail
call npm run narration:sample
if errorlevel 1 goto fail
echo Listen to out\hindi-voice-sample.wav before creating full narration.
pause
exit /b 0
:fail
echo Hindi voice setup failed. See NATIVE-HINDI-VOICE.md. No robotic fallback.
pause
exit /b 1
