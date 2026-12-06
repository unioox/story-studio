# Texturen für Story G (GTA-Release): Schilder, Bildschirme, Tafel
from PIL import Image, ImageDraw, ImageFont, ImageFilter
T='tex/'; F='/root/.fonts/Fredoka-Bold.ttf'
def font(s): return ImageFont.truetype(F, s)
def center(d, W, y, txt, f, fill, stroke=0, sc=None):
    w = d.textbbox((0, 0), txt, font=f, stroke_width=stroke)[2]; d.text(((W - w) / 2, y), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=sc)
def grad(W, H, top, bot):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    return im
def glow(im):  # Neon-Glühen
    return Image.blend(im, im.filter(ImageFilter.GaussianBlur(14)), .35)
# Plakat: Release heute Nacht (ohne Logo – nur große 6)
im = grad(1024, 1400, (40, 10, 70), (255, 70, 140)); d = ImageDraw.Draw(im)
for i in range(7): d.ellipse([300 - i * 8, 420 - i * 8, 724 + i * 8, 844 + i * 8], outline=(255, 190, 90), width=3)
d.ellipse([330, 450, 694, 814], fill=(255, 150, 70))
for k in range(5): d.rectangle([300, 640 + k * 34, 724, 652 + k * 34], fill=(255, 70, 140) if True else 0)
center(d, 1024, 300, '6', font(520), (255, 255, 255), 10, (30, 0, 50))
center(d, 1024, 1010, 'HEUTE NACHT', font(120), (255, 240, 120), 6, (30, 0, 50))
center(d, 1024, 1160, '00:00', font(150), (120, 240, 255), 6, (30, 0, 50))
glow(im).save(T + 'g_plakat.png')
# Regel-Banner
im = Image.new('RGB', (1600, 700), (25, 10, 45)); d = ImageDraw.Draw(im); d.rounded_rectangle([20, 20, 1580, 680], 40, outline=(255, 70, 160), width=18)
center(d, 1600, 90, 'WER ZUERST', font(150), (255, 255, 255)); center(d, 1600, 250, 'DURCHSPIELT,', font(150), (255, 255, 255))
center(d, 1600, 430, 'REGIERT DIE STADT!', font(150), (255, 230, 80))
glow(im).save(T + 'g_regel.png')
# Bäcker-Schild
im = Image.new('RGB', (1200, 800), (250, 240, 215)); d = ImageDraw.Draw(im); d.rectangle([12, 12, 1188, 788], outline=(120, 70, 30), width=24)
center(d, 1200, 120, 'HEUTE ZU', font(230), (200, 40, 40)); center(d, 1200, 420, 'bin zocken', font(170), (40, 30, 30)); center(d, 1200, 620, '🎮'.encode('ascii', 'ignore').decode() + '- der Bäcker', font(80), (110, 90, 70))
im.save(T + 'g_baecker.png')
# Bäckerei-Ladenschild
im = Image.new('RGB', (1400, 360), (180, 90, 40)); d = ImageDraw.Draw(im); center(d, 1400, 50, 'BÄCKEREI', font(230), (255, 240, 200)); im.save(T + 'g_baeckerei.png')
# Tafel
im = Image.new('RGB', (1600, 900), (40, 75, 55)); d = ImageDraw.Draw(im)
center(d, 1600, 140, 'SCHULE FÄLLT AUS!', font(150), (245, 245, 235)); center(d, 1600, 420, 'Hausaufgabe:', font(130), (245, 245, 235)); center(d, 1600, 590, 'LEVEL 1', font(210), (255, 230, 90))
im.save(T + 'g_tafel.png')
# Countdown-Bildschirme + Download
for n in ('3', '2', '1', '0'):
    im = grad(1600, 900, (60, 20, 90), (255, 80, 150)); d = ImageDraw.Draw(im); center(d, 1600, 120 if n != '0' else 200, n if n != '0' else '00:00', font(600 if n != '0' else 380), (255, 255, 255), 14, (40, 0, 60)); glow(im).save(T + f'g_count{n}.png')
for p in (98, 99, 87):
    im = Image.new('RGB', (1600, 900), (12, 10, 25)); d = ImageDraw.Draw(im)
    center(d, 1600, 200, 'WIRD GELADEN …' if p != 87 else 'SPIEL-FORTSCHRITT', font(110), (230, 230, 255))
    d.rounded_rectangle([150, 420, 1450, 540], 30, outline=(255, 255, 255), width=10); d.rounded_rectangle([170, 440, 170 + int(1260 * p / 100), 520], 20, fill=(90, 230, 120) if p != 87 else (255, 80, 160))
    center(d, 1600, 600, f'{p} %', font(180), (255, 255, 255)); im.save(T + f'g_load{p}.png')
# Paket-Aufkleber
im = Image.new('RGB', (600, 400), (200, 150, 90)); d = ImageDraw.Draw(im); d.rectangle([60, 80, 540, 320], fill=(245, 240, 230)); center(d, 600, 120, 'KONSOLE', font(110), (40, 40, 40)); center(d, 600, 240, 'ZERBRECHLICH', font(55), (200, 40, 40)); im.save(T + 'g_paket.png')
# Neon-Schriftzüge für die Straße
for name, txt, col in (('g_neon_pizza', 'PIZZA 24/7', (255, 80, 160)), ('g_neon_game', 'GAME SHOP', (80, 220, 255)), ('g_neon_hotel', 'HOTEL', (255, 210, 80)), ('g_neon_open', 'OPEN', (120, 255, 140))):
    im = Image.new('RGB', (1200, 360), (10, 6, 20)); d = ImageDraw.Draw(im); center(d, 1200, 60, txt, font(210), col); glow(im).save(T + name + '.png')
print('ok')
