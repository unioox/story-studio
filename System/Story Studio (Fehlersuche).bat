@echo off
cd /d "%~dp0"
echo Alte Studio-Prozesse werden beendet ...
taskkill /F /IM blender.exe >nul 2>&1
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='powershell.exe'\" | Where-Object { $_.CommandLine -like '*studio_server*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
echo.
echo Story Studio startet (Fehlersuche). Dieses Fenster offen lassen!
echo.
powershell -NoProfile -ExecutionPolicy Bypass -NoExit -File "%~dp0studio_server.ps1"
