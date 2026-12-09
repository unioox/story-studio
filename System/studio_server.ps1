# Story Studio - Hintergrund-Dienst + schoene Oberflaeche (studio.html) im App-Fenster
$ErrorActionPreference = 'Continue'
Add-Type -AssemblyName System.Windows.Forms
$R = Split-Path -Parent $MyInvocation.MyCommand.Path; Set-Location $R
$PORT = 3399; $URL = "http://localhost:$PORT/"
# 2026-12-06 aufgeraeumt: das Studio wohnt im Ordner "System"; im Hauptordner bleiben nur "Story Studio.bat", FERTIG und System.
$ROOT = if ((Split-Path -Leaf $R) -eq 'System') { Split-Path -Parent $R } else { $R }
function Merge-Into($src, $dst) {   # verschiebt (nie loeschen von Nutzerdaten): gibt es das Ziel schon (neue Programmdatei), gewinnt das Ziel
  if (-not (Test-Path -LiteralPath $dst)) { Move-Item -LiteralPath $src -Destination $dst -Force; return }
  $si = Get-Item -LiteralPath $src -Force; $di = Get-Item -LiteralPath $dst -Force
  if ($si.PSIsContainer -and $di.PSIsContainer) {
    foreach ($c in @(Get-ChildItem -LiteralPath $src -Force)) { Merge-Into $c.FullName (Join-Path $dst $c.Name) }
    if (-not @(Get-ChildItem -LiteralPath $src -Force)) { Remove-Item -LiteralPath $src -Force }
  } elseif (-not $si.PSIsContainer -and -not $di.PSIsContainer) { Remove-Item -LiteralPath $src -Force } }
function Tidy-Root {
  if ($ROOT -eq $R) { return }
  $keep = @('System', 'FERTIG', 'Story Studio.bat')
  $todo = @(Get-ChildItem -LiteralPath $ROOT -Force | Where-Object { $keep -notcontains $_.Name }); if (-not $todo) { return }
  Start-Sleep -Seconds 2   # das alte Studio beendet sich gerade (gibt seine Log-Datei frei)
  foreach ($it in @(Get-ChildItem -LiteralPath $ROOT -Force | Where-Object { $keep -notcontains $_.Name })) {
    try { Merge-Into $it.FullName (Join-Path $R $it.Name) } catch { Add-Content -Path (Join-Path $R 'aufraeumen_log.txt') -Value "$($it.Name): $_" } } }
Tidy-Root
$NEU = Join-Path $R 'NEU'; $TOOLS = Join-Path $R 'tools'; $FERTIG = Join-Path $ROOT 'FERTIG'
$CFGFILE = Join-Path $R 'studio_config.json'
if (Test-Path $CFGFILE) { try { $sc = Get-Content $CFGFILE -Raw -Encoding UTF8 | ConvertFrom-Json; if ($sc.fertig -and (Test-Path $sc.fertig)) { $FERTIG = $sc.fertig } } catch {} }
foreach ($d in $NEU, $FERTIG, $TOOLS) { New-Item -ItemType Directory -Force $d | Out-Null }
$REPO_ZIP = 'https://github.com/unioox/story-studio/archive/refs/heads/main.zip'

function Open-App { $edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($edge) { Start-Process $edge "--app=$URL --window-size=1280,820" } else { Start-Process $URL } }

$L = New-Object Net.HttpListener; $L.Prefixes.Add($URL)
try { $L.Start() } catch { Open-App; exit }   # laeuft schon -> nur Fenster oeffnen

function ReadJson($p) { if (Test-Path $p) { try { return Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json } catch {} }; return $null }
function FrameCount($dir) { return @(Get-ChildItem $dir -Filter 'f_*.jpg' -ErrorAction SilentlyContinue).Count }
$HIDEF = Join-Path $R 'ausgeblendet.json'   # nur auf diesem PC: {hide: [...], show: [...]}
function Hide-List { $h = ReadJson $HIDEF; if (-not $h) { $h = [pscustomobject]@{ hide = @(); show = @() } }; return $h }
function Set-Hidden($n, $on) { $h = Hide-List; $hide = @($h.hide | Where-Object { $_ -and $_ -ne $n }); $show = @($h.show | Where-Object { $_ -and $_ -ne $n })
  if ($on) { $hide += $n } else { $show += $n }; ConvertTo-Json @{ hide = $hide; show = $show } | Set-Content $HIDEF -Encoding UTF8 }
function Get-Videos {
  $HL = Hide-List
  Get-ChildItem $R -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'jobs.txt') } | Sort-Object Name -Descending | ForEach-Object {
    $d = $_.FullName; $cfg = ReadJson (Join-Path $d 'video.json')
    $jobs = @(Get-Content (Join-Path $d 'jobs.txt') | Where-Object { $_.Trim() } | ForEach-Object { $a = $_ -split '\s+'; [pscustomobject]@{ Shot = $a[0]; N = [int]$a[1]; V = $(if ($a.Count -gt 2) { $a[2] } else { '0' }) } })
    $tot = ($jobs | Measure-Object N -Sum).Sum; $have = 0; for ($k = 0; $k -lt $jobs.Count; $k++) { $have += FrameCount (Join-Path $d "sc$k") }
    $title = if ($cfg -and $cfg.title) { $cfg.title } else { $_.Name }
    $mp4 = Join-Path $FERTIG ("$title.mp4" -replace '[\\/:*?"<>|]', '_')
    $st = if (Test-Path $mp4) { 'fertig' } elseif ($have -ge $tot) { 'bilder' } elseif ($have -gt 0) { 'halb' } else { 'neu' }
    $tj = ReadJson (Join-Path $d 'timing.json'); $len = if ($tj) { [math]::Round($tj.scenes[-1].t1 + 2.6) } else { 0 }
    [pscustomobject]@{ name = $_.Name; dir = $d; title = $title; jobs = $jobs; total = $tot; have = $have; status = $st; mp4 = $mp4; len = $len; scenes = $jobs.Count
      mb = $(if (Test-Path $mp4) { [math]::Round((Get-Item $mp4).Length / 1MB, 1) } else { 0 }); ri = (ReadJson (Join-Path $d 'render_info.json'))
      hidden = [bool](($HL.hide -contains $_.Name) -or ($cfg.archiv -and -not ($HL.show -contains $_.Name)))
      caption = "$($cfg.caption)"; hashtags = "$($cfg.hashtags)"; pin = "$($cfg.pin)"; post = "$($cfg.post)"; mood = $(if ($cfg.mood) { $cfg.mood } else { 'golden' })
      kit = (Test-Path (Join-Path $d 'remotion.json')); hook = $(if (Test-Path (Join-Path $d 'hook.mp4')) { (Get-Item (Join-Path $d 'hook.mp4')).LastWriteTime.ToString('dd.MM. HH:mm') } else { '' })
      nachricht = (ReadJson (Join-Path $d 'claude.json')); cover = [bool](Cover-Path $d $tot) }
  }
}
function Cover-Path($d, $tot) { $c = ReadJson (Join-Path $d 'claude.json'); $sek = 1.2; if ($c -and $c.titelbild_sek) { $sek = [double]$c.titelbild_sek }
  $pad = "$([int]$tot - 1)".Length; $f = Join-Path $d ('sc0\f_' + "$([int][math]::Round($sek * 30))".PadLeft($pad, '0') + '.jpg'); if (Test-Path $f) { return $f }; return $null }
