# Baut aus den gerenderten Bildern + Stimme das fertige Video (läuft in Blenders Python).
# Aufruf: blender -b --python-exit-code 1 -P studio_assemble.py -- <videoordner> <ffmpeg.exe> <ausgabe.mp4>
import sys, os, json, re, subprocess
a = sys.argv[sys.argv.index('--') + 1:]; P, FF, OUT = a[0], a[1], a[2]
J = json.load(open(os.path.join(P, 'timing.json'), encoding='utf-8')); S, W = J['scenes'], J['words']
cfg = json.load(open(os.path.join(P, 'video.json'), encoding='utf-8')) if os.path.exists(os.path.join(P, 'video.json')) else {}
def ff(*x): subprocess.run([FF, '-y', '-v', 'error', *x], check=True, cwd=P)
os.makedirs(os.path.join(P, 'clips'), exist_ok=True); lst = []
SH = json.load(open(os.path.join(P, 'shots.json'))) if os.path.exists(os.path.join(P, 'shots.json')) else None
CL = [(x['t0'], x['t1']) for x in SH] if SH else [((0 if i == 0 else x['t0']), (S[i+1]['t0'] if i+1 < len(S) else x['t1'] + 2.6)) for i, x in enumerate(S)]
for i, (t0, t1) in enumerate(CL):
    out = f'clips/c{i:02d}.mp4'
    ff('-framerate', '24', '-i', f'sc{i}/f_%04d.jpg', '-vf', 'scale=1080:1920:flags=lanczos,format=yuv420p', '-r', '24',
       '-t', f'{t1-t0:.3f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', out)
    lst.append(f"file '{os.path.basename(out)}'")
open(os.path.join(P, 'clips', 'list.txt'), 'w').write('\n'.join(lst))
ff('-f', 'concat', '-safe', '0', '-i', 'clips/list.txt', '-c', 'copy', 'video_raw.mp4')
def ts(t): h = int(t//3600); m = int(t % 3600 // 60); s = t % 60; return f'{h}:{m:02d}:{s:05.2f}'
FONT = cfg.get('font', 'Arial Black')
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       f'Style: H,{FONT},84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,8,3,8,60,60,330,1',
       f'Style: W,{FONT},104,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,9,4,5,40,40,0,1', '',
       '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
NUMW = {'null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','zwanzig','dreißig','vierzig','fünfzig','hundert','hundertsten','tausend','million','millionen','euro','kevin'}
HL = {x.lower() for x in cfg.get('hl', [])} | NUMW; RED = {x.lower() for x in cfg.get('red', [])}
for k, w in enumerate(W):
    txt = re.sub(r'[„“"–…\[\]]', '', w['text']).strip()
    if not txt: continue
    key = re.sub(r'[^\wäöüß]', '', txt.lower())
    col = '{\\c&H303BFF&}' if key in RED else ('{\\c&H00D5FF&}' if (key in HL or key.startswith('hus') or any(c.isdigit() for c in key)) else '')
    txt = col + txt.upper()
    t0 = w['start']; t1 = max(w['end'], t0 + .18)
    if k+1 < len(W): t1 = min(max(t1, W[k+1]['start']), W[k+1]['start'])
    ass.append(f'Dialogue: 0,{ts(t0)},{ts(t1)},W,,0,0,0,,{{\\pos(540,1180)\\fscx80\\fscy80\\t(0,90,\\fscx100\\fscy100)}}{txt}')
Y = '{\\c&H0000F0FF&}'
if cfg.get('hook'): ass.append(f'Dialogue: 1,0:00:00.00,0:00:02.60,H,,0,0,0,,{{\\fad(0,250)\\fscx70\\fscy70\\t(0,140,\\fscx100\\fscy100)}}' + cfg['hook'].replace('|', '\\N').replace('*', Y))
e0 = S[-1]['t1'] + .15
if cfg.get('question'): ass.append(f'Dialogue: 1,{ts(e0)},{ts(e0+2.45)},H,,0,0,0,,{{\\fad(150,0)\\fscx70\\fscy70\\t(0,140,\\fscx100\\fscy100)}}' + cfg['question'].replace('|', '\\N').replace('*', Y))
open(os.path.join(P, 'subs.ass'), 'w', encoding='utf-8').write('\n'.join(ass))
dur = S[-1]['t1'] + 2.6
mus = os.path.exists(os.path.join(P, 'music.mp3'))
inp = ['-i', 'video_raw.mp4', '-i', 'voice.mp3'] + (['-i', 'music.mp3'] if mus else [])
fc = '[0:v]ass=subs.ass[v];[1:a]volume=1.0[vo];' + (f"[2:a]volume={cfg.get('music_vol',0.35)}[mu];[vo][mu]amix=inputs=2:duration=first:normalize=0," if mus else '[vo]') + 'apad=pad_dur=2.6,loudnorm=I=-14:TP=-1.5:LRA=11[a]'
ff(*inp, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-t', f'{dur:.2f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
   '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', os.path.abspath(OUT))
print('VIDEO OK', OUT)
