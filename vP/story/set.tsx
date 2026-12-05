// 09 HUSS-TANZ AUFNEHMEN (German, Kevin Huss, ~58 s).
// "In dieser Stadt nimmt jeder den Huss-Tanz auf. Jeder. Ausser mir. Weil jedes Mal, wenn ich ihn aufnehme, irgendwas explodiert."
// Hook = the trend itself (same choreo + low phone angle + REC frame). Bakery -> flour, fountain -> to the moon, mayor -> bald, the law,
// world record live at night, blackout, only Kevin's phone has battery, he presses record -> the power plant explodes -> power back on.
// End: he may record now - he just has to warn people first (everybody dives for cover).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {SkyDome} from '../../engine/kits/suburb/sky';

import type {Stage} from './stage';
import {MOUTH} from './mouth';
import {BEAT, BEAT0, SHOT_REAL as R, WORDS} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {Sunglasses, Puff, Fountain, Banner} from './props';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'huss/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
type Who = RobloxP['who'];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const gy = (x: number, z: number) => { if (z <= 4.27 || z >= 20.73) return 0.08; if ((z > 4.27 && z < 8.23) || (z > 16.77 && z < 20.73)) return 0.12; return 0; };
const w = (i: number) => WORDS[i][1];
const face = (c: RobloxP): [V3, number] => { const a = robloxPoint(c, 'earL'), b = robloxPoint(c, 'earR'), wd = Math.hypot(a[0] - b[0], a[2] - b[2]);
  return [[(a[0] + b[0]) / 2 + Math.sin(c.ry) * wd * 0.52, (a[1] + b[1]) / 2 + 0.04 * wd / 0.45, (a[2] + b[2]) / 2 + Math.cos(c.ry) * wd * 0.52], wd / 0.45]; };
const hand = (c: RobloxP, side: 'R' | 'L' = 'R'): V3 => robloxPoint(c, side === 'R' ? 'handR' : 'handL');

// ---------------------------------------------------------------- places
export const KEV: V3 = [0, 0, 10.0];                   // Kevin in the middle of the dancing crowd (hook)
export const FRONT: [Who, V3][] = [['nina', [-1.2, 0, 11.6]], ['leo', [1.2, 0, 11.6]], ['maya', [-2.5, 0, 11.6]], ['sam', [2.5, 0, 11.6]]];   // gap in the middle: Kevin behind it
export const ROW2: [Who, V3][] = [['mom', [-2.6, 0, 10.0]], ['kid', [-1.3, 0, 10.0]], ['dad', [1.3, 0, 10.0]], ['icecream', [2.6, 0, 10.0]]];
export const ROW3: [Who, V3][] = [['ollie', [-3.25, 0, 8.4]], ['mrsgreen', [-1.95, 0, 8.4]], ['leo', [-0.65, 0, 8.4]], ['nina', [0.65, 0, 8.4]], ['kid', [1.95, 0, 8.4]], ['mom', [3.25, 0, 8.4]]];
export const CROWD = [...FRONT, ...ROW2, ...ROW3];
export const STALL: V3 = [12.0, 0, 5.0], BAKER: V3 = [12.0, 0, 4.55], KB: V3 = [12.6, 0, 7.0];       // bakery stall / Kevin's selfie spot
export const FOUNT: V3 = [0, 0, 12.5], KF: V3 = [-1.6, 0, 9.6], MOON: V3 = [0, 150, 12.5];
export const MAY: V3 = [-3.4, 0, 6.2], KM: V3 = [-2.2, 0, 6.9];
export const SIGNP: V3 = [5.2, 0, 5.4], KS: V3 = [3.9, 0, 6.6], MS: V3 = [6.75, 0, 6.5];
export const KN: V3 = [-5.4, 0, 13.4], MN: V3 = [-4.3, 0, 12.7];      // night: Kevin + the mayor at the side of the record
export const PLANT: V3 = [0, 0, -82];
const B_STROM = w(90), B_BOOM = 46.75, B_ON = 48.4, B_DIVE = 55.0;

