# Gemeinsamer Baukasten: Klötzchen-Figuren + Kenney-Stadt (CC0) für Blender 4.2
import bpy, math, os, random
from mathutils import Vector, Matrix, Euler
R=math.radians
D=os.path.dirname(os.path.abspath(__file__)); T=D+'/tex/'; A=os.environ.get('ASSETS') or (D+'/assets/' if os.path.isdir(D+'/assets') else '/opt/assets/')
sc=None
def reset(seed=11):
    global sc,MATS,LIBC
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; MATS={}; LIBC={}; random.seed(seed); FACEREG.clear(); FACE_TL.clear(); PEOPLE.clear(); ROPES.clear()
def hexc(h): h=h.lstrip('#'); return tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))
MATS={}
def mat(col,rough=.5,emit=0,metal=0):
    k=(col,rough,emit,metal)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    c=hexc(col); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    MATS[k]=m; return m
def imat(img,alpha=False,rough=.55,emit_img=None,emit=0,emit_self=0):
    k=('img',img,alpha,emit_img,emit,emit_self)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(img); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+img); t.interpolation='Cubic'
    nt.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough
    if alpha: nt.links.new(t.outputs['Alpha'],b.inputs['Alpha']); m.blend_method='HASHED'
    if emit_img:
        e=nt.nodes.new('ShaderNodeTexImage'); e.image=bpy.data.images.load(T+emit_img); nt.links.new(e.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    if emit_self: nt.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit_self
    MATS[k]=m; return m
def _fin(o,m,bev,seg,parent):
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=seg; md.limit_method='NONE'
    if m: o.data.materials.append(m)
    if bev: bpy.ops.object.shade_smooth()
    if parent: o.parent=parent
    return o
def box(size,loc,m,bev=.08,rot=(0,0,0),parent=None,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=size; return _fin(o,m,bev,seg,parent)
def cyl(r,depth,loc,m,rot=(0,0,0),parent=None,v=32,smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=depth,location=loc,rotation=rot,vertices=v); o=bpy.context.object; o.data.materials.append(m)
    if smooth: bpy.ops.object.shade_smooth()
    if parent: o.parent=parent
    return o
def plane(size,loc,rot,m,parent=None):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(size[0],size[1],1); return _fin(o,m,0,0,parent)
def ico(r,loc,m,parent=None):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r,location=loc); o=bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth()
    if parent: o.parent=parent
    return o
def empty(loc=(0,0,0),rot=(0,0,0),parent=None):
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); e.location=loc; e.rotation_euler=rot
    if parent: e.parent=parent
    return e
# ---------- Kenney-Modelle als Instanzen ----------
LIBC={}
KIT={'sub':'city-kit-suburban/Models/GLB format/','com':'city-kit-commercial/Models/GLB format/','road':'city-kit-roads/Models/GLB format/',
     'car':'car-kit/Models/GLB format/','nat':'nature-kit/Models/GLTF format/','ind':'city-kit-industrial/Models/GLB format/','fur':'furniture-kit/Models/GLTF format/','food':'food-kit/Models/GLB format/'}
SCALE={'sub':22,'com':22,'road':22,'ind':22,'car':5.5,'nat':11,'fur':7,'food':6}
TINTS=['#e8584a','#f2a33a','#f5d547','#5ab4e8','#7ad06a','#b07ae8','#f28ab8','#4ac8c0','#ffffff','#e87a5a','#6a8ae8']
TMATS={}
def tinted(m,tint):
    k=(m.name,tint)
    if k in TMATS: return TMATS[k]
    n=m.copy(); nt=n.node_tree; b=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'][0]
    src=b.inputs['Base Color'].links[0].from_socket if b.inputs['Base Color'].links else None
    mix=nt.nodes.new('ShaderNodeMix'); mix.data_type='RGBA'; mix.blend_type='MULTIPLY'
    if src:
        hsv=nt.nodes.new('ShaderNodeSeparateColor'); hsv.mode='HSV'; nt.links.new(src,hsv.inputs[0])
        mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.55; nt.links.new(hsv.outputs[2],mr.inputs['Value'])
        lo=nt.nodes.new('ShaderNodeMath'); lo.operation='LESS_THAN'; lo.inputs[1].default_value=.22; nt.links.new(hsv.outputs[1],lo.inputs[0])
        mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; nt.links.new(mr.outputs['Result'],mu.inputs[0]); nt.links.new(lo.outputs[0],mu.inputs[1])
        nt.links.new(mu.outputs[0],mix.inputs['Factor']); nt.links.new(src,mix.inputs['A'])
    else:
        mix.inputs['Factor'].default_value=1; mix.inputs['A'].default_value=b.inputs['Base Color'].default_value
    mix.inputs['B'].default_value=(*hexc(tint),1); nt.links.new(mix.outputs['Result'],b.inputs['Base Color'])
    TMATS[k]=n; return n
def glasify(m):
    """hellblaue Fensterflächen im Kenney-Auto-Atlas durchsichtig machen"""
    m['glas']=1; nt=m.node_tree; b=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'][0]
    if not b.inputs['Base Color'].links: return
    src=b.inputs['Base Color'].links[0].from_socket
    hsv=nt.nodes.new('ShaderNodeSeparateColor'); hsv.mode='HSV'; nt.links.new(src,hsv.inputs[0])
    def rng(sock,a,c):
        g=nt.nodes.new('ShaderNodeMath'); g.operation='GREATER_THAN'; g.inputs[1].default_value=a; nt.links.new(sock,g.inputs[0])
        l=nt.nodes.new('ShaderNodeMath'); l.operation='LESS_THAN'; l.inputs[1].default_value=c; nt.links.new(sock,l.inputs[0])
        m_=nt.nodes.new('ShaderNodeMath'); m_.operation='MULTIPLY'; nt.links.new(g.outputs[0],m_.inputs[0]); nt.links.new(l.outputs[0],m_.inputs[1]); return m_.outputs[0]
    def mul(a,c):
        m_=nt.nodes.new('ShaderNodeMath'); m_.operation='MULTIPLY'; nt.links.new(a,m_.inputs[0]); nt.links.new(c,m_.inputs[1]); return m_.outputs[0]
    mask=mul(mul(rng(hsv.outputs[0],.52,.64),rng(hsv.outputs[1],.15,.55)),rng(hsv.outputs[2],.85,1.01))
    inv=nt.nodes.new('ShaderNodeMath'); inv.operation='MULTIPLY_ADD'; inv.inputs[1].default_value=-.82; inv.inputs[2].default_value=1; nt.links.new(mask,inv.inputs[0])
    nt.links.new(inv.outputs[0],b.inputs['Alpha']); m.blend_method='HASHED'
    try: m.surface_render_method='DITHERED'
    except Exception: pass