function Find-Video($n) { return Get-Videos | Where-Object { $_.name -eq $n } }
function Import-Neu { $n = 0; foreach ($z in Get-ChildItem $NEU -Filter *.zip -ErrorAction SilentlyContinue) { & tar.exe -xf $z.FullName -C $R; New-Item -ItemType Directory -Force (Join-Path $NEU 'erledigt') | Out-Null; Move-Item $z.FullName (Join-Path $NEU "erledigt\$($z.Name)") -Force; $n++ }; return $n }
function Sync-Online {
  $tmp = Join-Path $env:TEMP 'story-studio-sync'; Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue; New-Item -ItemType Directory -Force $tmp | Out-Null
  & curl.exe -L -s -f -o "$tmp\s.zip" $REPO_ZIP; if ($LASTEXITCODE -ne 0) { return -1 }
  & tar.exe -xf "$tmp\s.zip" -C $tmp; $src = Get-ChildItem $tmp -Directory | Select-Object -First 1; if (-not $src) { return -1 }
  $before = @((Get-Videos).name); $h0 = (Get-FileHash (Join-Path $R 'studio_server.ps1') -Algorithm MD5).Hash
  $sys = Join-Path $src.FullName 'System'
  if (Test-Path $sys) { & robocopy.exe $sys $R /E /NFL /NDL /NJH /NJS /NP | Out-Null; $bat = Join-Path $src.FullName 'Story Studio.bat'; if (Test-Path $bat) { Copy-Item $bat (Join-Path $ROOT 'Story Studio.bat') -Force } }
  else { & robocopy.exe $src.FullName $R /E /NFL /NDL /NJH /NJS /NP | Out-Null }
  if ((Get-FileHash (Join-Path $R 'studio_server.ps1') -Algorithm MD5).Hash -ne $h0) { $script:RESTART = $true }
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue; return @((Get-Videos).name | Where-Object { $before -notcontains $_ }).Count
}
$S = @{ hookdone = ''; msg = 'Bereit.'; busy = $false; video = ''; phase = ''; scene = 0; scenes = 0; cur = 0; curN = 0; pct = 0; eta = ''; spf = ''; live = ''; done = ''; err = '' }
function Msg($t) { $S.msg = $t }
$LOGF = Join-Path $R 'studio_log.txt'
function LogIt($t) { Write-Host $t; try { Add-Content -Path $LOGF -Value ("{0}  {1}" -f (Get-Date -Format 'HH:mm:ss'), $t) -Encoding UTF8 } catch {} }
# ---------- Kit automatisch aus dem PRIVATEN GitHub-Ordner unioox/story-kit (Schluessel liegt nur auf diesem PC) ----------
$KITTOK = Join-Path $R 'kit_schluessel.txt'
function Sync-Kit {
  if (-not (Test-Path $KITTOK)) { return 0 }
  $tok = "$(Get-Content $KITTOK -Raw)".Trim(); if (-not $tok) { return 0 }
  $sha = "$(& curl.exe -s -f -H "Authorization: Bearer $tok" -H 'Accept: application/vnd.github.sha' -H 'User-Agent: story-studio' 'https://api.github.com/repos/unioox/story-kit/commits/main')".Trim()
  if ($LASTEXITCODE -ne 0 -or $sha.Length -lt 20) { LogIt 'KIT: Schluessel ungueltig oder kein Internet'; return -1 }
  $shaF = Join-Path $R 'kit\version.txt'; $old = if (Test-Path $shaF) { "$(Get-Content $shaF -Raw)".Trim() } else { '' }
  if ($old -eq $sha) { return 0 }
  $tmp = Join-Path $env:TEMP 'story-kit-sync'; Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue; New-Item -ItemType Directory -Force $tmp | Out-Null
  & curl.exe -L -s -f -H "Authorization: Bearer $tok" -H 'User-Agent: story-studio' -o "$tmp\k.zip" 'https://api.github.com/repos/unioox/story-kit/zipball/main'
  if ($LASTEXITCODE -ne 0) { LogIt 'KIT: Download fehlgeschlagen'; return -1 }
  & tar.exe -xf "$tmp\k.zip" -C $tmp; $src = Get-ChildItem $tmp -Directory | Select-Object -First 1; if (-not $src) { return -1 }
  $dst = Join-Path $R 'kit\code'; New-Item -ItemType Directory -Force $dst | Out-Null
  & robocopy.exe $src.FullName $dst /E /XD node_modules .git /NFL /NDL /NJH /NJS /NP | Out-Null
  Set-Content $shaF $sha -NoNewline; Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue; LogIt "KIT aktualisiert auf $sha"; return 1
}
function Lock-Hash { $l = Join-Path $KIT 'package-lock.json'; if (Test-Path $l) { return (Get-FileHash $l -Algorithm MD5).Hash }; return '' }
function Do-Sync { Msg 'Suche neue Videos von Claude ...'; $kn = Sync-Kit; $n = Sync-Online; $z = Import-Neu
  if ($kn -gt 0) { Msg 'Programm (Kit) wurde automatisch aktualisiert.' } elseif ($kn -lt 0) { LogIt 'Kit-Schluessel funktioniert nicht' }
  if ($n -lt 0) { Msg 'Online-Ordner nicht erreichbar - zeige lokale Videos.' } elseif ($n + $z -gt 0) { Msg ("{0} neue(s) Video(s) da!" -f ($n + $z)); $S.newv = $n + $z } else { Msg ("Alles aktuell - zuletzt geprueft {0} Uhr." -f (Get-Date -Format 'HH:mm')) } }

# ---------- Render-Ablauf (Zustandsmaschine, wird regelmaessig angestossen) ----------
$J = $null
function Blender-Path { if (Test-Path 'C:\blender-4.2\blender.exe') { return 'C:\blender-4.2\blender.exe' }
  foreach ($b in (Join-Path $R 'blender'), (Join-Path $TOOLS 'blender'), "$env:USERPROFILE\Desktop\Blender_LEER\blender") { $d = Get-ChildItem $b -Directory -Filter 'blender-4.2*' -ErrorAction SilentlyContinue | Select-Object -First 1; if ($d -and (Test-Path "$($d.FullName)\blender.exe")) { return "$($d.FullName)\blender.exe" } }; return $null }
