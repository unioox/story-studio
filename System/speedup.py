# Stimme schneller machen ohne neue Aufnahme: python3 speedup.py vL 1.18
import json, sys, subprocess, os
P, f = sys.argv[1], float(sys.argv[2])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{P}/voice.mp3', '-af', f'atempo={f}', '-b:a', '192k', f'{P}/voice_fast.mp3'], check=True)
os.replace(f'{P}/voice_fast.mp3', f'{P}/voice.mp3')
J = json.load(open(f'{P}/timing.json', encoding='utf-8'))
for x in J['scenes']: x['t0'] = round(x['t0']/f, 3); x['t1'] = round(x['t1']/f, 3)
for w in J['words']: w['start'] = round(w['start']/f, 3); w['end'] = round(w['end']/f, 3)
json.dump(J, open(f'{P}/timing.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('schneller x', f, '-> Laenge', J['scenes'][-1]['t1'])