MOOD=os.environ.get('MOOD','')
def windows_glow(m):
    """hellblaue Fensterflaechen im Kenney-Atlas warm leuchten lassen (Abend-Look)"""
    if m.get('glow'): return
    m['glow']=1; nt=m.node_tree; b=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'][0]
    if not b.inputs['Base Color'].links: return
    src=b.inputs['Base Color'].links[0].from_socket
    hsv=nt.nodes.new('ShaderNodeSeparateColor'); hsv.mode='HSV'; nt.links.new(src,hsv.inputs[0])
    def rng(sock,a,c):
        g=nt.nodes.new('ShaderNodeMath'); g.operation='GREATER_THAN'; g.inputs[1].default_value=a; nt.links.new(sock,g.inputs[0])
        l=nt.nodes.new('ShaderNodeMath'); l.operation='LESS_THAN'; l.inputs[1].default_value=c; nt.links.new(sock,l.inputs[0])
        m_=nt.nodes.new('ShaderNodeMath'); m_.operation='MULTIPLY'; nt.links.new(g.outputs[0],m_.inputs[0]); nt.links.new(l.outputs[0],m_.inputs[1]); return m_.outputs[0]
    mk=nt.nodes.new('ShaderNodeMath'); mk.operation='MULTIPLY'; nt.links.new(rng(hsv.outputs[0],.48,.66),mk.inputs[0]); nt.links.new(rng(hsv.outputs[1],.12,.6),mk.inputs[1])
    mk2=nt.nodes.new('ShaderNodeMath'); mk2.operation='MULTIPLY'; nt.links.new(mk.outputs[0],mk2.inputs[0]); nt.links.new(rng(hsv.outputs[2],.7,1.01),mk2.inputs[1])
    b.inputs['Emission Color'].default_value=(1,.62,.28,1); nt.links.new(mk2.outputs[0],b.inputs['Emission Strength'])
    sc_=nt.nodes.new('ShaderNodeMath'); sc_.operation='MULTIPLY'; sc_.inputs[1].default_value=3.0; nt.links.new(mk2.outputs[0],sc_.inputs[0]); nt.links.new(sc_.outputs[0],b.inputs['Emission Strength'])
def lib(kit,name,tint=None):
    k=(kit,name,tint)
    if k in LIBC: return LIBC[k]
    if tint:
        base=lib(kit,name); c=bpy.data.collections.new(kit+name+tint)
        for o in base.objects:
            n=o.copy()
            if n.type=='MESH':
                for slot in n.material_slots:
                    m=slot.material; slot.link='OBJECT'; slot.material=tinted(m,tint) if m else m
            c.objects.link(n)
        for o in c.objects:
            if o.parent and o.parent.name in base.objects: pass
        LIBC[k]=c; return c
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=A+KIT[kit]+name+'.glb'); new=[o for o in bpy.data.objects if o not in before]
    c=bpy.data.collections.new(kit+name)
    if MOOD in ('dusk','golden') and kit in ('sub','com','ind'):
        for o in new:
            for sl in getattr(o,'material_slots',[]):
                if sl.material: windows_glow(sl.material)
    if kit=='car':
        for o in new:
            for sl in getattr(o,'material_slots',[]):
                if sl.material and not sl.material.get('glas'): glasify(sl.material)
    for o in new:
        for uc in list(o.users_collection): uc.objects.unlink(o)
        c.objects.link(o)
    LIBC[k]=c; return c
def place(kit,name,loc,rotz=0,s=None,parent=None,tint=None):
    c=lib(kit,name,tint); e=bpy.data.objects.new(name,None); e.instance_type='COLLECTION'; e.instance_collection=c
    bpy.context.collection.objects.link(e); e.location=loc; e.rotation_euler=(0,0,rotz); f=(s or 1)*SCALE[kit]; e.scale=(f,f,f)
    if parent: e.parent=parent
    return e
# ---------- Figuren ----------
SKINS=['#ffd6a8','#f2c08e','#c98a5a','#8a5634','#ffe0bd']
SH=[('s_hoodie_y.png','#f5be28'),('s_hoodie_r.png','#e1463c'),('s_police.png','#37508c'),('s_suit.png','#1e2030'),('s_stripe.png','#8250c8'),('s_hoodie_g.png','#3caa5a')]
HAIR=['#5a3418','#1a1410','#e8b040','#c0542a','#2a2018']
FACES=['neutral','neutral','ruhig']
# ---------- lebendige Gesichter ----------
OLDF={'f_smile.png':'ruhig','f_smirk.png':'fies','f_shock.png':'schock','f_grin.png':'lachen','f_worried.png':'sorge','f_froh.png':'froh','f_angst.png':'angst'}
FACEREG=[]; FACE_TL={}; FPS=int(os.environ.get('FPS',8)); PEOPLE=[]; ROPES=[]
def _fimg(n):
    if n not in bpy.data.images: bpy.data.images.load(T+n).name=n
    return bpy.data.images[n]
