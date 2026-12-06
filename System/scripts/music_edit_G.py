"""Musik für Story G (Release-Nacht): echter Mixkit-Track, auf Szenen geschnitten, Tape-Stop beim Stromausfall."""
import sys, os, json, subprocess, numpy as np, librosa
sys.path.insert(0, os.path.dirname(__file__))
from music import boom, braam, riser, note, add, duck, lowpass, SR
proj = sys.argv[1]; track = sys.argv[2]
J = json.load(open(f'{proj}/timing.json')); sc = {s['shot']: (s['t0'], s['t1']) for s in J['scenes']}
eins = J['eins']; strom = 37.349; total = sc['G13'][1] + 2.6
y, _ = librosa.load(track, sr=SR, mono=True)
_, bf = librosa.beat.beat_track(y=y, sr=SR); beats = librosa.frames_to_time(bf, sr=SR)
snap = lambda t: float(beats[np.argmin(abs(beats - t))])
n = int(total * SR); out = np.zeros(n); xf = int(.03 * SR)
def seg(v0, v1, t0, g=1.0, lp=None):
    a, b = int(v0 * SR), int(v1 * SR); s = y[int(t0 * SR): int(t0 * SR) + (b - a) + xf].copy()
    if lp: s = lowpass(lowpass(s, lp), lp)
    s[:xf] *= np.linspace(0, 1, xf); s[-xf:] *= np.linspace(1, 0, xf); add(out, s * g, v0)
seg(0, sc['G8'][0], snap(10.1))                        # Drop direkt am Anfang
seg(sc['G8'][0], eins, snap(41.3), .8)                 # 23:59 + Countdown: Breakdown
seg(eins, strom, snap(60.0))                           # "Eins" -> voller Beat beim Download
# Tape-Stop beim Stromausfall: die letzten 0,7 s werden langsamer und tiefer
ts = .7; i0 = int((strom - ts) * SR); m = int(ts * SR); src = out[i0:i0 + m].copy()
pos = np.cumsum(np.linspace(1, 0.05, m)); pos = np.clip(pos, 0, m - 1)
out[i0:i0 + m] = np.interp(pos, np.arange(m), src) * np.linspace(1, .2, m); out[i0 + m:int((strom + .05) * SR)] = 0
seg(strom + .9, sc['G12b'][0], snap(42.0), .55, lp=350)  # Dunkel: dumpf und leise
seg(sc['G12b'][0], total, snap(72.0))                  # Oma zockt -> Beat wieder voll
fx = np.zeros(n)
for at, k in [(0.0, 'b'), (eins, 'b'), (strom, 'bb'), (sc['G12b'][0], 'bb'), (sc['G13'][0], 'b')]:
    add(fx, boom(), at, .55)
    if k == 'bb': add(fx, braam(note(24)), at, .4)
add(fx, riser(1.3), eins - 1.3, .3); add(fx, riser(1.4), sc['G12b'][0] - 1.4, .3)
mix = out + fx
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / (np.max(abs(mix)) + 1e-9) * .9
mix = duck(mix, f'{proj}/voice.mp3', depth=.45)
os.makedirs(f'{proj}/assets/sfx', exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', f'{proj}/assets/sfx/music.mp3'],
               input=mix.astype(np.float32).tobytes(), check=True)
print('ok', round(total, 2))
