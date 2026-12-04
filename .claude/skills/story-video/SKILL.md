---
name: story-video
description: Kevin-Huss-Videos (TikTok, 3D-Klötzchen-Look, Blender) planen, bauen und ins Story Studio stellen. Nutzen bei jeder Anfrage nach einem neuen Video, einer Story-Idee, Szenen, Standbildern, Stimme, Look/Details oder wenn ein gerendertes Video verbessert werden soll.
---

# Story-Video (Kevin Huss) – feste Regeln

Antworte immer kurz, einfach, auf Deutsch, ohne Fachbegriffe. Der Nutzer will sich NICHT wiederholen: alles hier gilt immer.

## Kanal & Figur
- TikTok-Account „Kevin Huss“ (@sotickstdu, ab 7.12. @kevinhuss o. ä.). Deutsch, Publikum Deutschland.
- Hauptfigur IMMER **Kevin**: Look A = oranger Hoodie mit weißem „K“, rote Cap verkehrt herum (keine Haare drunter), dunkle Jeans. Code: `kevin(...)` in stories.py, `KEVIN=a`.
- Nebenfiguren: Oma (Brille, graue Haare), Bürgermeister (Zylinder, Schnurrbart), Bäcker etc. Keine fremden Marken/Figuren kopieren (z. B. kein Hai-Hoodie, keine „HUSS“-Mütze des Vorbilds).
- Leerhausen/TagX ist ein ANDERES Projekt – nie erwähnen.

## Story-Muster (wie die Trend-Vorbilder)
1. Hook: „In dieser Stadt …“ + verrückte Regel (Satz 1 sofort verständlich).
2. 2–3 lustige Beispiele (Bürgermeister, Bäcker, Oma …).
3. „Ich bin Kevin …“ – Außenseiter/Problem.
4. In der Mitte: „Wer wissen will, …, folgt mir.“
5. Huss-Montage: „Huss, huss, huss. <Tätigkeit>.“ (3×).
6. Wendung, gern mit Oma / Rollentausch. Am Ende Frage im Bild für Kommentare.
- Skript erst dem Nutzer zeigen (Tabelle Text | Bild), dann Stimme.
- video.json: title, mood, hook (`|`=Zeilenumbruch, `*`=gelb), question, caption, **genau 5 Hashtags**, pin, post.

## Stimme
- ElevenLabs „Adam“ (pNInz6obpgDQGcFmaJgB), eleven_multilingual_v2, danach **1,25× (asetrate)** = Standard (`python3 gen_voice.py vX`).
- Danach **schneller sprechen**: `python3 speedup.py vX 1.18` (kostet keine Zeichen).
- Key nur aus `ELEVENLABS_API_KEY`, nie zeigen. Guthaben vorher prüfen (Reset am 4. jeden Monats).

## Look (MOOD=sunny) – wie die Vorbild-Videos
- Sonnige Vorstadt: 2-spurige dunkle Straße mit weißer Mittellinie, Zebrastreifen+Ampeln, Gehweg mit Bordstein.
- Häuser groß (Haus ≈ 3 Figuren hoch, sc 1.65), kräftige Farben, weiße Fenster, Läden, Blumenkästen, Dachfenster, Türlampe, Weg vom Gehweg zur Tür, Zaun mit Torpfosten.
- Straßenleben überall: Bänke, Mülleimer, Poller, Fahrräder, Hydranten, Kübel, Schilder, Briefkästen, Katzen, Laternen; Vorgärten mit Zwergen, Schaukeln, Trampolin, Wäscheleine, Grill, Sandkasten.
- Eckige Low-Poly-Bäume, weiße eckige Wolken, Hintergrund: Felder, Hügelreihen, hunderte Bäume, Berge, Dunst.
- Abgerundete Kanten (Bevel). Keine Lichterketten im Tag-Look.

## Dynamik (sehr wichtig)
- Jede Szene wird in Einstellungen von ~1,6 s geteilt: `python3 make_shots.py vX` (wechselt nah / Seite / tief / weit). Nie lange stehende Bilder.
- Kamerafahrten schnell (MOVE_BOOST 1.8).
- Wer läuft, läuft wirklich (`mode='go'`), nicht auf der Stelle.

