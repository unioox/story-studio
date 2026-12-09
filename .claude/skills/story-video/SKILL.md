---
name: story-video
description: Kevin-Huss-Videos (TikTok, 3D-Klötzchen-Look, Kit = Remotion/three.js, gerendert auf dem PC des Nutzers) planen, bauen und ins Story Studio stellen. Nutzen bei jeder Anfrage nach einem neuen Video, einer Story-Idee, Szenen, Standbildern, Stimme, Look/Details oder wenn ein gerendertes Video verbessert werden soll.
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

## ★ SO WIRD JETZT GEBAUT (seit Dez 2026) – Kit + PC-Render
- Szenen-Programm = „animated-shorts-kit“ (Remotion + three.js) in `/home/user/ask-kit/code` (lokales git). Fremder Code: NIE ins öffentliche Repo, nur als `kit.zip` (Ordner `kit/`, ohne node_modules) per Datei an den Nutzer → Ordner NEU im Studio.
- Ein Video = `src/videos/NN_name/` (timeline.ts, takes.ts, set.tsx, look.ts, solids.ts, stage.ts, mouth.ts, props.tsx …) + Stimme `public/<dir>/voice.mp3`. Vorlage: `06_schlafen`, `07_essen`.
- Studio-Ordner im Repo `System/vX/` (seit 2026-12-06 liegt ALLES ausser `Story Studio.bat` + README im Ordner `System/`; auf dem PC bleiben oben nur Story Studio.bat, FERTIG, System): `story/` (Kopie von src/videos/NN), `voice.mp3`, `remotion.json` {video, voice, fps}, `jobs.txt` = `KIT <Bilder> 0` (Bilder = ceil(VOICE_END*30)), `video.json`, `timing.json`, `vorschau.jpg`. Ohne jobs.txt ist das Video im Studio unsichtbar.
- **Gerendert wird auf dem PC des Nutzers** (ca. 5 Min für 35 s, ~12 Min für 90 s). Hier in der Cloud nur wenige Test-Standbilder (2–3 Min pro Bild!): `VIDEO=.. CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome node src/engine/tools/stills_local.mjs $PWD src/index.ts Video <out> <frames>`.
- Ablauf: Story → Stimme → Szenen → Gates (`npx tsx … src/engine/check/gates.ts`) → 1 Testbild pro Szene ansehen → ins Studio pushen → Nutzer rendert und schickt das Video → ich prüfe Bilder per ffmpeg und korrigiere.
- Kit liegt im PRIVATEN Repo `unioox/story-kit` (Klon /home/user/story-kit). Nach jeder Engine-Änderung: `bash /home/user/ask-kit/tools/push_kit.sh "Text"` → das Studio holt es bei „Neue Videos holen“ selbst (Schlüssel einmalig im Studio, Datei kit_schluessel.txt nur auf dem PC). Keine kit.zip mehr nötig. Story-Änderungen weiter über vX/story im öffentlichen Repo.
- Studio-Render (studio_server.ps1): `--muted` (Stimme macht ffmpeg), `--concurrency=2` (8 Tabs = Timeout beim 1. Bild), `--timeout=300000`, `--gl=angle`.

## ★ FEEDBACK-WEG (Studio → Claude)
- Nutzer prüft im Studio („🔍 Prüfen & an Claude“): Notizen mit Sekunde + Szene, Idee, Statistik-Screenshots, kleine Video-Version → Zweig `feedback` im privaten Repo.
- Sagt der Nutzer „Feedback ist da“: `bash /home/user/ask-kit/tools/get_feedback.sh` → ALLE neuen Pakete zusammen in /home/user/feedback/neu/<vX>/<zeit>/notizen.json (+ klein.mp4, bild*.png); danach nach /home/user/feedback/erledigt/ verschieben. Zu jeder Notiz das Bild an der Sekunde ansehen (ffmpeg), alles abarbeiten, Antwort als Liste.
- „⚡ Automatisch rendern“ im Studio: nach Update startet der Render neuer/geänderter Videos selbst.