function FF-Path { $f = Get-ChildItem $TOOLS -Recurse -Filter ffmpeg.exe -ErrorAction SilentlyContinue | Select-Object -First 1; if ($f) { return $f.FullName }; return $null }
function Zeit($s) { if ($s -lt 0) { return '' }; $t = [TimeSpan]::FromSeconds([math]::Round($s)); if ($t.TotalHours -ge 1) { return '{0} Std {1} Min' -f [int][math]::Floor($t.TotalHours), $t.Minutes }; if ($t.TotalMinutes -ge 1) { return '{0} Min' -f $t.Minutes }; return '{0} s' -f $t.Seconds }
function Reset-Video($v) {
  Get-ChildItem $v.dir -Directory -Filter 'sc*' -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
  Get-ChildItem $v.dir -Filter 'log*.txt*' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
  foreach ($f in 'clips', 'video_raw.mp4', 'subs.ass', 'assemble_log.txt', 'hook.mp4') { Remove-Item (Join-Path $v.dir $f) -Recurse -Force -ErrorAction SilentlyContinue }
  if (Test-Path $v.mp4) { Remove-Item $v.mp4 -Force -ErrorAction SilentlyContinue }
  LogIt "RESET $($v.name)"
}
function Jobs-Hash($v) { try { $fs = @(Join-Path $v.dir 'jobs.txt'); $sd = Join-Path $v.dir 'story'
    if (Test-Path $sd) { $fs += @(Get-ChildItem $sd -File | Sort-Object Name | ForEach-Object { $_.FullName }); $fs += (Join-Path $v.dir 'voice.mp3') }
    return (($fs | Where-Object { Test-Path $_ } | ForEach-Object { (Get-FileHash $_ -Algorithm MD5).Hash }) -join '') } catch { return '' } }
