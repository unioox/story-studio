# Stimme fuer ein Video: python gen_voice.py vK
# Standard: ElevenLabs "Adam", danach 1,25x schneller + hoeher (wie Tempo in CapCut)
import json, os, sys, base64, subprocess, requests
P = sys.argv[1]; S = json.load(open(f'{P}/script.json', encoding='utf-8'))
cfg = json.load(open(f'{P}/video.json', encoding='utf-8')) if os.path.exists(f'{P}/video.json') else {}
VOICE = cfg.get('voice_id', 'pNInz6obpgDQGcFmaJgB')   # Adam
SPEED = float(cfg.get('voice_speed', 1.25))
text = ' '.join(t for _, t in S)
r = requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps', headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY']},
                  json={'text': text, 'model_id': 'eleven_multilingual_v2', 'voice_settings': {'stability': .4, 'similarity_boost': .8, 'style': .4, 'speed': 1.0}}, timeout=180)
r.raise_for_status(); d = r.json()
open(f'{P}/voice_raw.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{P}/voice_raw.mp3', '-af', f'asetrate=44100*{SPEED},aresample=44100', '-b:a', '192k', f'{P}/voice.mp3'], check=True)
al = d['alignment']; ch = al['characters']; st = [x / SPEED for x in al['character_start_times_seconds']]; en = [x / SPEED for x in al['character_end_times_seconds']]
words = []; cur = ''; ws = None; pe = 0
for c, a, b in zip(ch, st, en):
    if c.isspace():
        if cur: words.append({'text': cur, 'start': round(ws, 3), 'end': round(pe, 3)}); cur = ''
    else:
        if not cur: ws = a
        cur += c; pe = b
if cur: words.append({'text': cur, 'start': round(ws, 3), 'end': round(pe, 3)})
scenes = []; off = 0
for shot, t in S:
    a, b = off, off + len(t) - 1
    scenes.append({'shot': shot, 't0': round(st[a], 3), 't1': round(en[b], 3), 'text': t}); off += len(t) + 1
json.dump({'scenes': scenes, 'words': words}, open(f'{P}/timing.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
jobs = []
for i, x in enumerate(scenes):
    t0 = 0 if i == 0 else x['t0']; t1 = scenes[i+1]['t0'] if i+1 < len(scenes) else x['t1'] + 2.6
    jobs.append(f"{x['shot']} {round((t1 - t0) * 24) + 2}")
open(f'{P}/jobs.txt', 'w').write('\n'.join(jobs) + '\n')
print('Laenge', round(scenes[-1]['t1'], 1), 's  -', len(text), 'Zeichen')
