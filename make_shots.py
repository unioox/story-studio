# Teilt jede Szene in kurze Einstellungen (~1,6 s) mit wechselnden Blickwinkeln.
# Aufruf: python3 make_shots.py vL   -> schreibt jobs.txt (SHOT BILDER VARIANTE) + shots.json
import json, sys
P = sys.argv[1]; S = json.load(open(f'{P}/timing.json', encoding='utf-8'))['scenes']
CYCLE = [0, 1, 2, 4, 3, 1]; shots = []; jobs = []
for i, x in enumerate(S):
    t0 = 0 if i == 0 else x['t0']; t1 = S[i+1]['t0'] if i+1 < len(S) else x['t1'] + 2.6
    d = t1 - t0; k = max(1, round(d / 1.6)); step = d / k
    for j in range(k):
        a = t0 + j*step; b = t0 + (j+1)*step; v = CYCLE[(i + j) % len(CYCLE)] if j else 0
        shots.append({'shot': x['shot'], 'var': v, 't0': round(a, 3), 't1': round(b, 3)})
        jobs.append(f"{x['shot']} {round((b-a)*24)+2} {v}")
open(f'{P}/jobs.txt', 'w').write('\n'.join(jobs) + '\n')
json.dump(shots, open(f'{P}/shots.json', 'w'), indent=0)
print(len(S), 'Szenen ->', len(shots), 'Einstellungen,', sum(int(j.split()[1]) for j in jobs), 'Bilder')
