# Story Studio - Videos auswählen und mit einem Klick rendern
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()
$R = Split-Path -Parent $MyInvocation.MyCommand.Path; Set-Location $R
$NEU = Join-Path $R 'NEU'; $FERTIG = Join-Path $R 'FERTIG'; $TOOLS = Join-Path $R 'tools'
# eigener Speicherort (z. B. Google-Drive-Ordner) - liegt nur auf diesem PC
$CFGFILE = Join-Path $R 'studio_config.json'
if (Test-Path $CFGFILE) { try { $sc = Get-Content $CFGFILE -Raw -Encoding UTF8 | ConvertFrom-Json; if ($sc.fertig -and (Test-Path $sc.fertig)) { $FERTIG = $sc.fertig } } catch {} }
foreach ($d in $NEU, $FERTIG, $TOOLS) { New-Item -ItemType Directory -Force $d | Out-Null }

function Zeit($s) { if ($s -lt 0) { return '?' }; $t = [TimeSpan]::FromSeconds([math]::Round($s)); if ($t.TotalHours -ge 1) { return '{0} Std {1} Min' -f [int][math]::Floor($t.TotalHours), $t.Minutes }; if ($t.TotalMinutes -ge 1) { return '{0} Min' -f $t.Minutes }; return '{0} s' -f $t.Seconds }
function ReadJson($p) { if (Test-Path $p) { return Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json }; return $null }

# ---------- NEU-Ordner einlesen ----------
function Import-Neu {
  $n = 0
  foreach ($z in Get-ChildItem $NEU -Filter *.zip -ErrorAction SilentlyContinue) {
    & tar.exe -xf $z.FullName -C $R
    New-Item -ItemType Directory -Force (Join-Path $NEU 'erledigt') | Out-Null
    Move-Item $z.FullName (Join-Path $NEU "erledigt\$($z.Name)") -Force; $n++
  }
  return $n
}
# ---------- Videos finden ----------
function Get-Videos {
  Get-ChildItem $R -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'jobs.txt') } | Sort-Object Name | ForEach-Object {
    $d = $_.FullName; $cfg = ReadJson (Join-Path $d 'video.json')
    $jobs = Get-Content (Join-Path $d 'jobs.txt') | Where-Object { $_.Trim() } | ForEach-Object { $a = $_ -split '\s+'; [pscustomobject]@{ Shot = $a[0]; N = [int]$a[1] } }
    $tot = ($jobs | Measure-Object N -Sum).Sum; $have = 0
    for ($k = 0; $k -lt @($jobs).Count; $k++) { $have += @(Get-ChildItem (Join-Path $d "sc$k") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue).Count }
    $title = if ($cfg -and $cfg.title) { $cfg.title } else { $_.Name }
    $mp4 = Join-Path $FERTIG ("$title.mp4" -replace '[\\/:*?"<>|]', '_')
    $st = if (Test-Path $mp4) { 'FERTIG' } elseif ($have -ge $tot) { 'Bilder fertig' } elseif ($have -gt 0) { 'halb fertig' } else { 'neu' }
    [pscustomobject]@{ Name = $_.Name; Dir = $d; Title = $title; Jobs = @($jobs); Total = $tot; Have = $have; Status = $st; Mp4 = $mp4; Cfg = $cfg }
  }
}
# ---------- Werkzeuge ----------
function Get-Blender {
  if (Test-Path 'C:\blender-4.2\blender.exe') { return 'C:\blender-4.2\blender.exe' }
  foreach ($base in (Join-Path $R 'blender'), (Join-Path $TOOLS 'blender')) {
    $d = Get-ChildItem $base -Directory -Filter 'blender-4.2*' -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($d -and (Test-Path "$($d.FullName)\blender.exe")) { return "$($d.FullName)\blender.exe" }
  }
  Set-Status 'Blender 4.2 wird einmalig geladen (350 MB) ...'
  $dst = Join-Path $TOOLS 'blender'; New-Item -ItemType Directory -Force $dst | Out-Null
  & curl.exe -L -s -o "$dst\b.zip" https://download.blender.org/release/Blender4.2/blender-4.2.23-windows-x64.zip
  & tar.exe -xf "$dst\b.zip" -C $dst; Remove-Item "$dst\b.zip" -ErrorAction SilentlyContinue
  return Get-Blender
}
function Get-FFmpeg {
  $f = Get-ChildItem $TOOLS -Recurse -Filter ffmpeg.exe -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($f) { return $f.FullName }
  Set-Status 'ffmpeg wird einmalig geladen (ca. 150 MB) ...'
  & curl.exe -L -s -o "$TOOLS\ff.zip" https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip
  & tar.exe -xf "$TOOLS\ff.zip" -C $TOOLS; Remove-Item "$TOOLS\ff.zip" -ErrorAction SilentlyContinue
  $f = Get-ChildItem $TOOLS -Recurse -Filter ffmpeg.exe -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($f) { return $f.FullName }; return $null
}