def face_mat(emo,tag,talk):
    m=bpy.data.materials.new('face'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=_fimg(f'fx_{emo}_o.png'); t.interpolation='Cubic'
    nt.links.new(t.outputs['Color'],b.inputs['Base Color']); nt.links.new(t.outputs['Alpha'],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.55; m.blend_method='HASHED'
    r=random.Random(len(FACEREG)*7919+13)
    FACEREG.append(dict(node=t,emo=emo,tag=tag,talk=talk,blink=r.uniform(.2,2.5),bgap=r.uniform(2.2,4.2),look=r.uniform(1,4),lgap=r.uniform(3,6),ldir=r.choice('lr'),lag=r.uniform(0,.5),cur=None))
    return m
def face_at(e,t):
    emo=e['emo']; tl=FACE_TL.get(e['tag'])
    if tl:
        for ts,em in tl:
            if t>=ts+(e['lag'] if e['tag']=='crowd' else 0): emo=em
    var='o'
    ph=(t-e['look'])%e['lgap']
    if t>e['look'] and ph<1.0: var=e['ldir']
    if SPEECH['words']:
        if (e['talk'] or e['tag']=='held') and mouth_open(t): var='t'
    elif e['talk'] and int(t*8)%3==1: var='t'
    if (t-e['blink'])%e['bgap']<1.0/FPS and t>=e['blink']: var='b'
    return f'fx_{emo}_{var}.png'
def face_update(scene,*a):
    t=(scene.frame_current-1)/FPS
    body_update(t)
    for e in FACEREG:
        n=face_at(e,t)
        if e['cur']!=n: e['node'].image=_fimg(n); e['cur']=n
SPEECH={'t0':0.0,'words':[]}
MOVERS=[]   # (objekt, startpunkt, geschwindigkeit) - fahrende Autos usw.
def speech_at(t):
    T=SPEECH['t0']+t
    for i,w in enumerate(SPEECH['words']):
        if w['start']<=T<w['end']+.04: return i,w,T-w['start']
    return None,None,0
def _ishuss(w): return w is not None and w['text'].strip(' .,!?:;"').lower().startswith('hus')
def mouth_open(t):
    i,w,on=speech_at(t)
    if w is None: return False
    if _ishuss(w): return on<.16
    return (on*9.0)%1.0<.55
def body_update(t):
    S=math.sin
    wi,wcur,won=speech_at(t); mopen=mouth_open(t); huss=_ishuss(wcur)
    def _alive(P):
        try: P['root'].name; return True
        except ReferenceError: return False
    PEOPLE[:]=[P for P in PEOPLE if _alive(P)]
    _tc=float(os.environ.get('NFR',48))/FPS/2
    for M in list(MOVERS):
        try: M[0].location=M[1]+M[2]*(t-_tc)
        except ReferenceError: MOVERS.remove(M)
    for P in PEOPLE:
        r=P['root']; ob=[r]+P['arms']+P['legs']+[P['hd']]
        if P['base'] is None: P['base']=[(o.location.copy(),o.rotation_euler.copy()) for o in ob]
        B=P['base']; ph=P['ph']; m=P['mode']
        for o,(l,e) in zip(ob,B): o.location=l; o.rotation_euler=e
        aL,aR=P['arms']; lL,lR=P['legs']; hd=P['hd']
        if m in ('idle','talk'):
            aL.rotation_euler.x+=R(5)*S(t*1.7+ph); aR.rotation_euler.x+=R(5)*S(t*1.5+ph+1)
            hd.rotation_euler.z+=R(12)*S(t*.6+ph); hd.rotation_euler.x+=R(4)*S(t*1.1+ph)
            if m=='talk': aR.rotation_euler.x+=R(22)*(.5+.5*S(t*3.2+ph)); hd.rotation_euler.x+=R(6)*S(t*4+ph)
        elif m=='wave':
            aR.rotation_euler=Euler((R(-165),R(28)*S(t*7+ph),0)); aL.rotation_euler.x+=R(6)*S(t*2+ph)
            r.location.z+=.25*abs(S(t*3.5+ph)); hd.rotation_euler.y+=R(8)*S(t*3.5+ph)
        elif m=='cheer':
            aL.rotation_euler=Euler((R(-165)+R(18)*S(t*6+ph),0,0)); aR.rotation_euler=Euler((R(-165)+R(18)*S(t*6+ph+1.5),0,0))
            r.location.z+=.5*abs(S(t*4+ph)); hd.rotation_euler.x+=R(8)*S(t*8+ph)
        elif m=='flail':
            aL.rotation_euler.x+=R(38)*S(t*6+ph); aR.rotation_euler.x+=R(38)*S(t*6.6+ph+2)
            lL.rotation_euler.x+=R(28)*S(t*5+ph); lR.rotation_euler.x+=R(28)*S(t*5+ph+3.1)
            r.location.z+=.5*S(t*1.3+ph); r.rotation_euler.z+=R(10)*t; r.rotation_euler.y+=R(8)*S(t*.9+ph)
            hd.rotation_euler.z+=R(15)*S(t*2.5+ph)
        elif m=='float':
            aL.rotation_euler.x+=R(12)*S(t*1.8+ph); aR.rotation_euler.x+=R(12)*S(t*1.6+ph+2)
            lL.rotation_euler.x+=R(10)*S(t*1.4+ph); lR.rotation_euler.x+=R(10)*S(t*1.4+ph+3)
            r.location.z+=.35*S(t*1.2+ph); r.rotation_euler.y+=R(6)*S(t*.8+ph); hd.rotation_euler.z+=R(10)*S(t*.7+ph)
        elif m=='walk':
            for o,k in ((lL,1),(lR,-1),(aL,-1),(aR,1)): o.rotation_euler.x+=R(28)*k*S(t*7+ph)
            r.location.z+=.15*abs(S(t*7+ph))
        elif m=='go':  # laeuft wirklich vorwaerts (Mitte der Einstellung = Startpunkt)
            for o,k in ((lL,1),(lR,-1),(aL,-1),(aR,1)): o.rotation_euler.x+=R(32)*k*S(t*8+ph)
            tc=float(os.environ.get('NFR',48))/FPS/2; rz=r.rotation_euler.z; sp=P.get('speed',4.0)
            r.location.x+=math.sin(rz)*sp*(t-tc); r.location.y+=-math.cos(rz)*sp*(t-tc); r.location.z+=.15*abs(S(t*8+ph))
        talker=P.get('talk') or P.get('tag')=='held'
        if 'mouth' in P: P['mouth'].scale.z=1.0 if (talker and mopen) else .05
        if talker and wcur is not None and m in ('idle','talk','wave'):
            if huss:   # HUSS! beide Arme hoch, Huepfer
                k=S(math.pi*min(1.0,won/.26)); aL.rotation_euler.x+=R(-140)*k; aR.rotation_euler.x+=R(-140)*k
                r.location.z+=.7*k; hd.rotation_euler.x+=R(-10)*k
            else:      # Geste auf jedes Wort (abwechselnd links/rechts), Nicken
                imp=math.exp(-won*4.5); arm_=aR if wi%2==0 else aL
                arm_.rotation_euler.x+=R(-60)*imp*(1 if wi%3 else 1.4); arm_.rotation_euler.y+=R(15)*imp*(1 if arm_ is aR else -1)
                hd.rotation_euler.x+=R(9)*imp; r.location.z+=.12*imp*(wi%4==0)
        elif m=='idle' and not talker:   # Passanten lebendiger: Gewicht verlagern, umschauen, ab und zu gestikulieren
            ph=P['ph']; r.rotation_euler.z+=R(6)*S(t*.8+ph); r.location.z+=.05*abs(S(t*2.2+ph))
            g=max(0.0,S(t*1.3+ph*3))**8; aR.rotation_euler.x+=R(-70)*g; hd.rotation_euler.z+=R(18)*S(t*.9+ph)
    for (rp,P,anchor) in ROPES:
        r=P; M=Matrix.LocRotScale(r.location,r.rotation_euler,r.scale)
        if r.parent: M=r.parent.matrix_world@M
        a=M@Vector((0,-.6,1.95)); b=Vector(anchor); d=b-a
        rp.location=(a+b)/2; rp.rotation_euler=d.to_track_quat('Z','Y').to_euler(); rp.scale=(1,1,d.length/rp['L'])
def face_handler():
    H=bpy.app.handlers.frame_change_pre
    for h in list(H):
        if getattr(h,'__name__','')=='face_update': H.remove(h)
    H.append(face_update)

# ---------- Kenney "Blocky Characters" als Passanten (CC0) ----------
KCH_DIR=None
KCH_NORMAL=list('abcefijkmnq')          # normale Stadtbewohner
KCH_FUN=list('dghloprk')                # Roboter, Zombie, Pirat ... (nur fuer Spass)
KSTASH={}
USE_KCH=os.environ.get('KCH','1')!='0'
def _kch_proto(ch):
    if ch in KSTASH: return KSTASH[ch]
    f=None
    for base in (A+'blocky-characters/Models/GLB format/', D+'/assets/blocky-characters/Models/GLB format/'):
        if os.path.exists(base+f'character-{ch}.glb'): f=base+f'character-{ch}.glb'; break
    if not f: KSTASH[ch]=None; return None
    before=set(bpy.data.objects); bacts=set(bpy.data.actions)
    bpy.ops.import_scene.gltf(filepath=f)
    new=[o for o in bpy.data.objects if o not in before]
    col=bpy.data.collections.get('kstash') or bpy.data.collections.new('kstash')
    for o in new:
        o.animation_data_clear()
        for c in list(o.users_collection): c.objects.unlink(o)
        col.objects.link(o)
        if o.type=='MESH':
            for m in o.data.materials:
                if m and m.use_nodes:
                    for n in m.node_tree.nodes:
                        if n.type=='TEX_IMAGE': n.interpolation='Closest'
                    b=m.node_tree.nodes.get('Principled BSDF')
                    if b: b.inputs['Roughness'].default_value=.6
    for a in list(bpy.data.actions):
        if a not in bacts: bpy.data.actions.remove(a)
    KSTASH[ch]=[o for o in new if o.parent is None][0]
    return KSTASH[ch]
def _kcopy(o,parent,M):
    c=o.copy(); bpy.context.scene.collection.objects.link(c); c.parent=parent; c.rotation_mode='XYZ'; M[o.name.split('.')[0]]=c
    for ch in o.children: _kcopy(ch,c,M)
    return c
_MOUTH=None
def kperson(loc,rotz=0,ch=None,s=1,arm=(0,0),legs=(0,0),tag='',talk=False,parent=None,mode='idle'):
    ch=ch or random.choice(KCH_NORMAL); pr=_kch_proto(ch)
    if pr is None: return None
    global _MOUTH
    if _MOUTH is None: _MOUTH=mat('#3a1418',.6)
    root=empty(loc,(0,0,rotz),parent); root.scale=(s,s,s)
    M={}; top=_kcopy(pr,root,M); top.location=(0,0,0); top.scale=(1.9,1.9,1.9)
    aL,aR=M['arm-right'],M['arm-left']; lL,lR=M['leg-right'],M['leg-left']; hd=M['head']
    aL.rotation_euler.x=R(arm[0]); aR.rotation_euler.x=R(arm[1]); lL.rotation_euler.x=R(legs[0]); lR.rotation_euler.x=R(legs[1])
    mo=box((.22,.02,.1),(0,-.408,.2),_MOUTH,bev=.02,parent=hd); mo.scale.z=.05
    PEOPLE.append(dict(root=root,arms=[aL,aR],legs=[lL,lR],hd=hd,mode=mode,ph=random.random()*6.28,base=None,tag=tag or 'crowd',talk=talk,mouth=mo,kch=ch))
    return root
def person(loc,rotz=0,shirt=None,pants=None,face=None,hair=None,hat=None,skin=None,arm=(0,0),mustache=False,pony=False,hold=None,s=1,legs=(0,0),hold_obj=None,tag="",talk=False,parent=None,mode='idle'):
    if USE_KCH and not (shirt or hat or mustache or pony or hold or hold_obj or (face and str(face).endswith('.png')) or tag=='held' or pants or hair or skin):
        k=kperson(loc,rotz,s=s,arm=arm,legs=legs,tag=tag,talk=talk,parent=parent,mode=mode)
        if k: return k
    if not shirt: shirt=random.choice(SH)
    root=empty(loc,(0,0,rotz),parent); root.scale=(s,s,s)
    sk=mat(skin or random.choice(SKINS),.55); sh=mat(shirt[1],.75); pa=mat(pants or random.choice(['#3a5a9a','#2a2a30','#5a4a3a','#4a6a8a']),.8); shoe=mat('#f2f2f2',.5)
    legl=[]
    for x,ang in ((-.5,legs[0]),(.5,legs[1])):
        l=empty((x,0,1.75),(R(ang),0,0),root); legl.append(l); box((.98,1.0,1.55),(0,0,-.8),pa,parent=l); box((.98,1.04,.4),(0,-.02,-1.55),shoe,parent=l)
    box((2,1,2),(0,0,2.75),sh,bev=.1,parent=root)
    plane((1.9,1.9),(0,-.505,2.75),(R(90),0,0),imat(shirt[0]),parent=root)
    arms=[]
    for side,ang in ((-1,arm[0]),(1,arm[1])):
        a=empty((side*1.5,0,3.65),(R(ang),0,0),root)
        box((.98,.98,1.4),(0,0,-.65),sh,parent=a); box((.94,.94,.62),(0,0,-1.65),sk,parent=a); arms.append(a)
    if hold_obj: hold_obj(arms[0])
    before=set(root.children)
    box((1.25,1.15,1.15),(0,0,4.35),sk,bev=.22,seg=5,parent=root)
    f=face or random.choice(FACES); f=OLDF.get(f,f)
    fm=face_mat(f,tag or 'p',talk) if not f.endswith('.png') else imat(f,alpha=True)
    plane((1.0,1.0),(0,-.581,4.33),(R(90),0,0),fm,parent=root)
    hm=mat(hair or random.choice(HAIR),.7)
    if hat=='top':
        box((1.6,1.5,.12),(0,0,4.98),mat('#15161c',.35),bev=.05,parent=root); box((1.15,1.08,1.1),(0,0,5.55),mat('#15161c',.35),bev=.06,parent=root)
        box((1.18,1.11,.22),(0,0,5.12),mat('#c8202a',.5),bev=.04,parent=root)
    elif hat=='cap':
        box((1.35,1.25,.5),(0,.02,5.0),mat('#2a3a6a',.6),bev=.15,parent=root); box((1.2,.6,.1),(0,-.75,4.85),mat('#2a3a6a',.6),bev=.04,parent=root)
    elif hat=='fedora':
        box((1.7,1.6,.1),(0,0,4.98),mat('#5a4a3a',.6),bev=.05,parent=root); box((1.15,1.08,.6),(0,0,5.3),mat('#5a4a3a',.6),bev=.1,parent=root)
    elif hat=='bald': pass
    else:
        for i in range(14):
            box((random.uniform(.35,.55),random.uniform(.35,.6),random.uniform(.25,.45)),(random.uniform(-.55,.55),random.uniform(-.45,.55),4.95+random.uniform(0,.22)),hm,bev=.12,rot=(random.uniform(-.4,.4),random.uniform(-.4,.4),random.uniform(0,3)),parent=root)
        box((1.32,.3,.55),(0,.5,4.7),hm,bev=.12,parent=root)
        if pony:
            for sx in (-.66,.66): box((.18,.9,1.0),(sx,.1,4.45),hm,bev=.08,parent=root)
            box((.5,.5,1.1),(0,.85,4.2),hm,bev=.2,rot=(R(-20),0,0),parent=root); ico(.22,(0,.7,4.9),mat('#ff4d8a',.4),parent=root)
    if mustache: box((.8,.12,.18),(0,-.6,4.05),mat('#eeeeee',.6),bev=.06,parent=root)
    hd=empty((0,0,3.8),(0,0,0),root)
    for o in set(root.children)-before-{hd}:
        o.parent=hd; o.matrix_parent_inverse=Matrix.Translation((0,0,-3.8))
    PEOPLE.append(dict(root=root,arms=arms,legs=legl,hd=hd,mode=mode,ph=random.random()*6.28,base=None,tag=tag or 'p',talk=talk))
    return root
def crowd(n,xr,yr,rot=(-35,35),faces=None,**kw):
    out=[]; tg=kw.pop('tag','crowd')
    for i in range(n): out.append(person((random.uniform(*xr),random.uniform(*yr),0),R(random.uniform(*rot)),face=random.choice(faces) if faces else None,tag=tg,**kw))
    return out
def car(name,loc,rotz=0,people=(),tint=None,rot=None,parent=None):
    """Auto mit Sitzen und Leuten drin (durch die Scheiben sichtbar). people: Liste von person()-kwargs, Reihenfolge Fahrer, Beifahrer, hinten links, hinten rechts"""
    r=empty(loc,(0,0,rotz),parent); place('car',name,(0,0,0),0,tint=tint,parent=r)
    seats=CARSEAT.get(name,CARSEAT['sedan'])
    for i,kw in enumerate(people[:len(seats)]):
        x,y,z=seats[i]; box((1.9,1.4,.5),(x,y,z-.1),mat('#3a3a44',.8),bev=.1,parent=r); box((1.9,.4,2.4),(x,y+1.0,z+1.0),mat('#3a3a44',.8),bev=.1,parent=r)
        kw=dict(kw); kw.setdefault('legs',(-90,-90)); kw.setdefault('arm',(-75,-75))
        p=person((x,y-.1,z-1.75*CARS_S),0,s=CARS_S,parent=r,**kw)
    if rot: r.rotation_euler=rot
    return r
CARS_S=.72
CARSEAT={'sedan':[(-1.55,.9,3.0),(1.55,.9,3.0),(-1.55,3.7,3.0),(1.55,3.7,3.0)]}
# ---------- Stadt ----------
ROADW=22
def ground(size=2000,col='#6cbf4a'): box((size,size,.2),(0,0,-.35),mat(col,.9),bev=0)
def road_y(x,y0,y1,cross=()):
    """Straße entlang y bei x (Kenney-Kacheln), Gehwege beidseitig"""
    y=y0
    while y<y1:
        if any(abs(y-c)<1 for c in cross): place('road','road-crossroad-line',(x,y,0),0)
        else: place('road','road-straight',(x,y,0),0)
        y+=ROADW
    side=mat('#d8d4cc',.8); curb=mat('#a8a49c',.7)
    for s in (-1,1):
        L=y1-y0; box((8,L,.5),(x+s*(ROADW/2+4),(y0+y1)/2-ROADW/2,.05),side,bev=0)
        box((.5,L,.6),(x+s*(ROADW/2+.25),(y0+y1)/2-ROADW/2,.1),curb,bev=0)
def road_x(y,x0,x1,skip=()):
    x=x0
    while x<x1:
        if not any(abs(x-c)<1 for c in skip): place('road','road-straight',(x,y,0),R(90))
        x+=ROADW
    side=mat('#d8d4cc',.8)
    for s in (-1,1): box((x1-x0,8,.5),((x0+x1)/2-ROADW/2,y+s*(ROADW/2+4),.05),side,bev=0)
SUB=[f'building-type-{c}' for c in 'abcdefghijklmnopqrstu']
COM=[f'building-{c}' for c in 'abcdefghijklmn']
SKY=[f'building-skyscraper-{c}' for c in 'abcde']
CARS=['sedan','taxi','suv','hatchback-sports','van','sedan-sports','police','delivery','suv-luxury']
TREES=['tree_default','tree_oak','tree_detailed','tree_fat','tree_blocks']
def lot(kind,x,y,face):
    """ein Grundstück; face = Drehung, damit die Front zur Straße zeigt"""
    if kind=='sub':
        place('sub',random.choice(SUB),(x,y,0),face,s=random.uniform(1.0,1.15),tint=random.choice(TINTS))
        if random.random()<.6: place('sub',random.choice(['fence-1x4','fence-2x3','fence-low']),(x,y,0),face)
        if random.random()<.5: place('nat',random.choice(['plant_bushLarge','plant_bush','plant_bushDetailed']),(x+random.uniform(-10,10),y+random.uniform(-10,10),0),random.uniform(0,6))
    elif kind=='com': place('com',random.choice(COM),(x,y,0),face,s=random.uniform(1.1,1.4),tint=random.choice(TINTS))
    elif kind=='sky': place('com',random.choice(SKY),(x,y,0),face,s=random.uniform(1.2,1.6),tint=random.choice(TINTS))
    elif kind=='ind': place('ind',random.choice([f'building-{c}' for c in 'abcdefghij']),(x,y,0),face,s=1.2)
def street(x,y0,y1,left='mix',right='mix',cross=(),cars=True,lamps=True,trees=True,night=False):
    road_y(x,y0,y1,cross)
    if DETAIL: street_details(x,y0,y1,night)
    for s,kind in ((-1,left),(1,right)):
        yy=y0
        while yy<y1:
            if any(abs(yy-c)<ROADW for c in cross): yy+=ROADW; continue
            k=kind if kind!='mix' else random.choice(['sub','sub','com','com','sky'])
            off=ROADW/2+8+15
            lot(k,x+s*off,yy,R(90) if s<0 else R(-90))
            yy+=random.choice([26,30,34]) if k=='sub' else 30
        if lamps:
            for yy in range(int(y0),int(y1),40):
                place('road','light-square',(x+s*(ROADW/2+2),yy,0),R(180) if s>0 else 0,s=1.0)
                if night:
                    bpy.ops.object.light_add(type='POINT',location=(x+s*(ROADW/2-1),yy,12)); L=bpy.context.object; L.data.energy=2500; L.data.color=(1,.8,.55)
        if trees:
            for yy in range(int(y0)+20,int(y1),40): place('nat',random.choice(TREES),(x+s*(ROADW/2+6),yy,0),random.uniform(0,6),s=random.uniform(.9,1.2))
        if cars:
            for yy in range(int(y0)+10,int(y1),38):
                if random.random()<.55: place('car',random.choice(CARS),(x+s*6.5,yy+random.uniform(-6,6),0),0 if s<0 else R(180))
DETAIL=os.environ.get('DETAIL','1' if os.environ.get('MOOD')=='golden' else '')
def _wire(a,b,col='#262626',r=.05,sag=1.5,n=12):
    a,b=Vector(a),Vector(b)
    for k in range(n):
        p0=a.lerp(b,k/n); p0.z-=sag*4*(k/n)*(1-k/n); p1=a.lerp(b,(k+1)/n); p1.z-=sag*4*((k+1)/n)*(1-(k+1)/n)
        d=p1-p0; o=cyl(r,d.length,(p0+p1)/2,mat(col,.5),v=6); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
def street_details(x,y0,y1,night=False):
    """Gehwege voller Leben: Bänke, Kübel, Mülleimer, Café-Tische, Schirme, Hydranten, Schilder, Lichterketten, Passanten"""
    rnd=random.Random(int(x*7+y0)); bulb=mat('#ffd890',.3,emit=14); dark=mat('#2a2c34',.45); red=mat('#c8302a',.4)
    for s in (-1,1):
        xs=x+s*(ROADW/2+5.0); xo=x+s*(ROADW/2+7.0); rz=R(90) if s<0 else R(-90)
        yy=y0+4
        while yy<y1-4:
            k=rnd.random()
            if k<.18: place('fur','bench',(xs,yy,.3),rz,s=1.6)
            elif k<.32: place('sub','planter',(xo,yy,.3),rz,s=.5)
            elif k<.44:  # Mülleimer
                cyl(.7,2.0,(xs,yy,1.3),mat(rnd.choice(['#2f6a3a','#3a4a8a','#5a5a60']),.5),v=12); cyl(.78,.2,(xs,yy,2.35),dark,v=12)
            elif k<.58:  # Café: Schirm + Tisch + Stühle
                place('com',rnd.choice(['detail-parasol-a','detail-parasol-b']),(xo,yy,.3),rnd.uniform(0,6),s=.55)
                for a in (0,2.1,4.2): place('fur','chair',(xo+1.6*math.cos(a),yy+1.6*math.sin(a),.3),a+R(90),s=1.2)
            elif k<.66:  # Hydrant
                cyl(.35,1.4,(xs,yy,1.0),red,v=10); ico(.38,(xs,yy,1.75),red); cyl(.15,.9,(xs,yy,1.2),red,v=8).rotation_euler=(0,R(90),0)
            elif k<.74: place('road',rnd.choice(['road-sign-object-street','road-sign-object-warning','road-sign-object-stop']),(xs,yy,.3),rz,s=.9)
            elif k<.80: place('car',rnd.choice(['box','cone']),(xs,yy,.3),rnd.uniform(0,6),s=1.0)
            elif k<.90:  # Passant
                person((xs+rnd.uniform(-1,1),yy,.3),rnd.choice([0,R(180)]),face=rnd.choice(['froh','ruhig','neutral']),mode='idle')
            yy+=rnd.uniform(6,10)
        # Markisen an den Ladenfronten
        for yy in range(int(y0)+10,int(y1),30):
            if rnd.random()<.6: place('com',rnd.choice(['detail-awning','detail-awning-wide']),(x+s*(ROADW/2+9.5),yy,6),rz,s=.9,tint=rnd.choice(TINTS))
    # Gullydeckel + Lichterketten quer über die Straße
    for yy in range(int(y0)+15,int(y1),22): cyl(.9,.08,(x+rnd.uniform(-4,4),yy,.42),mat('#3a3a40',.6),v=16)
    for yy in range(int(y0)+20,int(y1),28):
        a=(x-ROADW/2-9,yy,19); b=(x+ROADW/2+9,yy+3,19); _wire(a,b,sag=2.2)
        for k in range(22):
            t=(k+.5)/22; p=Vector(a).lerp(Vector(b),t); p.z-=2.2*4*t*(1-t)+.25; ico(.17,p,bulb)
def skyline(cx,cy,r=500,n=40,night=False):
    for i in range(n):
        a=random.uniform(0,2*math.pi); d=random.uniform(r*.6,r)
        e=place('com',random.choice(SKY),(cx+math.cos(a)*d,cy+math.sin(a)*d,0),random.uniform(0,6),s=random.uniform(2,3.5),tint=random.choice(TINTS))
        if MOOD: e.visible_shadow=False
# ---------- Licht/Himmel/Kamera ----------
NIGHT=False
def sky(kind='day'):
    global NIGHT
    if MOOD in ('dusk','golden') and kind!='night': kind='dusk'
    NIGHT=kind=='night'
    if kind=='dusk': return sky_dusk()
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']
    if kind=='night':
        tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Window'],sep.inputs[0])
        ramp=nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.35; ramp.color_ramp.elements[0].color=(*hexc('#3a3f78'),1); ramp.color_ramp.elements[1].color=(*hexc('#070b22'),1)
        nt.links.new(sep.outputs['Y'],ramp.inputs['Fac'])
        nz=nt.nodes.new('ShaderNodeTexVoronoi'); nz.inputs['Scale'].default_value=420; nt.links.new(tc.outputs['Generated'],nz.inputs['Vector'])
        st=nt.nodes.new('ShaderNodeMath'); st.operation='LESS_THAN'; st.inputs[1].default_value=.035; nt.links.new(nz.outputs['Distance'],st.inputs[0])
        mx=nt.nodes.new('ShaderNodeMixRGB'); mx.blend_type='ADD'; nt.links.new(st.outputs[0],mx.inputs['Fac']); nt.links.new(ramp.outputs['Color'],mx.inputs['Color1']); mx.inputs['Color2'].default_value=(1,1,1,1)
        nt.links.new(mx.outputs['Color'],bg.inputs['Color']); bg.inputs['Strength'].default_value=1.0
        bpy.ops.object.light_add(type='SUN',rotation=(R(55),0,R(210))); s=bpy.context.object; s.data.energy=.5; s.data.color=(.55,.65,1)
    else:
        sk=nt.nodes.new('ShaderNodeTexSky'); sk.sky_type='NISHITA'; el={'day':38,'sunset':6,'morning':18}[kind]
        sk.sun_elevation=R(el); sk.sun_rotation=R(150); nt.links.new(sk.outputs['Color'],bg.inputs['Color']); bg.inputs['Strength'].default_value=.34 if kind=='day' else .35
        if kind=='day':  # kräftig blauer Himmel nur für die Kamera, Licht bleibt natürlich
            tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'],sp.inputs[0])
            rp=nt.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements
            e[0].position=0.0; e[0].color=(*hexc('#cfe9ff'),1); e[1].position=.45; e[1].color=(*hexc('#3d97f5'),1); e.new(.12).color=(*hexc('#8cc8ff'),1)
            nt.links.new(sp.outputs['Z'],rp.inputs['Fac'])
            b2=nt.nodes.new('ShaderNodeBackground'); b2.inputs['Strength'].default_value=3.6 if MOOD=='sunny' else 1.0; nt.links.new(rp.outputs['Color'],b2.inputs['Color'])
            lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMixShader')
            out=nt.nodes['World Output']; nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); nt.links.new(bg.outputs[0],mx.inputs[1]); nt.links.new(b2.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs['Surface'])
        bpy.ops.object.light_add(type='SUN',rotation=(R(90-el),0,R(150))); s=bpy.context.object; s.data.energy=4.2 if kind=='day' else 3.5; s.data.color=(1,.93,.82) if kind=='day' else (1,.7,.45); s.data.angle=R(2)
def sky_dusk():
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']
    bg.inputs['Color'].default_value=(*hexc('#6c70c0'),1); bg.inputs['Strength'].default_value=1.25
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Window'],sp.inputs[0])
    rp=nt.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements
    e[0].position=.3; e[0].color=(*hexc('#e2a0c4'),1); e[1].position=1.0; e[1].color=(*hexc('#2e3270'),1); e.new(.62).color=(*hexc('#7a78c4'),1)
    nt.links.new(sp.outputs['Y'],rp.inputs['Fac'])
    b2=nt.nodes.new('ShaderNodeBackground'); b2.inputs['Strength'].default_value=1.0; nt.links.new(rp.outputs['Color'],b2.inputs['Color'])
    lp=nt.nodes.new('ShaderNodeLightPath'); mx=nt.nodes.new('ShaderNodeMixShader'); out=nt.nodes['World Output']
    nt.links.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); nt.links.new(bg.outputs[0],mx.inputs[1]); nt.links.new(b2.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs['Surface'])
    if MOOD=='golden':  # tiefe, warme Abendsonne mit langen Schatten
        bpy.ops.object.light_add(type='SUN',rotation=(R(55),0,R(8))); s=bpy.context.object; s.data.energy=6.5; s.data.color=(1,.66,.4); s.data.angle=R(2.5)
    else:
        bpy.ops.object.light_add(type='SUN',rotation=(R(76),0,R(200))); s=bpy.context.object; s.data.energy=2.6; s.data.color=(1,.74,.62); s.data.angle=R(4)
    bpy.ops.object.light_add(type='SUN',rotation=(R(40),0,R(20))); s=bpy.context.object; s.data.energy=.9; s.data.color=(.6,.65,1)
    w.mist_settings.start=25; w.mist_settings.depth=260
