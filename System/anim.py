import sys,os,json,math; HERE=os.environ.get('RBX') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
ORIG=os.environ['SHOT']; BASE=ORIG.split('_')[0].rstrip('w'); os.environ['VAR']=ORIG; N=int(os.environ['NFR']); OUTD=os.path.abspath(os.environ['OUTD'])
os.environ['SHOT']=BASE
src=open(HERE+'/stories.py').read().replace("render(OUT","pass #")
exec(compile(src,'s','exec'))
import bpy
from mathutils import Vector
sc=bpy.context.scene; c=sc.camera; bpy.context.view_layer.update()
CAMV=int(os.environ.get('CAMV',0) or 0)
if CAMV:
    _lk=c.location+(c.matrix_world.to_3x3()@Vector((0,0,-1)))*c.data.dof.focus_distance; _d=c.location-_lk
    def _rot(v,a): return Vector((v.x*math.cos(a)-v.y*math.sin(a),v.x*math.sin(a)+v.y*math.cos(a),v.z))
    if CAMV==1: _d=_d*.55; c.data.lens*=1.15                      # nah ran
    elif CAMV==2: _d=_rot(_d,R(32))                                # von der Seite
    elif CAMV==3: _d=_rot(_d,R(-32)); _d.z*=.55                    # andere Seite, tiefer
    elif CAMV==4: _d=_d*1.45                                       # weit
    c.location=_lk+_d; c.rotation_euler=(_lk-c.location).to_track_quat('-Z','Y').to_euler(); c.data.dof.focus_distance=_d.length
    bpy.context.view_layer.update()
look=c.location+ (c.matrix_world.to_3x3()@Vector((0,0,-1)))*c.data.dof.focus_distance
L=c.location.copy(); dirv=(L-look)
MOVES={'A1w':('up',.0),'A1':('push',.35),'A2':('orbit',.2),'A3':('push',.2),'A4':('push',.25),'A5':('pull',.25),'A6':('orbit',-.25),'A7':('push',.2),'A8':('push',.35),'A9':('push',.18),'A10':('push',.2),
 'B1':('rush',.9),'B2':('orbit',.55),'B2b':('push',.45),'B3':('rush',.6),'B4':('spiral',.5),'B5_1':('crane',.6),'B5':('push',.35),'B6':('orbit',-.6),'B7':('tilt',.5),'B8':('rush',.7)}
MOVES.update({'G1':('rush',.7),'G1b':('push',.15),'G2':('orbit',.4),'G3':('push',.4),'G4':('push',.3),'G5':('orbit',-.4),'G6':('pull',.3),'G7':('push',.3),'G8':('orbit',.3),
 'G8b':('push',.12),'G9':('push',.35),'G10':('rush',.5),'G11':('pull',.4),'G11b':('push',.15),'G12':('spiral',.4),'G12b':('push',.45),'G13':('push',.3)})
MOVES.update({'H1':('push',.3),'H1b':('push',.3),'H2':('push',.3),'H2b':('push',.2),'H3':('pull',.3),'H4':('orbit',.3),'H4b':('tilt',.4),'H5':('push',.3),'H6':('orbit',.3),'H6b':('push',.35),
 'H7':('crane',.25),'H8':('orbit',-.3),'H8b':('push',.3),'H9':('orbit',.3),'H10':('push',.3),'H10b':('push',.2),'H11':('push',.45),'H12':('pull',.3),'H13':('pull',.25)})
