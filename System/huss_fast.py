# Macht nur die "Huss, huss, huss"-Stellen schneller (ca. 0,24 s pro Huss) und passt timing.json an.
# Aufruf: python3 huss_fast.py vL   (danach: python3 make_shots.py vL)
import json, sys, subprocess, os
P = sys.argv[1]; PER = float(sys.argv[2]) if len(sys.argv) > 2 else 0.24
import shutil
if not os.path.exists(f'{P}/timing_vor_huss.json'): shutil.copy(f'{P}/timing.json', f'{P}/timing_vor_huss.json')
J = json.load(open(f'{P}/timing_vor_huss.json', encoding='utf-8')); W = J['words']
ish = lambda w: w['text'].strip(' .,!?:;"').lower().startswith('hus')
runs = []; i = 0
while i < len(W):
    if ish(W[i]):
        j = i
        while j + 1 < len(W) and ish(W[j+1]): j += 1
        if j > i: runs.append((i, j))
        i = j + 1
    else: i += 1
segs = []; cur = 0.0; mapping = []
for i, j in runs:
    a = W[i]['start']; b = W[j]['end']; n = j - i + 1; f = max(1.0, min(3.0, (b - a) / (n * PER)))
    segs.append((cur, a, 1.0)); segs.append((a, b, f)); mapping.append((a, b, f)); cur = b
segs.append((cur, None, 1.0))
def tmap(t):
    shift = 0.0
    for a, b, f in mapping:
        if t <= a: break
        if t < b: return round(a - shift + (t - a) / f, 3)
        shift += (b - a) - (b - a) / f
    return round(t - shift, 3)
parts = []; filt = []
for k, (a, b, f) in enumerate(segs):
    tr = f'atrim=start={a}' + (f':end={b}' if b is not None else '') + ',asetpts=PTS-STARTPTS'
    if f > 1.0:
        x = f; ch = []
        while x > 2.0: ch.append('atempo=2.0'); x /= 2.0
        ch.append(f'atempo={x:.4f}'); tr += ',' + ','.join(ch)
    filt.append(f'[0:a]{tr}[s{k}]'); parts.append(f'[s{k}]')
fc = ';'.join(filt) + ';' + ''.join(parts) + f'concat=n={len(parts)}:v=0:a=1[o]'
if not os.path.exists(f'{P}/voice_vor_huss.mp3'): os.replace(f'{P}/voice.mp3', f'{P}/voice_vor_huss.mp3')
subprocess.run(['ffmpeg', '-y', '-nostdin', '-v', 'error', '-i', f'{P}/voice_vor_huss.mp3', '-filter_complex', fc, '-map', '[o]', '-b:a', '192k', f'{P}/voice.mp3'], check=True)
for w in W: w['start'] = tmap(w['start']); w['end'] = tmap(w['end'])
for x in J['scenes']: x['t0'] = tmap(x['t0']); x['t1'] = tmap(x['t1'])
json.dump(J, open(f'{P}/timing.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(runs), 'Huss-Stellen schneller:', [round(f, 2) for _, _, f in mapping])