def cam(loc,look,lens=30,fst=2.8,focus=None,moon=True):
    bpy.ops.object.camera_add(location=loc); c=bpy.context.object; sc.camera=c
    d=Vector(look)-c.location; c.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    c.data.lens=lens; c.data.clip_end=6000; c.data.dof.use_dof=fst<20; c.data.dof.focus_distance=focus or d.length; c.data.dof.aperture_fstop=fst
    if NIGHT and moon:
        f=d.normalized(); side=f.cross(Vector((0,0,1))).normalized(); mp=c.location+f*900+Vector((0,0,1))*380+side*170
        bpy.ops.mesh.primitive_uv_sphere_add(radius=30,location=mp); mo=bpy.context.object; mo.data.materials.append(mat('#fff4d8',.5,emit=6)); bpy.ops.object.shade_smooth()
    return c
def area(loc,look,energy,size=4,col=(1,1,1)):
    bpy.ops.object.light_add(type='AREA',location=loc); L=bpy.context.object; L.data.energy=energy; L.data.size=size; L.data.color=col
    L.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return L
def clear_cam(rad=9):
    c=sc.camera
    for o in list(bpy.data.objects):  # kleine Deko-Teile direkt vor der Linse (Laternen, Baeume, Briefkaesten)
        if o.type=='MESH' and o.parent is None and o.name.split('.')[0] not in ('house','tower','road','fence','trunk','rain','confetti','hut','cloud') and o.dimensions.length<16 and (Vector((o.location.x,o.location.y))-Vector((c.location.x,c.location.y))).length<3.2: bpy.data.objects.remove(o)
    for o in list(bpy.data.objects):
        if o.instance_type=='COLLECTION' and o.parent is None and (o.location-c.location).length<rad and not o.instance_collection.name.startswith('roadroad'): bpy.data.objects.remove(o)
