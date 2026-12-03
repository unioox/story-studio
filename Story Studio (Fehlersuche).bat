@echo off
cd /d "%~dp0"
echo Alte Studio-Prozesse werden beendet ...
taskkill /F /IM blender.exe >nul 2>&1
for /f "tokens=2" %%p in ('tasklist /v /fi "imagename eq powershell.exe" ^| findstr /i "studio_server"') do taskkill /F /PID %%p >nul 2>&1
echo.
echo Story Studio startet (Fehlersuche). Dieses Fenster offen lassen!
echo.
powershell -NoProfile -ExecutionPolicy Bypass -NoExit -File "%~dp0studio_server.ps1"
