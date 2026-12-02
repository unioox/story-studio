import json, os, base64, requests, subprocess
S = json.load(open('script.json'))
text = ' '.join(t for _, t in S)
r = requests.post('https://api.elevenlabs.io/v1/text-to-speech/DQ4rTqXxHr077oQgsA9D/with-timestamps',
                  headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY']},
                  json={'text': text, 'model_id': 'eleven_multilingual_v2',
                        'voice_settings': {'stability': .35, 'similarity_boost': .8, 'style': .5, 'speed': 1.2}}, timeout=180)
r.raise_for_status(); d = r.json()
open('voice.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
al = d['alignment']; ch, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
# Wörter
words = []; cur = ''; ws = None
for c, a, b in zip(ch, st, en):
    if c.isspace():
        if cur: words.append({'text': cur, 'start': ws, 'end': pe}); cur = ''
    else:
        if not cur: ws = a
        cur += c; pe = b
if cur: words.append({'text': cur, 'start': ws, 'end': pe})
# Szenen über Zeichen-Offsets
scenes = []; off = 0
for shot, t in S:
    a, b = off, off + len(t) - 1
    scenes.append({'shot': shot, 't0': round(st[a], 3), 't1': round(en[b], 3), 'text': t}); off += len(t) + 1
json.dump({'scenes': scenes, 'words': words}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
for s in scenes: print(s['shot'], s['t0'], s['t1'])
