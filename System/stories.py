import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from lib import *
SHOT=os.environ.get('SHOT','A1'); OUT=f'{D}/stills/{SHOT}.png'
reset(int.from_bytes(SHOT.encode(),'little')%9973)
# ---------- Bausteine ----------
def billboard(img,loc,size,rotz=0,emit=1.2,frame='#2a2a30'):
    r=empty(loc,(0,0,rotz)); box((size[0]+1.2,1,size[1]+1.2),(0,.6,0),mat(frame,.4),bev=.2,parent=r)
    plane(size,(0,-.02,0),(R(90),0,0),imat(img,emit_self=emit),parent=r); return r
def town(kind='day',y0=-80,y1=420,cross=(140,),side=40):
    ground(); sky(kind); street(0,y0,y1,cross=cross,night=kind=='night')
    for cy in cross:
        road_x(cy,-260,260,skip=(0,))
        for s in (-1,1):
            for xx in list(range(-250,-40,30))+list(range(50,260,30)): lot(random.choice(['sub','com','com']),xx,cy+s*37,0 if s<0 else R(180))
    skyline(0,200,900,26)
def dog(loc,rotz=0,col='#c8925a',hat=False,s=1,parent=None):
    r=empty(loc,(0,0,rotz),parent); r.scale=(s,s,s); m=mat(col,.7); dk=mat('#6a4428',.7)
    box((1.4,2.6,1.3),(0,0,1.5),m,bev=.2,parent=r)
    for x in (-.45,.45):
        for y in (-.9,.9): box((.4,.4,1.0),(x,y,.5),m,bev=.1,parent=r)
    box((1.2,1.2,1.1),(0,-1.6,2.3),m,bev=.25,parent=r); box((.6,.6,.45),(0,-2.25,2.05),mat('#e8d2b0',.7),bev=.15,parent=r); box((.25,.15,.2),(0,-2.55,2.2),mat('#1a1414',.4),bev=.05,parent=r)
    for x in (-.55,.55): box((.3,.4,.7),(x,-1.5,2.75),dk,bev=.1,parent=r)
    for x in (-.28,.28): box((.15,.05,.2),(x,-2.21,2.5),mat('#111111',.3),bev=0,parent=r)
    box((.25,.9,.25),(0,1.6,2.0),m,bev=.08,rot=(R(-40),0,0),parent=r)
    if hat: box((.9,.85,.08),(0,-1.6,2.9),mat('#15161c',.35),bev=.03,parent=r); box((.6,.55,.7),(0,-1.6,3.25),mat('#15161c',.35),bev=.04,parent=r)
    return r
def hamster(loc,s=1,parent=None):
    r=empty(loc,(0,0,0),parent); r.scale=(s,s,s); m=mat('#e8a860',.7)
    ico(.6,(0,0,.55),m,parent=r).scale=(1,1.2,.9); ico(.25,(0,-.6,.5),mat('#fff0e0',.7),parent=r)
    for x in (-.3,.3): ico(.15,(x,0,1.05),m,parent=r); ico(.06,(x*.6,-.62,.68),mat('#111111',.3),parent=r)
    return r
def cat(loc,rotz=0,col='#808088',parent=None):
    r=empty(loc,(0,0,rotz),parent); m=mat(col,.7)
    box((1.0,2.0,.9),(0,0,1.1),m,bev=.2,parent=r)
    for x in (-.3,.3):
        for y in (-.7,.7): box((.3,.3,.7),(x,y,.35),m,bev=.08,parent=r)
    box((1.0,.9,.9),(0,-1.2,1.75),m,bev=.22,parent=r)
    for x in (-.3,.3): bpy.ops.mesh.primitive_cone_add(radius1=.2,depth=.4,location=(x,-1.2,2.35)); c=bpy.context.object; c.data.materials.append(m); c.parent=r; ico(.08,(x,-1.66,1.85),mat('#2aff8a',.3,emit=2),parent=r)
    box((.2,.2,1.3),(0,1.1,1.8),m,bev=.08,rot=(R(30),0,0),parent=r); return r
def elephant(loc,rotz=0,s=1,parent=None):
    r=empty(loc,(0,0,rotz),parent); r.scale=(s,s,s); m=mat('#8c96a8',.7)
    box((4,6,3.8),(0,0,4.2),m,bev=.6,parent=r)
    for x in (-1.3,1.3):
        for y in (-2,2): box((1.3,1.3,2.6),(x,y,1.3),m,bev=.3,parent=r)
    box((3,2.6,2.8),(0,-3.6,5.4),m,bev=.6,parent=r)
    for x in (-1.9,1.9): box((.3,2.2,2.6),(x,-3.2,5.4),mat('#a8b0c0',.7),bev=.2,parent=r)
    t=empty((0,-4.9,4.8),(R(20),0,0),r); box((.8,.8,3.2),(0,0,-1.4),m,bev=.3,parent=t)
    for x in (-.7,.7): ico(.18,(x,-4.92,6),mat('#111111',.3),parent=r); box((.25,.25,1.2),(x*1.1,-4.8,4.1),mat('#f4ecd8',.5),bev=.1,rot=(R(-70),0,0),parent=r)
    return r
def dragon(loc,rotz=0,s=1,parent=None,mood='froh'):
    r=empty(loc,(0,0,rotz),parent); r.scale=(s,s,s); m=mat('#3ac46a',.45); b=mat('#f5d547',.5); w=mat('#2a9a5a',.5)
    box((2,3.2,1.8),(0,0,2.0),m,bev=.4,parent=r); box((1.5,2.6,.4),(0,-.2,1.1),b,bev=.15,parent=r)
    for x in (-.65,.65):
        for y in (-1,1): box((.6,.6,1.3),(x,y,.65),m,bev=.15,parent=r)
    n=empty((0,-1.4,2.6),(R(-35),0,0),r); box((1,1,1.6),(0,0,.6),m,bev=.25,parent=n)
    h=empty((0,-1.9,4.1),(0,0,0),r); box((1.6,1.9,1.4),(0,-.3,0),m,bev=.35,parent=h); box((1.1,1,.8),(0,-1.4,-.25),m,bev=.25,parent=h)
    for x in (-.45,.45):
        ico(.22,(x,-1.15,.3),mat('#ffffff',.2),parent=h); ico(.12,(x,-1.3,.3),mat('#111111',.2),parent=h)
        bpy.ops.mesh.primitive_cone_add(radius1=.18,depth=.8,location=(x,.2,.95),rotation=(R(-25),0,0)); c=bpy.context.object; c.data.materials.append(b); c.parent=h
    if mood=='froh': box((.6,.08,.12),(0,-1.92,-.45),mat('#5a1420',.4),bev=.03,parent=h)
    for sx in (-1,1):
        wg=empty((sx*.9,0,2.8),(0,R(sx*-25),0),r); box((2.6,1.8,.12),(sx*1.3,0,.3),w,bev=.05,parent=wg)
    tl=empty((0,1.5,1.8),(R(-15),0,0),r); box((.6,2.4,.6),(0,1.1,0),m,bev=.2,parent=tl); bpy.ops.mesh.primitive_cone_add(radius1=.4,depth=.8,location=(0,2.6,0),rotation=(R(-90),0,0)); c=bpy.context.object; c.data.materials.append(b); c.parent=tl
    for k in range(4): bpy.ops.mesh.primitive_cone_add(radius1=.25,depth=.5,location=(0,-.9+k*.7,3.0)); c=bpy.context.object; c.data.materials.append(b); c.parent=r
    return r
def room(w=34,d=26,h=16,wall='#e8dcc4',floor='#b07a4a',window=True,night=False):
    box((w,1,h),(0,d/2,h/2),mat(wall,.85),bev=0); box((1,d,h),(-w/2,0,h/2),mat(wall,.85),bev=0); box((1,d,h),(w/2,0,h/2),mat(wall,.85),bev=0); box((w,d,.4),(0,0,-.2),mat(floor,.5),bev=0)
    box((w,d,.4),(0,0,h),mat('#f4f0e8',.8),bev=0)
    if window:
        box((10,.5,7),(-8,d/2-.6,8.5),mat('#0e1a40' if night else '#9ad0f5',.2,emit=.6 if night else 1.4),bev=0)
        for k in range(3): box((10.6,.8,.5),(-8,d/2-.8,5+k*3.5),mat('#f4f0e8',.5),bev=.05)
        box((.5,.8,7.5),(-8,d/2-.8,8.5),mat('#f4f0e8',.5),bev=.05)
def machine(loc,rotz=0,shake=False,display=None):
    r=empty(loc,(0,0,rotz)); body=mat('#ff4d9a',.35);
    box((14,8,20),(0,0,10),body,bev=.6,parent=r); box((15,8.6,1.5),(0,0,20.5),mat('#ffd23a',.4),bev=.3,parent=r)
    plane((12,6),(0,-4.05,16.5),(R(90),0,0),imat('automat.png',emit_self=.8),parent=r)
    box((8,.4,6),(-2,-4.0,9),mat('#bfe8ff',.05),bev=.2,parent=r)
    for k in range(6): ico(.8,(-4.5+k*1.5,-3.3,7.5+(k%2)*2),mat(random.choice(TINTS),.4),parent=r)
    cyl(1.0,.6,(4.5,-4.2,10),mat('#e8202a',.3,emit=1.5),rot=(R(90),0,0),parent=r)
    box((6,1.6,2.6),(-2,-4.1,3),mat('#2a2a30',.4),bev=.2,parent=r)
    if display: plane((4,3.2),(4.5,-4.05,14),(R(90),0,0),imat(display,emit_self=2),parent=r)
    else: box((3.6,.2,2.8),(4.5,-4.05,14),mat('#1a2a1e',.3),bev=.05,parent=r)
    return r
def podium(loc,rotz=0): r=empty(loc,(0,0,rotz)); box((5,3,3.6),(0,0,1.8),mat('#8a3a2a',.5),bev=.15,parent=r); cyl(.12,2,(0,-.4,4.4),mat('#333333',.3),parent=r); ico(.3,(0,-.6,5.4),mat('#222222',.4),parent=r); return r
def slide(loc,rotz=0):
    r=empty(loc,(0,0,rotz)); c=mat('#3aa0e8',.35)
    for x in (-3,3):
        for y in (-3,3): box((.6,.6,20),(x,y,10),mat('#f2c230',.4),bev=.1,parent=r)
    box((7.4,7.4,.8),(0,0,20),c,bev=.2,parent=r); box((7.4,.4,3),(0,3.5,21.6),c,bev=.1,parent=r)
    s=empty((0,-3.7,20),(R(-38),0,0),r); box((5,32,.6),(0,-16,0),mat('#e8402a',.3),bev=.15,parent=s)
    for x in (-2.6,2.6): box((.4,32,1.6),(x,-16,.6),mat('#e8402a',.3),bev=.1,parent=s)
    for k in range(6): box((5,.5,.4),(0,5,2+k*3.2),mat('#f2c230',.4),bev=.05,parent=r)
    return r
def screenwall(loc,cols=6,rows=4,imgs=None):
    r=empty(loc)
    for i in range(cols):
        for j in range(rows):
            x=(i-(cols-1)/2)*7.4; z=3+j*4.4
            box((7.2,.6,4.2),(x,0,z),mat('#1a1a20',.4),bev=.1,parent=r)
            img=random.choice(imgs) if imgs else None
            if img: plane((6.6,3.7),(x,-.32,z),(R(90),0,0),imat(img,emit_self=1.6),parent=r)
            else: box((6.6,.1,3.7),(x,-.32,z),mat(random.choice(['#3ac46a','#5ab4e8','#f28ab8','#f5d547']),.3,emit=2.5),bev=0,parent=r)
    return r
def pizza(loc,parent=None): r=empty(loc,(0,0,random.uniform(0,6)),parent); cyl(1.0,.15,(0,0,0),mat('#f2c070',.6),parent=r); cyl(.85,.16,(0,0,.02),mat('#e05030',.6),parent=r); [ico(.12,(random.uniform(-.5,.5),random.uniform(-.5,.5),.1),mat('#f8f0d0',.6),parent=r) for _ in range(6)]; return r
def clouds(z,n=40,spread=300,center=(0,0)):
    for i in range(n):
        x=center[0]+random.uniform(-spread,spread); y=center[1]+random.uniform(-spread,spread)
        for k in range(4): ico(random.uniform(8,16),(x+random.uniform(-14,14),y+random.uniform(-10,10),z+random.uniform(-3,5)),mat('#ffffff',.9,emit=.9 if MOOD=='sunny' else 0))
def clear_area(x0,x1,y0,y1,only=None):
    for o in list(bpy.data.objects):
        if o.instance_type=='COLLECTION' and o.parent is None and not o.instance_collection.name.startswith('road') and x0<o.location.x<x1 and y0<o.location.y<y1 and (only is None or o.instance_collection.name.startswith(only)): bpy.data.objects.remove(o)
def deco_room(night=False):
    box((12,8,.15),(0,2,.08),mat('#e8584a' if not night else '#4a4a8a',.9),bev=0)
    for i,(x,col) in enumerate(((-14,'#f5d547'),(14,'#5ab4e8'))): box((4,.2,5),(x,12.6,9),mat(col,.6),bev=.05)
def rope(a,b,col='#f5d547'):
    a,b=Vector(a),Vector(b); d=b-a; o=cyl(.04 if col!='#f5d547' else .08,d.length,(a+b)/2,mat(col,.45),v=8); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def hook_person(loc,rotz,anchor,**kw):
    p=person(loc,rotz,**kw); box((2.08,1.08,.32),(0,0,1.95),mat('#2a2a30',.5),bev=.04,parent=p); box((.4,.12,.3),(0,-.58,1.95),mat('#d8d8de',.25,metal=1),bev=.03,parent=p)
    bpy.context.view_layer.update(); st=p.matrix_world@Vector((0,-.6,1.95)); rp=rope(st,anchor); rp['L']=(Vector(anchor)-st).length; ROPES.append((rp,p,anchor)); return p
