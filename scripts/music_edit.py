"""Schneidet einen echten Track (Mixkit, Free License) passend auf die Szenen und legt Knalle/Stille darauf.
Usage: python3 music_edit.py <projekt> <track.mp3> <laenge>"""
import sys, os, json, subprocess, numpy as np, librosa
sys.path.insert(0, os.path.dirname(__file__))
from music import boom, braam, riser, note, add, duck, SR
proj, track, total = sys.argv[1], sys.argv[2], float(sys.argv[3])
y, _ = librosa.load(track, sr=SR, mono=True)
tempo, bf = librosa.beat.beat_track(y=y, sr=SR); beats = librosa.frames_to_time(bf, sr=SR)
snap = lambda t: float(beats[np.argmin(abs(beats - t))])
sc = {s['shot']: (s['t0'], s['t1']) for s in json.load(open(f'{proj}/timing.json'))['scenes']}
# (Video-Start, Track-Start): Drop auf 0, frischer Abschnitt beim Dach-Reveal, Breakdown beim alten Mann, wieder voll bei der zweiten Stadt
segs = [(0.0, snap(10.1)), (sc['B5_1'][0], snap(60.0)), (sc['B6'][0], snap(41.3)), (sc['B7'][0], snap(72.0))]
n = int(total * SR); out = np.zeros(n); xf = int(.03 * SR)
for i, (v0, t0) in enumerate(segs):
    v1 = segs[i + 1][0] if i + 1 < len(segs) else total
    a, b = int(v0 * SR), int(v1 * SR); seg = y[int(t0 * SR): int(t0 * SR) + (b - a) + xf].copy()
    seg[:xf] *= np.linspace(0, 1, xf); seg[-xf:] *= np.linspace(1, 0, xf)
    add(out, seg, v0, 1.0)
gate = np.ones(n)
def silence(a, b): gate[int(a * SR):int(b * SR)] = 0
silence(sc['B5_1'][0] - .35, sc['B5_1'][0] + .02)
silence(sc['B8'][1] - .7, sc['B8'][1] - .33)
from music import lowpass
gate = lowpass(gate, 60)
fx = np.zeros(n)
for at, k in [(0.0, 'b'), (sc['B3'][0] + 3.9, 'b'), (sc['B5_1'][0] + .05, 'bb'), (sc['B7'][0], 'b'), (sc['B8'][1] - .35, 'bb')]:
    add(fx, boom(), at, .55)
    if k == 'bb': add(fx, braam(note(24)), at, .4)
for key in ('B5_1', 'B7'): add(fx, riser(1.4), max(0, sc[key][0] - 1.4), .25)
mix = out * gate + fx
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / (np.max(abs(mix)) + 1e-9) * .9
vp = f'{proj}/voice.mp3'
if os.path.exists(vp): mix = duck(mix, vp, depth=.45)
o = f'{proj}/assets/sfx/music.mp3'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', o],
               input=mix.astype(np.float32).tobytes(), check=True)
print('ok', segs, float(np.atleast_1d(tempo)[0]))
