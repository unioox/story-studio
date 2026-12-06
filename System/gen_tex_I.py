# Texturen für Story I (Außer mir)
from PIL import Image, ImageDraw, ImageFont
T='tex/'; F='/root/.fonts/Fredoka-Bold.ttf'
def font(s): return ImageFont.truetype(F, s)
def center(d, W, y, txt, f, fill, stroke=0, sc=None):
    w = d.textbbox((0, 0), txt, font=f, stroke_width=stroke)[2]; d.text(((W - w) / 2, y), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=sc)
def grad(W, H, top, bot):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    return im
# Stadtlauf-Banner
im = grad(1600, 700, (255, 120, 60), (230, 50, 110)); d = ImageDraw.Draw(im); d.rounded_rectangle([20,20,1580,680],40,outline=(255,255,255),width=18)
center(d,1600,70,'GROSSER STADTLAUF!',font(150),(255,255,255),8,(90,0,40))
center(d,1600,300,'SIEGER KRIEGT:',font(105),(255,255,255),6,(90,0,40))
center(d,1600,440,'1 JAHR GRATIS-INTERNET',font(120),(255,235,60),8,(90,0,40))
im.save(T+'i_lauf.png')
# Start / Ziel
for name,txt,c in (('i_start.png','START',(40,170,80)),('i_ziel.png','ZIEL',(230,50,60))):
    im = Image.new('RGB',(1800,400),c); d=ImageDraw.Draw(im)
    for k in range(0,1800,100):
        for j in range(0,400,100):
            if (k//100+j//100)%2==0 and (k<300 or k>=1500): d.rectangle([k,j,k+99,j+99],fill=(20,20,24))
            elif (k<300 or k>=1500): d.rectangle([k,j,k+99,j+99],fill=(250,250,250))
    center(d,1800,40,txt,font(290),(255,255,255),12,(0,0,0)); im.save(T+name)
# TV: Update
im = grad(1600,900,(40,30,90),(120,40,160)); d=ImageDraw.Draw(im)
center(d,1600,180,'NEUES UPDATE!',font(170),(255,255,255),8,(20,0,40))
d.rounded_rectangle([200,520,1400,640],40,fill=(30,20,50),outline=(255,255,255),width=10); d.rounded_rectangle([215,535,1360,625],30,fill=(80,230,120))
center(d,1600,680,'99 %',font(120),(255,235,60),6,(20,0,40)); im.save(T+'i_update.png')
# TV: Opa gewinnt
im = grad(1600,900,(255,80,80),(120,20,60)); d=ImageDraw.Draw(im)
center(d,1600,150,'OPA GEWINNT!',font(210),(255,235,60),10,(60,0,20))
center(d,1600,460,'10 : 0',font(260),(255,255,255),10,(60,0,20)); im.save(T+'i_opa.png')
print('ok')