MOVES.update({'I1':('drone',.45),'I2':('glide',.15),'I3':('glide',.3),'I4':('glide',.35),'I5':('orbit',.35),'I6':('glide',.1),'I7':('glide',.15),'I8':('glide',.2),'I9':('glide',.35),'I10':('glide',.3),'I11':('glide',.25)})
MOVES.update({'C1':('drone',.3),'C2':('glide',.2),'C3':('glide',.25),'C4':('glide',.2),'C5':('glide',.25),'C6':('glide',.12),'C7':('glide',.25),'C8':('glide',.2),'C9':('glide',.15),'C10':('glide',.3)})
MOVES.update({'K1':('glide',.25),'K2':('glide',.15),'K3':('glide',.15),'K4':('orbit',.35),'K5':('glide',.2),'K6':('glide',.1),'K7':('crane',.3),'K8':('glide',.2),'K9':('glide',.2),'K10':('crane',.25),'K11':('glide',.15),'K12':('glide',.25),'K13':('glide',.12)})
MOVES.update({'L1':('glide',.25),'L2':('glide',.15),'L3':('glide',.15),'L4':('glide',.12),'L5':('glide',.15),'L6':('glide',.3),'L7':('glide',.2),'L8':('orbit',.3),'L9':('glide',.15),'L10':('glide',.12),'L11':('crane',.3),'L12':('glide',.2)})
MOVES.update(json.loads(os.environ.get('MOVES','{}')))
kind,amt=MOVES.get(ORIG,MOVES.get(BASE,('push',.3)))
VMOVES={1:('push',.25),2:('orbit',.35),3:('crane',.2),4:('track',.3)}
if CAMV in VMOVES and os.environ.get('VARMOVE','1')!='0': kind,amt=VMOVES[CAMV]
amt*=float(os.environ.get('MOVE_BOOST',1.8))   # dynamischer: schnellere Fahrten
SHAKE=max(float(os.environ.get('SHAKE',1.0)),float(os.environ.get('MINSHAKE',.6))); D0=dirv.length
def eo(t): return 1-(1-t)**3            # schnell rein, weich aus
def io(t): return t*t*(3-2*t)
def rotz(v,a): return Vector((v.x*math.cos(a)-v.y*math.sin(a),v.x*math.sin(a)+v.y*math.cos(a),v.z))
def pose(f):
    t=f/(max(1,N-1)); e=io(t); E=eo(t); tgt=look.copy()
    if kind=='push': p=L-dirv*amt*E
    elif kind=='pull': p=L+dirv*amt*(E-.6)
    elif kind=='rush': p=L+dirv*amt*(1-E)*1.6+Vector((0,0,D0*.25*amt*(1-E)))   # aus der Ferne reinrauschen
    elif kind=='orbit': p=look+rotz(dirv,amt*(e-.5))
    elif kind=='spiral': p=look+rotz(dirv,amt*(e-.5))*(1-.18*E)
    elif kind=='crane': p=L+Vector((0,0,D0*amt*(E-.3))); tgt=look+Vector((0,0,D0*amt*.4*(E-.3)))
    elif kind=='tilt': p=L+Vector((0,0,-D0*.04*(1-E))); tgt=look+Vector((0,0,-D0*amt*.5*(1-E)))
    elif kind=='glide':  # ruhige Dolly-Fahrt wie eine Game-Kamera (fast linear)
        g=.65*t+.35*e; fw=-dirv.normalized()*D0*amt*g; p=L+fw; tgt=look+fw*.5
    elif kind=='drone':  # Drohne sinkt langsam nach vorne ab
        g=.6*t+.4*e; p=L+Vector((0,D0*amt*g,-L.z*.55*g)); tgt=look+Vector((0,D0*amt*g*.5,0))
    elif kind=='track':  # seitliche Fahrt an der Figur vorbei
        rt=dirv.cross(Vector((0,0,1))).normalized(); p=L+rt*D0*amt*.5*(e-.5); tgt=look+rt*D0*amt*.15*(e-.5)
    elif kind=='up': p=L+Vector((0,-30*(1-e),45*(1-e)))
    else: p=L
    # Handkamera-Wackeln
    k=SHAKE*.012*D0
    fs=f*8/FPS
    p=p+Vector((k*(math.sin(fs*.9)+.5*math.sin(fs*2.3+1)),k*.6*math.sin(fs*1.3+2),k*(math.sin(fs*1.1+3)+.4*math.sin(fs*2.9))))
    return p,tgt
clear_cam(12)
ROLL=float(os.environ.get('ROLL',0))
# Gesichter-Zeitplan pro Szene: {tag: [(sekunde, emotion), ...]} – z.B. FTL='{"held":[[0,"neutral"],[1.2,"schock"]]}'
if os.environ.get('FTLFILE') and not os.environ.get('FTL'): os.environ['FTL']=json.dumps(json.load(open(os.environ['FTLFILE'])).get(ORIG,{}))
if os.environ.get('FTL'): FACE_TL.update({k:[tuple(x) for x in v] for k,v in json.loads(os.environ['FTL']).items()})
# Lippen/Gesten synchron zur Stimme: Startzeit dieser Einstellung aus shots.json (OUTD = vX/scN)
try:
    _vd=os.path.dirname(OUTD); _b=os.path.basename(OUTD)
    if os.environ.get('T0'): SPEECH['t0']=float(os.environ['T0'])
    elif _b.startswith('sc') and _b[2:].isdigit(): SPEECH['t0']=json.load(open(_vd+'/shots.json',encoding='utf-8'))[int(_b[2:])]['t0']
    SPEECH['words']=json.load(open(os.environ.get('TIMING') or _vd+'/timing.json',encoding='utf-8'))['words']
    print('SPEECH t0',SPEECH['t0'],len(SPEECH['words']))
