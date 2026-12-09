# Story Studio – Projekt-Gedächtnis (Kevin-Huss-TikTok-Storys)

Der Nutzer schreibt Deutsch, kurz, oft vom Handy. Antworten: Deutsch, einfach, ohne Fachjargon. Er rendert auf seinem Windows-PC mit dem Story Studio.
Ausführliche Video-Regeln: `.claude/skills/story-video/SKILL.md` (immer laden bei Video-Arbeit). Figuren + Story-Baukasten: `FIGUREN_BIBEL.md`.

## Repos und Orte
- **Kit (privat)**: `/home/user/ask-kit/code` (Remotion + three.js, TypeScript). Hochladen NUR mit `bash /home/user/ask-kit/tools/push_kit.sh "msg"` (Repo `unioox/story-kit`).
  - Engine: `src/engine/` (chars/roblox.tsx Figuren, kits/suburb Stadt, kits/kenney CC0-Modelle, camera/flatcam.ts Kamera, acting/act.ts Schauspiel, fx/fx.tsx Effekte, look/look.ts Licht).
  - Videos: `src/videos/NN_name/` (set.tsx, takes.ts, timeline.ts, look.ts, solids.ts, mouth.ts, props.tsx). Stimmen: `public/<voice>/voice.mp3`.
- **Story Studio (ÖFFENTLICH)**: `/home/user/story-studio`. Videos liegen in `System/vX/` (story/, voice.mp3, remotion.json, jobs.txt "KIT <frames> 0", video.json, vorschau.jpg). Ohne jobs.txt ist ein Video im Studio unsichtbar.

## Befehle
- Prüfung (muss PASS sein): `cd /home/user/ask-kit/code && VIDEO=NN_name timeout 600 npx tsx --tsconfig src/videos/NN_name/tsconfig.json src/engine/check/gates.ts`
- Standbilder: `VIDEO=NN_name CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome node src/engine/tools/stills_local.mjs $PWD src/index.ts Video <outdir> <f1,f2,...>` (~15 s/Bild) → Skill `/storyboard`.
- Clip mit Ton: `... node src/engine/tools/clip_local.mjs $PWD <out.mp4> <from> <to>` (concurrency 1).
- Stimme: `ELEVENLABS_API_KEY=proxy-injected python3 System/gen_voice.py vX` (Adam, 1.25×). Geräusche: ElevenLabs `/v1/sound-generation` mit Header `xi-api-key: proxy-injected`.
- Ins Studio: Skill `/video-ins-studio`.

## Stil (Nutzer-Entscheidungen, Dez 2026) – Vorbild ist das "Huss-Kopf"-Video
- look.ts: `CUBE = true`, `WIDE = true`, `FORMAT = 'ref'`, TOD `'rbxflat'` (hell) / Nacht `'rbxflatnight'`.
- Stadt: breit (4 Spuren), Häuser mit Abstand, Hügel dahinter, Kenney-Natur, Vordergrund-Ebene (three layers).
- Kamera: tief (Hüfthöhe), Weitwinkel 64–74°, Figur groß + frontal + schaut in die Kamera, harte Schnitte ~1.3–1.6 s, Crash-Zoom auf Pointen, neuer Ort = Außenaufnahme. Vor der Kamera nichts (CityLife `aim`).
- Hook: Luftflug die Hauptstraße entlang + "In meiner Stadt…" + Action in Sekunde 1, Titel groß. Länge ~60–80 s.
- Lautwörter (z. B. Schluckauf "Hicks") NIE von der TTS-Stimme sprechen lassen → echtes Geräusch, Wort aus Untertiteln nehmen.
- Figuren: Nutzer will den Look 1:1 wie der Referenz-Kanal. Plan: ab Donnerstag echte Roblox-Avatare über Roblox Studio (+ Blender) am PC des Nutzers.

## Grenzen (immer)
- Keine API-Keys im Chat erfragen/ausgeben; kit_schluessel.txt bleibt nur auf dem PC; nichts Geheimes ins öffentliche Repo (Hook `secret_guard` prüft das).
- Keine 1:1-Kopien fremder Storys, Witze oder Markenfiguren (z. B. Schlafmütze + HUSS-Pulli + Hasen-Hausschuhe). Stil ja, Figuren eigen.
- Keine echten Marken/Personen. Keine Songs rippen (Musik fügt der Nutzer in TikTok hinzu). Nichts posten ohne Freigabe.
- Abgelehnte Aktionen nicht wiederholen.

## Stand
- Videos: vR = "Wer lügt, wächst" (11_luege), vS = "Schluckauf" (12_hicks, neuer Stil, Geräusche statt "Hicks").
- Lektion Aura-Flop: Hook in der ersten Sekunde ist alles; die meisten Zuschauer gehen bei 0:01.