def grade(scene=None,sat=1.28,con=2):
    """kräftigere Farben über den Compositor"""
    scene=scene or bpy.context.scene
    if MOOD=='sunny' and not NIGHT:  # leichter blauer Dunst in der Ferne (wie im Vorbild)
        scene.use_nodes=True; nt=scene.node_tree; bpy.context.view_layer.use_pass_mist=True
        if scene.world: scene.world.mist_settings.start=120; scene.world.mist_settings.depth=900
        for n in list(nt.nodes): nt.nodes.remove(n)
        rl=nt.nodes.new('CompositorNodeRLayers'); mx=nt.nodes.new('CompositorNodeMixRGB'); mx.inputs[2].default_value=(*hexc('#a8d4ff'),1)
        pw=nt.nodes.new('CompositorNodeMath'); pw.operation='MULTIPLY'; pw.inputs[1].default_value=.42; nt.links.new(rl.outputs['Mist'],pw.inputs[0]); nt.links.new(pw.outputs[0],mx.inputs[0]); nt.links.new(rl.outputs['Image'],mx.inputs[1])
        hs=nt.nodes.new('CompositorNodeHueSat'); hs.inputs['Saturation'].default_value=1.12; nt.links.new(mx.outputs[0],hs.inputs['Image'])
        co=nt.nodes.new('CompositorNodeComposite'); nt.links.new(hs.outputs['Image'],co.inputs['Image']); return
    if MOOD=='sunny': sat,con=1.12,0
    if MOOD in ('dusk','golden') and not NIGHT: scene.view_settings.exposure=.35 if MOOD=='dusk' else .15; return grade_dusk(scene)
    scene.use_nodes=True; nt=scene.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    rl=nt.nodes.new('CompositorNodeRLayers'); hs=nt.nodes.new('CompositorNodeHueSat'); bc=nt.nodes.new('CompositorNodeBrightContrast'); co=nt.nodes.new('CompositorNodeComposite')
    hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=1.06; bc.inputs['Contrast'].default_value=con
    nt.links.new(rl.outputs['Image'],hs.inputs['Image']); nt.links.new(hs.outputs['Image'],bc.inputs['Image']); nt.links.new(bc.outputs['Image'],co.inputs['Image'])