except Exception as ex: print('SPEECH aus',ex)
face_handler()
# Kamera folgt einer laufenden Hauptfigur (mode 'go'), damit sie nicht aus dem Bild laeuft
FOLLOW=None
for _P in PEOPLE:
    if _P.get('mode')=='go' and _P.get('tag')=='held': FOLLOW=_P
_fol0=None
_MOVOBJ={m[0] for m in MOVERS}
_lens0=c.data.lens
_PW=[w['start']-SPEECH['t0'] for w in SPEECH['words'] if (w['text'].strip(' .,!?:;"').lower().startswith('hus') or any(ch.isdigit() for ch in w['text']))]
def _punch(f):
    t=f/FPS; m=1.0
    for ws in _PW:
        if 0<=t-ws<.5: m=max(m,1+.16*math.exp(-(t-ws)*6))
    return m
for f in range(N):
    sc.frame_set(f+1); p,tgt=pose(f)
    if FOLLOW is not None and os.environ.get('FOLLOW','1')!='0':
        _w=FOLLOW['root'].matrix_world.translation.copy()
        if _fol0 is None: sc.frame_set(1+int(N/2)); _fol0=FOLLOW['root'].matrix_world.translation.copy(); sc.frame_set(f+1); _w=FOLLOW['root'].matrix_world.translation.copy()
        _d=_w-_fol0; _d.z=0; p=p+_d; tgt=tgt+_d
    if p.z<.8: p.z=.8
    if os.environ.get('UNBLOCK','1')!='0':   # Hindernis zwischen Figur und Kamera? Kamera davor setzen
        _dg=bpy.context.evaluated_depsgraph_get(); _v=p-tgt; _L=_v.length
        if _L>3:
            _dn=_v/_L; _hit,_loc,_n,_i,_ob,_m=sc.ray_cast(_dg,tgt+_dn*2.5,_dn,distance=_L-2.5)
            if _hit and _ob is not None and _ob.type=='MESH' and max(_ob.dimensions)>6 and _ob.name.split('.')[0] not in ('cloud','rain','confetti'): p=_loc-_dn*.4
    c.data.lens=_lens0*_punch(f)
    c.data.keyframe_insert('lens',frame=f+1)
    c.location=p; q=(tgt-p).to_track_quat('-Z','Y').to_euler()
    q.rotate_axis('Z',R(1.2*SHAKE*math.sin(f*8/FPS*.7)+ROLL)); c.rotation_euler=q
    c.data.dof.focus_distance=(tgt-p).length
    c.keyframe_insert('location',frame=f+1); c.keyframe_insert('rotation_euler',frame=f+1)
    for o in list(bpy.data.objects):   # nichts darf der Kamerafahrt im Weg stehen
        if o.instance_type=='COLLECTION' and o.parent is None and o not in _MOVOBJ and (o.location-p).length<9 and not o.instance_collection.name.startswith('roadroad'): bpy.data.objects.remove(o)
if BASE=='A7':  # Lehrer rutscht
    import bpy
sc.frame_start=1; sc.frame_end=N
sc.render.engine='CYCLES'; sc.cycles.device='CPU';
if os.environ.get('GPU'):
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type=os.environ['GPU']; pr.get_devices()
    for d in pr.devices: d.use=(d.type!='CPU')
    sc.cycles.device='GPU'
sc.cycles.device=sc.cycles.device; sc.cycles.samples=int(os.environ.get('SAMP',10)); sc.cycles.use_denoising=True; sc.cycles.max_bounces=3; sc.render.use_persistent_data=True
if os.environ.get('ENGINE','').upper()=='EEVEE': use_eevee(sc)
sc.render.resolution_x=1080; sc.render.resolution_y=1920; sc.render.resolution_percentage=int(os.environ.get('PCT',67))
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'; grade(sc)
if NIGHT: sc.view_settings.exposure=.4
if os.environ.get('MOOD')=='sunny' and not NIGHT: sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=-2.7
if os.environ.get('ENGINE','').upper()=='EEVEE': sc.view_settings.exposure+=float(os.environ.get('EE_EXP',1.2))
os.makedirs(OUTD,exist_ok=True); sc.render.filepath=OUTD+'/f_'; sc.render.image_settings.file_format='JPEG'; sc.render.image_settings.quality=92
sc.render.use_overwrite=False   # nach Abbruch: fertige Frames überspringen
bpy.ops.render.render(animation=True); print('ANIM OK',ORIG,N)
