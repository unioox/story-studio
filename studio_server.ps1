# Umzugs-Helfer (2026-12-06): das Studio wohnt jetzt im Ordner "System". Ein altes Studio startet nach dem Update diese Datei -
# sie startet einfach das neue Studio im Ordner System (das raeumt den Hauptordner dann selbst auf).
$R = Split-Path -Parent $MyInvocation.MyCommand.Path
$a = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', "`"$R\System\studio_server.ps1`"") + @($args)
Start-Process powershell -ArgumentList $a -WindowStyle Hidden
