# Audio für die Videos (von Claude in der Cloud erzeugt, ElevenLabs)
Die PC-Chats haben keinen ElevenLabs-Zugang. Neue Stimmen/Geräusche erzeugt die Cloud-Sitzung und legt sie hier ab.

Herunterladen (ohne Login, öffentlich):
- ganzer Ordner per git: `git clone --depth 1 https://github.com/unioox/story-studio` (oder `git pull`, falls schon vorhanden) → Ordner `audio\`
- einzelne Datei: `https://raw.githubusercontent.com/unioox/story-studio/main/audio/<pfad>`

## geraeusche\
pop, whoosh, ding (richtig), buzz (falsch), boom (Bass-Schlag), dong (Kirchenglocke Mitternacht), growl (Zombie), cheer (Kinder jubeln)

## stimmen\<name>\
- voice.mp3 = Sprecher (Stimme „Adam“, 1,2× schneller), lines.json = Text pro Satz, voice.json = Wörter mit Zeiten (Sekunden) + Satz-Start/Ende.
- zombie_nacht = Folge „10 von euch in der Zombie-Nacht“ (Prototyp).

## Neue Stimme bestellen
Text als Liste von Sätzen in eine Datei schreiben (z. B. `bestellung\<name>.json` = ["Satz 1", "Satz 2", ...]) und den Nutzer bitten,
der Cloud-Sitzung „Stimme <name> machen“ zu schreiben. Die Cloud-Sitzung legt sie dann unter stimmen\<name>\ ab.
