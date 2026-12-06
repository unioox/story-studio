# Fuegt Stille nach bestimmten Woertern ein und verschiebt timing.json.
# Aufruf: python3 add_pauses.py vN "ist...:0.7" "aufgewacht.:1.3"   (Wort:Sekunden, erstes Vorkommen ab Wort-Nr. optional "wort@12:0.5")
import json, sys, subprocess, shutil, os
P = sys.argv[1]
if not os.path.exists(f'{P}/voice_vor_pause.mp3'): shutil.copy(f'{P}/voice.mp3', f'{P}/voice_vor_pause.mp3'); shutil.copy(f'{P}/timing.json', f'{P}/timing_vor_pause.json')
J = json.load(open(f'{P}/timing_vor_pause.json', encoding='utf-8')); W = J['words']
cuts = []
for a in sys.argv[2:]:
    w, s = a.rsplit(':', 1); k0 = 0
    if '@' in w: w, k0 = w.split('@'); k0 = int(k0)
    k = next(i for i in range(k0, len(W)) if W[i]['text'] == w)
    t = (W[k]['end'] + W[k+1]['start']) / 2 if k + 1 < len(W) else W[k]['end'] + .05
    cuts.append((t, float(s), k))
cuts.sort()
def sh(t): return round(t + sum(s for c, s, _ in cuts if t > c), 3)
for x in W: x['start'] = sh(x['start']); x['end'] = sh(x['end'])
for x in J['scenes']: x['t0'] = sh(x['t0']); x['t1'] = sh(x['t1'])
json.dump(J, open(f'{P}/timing.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
parts = []; prev = 0; inp = []
f = ''
for i, (c, s, _) in enumerate(cuts):
    f += f'[0:a]atrim={prev}:{c},asetpts=PTS-STARTPTS[a{i}];aevalsrc=0:d={s}:s=44100:c=mono[z{i}];'; parts += [f'[a{i}]', f'[z{i}]']; prev = c
f += f'[0:a]atrim=start={prev},asetpts=PTS-STARTPTS[aL];'; parts.append('[aL]')
f += ''.join(parts) + f'concat=n={len(parts)}:v=0:a=1[o]'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{P}/voice_vor_pause.mp3', '-filter_complex', f, '-map', '[o]', '-ac', '1', '-ar', '44100', '-b:a', '192k', f'{P}/voice.mp3'], check=True)
for c, s, k in cuts: print(f'+{s}s nach "{W[k]["text"]}"')
print('Laenge', round(J['scenes'][-1]['t1'], 1))
