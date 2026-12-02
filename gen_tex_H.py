# Texturen für Story H (5 Sterne)
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
T='tex/'; F='/root/.fonts/Fredoka-Bold.ttf'
def font(s): return ImageFont.truetype(F, s)
def center(d, W, y, txt, f, fill, stroke=0, sc=None):
    w = d.textbbox((0, 0), txt, font=f, stroke_width=stroke)[2]; d.text(((W - w) / 2, y), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=sc)
def grad(W, H, top, bot):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    return im
def star(d, cx, cy, r, fill, outline=(40,20,0)):
    pts=[(cx+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5), cy-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5)) for i in range(10)]
    d.polygon(pts, fill=fill, outline=outline, width=8)
# Regel-Plakat
im = grad(1600, 900, (255, 90, 160), (60, 200, 230)); d = ImageDraw.Draw(im); d.rounded_rectangle([20,20,1580,880],40,outline=(255,255,255),width=18)
center(d,1600,80,'NEUE REGEL:',font(120),(255,255,255),6,(60,0,60))
center(d,1600,230,'WER GTA 6 SPIELT,',font(125),(255,255,255),8,(60,0,60))
center(d,1600,410,'KRIEGT ECHTE STERNE!',font(125),(255,235,60),8,(60,0,60))
for k in range(5): star(d,480+k*160,730,70,(255,215,40))
im.save(T+'h_regel.png')
# Lackiererei-Schild
im = Image.new('RGB',(1600,400),(30,200,200)); d=ImageDraw.Draw(im); d.rectangle([12,12,1588,388],outline=(255,80,170),width=24)
center(d,1600,60,'LACKIEREREI',font(250),(255,255,255),10,(255,60,150)); im.save(T+'h_lack.png')
# Halteverbot
im = Image.new('RGBA',(600,600),(0,0,0,0)); d=ImageDraw.Draw(im); d.ellipse([10,10,590,590],fill=(210,30,30)); d.ellipse([80,80,520,520],fill=(30,80,190))
d.line([(120,120),(480,480)],fill=(210,30,30),width=70); d.line([(480,120),(120,480)],fill=(210,30,30),width=70); im.save(T+'h_halt.png')
# Spiel-Bildschirm (eigener Stil, kein Logo)
im = grad(1600,900,(255,120,80),(120,40,160)); d=ImageDraw.Draw(im)
d.ellipse([600,180,1000,580],fill=(255,210,90))
for k in range(6): d.rectangle([560,380+k*30,1040,392+k*30],fill=(200,70,140))
d.polygon([(0,900),(1600,900),(900,520),(700,520)],fill=(50,40,70)); d.polygon([(780,900),(820,900),(802,520),(798,520)],fill=(255,230,120))
for x in (150,1350):
    d.rectangle([x,420,x+30,900],fill=(30,15,40)); [d.ellipse([x-120+i*40,360+(i%2)*30,x+60+i*40,440+(i%2)*30],fill=(30,15,40)) for i in range(4)]
for k in range(5): star(d,1150+k*85,90,36,(255,215,40) if k<3 else (90,90,100))
im.save(T+'h_game.png')
# Tafel Lehrer
im = Image.new('RGB',(1600,900),(40,75,55)); d=ImageDraw.Draw(im)
center(d,1600,160,'KORREKTUR:',font(170),(245,245,235)); center(d,1600,420,'Arbeit 120 von 120',font(140),(255,230,90)); center(d,1600,640,'endlich fertig :)',font(110),(245,245,235))
im.save(T+'h_tafel.png')
# Polizei-Schild
im = Image.new('RGB',(1400,360),(30,60,140)); d=ImageDraw.Draw(im); center(d,1400,50,'POLIZEI',font(240),(255,255,255)); im.save(T+'h_polizei.png')
print('ok')