# ---------- Online: neue Videos von Claude automatisch holen ----------
$REPO_ZIP = 'https://github.com/unioox/story-studio/archive/refs/heads/main.zip'
function Sync-Online {
  $tmp = Join-Path $env:TEMP 'story-studio-sync'; Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue; New-Item -ItemType Directory -Force $tmp | Out-Null
  & curl.exe -L -s -f -o "$tmp\s.zip" $REPO_ZIP
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path "$tmp\s.zip")) { return -1 }
  & tar.exe -xf "$tmp\s.zip" -C $tmp
  $src = Get-ChildItem $tmp -Directory | Select-Object -First 1; if (-not $src) { return -1 }
  $before = @(Get-ChildItem $R -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'jobs.txt') } | ForEach-Object { $_.Name })
  & robocopy.exe $src.FullName $R /E /NFL /NDL /NJH /NJS /NP | Out-Null
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
  $after = @(Get-ChildItem $R -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'jobs.txt') } | ForEach-Object { $_.Name })
  return @($after | Where-Object { $before -notcontains $_ }).Count
}
function Update-All {
  if ($script:job) { return }
  Set-Status 'Suche neue Videos von Claude ...'
  $n = Sync-Online; $z = Import-Neu; Refresh-List
  if ($n -lt 0) { Set-Status 'Kein Internet / Online-Ordner nicht erreichbar - lokale Videos werden angezeigt.' }
  elseif ($n + $z -gt 0) { Set-Status ("{0} neue(s) Video(s) da!  Auswaehlen und RENDERN drücken." -f ($n + $z)); [console]::beep(988, 150); [console]::beep(1319, 250) }
  else { Set-Status ('Alles aktuell (zuletzt geprüft: {0}). Video auswählen und RENDERN drücken.' -f (Get-Date -Format 'HH:mm')) }
}

