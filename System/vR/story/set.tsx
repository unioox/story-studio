// 11 WER LUEGT, WAECHST (German, Kevin Huss, ~65 s). First video in the FLAT look (cube heads, chunky bodies, sharp, saturated)
// with the flatcam camera grammar (cut ~1.5 s, walk-and-talk, punch-ins, frog views) and WUMMS growth on every lie.
// Story: in this town everybody who lies grows one metre per lie (fart guy, baker, Oma, the mayor up in the clouds, Papa, sister,
// teacher). Kevin never lied -> smallest in town. Huss training to lie fails. At the town fair the giants block everything.
// Oma asks "am I still pretty?" -> "the most beautiful Oma in the world" -> his first lie, he grows. End: "this is my best video" -> grows again.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {MOUTH} from './mouth';
import {SHOT_REAL as R, WORDS} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {Puff, Sparkle, Banner, Rathaus, Plaza, Chalkboard} from './props';
import {CityLife, reactors} from '../../engine/kits/suburb/life';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'luege/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
type Who = RobloxP['who'];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const gy = (x: number, z: number) => { if (z <= 4.27 || z >= 20.73) return 0.08; if ((z > 4.27 && z < 8.23) || (z > 16.77 && z < 20.73)) return 0.12; return 0; };
export const w = (i: number) => WORDS[i][1];
/** WUMMS growth: scale from s0 to s1 starting at t0, overshoot then settle (0.5 s) */
export const grow = (t: number, t0: number, s0: number, s1: number) => { const u = cl((t - t0) / 0.5); if (u <= 0) return s0; const b = 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2); return s0 + (s1 - s0) * b; };

// ---------------------------------------------------------------- places + growth beats
export const HOOK: V3 = [2.0, 0, 6.2];                         // the fart guy (sam) on the sidewalk, hook
export const T_HOOK = w(3) + 0.02;   // v2 (Aura stats: most viewers left at 0:01): the WUMMS on "waechst" at 0.85 s
export const T_HOOK_OLD = w(6) + 0.05, T_FART = w(22) + 0.95;     // "lügt" / after "gefurzt."
export const BAKER: V3 = [25.2, 0, 2.3], CUST: V3 = [25.0, 0, 6.0];
export const OMA_K: V3 = [-26, 0, 12.5];                      // knitting giant Oma on the road
export const MAYOR: V3 = [-64, 0, 12.5];
export const PAPA: V3 = [-0.4, 0, 1.6];
export const SIS: V3 = [7.0, 0, 6.0], KSIS: V3 = [8.5, 0, 6.3];
export const TEACH: V3 = [14.5, 0, 12.6];
export const KWALK0: V3 = [9.2, 0, 6.2];                       // 'kevin' walk start (towards +x)
export const KST: V3 = [16.0, 0, 6.2];                         // Kevin standing ('ehrlich', 'folgt')
export const MIR: V3 = [13.2, 0, 2.2];                         // the mirror in Kevin's front yard (Kevin at z 3.2 facing -z, twin at z 1.2)
export const BENCH: V3 = [-22.6, 0, 5.0];
export const KFEST: V3 = [12.4, 0, 8.6];
export const OMA_F: V3 = [18.0, 0, 11.0], KOMA: V3 = [11.0, 0, 9.5];
export const T_KGROW = w(163) + 0.75, T_KBIG = w(185) + 0.35;  // Kevin's first lie (in the silence) / "bestes Video"
export const S_OMA = 6.5, S_MAYOR = 20, S_BAKER = 4.2, S_PAPA = 3.4, S_SIS = 2.8, S_TEACH = 3.6;
/** shots on the town-hall plaza */
const PLZ = ['fest', 'frage', 'antwort', 'lacht', 'stolz', 'ende'];

