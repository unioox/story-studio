# Baut die Zeitleiste eines Videos fuer das Story Studio:  System/vX/zeitleiste.json + System/vX/zeitleiste/NN.jpg
# Aufruf: python3 mk_zeitleiste.py vX <kit_zeitleiste.json> [<stills_ordner>]
#   kit_zeitleiste.json kommt aus dem Kit:  VIDEO=NN npx tsx --tsconfig ... src/engine/tools/zeitleiste.ts > datei.json
import json, os, sys, glob

v, src = sys.argv[1], sys.argv[2]
stills = sys.argv[3] if len(sys.argv) > 3 else None
here = os.path.dirname(os.path.abspath(__file__))
vd = os.path.join(here, v)
d = json.load(open(src, encoding='utf-8'))
L = d['len']

# Einstellungen = Stuecke zwischen den harten Schnitten
b = [0.0] + [c for c in d['cuts'] if 0 < c < L] + [L]
segs = [(b[i], b[i + 1]) for i in range(len(b) - 1) if b[i + 1] - b[i] > 0.05]


def cam_at(t):
    best = d['cam'][0]
    for c in d['cam']:
        if c['t'] <= t + 1e-6:
            best = c
    return best


def cam_label(s):
    fov, el, push, mv = s.get('fov', 60), s.get('el', 0), s.get('push', 1), s.get('move')
    if push and push >= 1.12:
        k, n = 'zoom', 'Crash-Zoom'
    elif el <= -9:
        k, n = 'frosch', 'Frosch'
    elif el >= 22:
        k, n = 'oben', 'Von oben'
    elif fov >= 70:
        k, n = 'weit', 'Weit'
    else:
        k, n = 'nah', 'Nah'
    if mv == 'dolly' or (push and 1.0 < push < 1.12):
        n += ' · fährt ran'
    return k, n


shots = []
for i, (a, e) in enumerate(segs):
    c = cam_at((a + e) / 2)
    k, n = cam_label(c['s'])
    shots.append({'a': round(a, 2), 'e': round(e, 2), 'kind': k, 'name': n, 'fov': c['s'].get('fov'), 'el': c['s'].get('el'), 'bild': i})

# Szenen mit den ersten Woertern als Namen
words = d['words']
scenes = []
for name, a, e in d['shots']:
    ws = [w[0] for w in words if a - 0.05 <= w[1] < e and 'hicks' not in w[0].lower()]
    scenes.append({'a': a, 'e': e, 'id': name, 'text': ' '.join(ws[:5]) + (' …' if len(ws) > 5 else '')})

# Untertitel-Bloecke (CAPS = Wort-Index von/bis)
caps = []
for c in d['caps']:
    i0, i1 = c[0], c[1]
    if 0 <= i0 < len(words) and 0 <= i1 < len(words):
        caps.append({'a': words[i0][1], 'e': words[i1][2], 't': ' '.join(w[0] for w in words[i0:i1 + 1])})

sfx, mute = [], []
sp = os.path.join(vd, 'hicks_sfx.json')
if os.path.exists(sp):
    sj = json.load(open(sp, encoding='utf-8'))
    names = {'man2': '🔊 Mann', 'kid': '🔊 Kind', 'deep': '🔊 tief', 'high': '🔊 hoch'}
    for t, n, vol in sj.get('events', []):
        sfx.append({'a': round(t, 2), 'e': round(t + 0.45, 2), 't': names.get(n, '🔊 Schluckauf'), 'vol': vol})
    mute = [[round(x, 2), round(y, 2)] for x, y in sj.get('mute', [])]
for t, n in d.get('sfx', []):
    sfx.append({'a': round(t, 2), 'e': round(t + 0.5, 2), 't': n, 'vol': 1})

stimme = [{'a': w[1], 'e': w[2], 't': w[0]} for w in words if 'hicks' not in w[0].lower()]

title = v
try:
    title = json.load(open(os.path.join(vd, 'video.json'), encoding='utf-8')).get('title', v)
except Exception:
    pass

out = {'video': v, 'title': title, 'len': L, 'scenes': scenes, 'shots': shots, 'caps': caps, 'stimme': stimme, 'sfx': sfx, 'mute': mute,
       'stats': {'szenen': len(scenes), 'einstellungen': len(shots), 'woerter': len(stimme), 'geraeusche': len(sfx),
                 'schnitt': round(L / max(1, len(shots)), 2)}}

if stills:
    from PIL import Image
    od = os.path.join(vd, 'zeitleiste')
    os.makedirs(od, exist_ok=True)
    fs = sorted(glob.glob(os.path.join(stills, 'f*.png')))
    for i, f in enumerate(fs[:len(shots)]):
        im = Image.open(f).convert('RGB')
        im.thumbnail((144, 256))
        im.save(os.path.join(od, '%02d.jpg' % i), quality=72)
    out['bilder'] = min(len(fs), len(shots))
else:
    out['bilder'] = len(glob.glob(os.path.join(vd, 'zeitleiste', '*.jpg')))

json.dump(out, open(os.path.join(vd, 'zeitleiste.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(v, 'Zeitleiste:', out['stats'], 'Bilder:', out['bilder'])
