# Texturen fuer Story L (Schlafen kostet Geld)
from PIL import Image, ImageDraw, ImageFont
import os
T=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex')+'/'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(s): return ImageFont.truetype(F,s)
def center(d,W,y,t,f,fill,stroke=0,sc=None):
    w=d.textbbox((0,0),t,font=f,stroke_width=stroke)[2]; d.text(((W-w)/2,y),t,font=f,fill=fill,stroke_width=stroke,stroke_fill=sc)
im=Image.new('RGB',(1600,900),(40,40,120)); d=ImageDraw.Draw(im)
for y in range(900): d.line([(0,y),(1600,y)],fill=(int(60+y*.1),int(40+y*.05),int(160-y*.05)))
d.rounded_rectangle([20,20,1580,880],50,outline=(255,220,60),width=18)
center(d,1600,100,'1 STUNDE SCHLAF',font(140),(255,255,255),8,(20,10,60)); center(d,1600,330,'=',font(170),(255,255,255))
center(d,1600,520,'1 €',font(300),(255,220,60),10,(20,10,60)); im.save(T+'l_schild.png')
im=Image.new('RGB',(1000,1300),(252,248,236)); d=ImageDraw.Draw(im); d.rectangle([24,24,976,1276],outline=(200,40,40),width=14)
center(d,1000,80,'SCHLAFRECHNUNG',font(92),(30,30,40)); d.line([(100,210),(900,210)],fill=(200,40,40),width=6)
for i,(a,b) in enumerate([('Montag','12 Std'),('Dienstag','12 Std'),('Mittwoch','13 Std'),('...','...')]):
    d.text((110,260+i*110),a,font=font(64),fill=(60,60,70)); w=d.textbbox((0,0),b,font=font(64))[2]; d.text((890-w,260+i*110),b,font=font(64),fill=(60,60,70))
d.line([(100,730),(900,730)],fill=(30,30,40),width=5); center(d,1000,780,'ZU ZAHLEN:',font(80),(30,30,40)); center(d,1000,900,'2.000 €',font(220),(210,30,30),6,(80,0,0))
im.save(T+'l_rechnung.png')
im=Image.new('RGBA',(512,512),(0,0,0,0)); d=ImageDraw.Draw(im)
for i,(x,y,s) in enumerate([(40,330,150),(200,180,190),(330,10,230)]): d.text((x,y),'Z',font=font(s),fill=(255,255,255,255),stroke_width=10,stroke_fill=(60,60,140,255))
im.save(T+'l_zzz.png')
im=Image.new('RGB',(800,800),(255,255,250)); d=ImageDraw.Draw(im); d.ellipse([20,20,780,780],outline=(30,30,40),width=30)
import math
for k in range(12): a=math.radians(k*30); d.line([(400+330*math.sin(a),400-330*math.cos(a)),(400+290*math.sin(a),400-290*math.cos(a))],fill=(30,30,40),width=16)
d.line([(400,400),(400,170)],fill=(30,30,40),width=24); d.line([(400,400),(560,470)],fill=(30,30,40),width=24); im.save(T+'l_uhr.png')
# muede Augen (Baecker) + schlafen (Augen zu)
base=Image.open(T+'fx_skeptisch_o.png').convert('RGBA'); d=ImageDraw.Draw(base)
for x in (150,365): d.arc([x-70,250,x+70,330],10,170,fill=(90,60,90,255),width=16); d.arc([x-60,270,x+60,350],10,170,fill=(120,80,110,200),width=12)
base.save(T+'f_muede.png')
print('ok')