def grade_dusk(scene):
    scene.use_nodes=True; nt=scene.node_tree; bpy.context.view_layer.use_pass_mist=True
    for n in list(nt.nodes): nt.nodes.remove(n)
    rl=nt.nodes.new('CompositorNodeRLayers'); mx=nt.nodes.new('CompositorNodeMixRGB'); mx.inputs[2].default_value=(*hexc('#8c86c8'),1)
    pw=nt.nodes.new('CompositorNodeMath'); pw.operation='MULTIPLY'; pw.inputs[1].default_value=.55; nt.links.new(rl.outputs['Mist'],pw.inputs[0]); nt.links.new(pw.outputs[0],mx.inputs[0])
    nt.links.new(rl.outputs['Image'],mx.inputs[1])
    hs=nt.nodes.new('CompositorNodeHueSat'); hs.inputs['Saturation'].default_value=1.08; nt.links.new(mx.outputs[0],hs.inputs['Image'])
    gl=nt.nodes.new('CompositorNodeGlare'); gl.glare_type='FOG_GLOW'; gl.threshold=.9; gl.size=7; gl.mix=-.6; nt.links.new(hs.outputs['Image'],gl.inputs['Image'])
    co=nt.nodes.new('CompositorNodeComposite'); nt.links.new(gl.outputs['Image'],co.inputs['Image'])