# ---------- Fenster ----------
$C_BG = [Drawing.Color]::FromArgb(22, 22, 30); $C_PANEL = [Drawing.Color]::FromArgb(34, 34, 46); $C_GOLD = [Drawing.Color]::FromArgb(255, 205, 60); $C_TXT = [Drawing.Color]::FromArgb(235, 235, 240); $C_DIM = [Drawing.Color]::FromArgb(150, 150, 165)
$F = New-Object Windows.Forms.Form; $F.Text = 'Story Studio'; $F.ClientSize = New-Object Drawing.Size(1180, 760); $F.StartPosition = 'CenterScreen'; $F.MinimumSize = New-Object Drawing.Size(1100, 760)
$F.BackColor = $C_BG; $F.ForeColor = $C_TXT; $F.Font = New-Object Drawing.Font('Segoe UI', 10)
function Lbl($t, $x, $y, $w, $h, $size = 10, $col = $C_TXT, $style = 'Regular') { $l = New-Object Windows.Forms.Label; $l.Text = $t; $l.Location = "$x,$y"; $l.Size = "$w,$h"; $l.ForeColor = $col; $l.Font = New-Object Drawing.Font('Segoe UI', $size, [Drawing.FontStyle]$style); return $l }
function Btn($t, $x, $y, $w, $h, $c, $size = 10) { $b = New-Object Windows.Forms.Button; $b.Text = $t; $b.Location = "$x,$y"; $b.Size = "$w,$h"; $b.FlatStyle = 'Flat'; $b.FlatAppearance.BorderSize = 0; $b.BackColor = $c; $b.ForeColor = [Drawing.Color]::White; $b.Font = New-Object Drawing.Font('Segoe UI Semibold', $size); $b.Cursor = 'Hand'; return $b }
function Box($x, $y, $w, $h) { $t = New-Object Windows.Forms.TextBox; $t.Location = "$x,$y"; $t.Size = "$w,$h"; $t.Multiline = $true; $t.ReadOnly = $true; $t.BorderStyle = 'None'; $t.BackColor = [Drawing.Color]::FromArgb(46, 46, 62); $t.ForeColor = $C_TXT; $t.Font = New-Object Drawing.Font('Segoe UI', 11); return $t }
$head = Lbl 'STORY STUDIO' 24 14 400 44 22 $C_GOLD 'Bold'
$sub = Lbl 'Neue Videos von Claude kommen automatisch.' 26 58 420 22 10 $C_DIM
$steps = @(); $sx = 640
foreach ($t in '①  Auswählen', '②  Rendern', '③  Kopieren', '④  Hochladen') { $l = Lbl $t $sx 26 120 30 10 $C_TXT 'Bold'; $l.TextAlign = 'MiddleCenter'; $l.BackColor = [Drawing.Color]::FromArgb(46, 46, 62); $steps += $l; $sx += 128 }
# links: Liste
$lt = Lbl 'DEINE VIDEOS' 24 96 300 22 10 $C_GOLD 'Bold'
$LV = New-Object Windows.Forms.ListView; $LV.View = 'Tile'; $LV.MultiSelect = $false; $LV.HideSelection = $false; $LV.Location = '24,122'; $LV.Size = '330,430'; $LV.BorderStyle = 'None'
$IL = New-Object Windows.Forms.ImageList; $IL.ImageSize = New-Object Drawing.Size(54, 96); $IL.ColorDepth = 'Depth32Bit'; $LV.LargeImageList = $IL; $LV.TileSize = New-Object Drawing.Size(310, 104)
$LV.BackColor = $C_PANEL; $LV.ForeColor = $C_TXT; $LV.Font = New-Object Drawing.Font('Segoe UI', 12)
[void]$LV.Columns.Add('Video', 220); [void]$LV.Columns.Add('Status', 105); [void]$LV.Columns.Add('Info', 105)
$bNeu = Btn 'Neue Videos holen' 24 562 160 38 ([Drawing.Color]::FromArgb(70, 70, 92)); $bFolder = Btn 'Fertige Videos' 194 562 160 38 ([Drawing.Color]::FromArgb(70, 70, 92))
$bWhere = Btn 'Speicherort wählen (z. B. Google Drive)' 24 606 330 30 ([Drawing.Color]::FromArgb(52, 52, 70)) 9
$lWhere = Lbl '' 24 638 330 18 8 $C_DIM
# Mitte: Vorschau (Handy-Format)
$pt = Lbl 'VORSCHAU' 380 96 270 22 10 $C_GOLD 'Bold'
$PIC = New-Object Windows.Forms.PictureBox; $PIC.Location = '380,122'; $PIC.Size = '270,480'; $PIC.SizeMode = 'Zoom'; $PIC.BackColor = [Drawing.Color]::Black
$picInfo = Lbl '' 380 606 270 22 9 $C_DIM
# rechts: Infos zum Video
$X = 676; $W = 480
$vTitle = Lbl '' $X 92 $W 40 18 $C_TXT 'Bold'
$vMeta = Lbl '' $X 132 $W 22 10 $C_DIM
$l1 = Lbl 'TIKTOK-TEXT' $X 166 200 20 9 $C_GOLD 'Bold'; $tCap = Box $X 188 ($W - 110) 64; $cCap = Btn 'Kopieren' ($X + $W - 100) 188 100 30 ([Drawing.Color]::FromArgb(60, 90, 170)) 9
$l2 = Lbl 'HASHTAGS' $X 264 200 20 9 $C_GOLD 'Bold'; $tTag = Box $X 286 ($W - 110) 46; $cTag = Btn 'Kopieren' ($X + $W - 100) 286 100 30 ([Drawing.Color]::FromArgb(60, 90, 170)) 9
$l3 = Lbl 'PIN-KOMMENTAR' $X 344 200 20 9 $C_GOLD 'Bold'; $tPin = Box $X 366 ($W - 110) 46; $cPin = Btn 'Kopieren' ($X + $W - 100) 366 100 30 ([Drawing.Color]::FromArgb(60, 90, 170)) 9
$cAll = Btn 'Text + Hashtags zusammen kopieren' $X 424 $W 34 ([Drawing.Color]::FromArgb(60, 90, 170)) 10
$vPost = Lbl '' $X 466 $W 22 10 $C_DIM
$bRender = Btn 'RENDERN' $X 500 300 62 ([Drawing.Color]::FromArgb(40, 160, 80)) 18
$bStop = Btn 'Stopp' ($X + 310) 500 170 62 ([Drawing.Color]::FromArgb(170, 50, 50)) 12; $bStop.Enabled = $false; $bRender.ForeColor = [Drawing.Color]::White
$bOpen = Btn 'Video ansehen' $X 570 $W 38 ([Drawing.Color]::FromArgb(70, 70, 92)) 11
# unten: Fortschritt
$PB = New-Object Windows.Forms.Panel; $PB.Location = '24,668'; $PB.Size = '1132,14'; $PB.BackColor = [Drawing.Color]::FromArgb(46, 46, 62)
$PF = New-Object Windows.Forms.Panel; $PF.Location = '0,0'; $PF.Size = '0,14'; $PF.BackColor = $C_GOLD; $PB.Controls.Add($PF)
function Set-Prog($v) { $PF.Width = [int]($PB.Width * [math]::Min(1000, [math]::Max(0, $v)) / 1000) }
$ST = Lbl '' 24 690 1132 60 11 ([Drawing.Color]::FromArgb(255, 220, 120))
$F.Controls.AddRange($steps); $F.Controls.AddRange(@($bWhere, $lWhere)); $F.Controls.AddRange(@($head, $sub, $lt, $LV, $bNeu, $bFolder, $pt, $PIC, $picInfo, $vTitle, $vMeta, $l1, $tCap, $cCap, $l2, $tTag, $cTag, $l3, $tPin, $cPin, $cAll, $vPost, $bRender, $bStop, $bOpen, $PB, $ST))
function Set-Status($t) { $ST.Text = $t; $F.Refresh() }
function Load-Pic($p) { try { $old = $PIC.Image; $PIC.Image = [Drawing.Image]::FromStream((New-Object IO.MemoryStream(, [IO.File]::ReadAllBytes($p)))); if ($old) { $old.Dispose() } } catch {} }
function Show-Preview($v) {
  $last = $null
  for ($k = $v.Jobs.Count - 1; $k -ge 0 -and -not $last; $k--) { $last = Get-ChildItem (Join-Path $v.Dir "sc$k") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue | Sort-Object Name | Select-Object -Last 1 }
  if ($last) { Load-Pic $last.FullName; $picInfo.Text = "gerendertes Bild: $($last.Directory.Name)\$($last.Name)" }
  elseif (Test-Path (Join-Path $v.Dir 'vorschau.jpg')) { Load-Pic (Join-Path $v.Dir 'vorschau.jpg'); $picInfo.Text = 'Testbild von Claude (noch nicht gerendert)' }
  else { $PIC.Image = $null; $picInfo.Text = 'keine Vorschau' }
}
function Show-Video($v) {
  if (-not $v) { return }
  $c = $v.Cfg; $vTitle.Text = $v.Title
  $sec = if (Test-Path (Join-Path $v.Dir 'timing.json')) { $tj = ReadJson (Join-Path $v.Dir 'timing.json'); [math]::Round($tj.scenes[-1].t1 + 2.6) } else { '?' }
  $vMeta.Text = "Länge ca. $sec s   -   $($v.Jobs.Count) Szenen   -   $($v.Have) / $($v.Total) Bilder   -   $($v.Status)"
  $tCap.Text = if ($c -and $c.caption) { $c.caption } else { '' }; $tTag.Text = if ($c -and $c.hashtags) { $c.hashtags } else { '' }; $tPin.Text = if ($c -and $c.pin) { $c.pin } else { '' }
  $vPost.Text = if ($c -and $c.post) { $c.post } else { '' }
  $bOpen.Enabled = (Test-Path $v.Mp4); $bOpen.BackColor = if ($bOpen.Enabled) { [Drawing.Color]::FromArgb(60, 90, 170) } else { [Drawing.Color]::FromArgb(70, 70, 92) }
  if (-not $script:job) { Show-Preview $v }
}
function Thumb($v) {
  $p = Join-Path $v.Dir 'vorschau.jpg'
  if (-not (Test-Path $p)) { $f = Get-ChildItem (Join-Path $v.Dir 'sc0') -Filter 'f_*.jpg' -ErrorAction SilentlyContinue | Select-Object -First 1; if ($f) { $p = $f.FullName } else { return $null } }
  try { return [Drawing.Image]::FromStream((New-Object IO.MemoryStream(, [IO.File]::ReadAllBytes($p)))) } catch { return $null }
}
function Copy-Text($t) { if ($t) { [Windows.Forms.Clipboard]::SetText($t); Set-Status 'Kopiert! In TikTok einfach einfügen (Strg+V oder lange tippen).' } }
$cCap.Add_Click({ Copy-Text $tCap.Text }); $cTag.Add_Click({ Copy-Text $tTag.Text }); $cPin.Add_Click({ Copy-Text $tPin.Text })
$cAll.Add_Click({ Copy-Text ("$($tCap.Text)`r`n`r`n$($tTag.Text)") })
$script:videos = @()
function Refresh-List {
  $sel = if ($LV.SelectedItems.Count) { $LV.SelectedItems[0].Tag } else { $null }
  $script:videos = @(Get-Videos); $LV.BeginUpdate(); $LV.Items.Clear(); $IL.Images.Clear()
  foreach ($v in $script:videos) {
    $it = New-Object Windows.Forms.ListViewItem($v.Title); [void]$it.SubItems.Add(($v.Status).ToUpper()); [void]$it.SubItems.Add("$($v.Have) / $($v.Total) Bilder"); $it.Tag = $v.Name
    $th = Thumb $v; if ($th) { $IL.Images.Add($v.Name, $th); $it.ImageKey = $v.Name }
    $it.ForeColor = switch ($v.Status) { 'FERTIG' { [Drawing.Color]::LightGreen } 'neu' { $C_TXT } default { [Drawing.Color]::Khaki } }
    [void]$LV.Items.Add($it); if ($v.Name -eq $sel) { $it.Selected = $true }
  }
  if (-not $LV.SelectedItems.Count -and $LV.Items.Count) { $LV.Items[0].Selected = $true }
  $LV.EndUpdate(); Show-Video (Sel)
}
function Sel { if ($LV.SelectedItems.Count) { $n = $LV.SelectedItems[0].Tag; return $script:videos | Where-Object { $_.Name -eq $n } }; return $null }
$LV.Add_SelectedIndexChanged({ Show-Video (Sel) })