function Start-Render($name, $fast, $hook = $false) {
  if ($script:J) { return }; $v = Find-Video $name; if (-not $v) { return }
  $hf = Join-Path $v.dir '.jobs_hash'; $h = Jobs-Hash $v; $old = if (Test-Path $hf) { Get-Content $hf -Raw } else { '' }
  $stale = $false
  if ($old) { $stale = ($old.Trim() -ne $h) }
  else { for ($k = 0; $k -lt $v.jobs.Count; $k++) { if ((FrameCount (Join-Path $v.dir "sc$k")) -gt $v.jobs[$k].N) { $stale = $true } }
         if (Test-Path (Join-Path $v.dir "sc$($v.jobs.Count)")) { $stale = $true } }
  if ($stale -and $v.have -gt 0) { Msg 'Video wurde geaendert - alte Bilder werden geloescht ...'; Reset-Video $v; $v = Find-Video $name }
  Set-Content $hf $h -NoNewline
  if (-not $hook -and (Test-Path $v.mp4)) { Remove-Item $v.mp4 -ErrorAction SilentlyContinue }
  if ($hook -and -not (Test-Path (Join-Path $v.dir 'remotion.json'))) { Msg 'Die Hook-Vorschau gibt es nur fuer Kit-Videos.'; return }
  $script:J = @{ hook = $hook; hookN = [math]::Min(120, $v.total); fast = $fast; v = $v; i = 0; g = 0; gpus = @('OPTIX', 'CUDA', ''); p = $null; log = ''; t0 = Get-Date; begin = Get-Date; start = $v.have; phase = 'start'; kit = (ReadJson (Join-Path $v.dir 'remotion.json')); gls = @('angle', 'angle', 'swangle'); conc = @(2, 1, 1) }
  $S.busy = $true; $S.video = $name; $S.err = ''; $S.done = ''; LogIt "RENDER $name fast=$fast hook=$hook blender=$(Blender-Path)"; Step
}
function Step {
  $j = $script:J; if (-not $j) { return }; $v = $j.v
  if ($j.kit -and @('start', 'k_dlnode', 'k_install', 'k_render') -contains $j.phase) { Kit-Step; return }
  switch ($j.phase) {
    'start' { $B = Blender-Path; if ($B) { $j.B = $B; $j.phase = 'scene'; Next-Scene } else { Msg 'Blender 4.2 wird einmalig geladen (350 MB) ...'; $S.phase = 'Blender laden'; $dst = Join-Path $TOOLS 'blender'; New-Item -ItemType Directory -Force $dst | Out-Null
        $j.p = Start-Process cmd.exe "/c curl.exe -L -s -o `"$dst\b.zip`" https://download.blender.org/release/Blender4.2/blender-4.2.23-windows-x64.zip && tar.exe -xf `"$dst\b.zip`" -C `"$dst`" && del `"$dst\b.zip`"" -WindowStyle Hidden -PassThru; $j.phase = 'dl_blender' } }
    'dl_blender' { if ($j.p.HasExited) { $j.phase = 'start'; Step } }
    'scene' { if (-not $j.p) { Fail 'Blender laeuft nicht.'; return }
      if (-not (Test-Path $j.log) -and ((Get-Date) - $j.t0).TotalMinutes -gt 3) { Fail ("Blender startet nicht ({0}). Schick Claude ein Foto." -f $j.B); return }
      if ($j.p.HasExited) {
        if (Select-String -Path $j.log -Pattern 'ANIM OK' -Quiet) { New-Item -ItemType File -Force (Join-Path $v.dir "sc$($j.i)\done") | Out-Null; $j.i++; $j.g = 0; Next-Scene }
        elseif ($j.g -lt 2) { $j.g++; Next-Scene } else { Fail ("Fehler in Szene {0} - schick Claude die Datei {1}\log{2}.txt" -f ($j.i + 1), $v.name, $j.i) } }
      else { Progress } }
    'dl_ff' { if ($j.p.HasExited) { $j.phase = 'assemble'; Assemble } }
    'assemble' { if ($j.hook) { if (-not $j.p.HasExited) { return }
        if (Test-Path (Join-Path $v.dir 'hook.mp4')) { $S.pct = 100; $S.done = $v.name; $S.hookdone = $v.name; Msg ("Hook-Vorschau von {0} ist fertig." -f $v.title); [console]::beep(880, 200); $S.phase = 'fertig'; End-Job }
        else { Fail ("Hook-Vorschau fehlgeschlagen - schick Claude {0}\hook_log.txt" -f $v.name) }; return }
      if (-not $j.p.HasExited) { Asm-Progress; return }
      if ($true) { $tmp = Join-Path $v.dir 'final.mp4'
        if (Test-Path $tmp) { try { Copy-Item $tmp $v.mp4 -Force } catch { LogIt "Kopieren nach $($v.mp4) fehlgeschlagen: $_" } }
        $kl = Join-Path $v.dir 'klein.mp4'; if (Test-Path $kl) { $pd = Join-Path $FERTIG 'Pruefen'; New-Item -ItemType Directory -Force $pd | Out-Null
          try { Copy-Item $kl (Join-Path $pd (("$($v.title) - klein.mp4") -replace '[\\/:*?"<>|]', '_')) -Force } catch {} }
        $cv = Cover-Path $v.dir $v.total; if ($cv) { try { Copy-Item $cv (Join-Path $FERTIG (("$($v.title) - Titelbild.jpg") -replace '[\\/:*?"<>|]', '_')) -Force } catch {} }
        if (Test-Path $v.mp4) { try { Set-Content (Join-Path $v.dir 'render_info.json') (ConvertTo-Json @{ sek = [math]::Round(((Get-Date) - $j.begin).TotalSeconds); am = (Get-Date -Format 'dd.MM. HH:mm') }) -Encoding UTF8 } catch {}; $S.pct = 100; $S.done = $v.name; Msg ("Fertig! {0}.mp4 ist gespeichert." -f $v.title); [console]::beep(880, 200); [console]::beep(1175, 350); $S.phase = 'fertig'; End-Job }
        else { Fail ("Fehler beim Zusammenbauen - schick Claude {0}\assemble_log.txt" -f $v.name) } } }
  }
}
function Run-Hidden($exe, $args2, $log, $wd = $R) {
  # startet ein Programm unsichtbar und schreibt alles in $log (robuster als Start-Process -Redirect...)
  $line = '/c ""' + $exe + '" ' + $args2 + ' > "' + $log + '" 2>&1"'
  LogIt "START: cmd.exe $line"
  try { return Start-Process -FilePath cmd.exe -ArgumentList $line -WorkingDirectory $wd -WindowStyle Hidden -PassThru -ErrorAction Stop } catch { $S.err = "Start fehlgeschlagen: $_"; LogIt $S.err; return $null }
}
function Next-Scene { try { Next-Scene-Inner } catch { $S.err = "$_"; LogIt ("FEHLER in Szene-Start: $_ | " + $_.InvocationInfo.PositionMessage); Fail 'Szene konnte nicht gestartet werden.' } }
function Next-Scene-Inner {
  $j = $script:J; $v = $j.v
  while ($j.i -lt $v.jobs.Count -and (Test-Path (Join-Path $v.dir "sc$($j.i)\done"))) { $j.i++ }
  if ($j.i -ge $v.jobs.Count) { $j.phase = 'assemble'; Assemble; return }
  LogIt ("Szene {0} von {1}, Ordner {2}" -f $j.i, $v.jobs.Count, $v.dir)
  $job = $v.jobs[$j.i]; $out = Join-Path $v.dir "sc$($j.i)"; New-Item -ItemType Directory -Force $out | Out-Null
  $env:RBX = $R; $env:FPS = '24'; $env:SHAKE = '0'; $env:MOOD = $v.mood; $env:SAMP = '16'; $env:PCT = '67'; $env:FTLFILE = Join-Path $v.dir 'ftl.json'
  $env:SHOT = $job.Shot; $env:NFR = "$($job.N)"; $env:OUTD = $out; $env:GPU = $j.gpus[$j.g]; $env:ENGINE = $(if ($j.fast) { 'EEVEE' } else { '' }); $env:KEVIN = 'a'; $env:CAMV = "$($job.V)"
  $ee = ReadJson (Join-Path $R 'eevee.json'); foreach ($k in 'EE_SUN', 'EE_FILL', 'EE_WORLD', 'EE_EXP', 'EEVEE_SAMP') { if ($ee -and $ee.$k) { Set-Item "env:$k" "$($ee.$k)" } else { Remove-Item "env:$k" -ErrorAction SilentlyContinue } }
  $j.log = Join-Path $v.dir "log$($j.i).txt"; $j.t0 = Get-Date; $S.phase = 'Rendern'
  $j.p = Run-Hidden $j.B ('-b -P "' + $R + '\anim.py"') $j.log; $j.phase = 'scene'
  if (-not $j.p) { Fail ("Blender konnte nicht gestartet werden ({0}). Schick Claude ein Foto." -f $j.B) }
}
function Assemble {
  $j = $script:J; $v = $j.v; $ff = FF-Path
  if (-not $ff) { if ($j.phase -ne 'dl_ff') { Msg 'ffmpeg wird einmalig geladen (150 MB) ...'; $S.phase = 'ffmpeg laden'
      $j.p = Start-Process cmd.exe "/c curl.exe -L -s -o `"$TOOLS\ff.zip`" https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip && tar.exe -xf `"$TOOLS\ff.zip`" -C `"$TOOLS`" && del `"$TOOLS\ff.zip`"" -WindowStyle Hidden -PassThru; $j.phase = 'dl_ff'; return }
    Fail 'ffmpeg konnte nicht geladen werden.'; return }
  if ($j.hook) { $pad = "$($v.total - 1)".Length; $hk = Join-Path $v.dir 'hook.mp4'; Remove-Item $hk -ErrorAction SilentlyContinue; Msg 'Baue die Hook-Vorschau ...'; $S.phase = 'Hook-Vorschau'
    $aud = Join-Path $v.dir 'voice.mp3'; $sec = '{0:0.###}' -f ($j.hookN / 30.0) -replace ',', '.'
    $j.p = Run-Hidden $ff ('-y -framerate 30 -i "' + $v.dir + '\sc0\f_%0' + $pad + 'd.jpg" -i "' + $aud + '" -frames:v ' + $j.hookN + ' -t ' + $sec + ' -vf scale=540:960 -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "' + $hk + '"') (Join-Path $v.dir 'hook_log.txt')
    $j.phase = 'assemble'; if (-not $j.p) { Fail 'Hook-Vorschau konnte nicht gebaut werden.' }; return }
  Msg 'Alle Bilder fertig - baue das Video mit Stimme und Untertiteln ...'; $S.phase = 'Zusammenbauen'; $alog = Join-Path $v.dir 'assemble_log.txt'
  $tmp = Join-Path $v.dir 'final.mp4'; Remove-Item $tmp -ErrorAction SilentlyContinue; Remove-Item (Join-Path $v.dir 'klein.mp4') -ErrorAction SilentlyContinue
  if ($j.kit) { $pad = "$($v.total - 1)".Length; $fps = $(if ($j.kit.fps) { $j.kit.fps } else { 30 })
    $pf = Join-Path $v.dir 'ff_progress.txt'; Remove-Item $pf -ErrorAction SilentlyContinue
    # Ton: wenn im (privaten) Kit eine Fassung mit Musik liegt (public\<voice>\voice_musik.mp3), die nehmen - sonst voice.mp3 aus dem Video-Ordner
    $aud = Join-Path $v.dir 'voice.mp3'; $vm = Join-Path $KIT "public\$($j.kit.voice)\voice_musik.mp3"; if (Test-Path $vm) { $aud = $vm }
    $j.p = Run-Hidden $ff ('-y -progress "' + $pf + '" -framerate ' + $fps + ' -i "' + $v.dir + '\sc0\f_%0' + $pad + 'd.jpg" -i "' + $aud + '" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -af apad -shortest -movflags +faststart "' + $tmp + '" -vf scale=432:768 -c:v libx264 -preset veryfast -crf 31 -pix_fmt yuv420p -c:a aac -b:a 64k -af apad -shortest -movflags +faststart "' + (Join-Path $v.dir 'klein.mp4') + '"') $alog }
  else { $j.p = Run-Hidden $j.B ('-b --python-exit-code 1 -P "' + $R + '\studio_assemble.py" -- "' + $v.dir + '" "' + $ff + '" "' + $tmp + '"') $alog }
  $j.phase = 'assemble'
  if (-not $j.p) { Fail 'Zusammenbauen konnte nicht gestartet werden.' }
}
function Asm-Progress {
  $j = $script:J; $v = $j.v; $pf = Join-Path $v.dir 'ff_progress.txt'; if (-not (Test-Path $pf)) { return }
  try { $txt = [IO.File]::ReadAllText($pf) } catch { return }
  $m = [regex]::Matches($txt, 'frame=(\d+)'); if ($m.Count -eq 0) { return }
  $fr = [int]$m[$m.Count - 1].Groups[1].Value; $pct = [math]::Min(99, [math]::Round(100 * $fr / [math]::Max(1, $v.total)))
  $S.pct = $pct; Msg ("Baue das Video mit Stimme und Untertiteln ... {0} %" -f $pct)
}
function Progress {
  if ($S.err) { return }
  $j = $script:J; $v = $j.v; $all = 0; for ($k = 0; $k -lt $v.jobs.Count; $k++) { $all += FrameCount (Join-Path $v.dir "sc$k") }
  $made = $all - $j.start; $el = ((Get-Date) - $j.begin).TotalSeconds; $per = if ($made -gt 2) { $el / $made } else { -1 }
  $S.pct = [math]::Round(100 * $all / [math]::Max(1, $v.total), 1); $S.scene = $j.i + 1; $S.scenes = $v.jobs.Count
  $S.cur = FrameCount (Join-Path $v.dir "sc$($j.i)"); $S.curN = $v.jobs[$j.i].N
  $S.eta = if ($per -gt 0) { Zeit (($v.total - $all) * $per + 60) } else { '' }; $S.spf = if ($per -gt 0) { '{0:N1}' -f $per } else { '' }
  Msg $(if ($S.cur -eq 0) { "Szene $($S.scene) wird aufgebaut ... " + (Zeit ((Get-Date) - $j.t0).TotalSeconds) } else { "Szene $($S.scene) von $($S.scenes)  -  Bild $($S.cur) von $($S.curN)" })
}
function Fail($t) { if ($S.err) { $t = "$t  (Grund: $($S.err))" }; LogIt "FAIL: $t"; $S.err = $t; Msg $t; $S.phase = 'Fehler'; End-Job }
function End-Job { $script:J = $null; $S.busy = $false }
function Stop-Job { $j = $script:J; if ($j -and $j.p -and -not $j.p.HasExited) { try { & taskkill.exe /T /F /PID $j.p.Id | Out-Null } catch {} }; Msg 'Gestoppt. Beim naechsten Rendern geht es an der Stelle weiter.'; $S.phase = ''; End-Job }

# ---------- PC-Render mit dem Kit (Remotion + Node.js), fuer Videos mit remotion.json ----------
$KIT = Join-Path $R 'kit\code'
$NODE_ZIP = 'https://nodejs.org/dist/v22.12.0/node-v22.12.0-win-x64.zip'
function Node-Dir { $d = Get-ChildItem $TOOLS -Directory -Filter 'node-v*' -ErrorAction SilentlyContinue | Select-Object -First 1; if ($d -and (Test-Path "$($d.FullName)\node.exe")) { return $d.FullName }
  $c = Get-Command node.exe -ErrorAction SilentlyContinue; if ($c) { return (Split-Path $c.Source) }; return $null }
function Kit-Cli { return (Join-Path $KIT 'node_modules\@remotion\cli\remotion-cli.js') }
function Kit-Step {
  $j = $script:J; $v = $j.v
  switch ($j.phase) {
    'start' {
      if (-not (Test-Path (Join-Path $KIT 'package.json'))) { Fail 'Das Kit fehlt: lege kit.zip von Claude in den Ordner NEU und klicke auf Aktualisieren.'; return }
      $nd = Node-Dir
      if (-not $nd) { Msg 'Node.js wird einmalig geladen (30 MB) ...'; $S.phase = 'Node laden'
        $j.p = Start-Process cmd.exe "/c curl.exe -L -s -o `"$TOOLS\node.zip`" $NODE_ZIP && tar.exe -xf `"$TOOLS\node.zip`" -C `"$TOOLS`" && del `"$TOOLS\node.zip`"" -WindowStyle Hidden -PassThru; $j.phase = 'k_dlnode'; return }
      $j.nd = $nd; if ($env:PATH -notlike "$nd;*") { $env:PATH = "$nd;$env:PATH" }
      $lhF = Join-Path $KIT 'node_modules\.lockhash'; if ((Test-Path (Kit-Cli)) -and -not (Test-Path $lhF)) { Set-Content $lhF (Lock-Hash) -NoNewline }
      $relock = (Test-Path $lhF) -and ("$(Get-Content $lhF -Raw)".Trim() -ne (Lock-Hash))
      if ($relock -or -not (Test-Path (Kit-Cli))) { Msg 'Programm wird eingerichtet (dauert ca. 5-10 Min) ...'; $S.phase = 'Einrichten'
        $j.log = Join-Path $v.dir 'install_log.txt'; $j.p = Run-Hidden (Join-Path $nd 'npm.cmd') 'ci --no-audit --no-fund' $j.log $KIT; $j.phase = 'k_install'
        if (-not $j.p) { Fail 'npm konnte nicht gestartet werden.' }; return }
      Kit-Render }
    'k_dlnode' { if ($j.p.HasExited) { if (Node-Dir) { $j.phase = 'start'; Kit-Step } else { Fail 'Node.js konnte nicht geladen werden (Internet?).' } } }
    'k_install' { if ($j.p.HasExited) { if (Test-Path (Kit-Cli)) { Set-Content (Join-Path $KIT 'node_modules\.lockhash') (Lock-Hash) -NoNewline; $j.phase = 'start'; Kit-Step } else { Fail ("Einrichten fehlgeschlagen - schick Claude die Datei {0}\install_log.txt" -f $v.name) } } }
    'k_render' {
      if ($j.p.HasExited) {
        if ($j.hook -and (Hook-Ready $v $j.hookN)) { Assemble }
        elseif ((FrameCount (Join-Path $v.dir 'sc0')) -ge $v.total) { New-Item -ItemType File -Force (Join-Path $v.dir 'sc0\done') | Out-Null; Assemble }
        elseif ($j.g -lt 2) { $j.g++; LogIt "Kit-Render neu (Versuch $($j.g), gl=$($j.gls[$j.g]))"; Kit-Render }
        else { Fail ("Fehler beim Rendern - schick Claude die Datei {0}\log0.txt" -f $v.name) } }
      elseif (-not (Test-Path (Join-Path $v.dir 'sc0\f_*.jpg')) -and $S.cur -eq 0) { Msg ("Programm startet und baut die Stadt ... " + (Zeit ((Get-Date) - $j.t0).TotalSeconds)) }
      else { Progress } }
  }
}
function Hook-Ready($v, $n) { $pad = "$($v.total - 1)".Length; for ($i = 0; $i -lt $n; $i++) { if (-not (Test-Path (Join-Path $v.dir ('sc0\f_' + "$i".PadLeft($pad, '0') + '.jpg')))) { return $false } }; return $true }
function Kit-Render {
  $j = $script:J; $v = $j.v; $k = $j.kit; $out = Join-Path $v.dir 'sc0'; New-Item -ItemType Directory -Force $out | Out-Null
  if ((Test-Path (Join-Path $out 'done')) -or ($j.hook -and (Hook-Ready $v $j.hookN))) { Assemble; return }
  & robocopy.exe (Join-Path $v.dir 'story') (Join-Path $KIT "src\videos\$($k.video)") /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
  $pd = Join-Path $KIT "public\$($k.voice)"; New-Item -ItemType Directory -Force $pd | Out-Null; Copy-Item (Join-Path $v.dir 'voice.mp3') (Join-Path $pd 'voice.mp3') -Force
  # weitermachen wo es aufgehoert hat (die letzten Bilder sicherheitshalber neu)
  Get-ChildItem $out -Filter 'f_*.jpg' -ErrorAction SilentlyContinue | Sort-Object LastWriteTime | Select-Object -Last 12 | Remove-Item -Force -ErrorAction SilentlyContinue
  $pad = "$($v.total - 1)".Length; $from = 0; $last = if ($j.hook) { $j.hookN - 1 } else { $v.total - 1 }
  while ($from -lt $v.total -and (Test-Path (Join-Path $out ('f_' + "$from".PadLeft($pad, '0') + '.jpg')))) { $from++ }
  $env:VIDEO = $k.video; Remove-Item env:REMOTION_LOOK -ErrorAction SilentlyContinue
  $j.log = Join-Path $v.dir 'log0.txt'; $j.t0 = Get-Date; $S.phase = 'Rendern'; $j.i = 0
  LogIt "KIT $($k.video) Bilder $from-$last gl=$($j.gls[$j.g]) parallel=$($j.conc[$j.g])"
  $a = '"' + (Kit-Cli) + '" render src/index.ts Video "' + $out + '" --sequence --image-format=jpeg --jpeg-quality=92 --image-sequence-pattern="f_[frame].jpg" --muted --timeout=300000 --concurrency=' + $j.conc[$j.g] + ' --gl=' + $j.gls[$j.g] + ' --frames=' + $from + '-' + $last
  $j.p = Run-Hidden (Join-Path $j.nd 'node.exe') $a $j.log $KIT; $j.phase = 'k_render'
  if (-not $j.p) { Fail 'Das Programm konnte nicht gestartet werden.' }
}


# ---------- Pruefen + Feedback an Claude (privater Ordner unioox/story-kit, Zweig "feedback") ----------
function GH($method, $url, $bodyFile) { $tok = "$(Get-Content $KITTOK -Raw -ErrorAction SilentlyContinue)".Trim(); if (-not $tok) { return $null }
  $a = @('-s', '-X', $method, '-H', "Authorization: Bearer $tok", '-H', 'User-Agent: story-studio', '-H', 'Accept: application/vnd.github+json')
  if ($bodyFile) { $a += @('-H', 'Content-Type: application/json', '--data-binary', "@$bodyFile") }
  $out = & curl.exe @a $url; try { return ($out -join "`n") | ConvertFrom-Json } catch { return $null } }
$GHR = 'https://api.github.com/repos/unioox/story-kit'
function Ensure-FeedbackBranch { $b = GH 'GET' "$GHR/git/ref/heads/feedback" $null; if ($b -and $b.object.sha) { return $true }
  $m = GH 'GET' "$GHR/git/ref/heads/main" $null; if (-not ($m -and $m.object.sha)) { return $false }
  $bf = Join-Path $env:TEMP 'gh_ref.json'; [IO.File]::WriteAllText($bf, (ConvertTo-Json @{ ref = 'refs/heads/feedback'; sha = $m.object.sha } -Compress))
  $r = GH 'POST' "$GHR/git/refs" $bf; return [bool]($r -and $r.object.sha) }
function GH-Put($path, [byte[]]$bytes, $msg) { $u = "$GHR/contents/$path"; $cur = GH 'GET' "$($u)?ref=feedback" $null
  # build the JSON by hand: ConvertTo-Json is extremely slow for a big base64 string in Windows PowerShell
  $sha = if ($cur -and $cur.sha) { ',"sha":"' + $cur.sha + '"' } else { '' }
  $json = '{"message":' + (ConvertTo-Json "$msg") + ',"branch":"feedback"' + $sha + ',"content":"' + [Convert]::ToBase64String($bytes) + '"}'
  $bf = Join-Path $env:TEMP 'gh_body.json'; [IO.File]::WriteAllText($bf, $json); $r = GH 'PUT' $u $bf; return [bool]($r -and $r.content) }
function Send-FigFeedback($fb) {
  if (-not (Test-Path $KITTOK)) { return 'Kein Kit-Schluessel eingetragen.' }
  if (-not (Ensure-FeedbackBranch)) { return 'GitHub nicht erreichbar oder der Schluessel darf nicht schreiben.' }
  $stamp = Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'
  $js = ConvertTo-Json ([ordered]@{ art = 'figuren'; gesendet = (Get-Date -Format 'yyyy-MM-dd HH:mm'); wahl = @($fb.wahl); idee = "$($fb.idee)" }) -Depth 5
  if (GH-Put "feedback/figuren/$stamp/wahl.json" ([Text.Encoding]::UTF8.GetBytes($js)) 'Figuren-Feedback') { LogIt "FIGUREN-FEEDBACK gesendet $stamp"; return 'ok' }; return 'Hochladen fehlgeschlagen.' }
function Send-Feedback($v, $fb) {
  LogIt "FEEDBACK: sende $(@($fb.notes).Count) Notizen fuer $($v.name)"
  if (-not (Test-Path $KITTOK)) { return 'Kein Kit-Schluessel eingetragen.' }
  if (-not (Ensure-FeedbackBranch)) { return 'GitHub nicht erreichbar oder der Schluessel darf nicht schreiben (Contents: Read and write noetig).' }
  $stamp = Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'; $base = "feedback/$($v.name)/$stamp"
  $notes = [ordered]@{ video = $v.title; ordner = $v.name; gesendet = (Get-Date -Format 'yyyy-MM-dd HH:mm'); notizen = @($fb.notes); idee = "$($fb.idea)"; bilder = @() }
  $i = 0; foreach ($im in @($fb.images)) { if (-not $im.b64) { continue }; $i++; $ext = if ($im.name -match '\.(png|jpe?g|webp)$') { $matches[1] } else { 'jpg' }
    $fn = "bild$i.$ext"; if (GH-Put "$base/$fn" ([Convert]::FromBase64String($im.b64)) "Feedback-Bild $fn") { $notes.bilder += $fn } }
  $kl = Join-Path $v.dir 'klein.mp4'; if ($fb.withVideo -and (Test-Path $kl)) { if (GH-Put "$base/klein.mp4" ([IO.File]::ReadAllBytes($kl)) 'Feedback-Video') { $notes.video_datei = 'klein.mp4' } }
  $js = ConvertTo-Json $notes -Depth 5; Set-Content (Join-Path $v.dir "feedback_$stamp.json") $js -Encoding UTF8
  if (GH-Put "$base/notizen.json" ([Text.Encoding]::UTF8.GetBytes($js)) "Feedback $($v.title)") { LogIt "FEEDBACK gesendet $base"; return 'ok' }; return 'Hochladen fehlgeschlagen.' }
function Send-Range($ctx, $p, $type = 'video/mp4') {
  if (-not ($p -and (Test-Path $p))) { Send $ctx '' 'text/plain' 404; return }
  $fs = [IO.File]::OpenRead($p); $len = $fs.Length; $r = $ctx.Response; $r.ContentType = $type; $r.Headers.Add('Accept-Ranges', 'bytes'); $a = [long]0; $b = $len - 1
  $rg = $ctx.Request.Headers['Range']; if ($rg -and $rg -match 'bytes=(\d*)-(\d*)') { if ($matches[1]) { $a = [long]$matches[1] }; if ($matches[2]) { $b = [math]::Min([long]$matches[2], $len - 1) }; $r.StatusCode = 206; $r.Headers.Add('Content-Range', "bytes $a-$b/$len") }
  $n = $b - $a + 1; $r.ContentLength64 = $n; [void]$fs.Seek($a, 'Begin'); $buf = New-Object byte[] 262144; $left = $n
  try { while ($left -gt 0) { $k = $fs.Read($buf, 0, [int][math]::Min($buf.Length, $left)); if ($k -le 0) { break }; $r.OutputStream.Write($buf, 0, $k); $left -= $k } } catch {}
  $fs.Close(); try { $r.Close() } catch {} }

# ---------- HTTP ----------
function Send($ctx, $body, $type = 'application/json; charset=utf-8', $code = 200) {
  $r = $ctx.Response; $r.StatusCode = $code; $r.ContentType = $type; $r.Headers.Add('Cache-Control', 'no-store')
  $bytes = if ($body -is [byte[]]) { $body } else { [Text.Encoding]::UTF8.GetBytes([string]$body) }
  $r.ContentLength64 = $bytes.Length; try { $r.OutputStream.Write($bytes, 0, $bytes.Length) } catch {}; $r.Close()
}
function SendFile($ctx, $p) { if ($p -and (Test-Path $p)) { Send $ctx ([IO.File]::ReadAllBytes($p)) 'image/jpeg' } else { Send $ctx '' 'text/plain' 404 } }
function Thumb($v, $live = $false) {
  if ($live -or $v.have -gt 0) { for ($k = $v.jobs.Count - 1; $k -ge 0; $k--) { $f = Get-ChildItem (Join-Path $v.dir "sc$k") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue | Sort-Object Name | Select-Object -Last 1; if ($f) { return $f.FullName } } }
  $p = Join-Path $v.dir 'vorschau.jpg'; if (Test-Path $p) { return $p }; return $null
}
$lastPing = Get-Date; $lastSync = Get-Date '2000-01-01'
if ($args -notcontains 'noopen') { Open-App }
while ($L.IsListening) {
  $task = $L.GetContextAsync()
  while (-not $task.Wait(700)) {
    try { Step } catch { $S.err = "$_"; LogIt ("FEHLER: $_ | " + $_.InvocationInfo.PositionMessage) }
    if (-not $script:J -and ((Get-Date) - $lastSync).TotalMinutes -ge 15) { $lastSync = Get-Date; Do-Sync }
    if ($script:RESTART -and -not $script:J) { LogIt 'UPDATE: Studio startet neu'; $L.Stop(); Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', "`"$R\studio_server.ps1`"", 'noopen' -WindowStyle Hidden; exit }
    if (-not $script:J -and ((Get-Date) - $lastPing).TotalSeconds -gt 45) { $L.Stop(); break }
  }
  if (-not $L.IsListening) { break }
  $ctx = $task.Result; $q = $ctx.Request.QueryString; $path = $ctx.Request.Url.AbsolutePath; $lastPing = Get-Date
  try {
    switch ($path) {
      '/' { Send $ctx ([IO.File]::ReadAllText((Join-Path $R 'studio.html'), [Text.Encoding]::UTF8)) 'text/html; charset=utf-8' }
      '/api/videos' { $vs = @(Get-Videos | Select-Object name, title, hidden, mb, ri, total, have, status, len, scenes, caption, hashtags, pin, post, kit, hook, nachricht, cover); Send $ctx (ConvertTo-Json @{ videos = $vs; where = $FERTIG } -Depth 4) }
      '/api/state' { Send $ctx (ConvertTo-Json $S -Depth 3) }
      '/api/hook' { $S.hookdone = ''; Start-Render $q['v'] $false $true; Send $ctx '{"ok":true}' }
      '/hookvid' { $v = Find-Video $q['v']; Send-Range $ctx $(if ($v) { Join-Path $v.dir 'hook.mp4' }) }
      '/cover' { $v = Find-Video $q['v']; SendFile $ctx $(if ($v) { Cover-Path $v.dir $v.total }) }
      '/api/cover' { $v = Find-Video $q['v']; $ok = $false; if ($v) { $cv = Cover-Path $v.dir $v.total; if ($cv) { Copy-Item $cv (Join-Path $FERTIG (("$($v.title) - Titelbild.jpg") -replace '[\\/:*?"<>|]', '_')) -Force; $ok = $true; Msg 'Titelbild liegt im Ordner mit den fertigen Videos.' } }; Send $ctx (ConvertTo-Json @{ ok = $ok }) }
      '/api/render' { Start-Render $q['v'] ($q['fast'] -eq '1'); Send $ctx '{"ok":true}' }
      '/api/stop' { Stop-Job; Send $ctx '{"ok":true}' }
      '/api/reset' { if (-not $script:J) { $v = Find-Video $q['v']; if ($v) { Reset-Video $v; Msg ("Alle Bilder von '{0}' geloescht - bereit zum Neu-Rendern." -f $v.title) } }; Send $ctx '{"ok":true}' }
      '/api/hide' { if ($q['v']) { Set-Hidden $q['v'] ($q['on'] -eq '1') }; Send $ctx '{"ok":true}' }
      '/api/statistik' { $p = Join-Path $R 'statistik.json'; if (Test-Path $p) { Send $ctx ([IO.File]::ReadAllBytes($p)) } else { Send $ctx '{"videos":[]}' } }
      '/api/figuren' { $p = Join-Path $R 'figuren\figuren.json'; if (Test-Path $p) { Send $ctx ([IO.File]::ReadAllBytes($p)) } else { Send $ctx '{"figuren":[]}' } }
      '/fbild' { $n = "$($q['n'])"; $p = $null; if ($n -match '^[A-Za-z0-9_.-]+\.(jpg|png)$') { $p = Join-Path $R "figuren\$n" }; SendFile $ctx $p }
      '/api/figfeedback' { $body = (New-Object IO.StreamReader($ctx.Request.InputStream, [Text.Encoding]::UTF8)).ReadToEnd(); $res = Send-FigFeedback ($body | ConvertFrom-Json)
        Msg $(if ($res -eq 'ok') { 'Figuren-Feedback ist bei Claude angekommen.' } else { "Figuren-Feedback nicht gesendet: $res" }); Send $ctx (ConvertTo-Json @{ ok = ($res -eq 'ok'); msg = $res }) }
      '/api/zeitleiste' { $v = Find-Video $q['v']; $p = if ($v) { Join-Path $v.dir 'zeitleiste.json' }; if ($p -and (Test-Path $p)) { Send $ctx ([IO.File]::ReadAllBytes($p)) } else { Send $ctx '{}' } }
      '/zbild' { $v = Find-Video $q['v']; $n = 0; [void][int]::TryParse("$($q['n'])", [ref]$n); SendFile $ctx $(if ($v) { Join-Path $v.dir ('zeitleiste\{0:D2}.jpg' -f $n) }) }
      '/stimme' { $v = Find-Video $q['v']; Send-Range $ctx $(if ($v) { Join-Path $v.dir 'voice.mp3' }) 'audio/mpeg' }
      '/video' { $v = Find-Video $q['v']; $p = $null; if ($v) { $p = Join-Path $v.dir 'klein.mp4'; if (-not (Test-Path $p)) { $p = $v.mp4 } }; Send-Range $ctx $p }
      '/api/scenes' { $v = Find-Video $q['v']; $js = '{}'; if ($v) { $tl = Join-Path $v.dir 'story\timeline.ts'; if (Test-Path $tl) { $m = [regex]::Match((Get-Content $tl -Raw -Encoding UTF8), 'SHOT_REAL: Record<string, number> = (\{.*?\});'); if ($m.Success) { $js = $m.Groups[1].Value } } }; Send $ctx $js }
      '/api/feedback' { $body = (New-Object IO.StreamReader($ctx.Request.InputStream, [Text.Encoding]::UTF8)).ReadToEnd(); $fb = $body | ConvertFrom-Json; $v = Find-Video $fb.v
        $res = if ($v) { Send-Feedback $v $fb } else { 'Video nicht gefunden.' }
        Msg $(if ($res -eq 'ok') { 'Feedback ist bei Claude angekommen! Schreib im Chat: Feedback ist da.' } else { "Feedback nicht gesendet: $res" }); Send $ctx (ConvertTo-Json @{ ok = ($res -eq 'ok'); msg = $res }) }
      '/api/claude' { Start-Process 'https://claude.ai/code'; Send $ctx '{"ok":true}' }
      '/api/kitkey' { $k = "$($q['k'])".Trim(); if ($k) { Set-Content $KITTOK $k -NoNewline -Encoding ASCII; $r2 = Sync-Kit
          Msg $(if ($r2 -lt 0) { 'Der Schluessel funktioniert nicht - bitte nochmal pruefen.' } elseif ($r2 -gt 0) { 'Schluessel gespeichert - Kit wurde geladen. Ab jetzt automatisch!' } else { 'Schluessel gespeichert - Kit ist aktuell. Ab jetzt automatisch!' }) }
        Send $ctx '{"ok":true}' }
      '/api/sync' { if (-not $script:J) { Do-Sync }; Send $ctx '{"ok":true}' }
      '/api/open' { $v = Find-Video $q['v']; if ($v -and (Test-Path $v.mp4)) { Start-Process $v.mp4 }; Send $ctx '{"ok":true}' }
      '/api/folder' { Start-Process explorer.exe $FERTIG; Send $ctx '{"ok":true}' }
      '/api/where' { $dlg = New-Object Windows.Forms.FolderBrowserDialog; $dlg.Description = 'Wohin sollen die fertigen Videos? (z. B. Google Drive > Meine Ablage > TikTok)'; $dlg.SelectedPath = $FERTIG
        $top = New-Object Windows.Forms.Form; $top.TopMost = $true
        if ($dlg.ShowDialog($top) -eq 'OK') { $FERTIG = $dlg.SelectedPath; @{ fertig = $FERTIG } | ConvertTo-Json | Set-Content $CFGFILE -Encoding UTF8; Msg 'Speicherort gespeichert.' }; $top.Dispose(); Send $ctx '{"ok":true}' }
      '/thumb' { $v = Find-Video $q['v']; SendFile $ctx $(if ($v) { Thumb $v ($q['live'] -eq '1') }) }
      default { Send $ctx 'not found' 'text/plain' 404 }
    }
  } catch { LogIt ("FEHLER bei $path : $_ | " + $_.InvocationInfo.PositionMessage); try { Send $ctx (ConvertTo-Json @{ error = "$_" }) 'application/json' 500 } catch {} }
}