BEN=dict(shirt=SH[1],hair='#5a3418',skin='#ffe0bd',tag='held'); LEA=dict(shirt=SH[0],hair='#3a2214',pony=True,skin='#f2c08e',tag='held'); TIM=dict(shirt=SH[4],hair='#1a1410',skin='#c98a5a',tag='held')
# ---------- Detail-Bausteine (Look „golden“) ----------
def cobble(col='#b8a890',scale=1.6):
    m=bpy.data.materials.new('cobble'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    tc=nt.nodes.new('ShaderNodeTexCoord'); br=nt.nodes.new('ShaderNodeTexBrick'); nt.links.new(tc.outputs['Object'],br.inputs['Vector'])
    br.inputs['Scale'].default_value=scale; br.inputs['Mortar Size'].default_value=.025; br.offset=.5
    br.inputs['Color1'].default_value=(*hexc(col),1); c2=[min(1,v*1.18) for v in hexc(col)]; br.inputs['Color2'].default_value=(*c2,1); br.inputs['Mortar'].default_value=(*[v*.45 for v in hexc(col)],1)
    nt.links.new(br.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.8
    bm=nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value=.35; nt.links.new(br.outputs['Fac'],bm.inputs['Height']); nt.links.new(bm.outputs['Normal'],b.inputs['Normal'])
    return m
def _sag(a,b,t,sag): a,b=Vector(a),Vector(b); p=a.lerp(b,t); p.z-=sag*4*t*(1-t); return p
def bunting(a,b,n=18,sag=2.5,cols=('#e8402a','#f5d547','#3aa0e8','#7ad06a','#f28ab8','#ffffff')):
    for k in range(n):
        t=(k+.5)/n; p=_sag(a,b,t,sag); d=(Vector(b)-Vector(a)).normalized()
        bpy.ops.mesh.primitive_cone_add(vertices=3,radius1=.55,depth=.05,location=p-Vector((0,0,.45)),rotation=(R(90),0,math.atan2(d.y,d.x)))
        o=bpy.context.object; o.scale=(1,1.6,1); o.data.materials.append(mat(cols[k%len(cols)],.6))
    for k in range(n*2): rope(_sag(a,b,k/(n*2),sag),_sag(a,b,(k+1)/(n*2),sag),'#3a3030')
def fairy(a,b,n=30,sag=2.0,col='#ffd890'):
    for k in range(n*2): rope(_sag(a,b,k/(n*2),sag),_sag(a,b,(k+1)/(n*2),sag),'#2a2a2a')
    for k in range(n): ico(.16,_sag(a,b,(k+.5)/n,sag)-Vector((0,0,.15)),mat(col,.3,emit=12))
def flowers(x,y,n=6,r=2.5):
    for k in range(n): place('nat',random.choice(['flower_redA','flower_yellowA','flower_purpleA','flower_redB','flower_yellowB','plant_bush']),(x+random.uniform(-r,r),y+random.uniform(-r,r),0),random.uniform(0,6),s=random.uniform(.25,.4))
def lamp(x,y,rotz=0):
    cyl(.22,9,(x,y,4.5),mat('#2a2c34',.4),v=12); cyl(.4,.6,(x,y,.3),mat('#2a2c34',.4),v=12)
    box((1.1,1.1,1.4),(x,y,9.5),mat('#2a2c34',.4),bev=.1); box((.85,.85,1.0),(x,y,9.45),mat('#ffd890',.3,emit=8),bev=.05)
    bpy.ops.object.light_add(type='POINT',location=(x,y,9.0)); L=bpy.context.object; L.data.energy=900; L.data.color=(1,.75,.45); L.data.shadow_soft_size=.6
def market(x,y,rotz=0,col='#e8402a'):
    r=empty((x,y,0),(0,0,rotz))
    for xx in (-3,3):
        for yy in (-1.5,1.5): cyl(.15,5,(xx,yy,2.5),mat('#6a4a2a',.6),v=8,parent=r)
    box((6.6,3.6,.25),(0,0,2.3),mat('#a07040',.6),bev=.05,parent=r)
    for i in range(6): box((1.1,3.8,.3),(-2.75+i*1.1,0,5.2),mat(col if i%2 else '#ffffff',.6),bev=.02,rot=(R(12),0,0),parent=r)
    for i in range(10): ico(.35,(random.uniform(-2.8,2.8),random.uniform(-1.3,1.3),2.75),mat(random.choice(['#e8402a','#f5a030','#7ad06a','#f5d547']),.5),parent=r)
    return r
def plaza_details(cx,cy,w=60,d=50):
    """Marktplatz voller Leben: Pflaster, Wimpel, Lichterketten, Laternen, Blumen, Stände"""
    box((w,d,.56),(cx,cy,.02),cobble(),bev=0)
    for k in range(3):
        y=cy-d/2+8+k*12
        bunting((cx-w/2,y,24),(cx+w/2,y+3,23),n=22,sag=2.6)
        fairy((cx-w/2,y+5,21),(cx+w/2,y+7,20.5),n=26,sag=1.8)
    for sx in (-1,1):
        for k in range(3): lamp(cx+sx*(w/2-4),cy-d/2+6+k*15)
        for k in range(3): flowers(cx+sx*(w/2-8),cy-d/2+12+k*14,n=5)
    market(cx-20,cy+2,R(90),'#e8402a'); market(cx+20,cy+6,R(-90),'#3aa0e8')
# ---------- STORY A: Bürgermeister für einen Tag ----------
if SHOT=='A1':
    town('morning'); billboard('scr_ben.png',(0,170,34),(28,37)); billboard('scr_ben.png',(-36,95,22),(14,18.5),R(70)); billboard('scr_ben.png',(36,60,20),(12,16),R(-70))
    crowd(22,(-12,12),(20,90),rot=(150,210),faces=['f_shock.png','f_worried.png'])
    cam((4,-10,5),(0,170,30),lens=22,fst=10)
elif SHOT=='A2':
    room(w=40,d=30,h=22,wall='#f2e6c8',floor='#c8a070',window=False); box((23,.4,12),(0,14.5,11),mat('#5a3a22',.5),bev=0); plane((22,11),(0,14.25,11),(R(90),0,0),imat('tafel_stricken.png'))
    person((0,9,0),R(0),shirt=SH[4],hair='#dcdcdc',face='f_oma.png',skin='#ffe8d0',arm=(-60,-60))
    yarn=['#e84a6a','#3aa0e8','#f5d547','#7ad06a']
    for i in range(6):
        x=-12+(i%3)*12; y=-2-(i//3)*8; box((6,3.5,.4),(x,y,3.0),mat('#c8925a',.6),bev=.08); [box((.3,.3,2.9),(x+a,y+b,1.45),mat('#6a6a72',.4),bev=0) for a in (-2.6,2.6) for b in (-1.4,1.4)]
        person((x,y+3,0),R(180+random.uniform(-10,10)),arm=(-50,-50),s=.85); ico(.7,(x+1.4,y,3.9),mat(random.choice(yarn),.8))
    ico(1.2,(-3,6,3),mat('#e84a6a',.8)); box((3,.3,8),(4,8.4,4),mat('#e84a6a',.8),bev=.3)
    area((0,-14,16),(0,8,4),3500,8); cam((4,-6,7),(0,10,7),lens=24,fst=5)
elif SHOT=='A3':
    town('day',cross=())
    box((5,5,3),(2,20,1.5),mat('#c8c0b0',.6),bev=.2); dog((2,20,3),R(-20),hat=True,s=1.3); billboard('denkmal.png',(-3,16,5),(4,1.4),0,emit=.3)
    for y in (40,80): box((3,3,.6),(-14,y,.6),mat('#c8c0b0',.6),bev=.1); plane((3,1),(-14,y-1.6,1.4),(R(90),0,0),imat('denkmal.png'))
    crowd(6,(-10,12),(30,60),faces=['f_grin.png','f_smile.png'])
    cam((8,4,5),(2,20,4.5),lens=30,fst=2.8)
elif SHOT=='A4':
    room(wall='#bfe0f5',floor='#d8a878',night=False)
    place('fur','bedSingle',(-10,6,0),R(180)); place('fur','desk',(10,12,0),R(180)); place('fur','computerScreen',(10,12,2.7),R(180)); place('fur','bookcaseOpen',(16,8,0),R(-90)); place('fur','lampRoundFloor',(-16,12,0)); place('fur','pottedPlant',(4,13,0))
    deco_room(); person((-3,3,0),R(-15),**BEN,face='f_shock.png',arm=(-70,-90))
    billboard('scr_ben.png',(10,12.2,8.5),(3.6,4.8),0,emit=2)
    area((0,-10,16),(0,6,3),2500,8); cam((6,-9,6),(-1,6,5),lens=24,fst=3)
elif SHOT=='A5':
    town('day',cross=(140,)); rathaus_y=60
    box((40,14,22),(0,rathaus_y+10,11),mat('#e9e2d2',.7),bev=.1); box((14,3,1),(0,rathaus_y+2.5,12),mat('#d8d0c0',.6),bev=.1)
    box((20,10,3),(0,rathaus_y-10,1.5),mat('#c83a3a',.6),bev=.2); podium((0,rathaus_y-14,3)); person((-3.5,rathaus_y-12,3),R(10),**BEN,face='f_froh.png',arm=(-150,0))
    billboard('regel1.png',(0,rathaus_y-1,26),(18,6.4))
    crowd(26,(-14,14),(rathaus_y-36,rathaus_y-20),rot=(150,210),faces=['f_grin.png','f_smile.png','f_froh.png'])
    cam((4,rathaus_y-40,7),(-1,rathaus_y-10,10),lens=24,fst=8)
elif SHOT=='A6':
    town('day',cross=(60,))
    for x,y,r in ((-4,52,0),(4,58,R(160)),(0,66,R(20))):
        person((x,y,0),r,shirt=SH[2],hat='cap',face='f_froh.png',arm=(-80,-20),hold_obj=lambda a: pizza((0,-.6,-2.2),a))
    for x in (-6,6): box((3,3,.5),(x,48,.3),mat('#f4f0e8',.6),bev=.1); pizza((x,48,.7))
    place('car','police',(-7,40,0),R(30)); place('car','taxi',(8,74,0),R(200)); place('car','sedan',(-10,80,0),R(170))
    crowd(8,(-14,14),(70,110),faces=['f_grin.png'])
    cam((5,32,4),(0,58,4.2),lens=26,fst=3.5)
elif SHOT=='A7':
    ground(); sky('day'); [place('nat',random.choice(TREES),(random.uniform(-80,80),random.uniform(20,140),0),random.uniform(0,6),s=random.uniform(1,1.5)) for _ in range(40)]
    skyline(0,60,500,26); slide((0,30,0),0)
    p=person((0,4,8),R(0),shirt=SH[3],pants='#1e2030',face='f_lehrer_jubel.png',hair='#5a5a5a',arm=(-160,-160)); p.rotation_euler=(R(-38),0,0)
    crowd(14,(-16,16),(-12,10),rot=(150,210),faces=['f_grin.png','f_froh.png'],s=.85)
    cam((14,-22,7),(0,14,10),lens=24,fst=8)
elif SHOT=='A8':
    room(w=24,d=60,h=18,wall='#e8d8b8',floor='#6a3a24',window=False)
    box((7,.6,12),(0,29.4,6),mat('#5a3a22',.45),bev=.15); box((7.8,.8,.8),(0,29.2,12.4),mat('#c8a040',.3,metal=1),bev=.1); ico(.35,(2.6,28.9,6),mat('#e8b830',.2,metal=1))
    billboard('nurbm.png',(0,28.6,15),(6,3),0,emit=.4)
    for y in (0,12,24): box((.5,3,8),(-11.6,y,8),mat('#c8a040',.3,metal=1),bev=.1); plane((2.6,7),(-11.3,y,8),(R(90),0,R(-90)),imat(random.choice(['f_smirk.png','f_grin.png']),alpha=False))
    person((1,18,0),R(170),**BEN,face='f_shock.png')
    area((0,10,17),(0,28,6),1800,6,(1,.85,.65)); cam((-3,4,5.5),(0,27,6.5),lens=24,fst=4)
elif SHOT=='A9':
    room(w=50,d=40,h=26,wall='#1a1c26',floor='#2a2c34',window=False); screenwall((0,19,0),cols=7,rows=5,imgs=['scr_ben.png'])
    box((12,6,.5),(0,2,4),mat('#3a2a20',.5),bev=.1); [box((.5,.5,4),(x,y,2),mat('#3a2a20',.5),bev=.05) for x in (-5.5,5.5) for y in (-.5,4.5)]
    plane((3.2,4),(-1,2,4.3),(0,0,R(10)),imat('akte_ben.png')); plane((3.4,4.2),(2.6,1.6,4.3),(0,0,R(-8)),imat('regel4.png'))
    person((1,-4,0),R(160),**BEN,face='f_shock.png',arm=(-60,-60))
    area((0,-8,14),(0,3,4),1200,6); cam((-6,-14,10),(1,6,5),lens=24,fst=4)
elif SHOT=='A10':
    room(w=50,d=40,h=26,wall='#1a1c26',floor='#2a2c34',window=False); screenwall((0,19,0),cols=7,rows=5,imgs=['scr_ben.png'])
    person((0,0,0),R(-15),**BEN,face='f_angst.png')
    box((8,.6,14),(-8,-16,7),mat('#5a3a22',.4),bev=.1); p=person((-8,-14.5,0),R(10),shirt=SH[3],pants='#1e2030',hat='top',face='f_smirk.png',skin='#ffe8d0',mustache=True,arm=(-70,0))
    area((-4,-8,14),(-8,-15,4),2500,5,(1,.6,.4)); area((4,4,12),(0,0,4),1500,5,(.6,.8,1))
    cam((7,8,8),(-5,-11,4.5),lens=24,fst=4)
# ---------- STORY B: Die Schwerkraft-Minute ----------
elif SHOT=='B1':  # Hook: alles schwebt – Leute hängen wie Fahnen an den Laternen
    town('day',cross=()); clear_area(-12,12,-30,45,only='car'); billboard('uhr_1500.png',(0,70,26),(12,12),emit=.6)
    for (px,py,pz,ex,ey,ez,emo) in ((13,0,7,6,3,10,'ruhig'),(13,0,7,8,6,15,'neutral'),(-13,0,7,-6,4,12,'lachen'),(-13,40,7,-7,30,17,'neutral'),(13,40,7,7,32,19,'staunen')):
        p=hook_person((ex,ey,ez),R(random.uniform(-25,25)),(px,py,pz),face=emo,arm=(-150,-30),legs=(random.uniform(-25,25),random.uniform(-25,25)),mode='float')
        p.rotation_euler=(R(random.uniform(-45,-20)),R(random.uniform(-15,15)),p.rotation_euler.z)
    car('sedan',(-1,24,13),0,people=[dict(face='neutral',arm=(-75,-120))],tint='#5ab4e8',rot=(R(12),R(-18),R(195)))
    c=place('car','taxi',(5,48,20),0); c.rotation_euler=(R(30),R(-20),R(60))
    for i in range(7): place('fur',random.choice(['bench','chairDesk','pottedPlant','trashcan']),(random.uniform(-9,9),random.uniform(8,45),random.uniform(5,20)),random.uniform(0,6)).rotation_euler=(random.uniform(0,3),random.uniform(0,3),0)
    dog((-2,10,7),R(40),s=1.0).rotation_euler=(R(30),R(20),R(40))
    cam((0,-12,7),(0,25,13),lens=22,fst=8)
elif SHOT=='B2':  # 14:59 – alle haken sich an der Laterne fest (Routine = neutral)
    town('day',cross=()); clear_area(-12,12,15,60,only='car'); billboard('uhr_1459.png',(4,80,20),(10,10),emit=.6)
    for (x,y,emo) in ((10,37,'neutral'),(9.5,41.5,'ruhig'),(10,45,'neutral')): hook_person((x,y,0),R(-70+random.uniform(-20,20)),(13,40,4.5),face=emo)
    place('fur','bench',(8,30,0),R(-90)); hook_person((7.5,28,0),R(-60),(8.6,30,1.4),face='skeptisch',arm=(-30,0))
    cam((-1,24,5.5),(9.5,39,3.8),lens=30,fst=4)
elif SHOT=='B2b':  # ... sogar am Kühlschrank
    room(w=26,d=20,wall='#f5e6b8',floor='#c89a6a'); place('fur','kitchenFridge',(5,8,0),R(180),s=1.5); place('fur','kitchenCabinet',(-2,8.5,0),R(180),s=1.3); place('fur','kitchenCoffeeMachine',(-2,8.5,4.3),R(180),s=1.3)
    hook_person((-3,1,0),R(-35),(4.2,5.6,5),face='neutral',arm=(-60,0),mode='talk')
    area((0,-8,12),(0,6,3),2200,8); cam((-7,-11,5.5),(1,4,4.5),lens=26,fst=4)
elif SHOT=='B3':  # Lea allein auf dem Platz, Sirene
    town('day',cross=(60,)); box((60,60,.55),(0,60,.02),mat('#c8b89a',.7),bev=0)
    person((0,58,0.3),R(-10),**LEA,face='neutral',arm=(-20,-20))
    FACE_TL['held']=[(0,'neutral'),(1.2,'schock')]
    for (x,y) in ((-9,82),(9,82),(-9,92),(9,92)): place('road','light-square',(x+(-1.5 if x<0 else 1.5),y+2,0),0,s=1.0); hook_person((x,y,0),R(180+random.uniform(-20,20)),(x+(-1.5 if x<0 else 1.5),y+2,4),face='sorge',tag='crowd')
    billboard('sirene.png',(0,112,24),(14,7)); area((6,46,9),(0,58,4),1800,6); cam((5,44,4.5),(0,60,5.2),lens=28,fst=3)
elif SHOT=='B4':  # Lea fliegt an Fenstern vorbei, Hund und Auto schweben
    town('day',cross=())
    p=person((-8,40,27),R(-10),**LEA,face='angst',arm=(-170,-150),legs=(-20,25),mode='flail'); p.rotation_euler=(R(-6),R(-8),R(-10))
    dog((-13,46,30),R(-30),s=1.3).rotation_euler=(R(20),R(15),R(-30))
    car('sedan',(3,62,30),0,people=[dict(face='ruhig'),dict(face='neutral')],tint='#f2a33a',rot=(R(-8),R(10),R(-75)))
    cam((-5,25,27),(-6,44,30),lens=26,fst=5)
elif SHOT=='B5':  # Von oben: WIR SIND NICHT ALLEIN auf den Dächern
    town('day',cross=(240,)); clear_area(8,80,30,230)
    for i,y in enumerate((190,150,110,70)):
        h=random.choice((14,18,22)); box((60,30,h),(36,y,h/2),mat(random.choice(['#e8e0d0','#d8d0c0','#f0e8dc']),.8),bev=.3)
        plane((56,20),(36,y,h+.05),(0,0,0),imat(f'dach_{i}.png',emit_self=.25))
    p=person((14,96,212),R(0),**LEA,face='staunen',arm=(-150,-30),legs=(15,-15),mode='float'); p.rotation_euler=(R(-90),0,R(10))
    if os.environ.get('VAR')=='B5_1': cam((34,78,214),(14,98,200),lens=26,fst=6)
    else: cam((22,124,262),(22,125,0),lens=24,fst=50)
elif SHOT=='B6':  # der alte Mann neben ihr
    sky('day'); ground(); skyline(0,0,300,40); clouds(150,30,300)
    p=person((-2.5,0,170),R(10),**LEA,face='staunen',arm=(-120,-40),legs=(-10,15),mode='float'); p.rotation_euler=(R(8),R(-6),R(10))
    o=person((2.5,1,170.5),R(-15),shirt=SH[3],pants='#3a3a44',hat='fedora',face='ruhig',skin='#ffe8d0',mustache=True,arm=(0,-40),tag='alt',mode='float'); o.rotation_euler=(R(-4),R(5),R(-15))
    FACE_TL['alt']=[(0,'ruhig'),(1.6,'froh')]
    cam((1,-11,172),(0,0,172.5),lens=30,fst=2.8)
elif SHOT=='B7':  # Kopfüber-Stadt über den Wolken, alle winken
    sky('day'); clouds(170,22,140,(0,170))
    bpy.ops.object.light_add(type='SUN',rotation=(R(160),0,R(20))); s_=bpy.context.object; s_.data.energy=3.0; s_.data.color=(1,.95,.85)
    town_r=empty((0,40,262),(R(180),0,0))
    box((700,500,.6),(0,-200,-.3),mat('#6cbf4a',.9),bev=0,parent=town_r)
    box((24,500,.3),(0,-200,.15),mat('#4a4a52',.8),bev=0,parent=town_r)
    for i in range(26): place('sub',random.choice(SUB),(random.choice((-1,1))*random.uniform(22,110),random.uniform(-260,-15),0),random.choice((R(90),R(-90))),s=1.1,tint=random.choice(TINTS),parent=town_r)
    for i in range(8): place('com',random.choice(SKY),(random.choice((-1,1))*random.uniform(70,170),random.uniform(-380,-200),0),0,s=1.4,tint=random.choice(TINTS),parent=town_r)
    for i in range(14): pp=person((random.uniform(-18,18),random.uniform(15,55),0),R(180+random.uniform(-25,25)),arm=(-170,random.choice((0,-170))),face=random.choice(['froh','lachen']),s=3.4,tag='crowd',mode=random.choice(['wave','wave','cheer'])); pp.parent=town_r
    p=person((-3.2,-44,186),R(-50),**LEA,face='staunen',arm=(-150,0),mode='float'); p.rotation_euler=(R(-15),0,R(-50))
    o=person((3.4,-43,186.5),R(50),shirt=SH[3],pants='#3a3a44',hat='fedora',face='froh',skin='#ffe8d0',mustache=True,arm=(-175,0),tag='alt',mode='float'); o.rotation_euler=(R(-15),0,R(60))
    cam((0,-60,186),(0,40,214),lens=28,fst=50)
elif SHOT=='B8':  # Uhr piept 15:01 – und sie fallen
    sky('day'); ground(); skyline(0,0,300,30); clouds(140,20,200)
    p=person((0,0,150),R(0),**LEA,face='schock',arm=(-95,-170),legs=(20,-20),mode='float')
    FACE_TL['held']=[(0,'staunen'),(1.0,'schock')]
    w=empty((-1.5,-1.95,153.65)); box((1.25,.35,1.0),(0,0,0),mat('#1a1a20',.35),bev=.12,parent=w); box((.5,.3,2.2),(0,.15,0),mat('#2a2a34',.6),bev=.1,parent=w)
    plane((1.05,.55),(0,-.18,0),(R(90),0,0),imat('digital_1501.png',emit_self=2.2),parent=w)
    bpy.context.view_layer.update(); arm_=PEOPLE[-1]['arms'][0]; w.parent=arm_; w.matrix_parent_inverse=arm_.matrix_world.inverted()
    cam((-2.2,-7.2,154.6),(-.9,-1.2,154),lens=40,fst=2.4,focus=5.4)
# ---------- STORY C: Das Haustier aus dem Automaten ----------
elif SHOT=='C1':
    town('day',cross=()); plaza_details(0,70,64,56)
    clear_area(-20,20,40,110); machine((0,80,0),0); person((3,71,0),R(-20),**TIM,face='f_shock.png',arm=(0,-100))
    for k in range(10): ico(random.uniform(1.5,3),(random.uniform(-6,6),75+random.uniform(-2,2),20+random.uniform(0,6)),mat('#d8d8dc',.9))
    crowd(14,(-18,18),(52,64),rot=(150,210),faces=['f_shock.png','f_grin.png'])
    cam((12,46,14),(0,76,8),lens=24,fst=8)
elif SHOT=='C2':
    sky('day'); ground(); street(0,-60,200,cars=False,cross=())
    clear_area(-40,0,15,70); g=mat('#e8c8a0',.7); box((1,18,14),(-37,40,7),g,bev=.1); box((22,1,14),(-26,49,7),g,bev=.1) if False else None; box((22,1,14),(-26,49,7),g,bev=.1); box((23,19,1),(-26,40,14.5),mat('#c84a3a',.6),bev=.1)
    elephant((-27,38,0),R(50),s=1.0)
    person((-4,22,0),R(150),face='f_froh.png',arm=(-90,0),hold_obj=lambda a: hamster((0,-.5,-2.4),1.3,a))
    person((-15,26,0),R(200),shirt=SH[5],hair='#e8b040',pony=True,face='f_grin.png'); cat((-11,22,0),R(-20),'#f2a33a')
    cam((6,4,7),(-14,32,5),lens=22,fst=8)
elif SHOT=='C3':
    town('day',cross=()); plaza_details(0,70,64,56); machine((0,80,0),0)
    clear_area(-20,20,40,110); billboard('happy12.png',(0,78,26),(18,6)); person((0,71,0),R(200),**TIM,face='f_froh.png',arm=(0,-120))
    box((1.3,1.2,.9),(0,70,5.4),mat('#f5d547',.4),bev=.1)
    for i in range(8): ico(1,(random.uniform(-14,14),random.uniform(60,90),random.uniform(14,22)),mat(random.choice(TINTS),.3));
    crowd(24,(-18,18),(48,64),rot=(150,210),faces=['f_grin.png','f_froh.png','f_smile.png'])
    cam((-13,79,7),(2,60,4.5),lens=24,fst=6)
elif SHOT=='C4':
    town('day',cross=()); plaza_details(0,70,64,56); clear_area(-20,20,40,110); machine((0,80,0),0); ico(1.3,(-2,75.2,3.9),mat('#f2c230',.2,metal=1,emit=.4)).scale=(1,1,1.3)
    person((4,71,0),R(-150),**TIM,face='f_worried.png'); crowd(10,(-14,14),(56,66),rot=(150,210),faces=['f_grin.png','f_lachen.png' if False else 'f_froh.png'])
    cam((-8,58,7),(0,74,4.5),lens=26,fst=5)
elif SHOT=='C5':
    room(wall='#3a4a7a',floor='#5a4030',night=True)
    place('fur','desk',(4,10,0),R(180)); place('fur','lampSquareTable',(1.5,11.2,2.7),R(160)); place('fur','bedSingle',(-12,6,0),R(180)); place('fur','bookcaseOpen',(16,8,0),R(-90))
    e=ico(.6,(4.5,10.8,3.4),mat('#f2c230',.2,metal=1)); e.scale=(1,1,1.3)
    for k in range(5): box((.05,.6,.08),(4.5+random.uniform(-.4,.4),10.25,3.4+random.uniform(-.3,.3)),mat('#2a1a10',.5),bev=0,rot=(0,R(random.uniform(-60,60)),0))
    bpy.ops.object.light_add(type='POINT',location=(2,10.5,5.5)); L=bpy.context.object; L.data.energy=400; L.data.color=(1,.8,.5)
    deco_room(True); person((-11,4,2.6),R(-110),**TIM,face='f_shock.png',arm=(-40,-40))
    area((-8,10,12),(0,0,0),600,6,(.5,.6,1)); area((6,-8,10),(0,6,3),500,6,(1,.85,.7))
    cam((-15.5,-6,8),(3,10,3.5),lens=22,fst=4)
elif SHOT=='C6':
    room(wall='#3a4a7a',floor='#5a4030',night=True); place('fur','bedSingle',(-12,6,0),R(180))
    deco_room(True); area((4,-8,10),(0,4,4),700,6,(1,.85,.7)); person((0,4,0),R(0),**TIM,face='f_froh.png',arm=(-80,0),hold_obj=lambda a: dragon((0,-.4,-2.3),R(90),.28,a))
    bpy.ops.object.light_add(type='POINT',location=(0,-2,8)); L=bpy.context.object; L.data.energy=700; L.data.color=(1,.85,.6)
    cam((1.5,-4,5),(0,3,4.5),lens=32,fst=2.0)
elif SHOT=='C7':
    sky('sunset'); ground(); street(0,-60,200,cross=())
    box((24,18,16),(-28,30,8),mat('#f2c8a0',.7),bev=.2); bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=18,depth=7,location=(-28,30,19.5),rotation=(0,0,R(45))); bpy.context.object.data.materials.append(mat('#c84a3a',.5))
    clear_area(-12,12,10,60); dragon((-4,38,0),R(-30),s=2.6)
    crowd(8,(4,10),(14,26),rot=(120,170),faces=['f_angst.png','f_shock.png'])
    cam((6,-4,7),(-4,36,9),lens=24,fst=8)
elif SHOT=='C8':
    sky('sunset'); ground(); street(0,-60,200,cross=())
    clear_area(-12,12,10,70); dragon((-2,48,0),R(-20),s=3.2); person((-6,30,0),R(-160),**TIM,face='f_worried.png')
    person((2,30,0),R(80),shirt=SH[3],pants='#1e2030',hat='top',face='f_smirk.png',skin='#ffe8d0',mustache=True,arm=(-60,0))
    for x,y in ((11,42),): place('car','police',(x,y,0),R(160)); person((x-4,y-3,0),R(150),shirt=SH[2],hat='cap',face='f_worried.png')
    cam((4,8,6),(-2,36,8),lens=24,fst=8)
elif SHOT=='C9':
    sky('sunset'); ground(); street(0,-60,200,cross=())
    clear_area(-12,12,-12,20); dragon((-5,5,0),R(-60),s=2.0); person((0,0,0),R(-20),**TIM,face='f_froh.png',arm=(-40,0))
    cam((7,-16,7),(-2,2,5.5),lens=28,fst=3)
elif SHOT=='C10':
    town('night',cross=()); clear_area(-20,20,40,110); plaza_details(0,70,64,56); machine((0,80,0),0,display='display_ok.png')
    bpy.ops.object.light_add(type='POINT',location=(4,72,14)); L=bpy.context.object; L.data.energy=3000; L.data.color=(.4,1,.6)
    cam((6,62,9),(3,78,13),lens=30,fst=4)

# ---------- STORY G: Release-Nacht (GTA 6) ----------
TEXSEQ=[]; MOVERS=[]; JIT=[]
def tex_update(scene,*a):
    t=(scene.frame_current-1)/FPS
    for node,seq in TEXSEQ:
        img=seq[0][1]
        for ts,im in seq:
            if t>=ts: img=im
        if node.image.name!=img:
            if img not in bpy.data.images: bpy.data.images.load(T+img).name=img
            node.image=bpy.data.images[img]
    for o,b,v in MOVERS: o.location=b+Vector(v)*t
    for o,b,k in JIT: o.location=b+Vector((k*math.sin(t*61),k*math.sin(t*47+1),k*.6*math.sin(t*53+2)))
def tex_handler():
    H=bpy.app.handlers.frame_change_pre
    for h in list(H):
        if getattr(h,'__name__','')=='tex_update': H.remove(h)
    H.insert(0,tex_update)
def screen(img,loc,size,rotz=0,emit=2.2,seq=None,frame='#15151c'):
    r=empty(loc,(0,0,rotz)); box((size[0]+.8,.8,size[1]+.8),(0,.45,0),mat(frame,.4),bev=.15,parent=r)
    m=imat(img,emit_self=emit).copy() if seq else imat(img,emit_self=emit); plane(size,(0,-.02,0),(R(90),0,0),m,parent=r)
    if seq: TEXSEQ.append((next(n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'),seq))
    return r
def mover(o,v): MOVERS.append((o,o.location.copy(),v)); return o
def sky_neon(power=True):
    sky('night')
    if not power: return
    w=bpy.context.scene.world; nt=w.node_tree; bg=nt.nodes['Background']; out=nt.nodes['World Output']
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'],sp.inputs[0])
    rp=nt.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements
    e[0].position=0.0; e[0].color=(*hexc('#ff7ab0'),1); e[1].position=.42; e[1].color=(*hexc('#1e0e4a'),1); e.new(.1).color=(*hexc('#b44ad8'),1); e.new(.2).color=(*hexc('#5a2a9a'),1)
    nt.links.new(sp.outputs['Z'],rp.inputs['Fac'])
    b2=nt.nodes.new('ShaderNodeBackground'); b2.inputs['Strength'].default_value=1.0; nt.links.new(rp.outputs['Color'],b2.inputs['Color'])
    lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); nt.links.new(bg.outputs[0],mx.inputs[1]); nt.links.new(b2.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs['Surface'])
    bg.inputs['Strength'].default_value=1.6
NEON=['g_neon_pizza.png','g_neon_game.png','g_neon_hotel.png','g_neon_open.png']
def neon_city(y0=-60,y1=320,power=True,cars=True,signs=True):
    ground(col='#3a5a3a'); sky_neon(power); street(0,y0,y1,night=power,trees=False,cars=cars)
    for sd in (-1,1):
        for y in range(int(y0)+12,int(y1),24): place('nat',random.choice(['tree_palmTall','tree_palmDetailedTall','tree_palmBend']),(sd*(ROADW/2+5),y,0),random.uniform(0,6),s=random.uniform(1.5,1.9))
        if power and signs:
            for y in range(int(y0)+30,int(y1),42):
                billboard(random.choice(NEON),(sd*(ROADW/2+12),y,random.uniform(9,16)),(10,3),R(90) if sd<0 else R(-90),emit=4)
                bpy.ops.object.light_add(type='POINT',location=(sd*(ROADW/2-2),y+10,7)); L=bpy.context.object; L.data.energy=1800; L.data.color=random.choice([(1,.3,.7),(.3,.8,1),(.8,.4,1)])
    skyline(0,200,900,30)
    bpy.ops.object.light_add(type='SUN',rotation=(R(40),0,R(160))); L=bpy.context.object; L.data.energy=1.2 if power else 2.2; L.data.color=(.85,.6,1) if power else (.45,.55,1)
    if not power:  # Mondlicht von oben in die Häuserschlucht
        for y in range(int(y0),int(y1),60):
            bpy.ops.object.light_add(type='AREA',location=(0,y,45)); L=bpy.context.object; L.data.energy=40000; L.data.size=50; L.data.color=(.45,.55,1)
def oma(loc,rotz=0,face='lachen',**kw):
    p=person(loc,rotz,shirt=SH[4],hair='#e4e4e4',skin='#ffe8d0',face=face,tag=kw.pop('tag','oma'),**kw); hd=PEOPLE[-1]['hd']
    gl=mat('#2a2a30',.3)
    for x in (-.27,.27): box((.42,.06,.3),(x,-.66,.55),gl,bev=.03,parent=hd)
    box((.2,.06,.06),(0,-.66,.6),gl,bev=0,parent=hd); ico(.42,(0,.25,1.35),mat('#e4e4e4',.7),parent=hd)
    return p
def crown(loc,parent=None,s=1):
    r=empty(loc,(0,0,0),parent); r.scale=(s,s,s); g=mat('#f5c430',.25,metal=1)
    box((1.4,1.3,.45),(0,0,0),g,bev=.05,parent=r)
    for x in (-.55,0,.55):
        for y in (-.5,.5): bpy.ops.mesh.primitive_cone_add(radius1=.2,depth=.55,location=(x,y,.45)); c=bpy.context.object; c.data.materials.append(g); c.parent=r
    ico(.12,(0,-.66,0),mat('#e8202a',.2,emit=1),parent=r); return r
def konsole(loc,parent=None,rot=(0,0,0)):
    r=empty(loc,rot,parent); box((1.6,1.1,1.0),(0,0,0),mat('#c8a070',.7),bev=.05,parent=r); plane((1.0,.6),(0,-.56,0),(R(90),0,0),imat('g_paket.png'),parent=r); return r
def wohnzimmer(night=True,tv_img='g_count0.png',seq=None):
    room(w=30,d=24,h=15,wall='#5a4a8a' if night else '#e8d8c0',floor='#6a4a34',window=True,night=night)
    box((10,6,.12),(0,0,.06),mat('#b04a6a',.9),bev=0)
    place('fur','cabinetTelevision',(0,9.5,0),R(180),s=1.6)
    t=screen(tv_img,(0,10,6.2),(9,5.1),0,emit=3,seq=seq)
    return t
# ---- Szenen ----
if SHOT=='G1':  # Hook: alle rennen mit Konsolen durch die Neon-Straße
    neon_city(cars=False); billboard('g_plakat.png',(0,150,30),(22,30),emit=2.5)
    clear_area(-12,12,-30,40); grp=empty((0,0,0)); mover(grp,(0,-2.5,0))
    for i in range(22):
        x=random.uniform(-9,9); y=random.uniform(22,56)
        pp=person((x,y,0),R(random.uniform(-20,20)),face=random.choice(['froh','lachen','staunen']),arm=(-80,-80),tag='crowd',mode='walk',parent=grp)
        konsole((0,-.9,-1.6),PEOPLE[-1]['arms'][0],(R(80),0,0))
    p=person((1.5,17,0),R(-8),**BEN,face='lachen',arm=(-80,-150),mode='walk',parent=grp); konsole((0,-.9,-1.6),PEOPLE[-1]['arms'][0],(R(80),0,0))
    cam((1,0,4.6),(0,40,9),lens=24,fst=8)
elif SHOT=='G1b':  # die Regel: Rathaus mit Banner, Thron mit Krone
    neon_city(cross=None) if False else neon_city(y1=200); clear_area(-30,30,40,120)
    box((50,16,26),(0,80,13),mat('#e8dcc8',.7),bev=.2); [box((2.2,2.2,20),(x,71.5,10),mat('#f4f0e8',.5),bev=.2) for x in (-15,-7,7,15)]
    billboard('g_regel.png',(0,71,22),(24,10.5),emit=3)
    box((5,3,5),(0,66,2.5),mat('#c8202a',.5),bev=.2); box((5,1,7),(0,67.5,6),mat('#c8202a',.5),bev=.2); crown((0,64.5,6.2),s=1.4)
    bpy.ops.object.light_add(type='SPOT',location=(0,50,30)); L=bpy.context.object; L.data.energy=60000; L.data.spot_size=R(40); L.rotation_euler=(Vector((0,66,4))-Vector((0,50,30))).to_track_quat('-Z','Y').to_euler(); L.data.color=(1,.9,.6)
    crowd(22,(-16,16),(30,52),rot=(150,210),faces=['staunen','froh','lachen'],mode='cheer')
    cam((0,20,8),(0,66,13),lens=26,fst=10)
elif SHOT=='G2':  # Ben stellt sich vor
    neon_city(cars=True); clear_area(-12,12,-10,30)
    person((-1,14,0),R(12),**BEN,face='froh',arm=(-20,-170),mode='wave',talk=True)
    crowd(6,(-10,10),(40,70),rot=(150,210),faces=['lachen','froh'],mode='walk')
    cam((2,4,5.5),(-1,14,4.6),lens=32,fst=2.8)
elif SHOT=='G3':  # Bäcker: Heute zu – bin zocken
    neon_city(y1=160,signs=False); clear_area(-60,-5,10,60)
    box((26,16,16),(-26,36,8),mat('#f2d8b0',.7),bev=.2); billboard('g_baeckerei.png',(-12.2,36,13),(14,3.6),R(90),emit=1.5)
    box((.4,6,9),(-12.9,36,4.5),mat('#7a4a2a',.5),bev=.05); plane((4.6,3.1),(-12.62,36,5.4),(R(90),0,R(90)),imat('g_baecker.png',emit_self=.6))
    box((.3,6,4),(-12.9,28,6),mat('#2a2030',.1,emit=.3),bev=.05)
    bpy.ops.object.light_add(type='POINT',location=(-12,36,9)); L=bpy.context.object; L.data.energy=1500; L.data.color=(1,.85,.6)
    person((-7,31,0),R(-60),**BEN,face='skeptisch',arm=(0,0))
    cam((-1,25,6),(-12,35,6),lens=26,fst=3.5)
elif SHOT=='G4':  # Lehrerin: Schule fällt aus
    room(w=40,d=30,h=18,wall='#d8e4c8',floor='#b08a5a',window=False,night=False); box((24,.4,13),(0,14.6,9.5),mat('#3a2a1a',.5),bev=0); plane((23,12.4),(0,14.35,9.5),(R(90),0,0),imat('g_tafel.png',emit_self=.4))
    person((4,10,0),R(5),shirt=SH[5],hair='#c0542a',pony=True,skin='#f2c08e',face='lachen',arm=(-165,-165),mode='cheer',tag='lehrer')
    for i in range(6):
        x=-12+(i%3)*12; y=-2-(i//3)*8; box((6,3.5,.4),(x,y,3.0),mat('#c8925a',.6),bev=.08); [box((.3,.3,2.9),(x+a,y+b,1.45),mat('#6a6a72',.4),bev=0) for a in (-2.6,2.6) for b in (-1.4,1.4)]
        person((x,y+3,0),R(180+random.uniform(-10,10)),arm=(-160,-160),face=random.choice(['lachen','froh']),s=.85,mode='cheer',tag='crowd')
    area((0,-14,16),(0,8,4),3500,8); cam((0,-11,9),(0,12,9),lens=21,fst=6)
elif SHOT=='G5':  # Postbote mit 400 Konsolen
    neon_city(y1=160,cars=False,signs=True); clear_area(-12,12,0,70)
    c=place('car','delivery',(5,36,0),R(180))
    for i in range(30): konsole((random.uniform(-6,-1)+0,random.uniform(28,44),.55+1.0*(i%6)),None,(0,0,random.uniform(-.2,.2)))
    for i in range(10): konsole((random.uniform(2,8),random.uniform(30,42),.55),None,(0,0,random.uniform(0,3)))
    p=person((-1,22,0),R(15),shirt=('s_police.png','#e8b830'),hat='cap',face='angst',arm=(-95,-95),tag='post',mode='flail')
    for k in range(4): konsole((0,-.9-0,-1.7+0),PEOPLE[-1]['arms'][0],(R(90),0,0)) if k==0 else konsole((0,-1.5,-1.6-k*1.05),PEOPLE[-1]['arms'][1],(R(90),0,0))
    cam((5,10,5),(0,28,5),lens=24,fst=5)
elif SHOT=='G6':  # Hund geht allein Gassi
    neon_city(cars=False); clear_area(-12,12,-10,60)
    g=empty((0,0,0)); mover(g,(0,-2.0,0)); dg=dog((-2,26,0),0,s=1.4,parent=g)
    rope((-2,22.5,3.0),(-1.2,25,0.15),'#e8202a').parent=g
    for x in (-30,30):
        for z in (8,16,24): box((.3,6,3.4),(x*0.82,random.uniform(30,90),z),mat('#ffd890',.1,emit=4),bev=0)
    cam((3,8,3.0),(-2,21,2.6),lens=30,fst=2.8)
elif SHOT=='G7':  # Oma lacht und strickt
    room(w=30,d=24,h=15,wall='#e8c8a0',floor='#8a5a3a',window=True,night=True); box((10,6,.12),(0,0,.06),mat('#c84a4a',.9),bev=0)
    place('fur','loungeChair',(0,4,0),0,s=1.5); oma((0,3.9,1.6),0,face='lachen',arm=(-70,-70),legs=(-80,-80),mode='talk',talk=True)
    ico(.8,(-1.2,1.0,3.2),mat('#e84a6a',.8)); cyl(.06,3,(-.3,1.1,3.6),mat('#d8d8de',.3,metal=1),rot=(R(60),0,R(30))); cyl(.06,3,(.3,1.1,3.6),mat('#d8d8de',.3,metal=1),rot=(R(60),0,R(-30)))
    place('fur','lampRoundFloor',(-6,6,0)); bpy.ops.object.light_add(type='POINT',location=(-5.5,5,9)); L=bpy.context.object; L.data.energy=900; L.data.color=(1,.75,.45)
    place('fur','bookcaseOpen',(10,10,0),R(180)); place('fur','pottedPlant',(-9,10,0))
    area((3,-10,10),(0,3,4),900,6,(1,.85,.7)); cam((2.5,-6.5,6),(0,3,4.4),lens=30,fst=2.8)
elif SHOT=='G8':  # 23:59 – alle vor den Bildschirmen
    t=wohnzimmer(True,'g_count0.png'); place('fur','loungeSofaLong',(0,-1,0),R(180),s=1.5)
    for i,(x,kw) in enumerate(((-3.6,dict(**BEN)),(0,dict(shirt=SH[3],hair='#2a2018',mustache=True,skin='#ffe0bd')),(3.6,dict(shirt=SH[0],hair='#3a2214',pony=True)))):
        kw['tag']='held' if i==0 else 'crowd'; person((x,-1.0,1.3),R(180),face='staunen',arm=(-70,-70),legs=(-85,-85),**kw)
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=1600; L.data.size=8; L.data.color=(1,.45,.8); L.rotation_euler=(R(-80),0,0)
    cam((3.5,7,5.5),(-.5,-1,4.3),lens=22,fst=4)
elif SHOT=='G8b':  # Countdown 3-2-1 auf dem großen Bildschirm
    neon_city(cars=False); clear_area(-14,14,10,140)
    screen('g_count3.png',(0,120,32),(46,26),0,emit=4,seq=[(0,'g_count3.png'),(.73,'g_count2.png'),(1.2,'g_count1.png')])
    crowd(34,(-12,12),(24,70),rot=(160,200),faces=['staunen','froh'],mode='cheer')
    cam((2,12,7),(0,120,28),lens=24,fst=12)
elif SHOT=='G9':  # Download 98 -> 99
    wohnzimmer(True,'g_load98.png',seq=[(0,'g_load98.png'),(2.45,'g_load99.png')])
    place('fur','loungeSofaLong',(0,-1,0),R(180),s=1.5); person((-1.5,-1.0,1.3),R(180),**BEN,face='staunen',arm=(-80,-80),legs=(-85,-85))
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=2500; L.data.size=8; L.data.color=(.6,1,.7); L.rotation_euler=(R(-80),0,0)
    area((6,-6,12),(0,0,3),600,6,(.7,.6,1)); cam((-4.5,-6,6.5),(0,10,5.5),lens=24,fst=4)
elif SHOT=='G10':  # Stromausfall
    neon_city(power=False,cars=True); clear_area(-12,12,0,40)
    for x,f in ((-2,'schock'),(3,'angst')): person((x,16,0),R(random.uniform(-15,15)),face=f,arm=(-150,-150),mode='flail',tag='crowd')
    bpy.ops.object.light_add(type='AREA',location=(0,6,10)); L=bpy.context.object; L.data.energy=2500; L.data.size=10; L.data.color=(.5,.6,1); L.rotation_euler=(R(-60),0,0)
    cam((2,4,5),(0,19,5),lens=24,fst=4)
elif SHOT=='G11':  # Alle rennen raus – dunkle Straße mit Handylampen
    neon_city(power=False,cars=False); clear_area(-12,12,-10,80)
    grp=empty((0,0,0)); mover(grp,(0,-3,0))
    for i in range(16):
        pp=person((random.uniform(-9,9),random.uniform(22,55),0),R(random.uniform(-25,25)),face=random.choice(['angst','schock','sorge']),arm=(-100,-30),mode='walk',tag='crowd',parent=grp)
        a=PEOPLE[-1]['arms'][0]; box((.5,.15,.9),(0,-.4,-1.9),mat('#ffffff',.2,emit=8),bev=0,parent=a)
        bpy.ops.object.light_add(type='SPOT',location=(0,-.6,-2.0)); L=bpy.context.object; L.data.energy=1500; L.data.spot_size=R(50); L.parent=a; L.rotation_euler=(R(90),0,0)
    person((1,17,0),R(5),**BEN,face='angst',arm=(-100,-30),mode='walk',parent=grp)
    bpy.ops.object.light_add(type='AREA',location=(0,0,14)); L=bpy.context.object; L.data.energy=3000; L.data.size=12; L.data.color=(.5,.6,1); L.rotation_euler=(R(-50),0,0)
    cam((2,-4,5),(0,30,5),lens=24,fst=6)
elif SHOT=='G11b':  # Ein einziges Haus mit Licht: Omas Haus
    ground(); sky('night'); street(0,-40,220,left='sub',right='sub',night=False,cars=False); clear_area(10,70,60,100)
    h=place('sub','building-type-c',(36,80,0),R(-90),s=1.3)
    for (y,z) in ((74,4),(86,4),(74,13),(86,13),(80,13)): box((.4,4,3.2),(23.6,y,z),mat('#ffd890',.1,emit=12),bev=0)
    for (y,z) in ((76,5),(84,12)): bpy.ops.object.light_add(type='POINT',location=(20,y,z)); L=bpy.context.object; L.data.energy=25000; L.data.color=(1,.65,.3)
    crowd(14,(-8,6),(60,96),rot=(70,110),faces=['staunen','schock'])
    person((-4,76,0),R(80),**BEN,face='staunen')
    cam((-14,50,8),(26,82,8),lens=24,fst=8)
elif SHOT=='G12':  # Keller: Notstromaggregat brummt
    room(w=26,d=20,h=12,wall='#5a5a60',floor='#3a3a40',window=False)
    gen=empty((2,5,0)); box((7,4.5,4.5),(0,0,2.4),mat('#f5c430',.4),bev=.3,parent=gen); box((5,.3,2.4),(0,-2.3,2.6),mat('#2a2a30',.5),bev=.1,parent=gen); cyl(.5,4,(2.6,1,6),mat('#6a6a72',.3,metal=1),parent=gen)
    [box((.3,.3,.3),(-2.6+k*.7,-2.35,3.4),mat(c,.2,emit=6),bev=0,parent=gen) for k,c in enumerate(['#ff3030','#30ff60','#30ff60'])]
    JIT.append((gen,gen.location.copy(),.06))
    for k in range(3): cyl(.15,14,(-2+k*.5,6,7),mat('#1a1a20',.6),rot=(R(90),0,R(20+k*5)))
    bpy.ops.object.light_add(type='POINT',location=(0,0,10)); L=bpy.context.object; L.data.energy=500; L.data.color=(1,.8,.5); ico(.4,(0,0,10.5),mat('#fff0c0',.2,emit=10))
    person((-7,-3,0),R(-40),**BEN,face='schock',arm=(-30,-10))
    area((-6,-8,9),(0,3,2),500,6,(.6,.7,1)); cam((-11,-10,6),(1,4,3.5),lens=24,fst=4)
elif SHOT=='G12b':  # Oma zockt – 87 %
    room(w=30,d=24,h=15,wall='#5a4a8a',floor='#6a4a34',window=False); box((10,6,.12),(-2,2,.06),mat('#b04a6a',.9),bev=0)
    screen('g_load87.png',(4,9,8),(14,7.9),R(-35),emit=3)
    box((2.6,2.6,1.4),(-3,4,.7),mat('#2a2a34',.5),bev=.2)
    p=oma((-3,4,1.4),R(139),face='fies',arm=(-75,-75),legs=(-85,-85),mode='talk')
    hd=PEOPLE[-1]['hd']; cyl(.1,1.5,(0,0,1.25),mat('#2a2a30',.3),rot=(0,R(90),0),parent=hd); [box((.3,.5,.6),(x,0,.55),mat('#e8202a',.3),bev=.08,parent=hd) for x in (-.7,.7)]
    box((1.4,.6,.35),(0,-1.4,3.0),mat('#1a1a20',.3),bev=.12,parent=p)
    for x,y in ((-1,1),(-.2,1.4),(-6,7)): cyl(.35,1.1,(x,y,.55),mat(random.choice(['#30d050','#2a8ae8']),.3,metal=.6))
    area((2,9,6),(-3,4,4),2500,6,(1,.4,.8))
    area((-8,-6,12),(-3,3,3),1200,8,(.8,.7,1)); cam((-9,-2,10.5),(5,9.5,6.5),lens=24,fst=4)
elif SHOT=='G13':  # Oma regiert: Gesetz Nr. 1
    town('morning',cross=()); clear_area(-30,30,40,120)
    box((50,16,26),(0,80,13),mat('#e8dcc8',.7),bev=.2); [box((2.2,2.2,20),(x,71.5,10),mat('#f4f0e8',.5),bev=.2) for x in (-15,-7,7,15)]
    billboard('g_gesetz.png',(0,71,22),(24,10.5),emit=1.2)
    box((20,10,3),(0,60,1.5),mat('#c83a3a',.6),bev=.2); podium((0,57,3))
    oma((-3,59,3),R(10),face='fies',arm=(-150,0),mode='talk',talk=True); crown((0,0,5.5),PEOPLE[-1]['root'],1)
    crowd(14,(-14,14),(45,51),rot=(150,210),faces=['traurig','schock','sorge'])
    cam((1,40,9.5),(-1.5,60,9.2),lens=30,fst=10)

# ---------- STORY H: 5 Sterne (GTA 6) ----------
SPIN=[]
_tu=tex_update
def tex_update(scene,*a):
    _tu(scene); t=(scene.frame_current-1)/FPS
    for o,ph in SPIN: o.rotation_euler.z=.45*math.sin(t*3+ph)
def star(loc,r=.5,parent=None,col='#ffb800'):
    pts=[(((r if i%2==0 else r*.45)*math.sin(i*math.pi/5)),((r if i%2==0 else r*.45)*math.cos(i*math.pi/5))) for i in range(10)]
    V=[(x,-.12,z) for x,z in pts]+[(x,.12,z) for x,z in pts]+[(0,-.2,0),(0,.2,0)]
    F=[(i,(i+1)%10,20) for i in range(10)]+[(10+(i+1)%10,10+i,21) for i in range(10)]+[(i,i+10,10+(i+1)%10,(i+1)%10) for i in range(10)]
    me=bpy.data.meshes.new('star'); me.from_pydata(V,[],F); me.update(); o=bpy.data.objects.new('star',me); bpy.context.collection.objects.link(o)
    o.location=loc; o.data.materials.append(mat(col,.25,emit=1.6));
    if parent: o.parent=parent
    return o
def stars(n,s=1.0,z=2.1):
    hd=PEOPLE[-1]['hd']; g=empty((0,0,z),(0,0,0),hd)
    for k in range(n):
        x=(k-(n-1)/2)*1.0*s; st=star((x,0,abs(x)*-.18),.45*s,g); SPIN.append((st,k*.9))
    return g
def police(loc,rotz=0,lights=True,parent=None):
    r=empty(loc,(0,0,rotz),parent); place('car','police',(0,0,0),0,parent=r)
    if lights:
        for x,c in ((-1.0,(1,.1,.1)),(1.0,(.1,.3,1))):
            bpy.ops.object.light_add(type='POINT',location=(x,0,7)); L=bpy.context.object; L.data.energy=2500; L.data.color=c; L.parent=r
    return r
def heli(loc,rotz=0):
    r=empty(loc,(0,0,rotz)); b=mat('#2a3a6a',.4); w=mat('#f4f4f4',.4)
    box((5,8,4.4),(0,0,0),b,bev=1.2,parent=r); box((4.6,3,2.4),(0,-3.4,.4),mat('#9ad0f5',.05,emit=.3),bev=.8,parent=r)
    box((1,9,1),(0,8,.8),b,bev=.3,parent=r); box((.3,2,3),(0,12.3,1.8),w,bev=.1,parent=r)
    cyl(.3,1.4,(0,0,2.8),w,parent=r); box((18,.6,.15),(0,0,3.5),mat('#1a1a20',.4),bev=0,parent=r); box((.6,18,.15),(0,0,3.5),mat('#1a1a20',.4),bev=0,parent=r)
    for x in (-2,2): box((.3,8,.3),(x,0,-3),w,bev=.1,parent=r)
    bpy.ops.object.light_add(type='SPOT',location=(0,-2,-2.5)); L=bpy.context.object; L.data.energy=90000; L.data.spot_size=R(28); L.data.color=(1,.97,.85); L.parent=r; L.rotation_euler=(0,0,0)
    return r
def rollator(loc,rotz=0,parent=None):
    r=empty(loc,(0,0,rotz),parent); f=mat('#d83a3a',.35,metal=.4); k=mat('#1a1a20',.5)
    for x in (-1,1):
        cyl(.08,3.2,(x,-.3,1.7),f,rot=(R(-12),0,0),parent=r); cyl(.08,3.2,(x,.9,1.7),f,rot=(R(12),0,0),parent=r)
        box((.25,.7,.25),(x,.6,3.3),k,bev=.08,parent=r)
        for y in (-.6,1.2): cyl(.35,.2,(x,y,.35),k,rot=(0,R(90),0),parent=r)
    box((2,1,.9),(0,.2,1.3),mat('#3a5a9a',.7),bev=.1,parent=r); cyl(.06,2,(0,.6,3.3),f,rot=(0,R(90),0),parent=r)
    return r
def miami(y0=-60,y1=320,cars=True,lots='mix'):
    ground(col='#5ab05a'); sky('day'); street(0,y0,y1,left=lots,right=lots,trees=False,cars=cars)
    for sd in (-1,1):
        for y in range(int(y0)+12,int(y1),22): place('nat',random.choice(['tree_palmTall','tree_palmDetailedTall','tree_palmBend']),(sd*(ROADW/2+5),y,0),random.uniform(0,6),s=random.uniform(1.5,1.9))
    skyline(0,200,900,30)
LEON=dict(shirt=SH[1],hair='#5a3418',skin='#ffe0bd',tag='held')
OPA=dict(shirt=SH[5],hair='#e0e0e0',mustache=True,skin='#ffd6a8',hat='bald',tag='opa')
CHEF=dict(shirt=('s_police.png','#37508c'),hat='cap',mustache=True,skin='#f2c08e',tag='chef')
COP=dict(shirt=('s_police.png','#37508c'),hat='cap',tag='crowd')
def lackiererei(y=60,x=-26):
    box((26,22,15),(x,y,7.5),mat('#f4a6c8',.7),bev=.3); box((.6,12,9),(x+13,y,4.5),mat('#2a2a34',.6),bev=.05)
    billboard('h_lack.png',(x+13.4,y,12.3),(16,4),R(90),emit=1.4,frame='#ffffff')
    for k in range(8): box((.3,1.4,.4),(x+13.4,y-5+k*1.4,9.3),mat('#ffd52a',.3,emit=3),bev=0)
# ---- Szenen H ----
if SHOT=='H1':  # Hook: Panik, alle mit Sternen, Polizei dahinter
    miami(cars=False); clear_area(-12,12,-30,80); grp=empty((0,0,0)); mover(grp,(0,-3.5,0))
    for i in range(14):
        person((random.uniform(-8,8),random.uniform(20,40),0),R(random.uniform(-20,20)),face=random.choice(['angst','schock']),arm=(-150,-30),mode='flail',tag='crowd',parent=grp); stars(random.randint(1,5))
    person((1,15,0),R(-5),**LEON,face='angst',arm=(-150,-40),mode='flail',parent=grp); stars(3)
    for x,y in ((-6,52),(4,58),(-1,66)): police((x,y,0),R(180),parent=grp)
    cam((1,0,4.6),(0,40,7),lens=24,fst=8)
elif SHOT=='H1b':  # Regel auf Riesenbildschirm
    miami(y1=220,cars=False); clear_area(-30,30,60,140)
    box((60,14,40),(0,100,20),mat('#f4d0e0',.7),bev=.3); screen('h_regel.png',(0,92.5,20),(30,16.9),0,emit=2.4)
    crowd(24,(-16,16),(30,62),rot=(160,200),faces=['staunen','schock'])
    cam((0,14,7),(0,92,20),lens=24,fst=12)
elif SHOT=='H2':  # Leon zockt die ganze Nacht
    wohnzimmer(True,'h_game.png'); place('fur','loungeSofa',(0,-1,0),R(180),s=1.5)
    person((0,-1.0,1.3),R(180),**LEON,face='lachen',arm=(-70,-70),legs=(-85,-85),talk=False)
    for x,y in ((-3,2),(-2.4,2.6),(3,2.3),(2.2,3)): cyl(.35,1.1,(x,y,.55),mat(random.choice(['#30d050','#e84a8a']),.3,metal=.6))
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=1800; L.data.size=8; L.data.color=(1,.5,.7); L.rotation_euler=(R(-80),0,0)
    cam((3.2,7,5.5),(0,-1,4.4),lens=24,fst=4)
elif SHOT=='H2b':  # Spiegel: drei Sterne über dem Kopf
    room(w=24,d=20,h=14,wall='#bfe4dc',floor='#e8e8ea',window=False)
    plane((9,7),(0,9.45,7.2),(R(90),0,0),mat('#ffffff',.02,metal=1)); box((10,.4,8),(0,9.7,7.2),mat('#f4f4f4',.4),bev=.2)
    box((6,3,3.6),(0,8,1.8),mat('#f4f4f4',.3),bev=.3)
    box((24,1,14),(0,-10,7),mat('#bfe4dc',.85),bev=0); place('fur','bathroomSink',(8,8,0),R(180)) if False else None
    person((0,4.2,0),R(180),**LEON,face='schock',arm=(-30,-30)); stars(3,s=.8)
    area((0,0,13),(0,5,4),2500,8,(1,.95,.9)); area((-2,8.5,10),(0,4,5),900,4,(1,.9,.8))
    cam((-2.6,-7,6.8),(0.9,9.4,6.2),lens=36,fst=5)
elif SHOT=='H3':  # Brötchen holen – 5 Polizeiautos
    miami(cars=False); clear_area(-12,12,-30,100); grp=empty((0,0,0)); mover(grp,(0,-3,0))
    person((0,22,0),R(-5),**LEON,face='angst',arm=(-90,-20),mode='walk',parent=grp); stars(3)
    place('food','bread',(0,-.9,-1.8),0,s=.45,parent=PEOPLE[-1]['arms'][0])
    for x,y in ((-4,38),(4,42),(-4,50),(4,54),(0,62)): police((x,y,0),R(180),parent=grp)
    cam((3,2,4),(0,22,4),lens=26,fst=6)
elif SHOT=='H4':  # Opa parkt im Halteverbot
    miami(cars=False,y1=200); clear_area(-30,-5,10,50)
    place('car','sedan',(-9,30,0),R(5)); bpy.ops.mesh.primitive_cylinder_add(radius=.15,depth=7,location=(-14,24,3.5)); bpy.context.object.data.materials.append(mat('#d8d8de',.3,metal=1))
    plane((2.6,2.6),(-14,23.84,7.2),(R(90),0,0),imat('h_halt.png',alpha=True,emit_self=.3))
    person((-5,24,0),R(-20),**OPA,face='schock',arm=(-30,-150)); stars(2)
    cam((1,13,5),(-8,26,5),lens=26,fst=4)
elif SHOT=='H4b':  # Hubschrauber über Opas Rollator
    miami(cars=False,y1=200); clear_area(-14,14,0,60)
    person((0,24,0),R(10),**OPA,face='angst',arm=(-80,-80)); stars(2); rollator((0,-2.6,0),R(0),parent=PEOPLE[-1]['root'])
    h=heli((3,32,22),R(20)); JIT.append((h,h.location.copy(),.08))
    cam((4,8,2.2),(1,26,11),lens=22,fst=8)
elif SHOT=='H5':  # Keks + Spezialeinheit
    room(w=30,d=24,h=15,wall='#f2e2b0',floor='#c89a6a',window=True,night=False)
    box((14,4,5),(-4,9,2.5),mat('#ffffff',.4),bev=.2); box((14.4,4.4,.5),(-4,9,5.2),mat('#4a4a54',.3),bev=.1)
    person((1,2,0),R(-10),shirt=SH[0],hair='#e8b84a',pony=True,face='fies',arm=(-110,0),s=.7,tag='held'); stars(1,s=1.2)
    place('food','cookie-chocolate',(0,-.7,-1.7),0,s=1.8,parent=PEOPLE[-1]['arms'][0])
    person((-6,4,0),R(20),shirt=SH[4],hair='#3a2214',pony=True,face='schock',arm=(-170,0),tag='crowd')
    for x in (5,7.5,10): person((x,7+random.uniform(-1,1),0),R(-40),shirt=('s_suit.png','#1e2030'),hat='cap',face='boese',arm=(-90,-90),tag='crowd')
    area((4,-10,12),(0,3,3),2500,8,(1,.95,.85)); cam((1.5,-5,4.6),(3,4,3.6),lens=26,fst=4)
elif SHOT=='H6':  # Klasse: alle Schüler mit Sternen
    room(w=40,d=30,h=18,wall='#d8e4c8',floor='#b08a5a',window=False)
    for i in range(9):
        x=-7+(i%3)*7+random.uniform(-1,1)+(i//3)*1.5; y=(i//3)*4.5
        person((x,y,0),R(random.uniform(-15,15)),shirt=random.choice([SH[0],SH[1],SH[4],SH[5]]),arm=(-20,-160),face=random.choice(['lachen','fies','froh']),s=.85,mode='cheer',tag='crowd'); stars(random.randint(1,4))
    area((0,-14,16),(0,0,4),3500,8); cam((0,-12,7.5),(0,4,4.5),lens=24,fst=8)
elif SHOT=='H6b':  # Lehrer ohne Sterne
    room(w=40,d=30,h=18,wall='#d8e4c8',floor='#b08a5a',window=False); box((24,.4,13),(0,14.6,9.5),mat('#3a2a1a',.5),bev=0); plane((23,12.4),(0,14.35,9.5),(R(90),0,0),imat('h_tafel.png',emit_self=.4))
    box((10,5,.5),(0,6,3.4),mat('#8a5a3a',.6),bev=.1)
    for k in range(4): box((2.0,2.6,.2*(k+2)),(-4+k*2.2,5.5,3.65+.1*(k+2)),mat('#fafafa',.7),bev=.02)
    person((4.5,4,0),R(-15),shirt=SH[3],hair='#6a4a2a',face='ruhig',arm=(-60,-60),tag='lehrer')
    area((0,-8,14),(0,8,4),2200,8); cam((6,-5,6),(2,6,5),lens=28,fst=4)
elif SHOT=='H7':  # Stadt auf der Flucht
    miami(cars=False,y1=260); clear_area(-12,12,-20,200)
    grp=empty((0,0,0)); mover(grp,(0,-3,0))
    for i in range(30): person((random.uniform(-9,9),random.uniform(30,110),0),R(random.uniform(-25,25)),face=random.choice(['angst','schock']),arm=(-150,-40),mode='flail',tag='crowd',parent=grp); stars(random.randint(1,5))
    for k in range(7): police((random.choice([-5,0,5]),120+k*12,0),R(180),parent=grp)
    h=heli((-10,90,40),R(-30)); JIT.append((h,h.location.copy(),.1))
    cam((6,-6,26),(0,60,2),lens=24,fst=20)
elif SHOT=='H8':  # Leon rennt in die Lackiererei
    miami(cars=False,y1=200); clear_area(-50,-5,30,90); lackiererei()
    person((-4,58,0),R(-100),**LEON,face='lachen',arm=(-60,40),mode='walk'); stars(3)
    cam((6,46,6),(-9,60,7),lens=24,fst=5)
elif SHOT=='H8b':  # rosa lackiert, Sterne weg
    miami(cars=False,y1=200); clear_area(-50,-5,30,90); lackiererei()
    person((-9,60,0),R(80),shirt=('s_stripe.png','#ff6ab4'),pants='#ff6ab4',hair='#ff6ab4',skin='#ffb0d8',face='lachen',arm=(-160,-160),mode='cheer',tag='held')
    for k in range(18): o=ico(random.uniform(.8,1.8),(-12+random.uniform(-3,3),60+random.uniform(-5,5),random.uniform(.5,6)),mat('#ffc0e0',.9)); o.scale.z=.7
    cam((4,52,5),(-9,60,5),lens=26,fst=4)
elif SHOT=='H9':  # Schlange vor der Lackiererei
    miami(cars=False,y1=260); clear_area(-50,-5,30,200); lackiererei()
    for i in range(22): person((-8+random.uniform(-.6,.6),66+i*3.0,0),R(180+random.uniform(-25,25)),face=random.choice(['sorge','skeptisch','neutral','angst']),tag='crowd'); stars(random.randint(1,5))
    cam((6,48,9),(-7,75,4),lens=26,fst=10)
elif SHOT=='H10':  # Polizeichef kommt
    miami(cars=False,y1=200); clear_area(-14,14,0,80)
    police((2,32,0),R(160),lights=True)
    crowd(5,(-14,-6),(16,24),rot=(120,160),faces=['sorge','staunen']); crowd(5,(6,14),(16,24),rot=(200,240),faces=['sorge','staunen'])
    person((-4,26,0),R(-10),**CHEF,face='boese',arm=(-20,-20)); stars(5)
    cam((-1,12,5),(-3,27,5.5),lens=26,fst=6)
elif SHOT=='H10b':  # alle verstummen
    miami(cars=False,y1=200); clear_area(-14,14,0,80)
    crowd(14,(-10,10),(22,34),rot=(-20,20),faces=['staunen','schock'])
    cam((0,8,5),(0,28,4.5),lens=28,fst=6)
elif SHOT=='H11':  # 5 Sterne über dem Chef
    miami(cars=False,y1=200); clear_area(-14,14,0,80); police((7,34,0),R(160))
    person((0,24,0),R(-5),**CHEF,face='schock',arm=(-20,-20)); stars(5)
    cam((1,15,6.2),(0,24,5.6),lens=30,fst=3)
elif SHOT=='H12':  # eigene Polizisten jagen ihn
    miami(cars=False); clear_area(-12,12,-30,100); grp=empty((0,0,0)); mover(grp,(0,-4,0))
    person((0,16,0),R(5),**CHEF,face='angst',arm=(-150,-30),mode='flail',parent=grp); stars(5)
    for i in range(6): person((random.uniform(-6,6),24+i*2.5,0),R(random.uniform(-10,10)),**COP,face='boese',arm=(-90,-20),mode='walk',parent=grp)
    police((0,44,0),R(180),parent=grp)
    cam((2,2,4.5),(0,24,4.5),lens=26,fst=6)
elif SHOT=='H13':  # Opa mit Rollator gewinnt
    miami(cars=False); clear_area(-12,12,-30,100); grp=empty((0,0,0)); mover(grp,(0,-1.5,0))
    person((0,18,0),R(0),**OPA,face='lachen',arm=(-80,-80),mode='walk',parent=grp); stars(2); rollator((0,-2.6,0),0,parent=PEOPLE[-1]['root'])
    person((-4,28,0),R(5),**CHEF,face='angst',arm=(-150,-30),mode='flail',parent=grp); stars(5)
    for i in range(5): person((random.uniform(-6,6),34+i*2.5,0),R(random.uniform(-10,10)),**COP,face='schock',arm=(-90,-20),mode='walk',parent=grp)
    cam((2,1,4.2),(0,20,4.5),lens=26,fst=6)

# ---------- STORY I: Außer mir (Läufer) ----------
MAX=dict(shirt=SH[0],pants='#2a2a30',hair='#2a1a10',skin='#f2c08e',tag='held')
BGM=dict(shirt=SH[3],pants='#1e2030',hat='top',mustache=True,skin='#ffe0bd',tag='bgm')
def band():  # Stirnband für Max
    hd=PEOPLE[-1]['hd']; box((1.33,1.23,.24),(0,0,.98),mat('#e8202a',.5),bev=.05,parent=hd)
def pad(parent):  # Controller in der Hand
    r=empty((0,-.7,-1.9),(R(80),0,0),parent); box((1.3,.7,.35),(0,0,0),mat('#2a2a34',.4),bev=.15,parent=r)
    for x,c in ((-.35,'#e8202a'),(.35,'#30c0ff')): ico(.12,(x,0,.2),mat(c,.3,emit=2),parent=r)
    return r
def nightstreet(y0=-60,y1=320,cars=False):
    neon_city(y0,y1,power=True,cars=cars,signs=False)
    for sd in (-1,1):   # blaues Bildschirmlicht aus allen Fenstern
        for y in range(int(y0)+10,int(y1),18):
            bpy.ops.object.light_add(type='POINT',location=(sd*(ROADW/2+9),y,random.uniform(5,12))); L=bpy.context.object; L.data.energy=random.uniform(1500,2600); L.data.color=(.25,.55,1)
            box((.3,3,2.2),(sd*(ROADW/2+11.5),y,random.uniform(5,12)),mat('#5ab4ff',.1,emit=6),bev=0)
def dayplaza(y1=220):
    town('day',y1=y1,cross=()); clear_area(-30,30,40,120)
    box((50,16,26),(0,80,13),mat('#e8dcc8',.7),bev=.2); [box((2.2,2.2,20),(x,71.5,10),mat('#f4f0e8',.5),bev=.2) for x in (-15,-7,7,15)]
def tor(img,y,x=0,w=20):  # Start-/Zielbogen über der Straße
    for sx in (-1,1): box((1,1,12),(x+sx*w/2,y,6),mat('#f4f4f4',.4),bev=.1)
    billboard(img,(x,y,12.5),(w,w*400/1800),emit=1.2,frame='#ffffff')
if SHOT=='I1':  # Drohne über der nächtlichen Stadt, Max allein auf der Straße
    nightstreet(); clear_area(-12,12,-10,90)
    person((0,40,0),R(180),**MAX,face='ruhig',arm=(-10,-10)); band()
    cam((0,-6,24),(0,60,2),lens=24,fst=30)
elif SHOT=='I2':  # Kamera folgt Max beim Laufen
    nightstreet(); clear_area(-12,12,-10,140); grp=empty((0,0,0)); mover(grp,(0,4.5,0))
    person((1,14,0),R(180),**MAX,face='froh',arm=(-30,30),mode='walk',parent=grp); band()
    c=cam((3,2,5.5),(0,30,4),lens=26,fst=6); c.parent=grp
elif SHOT=='I3':  # Freunde auf dem Sofa lachen, Max in Sportsachen hinten
    wohnzimmer(True,'i_update.png'); place('fur','loungeSofaLong',(0,-1,0),R(180),s=1.5)
    for x,kw in ((-3.6,dict(shirt=SH[1],hair='#3a2214')),(0,dict(shirt=SH[4],hair='#e8b84a',pony=True)),(3.6,dict(shirt=SH[5],hair='#1a1a1a'))):
        person((x,-1.0,1.3),R(200 if x<0 else 160),face='lachen',arm=(-70,-70),legs=(-85,-85),mode='talk',tag='crowd',**kw); pad(PEOPLE[-1]['arms'][0])
    person((5.2,1.5,0),R(150),**MAX,face='ruhig',arm=(-10,-10)); band(); area((6,6,10),(5.2,1.5,3),1000,4,(1,.95,.9))
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=1800; L.data.size=8; L.data.color=(.6,.5,1); L.rotation_euler=(R(-80),0,0)
    area((4,6,12),(0,-3,3),2200,8,(1,.9,.9)); cam((2,10,6.5),(0.5,-3,4.2),lens=19,fst=6)
elif SHOT=='I4':  # Bürgermeister verkündet den Stadtlauf
    dayplaza(); billboard('i_lauf.png',(0,69.6,20),(26,11.4),emit=1.2)
    box((20,10,3),(0,60,1.5),mat('#c83a3a',.6),bev=.2); podium((0,57,3))
    person((-3,59,3),R(10),**BGM,face='froh',arm=(-150,0),mode='talk',talk=True)
    crowd(26,(-15,15),(22,50),rot=(150,210),faces=['staunen','froh','schock'])
    cam((0,8,7),(0,62,10),lens=24,fst=12)
elif SHOT=='I5':  # Start: alle mit Controller
    town('day',cross=()); clear_area(-12,12,0,80); tor('i_start.png',40)
    for i in range(22):
        person((random.uniform(-9,9),random.uniform(30,38),0),R(180+random.uniform(-15,15)),face=random.choice(['froh','lachen']),arm=(-70,-70),tag='crowd'); pad(PEOPLE[-1]['arms'][0])
    person((2,27,0),R(180),**MAX,face='ruhig',arm=(-20,-20)); band()
    cam((10,14,6),(0,34,4),lens=26,fst=8)
elif SHOT=='I6':  # alle liegen flach, Max läuft durch
    town('day',cross=()); clear_area(-12,12,-10,140); grp=empty((0,0,0)); mover(grp,(0,4.5,0))
    for i in range(24):
        p=person((random.uniform(-9,9),random.uniform(20,60),.5),R(random.uniform(0,360)),face=random.choice(['angst','traurig','schock']),arm=(-170,-170),tag='crowd')
        p.rotation_euler.x=R(-90); pad(PEOPLE[-1]['arms'][1])
    person((1,14,0),R(180),**MAX,face='froh',arm=(-30,30),mode='walk',parent=grp); band()
    c=cam((-3,3,7.5),(0,30,1),lens=26,fst=6); c.parent=grp
elif SHOT=='I7':  # allein ins Ziel, Zuschauer stumm
    town('day',cross=()); clear_area(-14,14,-10,120); grp=empty((0,0,0)); mover(grp,(0,4,0))
    tor('i_ziel.png',44)
    for sd in (-1,1): crowd(9,(sd*8,sd*12),(34,58),rot=(-90*sd-20,-90*sd+20),faces=['staunen','schock'])
    person((0,16,0),R(180),**MAX,face='froh',arm=(-30,30),mode='walk',parent=grp); band()
    c=cam((2,4,5),(0,40,5),lens=26,fst=8); c.parent=grp
elif SHOT=='I8':  # Bürgermeister fragt, Max antwortet
    town('day',cross=()); clear_area(-14,14,0,80); tor('i_ziel.png',40)
    person((-2.5,30,0),R(-60),**BGM,face='staunen',arm=(-20,-20))
    person((2.5,30,0),R(60),**MAX,face='fies',arm=(-10,-10),mode='talk',talk=True); band()
    crowd(10,(-12,12),(40,52),rot=(150,210),faces=['staunen'])
    cam((1,16,5.2),(0,30,5),lens=30,fst=4)
elif SHOT=='I9':  # ganze Stadt joggt nachts
    nightstreet(); clear_area(-12,12,-10,200); grp=empty((0,0,0)); mover(grp,(0,3.5,0))
    for i in range(40):
        person((random.uniform(-9,9),random.uniform(20,120),0),R(180+random.uniform(-10,10)),face='froh',arm=(-30,30),mode='walk',tag='crowd',parent=grp); band()
    cam((0,-10,26),(0,70,2),lens=24,fst=30)
elif SHOT=='I10':  # Max allein auf dem Sofa, zockt
    wohnzimmer(True,'h_game.png'); place('fur','loungeSofaLong',(0,-1,0),R(180),s=1.5)
    person((-1.8,-1.0,1.3),R(180),**MAX,face='lachen',arm=(-70,-70),legs=(-85,-85)); band(); pad(PEOPLE[-1]['arms'][0])
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=1800; L.data.size=8; L.data.color=(1,.5,.7); L.rotation_euler=(R(-80),0,0)
    area((-4,-6,10),(-1.8,-1,3),2200,6,(1,.9,.85)); cam((-4,-9,7),(0,9,5.5),lens=26,fst=5)
elif SHOT=='I11':  # Opa schlägt ihn
    wohnzimmer(True,'i_opa.png'); place('fur','loungeSofaLong',(0,-1,0),R(180),s=1.5)
    person((-1.8,-1.0,1.3),R(200),**MAX,face='traurig',arm=(-70,-70),legs=(-85,-85)); band(); pad(PEOPLE[-1]['arms'][0])
    person((1.8,-1.0,1.3),R(160),**OPA,face='fies',arm=(-70,-160),legs=(-85,-85),mode='talk'); pad(PEOPLE[-1]['arms'][0])
    bpy.ops.object.light_add(type='AREA',location=(0,7,5)); L=bpy.context.object; L.data.energy=1800; L.data.size=8; L.data.color=(1,.4,.4); L.rotation_euler=(R(-80),0,0)
    area((0,8,10),(0,-1,3),2500,8,(1,.95,.9)); cam((2,10,6.5),(0,-1,4.2),lens=22,fst=5)

# ---------- Look „sunny“: sonnige Pastell-Vorstadt ----------
_SM={}
def siding(col):
    """Holzverkleidung: waagrechte Bretter (prozedural)"""
    if col in _SM: return _SM[col]
    m=bpy.data.materials.new('siding'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    tc=nt.nodes.new('ShaderNodeTexCoord'); wv=nt.nodes.new('ShaderNodeTexWave'); wv.wave_type='BANDS'; wv.bands_direction='Z'; wv.wave_profile='SAW'
    wv.inputs['Scale'].default_value=1.6; nt.links.new(tc.outputs['Object'],wv.inputs['Vector'])
    ramp=nt.nodes.new('ShaderNodeValToRGB'); e=ramp.color_ramp.elements; c=hexc(col); e[0].position=.0; e[0].color=(*[v*.78 for v in c],1); e[1].position=.12; e[1].color=(*c,1)
    nt.links.new(wv.outputs['Fac'],ramp.inputs['Fac']); nt.links.new(ramp.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.75
    _SM[col]=m; return m
PASTEL=['#ff4fa0','#ff8f2e','#2ec4f0','#ffd23c','#6ad655','#9a64ff','#3f74ff','#ff5a5a','#22d1b0','#f4f1ea']
ROOFC=['#c8303c','#2a3f9a','#34343f','#e06a2a','#6a2fb0']; SHUT=['#e0407a','#2f7ee8','#2a9a5a','#8a4ae0','#e8a42a','#ffffff']
def pastel_house(x,y,rotz=0,seed=1,floors=2,w=12.0,d=10.0,sc=1.35):
    rr=random.Random(seed); B=Batch(); wall=siding(rr.choice(PASTEL)); trim=kmat('#ffffff',.5); roof=kmat(rr.choice(ROOFC),.6); sh=kmat(rr.choice(SHUT),.5)
    import lib as _L
    glass=kmat('#ffcf7a',.3,emit=4) if _L.NIGHT else kmat('#8fd0ff',.15); door=kmat(rr.choice(SHUT[:5]),.45); dark=kmat('#3a3036',.7); h=4.4*floors
    B.add((w,d,h),(0,0,h/2),wall)
    for cx in (-1,1):
        for cy in (-1,1): B.add((.45,.45,h),(cx*w/2,cy*d/2,h/2),trim)
    B.add((w+.3,d+.3,.4),(0,0,h+.1),trim)
    s=d*.78; B.add((w+1.4,s,s),(0,0,h),roof,(R(45),0,0)); B.add((w,s*.94,s*.94),(0,0,h),wall,(R(45),0,0))
    B.add((1.6,1.6,4),(w*.28,d*.15,h+2.6),kmat('#b0584a',.7))
    B.add((2.6,2.2,2.2),(-w*.25,-d*.22,h+1.4),wall); B.add((3.0,2.6,.35),(-w*.25,-d*.22,h+2.6),roof); B.add((1.4,.2,1.3),(-w*.25,-d*.22-1.12,h+1.4),glass); B.add((1.7,.15,1.6),(-w*.25,-d*.22-1.05,h+1.4),trim)
    B.add((w+.6,.35,.3),(0,-d/2-.3,h-.1),trim); B.add((w+.6,.35,.3),(0,d/2+.3,h-.1),trim)
    B.add((.35,.35,.5),(1.4,-d/2-.25,3.4),kmat('#2a2a30',.4)); B.add((.25,.25,.3),(1.4,-d/2-.35,3.2),kmat('#ffe39a',.3,emit=3))
    for px in (-1.9,1.9): B.add((.9,.9,.8),(px,-d/2-2.6,.4),kmat('#c0623a',.7)); B.add((.9,.9,.9),(px,-d/2-2.6,1.2),kmat('#3ea52a',.8))
    fy=-d/2-.06
    for f in range(floors):
        z=2.6+f*4.4
        for wx in ((-w*.3,w*.3) if f==0 else (-w*.3,0,w*.3)):
            if f==0 and abs(wx)<.1: continue
            B.add((2.2,.25,2.4),(wx,fy,z),trim); B.add((1.8,.3,2.0),(wx,fy-.02,z),glass); B.add((.12,.34,2.0),(wx,fy-.04,z),trim); B.add((1.8,.34,.12),(wx,fy-.04,z),trim)
            for sx in (-1.55,1.55): B.add((.8,.2,2.4),(wx+sx,fy,z),sh)
            if f>0:
                B.add((2.4,.7,.5),(wx,fy-.35,z-1.45),sh)
                for k in range(5): B.add((.35,.35,.35),(wx-1+k*.5,fy-.4,z-1.05),kmat(rr.choice(['#ff4f7a','#ffd23a','#b06aff','#ff8a3a','#ffffff']),.5))
    B.add((1.9,.3,3.2),(0,fy,1.6),trim); B.add((1.5,.36,2.9),(0,fy-.02,1.5),door); B.add((.2,.4,.2),(.5,fy-.12,1.5),kmat('#f2c230',.3))
    B.add((5,2.6,.25),(0,fy-1.3,3.7),kmat(rr.choice(SHUT[:5]),.55))
    for px in (-2.2,2.2): B.add((.3,.3,3.6),(px,fy-2.4,1.8),trim)
    B.add((3,1,.3),(0,fy-1.2,.15),kmat('#d8d4cc',.8)); B.add((3,.8,.3),(0,fy-1.9,.0),kmat('#c8c4bc',.8))
    o=B.build('house'); o.location=(x,y,0); o.rotation_euler=(0,0,rotz); o.scale=(sc,sc,sc); return o
def round_tree(x,y,s=1.0,seed=1):
    rr=random.Random(seed); B=Batch(); g=kmat(rr.choice(['#5fc24a','#4fb04a','#7ad05a']),.7)
    B.add((.9*s,.9*s,5*s),(x,y,2.5*s),kmat('#8a5a34',.8))
    o=B.build('trunk')
    for k in range(4):
        ico(rr.uniform(2.6,3.4)*s,(x+rr.uniform(-1.4,1.4)*s,y+rr.uniform(-1.4,1.4)*s,(6.2+rr.uniform(0,2))*s),g)
def picket(x0,x1,y,rot=0):
    B=Batch(); w=kmat('#ffffff',.5); n=int(abs(x1-x0)/.8)
    for k in range(n):
        xx=x0+k*.8*(1 if x1>x0 else -1); B.add((.35,.15,1.8),(xx,y,.9),w)
    B.add((abs(x1-x0),.12,.2),((x0+x1)/2,y-.1,1.2),w); B.add((abs(x1-x0),.12,.2),((x0+x1)/2,y-.1,.5),w); B.build('fence')
def hills(cy=600,n=7):
    for k in range(n):
        o=ico(1,(random.uniform(-500,500),cy+random.uniform(0,300),-20),kmat(random.choice(['#7ccf4e','#6abf45','#8ad85a']),.9)); o.scale=(random.uniform(150,260),random.uniform(100,160),random.uniform(50,85))
        bpy.ops.object.shade_smooth()
def lp_blob(loc,r,col,parent=None):
    """eckige Low-Poly-Kugel (flach schattiert) fuer Baumkronen/Wolken/Bueche"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=r,location=loc); o=bpy.context.object; o.data.materials.append(col)
    bpy.ops.object.shade_flat(); o.rotation_euler=(random.uniform(0,6),random.uniform(0,6),random.uniform(0,6))
    if parent: o.parent=parent
    return o
def lp_tree(x,y,s=1.0,seed=1):
    rr=random.Random(seed); g1=kmat('#5fca3a',.8); g2=kmat('#48b02e',.8); bark=kmat('#6a4228',.9)
    box((.55*s,.55*s,4.2*s),(x,y,2.1*s),bark,bev=.04)
    for k in range(rr.randint(4,6)):
        lp_blob((x+rr.uniform(-1.3,1.3)*s,y+rr.uniform(-1.3,1.3)*s,(4.6+rr.uniform(0,2.2))*s),rr.uniform(1.4,2.1)*s,rr.choice([g1,g1,g2]))
def lp_bush(x,y,s=1.0,z=0.0):
    for k in range(3):
        place('nat',random.choice(['plant_bushDetailed','plant_bushLarge','plant_bush','plant_bushDetailed']),(x+random.uniform(-.5,.5)*s,y+random.uniform(-.5,.5)*s,z),random.uniform(0,6.28),s=random.uniform(.30,.42)*s)
    if random.random()<.5: place('nat',random.choice(['flower_redA','flower_yellowA','flower_purpleA']),(x+random.uniform(-1,1)*s,y-1.2*s,z),random.uniform(0,6),s=.3)
SUNNY_ROAD=8.0   # halbe Strassenbreite (2 Spuren)
def cloudmat():
    """rein weisse Wolke: leuchtet selbst, nimmt kein gruenes Licht vom Boden an"""
    if 'cloud' in _KM: return _KM['cloud']
    m=bpy.data.materials.new('cloud'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(.05,.05,.05,1); b.inputs['Emission Color'].default_value=(1,1,1,1); b.inputs['Emission Strength'].default_value=8.5
    _KM['cloud']=m; return m
def sunny_road(y0,y1,cross=()):
    B=Batch(); asph=kmat('#3b3d46',.85); line=kmat('#f4f4f4',.6); curb=kmat('#8d8d97',.7); walk=kmat('#a9a9b3',.85); pave=cobble('#b4b4be',.55)
    L=y1-y0; cy=(y0+y1)/2
    B.add((SUNNY_ROAD*2,L,.2),(0,cy,.1),asph)
    yy=y0
    while yy<y1: B.add((.35,3.2,.04),(0,yy+1.6,.22),line); yy+=7
    for s_ in (-1,1): B.add((.6,L,.45),(s_*(SUNNY_ROAD+.3),cy,.22),curb); B.add((4.4,L,.4),(s_*(SUNNY_ROAD+2.8),cy,.2),pave)
    for cz in cross:
        for k in range(-6,7): B.add((1.0,4.0,.04),(k*1.25,cz,.22),line)
    B.build('road')

# ---------- Strassenleben fuer die sonnige Stadt ----------
def _bike(B,x,y,rot,col):
    import math as _m
    c,sn=_m.cos(rot),_m.sin(rot); P=lambda dx,dz: (x+dx*c,y+dx*sn,dz)
    for dx in (-.9,.9):
        for k in range(12):
            a=k/12*6.283; B.add((.12,.12,.38),P(dx+.62*_m.cos(a),.66+.62*_m.sin(a)),kmat('#222228',.5),(0,a,rot))
    B.add((1.9,.12,.12),P(0,1.25),kmat(col,.4),(0,0,rot)); B.add((.12,.12,.8),P(-.3,1.0),kmat(col,.4),(0,R(20),rot)); B.add((.5,.2,.1),P(-.4,1.45),kmat('#222228',.5),(0,0,rot)); B.add((.12,.7,.12),P(.75,1.6),kmat('#888890',.3),(0,0,rot))
def street_life(y0,y1,seed=5):
    rr=random.Random(seed); B=Batch()
    wood=kmat('#9a6a3a',.8); metal=kmat('#4a4c56',.4); green=kmat('#2f7a44',.6); red=kmat('#d8302a',.4); yel=kmat('#f2c230',.4); white=kmat('#f4f4f4',.5)
    for s_ in (-1,1):
        xw=s_*(SUNNY_ROAD+2.8); yy=y0+5
        while yy<y1-5:
            k=rr.randint(0,9)
            if k==0:   # Bank
                for i in range(3): B.add((.9,3.2,.15),(xw+s_*.9,yy,1.0+i*.0),wood) if i==0 else B.add((.15,3.2,.5),(xw+s_*(1.4),yy,1.3+i*.45),wood)
                for dy in (-1.3,1.3): B.add((.9,.15,1.0),(xw+s_*.9,yy+dy,.5),metal)
            elif k==1: # Muelleimer
                cyl(.55,1.6,(xw-s_*1.2,yy,1.0),green,v=12); cyl(.6,.15,(xw-s_*1.2,yy,1.85),metal,v=12)
            elif k==2: # Poller
                for dy in (-2,0,2): B.add((.35,.35,1.3),(xw-s_*1.6,yy+dy,.85),metal); B.add((.4,.4,.15),(xw-s_*1.6,yy+dy,1.55),white)
            elif k==3: # Fahrradstaender + Fahrraeder
                for dy in (-1.2,1.2): B.add((.12,1.3,.12),(xw,yy+dy,1.4),metal); B.add((.12,.12,1.2),(xw,yy+dy-.6,.8),metal); B.add((.12,.12,1.2),(xw,yy+dy+.6,.8),metal)
                for dy in (-1.2,1.2): _bike(B,xw+s_*.1,yy+dy,R(90),rr.choice(['#e0303a','#2f7ee8','#2ab060','#ff8a2e']))
            elif k==4: # Hydrant
                cyl(.35,1.2,(xw-s_*1.5,yy,.9),red,v=10); ico(.36,(xw-s_*1.5,yy,1.55),red); B.add((.9,.25,.25),(xw-s_*1.5,yy,1.2),red)
            elif k==5: # Pflanzkuebel mit Blumen
                B.add((1.6,1.6,1.0),(xw+s_*.9,yy,.9),kmat('#b8b0a4',.8)); lp_bush(xw+s_*.9,yy,.55,z=1.35)
                for f in range(3): place('nat',rr.choice(['flower_redA','flower_yellowA','flower_purpleA']),(xw+s_*.9+rr.uniform(-.5,.5),yy+rr.uniform(-.5,.5),1.3),rr.uniform(0,6),s=.25)
            elif k==6: # Verkehrsschild (Spielstrasse / Tempo 30)
                B.add((.15,.15,5),(xw-s_*1.7,yy,2.7),metal); cyl(.9,.12,(xw-s_*1.7,yy,5.2),white,rot=(0,R(90),0),v=20); cyl(.75,.14,(xw-s_*1.7,yy,5.2),rr.choice([red,kmat('#2f6ae8',.4)]),rot=(0,R(90),0),v=20)
            elif k==7: # gelber Briefkasten
                B.add((.18,.18,2),(xw+s_*1.2,yy,1.2),metal); B.add((1.0,.8,1.2),(xw+s_*1.2,yy,2.6),yel); B.add((1.05,.85,.15),(xw+s_*1.2,yy,3.25),kmat('#222228',.4))
            elif k==8: # Katze / Vogel / Roller
                if rr.random()<.5: cat((xw+rr.uniform(-1,1),yy,.4),rr.uniform(0,6),rr.choice(['#f2a33a','#808088','#2a2a2a']))
                else: B.add((.15,1.6,.15),(xw,yy,.4),kmat('#ff4fa0',.4)); B.add((.15,.15,1.6),(xw,yy-.75,1.2),kmat('#ff4fa0',.4)); B.add((.7,.12,.12),(xw,yy-.75,2.0),metal)
            yy+=rr.uniform(5,9)
        # Gullydeckel + Kanaldeckel auf der Strasse
        for yy in range(int(y0)+6,int(y1),19): cyl(.8,.06,(s_*(SUNNY_ROAD-1.3),yy,.24),kmat('#2a2c34',.6),v=16)
    # Ampel am Zebrastreifen + Bushaltestelle
    for cz in (90,170):
        for s_ in (-1,1):
            ax=s_*(SUNNY_ROAD+.9); B.add((.25,.25,7),(ax,cz-3*s_,3.6),metal); B.add((.8,.6,2.2),(ax,cz-3*s_,7.6),kmat('#2a2c34',.4))
            for i,c in enumerate(('#ff3b30','#ffcc00','#34c759')): ico(.22,(ax-s_*.35,cz-3*s_,8.3-i*.65),kmat(c,.3,emit=3 if i==2 else .3))
    bx=-(SUNNY_ROAD+3.2); by=y0+130
    B.add((1.4,6,.2),(bx-1.2,by,4.2),kmat('#2f6ae8',.4)); B.add((.15,6,3.8),(bx-1.9,by,2.2),kmat('#bfe8ff',.1))
    for dy in (-2.8,2.8): B.add((.2,.2,4),(bx-.6,by+dy,2.1),metal)
    B.add((.8,4,.2),(bx-1.4,by,1.1),wood); B.add((.2,.2,4.5),(bx+.6,by+3.6,2.5),metal); B.add((.12,1.3,1.3),(bx+.6,by+3.6,4.8),yel)
    B.build('street')
def yard_life(x,y,s_,seed):
    """Vorgarten: Zwerg, Hundehuette, Schaukel, Trampolin, Waeschleine, Grill, Sandkasten ..."""
    rr=random.Random(seed); B=Batch(); xs=x-s_*0  # x = Mitte Vorgarten
    for k in rr.sample(range(7),2):
        oy=rr.uniform(-6,6); ox=x+rr.uniform(-1.5,1.5)
        if k==0:  # Gartenzwerg
            B.add((.5,.4,.7),(ox,y+oy,.35),kmat('#2f6ae8',.5)); B.add((.45,.4,.35),(ox,y+oy,.9),kmat('#ffd6a8',.6)); B.add((.3,.3,.6),(ox,y+oy,1.35),kmat('#e0303a',.5)); B.add((.35,.3,.3),(ox,y+oy-.05,.7),kmat('#f4f4f4',.6))
        elif k==1:  # Hundehuette
            B.add((2,2.4,1.6),(ox,y+oy,.8),kmat('#c0623a',.7)); B.add((2.4,2.8,.3),(ox,y+oy,1.8),kmat('#7a3a2a',.6)); B.add((.1,.9,1.0),(ox-s_*1.01,y+oy,.6),kmat('#2a1a10',.6))
        elif k==2:  # Schaukel
            for dy in (-1.8,1.8): B.add((.2,.2,4),(ox,y+oy+dy,2),kmat('#e0303a',.5))
            B.add((.25,3.8,.25),(ox,y+oy,4),kmat('#e0303a',.5))
            for dy in (-.5,.5): B.add((.05,.05,2.6),(ox,y+oy+dy,2.7),kmat('#444444',.5))
            B.add((.5,1.2,.12),(ox,y+oy,1.4),kmat('#f2c230',.5))
        elif k==3:  # Trampolin
            cyl(2.2,.15,(ox,y+oy,1.2),kmat('#222228',.6),v=24); cyl(2.35,.18,(ox,y+oy,1.22),kmat('#2f7ee8',.5),v=24)
            for a in range(4): B.add((.12,.12,1.2),(ox+1.9*math.cos(a*1.57),y+oy+1.9*math.sin(a*1.57),.6),kmat('#888890',.4))
        elif k==4:  # Waescheleine
            for dy in (-3,3): B.add((.12,.12,2.8),(ox,y+oy+dy,1.4),kmat('#888890',.4))
            B.add((.04,6,.04),(ox,y+oy,2.7),kmat('#f4f4f4',.5))
            for i in range(4): B.add((.06,.9,1.0),(ox,y+oy-2+i*1.3,2.2),kmat(rr.choice(['#ff4fa0','#2ec4f0','#ffd23c','#ffffff']),.7))
        elif k==5:  # Grill
            cyl(.6,.5,(ox,y+oy,1.6),kmat('#222228',.4),v=14)
            for a in range(3): B.add((.08,.08,1.4),(ox+.4*math.cos(a*2.1),y+oy+.4*math.sin(a*2.1),.7),kmat('#222228',.4))
        elif k==6:  # Sandkasten
            for dy in (-1.4,1.4): B.add((3,.25,.4),(ox,y+oy+dy,.2),kmat('#9a6a3a',.8))
            for dx in (-1.4,1.4): B.add((.25,3,.4),(ox+dx,y+oy,.2),kmat('#9a6a3a',.8))
            B.add((2.6,2.6,.15),(ox,y+oy,.2),kmat('#f2dc9a',.9)); B.add((.5,.5,.5),(ox+.5,y+oy+.3,.45),kmat('#e0303a',.5))
    B.build('yard')


HILLS=[]
TREE_PROTOS=[]
def tree_protos():
    """4 Musterbaeume als Sammlung -> viele schnelle Kopien"""
    if TREE_PROTOS: return TREE_PROTOS
    for i,(shape,cols) in enumerate((('rund',('#5fca3a','#48b02e')),('rund',('#4fb53a','#3e9a2c')),('tanne',('#2f8a3a','#256f30')),('rund',('#7ad24a','#5fb83a')))):
        c=bpy.data.collections.new(f'baum{i}'); before=set(bpy.data.objects)
        bark=kmat('#6a4228',.9); g1=kmat(cols[0],.8); g2=kmat(cols[1],.8)
        if shape=='tanne':
            cyl(.35,2.0,(0,0,1.0),bark,v=6)
            for k,(r,z) in enumerate(((2.2,2.6),(1.7,4.2),(1.1,5.6))):
                bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=r,depth=2.4,location=(0,0,z)); o=bpy.context.object; o.data.materials.append(g1 if k%2 else g2); bpy.ops.object.shade_flat()
        else:
            cyl(.3,3.6,(0,0,1.8),bark,v=6)
            for k in range(4): lp_blob((random.uniform(-.9,.9),random.uniform(-.9,.9),4.2+random.uniform(0,1.6)),random.uniform(1.2,1.7),g1 if k%3 else g2)
        for o in set(bpy.data.objects)-before:
            for uc in list(o.users_collection): uc.objects.unlink(o)
            c.objects.link(o); o.location.x+=0
        TREE_PROTOS.append(c)
    return TREE_PROTOS
def tree_inst(x,y,z=0,sc=1.0):
    e=bpy.data.objects.new('bauminst',None); e.instance_type='COLLECTION'; e.instance_collection=random.choice(tree_protos())
    bpy.context.collection.objects.link(e); e.location=(x,y,z); e.scale=(sc,sc,sc); e.rotation_euler=(0,0,random.uniform(0,6)); return e
def hill_z(x,y):
    z=0
    for (hx,hy,rx,ry,h) in HILLS:
        d=((x-hx)/rx)**2+((y-hy)/ry)**2
        if d<1: z=max(z,h*math.sqrt(1-d)-h*.35)
    return z
def lp_hill(x,y,rx,ry,h,col):
    HILLS.append((x,y,rx,ry,h))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=(x,y,-h*.35)); o=bpy.context.object
    o.scale=(rx,ry,h); o.data.materials.append(col); bpy.ops.object.shade_flat(); o.visible_shadow=False; return o
def landscape(y_end=260):
    """Hintergrund wie im Vorbild: Huegelreihen, Waldstuecke, Felder, Berge, Dunst"""
    rr=random.Random(77)
    # Felder zwischen Stadt und Huegeln
    B=Batch(); fc=['#e8c64a','#9ad04a','#7cc23a','#b88a4a','#c8d850','#5fb83a']
    for i in range(-6,7):
        for j in range(3):
            if abs(i)<1: continue
            fx=i*42+rr.uniform(-6,6); fy=y_end+40+j*46+rr.uniform(-6,6); col=kmat(rr.choice(fc),.9)
            B.add((40,44,.3),(fx,fy,.1),col)
            for r_ in range(6): B.add((40,.8,.35),(fx,fy-20+r_*8,.3),kmat('#6aa832',.9))
    B.build('fields')
    # Huegelreihen: vorne satt gruen, hinten heller (Dunst)
    rows=[(y_end+190,'#56b832',40,70,(70,110)),(y_end+330,'#6cc246',55,95,(95,150)),(y_end+520,'#8fd068',70,120,(120,190))]
    for yr,col,hmin,hmax,rxr in rows:
        x=-700
        while x<700:
            rx=rr.uniform(*rxr); lp_hill(x,yr+rr.uniform(-30,30),rx,rr.uniform(60,90),rr.uniform(hmin,hmax),kmat(col,.95)); x+=rx*1.1
    # viele Baeume: Waldstuecke, Baumreihen an den Feldern, verstreut auf Huegeln
    for c in range(26):
        cx=rr.uniform(-520,520); cy=y_end+rr.uniform(150,560)
        for t in range(rr.randint(10,22)):
            x=cx+rr.uniform(-35,35); y=cy+rr.uniform(-22,22); tree_inst(x,y,hill_z(x,y)-.5,rr.uniform(2.4,3.6))
    for j in range(4):
        fy=y_end+18+j*46
        for x in range(-280,281,9):
            if abs(x)<30: continue
            tree_inst(x+rr.uniform(-2,2),fy+rr.uniform(-1.5,1.5),0,rr.uniform(1.8,2.6))
    for t in range(260):
        x=rr.uniform(-650,650); y=y_end+rr.uniform(140,700); tree_inst(x,y,hill_z(x,y)-.5,rr.uniform(2.2,3.8))
    for s_ in (-1,1):  # Baumreihe hinter den Haeusern
        for yy in range(-60,int(y_end),7): tree_inst(s_*rr.uniform(48,60),yy+rr.uniform(-2,2),0,rr.uniform(1.6,2.4))
    # Berge ganz hinten mit Schnee
    for m in range(9):
        mx=-800+m*200+rr.uniform(-40,40); my=y_end+900+rr.uniform(-80,80); mh=rr.uniform(220,360)
        bpy.ops.mesh.primitive_cone_add(vertices=7,radius1=rr.uniform(180,260),depth=mh,location=(mx,my,mh/2-20)); o=bpy.context.object
        o.data.materials.append(kmat('#8aa6d8',.9)); bpy.ops.object.shade_flat(); o.visible_shadow=False
        bpy.ops.mesh.primitive_cone_add(vertices=7,radius1=o.dimensions.x*.17,depth=mh*.2,location=(mx,my,mh-20-mh*.1+1)); c2=bpy.context.object
        c2.data.materials.append(kmat('#ffffff',.8,emit=.4)); bpy.ops.object.shade_flat(); c2.rotation_euler=o.rotation_euler; c2.visible_shadow=False

def sunny_town(y0=-60,y1=260,cross=(),kind='day'):
    ground(col='#5cc83a'); sky(kind); sunny_road(y0,y1,cross=(90,170))
    if kind=='night':
        for s_ in (-1,1):
            for yy in range(y0+10,y1,15): lamp(s_*(SUNNY_ROAD+4.5),yy+(7 if s_>0 else 0))
    houses=[]
    for s_ in (-1,1):
        yy=y0+6; k=0
        while yy<y1:
            HS=1.65; hx=s_*(SUNNY_ROAD+12+5*HS+3.5); houses.append(yy)
            pastel_house(hx,yy,R(90) if s_<0 else R(-90),seed=int(yy*7+s_*3),sc=HS)
            # Steinweg zur Tuer
            xa=SUNNY_ROAD+5.0; xb=hx*s_-11.5*HS/1.65; Lp=xb-xa
            box((Lp,2.6,.12),(s_*(xa+Lp/2),yy,.12),cobble('#d6cbbb',3.0),bev=.03)
            for e in (-1.4,1.4): box((Lp,.25,.18),(s_*(xa+Lp/2),yy+e,.14),kmat('#a89c8c',.8),bev=.03)
            for e in (-1.7,1.7): box((.35,.35,2.0),(s_*(SUNNY_ROAD+11.8),yy+e,1.0),kmat('#ffffff',.5),bev=.05); ico(.28,(s_*(SUNNY_ROAD+11.8),yy+e,2.15),kmat('#ffffff',.5))
            # Briefkasten am Gehweg
            mb=s_*(SUNNY_ROAD+11.2); cyl(.12,2.4,(mb,yy+2.6,1.2),kmat('#6a4428',.8),v=8); box((.9,1.3,.8),(mb,yy+2.6,2.6),kmat(random.choice(['#e0303a','#2f7ee8','#2a9a5a']),.5),bev=.15)
            # Blumenbeet vor dem Haus
            for f in range(7): place('nat',random.choice(['flower_redA','flower_yellowA','flower_purpleA','flower_redB','flower_yellowB']),(s_*(SUNNY_ROAD+19+random.uniform(0,2.5)),yy+random.uniform(-8,8),0),random.uniform(0,6),s=.32)
            # Baum oder Buesche im Vorgarten
            if k%2==0: lp_tree(s_*(SUNNY_ROAD+8.5),yy+8,1.35,seed=int(yy*3+s_))
            else: lp_bush(s_*(SUNNY_ROAD+8),yy+7,1.4); lp_bush(s_*(SUNNY_ROAD+9.5),yy+9,1.1)
            # Muelltonnen / Fahrrad
            if k%3==0:
                for t in (0,1.3): box((1.0,1.0,1.6),(s_*(SUNNY_ROAD+13),yy-4+t,.8),kmat(random.choice(['#2a6a3a','#3a4a8a','#5a5a60']),.6),bev=.12)
            # Laterne am Gehweg (auch tagsueber)
            if k%2==1:
                lx=s_*(SUNNY_ROAD+1.4); cyl(.18,9,(lx,yy,4.5),kmat('#3a3c46',.4),v=10); box((1.0,1.0,1.2),(lx,yy,9.4),kmat('#3a3c46',.4),bev=.1); box((.7,.7,.8),(lx,yy,9.3),kmat('#fff4c8',.3,emit=1.5),bev=.05)
            yy+=24; k+=1
        fx=s_*(SUNNY_ROAD+11.8); Bf=Batch(); wf=kmat('#ffffff',.5)
        for yy in range(int(y0),int(y1)):
            if any(abs(yy+.5-h)<1.6 for h in houses): continue
            Bf.add((.15,.3,1.6),(fx,yy+.5,.8),wf); Bf.add((.1,1.0,.16),(fx,yy+.5,1.15),wf); Bf.add((.1,1.0,.16),(fx,yy+.5,.5),wf)
        Bf.build('fence')
    street_life(y0,y1)
    for s_ in (-1,1):
        for h in houses[::2] if s_<0 else houses[1::2]: yard_life(s_*(SUNNY_ROAD+16.5),h+12,s_,int(h*5+s_))
    for k in range(7):   # Autos FAHREN (rechts: +Y, links: -Y)
        lane=random.choice((-4,4)); cy=random.uniform(y0+10,y1-10)
        c_=place('car',random.choice(CARS),(lane,cy,0),R(180) if lane>0 else 0,s=.8)
        if kind!='night' or k<3: MOVERS.append((c_,c_.location.copy(),Vector((0,(1 if lane>0 else -1)*random.uniform(7,11),0))))
    for k in range(16):  # Fussgaenger laufen auf dem Gehweg hin und her
        sd=random.choice((-1,1)); d_=random.choice((-1,1)); wy=random.uniform(y0+15,min(y1-10,140))
        if kperson((sd*(SUNNY_ROAD+2.8+random.uniform(-1,1)),wy,.4),0 if d_<0 else R(180),mode='go'): PEOPLE[-1]['speed']=random.uniform(2.0,3.2)
    landscape(y1)
    for k in range(22):
        cx,cy,cz=random.uniform(-300,300),random.uniform(150,500),random.uniform(90,150)
        for j in range(5): lp_blob((cx+random.uniform(-12,12),cy+random.uniform(-4,4),cz+random.uniform(-3,3)),random.uniform(6,11),cloudmat())
    for o in bpy.data.objects:
        if o.type=='MESH' and o.location.z>60: o.visible_shadow=False

# ---------- KEVIN (feste Hauptfigur) ----------
KEVIN_LOOKS={
 'a':dict(shirt=('s_kevin_a.png','#ff8c28'),pants='#2a3a6a',hair='#5a3418',skin='#ffe0bd'),
 'b':dict(shirt=('s_kevin_b.png','#3cbe5a'),pants='#3a5a9a',hair='#e8b040',skin='#f2c08e'),
 'c':dict(shirt=('s_kevin_c.png','#8250e6'),pants='#2a2a30',hair='#1a1410',skin='#c98a5a'),
}
KEVIN_LOOK=os.environ.get('KEVIN','a')
def kevin(loc,rotz=0,look=None,**kw):
    L=dict(KEVIN_LOOKS[look or KEVIN_LOOK]); L.update(kw); L.setdefault('tag','held'); lk=look or KEVIN_LOOK
    if lk=='a': L['hat']='bald'
    p=person(loc,rotz,**L); hd=PEOPLE[-1]['hd']
    if lk=='a':  # rote Cap verkehrt herum
        box((1.36,1.26,.55),(0,.02,1.18),kmat('#e0303a',.5),bev=.18,parent=hd); box((1.1,.7,.1),(0,.9,1.0),kmat('#e0303a',.5),bev=.04,parent=hd)
        for sx in (-.66,.66): box((.12,.5,.45),(sx,.1,.75),kmat('#5a3418',.7),bev=.05,parent=hd)
        box((.5,.12,.2),(0,-.6,1.28),kmat('#ffffff',.5),bev=.03,parent=hd)
    elif lk=='c':  # Kopfhoerer um den Hals
        for sx in (-.75,.75): box((.35,.5,.5),(sx,-.15,-.25),kmat('#222230',.4),bev=.1,parent=hd)
        box((1.7,.25,.2),(0,-.15,.05),kmat('#222230',.4),bev=.05,parent=hd)
    return p
# ---------- STORY K: Das Huss-Haus ----------
MAX=dict(shirt=SH[0],hair='#3a2214',skin='#f2c08e',tag='held')
_KM={}
def kmat(col,r=.6,emit=0):
    k=(col,r,emit)
    if k not in _KM: _KM[k]=mat(col,r,emit=emit)
    return _KM[k]
import bmesh
class Batch:
    """viele Kästen als EIN Objekt (viel schneller als einzelne Objekte)"""
    def __init__(s): s.items=[]
    def add(s,size,loc,m,rot=None): s.items.append((size,loc,m,rot))
    def build(s,name='batch'):
        if not s.items: return None
        mats=[]; bm=bmesh.new()
        for size,loc,m,rot in s.items:
            if m not in mats: mats.append(m)
            mi=mats.index(m); M=Matrix.LocRotScale(Vector(loc),Euler(rot).to_quaternion() if rot else None,Vector(size))
            r=bmesh.ops.create_cube(bm,size=1.0,matrix=M)
            for f in {f for v in r['verts'] for f in v.link_faces}: f.material_index=mi
        me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
        for m in mats: me.materials.append(m)
        o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
        if name in ('house','tower','fence','trunk'):
            m=o.modifiers.new('rund','BEVEL'); m.width=.09 if name!='fence' else .04; m.segments=2; m.limit_method='ANGLE'
            me.shade_smooth() if hasattr(me,'shade_smooth') else None
            try: o.modifiers.new('normals','WEIGHTED_NORMAL').keep_sharp=True
            except Exception: pass
        return o
def tower(x,y,n,col,lean=0.0,seed=1,face=0):
    """wackeliger Huss-Turm: n Stockwerke, jedes leicht versetzt (ein einziges Objekt)"""
    rr=random.Random(seed); w=9.0; win=kmat('#ffcf7a',.3,emit=3.5); dk=kmat('#3a3040',.6); body=kmat(col,.65); trim=kmat('#f4ece0',.6)
    if MOOD=='sunny': return tower_sunny(x,y,n,lean,seed)
    B=Batch()
    for k in range(n):
        t=k/max(1,n-1); dx=rr.uniform(-.35,.35)+lean*t*t*n*.18; dy=rr.uniform(-.35,.35); z=k*4
        B.add((w,w,3.7),(x+dx,y+dy,z+1.85),body); B.add((w+.3,w+.3,.3),(x+dx,y+dy,z+3.8),trim)
        lit=rr.random()<.75
        for sx,sy,sz in ((0,-1,(w*.7,.2,1.5)),(0,1,(w*.7,.2,1.5)),(-1,0,(.2,w*.7,1.5)),(1,0,(.2,w*.7,1.5))):
            B.add(sz,(x+dx+sx*w/2,y+dy+sy*w/2,z+2.1),win if (lit or rr.random()<.3) else dk)
    B.add((w+1.2,w+1.2,.6),(x+lean*n*.18,y,n*4+.3),kmat('#c84a3a',.5))
    if rr.random()<.45:  # Neon an den Ecken
        neo=kmat(rr.choice(['#ff2d9a','#2de8ff','#ffe62d','#9a5cff']),.3,emit=9)
        for k in range(0,n,2):
            t=k/max(1,n-1); dx=lean*t*t*n*.18
            for cx,cy in ((-1,-1),(1,-1),(-1,1),(1,1)): B.add((.35,.35,8),(x+dx+cx*(w/2+.15),y+cy*(w/2+.15),k*4+4),neo)
    B.build('tower')
    return n*4
def clear_near(pts,r=7):
    """räumt Deko (Bänke, Schirme, Bäume, Passanten ...) rund um Kamera und Figuren weg"""
    keep={'tower','rain','hut'}
    ks=bpy.data.collections.get('kstash'); ks=set(ks.all_objects) if ks else set()
    for o in list(bpy.data.objects):
        try:
            if o.parent is not None or o.type in ('CAMERA','LIGHT') or o.name.split('.')[0] in keep or o in ks: continue
        except ReferenceError: continue
        if o.instance_type=='COLLECTION' and o.instance_collection and o.instance_collection.name.startswith('roadroad'): continue
        if o.location.z>30: continue
        for (x,y) in pts:
            if (o.location.x-x)**2+(o.location.y-y)**2<r*r and o.dimensions.length<60:
                for c in list(o.children_recursive): bpy.data.objects.remove(c)
                bpy.data.objects.remove(o); break
def tower_sunny(x,y,n,lean=0.0,seed=1):
    """Huss-Turm aus gestapelten Pastell-Haeusern (Holzbretter, weisse Fenster, bunte Laeden)"""
    rr=random.Random(seed); w=9.0; B=Batch(); trim=kmat('#ffffff',.5); glass=kmat('#8fd0ff',.15)
    for k in range(n):
        t=k/max(1,n-1); dx=rr.uniform(-.4,.4)+lean*t*t*n*.18; dy=rr.uniform(-.4,.4); z=k*4
        wall=siding(rr.choice(PASTEL)); sh=kmat(rr.choice(SHUT),.5)
        B.add((w,w,3.7),(x+dx,y+dy,z+1.85),wall); B.add((w+.35,w+.35,.3),(x+dx,y+dy,z+3.8),trim)
        for sx,sy,rot in ((0,-1,0),(0,1,0),(-1,0,1),(1,0,1)):
            for o in (-2.2,2.2):
                cx=x+dx+(o if not rot else sx*w/2); cy=y+dy+(sy*w/2 if not rot else o)
                B.add((1.6,.25,1.8) if not rot else (.25,1.6,1.8),(cx,cy,z+2.0),trim); B.add((1.25,.3,1.45) if not rot else (.3,1.25,1.45),(cx,cy,z+2.0),glass)
                if rr.random()<.7:
                    for so in (-1.1,1.1): B.add((.5,.2,1.8) if not rot else (.2,.5,1.8),(cx+(so if not rot else 0),cy+(0 if not rot else so),z+2.0),sh)
    rc=kmat(rr.choice(ROOFC),.6); s_=w*.8; B.add((w+1.2,s_,s_),(x+lean*n*.18,y,n*4),rc,(R(45),0,0))
    B.build('tower'); return n*4
def hut(x,y,extra=0,rotz=0):
    """Gartenhütte von Max (extra=1: ein Stockwerk mehr)"""
    r=empty((x,y,0),(0,0,rotz)); r.name='hut'; wood=kmat('#a0703c',.8); dark=kmat('#5a3a1e',.7); h=4.5
    box((7,6,h),(0,0,h/2),wood,bev=.1,parent=r)
    for k in range(6): box((7.05,.08,.12),(0,-3.02,.6+k*.7),dark,bev=0,parent=r)
    if extra:
        box((7.4,6.4,4),(0,0,h+2),kmat('#e8c070',.7),bev=.12,parent=r)
        for sx in (-1.8,1.8): box((1.6,.2,1.4),(sx,-3.25,h+2.2),kmat('#ffcf7a',.3,emit=4),bev=.03,parent=r)
        h+=4
    for s in (-1,1): box((7.8,4.2,.35),(0,s*1.55,h+1.0),kmat('#7a3a2a',.6),bev=.05,rot=(R(-s*35),0,0),parent=r)
    box((1.8,.2,3.2),(1.6,-3.05,1.6),dark,bev=.03,parent=r); box((1.4,.2,1.2),(-1.8,-3.05,2.8),kmat('#ffcf7a',.3,emit=3),bev=.03,parent=r)
    return r
def rain(cx,cy,n=350,r=30,z=30):
    B=Batch(); m=kmat('#cfe0ff',.2,emit=.8)
    for _ in range(n): B.add((.06,.06,2.2),(cx+random.uniform(-r,r),cy+random.uniform(-r,r),random.uniform(0,z)),m,(R(8),R(4),0))
    B.build('rain')
def confetti(cx,cy,z0=2,z1=22,n=700,r=14):
    B=Batch(); ms=[kmat(c,.4,emit=.6) for c in ('#ff2d9a','#2de8ff','#ffe62d','#7ad06a','#ff8a2d','#ffffff')]
    for _ in range(n): B.add((.45,.3,.03),(cx+random.uniform(-r,r),cy+random.uniform(-r,r),random.uniform(z0,z1)),random.choice(ms),(random.uniform(0,6),random.uniform(0,6),random.uniform(0,6)))
    B.build('confetti')
def ledwall(x,y,z,rotz,img='k_ranking.png',w=16,h=22.4):
    r=empty((x,y,z),(0,0,rotz)); box((w+1.4,1.2,h+1.4),(0,.6,0),kmat('#111118',.4),bev=.2,parent=r)
    box((w+1.6,1.0,.5),(0,.5,h/2+.8),kmat('#ff2d9a',.3,emit=10),bev=.1,parent=r); box((w+1.6,1.0,.5),(0,.5,-h/2-.8),kmat('#2de8ff',.3,emit=10),bev=.1,parent=r)
    plane((w,h),(0,-.05,0),(R(90),0,0),imat(img,emit_self=2.2),parent=r); return r
def town_k(lean=0.0,hut_extra=0,skip_hut=False):
    rr=random.Random(7)
    ground(col='#79c84f' if MOOD=='sunny' else '#6cae4a'); road_y(0,-60,330)
    if MOOD=='sunny':
        for s_ in (-1,1):
            Bf=Batch(); wf=kmat('#ffffff',.5)
            for yy in range(-60,330,1): Bf.add((.15,.35,1.8),(s_*(ROADW/2+9),yy+.5,.9),wf)
            Bf.add((.12,390,.2),(s_*(ROADW/2+9),135,1.25),wf); Bf.build('fence')
            for yy in range(-50,320,14):
                round_tree(s_*(ROADW/2+12.5),yy,.8,seed=int(yy*3+s_))
                for f in range(2): place('nat',random.choice(['flower_redA','flower_yellowA','flower_purpleA','plant_bush']),(s_*(ROADW/2+10.5),yy+random.uniform(3,10),0),random.uniform(0,6),s=.3)
        street_details(0,-60,330)
        hills(); clouds(160,n=26,spread=420,center=(0,250))
        for o in bpy.data.objects:
            if o.type=='MESH' and o.location.z>120: o.visible_shadow=False
    else: street_details(0,-60,330)
    cols=['#e8584a','#f2a33a','#5ab4e8','#7ad06a','#b07ae8','#f28ab8','#4ac8c0','#e87a5a']
    for s in (-1,1):
        y=-40
        while y<320:
            if not (s<0 and 50<y<80):
                n=rr.randint(14,62); tower(s*27,y,n,rr.choice(cols),lean=lean*rr.uniform(-1,1),seed=int(y*3+s))
            y+=18
    if not skip_hut: hut(-27,64,hut_extra,R(-90))
    if not lean and MOOD!='sunny': ledwall(21.6,118,40,R(-90))
if SHOT=='K1':  # Hook: Straße voller Huss-Türme, Kamera schaut hoch
    sky('day'); town_k(); cam((5,-24,3),(0,70,62),lens=18,fst=12)
elif SHOT=='K2':  # Bäcker vor seinem 40-Stock-Turm
    sky('day'); town_k(); clear_near([(17,37),(10,34),(3,31)],7); billboard('k_baecker.png',(21.9,40,7.5),(9,2.7),R(-90),emit=.8); billboard('k_40.png',(21.9,36,13.5),(5,3.3),R(-90),emit=.9)
    p=person((17,37,.3),R(-110),shirt=('s_baecker.png','#f4f4f0'),hat='bald',face='froh',arm=(-90,0),mode='talk',hold_obj=lambda a: place('food','loaf-baguette',(0,-.4,-2.0),R(90),s=.45,parent=a))
    cyl(.62,1.3,(0,0,1.85),kmat('#ffffff',.6),parent=PEOPLE[-1]['hd'])
    cam((9,30,4.2),(20,38,9),lens=22,fst=5)
elif SHOT=='K3':  # Postbote husst durch den Regen, Turm mit Aufzug
    sky('day'); town_k(); clear_near([(16,72),(11,68),(7,65)],7); hh=34*4
    box((3.2,3.2,150),(20.6,78,75),kmat('#bfe8ff',.05,emit=.3),bev=.1); box((3,3,4),(20.6,78,58),kmat('#ffe0a0',.3,emit=4),bev=.1)
    person((16,72,.3),R(-110),shirt=SH[2],hat='cap',face='froh',arm=(-90,-90),mode='walk',hold_obj=lambda a: box((1.6,1.2,1.2),(.75,-.6,-2.2),kmat('#c89a5a',.7),bev=.05,parent=a))
    rain(14,74,400,18,28); cam((9,65,4.2),(18,76,10),lens=22,fst=5)
elif SHOT=='K4':  # Oma wohnt über den Wolken
    sky('day'); ground(col='#6cae4a'); top=tower(0,0,75,'#b07ae8',seed=3)
    for i,(x,y,n) in enumerate(((-40,40,58),(45,30,62),(-30,-60,52),(60,-40,55))): tower(x,y,n,random.choice(['#e8584a','#5ab4e8','#f2a33a','#7ad06a']),seed=10+i)
    clouds(190,n=26,spread=200)
    oma((0,-1,top+.6),R(-5),face='lachen',arm=(0,-160),mode='wave')
    cam((10,-26,top+10),(0,0,top-4),lens=26,fst=6)
elif SHOT=='K5':  # Max in der Gartenhütte zwischen den Türmen
    sky('day'); town_k(); clear_near([(-21,62),(-14,58),(-9,55)],8)
    kevin((-22.4,63,.3),R(80),face='froh',arm=(-10,-10))
    cam((-11,57,4.2),(-24,64.5,6),lens=24,fst=5)
elif SHOT=='K6':  # Brief vom Bürgermeister
    sky('day'); town_k(); clear_near([(-20,64),(-14,62)],7)
    kevin((-22,64,.3),R(85),face='schock',arm=(-80,-80))
    plane((2.0,2.6),(-20.2,61.4,3.6),(R(90),0,R(100)),imat('k_brief.png',emit_self=.5))
    person((-12,76,.3),R(160),shirt=SH[3],pants='#1e2030',hat='top',face='fies',skin='#ffe8d0',mustache=True,mode='walk')
    cam((-12.5,61.5,4.8),(-20.8,63.6,4.2),lens=28,fst=3)
elif SHOT=='K7':  # Follow-Aufruf: Max schaut an den Türmen hoch
    sky('day'); town_k(); kevin((-19,62,.3),R(-70),face='boese')
    cam((-23,58,3),(10,74,70),lens=18,fst=10)
elif SHOT=='K8':  # Huss 1: Rasen mähen
    sky('day'); town_k(); clear_near([(-17,94),(-10,84),(-14,90)],7)
    for k in range(8): box((3,26,.12),(-14-k*3,96,.62),kmat('#5aa83a' if k%2 else '#7ac85a',.85),bev=0)
    kevin((-17,94,.3),R(175),face='froh',arm=(-50,-50),mode='walk')
    m=empty((-17,91.2,.3)); box((2.4,1.6,1.0),(0,0,.8),kmat('#e8402a',.4),bev=.15,parent=m); [cyl(.35,.3,(sx,sy,.35),kmat('#222222',.5),rot=(0,R(90),0),parent=m) for sx in (-1.2,1.2) for sy in (-.6,.6)]
    for k in range(14): box((.12,.4,.05),(-17+random.uniform(-2,2),90+random.uniform(-2,1),random.uniform(.8,2.2)),kmat('#7ac85a',.8),bev=0,rot=(random.uniform(0,3),0,random.uniform(0,3)))
    cam((-10,84,4.5),(-18,94,3),lens=26,fst=3.5)
elif SHOT=='K9':  # Huss 2: Hunde ausführen
    sky('day'); town_k(); clear_near([(-12,114),(-6,104),(-9,110)],7); kevin((-12,118,.3),R(178),face='lachen',arm=(-60,0),mode='walk')
    for i,(dx,col) in enumerate(((-2.5,'#c8925a'),(0,'#f2f2f2'),(2.5,'#5a4a3a'))):
        dog((-12+dx,112-i*.6,.3),R(180),col=col,s=.8); rope((-13.4,116.3,2.4),(-12+dx,110.3-i*.6,1.9),'#d83a3a')
    cam((-6,104,4.5),(-12,116,3),lens=26,fst=4)
elif SHOT=='K10':  # Huss 3: Omas Einkäufe in den 100. Stock
    sky('day'); town_k(); clear_near([(-17,141),(-10,136),(-4,132)],7); billboard('k_100.png',(-22.1,146,13),(5,3.3),R(90),emit=.9)
    kevin((-17,141,.3),R(110),face='angst',arm=(-80,-80),mode='walk')
    for k in range(5): place('fur','cardboardBoxClosed',(-15.6,141,2.6+k*1.05),random.uniform(-.2,.2),s=.9)
    cam((-4,132,4),(-22,146,40),lens=20,fst=8)
elif SHOT=='K11':  # Sonntag: genau ein Stockwerk, alle lachen
    sky('day'); town_k(hut_extra=1); clear_near([(-12,62),(-6,56),(-3,50)],9)
    crowd(14,(-16,-6),(54,72),rot=(60,120),faces=['lachen','lachen','froh'])
    kevin((-22.5,63,.3),R(80),face='traurig')
    cam((-3,50,6),(-25,65,7),lens=22,fst=6)
elif SHOT=='K12':  # Der Sturm: Türme wackeln
    sky('night'); town_k(lean=1.0); rain(0,30,700,30,40)
    crowd(12,(-6,6),(10,30),rot=(-200,-160),faces=['angst','schock'],mode='walk')
    area((0,60,140),(0,60,0),60000,40,(.7,.8,1))
    cam((4,-14,6),(0,80,55),lens=18,fst=12)
elif SHOT=='K13':  # Alle vor meiner Tür – Wer hier wohnen will, muss hussen
    sky('day'); town_k(hut_extra=1); clear_near([(-14,64),(-10,57),(-22,58),(-22,66)],9)
    kevin((-22.6,63.6,.3),R(80),face='fies',arm=(-30,-30))
    crowd(16,(-21,-9),(68,80),rot=(150,220),faces=['angst','sorge','schock','staunen'])
    oma((-17,67,.3),R(150),face='staunen'); confetti(-16,64,3,20,800,10)
    cam((-10,57,5.5),(-24,65,5.5),lens=24,fst=4)


if SHOT=='KV':  # Kevin-Varianten nebeneinander
    sunny_town(); clear_near([(-14,30),(-10,24),(-6,20)],10)
    kevin((-13.5,30,.3),R(-8),face='froh',arm=(-10,-150),mode='wave')
    cam((-12.5,20,4.6),(-13.5,30,3.4),lens=34,fst=3)
elif SHOT=='PF':  # Profilbild
    sunny_town(); clear_near([(-14,30),(-12,24),(-12,20)],10)
    kevin((-13.5,30,.3),R(-8),face='lachen',arm=(-10,-155),mode='wave'); confetti(-13.5,30,6,14,250,7)
    cam((-12.9,22.5,5.3),(-13.5,30,4.6),lens=32,fst=2.2)
elif SHOT=='S3':  # Test: Wege zu den Haustueren
    sunny_town(); cam((-4,20,7),(-22,40,3),lens=24,fst=12)
elif SHOT=='S1':  # Test: Straßenblick wie im Vorbild
    sunny_town(); kevin((-14,30,.3),R(20),face='froh',arm=(-20,-150),mode='wave')
    cam((-9,16,5),(-16,34,6),lens=26,fst=5)
elif SHOT=='S2':  # Test: Drohne über der Straße
    sunny_town(); crowd(10,(-6,6),(20,120),rot=(-180,180),faces=['froh','lachen'])
    cam((0,-40,60),(0,90,0),lens=24,fst=20)


# ---------- STORY L: Schlafen kostet Geld ----------
MAYOR=dict(shirt=SH[3],pants='#1e2030',hat='top',skin='#ffe8d0',mustache=False,tag='mayor')
def lying(p,z=1.6):  # Person liegt auf dem Ruecken
    p.rotation_euler=(R(-90),0,p.rotation_euler.z); p.location.z=z
def gold_bed(x,y,rotz=0,s=1.0):
    r=empty((x,y,0),(0,0,rotz)); r.scale=(s,s,s); g=kmat('#f2c230',.25); 
    box((7,11,1.2),(0,0,1.2),g,bev=.2,parent=r); box((6.6,10.4,1.0),(0,0,2.2),kmat('#ffffff',.6),bev=.3,parent=r)
    box((7.4,1,5),(0,5.6,3),g,bev=.3,parent=r); box((7.4,1,3),(0,-5.6,2),g,bev=.3,parent=r)
    box((5,2,.8),(0,4,3),kmat('#ffffff',.6),bev=.35,parent=r); box((6.8,6.5,.6),(0,-1.2,2.9),kmat('#c8203a',.6),bev=.25,parent=r)
    for cx in (-3.5,3.5): ico(.6,(cx,5.6,5.8),g,parent=r)
    return r
def zzz(loc,s=3): plane((s,s),loc,(R(90),0,0),imat('l_zzz.png',alpha=True,emit_self=.6))
def moneybag(x,y,s=1):
    o=ico(1.3*s,(x,y,1.2*s),kmat('#b08850',.8)); o.scale=(1,1,.9); cyl(.35*s,.8*s,(x,y,2.5*s),kmat('#b08850',.8)); box((1.2*s,.1,1.2*s),(x,y-1.3*s,1.3*s),kmat('#2a8a3a',.5),bev=.05)
def coin_pile(x,y,r=6,n=900,h=7):
    base=cyl(.6,.15,(x,y,-50),kmat('#ffc828',.25),v=16)
    for _ in range(n):
        a=random.uniform(0,6.28); d=random.uniform(0,1)**.7*r; z=max(0,h*(1-d/r))*random.uniform(.7,1)
        o=base.copy(); bpy.context.collection.objects.link(o); o.location=(x+d*math.cos(a),y+d*math.sin(a),z+.1); o.rotation_euler=(random.uniform(-.8,.8),random.uniform(-.8,.8),0)
def alarm_clock(x,y,s=1):
    """klassischer Doppelglocken-Wecker (rund, rot, weisses Zifferblatt mit Zeigern)"""
    r=empty((x,y,0)); red=kmat('#e8303a',.3); gold=kmat('#f2c230',.2); blk=kmat('#1a1a1e',.4)
    cyl(3*s,1.8*s,(0,0,4.2*s),red,rot=(R(90),0,0),parent=r)
    cyl(3.15*s,.3*s,(0,-.95*s,4.2*s),gold,rot=(R(90),0,0),parent=r)
    cyl(2.6*s,.12*s,(0,-1.1*s,4.2*s),kmat('#fbfbf4',.4,emit=.25),rot=(R(90),0,0),parent=r)
    for k in range(12):
        a_=R(k*30); L=.5 if k%3==0 else .25
        box((.16*s,.05*s,L*s),(math.sin(a_)*2.25*s,-1.18*s,4.2*s+math.cos(a_)*2.25*s),blk,bev=0,rot=(0,a_,0),parent=r)
    box((.22*s,.06*s,1.4*s),(.45*s,-1.22*s,4.2*s+.55*s),blk,bev=.02,rot=(0,R(40),0),parent=r)
    box((.18*s,.06*s,2.0*s),(-.3*s,-1.24*s,4.2*s+.95*s),blk,bev=.02,rot=(0,R(-20),0),parent=r)
    cyl(.22*s,.1*s,(0,-1.25*s,4.2*s),blk,rot=(R(90),0,0),parent=r)
    for sx in (-1,1):
        b_=ico(1.15*s,(sx*1.75*s,0,7.0*s),gold,parent=r); b_.scale=(1,1,.75); b_.rotation_euler=(0,R(-28*sx),0)
        box((.35*s,.35*s,1.6*s),(sx*1.9*s,0,1.1*s),blk,bev=.08,rot=(0,R(18*sx),0),parent=r)
    box((.2*s,.2*s,1.5*s),(0,0,7.4*s),blk,bev=.05,parent=r); ico(.35*s,(0,0,8.2*s),gold,parent=r)
    return r
if SHOT=='L1':  # Hook: Schild 1 Stunde Schlaf = 1 Euro
    sunny_town(); billboard('l_schild.png',(0,60,13),(16,9),0,emit=1.0)
    for x in (-6,6): cyl(.4,10,(x,60.8,5),kmat('#444450',.4))
    crowd(8,(-9,9),(40,50),rot=(150,210),faces=['staunen','schock'])
    cam((3,24,5),(0,60,11),lens=26,fst=8)
elif SHOT=='L2':  # Buergermeister schlaeft 12 Stunden, reich
    sunny_town(); clear_near([(-16.2,54),(-8,44),(-5,40)],8); gold_bed(-16.2,51,0,.72)
    p=person((-16.2,50.2,0),0,**MAYOR,face='fx_ruhig_b.png'); lying(p,2.7)
    for k in range(5): moneybag(-11.5,44+k*2.0,.8)
    zzz((-14.5,55,7),3.5); cam((-3,38,10),(-15,52,2.5),lens=28,fst=6)
elif SHOT=='L3':  # Baecker mit Augenringen
    sunny_town(); clear_near([(17,37),(12,34),(8,31)],8)
    person((17,37,.3),R(-52),shirt=('s_baecker.png','#f4f4f0'),hat='bald',face='f_muede.png',arm=(-90,0),hold_obj=lambda a: place('food','loaf-baguette',(0,-.4,-2.0),R(90),s=.45,parent=a))
    cyl(.62,1.3,(0,0,1.85),kmat('#ffffff',.6),parent=PEOPLE[-1]['hd'])
    cam((10,31.5,5),(18,38,4.6),lens=34,fst=3)
elif SHOT=='L4':  # Oma schlaeft beim Stricken im Schaukelstuhl
    sunny_town(); clear_near([(-16.5,58),(-11,53)],7)
    ch=empty((-16.5,58,0),(0,0,R(48))); wd=kmat('#8a5a34',.7)
    box((2.8,2.6,.35),(0,0,1.55),wd,bev=.08,parent=ch); box((2.8,.35,2.8),(0,1.3,2.9),wd,bev=.08,parent=ch)
    for sx in (-1.3,1.3):
        box((.3,2.4,.3),(sx,0,.15),wd,bev=.08,rot=(R(8),0,0),parent=ch); box((.25,.25,1.4),(sx,-.9,.8),wd,parent=ch); box((.25,.25,1.4),(sx,.9,.8),wd,parent=ch)
        box((.3,2.2,.25),(sx,0,2.3),wd,parent=ch)
    oma((-16.5,58,.1),R(48),face='fx_ruhig_b.png',arm=(-55,-55),legs=(-88,-88))
    ico(.55,(-16.5+math.sin(R(48))*1.4,58-math.cos(R(48))*1.4,2.3),kmat('#e0407a',.7))
    zzz((-15.5,57,7.5),3); area((-11,52,8),(-16.5,58,3),500,4,(1,.95,.85))
    cam((-10.5,51.5,4.6),(-16.5,58,3.0),lens=30,fst=3)
elif SHOT=='L5':  # Kevin: null Euro, bleibt wach
    sunny_town(); clear_near([(-14,30),(-12,24)],10)
    kevin((-14,30,.3),R(-10),face='traurig',arm=(-80,0),hold_obj=lambda a: box((1,.4,.7),(0,-.6,-2.2),kmat('#6a4428',.7),bev=.1,parent=a))
    cam((-12.6,22,4.8),(-14,30,4.2),lens=34,fst=2.5)
elif SHOT=='L6':  # Nacht: Follow-Aufruf
    sunny_town(kind='night'); clear_near([(1,22),(0,26),(4,20),(-4,20)],9); kevin((0,30,.3),R(200),face='staunen')
    area((3,24,8),(0,30,4),1600,5,(1,.85,.6)); cam((2.5,19,4),(0,60,8),lens=24,fst=6)
elif SHOT=='L7':  # Zeitungen austragen
    sunny_town(kind='night'); clear_near([(-9,40),(-2,30),(-5,35)],9); area((-4,34,8),(-8,40,3),900,4,(1,.85,.6))
    kevin((-9,40,.3),R(15),face='froh',arm=(-30,-120),mode='go')
    for k in range(5): box((1.2,.9,.22),(0,-.2,-1.6+k*.24),kmat('#f4f4f0',.6),bev=.04,parent=PEOPLE[-1]['arms'][0])
    cam((-6.5,29,5),(-9,40,4.2),lens=30,fst=4)
elif SHOT=='L8':  # Katze vom Vordach retten - Kevin auf der Leiter
    sunny_town(kind='night'); clear_near([(-18.5,42),(-10,37)],5)
    cat((-21.6,42,6.45),R(90),'#f2a33a')
    ld=empty((-18.3,42,0),(0,R(-14),0)); mt=kmat('#c8ccd4',.3)
    for dy in (-.9,.9): box((.22,.22,7.4),(0,dy,3.7),mt,parent=ld)
    for k in range(7): box((.18,1.8,.18),(0,0,.8+k*1.0),mt,parent=ld)
    kevin((-17.9,42,2.85),R(-90),face='froh',arm=(-160,-150),legs=(0,-25))
    area((-12,38,10),(-19,42,5),1600,5,(1,.88,.7)); area((-21,36,4),(-21.6,42,6.5),300,2,(1,.8,.6))
    cam((-8.5,35.5,6.5),(-19.6,42,5.6),lens=28,fst=5)
elif SHOT=='L9':  # Wecker reparieren
    sunny_town(kind='night'); clear_near([(-14,50),(-10,44)],8); alarm_clock(-16,52,1.2)
    area((-7,42,8),(-11.5,48,3),1200,5,(1,.88,.7)); kevin((-11.5,48,.3),R(60),face='froh',arm=(-90,-30),hold_obj=lambda a: box((.3,.3,1.6),(0,-.3,-2.3),kmat('#9aa0a8',.3),bev=.05,parent=a))
    cam((-6,40,5),(-14,50,5),lens=28,fst=4)
elif SHOT=='L10':  # Schlafrechnung 2000 Euro
    sunny_town(); clear_near([(-14,40),(-11,34)],9)
    person((-15.2,40,.3),R(-10),**MAYOR,face='schock',arm=(-25,-165))
    plane((2.2,2.9),(-12.6,38.9,4.7),(R(90),0,R(-4)),imat('l_rechnung.png',emit_self=.4))
    cam((-13.2,31,4.9),(-13.9,39,4.4),lens=32,fst=2.5)
elif SHOT=='L11':  # Kevin auf dem Muenzberg
    sunny_town(); clear_near([(0,60)],14); coin_pile(0,60,9,1400,8)
    kevin((0,60,8.3),R(-5),face='lachen',arm=(-150,-150),mode='wave'); confetti(0,60,8,24,400,10)
    cam((2,40,7),(0,60,10),lens=28,fst=6)
elif SHOT=='L12':  # Kevin schlaeft, Buergermeister traegt Zeitungen aus
    sunny_town(kind='sunset'); clear_near([(-16.2,54),(-8,44),(-5,48)],8); gold_bed(-16.2,51,0,.72)
    p=kevin((-16.2,50.2,0),0,face='fx_ruhig_b.png'); lying(p,2.7); zzz((-14.5,55,7),3.5)
    p_=person((-5,50,.3),R(180),**MAYOR,face='traurig',mode='go',arm=(-40,0)); PEOPLE[-1]['speed']=2.5
    for k in range(4): box((.9,.6,.3),(-4.6+k*.25,49.4,2.2+k*.32),kmat('#f4f4f0',.6),bev=.05)
    cam((-6.5,41,7.5),(-14.5,51.5,2.4),lens=28,fst=5)
elif SHOT=='KT':  # Test: Lippen + Gesten + Kenney-Figuren
    sunny_town(); clear_near([(-2,40),(4,42)],8)
    kevin((-2,40,.3),R(-15),face='froh')
    kperson((4.5,42,.3),R(30),ch='q',talk=True); kperson((8,45,.3),R(20),ch='e')
    cam((1.5,27,5.2),(2,41.5,4.4),lens=30,fst=3)

if SHOT[0] in 'GHI': tex_handler()
render(OUT,samples=int(os.environ.get('SAMPLES','28')),pct=int(os.environ.get('PCT','50')))