type PP = RobloxP & {sc?: number};
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const T = f / 30, t = T, n = shotAt(f).name;
  const ppl: PP[] = [], X: React.ReactNode[] = [];
  const add = (c: PP, floor?: number): PP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const puffs = (k: string, p: V3, t0: number, s = 1.2, n2 = 6) => { for (let i = 0; i < Math.min(n2, 5); i++) { const a = i / 5 * Math.PI * 2; X.push(<Puff key={k + i} p={[p[0] + Math.cos(a) * 0.7 * s, p[1] + 0.12, p[2] + Math.sin(a) * 0.7 * s]} t={t} t0={t0 + i * 0.02} life={0.7} s={0.45 * s} col="#ffffff" />); } };   // v2: a ring of dust at the FEET (never over the face)
  const walkers = (zs: number[] = [18.6, 19.2, 4.6]) => ([['nina', 0, 1.0, -14], ['mom', 1, -0.9, 8], ['leo', 2, 1.1, -30], ['kid', 0, -1.0, 20], ['dad', 1, 0.9, -40], ['maya', 2, -1.05, -6]] as [Who, number, number, number][])
    .forEach(([who, li, v, x0], i) => { const z = zs[li % zs.length], x = -50 + ((((x0 + v * T) + 50) % 100) + 100) % 100;
      add({who, p: [x, 0, z], ry: v > 0 ? Math.PI / 2 : -Math.PI / 2, walk: Math.abs(v) * T / 0.5 + i, stepLen: 0.5, stride: 1, expr: 'smile'}); });
  const cars = () => X.push(<RCar key="c1" p={[-60 + 9 * (T % 14), 0, 11.1]} ry={0} col="#f2b632" />, <RCar key="c2" p={[60 - 8 * (T % 15), 0, 13.6]} ry={Math.PI} col="#3fae6a" />);

  // ===================================================== HOOK: the rule - a guy lies and shoots up one metre (WUMMS)
  if (n === 'hook' || n === 'typ') {
    const s = n === 'hook' ? grow(t, T_HOOK, 1, 1.55) : grow(t, T_FART, 1.55, 2.1);
    if (n === 'hook') { add({who: 'sam', p: HOOK, ry: 0, sc: s, expr: t > T_HOOK ? 'scared' : 'grin', talk: t < T_HOOK ? talk(T) * 0.6 : 0}); if (t > T_HOOK) puffs('hp', HOOK, T_HOOK); }
    else {   // walk-and-talk: Kevin walks towards the camera, the (already 1.55 m taller) guy behind him says it -> grows again
      const d = 1.05 * Math.max(0, t - R.typ), kp: V3 = [-7 + Math.min(d, 4.2), 0, 6.2];
      add({who: 'kevin', p: kp, ry: Math.PI / 2, walk: Math.min(d, 4.2) / 0.55, stepLen: 0.55, stride: d < 4.2 ? 1 : 0, expr: 'smile', talk: t < w(19) ? talk(T) : 0});
      const sp: V3 = [-9.6 + Math.min(d, 3.0), 0, 7.4];
      add({who: 'sam', p: sp, ry: Math.PI / 2 - (t > w(19) - 0.3 ? 0.9 : 0), sc: s, walk: Math.min(d, 3.0) / 0.5, stepLen: 0.5, stride: d < 3.0 ? 1 : 0, expr: t > T_FART ? 'scared' : 'grin', talk: t > w(19) - 0.1 && t < T_FART ? talk(T) : 0});
      if (t > T_FART) { puffs('fp', sp, T_FART); const hd = [sp[0], 0.12 + 1.9 * s, sp[2]]; X.push(<Sparkle key="bonk" p={[hd[0] + 0.3, hd[1] + 0.2, hd[2]]} s={0.6 * cl(1 - (t - T_FART - 0.3) / 0.6)} />); }
      }
  }
  // ===================================================== the baker: "Alles frisch von heute" - 8 m tall, hands the roll down
  if (n === 'baecker') {
    add({who: 'icecream', p: BAKER, ry: 0, sc: S_BAKER, expr: 'grin', talk: t > w(28) - 0.1 ? talk(T) : 0, hands: {r: {at: [-0.25, 1.0, 0.45]}, k: 1, kr: 1, kl: 0}});
    add({who: 'nina', p: CUST, ry: Math.PI, expr: 'wow', hands: {l: {at: [0.15, 1.55, 0.25]}, r: {at: [-0.15, 1.55, 0.25]}, k: 1}, look: 0, nod: -0.5});
    
  }
  // ===================================================== Oma knits with two street lamps (11 m tall, on the road)
  if (n === 'oma') {
    const oc = add({who: 'mrsgreen', p: OMA_K, ry: Math.PI / 2, sc: S_OMA * (t > w(39) ? 1 + 0.06 * Math.sin(Math.PI * cl((t - w(39)) / 0.4)) : 1), expr: 'smile', talk: t > w(37) - 0.1 ? talk(T) : 0,
      hands: {l: {at: [0.18, 1.05, 0.42]}, r: {at: [-0.18, 1.05, 0.42]}, k: 1}});
    const h = robloxPoint({...oc, p: [0, 0, 0]}, 'handL'), hr = robloxPoint({...oc, p: [0, 0, 0]}, 'handR'), wob = 0.15 * Math.sin(T * 9);
    X.push(<group key="needles" position={OMA_K} scale={S_OMA}>
      {[h, hr].map((q, i) => <mesh key={i} position={[q[0], q[1] + 0.05, q[2]]} rotation={[0.6 + (i ? wob : -wob), 0, i ? -0.5 : 0.5]}><cylinderGeometry args={[0.012, 0.012, 0.75, 6]} /><meshStandardMaterial color="#3a4048" metalness={0.6} /></mesh>)}
      {[h, hr].map((q, i) => <mesh key={'lt' + i} position={[q[0] + (i ? -0.18 : 0.18), q[1] + 0.36, q[2] + 0.2]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color="#fff4c8" emissive="#ffd880" emissiveIntensity={1} /></mesh>)}
      <mesh position={[(h[0] + hr[0]) / 2, h[1] - 0.2, h[2] + 0.05]}><boxGeometry args={[0.3, 0.3, 0.04]} /><meshStandardMaterial color="#e8507a" /></mesh>
      <mesh position={[0.5, 0.18, 0.6]}><sphereGeometry args={[0.18, 14, 10]} /><meshStandardMaterial color="#e8507a" roughness={1} /></mesh></group>);
    add({who: 'leo', p: [-17.5, 0, 6.4], ry: -Math.PI / 2 - 0.4, expr: 'wow', nod: -0.4}); 
  }
  // ===================================================== the mayor: Wahlkampf -> 40 m, his head in the clouds
  if (n === 'bm') {
    add({who: 'mayor', p: MAYOR, ry: Math.PI / 2, sc: S_MAYOR, expr: 'grin', talk: t > w(43) ? talk(T) : 0, hands: {r: {at: [-0.35, 1.7, 0.4]}, k: 1, kr: 1, kl: 0}});
    for (let i = 0; i < 9; i++) X.push(<mesh key={'cl' + i} position={[MAYOR[0] + (hsh(i) - 0.5) * 34, 22 + hsh(i + 2) * 5, MAYOR[2] + (hsh(i + 5) - 0.5) * 34]} scale={[6 + hsh(i) * 5, 2.5, 5 + hsh(i + 1) * 4]}>
      <sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} transparent opacity={0.92} /></mesh>);
    add({who: 'kid', p: [-50, 0, 6.2], ry: -Math.PI / 2, expr: 'wow', nod: -0.6}); 
  }
  // ===================================================== Papa: "in fünf Minuten fertig" - as tall as the house, on the phone
  if (n === 'papa') {
    const pc = add({who: 'dad', p: PAPA, ry: 0, sc: S_PAPA, expr: 'smile', talk: t > w(51) - 0.1 ? talk(T) : 0, hands: {r: {at: [-0.1, 1.35, 0.42]}, k: 1, kr: 1, kl: 0}, nod: 0.25});
    const hp = robloxPoint({...pc, p: [0, 0, 0]}, 'handR'); X.push(<group key="ph" position={[PAPA[0], gy(PAPA[0], PAPA[2]), PAPA[2]]} scale={S_PAPA}><mesh position={[hp[0], hp[1] + 0.06, hp[2] + 0.02]} rotation={[-0.6, 0, 0]}><boxGeometry args={[0.08, 0.15, 0.012]} /><meshStandardMaterial color="#14161c" emissive="#3a6aff" emissiveIntensity={0.3} /></mesh></group>);
    add({who: 'mom', p: [1.6, 0, 6.0], ry: Math.PI - 0.3, expr: 'angry', hands: {l: {at: [0.3, 1.0, 0.0]}, r: {at: [-0.3, 1.0, 0.0]}, k: 1}}); 
  }
  // ===================================================== sister holds Kevin's phone up high, Kevin jumps for it
  if (n === 'schwester') {
    const sc = add({who: 'maya', p: SIS, ry: Math.PI / 2 - 0.3, sc: S_SIS, expr: 'grin', talk: t > w(60) - 0.1 ? talk(T) : 0, hands: {r: {at: [-0.2, 2.1, 0.15]}, k: 1, kr: 1, kl: 0}});
    const hp = robloxPoint({...sc, p: [0, 0, 0]}, 'handR'); X.push(<group key="ph" position={[SIS[0], gy(SIS[0], SIS[2]), SIS[2]]} scale={S_SIS}><mesh position={[hp[0], hp[1] + 0.08, hp[2]]}><boxGeometry args={[0.07, 0.14, 0.012]} /><meshStandardMaterial color="#1f3a8a" /></mesh></group>);
    const jump = Math.max(0, Math.sin((t - R.schwester) * 7)) * 0.45;
    add({who: 'kevin', p: [KSIS[0], jump, KSIS[2]], ry: -Math.PI / 2 + 0.2, expr: 'angry', hands: {l: {at: [0.15, 2.0, 0.25]}, r: {at: [-0.15, 2.05, 0.25]}, k: 1}}, gy(KSIS[0], KSIS[2]) + jump);
    
  }
  // ===================================================== the teacher next to a giant board: "Das kommt nicht im Test dran"
  if (n === 'lehrer') {
    add({who: 'ollie', p: TEACH, ry: Math.PI - 0.15, sc: S_TEACH, expr: 'grin', talk: t > w(68) - 0.1 ? talk(T) : 0, hands: {r: {at: [-0.5, 1.3, 0.2]}, k: 1, kr: 1, kl: 0}});
    X.push(<group key="board" position={[TEACH[0] + 3.4, 0, TEACH[2] - 0.2]} scale={3.2}><Chalkboard p={[0, 0, 0]} ry={Math.PI + 0.2} text="TEST" /></group>);
    add({who: 'kid', p: [TEACH[0] - 2.4, 0, TEACH[2] - 3.4], ry: 0.4, expr: 'worried', nod: -0.5}); add({who: 'leo', p: [TEACH[0] + 0.6, 0, TEACH[2] - 3.9], ry: 0, expr: 'worried', nod: -0.5});
    
  }
  // ===================================================== Kevin: the smallest (walk-and-talk between giant legs), honest, folgt mir
  if (n === 'kevin') {
    const d = 1.0 * Math.max(0, t - R.kevin), kp: V3 = [KWALK0[0] + d, 0, 6.2];
    add({who: 'kevin', p: kp, ry: Math.PI / 2, walk: d / 0.55, stepLen: 0.55, stride: 1, expr: t > w(77) ? 'sad' : 'smile', talk: talk(T), look: -0.1});
    add({who: 'icecream', p: [8 + 0.8 * (t - R.kevin), 0, 11.0], ry: Math.PI / 2, sc: S_BAKER, walk: 0.8 * (t - R.kevin) / (0.5 * S_BAKER), stepLen: 0.5 * S_BAKER, stride: 1, expr: 'smile'});
    add({who: 'dad', p: [24 - 0.9 * (t - R.kevin), 0, 13.8], ry: -Math.PI / 2, sc: S_PAPA, walk: 0.9 * (t - R.kevin) / (0.5 * S_PAPA), stepLen: 0.5 * S_PAPA, stride: 1, expr: 'smile'});
    
  }
  if (n === 'ehrlich' || n === 'folgt') {
    add({who: 'kevin', p: KST, ry: 0, expr: n === 'folgt' ? 'grin' : t > w(92) ? 'angry' : 'smile', talk: talk(T), nod: n === 'ehrlich' && t > w(92) ? 0.08 : 0,
      hands: n === 'folgt' && t > w(102) - 0.2 ? {r: {at: [-0.12, 1.32, 0.62]}, k: 1, kr: 1, kl: 0} : undefined});
    
  }
  // ===================================================== huss training at the mirror (front yard): penguin / poker face / crossed fingers
  if (n === 'huss1' || n === 'huss2' || n === 'huss3') {
    const hussK = [108, 109, 110, 113, 114, 115, 117, 118, 119].reduce((a, i) => a + Math.max(0, 1 - Math.abs(t - w(i) - 0.06) / 0.11), 0);
    const pose = (side: number): Partial<RobloxP> => n === 'huss1' ? (t > w(111) - 0.1 ? {arms: {flex: 0.2, abd: 0.9 + 0.5 * Math.sin(t * 22), elbow: 0.1, k: 1}} : {arms: {flex: 1.2 * hussK, abd: 0.4 + 0.9 * hussK, elbow: 1.2, k: hussK}})
      : n === 'huss3' ? {hands: {l: {at: [0.06 * side, 0.95, -0.32]}, r: {at: [-0.06 * side, 0.97, -0.32]}, k: 1}} : {arms: {flex: 0.4 * hussK, abd: 0.5 * hussK, elbow: 1.4 * hussK, k: hussK}};
    const ex = n === 'huss2' ? (t > w(116) + 0.35 ? 'laugh' : 'angry') : n === 'huss3' ? 'worried' : (t > w(111) - 0.1 ? 'grin' : 'angry');
    add({who: 'kevin', p: [MIR[0], 0, MIR[2] + 1.0], ry: Math.PI, expr: ex as RobloxP['expr'], talk: n === 'huss1' && t > w(111) ? talk(T) : 0, ...pose(1)} as PP);
    add({who: 'kevin', p: [MIR[0], 0, MIR[2] - 1.0], ry: 0, expr: ex as RobloxP['expr'], talk: n === 'huss1' && t > w(111) ? talk(T) : 0, ...pose(-1)} as PP);   // the mirror image
    X.push(<group key="mirror" position={[MIR[0], 0.08, MIR[2]]}>{[[-0.62, 1.1, 0.08, 2.2], [0.62, 1.1, 0.08, 2.2], [0, 2.2, 1.32, 0.08], [0, 0.0, 1.32, 0.08]].map(([x, y, sx, sy], i) =>
      <mesh key={i} position={[x, y, 0]}><boxGeometry args={[sx, sy, 0.08]} /><meshStandardMaterial color="#d8a830" metalness={0.7} roughness={0.25} /></mesh>)}
      <mesh position={[0, 1.1, 0.0]}><planeGeometry args={[1.16, 2.12]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.12} roughness={0.02} metalness={0.4} side={THREE.DoubleSide} /></mesh>
      {[-0.5, 0.5].map((x) => <mesh key={'f' + x} position={[x, 0.05, 0.35]} rotation={[0.5, 0, 0]}><boxGeometry args={[0.06, 0.7, 0.06]} /><meshStandardMaterial color="#8a5a2a" /></mesh>)}</group>);
    if (n === 'huss3') for (let i = 0; i < 4; i++) { const u = ((t * 1.3 + hsh(i)) % 1); X.push(<mesh key={'sw' + i} position={[MIR[0] + (i % 2 ? 0.25 : -0.25), 1.95 - u * 0.4, MIR[2] - 1.0 + 0.3]} scale={[0.035, 0.05, 0.035]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#9fdcff" /></mesh>); }
  }
  // ===================================================== nothing: Kevin on a bench, the giants walk past
  if (n === 'nichts') {
    X.push(<group key="bench" position={[BENCH[0], 0.12, BENCH[2]]}>{[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.45, -0.15 + k * 0.15]}><boxGeometry args={[1.8, 0.05, 0.12]} /><meshStandardMaterial color="#a8723a" /></mesh>)}
      <mesh position={[0, 0.78, -0.28]} rotation={[-0.15, 0, 0]}><boxGeometry args={[1.8, 0.3, 0.05]} /><meshStandardMaterial color="#a8723a" /></mesh>{[-0.8, 0.8].map((x) => <mesh key={x} position={[x, 0.22, -0.05]}><boxGeometry args={[0.07, 0.45, 0.5]} /><meshStandardMaterial color="#2a2a2a" /></mesh>)}</group>);
    add({who: 'kevin', p: [BENCH[0], 0, BENCH[2] + 0.05], ry: 0, sit: 1, sitFix: true, expr: 'sad', nod: 0.25, talk: t > w(125) ? talk(T) : 0});
    add({who: 'mrsgreen', p: [-28 + 1.1 * (t - R.nichts), 0, 11.0], ry: Math.PI / 2, sc: S_OMA * 0.7, walk: 1.1 * (t - R.nichts) / (0.4 * S_OMA * 0.7), stepLen: 0.4 * S_OMA * 0.7, stride: 1, expr: 'smile'});
    add({who: 'ollie', p: [-11 - 1.0 * (t - R.nichts), 0, 14.4], ry: -Math.PI / 2, sc: S_TEACH, walk: 1.0 * (t - R.nichts) / (0.5 * S_TEACH), stepLen: 0.5 * S_TEACH, stride: 1, expr: 'grin'});
  }
  // ===================================================== the town fair: giants in the front row, Kevin behind them sees nothing
  if (n === 'fest') {
    X.push(<mesh key="stage" position={[11, 0.6, 18.6]} castShadow receiveShadow><boxGeometry args={[6, 1.2, 3]} /><meshStandardMaterial color="#c8202a" /></mesh>,
      <group key="ban" position={[11, 6.4, 19.6]} rotation={[0, Math.PI / 2, 0]}><Banner p={[0, 0, 0]} w={6.4} text="STADTFEST" sub="HEUTE · RATHAUS" /></group>);
    add({who: 'mayor', p: [11, 0, 18.6], ry: Math.PI, expr: 'laugh', talk: 0.4 * Math.max(0, Math.sin(t * 9))}, 1.2);
    ([['icecream', [6.4, 0, 12.6], S_BAKER], ['dad', [9.6, 0, 12.2], S_PAPA], ['ollie', [12.8, 0, 12.4], S_TEACH], ['maya', [15.6, 0, 12.0], S_SIS], ['sam', [17.8, 0, 12.3], 2.1]] as [Who, V3, number][])
      .forEach(([who, p, s], i) => add({who, p, ry: 0.05 * (i - 2), sc: s, expr: 'laugh', look: 0.2 * Math.sin(t + i)}));
    const jump = Math.max(0, Math.sin((t - R.fest) * 6.5)) * 0.5;
    add({who: 'kevin', p: [KFEST[0], jump, KFEST[2]], ry: 0, expr: 'sad', talk: talk(T), arms: {flex: 2.6 * (jump > 0.05 ? 1 : 0.2), abd: 0.4, elbow: 0.4, k: 1}}, jump);
  }
  // ===================================================== Oma asks, Kevin lies for the first time - and grows
  if (n === 'frage' || n === 'antwort' || n === 'lacht' || n === 'stolz' || n === 'ende') {
    const laugh = n === 'lacht' || n === 'stolz' || n === 'ende';
    add({who: 'mrsgreen', p: OMA_F, ry: -Math.PI / 2, sc: S_OMA, lean: n === 'frage' || n === 'antwort' ? 0.45 : 0.15, expr: laugh ? 'laugh' : n === 'antwort' && t > T_KGROW ? 'wow' : 'smile',
      talk: n === 'frage' && t > w(147) - 0.1 ? talk(T) : 0, hands: laugh ? {l: {at: [0.2, 1.4, 0.3]}, r: {at: [-0.2, 1.4, 0.3]}, k: 1} : undefined});
    const s = n === 'ende' ? grow(t, T_KBIG, 1.55, 6) : grow(t, T_KGROW, 1, 1.55);
    const d = n === 'stolz' ? 1.0 * Math.max(0, t - R.stolz) : n === 'ende' ? 1.5 : 0, kp: V3 = n === 'stolz' || n === 'ende' ? [KOMA[0] - d, 0, KOMA[2]] : KOMA;
    add({who: 'kevin', p: kp, ry: n === 'stolz' || n === 'ende' ? -Math.PI / 2 : Math.PI / 2, sc: s, walk: n === 'stolz' ? d / 0.55 : 0, stepLen: 0.55, stride: n === 'stolz' ? 1 : 0,
      expr: n === 'antwort' ? (t > T_KGROW ? 'wow' : 'smile') : laugh ? 'laugh' : 'smile', talk: n !== 'frage' ? talk(T) : 0, look: n === 'frage' ? 0.3 : 0});
    if (n === 'antwort' && t > T_KGROW) puffs('kg', KOMA, T_KGROW, 1.3, 8);
    if (n === 'ende' && t > T_KBIG) puffs('kb', kp, T_KBIG, 3.5, 10);
    if (laugh) for (let i = 0; i < 6; i++) { const u = ((t - R.lacht) * 0.5 + hsh(i)) % 1; X.push(<Sparkle key={'h' + i} p={[OMA_F[0] - 3 + (hsh(i + 3) - 0.5) * 4, 3 + u * 6, OMA_F[2] + (hsh(i + 5) - 0.5) * 4]} s={0.9 * Math.sin(Math.PI * u)} />); }
    ([['nina', [7.6, 0, 13.5], 0.6], ['leo', [8.6, 0, 6.0], 1.2], ['kid', [14.0, 0, 6.2], -0.6]] as [Who, V3, number][]).forEach(([who, p, ry]) => add({who, p, ry, expr: n === 'antwort' && t > T_KGROW ? 'wow' : 'smile'}));
  }

  // v2 (user: "bei den Top-Kanaelen ist jedes Bild voll"): reacting extras around the main action + automatic town life
  const RX: Record<string, [V3, 'funny' | 'shock' | 'happy' | 'calm', number, number]> = {hook: [HOOK, 'funny', 3, 3.0], typ: [[-6.6, 0, 7.4], 'funny', 3, 4.0], baecker: [CUST, 'shock', 3, 3.0],
    oma: [OMA_K, 'shock', 4, 9], papa: [PAPA, 'funny', 3, 5.5], schwester: [SIS, 'funny', 2, 3.5], lehrer: [TEACH, 'shock', 3, 6], ehrlich: [KST, 'calm', 2, 3.4], folgt: [KST, 'happy', 2, 3.4], nichts: [BENCH, 'funny', 2, 4.5]};
  if (RX[n]) { const [c, m, k, r] = RX[n]; reactors(c, cam, t, m, k, r, n.length).forEach((x) => ppl.push(x as PP)); }
  const plz = PLZ.includes(n);
  const clearC: [number, number, number][] = ppl.map((c) => [c.p[0], c.p[2], 1.4 * Math.max(1, (c.sc ?? 1) * 0.7)]);
  return (<>
    {plz ? <><Suburb night={false} skip={[13, 14]} clear={[2.5, 23.5]} flat /><Rathaus x={11} z={21.2} t={T} />
      <Plaza x0={2.5} x1={23.5} beds={[[3.2, 6.4, 13.2, 16.2], [20.6, 23.2, 13.6, 16.2]]} benches={[[4.6, 19.7, Math.PI], [19.4, 19.7, Math.PI]]} lamps={[[3.4, 10.0], [23.2, 16.0], [6.2, 16.1], [16.0, 16.1]]} trees={[[4.8, 14.7]]} /></>
      : <Suburb night={false} flat />}
    <Woods /><Hills /><Clouds />
    {!['huss1', 'huss2', 'huss3'].includes(n) && <CityLife t={T} cam={cam} clear={clearC} density={2.0} cars={!['schwester', 'lehrer'].includes(n)} x0={-70} x1={50} />}
    {ppl.map((c, i) => { const s = c.sc ?? 1; return s !== 1 ? <group key={'p' + i + c.who} position={c.p} scale={s}><Roblox c={{...c, p: [0, 0, 0]}} /></group> : <Roblox key={'p' + i + c.who} c={c} />; })}
    {X}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

/** growth label "+1 METER" pops next to the subtitles on every lie */
const GROW_AT: [number, string][] = [[T_HOOK, '+1 METER'], [T_FART, '+1 METER'], [T_KGROW, '+1 METER']];
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const t = f / 30, k = width / 1080, g = GROW_AT.find(([a]) => t >= a && t < a + 1.3), font = '"Archivo Black", Impact, sans-serif';
  const tu = cl(t / 0.15), tout = cl((t - 2.6) / 0.25);
  return (<>
    {t < 2.85 && !g && <div style={{position: 'absolute', top: height * 0.1, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: 104 * k * (0.85 + 0.15 * tu), lineHeight: 1.05, color: '#ffd21f',
      WebkitTextStroke: `${14 * k}px #000`, paintOrder: 'stroke fill', opacity: 1 - tout}}>WER LÜGT,<br />WÄCHST 📏</div>}
    {g && (() => { const u = cl((t - g[0]) / 0.18), out = cl((t - g[0] - 1.0) / 0.3), sc = (0.4 + 0.6 * u + 0.18 * Math.sin(Math.PI * u)) * (1 - out);
      return <div style={{position: 'absolute', top: height * 0.17, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: 110 * k, color: '#ffd21f',
        WebkitTextStroke: `${14 * k}px #000`, paintOrder: 'stroke fill', transform: `scale(${sc}) rotate(-4deg)`, opacity: 1 - out}}>{g[1]}</div>; })()}
  </>);
};
