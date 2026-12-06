# Shirt-Texturen fuer Kevin
from PIL import Image, ImageDraw, ImageFont
import os
T=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex')+'/'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def hood(col,draw):
    im=Image.new('RGBA',(512,512),col); d=ImageDraw.Draw(im)
    d.line([(200,0),(215,170)],fill=(255,255,255),width=10); d.line([(312,0),(297,170)],fill=(255,255,255),width=10)
    d.rounded_rectangle([130,330,382,470],30,fill=tuple(max(0,c-35) for c in col[:3])+(255,)); draw(d); return im
hood((255,140,40,255),lambda d: d.text((190,170),'K',font=ImageFont.truetype(F,150),fill=(255,255,255),stroke_width=6,stroke_fill=(40,30,60))).save(T+'s_kevin_a.png')
hood((60,190,90,255),lambda d: None).save(T+'s_kevin_b.png')
im=Image.new('RGBA',(512,512),(130,80,230,255)); d=ImageDraw.Draw(im); d.polygon([(280,60),(170,280),(250,280),(210,450),(350,210),(270,210),(320,60)],fill=(255,220,40)); im.save(T+'s_kevin_c.png')
print('ok')
