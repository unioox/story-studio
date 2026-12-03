# Startet das Story Studio sofort neu (ohne Warten). Laeuft gerade ein Render, wird nur das Fenster geoeffnet.
$R = Split-Path -Parent $MyInvocation.MyCommand.Path
$busy = $false
try { $st = Invoke-RestMethod -Uri 'http://localhost:3399/api/state' -TimeoutSec 2; $busy = [bool]$st.busy } catch {}
if (-not $busy) {
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*studio_server*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Start-Sleep -Milliseconds 500
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', "`"$R\studio_server.ps1`"" -WindowStyle Hidden
} else {
  $edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($edge) { Start-Process $edge '--app=http://localhost:3399/ --window-size=1280,820' } else { Start-Process 'http://localhost:3399/' }
}