# ---------- Render-Ablauf (Timer, Fenster bleibt bedienbar) ----------
$script:job = $null; $script:tick = 0
$T = New-Object Windows.Forms.Timer; $T.Interval = 1500
function Start-Scene {
  $j = $script:job; $v = $j.V
  while ($j.I -lt $v.Jobs.Count -and (Test-Path (Join-Path $v.Dir "sc$($j.I)\done"))) { $j.I++ }
  if ($j.I -ge $v.Jobs.Count) { Finish-Video; return }
  $s = $v.Jobs[$j.I]; $out = Join-Path $v.Dir "sc$($j.I)"; New-Item -ItemType Directory -Force $out | Out-Null
  $mood = if ($v.Cfg -and $v.Cfg.mood) { $v.Cfg.mood } else { 'golden' }
  $env:RBX = $R; $env:FPS = '24'; $env:SHAKE = '0'; $env:MOOD = $mood; $env:SAMP = '16'; $env:PCT = '67'; $env:FTLFILE = Join-Path $v.Dir 'ftl.json'
  $env:SHOT = $s.Shot; $env:NFR = "$($s.N)"; $env:OUTD = $out; $env:GPU = $j.Gpus[$j.G]
  $log = Join-Path $v.Dir "log$($j.I).txt"; $j.Log = $log; $j.T0 = Get-Date
  $j.P = Start-Process -FilePath $j.B -ArgumentList '-b', '-P', "`"$R\anim.py`"" -RedirectStandardOutput $log -RedirectStandardError "$log.err" -WindowStyle Hidden -PassThru
}
function Finish-Video {
  $j = $script:job; $v = $j.V; $T.Stop()
  Set-Status 'Alle Bilder fertig - baue jetzt das Video mit Stimme und Untertiteln ...'
  $ff = Get-FFmpeg
  if (-not $ff) { Set-Status 'FEHLER: ffmpeg konnte nicht geladen werden. Schick Claude ein Foto.'; Done-UI; return }
  $alog = Join-Path $v.Dir 'assemble_log.txt'
  $p = Start-Process -FilePath $j.B -ArgumentList '-b', '--python-exit-code', '1', '-P', "`"$R\studio_assemble.py`"", '--', "`"$($v.Dir)`"", "`"$ff`"", "`"$($v.Mp4)`"" -RedirectStandardOutput $alog -RedirectStandardError "$alog.err" -WindowStyle Hidden -PassThru
  while (-not $p.HasExited) { [Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 300 }
  if (Test-Path $v.Mp4) {
    Set-Prog 1000; Set-Status "FERTIG!  $($v.Title).mp4 ist gespeichert ($FERTIG)."; [console]::beep(880, 250); [console]::beep(1175, 400)
    Start-Process explorer.exe "/select,`"$($v.Mp4)`""
  } else { Set-Status "FEHLER beim Zusammenbauen - schick Claude die Datei $($v.Name)\assemble_log.txt" }
  Done-UI
}
function Paint-Btns { $bRender.BackColor = if ($bRender.Enabled) { [Drawing.Color]::FromArgb(40, 160, 80) } else { [Drawing.Color]::FromArgb(50, 70, 58) }; $bStop.BackColor = if ($bStop.Enabled) { [Drawing.Color]::FromArgb(190, 55, 55) } else { [Drawing.Color]::FromArgb(62, 46, 50) } }
function Done-UI { $script:job = $null; $bRender.Enabled = $true; $bStop.Enabled = $false; $bNeu.Enabled = $true; Paint-Btns; Refresh-List }
$T.Add_Tick({
  $j = $script:job; if (-not $j) { return }; $v = $j.V
  if ($j.P -and $j.P.HasExited) {
    if (Select-String -Path $j.Log -Pattern 'ANIM OK' -Quiet) { New-Item -ItemType File -Force (Join-Path $v.Dir "sc$($j.I)\done") | Out-Null; $j.I++; Start-Scene; return }
    if ($j.G -lt $j.Gpus.Count - 1) { $j.G++; Start-Scene; return }
    $T.Stop(); Set-Status "FEHLER in Szene $($j.I + 1) - schick Claude die Datei $($v.Name)\log$($j.I).txt"; Done-UI; return
  }
  $all = 0; for ($k = 0; $k -lt $v.Jobs.Count; $k++) { $all += @(Get-ChildItem (Join-Path $v.Dir "sc$k") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue).Count }
  $made = $all - $j.Start; $el = ((Get-Date) - $j.Begin).TotalSeconds; $per = if ($made -gt 2) { $el / $made } else { -1 }
  $left = if ($per -gt 0) { ($v.Total - $all) * $per + 60 } else { -1 }
  Set-Prog ([int](1000 * $all / [math]::Max(1, $v.Total)))
  $cur = @(Get-ChildItem (Join-Path $v.Dir "sc$($j.I)") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue).Count
  $what = if ($cur -eq 0) { 'Stadt wird aufgebaut ... ' + (Zeit ((Get-Date) - $j.T0).TotalSeconds) } else { "Bild $cur von $($v.Jobs[$j.I].N)" }
  $sp = if ($per -gt 0) { '{0:N1} s/Bild' -f $per } else { '' }
  Set-Status ("{0}   -   Szene {1} von {2}   -   {3}`n{4}%   {5}   -   noch ca. {6}" -f $v.Title, ($j.I + 1), $v.Jobs.Count, $what, [int](100 * $all / [math]::Max(1, $v.Total)), $sp, (Zeit $left))
  $script:tick++; if ($script:tick % 4 -eq 0) { $lf = Get-ChildItem (Join-Path $v.Dir "sc$($j.I)") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue | Sort-Object Name | Select-Object -Last 1; if ($lf) { Load-Pic $lf.FullName; $picInfo.Text = "LIVE: Szene $($j.I + 1), $($lf.Name)" } }
  $F.Text = 'Story Studio  -  {0}%  -  noch {1}' -f [int](100 * $all / [math]::Max(1, $v.Total)), (Zeit $left)
})
$bRender.Add_Click({
  $v = Sel; if (-not $v) { return }
  if ($v.Status -eq 'FERTIG' -and [Windows.Forms.MessageBox]::Show('Das Video ist schon fertig. Nochmal bauen?', 'Story Studio', 'YesNo') -ne 'Yes') { return }
  if (Test-Path $v.Mp4) { Remove-Item $v.Mp4 }
  $bRender.Enabled = $false; $bStop.Enabled = $true; $bNeu.Enabled = $false; Paint-Btns
  $B = Get-Blender; if (-not $B) { Set-Status 'FEHLER: Blender nicht gefunden.'; Done-UI; return }
  $have = 0; for ($k = 0; $k -lt $v.Jobs.Count; $k++) { $have += @(Get-ChildItem (Join-Path $v.Dir "sc$k") -Filter 'f_*.jpg' -ErrorAction SilentlyContinue).Count }
  $script:job = [pscustomobject]@{ V = $v; B = $B; I = 0; G = 0; Gpus = @('OPTIX', 'CUDA', ''); P = $null; Log = ''; T0 = Get-Date; Begin = Get-Date; Start = $have }
  Start-Scene; $T.Start()
})
$bStop.Add_Click({ $j = $script:job; if ($j -and $j.P -and -not $j.P.HasExited) { $j.P.Kill() }; $T.Stop(); Set-Status 'Gestoppt. Beim nächsten RENDERN geht es an der Stelle weiter.'; $F.Text = 'Story Studio'; Done-UI })
$bOpen.Add_Click({ $v = Sel; if ($v -and (Test-Path $v.Mp4)) { Start-Process $v.Mp4 } else { Set-Status 'Dieses Video ist noch nicht fertig.' } })
$bFolder.Add_Click({ Start-Process explorer.exe $FERTIG })
function Show-Where { $lWhere.Text = "Fertige Videos: $FERTIG" }
$bWhere.Add_Click({
  $dlg = New-Object Windows.Forms.FolderBrowserDialog; $dlg.Description = 'Wohin sollen die fertigen Videos? (z. B. Google Drive > Meine Ablage > TikTok)'; $dlg.SelectedPath = $FERTIG
  if ($dlg.ShowDialog() -eq 'OK') { $script:FERTIG = $dlg.SelectedPath; Set-Variable -Name FERTIG -Value $dlg.SelectedPath -Scope Script
    @{ fertig = $dlg.SelectedPath } | ConvertTo-Json | Set-Content $CFGFILE -Encoding UTF8; Show-Where; Refresh-List; Set-Status 'Gespeichert! Fertige Videos landen ab jetzt dort.' }
})
Show-Where
$bNeu.Add_Click({ Update-All })
$T2 = New-Object Windows.Forms.Timer; $T2.Interval = 15 * 60 * 1000; $T2.Add_Tick({ Update-All }); $T2.Start()
$F.Add_FormClosing({ $j = $script:job; if ($j -and $j.P -and -not $j.P.HasExited) { $j.P.Kill() } })
Paint-Btns; Refresh-List
$F.Add_Shown({ Update-All })
[void]$F.ShowDialog()