// ---------------------------------------------------------------- the trend dance (arms FK + squat) on the 140 BPM grid
type Pose = {a: [number, number, number]; sq: number; lean?: number; knee?: boolean};
const POSES: Record<string, Pose> = {
  groove: {a: [0.5, 0.1, 1.5], sq: 0.12}, claws: {a: [0.3, 1.3, 1.9], sq: 0.35}, W: {a: [0.2, 1.6, 1.6], sq: 0.3}, X: {a: [1.3, -0.35, 0.5], sq: 0.25},
  face: {a: [1.7, -0.15, 2.3], sq: 0.2, lean: 0.1}, out: {a: [0.1, 1.45, 0.15], sq: 0.3}, low: {a: [-0.2, 0.6, 0.4], sq: 0.45, lean: 0.25},
  knee: {a: [0.6, 0.9, 1.2], sq: 0.05, knee: true}, cross: {a: [1.1, -0.3, 0.9], sq: 0.25, lean: 0.15}, stomp: {a: [0.2, 0.4, 0.2], sq: 0.4}, final: {a: [0.8, 1.0, 1.4], sq: 0.55, lean: 0.2},
};
const SEQ: [number, string][] = [[-99, 'groove'], [8, 'claws'], [10, 'W'], [12, 'X'], [13, 'face'], [14, 'W'], [16, 'out'], [18, 'low'], [19, 'knee'], [21, 'cross'], [22, 'stomp'], [23, 'final']];
/** beat -> choreo beat (after the first pass the routine loops claws .. final) */
const cb = (b: number) => b < 24 ? b : 8 + ((b - 24) % 16);
const poseIdx = (b: number) => { let i = 0; for (let k = 0; k < SEQ.length; k++) if (b >= SEQ[k][0]) i = k; return i; };
/** dance pose at time t; k = how much (0..1); off = beats of offset (crowd variety stays on the grid) */
export function dance(t: number, k = 1, freezeAt = 1e9): Partial<RobloxP> {
  if (k <= 0) return {};
  const tt = Math.min(t, freezeAt), b0 = (tt - BEAT0) / BEAT, b = cb(b0), i = poseIdx(b), cur = POSES[SEQ[i][1]], prev = POSES[SEQ[Math.max(0, i - 1)][1]], u = i ? sm((b - SEQ[i][0]) / 0.3) : 1;
  const L = (x: number, y: number) => x + (y - x) * u, bounce = 0.5 + 0.5 * Math.cos(2 * Math.PI * b0);
  const shimmy = SEQ[i][1] === 'out' ? 0.18 * Math.sin(2 * Math.PI * b0) : 0;
  return {arms: {flex: L(prev.a[0], cur.a[0]) * k, abd: L(prev.a[1], cur.a[1]) * k, elbow: L(prev.a[2], cur.a[2]) * k, k}, sit: (L(prev.sq, cur.sq) + 0.1 * bounce) * k, sitFix: true,
    lean: L(prev.lean ?? 0, cur.lean ?? 0) * k, tilt: shimmy * k, nod: (0.08 * bounce - 0.02) * k, ...(cur.knee ? {walk: (b - 19) * 0.5, stepLen: 0.01, stride: k, run: 1} : {})};
}

// ---------------------------------------------------------------- props
const Phone: React.FC<{p: V3; ry: number; on?: boolean; rec?: boolean; s?: number}> = ({p, ry, on = true, rec, s = 1}) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  <mesh castShadow><boxGeometry args={[0.085, 0.17, 0.012]} /><meshStandardMaterial color="#14161c" metalness={0.5} roughness={0.3} /></mesh>
  <mesh position={[0, 0, 0.0065]}><planeGeometry args={[0.075, 0.155]} /><meshStandardMaterial color={on ? '#9fd4ff' : '#05060a'} emissive={on ? '#7ab8ff' : '#000'} emissiveIntensity={on ? 1.4 : 0} /></mesh>
  <mesh position={[0, 0, -0.0065]} rotation={[0, Math.PI, 0]}><planeGeometry args={[0.075, 0.155]} /><meshStandardMaterial color={on ? '#9fd4ff' : '#05060a'} emissive={on ? '#7ab8ff' : '#000'} emissiveIntensity={on ? 1.4 : 0} /></mesh>
  {rec && <mesh position={[0.025, 0.06, 0.008]}><circleGeometry args={[0.008, 10]} /><meshBasicMaterial color="#ff2020" /></mesh>}