## Format-Regeln (aus Branchen-Guides, Stand Dez 2026)
- Tempo (gemessen an 61 Videos): beim Sprechen 3,4–4,0 Wörter/s, übers GANZE Video aber nur 2,3–2,8 Wörter/s – die Hits lassen 1–3 Pausen ohne Sprache (1–2 s, nur Musik + Bild) an großen Momenten (Wendung, Monster, Verfolgung). Flops reden ununterbrochen. → 70 s ≈ 190–200 Wörter. Sätze 3–9 Wörter (max 12), Punkte statt Gedankenstriche, Zahlen ausschreiben.
- Schnitt alle 0,9–1,3 s (≈ ein Shot pro 3–5 Wörter). Nie zweimal hintereinander dieselbe Einstellungsgröße (Nah → Halbtotale → Totale → Detail …). Pro Shot genau EINE Kamerabewegung.
- Gesicht der Hauptfigur im oberen Bilddrittel; Untertitel sitzen bei ca. 64 % Bildhöhe.
- Beats: Hook („In dieser Stadt … Außer mir.“, < 10 Wörter) → Huss-Sting (1–2 s) → Welt → Ziel → Training → Rückschlag → Neues Training → Krise → Höhepunkt → Loop-Satz (bricht ab und führt zurück zum ersten Satz).
- Dreierregel mit absurd steigendem drittem Punkt.
- 3–5 Huss-Läufe pro Story, jedes „Huss“ ≈ 0,16 s (User: 0,23 s war zu langsam; Werkzeug: ask-kit/tools/huss_tighten.py, Modus `shift` vor dem Rendern, `pad` bei schon gerenderten Videos), immer auf eine Aktion mit schnellen (Motion-Blur-)Armen.
- Schilder/Rechnungen/Zettel mit Text: Hände nur an den RÄNDERN, die wichtige Zahl (z. B. „2.000 €“) muss frei und lesbar sein, im Close-up gross genug.
- Untertitel: Wort für Wort, GROSSBUCHSTABEN. Weiß normal; Gelb (#FFD500) für Namen, Zahlen, Pointe und jedes HUSS; Rot (#FF3B30) für Gefahr/Angst/Scheitern. Ca. jedes 5. Wort farbig.
- Kein Text im 3D-Bild selbst (Schilder leer), alle Texte kommen im Schnitt dazu.

## Was die erfolgreichsten Kanäle machen (gemessen, Dez 2026)
- Länge: Top-Videos ca. 1:00–2:20 Min. TikTok-Creator-Rewards zahlen NUR für Videos über 1 Minute → Ziel 65–90 s.
- Erste Sekunde: „In dieser Stadt …“ + eine Regel, die ALLE betrifft. Dann 3–5 lustige Folgen, ein Kind/Kevin bemerkt etwas, Wendung, oft wird der versteckte Grund hinter der Regel aufgedeckt. Die stärksten Storys haben ein Herz (Familie, Opfer, Freundschaft) – nicht nur Gags.
- Ein riesiges, sofort verständliches Bild (Stadt auf einem Tier, Haus auf Rädern …) – das ist auch das Vorschaubild (ohne Text).
- Schnitt hart am Anfang fast jedes Satzes (ca. alle 1–2 s), die Kamera steht NIE still, meist langsames Heranfahren.
- Musik: ein einziger Loop, ca. 11 dB unter der Stimme (bei uns: Musik fügt der Nutzer in TikTok hinzu).
- Untertitel: ein gelbes Wort auf fester Höhe, fette runde Schrift (Poppins Bold o. ä.), ca. 90 px bei 1080 breit.
- Helle Beleuchtung (unsere alte Stadt war ein Drittel zu dunkel), keine Bewegungsunschärfe.
- Vor jedem Render: Kontaktbogen (ein Standbild pro Einstellung) ansehen + Kollisionscheck (Kamera nicht in Gebäuden/Bäumen).
- Gesichter: blinzeln und sprechen synchron zu den Wort-Zeitstempeln der Stimme.
- Passanten: Kenney „Blocky Characters“ (assets/blocky-characters, CC0) über kperson()/person(); Kevin bleibt unser eigenes Modell.
- Nie Storys/Texte anderer Kanäle kopieren, nur das Format.

## Stadt-Look (Nutzer-Vorbild verstaendlichoder)
- Häuser groß, dicht, 1–4 Stockwerke gemischt, verschiedene Dachformen (Walm, Sattel, steil, flach mit Rand, quer), knallige Pastellfarben (rosa, lila, hellblau, mint, gelb, pfirsich) mit bunten Dächern (rot, lila, blau, orange).
- Die Stadt reicht im Hook bis zum Horizont: mehrere Parallelstraßen + grüne Hügel/Berge dahinter.

## Kamera (Nutzer: "die Kamera macht vieles aus")
- Die Kamera ist IMMER in Bewegung (SensBlox: 75–90 % der Zeit): jede Einstellung mindestens Heranfahren, oft Kreisen/seitlich Mitfahren.
- Hook (erste 1,5–2 s) = EIN weicher Flug: hoch über der Stadt mit Horizont/Himmel, gleichmäßig nach vorne und sinkend, über der Straßenmitte (nie durch Häuser), landet auf Straßenhöhe am wichtigen Ort, dann harter Schnitt zur Figur.
- Froschperspektive (Kamera unten, schaut hoch) für Macht/Gefahr (Bürgermeister, Monster) und Helden-Momente; regelmäßig einsetzen.
- Ortswechsel/Tag-Nacht: Flug über die Stadt. Laufende Figuren: Kamera fliegt mit. Ende: Kamera steigt hoch über die Stadt.
- Keine Reißschwenks ohne Grund (nur bei Würfen), Zoom-Ruck nur leicht.

## Zusammenarbeit
- Kleine Fehler, die der Nutzer meldet: einfach beheben und sammeln, NICHT nach jedem Fix ein neues Video rendern und schicken. Neues Video erst, wenn mehrere Fixes drin sind oder der Nutzer es will.

## Qualitäts-Check vor dem Hochladen (Standbilder ansehen!)
- Niemand schwebt (Stühle, Dächer, Betten), niemand steckt in Häusern/Zäunen/Objekten.
- Gesichter zur Kamera, nichts verdeckt die Hauptfigur (clear_near / Kamera räumt Deko).
- Nacht-Szenen: Licht auf Kevin (area-Licht).
- Schilder/Texte vollständig lesbar.
- Dem Nutzer Übersicht aller Szenen zeigen; Fehler selbst benennen und beheben.

## Ablauf & Technik
- Repo `unioox/story-studio` (ÖFFENTLICH: keine privaten Daten, keine Keys, kein Chatverlauf).
- Neues Video = Ordner `vX/` (script.json, video.json, voice.mp3, timing.json, jobs.txt, shots.json, ftl.json `{}`, vorschau.jpg) + Szenen in stories.py, Texturen per gen_tex_X.py.
- Standbilder lokal: `KEVIN=a MOOD=sunny SHOT=.. SAMPLES=16 PCT=40 blender -b -P stories.py`. Einstellungs-Test: `CAMV=n NFR=1 ... -P anim.py`.
- Nach Änderungen: commit + push → Story Studio auf dem PC holt es automatisch (nur wenn es nicht rendert; neue Studio-Version erst nach Neustart).
- Rendern macht der Nutzer im Story Studio (⚡ Eevee empfohlen). Studio baut MP4 selbst und speichert in Google Drive (`G:\Mój dysk\Studio Tik`).
- Fehlersuche: `Story Studio (Fehlersuche).bat`, `studio_log.txt`. PowerShell: Variablennamen sind NICHT case-sensitiv ($s = $S!).

## Posten
- Nutzer postet selbst (Handy, Frankfurter Proxy). Beste Zeit 17:30–19:00. KI-Kennzeichnung an.
- Musik: Videos OHNE eigene Musik rendern. Nutzer legt in TikTok „Numbers – TEMPOREX“ drüber (Originalton 100 %, Musik 20–30 %). Geschützte Songs nie selbst einbauen.