def use_eevee(scene,samples=None):
    """Eevee (Next) in hoher Qualitaet: weiche Schatten, Raytracing, viele Durchgaenge"""
    scene.render.engine='BLENDER_EEVEE_NEXT'; e=scene.eevee
    e.taa_render_samples=int(samples or os.environ.get('EEVEE_SAMP',64))
    for k,v in (('use_shadows',True),('shadow_ray_count',3),('shadow_step_count',12),('use_raytracing',True),('ray_tracing_method','SCREEN'),
                ('use_gtao',True),('gtao_distance',2.0),('use_shadow_jitter_viewport',True),('volumetric_tile_size','4'),('use_bloom',False)):
        try: setattr(e,k,v)
        except Exception: pass
    try: e.ray_tracing_options.resolution_scale='1'; e.ray_tracing_options.use_denoise=True; e.fast_gi_method='GLOBAL_ILLUMINATION'; e.use_fast_gi=True
    except Exception: pass
    # Eevee rechnet indirektes Licht schwaecher -> Belichtung/Farbe angleichen
    scene['eevee_gain']=1
    if scene.world and scene.world.node_tree and not NIGHT:
        nt=scene.world.node_tree
        mx=[n for n in nt.nodes if n.type=='MIX_SHADER']
        if mx:  # Licht von der Welt (nicht der sichtbare Himmel): weicher, waermer, schwaecher
            src=mx[0].inputs[1].links[0].from_node if mx[0].inputs[1].links else None
            if src and src.type=='BACKGROUND':
                for l in list(src.inputs['Color'].links): nt.links.remove(l)
                src.inputs['Color'].default_value=(.62,.72,.95,1); src.inputs['Strength'].default_value=float(os.environ.get('EE_WORLD',.55))
    for o in bpy.data.objects:
        if o.type=='LIGHT' and o.data.type=='SUN' and not NIGHT: o.data.energy*=float(os.environ.get('EE_SUN',1.7))
    if not NIGHT:  # Ersatz fuer Licht, das vom hellen Boden zurueckstrahlt (Cycles rechnet das, Eevee nicht)
        sun=[o for o in bpy.data.objects if o.type=='LIGHT' and o.data.type=='SUN']
        if sun:
            r=sun[0].rotation_euler; bpy.ops.object.light_add(type='SUN',rotation=(R(180)-r.x*.35,0,r.z+R(180))); f=bpy.context.object
            f.data.energy=float(os.environ.get('EE_FILL',2.2)); f.data.color=(1,.88,.74); f.data.use_shadow=False
    for o in bpy.data.objects:
        if o.type=='LIGHT':
            try: o.data.shadow_soft_size=max(o.data.shadow_soft_size,.25); o.data.use_shadow_jitter=True
            except Exception: pass
def render(out,samples=32,pct=50):
    grade(sc)
    clear_cam()
    if FACEREG or PEOPLE: sc.frame_current=int(float(os.environ.get('STILL_T',2.5))*FPS)+1; face_update(sc)
    sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4
    if os.environ.get('ENGINE','').upper()=='EEVEE': use_eevee(sc,32)
    sc.render.resolution_x=1080; sc.render.resolution_y=1920; sc.render.resolution_percentage=pct
    sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'
    if NIGHT: sc.view_settings.exposure=.4
    if MOOD=='sunny' and not NIGHT: sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=-2.7
    if os.environ.get('ENGINE','').upper()=='EEVEE': sc.view_settings.exposure+=float(os.environ.get('EE_EXP',1.2))
    if os.environ.get('DIAG'): exec(open(os.environ['DIAGF']).read())
    os.makedirs(os.path.dirname(out),exist_ok=True); sc.render.filepath=out; bpy.ops.render.render(write_still=True); print('RENDER OK',out)