</group>);
/** phone on a tripod (everybody records) */
const Tripod: React.FC<{p: V3; ry: number; on?: boolean; h?: number}> = ({p, ry, on = true, h = 1.1}) => (<group position={p} rotation={[0, ry, 0]}>
  {[0, 2.09, 4.19].map((a) => <mesh key={a} position={[Math.sin(a) * 0.18, h / 2, Math.cos(a) * 0.18]} rotation={[Math.cos(a) * 0.32, 0, -Math.sin(a) * 0.32]}><cylinderGeometry args={[0.012, 0.012, h + 0.05, 5]} /><meshStandardMaterial color="#222" /></mesh>)}
  <Phone p={[0, h + 0.12, 0]} ry={0} on={on} rec={on} s={1.4} />
</group>);
/** a market stall: counter, awning, BÄCKEREI sign, bread */
const Stall: React.FC<{p: V3}> = ({p}) => { const tex = React.useMemo(() => cTex(1024, 256, (g) => { g.fillStyle = '#fff6e0'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#8a4a1a'; g.lineWidth = 18; g.strokeRect(9, 9, 1006, 238);
    g.fillStyle = '#8a4a1a'; g.font = '900 150px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('BÄCKEREI', 512, 185); }), []);
  return (<group position={p}>
    <mesh position={[0, 0.55, 0.3]} castShadow receiveShadow><boxGeometry args={[2.6, 1.0, 0.7]} /><meshStandardMaterial color="#c8925a" roughness={0.8} /></mesh>
    {[-1.25, 1.25].map((x) => [-0.2, 0.6].map((z) => <mesh key={x + ':' + z} position={[x, 1.35, z]}><cylinderGeometry args={[0.04, 0.04, 2.6, 6]} /><meshStandardMaterial color="#6a4a2a" /></mesh>))}
    {Array.from({length: 8}, (_, i) => <mesh key={'aw' + i} position={[-1.3 + i * 0.37 + 0.18, 2.62, 0.2]} rotation={[0.28, 0, 0]}><boxGeometry args={[0.37, 0.04, 1.3]} /><meshStandardMaterial color={i % 2 ? '#ffffff' : '#d8202a'} /></mesh>)}
    <mesh position={[0, 2.95, 0.88]}><planeGeometry args={[2.4, 0.6]} /><meshStandardMaterial map={tex} /></mesh>
    {Array.from({length: 9}, (_, i) => <mesh key={'br' + i} position={[-1.0 + (i % 5) * 0.5, 1.1, 0.15 + Math.floor(i / 5) * 0.3]} scale={[0.16, 0.08, 0.1]} castShadow><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#c8823a" roughness={0.8} /></mesh>)}
  </group>); };
const cTex = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
/** the law sign: GESETZ NR. 1 + crossed-out Kevin + "KEIN HUSS-TANZ FÜR KEVIN" */
const LawSign: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => { const tex = React.useMemo(() => cTex(768, 1024, (g) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, 768, 1024); g.strokeStyle = '#d8121e'; g.lineWidth = 28; g.strokeRect(14, 14, 740, 996);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 96px "Archivo Black", Impact, sans-serif'; g.fillText('GESETZ', 384, 150); g.fillText('NR. 1', 384, 260);
    // Kevin pictogram: red cap, head, orange shirt + phone
    g.fillStyle = '#f2c8a0'; g.fillRect(304, 340, 160, 150); g.fillStyle = '#d8202a'; g.fillRect(290, 320, 190, 50); g.fillRect(440, 345, 80, 22);
    g.fillStyle = '#111'; g.fillRect(345, 395, 18, 26); g.fillRect(405, 395, 18, 26); g.fillStyle = '#ff7a1a'; g.fillRect(270, 495, 230, 190); g.fillStyle = '#1f4fb0'; g.fillRect(290, 685, 190, 110);
    g.fillStyle = '#14161c'; g.fillRect(505, 520, 60, 110);
    g.strokeStyle = '#d8121e'; g.lineWidth = 34; g.beginPath(); g.arc(384, 560, 250, 0, 7); g.stroke(); g.beginPath(); g.moveTo(208, 384); g.lineTo(560, 736); g.stroke();
    g.fillStyle = '#d8121e'; g.font = '900 64px "Archivo Black", Impact, sans-serif'; g.fillText('KEIN HUSS-TANZ', 384, 900); g.fillText('FÜR KEVIN!', 384, 975); }), []);
  return (<group position={p} rotation={[0, ry, 0]}>
    {[-0.6, 0.6].map((x) => <mesh key={x} position={[x, 1.2, -0.02]} castShadow><cylinderGeometry args={[0.05, 0.05, 2.4, 8]} /><meshStandardMaterial color="#8a8f98" metalness={0.6} roughness={0.4} /></mesh>)}
    <mesh position={[0, 2.25, 0.02]} castShadow><boxGeometry args={[1.5, 2.0, 0.04]} /><meshStandardMaterial color="#ddd" /></mesh>
    <mesh position={[0, 2.25, 0.045]}><planeGeometry args={[1.44, 1.92]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>
  </group>); };
/** the power plant on the horizon (2 cooling towers, a hall, a chimney with red lights); boom = 0..1 explosion */
const Plant: React.FC<{p: V3; lit: boolean; boom: number; t: number}> = ({p, lit, boom, t}) => (<group position={p}>
  {[-24, 18].map((x) => <mesh key={x} position={[x, 22, 0]}><cylinderGeometry args={[11, 15, 44, 32, 1, true]} /><meshStandardMaterial fog={false} color="#b8b4ac" roughness={0.9} side={THREE.DoubleSide} /></mesh>)}
  <mesh position={[0, 9, 14]}><boxGeometry args={[40, 18, 16]} /><meshStandardMaterial fog={false} color="#8a8f98" roughness={0.8} /></mesh>
  <mesh position={[30, 35, 10]}><cylinderGeometry args={[2, 3, 70, 16]} /><meshStandardMaterial fog={false} color="#c8c4bc" /></mesh>
  {[20, 45, 69].map((y) => <mesh key={y} position={[30, y, 10]}><sphereGeometry args={[1.2, 8, 6]} /><meshBasicMaterial fog={false} color={Math.floor(t * 1.5) % 2 ? '#ff2020' : '#5a0a0a'} /></mesh>)}
  {lit && Array.from({length: 14}, (_, i) => <mesh key={'win' + i} position={[-18 + i * 2.8, 10 + (i % 2) * 4, 22.05]}><planeGeometry args={[1.6, 1.8]} /><meshBasicMaterial fog={false} color="#ffd890" /></mesh>)}
  {lit && [-24, 18].map((x) => <mesh key={'st' + x} position={[x, 50 + 4 * Math.sin(t), 0]} scale={[12, 6, 12]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial fog={false} color="#e8e8ec" transparent opacity={0.55} /></mesh>)}
  {boom > 0 && boom < 1 && <>
    {Array.from({length: 9}, (_, i) => { const a = i * 0.7, r = boom * (30 + 24 * hsh(i)); return <mesh key={'fb' + i} position={[Math.cos(a) * r * 0.6, 20 + boom * 40 * hsh(i + 3), 14 + Math.sin(a) * r * 0.3]} scale={(6 + 20 * boom) * (0.6 + 0.6 * hsh(i + 7))}>
      <sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial fog={false} color={i % 3 ? '#ffb020' : '#ff4a10'} transparent opacity={1 - boom * 0.8} /></mesh>; })}
    <pointLight position={[0, 40, 40]} intensity={900 * (1 - boom)} distance={160} decay={1.2} color="#ffa040" /></>}
  {boom >= 0.6 && Array.from({length: 6}, (_, i) => <mesh key={'sm' + i} position={[(i - 2.5) * 10, 40 + boom * 50 + i * 6, 10]} scale={18 + i * 3}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial fog={false} color="#3a3a40" transparent opacity={0.6} /></mesh>)}
</group>);

// ---------------------------------------------------------------- the set
export const SetBefore: React.FC<P> = ({f}) => {
  const T = f / 30, t = T, n = shotAt(f).name;
  const ppl: RobloxP[] = [], X: React.ReactNode[] = [];
  const add = (c: RobloxP, floor?: number): RobloxP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const selfie = (c: RobloxP, rec = true) => { const h = hand(c); X.push(<Phone key={'ph' + c.who + h[0].toFixed(1)} p={[h[0], h[1] + 0.05, h[2]]} ry={c.ry + Math.PI} rec={rec} />); };
  const SELFIE = {r: {at: [-0.12, 1.25, 0.5] as V3}, k: 1, kr: 1, kl: 0};
  const night = t >= R.rekord, dark = t >= B_STROM && t < B_ON, street = true;

  // ===================================================== HOOK: the whole town dances the trend + records it
  if (['hook', 'pull', 'still', 'explo'].includes(n)) {
    const scatter = n === 'explo' ? sm((t - w(20) - 0.1) / 0.3) : 0;   // "...irgendwas explodiert": the neighbours jump away from Kevin
    CROWD.forEach(([who, p], i) => { const near = Math.hypot(p[0] - KEV[0], p[2] - KEV[2]) < 2.4, away: V3 = near ? [p[0] + Math.sign(p[0] - KEV[0] + 0.01) * 1.2 * scatter, 0, p[2] + 0.4 * scatter] : p;
      add({who, p: away, ry: 0, expr: near && scatter > 0.3 ? 'scared' : i % 3 ? 'grin' : 'laugh', ...(near && scatter > 0.3 ? {lean: -0.2} : dance(t, 1))} as RobloxP); });
    [[-1.9, 13.4], [2.1, 13.5], [-4.0, 12.6], [4.2, 12.7], [-4.3, 9.6], [4.4, 9.7]].forEach(([x, z], i) => X.push(<Tripod key={'tp' + i} p={[x, 0, z]} ry={Math.PI} />));
    const kc = add({who: 'kevin', p: KEV, ry: 0, expr: n === 'explo' ? (t > w(20) ? 'scared' : 'worried') : 'sad', hands: n === 'explo' ? SELFIE : {r: {at: [-0.15, 0.95, 0.3]}, k: 1, kr: 1, kl: 0},
      nod: n === 'still' ? 0.12 : 0, look: n === 'still' ? 0.25 * Math.sin(t * 2) : 0} as RobloxP);
    selfie(kc, false);
  }
  // ===================================================== 1st recording: the bakery -> flour everywhere
  if (n === 'baecker') {
    const boom = t - 9.35;
    X.push(<Stall key="stall" p={[STALL[0], gy(STALL[0], STALL[2]), STALL[2]]} />);
    add({who: 'icecream', p: BAKER, ry: 0, expr: boom > 0 ? 'blank' : 'smile', hands: boom < 0 ? {l: {at: [0.25, 1.15, 0.45]}, r: {at: [-0.25, 1.15, 0.45]}, k: 1} : undefined});
    const kc = add({who: 'kevin', p: KB, ry: 0.2, expr: boom > 0 ? 'scared' : 'grin', hands: SELFIE, ...(boom < 0 && t > 8.6 ? dance(t, 0.6) : {}), lean: boom > 0 && boom < 0.4 ? -0.25 : 0} as RobloxP);
    selfie(kc, t > 8.6);
    if (boom > 0) { for (let i = 0; i < 10; i++) X.push(<Puff key={'fl' + i} p={[STALL[0] + (hsh(i) - 0.5) * 3, 0.3 + hsh(i + 5) * 1.5, STALL[2] + (hsh(i + 9) - 0.5) * 2]} t={t} t0={9.35 + i * 0.03} life={2.6} s={2.2} col="#ffffff" />);
      for (let i = 0; i < 60; i++) { const y = 6 - ((t - 9.35) * (0.8 + hsh(i) * 0.6) + hsh(i + 1) * 6) % 6.5; X.push(<mesh key={'fd' + i} position={[STALL[0] - 4 + hsh(i + 2) * 8, Math.max(0.15, y), STALL[2] - 1 + hsh(i + 3) * 5]} scale={0.035}><boxGeometry /><meshBasicMaterial color="#ffffff" /></mesh>); } }
  }
  // ===================================================== 2nd recording: the fountain -> to the moon
  if (n === 'brunnen' || n === 'mond') {
    const g = sm((t - 12.85) / 0.6), top = 0.6 + g * (MOON[1] - 2);
    X.push(<Fountain key="fo" p={FOUNT} t={T} />);
    if (g > 0) X.push(<mesh key="jet" position={[FOUNT[0], (0.6 + top) / 2, FOUNT[2]]}><cylinderGeometry args={[0.7, 1.1, top - 0.6, 20, 1, true]} /><meshStandardMaterial color="#9fdcff" emissive="#6fbfff" emissiveIntensity={0.25} transparent opacity={0.85} roughness={0.1} /></mesh>);
    X.push(<group key="moon" position={MOON}><mesh scale={14}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#f2efe4" emissive="#f2efe4" emissiveIntensity={0.35} roughness={0.9} /></mesh>
      {[[4, 3], [-5, -2], [2, -6], [-3, 6]].map(([x, z], i) => <mesh key={i} position={[x, -13.2, z]} rotation={[Math.PI / 2, 0, 0]} scale={2 + i}><circleGeometry args={[1, 16]} /><meshBasicMaterial color="#cdc6b0" /></mesh>)}
      {n === 'mond' && Array.from({length: 18}, (_, i) => { const a = i * 0.35, u = ((t - R.mond) * 1.4 + hsh(i)) % 1; return <mesh key={'sp' + i} position={[Math.cos(a) * (6 + u * 14), -14 - u * 4, Math.sin(a) * (6 + u * 14)]} scale={0.9}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#cfefff" /></mesh>; })}</group>);
    const kc = add({who: 'kevin', p: KF, ry: 0.35, expr: g > 0 ? 'wow' : 'grin', hands: SELFIE, ...(g <= 0 && t > 12.25 ? dance(t, 0.6) : {})} as RobloxP); selfie(kc, t > 12.25);
    if (g > 0) X.push(...Array.from({length: 24}, (_, i) => { const u = ((t - 12.85) * 0.9 + hsh(i)) % 1; return <mesh key={'dr' + i} position={[FOUNT[0] + (hsh(i + 4) - 0.5) * 6, 14 - u * 14, FOUNT[2] + (hsh(i + 8) - 0.5) * 6]} scale={0.06}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#bfe8ff" /></mesh>; }));
  }
  // ===================================================== 3rd recording: only pressed record -> the mayor is bald
  if (n === 'bm' || n === 'glatze') {
    const poof = t - 17.15, bald = poof > 0.12;
    const mc = add({who: bald ? 'mayorbald' : 'mayor', p: MAY, ry: 0.35, expr: bald ? 'scared' : 'smile', hands: bald && t > 18.3 ? {l: {at: 'ear'}, r: {at: 'ear'}, k: 1} : undefined} as RobloxP);
    const kc = add({who: 'kevin', p: KM, ry: -0.25, expr: bald ? 'scared' : 'smile', hands: SELFIE} as RobloxP); selfie(kc, t > 16.6);
    if (poof > 0) { const hd = robloxPoint(mc, 'head'); X.push(...[0, 1, 2, 3, 4].map((i) => <Puff key={'pf' + i} p={[hd[0] + (hsh(i) - 0.5) * 0.6, hd[1] - 0.2, hd[2] + (hsh(i + 3) - 0.5) * 0.6]} t={t} t0={17.15 + i * 0.03} life={1.4} s={1.0} col="#4a4a50" />));
      // the top hat flies up and comes back down, smoking
      const u = t - 17.15, y = hd[1] + 0.3 + 9 * u - 6 * u * u, land = y < 0.15;
      X.push(<group key="hat" position={[MAY[0] + 1.2 * Math.min(u, 1.6), land ? gy(MAY[0] + 1.9, MAY[2]) + 0.02 : y, MAY[2] + 0.6]} rotation={[land ? Math.PI / 2 : u * 7, 0, u * 3]}>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.22, 0.22, 0.6, 18]} /><meshStandardMaterial color="#18181c" /></mesh><mesh><cylinderGeometry args={[0.38, 0.38, 0.04, 22]} /><meshStandardMaterial color="#18181c" /></mesh>
        <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.225, 0.225, 0.1, 18]} /><meshStandardMaterial color="#c8202a" /></mesh></group>);
      if (u > 1.4) X.push(...[0, 1, 2].map((i) => <Puff key={'hs' + i} p={[MAY[0] + 1.9, 0.1, MAY[2] + 0.6]} t={(t + i * 0.5) % 1.5} t0={0} life={1.5} s={0.35} col="#8a8a90" />)); }
  }
  // ===================================================== the law
  if (n === 'gesetz' || n === 'cta') {
    X.push(<LawSign key="law" p={[SIGNP[0], gy(SIGNP[0], SIGNP[2]), SIGNP[2]]} ry={0.1} />);
    add({who: 'mayorbald', p: MS, ry: -0.5, expr: 'angry', hands: n === 'gesetz' ? {r: {at: [-0.5, 1.15, 0.35]}, k: 1, kr: 1, kl: 0} : undefined, talk: 0} as RobloxP);
    const kc = add({who: 'kevin', p: KS, ry: n === 'cta' ? 0.25 : 0.4, expr: n === 'cta' ? 'smile' : 'sad', nod: n === 'gesetz' ? 0.15 : 0, talk: n === 'cta' ? talk(T) : 0,
      wave: n === 'cta' && t > w(68) ? 1 : 0, waveT: t * 1.6, hands: n === 'cta' && t <= w(68) ? {r: {at: [-0.15, 0.95, 0.3]}, k: 1, kr: 1, kl: 0} : undefined} as RobloxP);
    if (!(n === 'cta' && t > w(68))) selfie(kc, false);
  }
  // ===================================================== the world record: night, live, everybody dances + records
  if (night && n !== 'ende' && n !== 'kraftwerk' || n === 'kraftwerk' || n === 'ende') {
    const freeze = t >= B_STROM && t < B_ON ? B_STROM : 1e9, back = t >= B_ON;
    const dive = n === 'ende' ? sm((t - B_DIVE) / 0.35) : 0;
    CROWD.forEach(([who, p], i) => { const dk = n === 'ende' ? 1 - dive : 1, dp: V3 = dive > 0 ? [p[0] + (p[0] < 0 ? -1 : 1) * 1.6 * dive, 0, p[2] - 1.2 * dive] : p;
      add({who, p: dp, ry: dive > 0.2 ? (p[0] < 0 ? -Math.PI / 2 : Math.PI / 2) * dive : 0, expr: dive > 0.2 ? 'scared' : t >= B_STROM && !back ? 'wow' : i % 3 ? 'grin' : 'laugh',
        ...(dive > 0.2 ? {sit: 0.9 * dive, sitFix: true, lean: 0.7 * dive, arms: {flex: 2.6, abd: 0.4, elbow: 1.6, k: dive}} : dance(t, dk, freeze))} as RobloxP); });
    [[-1.9, 13.4], [2.1, 13.5], [-4.0, 12.6], [4.2, 12.7], [-4.3, 9.6], [4.4, 9.7]].forEach(([x, z], i) => X.push(<Tripod key={'tpn' + i} p={[x, 0, z]} ry={Math.PI} on={!dark} />));
    // stage lights + banner + TV camera
    X.push(<group key="ban" position={[0, 5.2, 6.9]} rotation={[0, Math.PI / 2, 0]}><Banner p={[0, 0, 0]} w={7.6} text={back ? 'WELTREKORD ✓' : 'WELTREKORD'} sub="HUSS-TANZ · LIVE" /></group>);
    X.push(<group key="tv" position={[4.4, 0, 15.2]} rotation={[0, Math.PI + 0.35, 0]}>{[0, 2.09, 4.19].map((a) => <mesh key={a} position={[Math.sin(a) * 0.3, 0.7, Math.cos(a) * 0.3]} rotation={[Math.cos(a) * 0.3, 0, -Math.sin(a) * 0.3]}><cylinderGeometry args={[0.025, 0.025, 1.5, 5]} /><meshStandardMaterial color="#222" /></mesh>)}
      <mesh position={[0, 1.6, 0]}><boxGeometry args={[0.35, 0.4, 0.8]} /><meshStandardMaterial color="#2a2c34" /></mesh><mesh position={[0, 1.62, 0.5]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.14, 0.25, 14]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh position={[0.1, 1.86, 0.2]}><sphereGeometry args={[0.04, 8, 6]} /><meshBasicMaterial color={!dark && Math.floor(t * 2) % 2 ? '#ff2020' : '#400'} /></mesh></group>);
    if (!dark) { const b = (t - BEAT0) / BEAT; [['#ff3bd0', -5], ['#3bd0ff', 0], ['#ffd21f', 5]].forEach(([c, x], i) => X.push(<pointLight key={'sl' + i} position={[x as number, 7, 13]} intensity={35 + 25 * Math.max(0, Math.cos(Math.PI * b + i))} distance={30} decay={1.2} color={c as string} />));
      X.push(<pointLight key="fill" position={[0, 9, 17]} intensity={45} distance={40} decay={1.1} color="#fff0e0" />); }
    // confetti when the power is back
    if (back) X.push(...Array.from({length: 70}, (_, i) => { const u = ((t - B_ON) * (0.35 + hsh(i) * 0.3) + hsh(i + 1)) % 1; return <mesh key={'cf' + i} position={[-5 + hsh(i + 2) * 10, 9 - u * 9, 7 + hsh(i + 3) * 7]} rotation={[t * 4 + i, t * 3, 0]} scale={[0.08, 0.05, 0.01]}>
      <boxGeometry /><meshBasicMaterial color={['#ff3b6b', '#ffd21f', '#3bd0ff', '#7bff5a', '#c05aff'][i % 5]} /></mesh>; }));
    // Kevin (left side) with the mayor
    const kRec = t > 45.15, kc = add({who: 'kevin', p: n === 'ende' ? [0, 0, 13.3] : KN, ry: n === 'ende' ? 0 : n === 'druck' || n === 'boom' ? Math.PI : n === 'akku' ? -0.55 : 0.6, expr: n === 'akku' || n === 'druck' ? 'worried' : n === 'kraftwerk' ? 'laugh' : n === 'ende' ? 'grin' : 'sad',
      hands: n === 'druck' || n === 'akku' || n === 'ende' ? SELFIE : {r: {at: [-0.15, 0.95, 0.3]}, k: 1, kr: 1, kl: 0}, talk: n === 'ende' ? talk(T) : 0, ...(n === 'kraftwerk' ? dance(t, 1) : {})} as RobloxP);
    if (n !== 'kraftwerk') { const h = hand(kc); X.push(<Phone key="kph" p={[h[0], h[1] + 0.05, h[2]]} ry={kc.ry + Math.PI} on rec={kRec} />);
      if (dark) X.push(<pointLight key="phl" position={[h[0], h[1] + 0.1, h[2] + 0.2]} intensity={6} distance={4} decay={1.5} color="#bfe0ff" />); }
    if (n !== 'ende') add({who: 'mayorbald', p: MN, ry: n === 'bmsagt' ? -2.0 : 0.3, expr: n === 'bmsagt' ? 'angry' : back ? 'laugh' : dark ? 'scared' : 'grin', talk: n === 'bmsagt' && t > w(103) ? talk(T) : 0,
      ...(back ? dance(t, 1) : n === 'bmsagt' ? {hands: {r: {at: [-0.4, 1.4, 0.45]}, k: 1, kr: 1, kl: 0}} : {})} as RobloxP);
  }

  return (<>
    {street && <><Suburb night={night && !dark} lampsOff={dark} skip={[12, 13]} />{night ? <NightSky /> : <SkyDome />}<Woods /><Hills />{!night && <Clouds />}</>}
    <RCar p={[-12.5, 0, 9.45]} ry={0} col="#2f6fc0" /><RCar p={[22.5, 0, 9.45]} ry={Math.PI} col="#c0392b" />
    {(n === 'druck' || n === 'boom' || n === 'kraftwerk' || night) && <Plant p={PLANT} lit={!dark || t >= B_ON} boom={cl((t - B_BOOM) / 1.6)} t={T} />}
    {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
    {X}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

// ---------------------------------------------------------------- 2D overlay: phone REC frame, LIVE badge, title
const REC_ON: [number, number][] = [[0, 1.9], [8.6, 11.5], [12.25, 13.5], [16.6, 17.5], [45.15, 46.6]];
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const t = f / 30, k = width / 1080, rec = REC_ON.find(([a, b]) => t >= a && t < b), live = (t >= w(82) && t < B_STROM) || (t >= B_ON && t < 52.3);
  const font = '"Archivo Black", Impact, sans-serif';
  const viewers = Math.floor(1000000 + (t - w(82)) * 4123 + (t > B_ON ? 380000 : 0));
  return (<>
    {rec && <div style={{position: 'absolute', inset: 40 * k, border: `${0}px solid transparent`}}>
      {[[0, 0, 'Top', 'Left'], [0, 1, 'Top', 'Right'], [1, 0, 'Bottom', 'Left'], [1, 1, 'Bottom', 'Right']].map(([y, x, v, h]) => <div key={`${v}${h}`} style={{position: 'absolute', [y ? 'bottom' : 'top']: 0, [x ? 'right' : 'left']: 0,
        width: 110 * k, height: 110 * k, [`border${v}`]: `${9 * k}px solid #fff`, [`border${h}`]: `${9 * k}px solid #fff`, filter: 'drop-shadow(0 0 6px rgba(0,0,0,.5))'}} />)}
      <div style={{position: 'absolute', top: 40 * k, left: 50 * k, display: 'flex', alignItems: 'center', gap: 16 * k, fontFamily: font, fontSize: 52 * k, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.6)'}}>
        <div style={{width: 34 * k, height: 34 * k, borderRadius: '50%', background: Math.floor(t * 2) % 2 ? '#ff2020' : '#ff2020aa'}} />REC {`0:${String(Math.floor(t - rec[0])).padStart(2, '0')}`}</div></div>}
    {live && <div style={{position: 'absolute', top: 70 * k, left: 60 * k, display: 'flex', alignItems: 'center', gap: 18 * k, fontFamily: font}}>
      <div style={{background: '#ff1f3a', color: '#fff', fontSize: 48 * k, padding: `${6 * k}px ${22 * k}px`, borderRadius: 10 * k}}>● LIVE</div>
      <div style={{background: 'rgba(0,0,0,.55)', color: '#fff', fontSize: 40 * k, padding: `${8 * k}px ${18 * k}px`, borderRadius: 10 * k}}>👁 {viewers.toLocaleString('de-DE')}</div></div>}
    {t < 2.6 && <div style={{position: 'absolute', top: height * 0.13, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: 88 * k * (0.85 + 0.15 * Math.min(1, t * 4)), whiteSpace: 'nowrap', color: '#ffd21f',
      WebkitTextStroke: `${14 * k}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${6 * k}px 0 rgba(0,0,0,.5)`}}>DER HUSS-TANZ 🕺</div>}
    {t >= B_STROM && t < B_ON && <div style={{position: 'absolute', inset: 0, background: '#000010', opacity: t < w(96) ? 0.5 * Math.min(1, (t - B_STROM) * 6) : 0.28}} />}
    {t >= 38.6 && t < 41.3 && <div style={{position: 'absolute', top: height * 0.14, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: 86 * k, color: '#ff3b30',
      WebkitTextStroke: `${12 * k}px #000`, paintOrder: 'stroke fill'}}>🔋 1 %</div>}
  </>);
};

/** night sky: dark gradient dome + stars (the day SkyDome is always blue) */
const NightSky: React.FC = () => { const st = React.useMemo(() => { const g = new THREE.BufferGeometry(), P: number[] = [];
    for (let i = 0; i < 900; i++) { const a = hsh(i) * Math.PI * 2, e = 0.08 + hsh(i + 1000) * 1.3, r = 780; P.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g; }, []);
  return (<><mesh renderOrder={-10} frustumCulled={false}><sphereGeometry args={[800, 32, 16]} /><meshBasicMaterial color="#0b1433" side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
    <points geometry={st} frustumCulled={false}><pointsMaterial color="#ffffff" size={2.2} sizeAttenuation={false} fog={false} /></points></>); };
