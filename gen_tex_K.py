# Texturen für Story K (Huss-Haus)
from PIL import Image, ImageDraw, ImageFont
import os
T=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex')+'/'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(s): return ImageFont.truetype(F,s)
def center(d,W,y,txt,f,fill,stroke=0,sc=None):
    w=d.textbbox((0,0),txt,font=f,stroke_width=stroke)[2]; d.text(((W-w)/2,y),txt,font=f,fill=fill,stroke_width=stroke,stroke_fill=sc)
# Brief vom Bürgermeister
im=Image.new('RGB',(1000,1300),(250,244,228)); d=ImageDraw.Draw(im)
d.rectangle([30,30,970,1270],outline=(180,40,40),width=14)
center(d,1000,90,'STADTVERWALTUNG',font(64),(40,40,60)); center(d,1000,180,'Der Bürgermeister',font(46),(90,90,110))
d.line([(120,270),(880,270)],fill=(180,40,40),width=6)
for i,t in enumerate(['Wer bis','SONNTAG','kein Stockwerk','hat,','MUSS','AUSZIEHEN!']):
    big=t.isupper(); center(d,1000,330+i*140,t,font(118 if big else 82),(200,30,30) if big else (30,30,40))
im.save(T+'k_brief.png')
# Bäckerei-Schild
im=Image.new('RGB',(1400,420),(120,60,30)); d=ImageDraw.Draw(im); d.rounded_rectangle([12,12,1388,408],40,outline=(250,220,150),width=14)
center(d,1400,95,'BÄCKEREI',font(200),(255,230,160),6,(60,25,10)); im.save(T+'k_baecker.png')
# Stockwerk-Schilder
for n,c in (('40',(230,120,40)),('100',(200,40,60))):
    im=Image.new('RGB',(900,600),c); d=ImageDraw.Draw(im); d.rounded_rectangle([14,14,886,586],50,outline=(255,255,255),width=16)
    center(d,900,40,n,font(330),(255,255,255),8,(40,10,10)); center(d,900,440,'STOCKWERKE',font(90),(255,255,255)); im.save(T+f'k_{n}.png')
# Bäcker-Schürze (Shirt-Textur)
im=Image.new('RGBA',(512,512),(244,244,240,255)); d=ImageDraw.Draw(im); d.rectangle([110,140,400,512],fill=(225,225,220,255)); d.line([(110,140),(60,0)],fill=(200,200,195),width=14); d.line([(400,140),(450,0)],fill=(200,200,195),width=14)
im.save(T+'s_baecker.png')
print('ok')
# LED-Bildschirm: Huss-Ranking
im=Image.new('RGB',(1000,1400),(14,10,40)); d=ImageDraw.Draw(im)
d.rectangle([0,0,1000,170],fill=(255,40,140)); center(d,1000,30,'HUSS-RANKING',font(110),(255,255,255))
rows=[('1.','OMA','100'),('2.','BÄCKER','40'),('3.','POSTBOTE','34'),('4.','LEHRERIN','27'),('5.','HUND','12')]
for i,(a,b,c) in enumerate(rows):
    y=220+i*180; d.rounded_rectangle([40,y,960,y+150],24,fill=(40,30,90))
    d.text((70,y+30),a,font=font(90),fill=(255,210,60)); d.text((200,y+30),b,font=font(90),fill=(255,255,255)); w=d.textbbox((0,0),c,font=font(90))[2]; d.text((930-w,y+30),c,font=font(90),fill=(80,255,160))
d.rounded_rectangle([40,1180,960,1360],24,fill=(120,10,30),outline=(255,60,60),width=8)
d.text((70,1220),'99.',font=font(90),fill=(255,120,120)); d.text((240,1220),'MAX',font=font(90),fill=(255,255,255)); d.text((800,1220),'0',font=font(90),fill=(255,80,80))
im.save(T+'k_ranking.png'); print('ranking ok')
