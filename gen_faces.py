# Erzeugt animierbare Gesichter: tex/fx_<emotion>_<variante>.png
# Varianten: o (normal), b (blinzeln), l / r (Blick links/rechts), t (Mund offen, "reden")
from PIL import Image, ImageDraw
import os
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex') + '/'
S = 512; K = '#16141a'; MO = '#43101a'
EX = (184, 326); EY = 226

def eyes(d, kind, dx=0):
    for x in EX:
        if kind == 'closed':
            d.line([(x-24, EY+4), (x+24, EY+4)], fill=K, width=11)
        elif kind == 'happy':  # ^ ^
            d.arc([x-26, EY-18, x+26, EY+30], 200, 340, fill=K, width=12)
        elif kind == 'wide':
            d.ellipse([x-46, EY-56, x+46, EY+56], fill='white', outline=K, width=12)
            d.ellipse([x-11+dx, EY-11, x+11+dx, EY+11], fill=K)
        elif kind == 'half':  # müde / skeptisch
            d.ellipse([x-22+dx//2, EY-30, x+22+dx//2, EY+36], fill=K)
            d.rectangle([x-30, EY-34, x+30, EY-4], fill=(0, 0, 0, 0))
            d.line([(x-26, EY-4), (x+26, EY-4)], fill=K, width=7)
        else:  # grosse Comic-Augen: weiss, dicker Rand, grosse Pupille, Glanzpunkt
            d.ellipse([x-38, EY-46, x+38, EY+46], fill='white', outline=K, width=11)
            d.ellipse([x-20+dx, EY-22, x+20+dx, EY+26], fill=K)
            d.ellipse([x-12+dx, EY-16, x-1+dx, EY-4], fill='white')

def brows(d, kind):
    if not kind: return
    for s, x in ((-1, EX[0]), (1, EX[1])):
        if kind == 'up':      a, b = (x-30, EY-74), (x+30, EY-80)
        elif kind == 'angry': a, b = (x-32, EY-84+s*12), (x+32, EY-84-s*12)
        elif kind == 'worry': a, b = (x-32, EY-70-s*14), (x+32, EY-70+s*14)
        elif kind == 'flat':  a, b = (x-30, EY-62), (x+30, EY-62)
        if s == 1 and kind == 'up': a, b = (x-30, EY-80), (x+30, EY-74)
        d.line([a, b], fill=K, width=11)

def mouth(d, kind):
    c = 256; y = 330
    if kind == 'neutral': d.line([(c-30, y), (c+30, y)], fill=K, width=12)
    elif kind == 'slight': d.arc([c-40, y-34, c+40, y+12], 30, 150, fill=K, width=12)
    elif kind == 'smile': d.arc([c-70, y-60, c+70, y+20], 25, 155, fill=K, width=12)
    elif kind == 'open':
        d.chord([c-78, y-40, c+78, y+70], 0, 180, fill=MO); d.rectangle([c-60, y+12, c+60, y+26], fill='white')
    elif kind == 'talk': d.ellipse([c-26, y-12, c+26, y+30], fill=MO)
    elif kind == 'o': d.ellipse([c-24, y-26, c+24, y+30], fill=MO)
    elif kind == 'bigo': d.ellipse([c-36, y-34, c+36, y+52], fill=MO)
    elif kind == 'frown': d.arc([c-50, y, c+50, y+60], 205, 335, fill=K, width=12)
    elif kind == 'wavy':
        pts = [(c-48+i*16, y+(8 if i % 2 else -8)) for i in range(7)]; d.line(pts, fill=K, width=12)
    elif kind == 'teeth':
        d.rounded_rectangle([c-66, y-22, c+66, y+26], 8, fill='white', outline=K, width=12)
        for i in range(1, 6): d.line([(c-66+i*22, y-20), (c-66+i*22, y+24)], fill=K, width=5)
    elif kind == 'smirk': d.arc([c-20, y-40, c+70, y+14], 20, 150, fill=K, width=12)

# Emotion: (augen, brauen, mund, mund_beim_reden, schweiss)
EMO = {
    'neutral': ('n', None, 'neutral', 'talk', 0),
    'ruhig':   ('n', None, 'slight', 'talk', 0),
    'froh':    ('n', 'up', 'smile', 'open', 0),
    'lachen':  ('happy', 'up', 'open', 'open', 0),
    'staunen': ('wide', 'up', 'o', 'bigo', 0),
    'schock':  ('wide', 'up', 'bigo', 'bigo', 0),
    'sorge':   ('n', 'worry', 'wavy', 'talk', 0),
    'angst':   ('wide', 'worry', 'wavy', 'bigo', 1),
    'traurig': ('n', 'worry', 'frown', 'talk', 0),
    'boese':   ('n', 'angry', 'teeth', 'teeth', 0),
    'fies':    ('half', 'angry', 'smirk', 'talk', 0),
    'skeptisch': ('half', 'flat', 'neutral', 'talk', 0),
}

def face(emo, var):
    e, b, m, mt, sw = EMO[emo]
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for x in (150, 362): d.ellipse([x-30, 300, x+30, 328], fill=(240, 150, 140, 150))
    ek = {'n': 'n', 'happy': 'happy', 'wide': 'wide', 'half': 'half'}[e]
    if var == 'b' and ek != 'happy': ek = 'closed'
    dx = {'l': -12, 'r': 12}.get(var, 0)
    eyes(d, ek, dx); brows(d, b); mouth(d, mt if var == 't' else m)
    if sw: d.ellipse([420, 110, 452, 160], fill=(150, 205, 245, 255))
    z = 1.22; c = S/2; r = S/(2*z); cy = 280  # Züge vergrößern (kräftiger auf dem Handy)
    im = im.crop((int(c-r), int(cy-r), int(c+r), int(cy+r))).resize((S, S), Image.LANCZOS)
    return im

if __name__ == '__main__':
    for emo in EMO:
        for var in 'oblrt':
            face(emo, var).save(f'{T}fx_{emo}_{var}.png')
    print('ok', len(EMO) * 5)
