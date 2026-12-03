# Teilt jede Szene in kurze Einstellungen: harter Schnitt am Anfang jedes Satzes (wie die Vorbilder),
# lange Saetze werden zusaetzlich geteilt (max ~2,0 s), sehr kurze zusammengelegt (min ~0,8 s).
# Aufruf: python3 make_shots.py vL   -> schreibt jobs.txt (SHOT BILDER VARIANTE) + shots.json
import json, sys
P = sys.argv[1]; J = json.load(open(f'{P}/timing.json', encoding='utf-8')); S = J['scenes']; W = J.get('words', [])
MAXD, MIND = 2.0, 0.8
CYCLE = [0, 1, 2, 4, 3, 1]; shots = []; jobs = []
for i, x in enumerate(S):
    t0 = 0 if i == 0 else x['t0']; t1 = S[i+1]['t0'] if i+1 < len(S) else x['t1'] + 2.6
    cuts = [t0]
    ws = [w for w in W if t0 + .05 < w['start'] < t1 - .05]
    for k, w in enumerate(ws):   # Satzanfang = Wort nach . ! ?
        prev = ws[k-1] if k else None
        if prev and prev['text'].rstrip().endswith(('.', '!', '?', ':')): cuts.append(w['start'])
    cuts.append(t1); fine = [cuts[0]]
    for a, b in zip(cuts, cuts[1:]):
        n = max(1, round((b - a) / MAXD + .2)); step = (b - a) / n
        for j in range(1, n + 1): fine.append(a + j * step)
    merged = [fine[0]]
    for t in fine[1:]:
        if t - merged[-1] < MIND and t != fine[-1]: continue
        if t == fine[-1] and t - merged[-1] < MIND and len(merged) > 1: merged[-1] = t; continue
        merged.append(t)
    for j, (a, b) in enumerate(zip(merged, merged[1:])):
        v = CYCLE[(i + j) % len(CYCLE)] if j else 0
        shots.append({'shot': x['shot'], 'var': v, 't0': round(a, 3), 't1': round(b, 3)})
        jobs.append(f"{x['shot']} {round((b-a)*24)+2} {v}")
open(f'{P}/jobs.txt', 'w').write('\n'.join(jobs) + '\n')
json.dump(shots, open(f'{P}/shots.json', 'w'), indent=0)
d = [s['t1'] - s['t0'] for s in shots]
print(len(S), 'Szenen ->', len(shots), 'Einstellungen,', sum(int(j.split()[1]) for j in jobs), 'Bilder, Laenge', round(min(d), 2), '-', round(max(d), 2), 's')