## Modelle (KayKit, CC0 – Kay Lousberg)
- In public/kaykit/{city,furniture,restaurant}/*.gltf. Laden: `kkPreload('city', ['firehydrant', ...])` auf Modulebene, zeigen: `<KK pack="city" name="..." p={[x,y,z]} ry={..} s={1} />` (Maßstab ist schon in Metern).
- Straßen-Deko: `kkStreetPreload()` + `<StreetDetails clear={[[x0,x1],...]} />` (clear = Stellen, wo die Story spielt).
- Neue Pakete nur CC0 (kenney.nl, quaternius.com, kaylousberg.itch.io). Keine Roblox-/fremden Modelle.

## ★ GELERNT – Fehler, die nie wieder passieren dürfen (Checkliste vor dem Push)
**Hook (gemessen am 1. Video „Schlafen“: die meisten sprangen bei 0:01 ab, Luftbild ohne Figur)**
- Bild 1 = Action ganz nah an der Kamera (Tier/Figur, Essen fliegt, Maul auf) – erst DANACH der Drohnenflug.
- Am Ende eine Frage einblenden (CAP_STYLE.end = {text, from}), z. B. „WAS WÜRDEST DU WERFEN?“ → Kommentare.
- Nach jedem Upload: Nutzer schickt Analysen + Beibehaltungsrate; die Absprung-Sekunde im nächsten Video gezielt verbessern.
**Story-Bauplan (aus 3 Top-Videos des „Eli“-Kanals, Dez 2026)**
- Satz 1 = Regel. Satz 2 = „Siehst du den Typen da?“ + sofort ein sichtbarer Gag-Beweis (Figur im Bild, Sekunde 1–3).
- „Ich bin Kevin“ nach ~8–10 s. Dann 8–12 kurze Gags (je 1–2 Sätze), jeder mit Familie/Nachbarn (Oma, Papa, Schwester, Bäcker, Lehrer, Bürgermeister), steigernd.
- Wortwitz/Redewendung, die WÖRTLICH passiert = stärkste Gags (man muss es SEHEN).
- In der Mitte ein Profil-Satz („Folg mir für Teil 2“ o. ä.). Kevin = Schwächster → Training/Plan → großer Moment → Twist am Ende (Cliffhanger oder Pointe, die zum Nochmal-Schauen bringt).
- Länge 1:50–2:20. Tag-Look: hell genug (v3), Schatten sichtbar.
- Nie 1:1 kopieren: eigene deutsche Witze/Regeln.
**Text & Lesbarkeit**
- Schilder mit Regel/Zahl mind. **1,7–2 s** zeigen (Kinder müssen lesen können). Nie nur 0,5 s.
- Hände halten Zettel/Rechnungen nur an den **Rändern**; die wichtige Zahl („2.000 €“) frei und groß.
- Untertitel: GROSS, Gelb = Namen/Zahlen/Huss, Rot = Gefahr; Wort für Wort.
**Stimme & Tempo**
- „Huss, huss, huss“ = **0,16 s pro Huss** (`ask-kit/tools/huss_tighten.py`, `shift` vor dem Rendern).
- Pausen an großen Momenten (`add_pauses.py`), z. B. 1,3 s vor dem Riesen.
- Über 1 Minute (Creator Rewards). 2,3–2,8 Wörter/s im Schnitt.
**Autos**
- RCar fährt in Richtung **lokal +x**: Fahrt nach +x → `ry=0`, nach −x → `ry=π`, nach +z → `ry=−π/2`, nach −z → `ry=π/2`. Nie quer fahren.
- Fahrspuren: geparkte Autos stehen bei z≈9.45 (Story) und **z=15.5 (Kit, ferner Rand)** → fahrende Autos NUR auf **z 11.1 und 13.6**. Nie durch Autos/Objekte fahren.
- Vor Großaufnahmen geparkte Autos aus dem Bild nehmen (sie blocken sonst den Vordergrund).
**Orte & Kollisionen**
- Gärten: nur Häuser ohne Auto in der Einfahrt nutzen (`houseInfo()` in suburb.tsx; Kit-Häuser vorne: x −50, −37, −25, −12.4 (Auto!), −0.4, 13.2, 25.2, 37.1, 50 (Auto!)).
- Kit-Vorgärten haben Zäune: Kamera für Szenen im Garten **höher** (el 20–30°), sonst stehen Zaunlatten vor der Figur.
- Laternen (z 8/17 bei x ±9, ±20, ±34) und Kirchturm nicht zwischen Kamera und Figur.
**Kamera**
- Immer in Bewegung; Hook = Drohnenflug über die Stadt (Horizont sichtbar), Froschperspektive (el −8 bis −14) auf Figuren, keine Whip-Pans, KICK-Zoom max 0.06.
- Größe `EWS` rahmt das Ziel nur auf 20 % Bildhöhe → Kamera fliegt sehr weit weg. Für Riesen/Landschaft `FS` mit r ≈ 0.45·tan(fov/2)·Entfernung nehmen. Kamera muss innerhalb von ~800 m bleiben (Himmelskuppel r 820, far 1000).
- Kamerafahrten max. ca. 40 m/s (Nutzer: Hook-Flug mit 148 m/s „zu schnell“). EWS-Ziele schicken die Kamera >100 m weg → für Flüge FS mit kleinem r. Geschwindigkeit mit camAt() messen.
- Schnelle Figuren/Tiere (rennen, fliegen): Kamera WEITER (WS statt FS/MS), Kamera-Fahrt so schnell wie das Tier (dur ≤ Laufzeit), letzte Einstellung zielt genau auf den Endpunkt. Nie am Ende halb aus dem Bild.
- Geworfenes Essen: Kamera fliegt hinterher (mehrere dolly-Keys entlang der Flugbahn, smooth 2).
- Bodenhöhe: Gehweg 0,12 m, Rasen 0,08 m, Straße 0 → alles mit `gy(x,z)` anheben (Figuren, Tiere, Ameisen, Erbsen), sonst stecken Füße im Boden.
- Makro (Ameise): Kamera nicht auf Bodenhöhe (el ≥ 14°), sonst schneidet der Boden das Bild ab.
- Gates müssen PASS sein; Ausnahmen nur mit Begründung in solids.ts.
**Licht & Look** (Nutzer-Feedback)
- Tag: tiefere Sonne, wenig Aufhelllicht (dunkle, lange Schatten), Himmelskuppel `SkyDome` (engine/kits/suburb/sky.tsx) in jeder Tag-Straßenszene. Nicht zu hell.
- Innenräume tagsüber gedämpft und warm (rbxdayin v2), Zusatz-Punktlichter klein halten.
- Nacht-Look ist gut so (Laternen, Schatten) – nicht ändern.
- Figuren: Original-Kopfgröße (keine Würfelköpfe). Kevin: rote Cap verkehrt, oranger Hoodie mit K, Jeans. Bürgermeister: Anzug, rote Krawatte, Zylinder, Goldkette. Bäcker mit Augenringen.
**Technik**
- swiftshader (Cloud) macht manchmal „Kachel“-Bilder → `tools/tileonly.py` prüfen, betroffene Bilder neu. Auf dem PC (GPU) tritt das nicht auf.
- Absolute Zeiten im Set/Takes vermeiden → immer relativ zu `R.<shot>` / `at('shot')`, damit Tempo-Änderungen nichts verschieben.
- Nach jeder Änderung: story/ in vX kopieren, commit + push; dem Nutzer kurz sagen „Neue Videos holen → RENDERN“.

## (ALT) Blender-Weg – nur noch für alte Videos vJ/vK/vL (archiviert)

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

### Lektionen Aura v1 -> v2 (Nutzer-Feedback 05.12.)
- Hochformat: Person + Zahl/Schild über dem Kopf brauchen ~5 m Abstand (fov 50). Kamera immer auf eine BOX zielen (`PROPS` mit halben Maßen [0.5, 1.58, 0.5] ab Boden), nie `pos:` mit kleinem r – sonst ist die Zahl abgeschnitten.
- Breite Schilder/Banner im Hochformat schlecht lesbar: kurz + hoch machen (z. B. "AURA" groß, 2. Zeile klein).
- Räume (Keller, Bad, Klasse) unter der Stadt bei y=-50: Wand auf der Kamera-Seite weglassen (`Room open=[..]`), sonst sieht man nur Wand.
- Spiegel = Loch in der Wand + gespiegelter Zwilling im Raum dahinter (nickt mit).
- Stolpern/Fallen: Laufen einfrieren, sobald er fällt; liegt flach (Drehung um die Füße), Staubwolke.
- Klettern: Griff für Griff (eine Hand hält fest in Welt-Koordinaten, die andere greift nach oben, Körper zieht sich hoch).
- Türen: echte Haustür vom Kit (houseInfo: x, Front z=-1.2) benutzen, nicht frei auf die Straße stellen.
- Hook: mehrere Leute mit Zahlen, die verschiedene Sachen machen + ein "Sigma"-Typ (Sportwagen-Drift, Rauch, Reifenspuren) + langer Edit mit eigener Phonk-Musik (ElevenLabs sound-generation), Zahn-Glitzer am Ende.
- Lustige Variante statt Copy: Oma drifted mit dem Rollator rückwärts in die Lücke (Sonnenbrille, Rauch).
- Ende braucht einen Knall, der den Anfang aufgreift (Kevin niest den Sigma-Typen an, Brille fällt).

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
- Neues Video = Ordner `System/vX/` (script.json, video.json, voice.mp3, timing.json, jobs.txt, shots.json, ftl.json `{}`, vorschau.jpg) + Szenen in stories.py, Texturen per gen_tex_X.py.
- Standbilder lokal: `KEVIN=a MOOD=sunny SHOT=.. SAMPLES=16 PCT=40 blender -b -P stories.py`. Einstellungs-Test: `CAMV=n NFR=1 ... -P anim.py`.
- Nach Änderungen: commit + push → Story Studio auf dem PC holt es automatisch (nur wenn es nicht rendert; neue Studio-Version erst nach Neustart).
- Rendern macht der Nutzer im Story Studio (⚡ Eevee empfohlen). Studio baut MP4 selbst und speichert in Google Drive (`G:\Mój dysk\Studio Tik`).
- Fehlersuche: `Story Studio (Fehlersuche).bat`, `studio_log.txt`. PowerShell: Variablennamen sind NICHT case-sensitiv ($s = $S!).

## Posten
- Nutzer postet selbst (Handy, Frankfurter Proxy). Beste Zeit 17:30–19:00. KI-Kennzeichnung an.
- Musik: Videos OHNE eigene Musik rendern. Nutzer legt in TikTok „Numbers – TEMPOREX“ drüber (Originalton 100 %, Musik 20–30 %). Geschützte Songs nie selbst einbauen.

## Flat-Look + Kamera-Stil (2026-12-06, vom Nutzer gewünscht, nach seinen Vorbild-Videos)
- Look: in `look.ts` der Story `export const CUBE = true` (eckige Köpfe, kräftige Körper) + TOD `'rbxflat'` (scharf, keine Unschärfe, knallige Farben) + `<Suburb flat />` (einfarbige Flächen, blauer Himmel).
- Kamera: Bausteine in `engine/camera/flatcam.ts` (WALKTALK, FRONT, PUNCH, FROG, AERIAL, WIDE, OTS, cutTimes). Regel: alle ~1,5 s ein Schnitt, Laufen-und-Reden als Standard, frontal + mittig, Ruck-Zoom auf Schlüsselwörter.
- Bewegung: Figuren nie steif (Engine-Idle), Hintergrund belebt (Fußgänger, Autos), WUMMS (Hüpfer + Kamera-Kick) auf Schlüsselwörter (Beispiel: src/videos/99_flat POPS).
- Aura (vO) ist schon hochgeladen -> nicht mehr umbauen. Neue Videos direkt so bauen.

- Aura-Statistik (7.12.): 198 Aufrufe, Ø 22 s von 1:40, 7,9 % ganz, Absprung meist bei 0:01 (erstes Bild: dunkle Straße + Autos, kein Gesicht). Regel: Bild 1 = Gesicht nah + hell, die Action passiert vor Sekunde 1, großer Titel oben in den ersten 2,5 s. Länge lieber ~65 s als 100 s.

## Engine-Bausteine für volle Szenen (Stand 2026-12-07)
- `engine/kits/suburb/life.tsx`: `<CityLife t cam clear density />` (Passanten, Grüppchen, Vorgarten-Kinder, Autos, Bus, Fensterwinker, Ballons/Zwerge/Katzen/Papierflieger, Vögel), `reactors()` (2-4 reagierende Leute hinter dem Subjekt), `<Crowd at from spread mood signs />` (große Menge mit Schildern), `gesture()`.
- `engine/fx/fx.tsx`: `Pop` (? ! !? Herz Schweiß Wut Zzz Idee Note $ Totenkopf Feuer Stern Tränen) über Köpfen (`headTop(p)`), `Burst` (Comic-Stern mit Wort), `Confetti`, `Dust`, `Tears`, `Steam`, `Dizzy`, `Hearts`, `SpeedLines`. Fast jeder Satz bekommt so ein Effekt-Detail.
- `engine/kits/props/fun.tsx`: `Sign` (Text-Gag-Schild), `Balloons`, `Gnome`, `PaperPlane`, `Leaves`, `Bus`, `IceTruck`, `MarketStall`, `Playground`.
- `engine/kits/park/park.tsx`: `<Park t cam clear />` kompletter belebter Park (Brunnen, Teich mit Enten, Spielplatz, Eiswagen, Picknick, Jogger, Hund, Drachen).
- Demo: `src/videos/98_demo`. Regel: jede Einstellung = Hauptaktion + reagierende Leute + Gag-Detail (Schild/Requisite/FX) + Hintergrundleben.
- `engine/acting/act.ts` (Schauspiel): `act([[t,'happy'],[t2,'startle'],[t3,'scared']], t)` + `place(base, pose)`. Gefühle (Körpersprache + Gesicht): happy excited sad cry angry evil scared shock proud cool smug shy nervous confused sus bored tired love disgust. Reaktionen (getimt): startle jumpBack doubleTake faint stomp facepalm spit shrink yes no headShake laughFloor slump celebrate gasp shiver lookAround point clap bow wave. `speak(words,a,b,t,{mouth,feeling})` = Lippen + Beat-Gesten auf betonten Wörtern + Nicken; `listen(t, me, speakerPos, {feeling, words})` = Kopf zum Sprecher, Nicken, Mini-Reaktion auf ! / ?.
- Neue Gesichter (RExpr): smug shock love cry shy sus disgust evil starry dead crazy.
- Regel: Niemand steht starr. Sprecher -> speak(), alle anderen im Bild -> listen() oder ein Gefühl, jede Pointe -> eine Reaktion bei mindestens einer Nebenfigur.

## Kamera-Analyse aller 19 Referenzvideos (2026-12-07, 1181 Einstellungen)
- Einstellung median 1,6 s (10 % unter 0,7 s, 10 % über 3,3 s). 42 % langsamer Push-in (~7 %/s), 31 % ruhig stehend, 10 % Crash-Zoom (~x1,2 in 0,27 s), 6 % Zurückfahren, Schwenks/Neigen < 5 %.
- HOOK: 18 von 19 starten gleich: "In dieser Stadt ..." über einer HOHEN LUFTAUFNAHME genau die Hauptstraße entlang (symmetrisch, Fluchtpunkt Mitte, Stadt voller Leben), ~2 s Vorwärtsflug, das Absurde oft schon mittig sichtbar (Riesenhase, Monster), Schnitt auf die Figur bei 2,0-2,4 s. Keins startet mit einem stehenden Bild. -> flatcam OPENER.
- Neuer Ort = 1-2 s Außenaufnahme des Gebäudes (ESTABLISH), dann innen. Innen: hohe Ecke 25-35° runter (CORNER).
- Nahaufnahmen oft mit Gegenstand unten im Vordergrund (FGCU). Inserts von Dingen (Uhr "05:00") als eigene Einstellung (INSERT).
- Würfe / Flüge: Kamera fliegt mit dem Objekt mit.

## STIL-VORBILD (User 2026-12-07): das "Huss-Kopf"-Video (deutscher Huss-Kanal). Stadt, Kamera, Figuren-STIL, Helligkeit so nah wie möglich daran.
Texte/Hook/Story/Witze erfinden wir selbst; seine eigenen Figuren (Schlafmütze + HUSS-Pulli + Hasen-Hausschuhe) NICHT 1:1 nachbauen (Markenzeichen -> Meldung/Sperre), nur den Stil.
- look.ts: `CUBE = true`, `WIDE = true`, TOD 'rbxflat' (hell, Schatten weich, gemessen: Ref mean L 0.62, Schatten 0.37) / Nacht 'rbxflatnight'.
- WIDE Stadt (engine/kits/suburb/layout.ts): Hauptstraße 4 Spuren (8.3..23.7), ferne Hälfte +7 m (fz(z)); Platz-Szenen als Ganzes um DZ nach hinten (Gruppe).
- Kamera = flatcam HERO / PLACE / XCU / TOP / OPENER2 / WALKLOW: Figur GROSS, frontal, Kamera auf Hüfthöhe leicht nach oben, Weitwinkel 64-74°, viel Himmel. Harte Schnitte (move 'cut') ~1.3 s.
  Jede Person an ihrem Ort frontal + symmetrisch (PLACE). Schlüsselwort = Crash-Zoom (PUNCH). Opener = tiefer Luftflug die Straße runter + Crash-in auf die Figur.
- Vor der tiefen Kamera muss frei sein: CityLife `aim` (Korridor Kamera->Figur), keine eigenen Story-Autos, Flat-Look ohne Mülltonnen.
- Geräusche statt Wörtern: Lautwörter (z. B. Schluckauf) nie von der TTS-Stimme sprechen lassen -> echtes SFX (ElevenLabs sound-generation, xi-api-key proxy-injected), Wort aus Untertiteln (CAPS) nehmen.

## Zeitleiste im Studio (seit 2026-12-09)
Jedes fertige Video bekommt eine Zeitleiste (Knopf "🎞 Zeitleiste" im Studio: Szenen, Kamera mit Bildern, Untertitel, Stimme, Geräusche, Schnitte; Abspielen = Standbilder + Stimme oder das gerenderte Video).
1. Kit: `VIDEO=NN npx tsx --tsconfig src/videos/NN/tsconfig.json src/engine/tools/zeitleiste.ts > zl.json` (stderr ignorieren)
2. Ein Standbild pro Einstellung (Mitte zwischen den Schnitten aus zl.json `cuts`) mit stills_local.mjs rendern.
3. `python3 System/mk_zeitleiste.py vX zl.json <stills_ordner>` → System/vX/zeitleiste.json + zeitleiste/NN.jpg, dann pushen.

## Statistik-Seite im Studio (seit 2026-12-09)
- Daten: `System/statistik.json` (videos[]: v, titel, gepostet, aufrufe, likes, kommentare, follower_neu, dauer, schnitt_sek, ganz_prozent, kurve [[sek, %],...], absprung, erstes_bild, lehre; lehren[]).
- Quelle: TikTok-Studio-Screenshots, die der Nutzer über „Prüfen“ schickt. Zahlen ablesen und eintragen, Kurve aus dem Zuschauerbindungs-Bild grob in Punkten (alle ~5 s, dichter in den ersten 3 s). Nie Zahlen erfinden. vidIQ nicht nutzen (Nutzer hat wenig Credits; liefert ohnehin keine Kurve).

## Studio: Nachricht, Hook-Vorschau, Titelbild (seit 2026-12-09)
- Jedes neue oder geänderte Video bekommt `System/vX/claude.json`: `{"datum":"TT.MM.JJJJ","text":"was neu ist (einfach, kurz)","pruefen":["0:07: worauf achten", ...],"titelbild_sek":1.2}`. Neues Datum = Nachricht erscheint wieder als ungelesen.
- Hook-Vorschau: Studio rendert nur Bild 0–119 (4 s) in sc0 und baut hook.mp4; die Bilder werden beim vollen Render weiterverwendet. Hook-Feedback kommt als Notiz mit Szene „Hook (erste 4 s)“.
- Titelbild = gerendertes Bild bei `titelbild_sek` (Standard 1,2 s; ein Bild mit Gesicht + großem Titel wählen). Landet als „<Titel> - Titelbild.jpg“ im Fertig-Ordner.
