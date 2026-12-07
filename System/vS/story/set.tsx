// 12 SCHLUCKAUF (German, Kevin Huss, ~78 s). Flat look + flatcam. Built after the reference analysis (Patrick / Huss-Kopf):
// a sound word as running gag ("Hicks"), a count system learned in 5 s (1x = 1 m, 2x = roof, 3x = gone), every gag with an absurd
// concrete punch line, "dann wurde es schlimmer" (New Year: the whole town flies away), Kevin's weakness saves them (BUH! scare),
// all gags pay off on the landing (fountain, dough, rollator), twist with the system itself (4x hicks = space), dare question.
// RULE (user 07.12.): every scene = main action + 2-4 reacting people + one gag detail (sign/prop) + background life.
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
import {CityLife, reactors} from '../../engine/kits/suburb/life';
import {DZ, fz, townFloor} from '../../engine/kits/suburb/layout';
import {Pop, Dizzy, Hearts, headTop} from '../../engine/fx/fx';
import {Puff, Sparkle, Banner, Rathaus, Plaza, Chalkboard, Fountain, Rollator, Bakery, Bubble, Megaphone, Glass, Bottle, Onion, DoughBowl, Bar, Lectern, Satellite, Space, NightSky, Fireworks} from './props';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'hicks/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
type Who = RobloxP['who'];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const gy = (x: number, z: number) => { void x; return townFloor(z); };   // WIDE town aware
/** the plaza scenes are built in the old plaza coordinates and moved back DZ as a whole (WIDE town: the plaza got 7 m deeper in front) */
export const PZ = DZ;
export const w = (i: number) => WORDS[i][1];

/** THE HICKS SYSTEM: position after the hiccups ts. 1 = 1 m hop and back, 2 = up onto `roof`, 3+ = gone into the sky */
export function hic(t: number, ts: number[], base: V3, roof?: V3): {p: V3; air: number; n: number} {
  const n = ts.filter((x) => x <= t).length; if (n === 0) return {p: base, air: 0, n};
  const u = t - ts[n - 1];
  if (n === 1) { const s = u / 0.55; return {p: [base[0], base[1] + (s < 1 ? 4.4 * s * (1 - s) : 0), base[2]], air: s < 1 ? 1 : 0, n}; }
  const r = roof ?? [base[0], base[1] + 3, base[2]];
  if (n === 2) { const s = cl(u / 0.75), q = L3(base, r, sm(s)); return {p: [q[0], q[1] + 3.2 * Math.sin(Math.PI * s), q[2]], air: s < 1 ? 1 : 0, n}; }
  const from = roof ?? base; return {p: [from[0], from[1] + 9 * u + 7 * u * u, from[2]], air: 1, n};
}
/** the pose of someone in the air: arms up, legs dangling */
const AIR = (a: number): Partial<RobloxP> => a > 0 ? {arms: {flex: 2.7, abd: 0.5, elbow: 0.3, k: a}, expr: 'scared'} : {};

// ---------------------------------------------------------------- places + beats
export const NB: V3 = [2.0, 0, 6.2];
export const FLY: V3 = [9.0, 0, fz(18.8)];                                  // hook: on the very first "Hicks." this man rockets out of the street (seen from the aerial)                                    // hook neighbour (sam)
export const RG: V3[] = [[-2.3, 0, 9.4], [-1.0, 0, 9.4], [0.3, 0, 9.4]];  // the rule trio (leo / nina / dad) in front of house -0N
export const ROOF0: V3 = [-0.6, 7.9, -4.8];                              // a roof ridge of house -0N (the "aufs Dach" landing)
export const LECT: V3 = [11, 0, 16.6], MAYOR: V3 = [11, 0, 17.2], RROOF: V3 = [11, 9.52, 22.0];   // plaza lectern / mayor / town-hall roof edge
export const SHOP: V3 = [12.6, 0, 3.6], BAKER: V3 = [12.2, 0, 4.9];
export const BENCH: V3 = [-24.5, 0, 5.0], OMA: V3 = [-24.0, 0, 5.05], OPA: V3 = [-25.0, 0, 5.05];
export const SPACE: V3 = [0, 260, 0];
export const KW0: V3 = [7.5, 0, 6.2];                                    // Kevin walk start ('kevin')
export const KL: V3 = [-0.2, 0, 6.6];                                    // Kevin below the roof kids ('lachen')
export const KT: V3 = [-14.5, 0, 6.2], BUD: V3 = [-13.0, 0, 6.5];       // training spot + buddy (leo)
export const KF: V3 = [-14.5, 0, 6.2];
export const KP: V3 = [11, 0, 12.4];
const KN0: V3 = [11, 0, 12.4];                                     // Kevin on the plaza (night)
export const FOUNT: V3 = [16.8, 0, 13.4], BOWL: V3 = [5.6, 0, 13.6], ROLL: V3 = [8.6, 0, 11.0];
export const CROWD: [Who, V3][] = [['nina', [8.4, 0, 13.6]], ['leo', [9.8, 0, 14.4]], ['sam', [12.4, 0, 14.4]], ['mom', [13.8, 0, 13.6]], ['dad', [7.2, 0, 15.0]], ['kid', [15.0, 0, 15.0]], ['maya', [10.2, 0, 15.6]], ['icecream', [12.0, 0, 15.8]]];
export const T_NB = w(9), T_FLY = [w(0), w(0) + 0.03, w(0) + 0.06], T_RG = [w(11), w(14) + 0.1, w(14) + 0.5, w(17) + 0.05, w(17) + 0.3, w(17) + 0.55], T_BM = [w(26), w(27)], T_BK = [w(42), w(43), w(44)];
export const T_OMA = [w(61) + 0.2, w(61) + 0.38, w(61) + 0.56], T_MN = [w(131), w(132), w(133)], T_BUH = w(160), T_K = [w(195), w(196), w(197), w(198)];
const T_LAND = [w(166) - 0.15, w(171) - 0.15, w(177) - 0.1];             // mayor / baker / Oma land on "Brunnen" / "Teig" / "Rollator"
const NIGHT = ['silvester', 'mitternacht', 'idee', 'buh', 'landen', 'danke', 'sekt', 'schluck'];
const PLZ = ['bm', 'silvester', 'mitternacht', 'idee', 'buh', 'landen', 'danke', 'sekt', 'schluck'];

type PP = RobloxP & {sc?: number; flip?: boolean};
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const T = f / 30, t = T, n = shotAt(f).name;
  const ppl: PP[] = [], X: React.ReactNode[] = [];
  const add = (c: PP, floor?: number): PP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const bub = (k: string, p: V3, t0: number, text = '!', s = 1, col?: string) => X.push(<Bubble key={k} p={p} text={text} t={t} t0={t0} s={s} col={col} />);
  const hb = (k: string, ts: number[], p: V3, h = 2.2) => ts.forEach((x, i) => bub(k + i, [p[0] + 0.5, p[1] + h, p[2]], x));
  const dust = (k: string, p: V3, t0: number, s = 1) => { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; X.push(<Puff key={k + i} p={[p[0] + Math.cos(a) * 0.6 * s, p[1] + 0.12, p[2] + Math.sin(a) * 0.6 * s]} t={t} t0={t0} life={0.7} s={0.45 * s} col="#ffffff" />); } };
  const walkers = (zs = [fz(18.6), fz(19.2)]) => ([['nina', 0, 1.0, -14], ['mom', 1, -0.9, 8], ['leo', 0, 1.1, -30], ['kid', 1, -1.0, 20], ['dad', 0, 0.9, -40]] as [Who, number, number, number][])
    .forEach(([who, li, v, x0], i) => { const z = zs[li % zs.length], x = -50 + ((((x0 + v * T) + 50) % 100) + 100) % 100;
      add({who, p: [x, 0, z], ry: v > 0 ? Math.PI / 2 : -Math.PI / 2, walk: Math.abs(v) * T / 0.5 + i, stepLen: 0.5, stride: 1, expr: 'smile'}); });
  /** background life: neighbours who hiccup-hop now and then (with bubbles) */
  const hoppers = (spots0: V3[]) => spots0.map((s): V3 => [s[0], s[1], fz(s[2])]).forEach((s, i) => { const per = 2.4 + i * 0.7, ph = (T + i * 0.9) % per, ts = ph < 0.6 ? [T - ph] : [], q = hic(T, ts, s);
    add({who: (['kid', 'maya', 'sam', 'mom', 'leo'] as Who[])[i % 5], p: q.p, ry: Math.PI / 2 * (i % 2 ? 1 : -1) * 0.4 + 0.2, expr: q.air ? 'wow' : 'smile', ...AIR(q.air * 0.6)} as PP); if (ts.length) bub('hp' + i, [s[0] + 0.5, s[1] + 2.4, s[2]], ts[0], '!', 0.8); });
  const cars = () => undefined;   // 2026-12-07: CityLife drives the traffic (it keeps the corridor in front of the low camera free)
  const cars0 = () => X.push(<RCar key="c1" p={[-60 + 9 * (T % 14), 0, 11.1]} ry={0} col="#f2b632" />, <RCar key="c2" p={[60 - 8 * (T % 15), 0, 13.6]} ry={Math.PI} col="#3fae6a" />);
  const night = NIGHT.includes(n);

  // ===================================================== HOOK: "Hicks." at 0.0 s - the neighbour hops 1 m with his Sekt glass
  if (n === 'hook') {
    const q = hic(t, [T_NB], NB); add({who: 'sam', p: q.p, ry: -Math.PI / 2, expr: q.air ? 'scared' : 'grin', hands: {r: {at: [-0.15, 1.15, 0.4]}, k: 1, kr: 1, kl: 0}, talk: 0}, gy(NB[0], NB[2]) + q.p[1]);
    X.push(<Glass key="g" p={[NB[0] - 0.42, gy(NB[0], NB[2]) + q.p[1] + 1.12, NB[2] - 0.15]} s={1.3} fill={0.6} />); hb('hb', [T_NB], q.p.map((v, i) => i === 1 ? v + gy(NB[0], NB[2]) : v) as V3);
    if (t > T_NB + 0.5) dust('d', NB, T_NB + 0.5);
    add({who: 'kid', p: [4.6, 0, 5.3], ry: -1.4, expr: 'laugh', hands: {r: {at: [-0.2, 1.4, 0.55]}, k: 1, kr: 1, kl: 0}});
    add({who: 'mom', p: [4.4, 0, 7.2], ry: -1.8, expr: 'wow', look: 0.3});
    const fq = hic(t, T_FLY, FLY); add({who: 'dad', p: fq.p, ry: -0.4, expr: 'scared', ...AIR(1)} as PP, gy(FLY[0], FLY[2]) + fq.p[1]); bub('fly', [FLY[0] + 0.6, 2.6, FLY[2]], T_FLY[0], '!', 1.6);
    for (let i = 0; i < 7; i++) { const x = -6 + i * 4.5 + Math.sin(t * 0.4 + i), y = 3.5 + (i * 2.3) % 5 + 0.4 * Math.sin(t + i) + t * 0.6, z = 8.5 + (i % 3) * 3.5;   // people who hiccuped earlier float over the street
      add({who: (['maya', 'leo', 'nina', 'sam', 'mom', 'kid', 'ollie'] as Who[])[i], p: [x, y, z], ry: i * 0.9 + t * 0.3, expr: i % 2 ? 'scared' : 'laugh', ...AIR(1), lean: 0.3 * Math.sin(t + i)} as PP, 0); }
    hoppers([[-4.0, 0, 18.8], [7.5, 0, 4.9], [-9, 0, 5.0], [15, 0, 19.0]]);
  }
  // ===================================================== THE RULE: 1x = 1 m, 2x = up on the roof, 3x = Tschuess
  if (n === 'regel') {
    const a = hic(t, [T_RG[0]], RG[0]), b = hic(t, [T_RG[1], T_RG[2]], RG[1], ROOF0), c = hic(t, T_RG.slice(3), RG[2]);
    add({who: 'leo', p: a.p, ry: 0, expr: a.air ? 'wow' : 'grin', ...AIR(a.air)} as PP, gy(RG[0][0], RG[0][2]) + a.p[1]);
    add({who: 'nina', p: b.p, ry: b.n >= 2 && !b.air ? Math.PI * 0.1 : 0, expr: b.n >= 2 && !b.air ? 'scared' : 'grin', ...AIR(b.air), ...(b.n >= 2 && !b.air ? {arms: {flex: 1.0, abd: 1.2, elbow: 0.4, k: 1}} : {})} as PP, b.n >= 2 ? 0 : gy(RG[1][0], RG[1][2]) + b.p[1]);
    add({who: 'dad', p: c.p, ry: 0, expr: c.n >= 3 ? 'laugh' : 'grin', wave: c.n >= 3 ? 1 : 0, waveT: t * 1.6, ...(c.n > 0 && c.n < 3 ? AIR(c.air) : {})} as PP, gy(RG[2][0], RG[2][2]) + c.p[1]);
    hb('ra', [T_RG[0]], [RG[0][0], 0.12, RG[0][2]]); hb('rb', [T_RG[1], T_RG[2]], [RG[1][0], 0.12, RG[1][2]]); hb('rc', T_RG.slice(3), [RG[2][0], 0.12, RG[2][2]]);
    add({who: 'kid', p: [3.0, 0, 7.4], ry: -0.5, expr: 'wow', look: 0.4}); add({who: 'mrsgreen', p: [-5.2, 0, 7.3], ry: 0.6, expr: t > T_RG[5] ? 'wow' : 'smile', nod: t > T_RG[5] ? -0.5 : 0});
    cars();
  }
  // ===================================================== the mayor's New Year reception: Hicks, hicks -> he rules from the town-hall roof
  if (n === 'bm') {
    const m = hic(t, T_BM, MAYOR, RROOF), onRoof = m.n >= 2 && !m.air;
    X.push(<Lectern key="lec" p={[LECT[0], 0.12, LECT[2]]} ry={Math.PI} />, <group key="ban" position={[11, 4.8, 19.4]} rotation={[0, Math.PI / 2, 0]}><Banner p={[0, 0, 0]} w={6.6} text="NEUJAHR" sub="EMPFANG · SEKT GRATIS" /></group>);
    X.push(<mesh key="tab" position={[6.6, 0.5, 15.4]}><boxGeometry args={[2.4, 0.08, 0.9]} /><meshStandardMaterial color="#f4f4ee" /></mesh>, ...[0, 1, 2, 3, 4, 5].map((i) => <Glass key={'tg' + i} p={[5.7 + i * 0.36, 0.55, 15.3 + (i % 2) * 0.2]} s={1.2} />), <Bottle key="tb" p={[7.6, 0.55, 15.5]} s={1.3} label="SEKT" />);
    const mc = add({who: 'mayor', p: m.p, ry: Math.PI, expr: m.air ? 'scared' : onRoof ? 'grin' : 'smile', talk: (!m.air && t < T_BM[0]) || (onRoof && t > w(28) - 0.1) ? talk(T) : 0,
      ...(onRoof ? {hands: {r: {at: [-0.1, 1.55, 0.45]}, k: 1, kr: 1, kl: 0}} : m.air ? AIR(m.air) : {hands: {r: {at: [-0.15, 1.2, 0.4]}, k: 1, kr: 1, kl: 0}})} as PP, m.n >= 2 ? 0 : 0.12 + m.p[1]);
    const hr = robloxPoint(mc, 'handR'); if (onRoof) X.push(<Megaphone key="meg" p={[hr[0], hr[1] + 0.05, hr[2] - 0.05]} r={[0, Math.PI, 0]} s={1.2} />); else if (!m.air) X.push(<Glass key="mg" p={[hr[0], hr[1] - 0.05, hr[2]]} s={1.3} />);
    hb('mb', T_BM, [m.p[0], m.n >= 2 ? m.p[1] : 0.12 + m.p[1], m.p[2]], 2.5);
    CROWD.slice(0, 6).forEach(([who, p], i) => add({who, p, ry: Math.PI * 0.05 * (i - 3), expr: m.n > 0 ? 'wow' : 'smile', look: 0.2 * Math.sin(t + i), nod: m.n >= 2 ? -0.55 : 0, hands: i % 2 ? {r: {at: [-0.15, 1.15, 0.4]}, k: 1, kr: 1, kl: 0} : undefined}));
    if (onRoof) for (let i = 0; i < 3; i++) X.push(<mesh key={'pig' + i} position={[RROOF[0] - 2 + i * 1.6, RROOF[1] + 0.15, RROOF[2] + 0.2]} scale={0.18}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#8a8f98" /></mesh>);
  }
  // ===================================================== the baker eats his own bread too fast: Hicks x3 -> gone; his rolls come down as shooting stars
  if (n === 'baecker') {
    const bq = hic(t, T_BK, BAKER), eat = t < T_BK[0];
    const bc = add({who: 'icecream', p: bq.p, ry: 0.1, expr: bq.n ? 'scared' : 'grin', hands: eat ? {r: {at: [-0.05, 1.55, 0.42]}, k: 1, kr: 1, kl: 0} : undefined, ...(bq.n ? AIR(1) : {}), nod: eat ? 0.1 * Math.sin(t * 14) : 0} as PP, gy(BAKER[0], BAKER[2]) + bq.p[1]);
    if (eat) { const h = robloxPoint(bc, 'handR'); X.push(<mesh key="bread" position={[h[0], h[1] + 0.03, h[2] + 0.05]} rotation={[0, 0, 0.5]} scale={[0.22, 0.09, 0.1]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#c8823a" /></mesh>); }
    hb('bb', T_BK, [BAKER[0], 0.12 + bq.p[1], BAKER[2]], 2.5);
    add({who: 'nina', p: [13.8, 0, 6.6], ry: -0.8, expr: bq.n ? 'wow' : 'smile', nod: bq.n >= 3 ? -0.6 : 0}); add({who: 'kid', p: [11.0, 0, 7.0], ry: 0.7, expr: bq.n ? 'laugh' : 'smile', nod: bq.n >= 3 ? -0.6 : 0});
    if (t > w(45) - 0.2) {   // shooting-star rolls with glowing tails, kids catch them in baskets
      for (let i = 0; i < 9; i++) { const u = ((t - w(45) + 0.2) * 0.8 + hsh(i)) % 1, x0 = 6 + hsh(i + 1) * 14, z0 = 5.5 + hsh(i + 2) * 3;
        const p: V3 = [x0 - 6 * (1 - u), 0.4 + 22 * (1 - u), z0];
        X.push(<group key={'st' + i} position={p}><mesh scale={[0.22, 0.1, 0.12]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#e8a050" emissive="#ffb040" emissiveIntensity={0.9} /></mesh>
          <mesh position={[-1.2, 4.4, 0]} rotation={[0, 0, -0.27]}><cylinderGeometry args={[0.02, 0.12, 9, 6]} /><meshBasicMaterial color="#ffe0a0" transparent opacity={0.55} /></mesh></group>); }
      add({who: 'leo', p: [9.0, 0, 6.0], ry: 0.3, expr: 'laugh', hands: {l: {at: [0.25, 1.0, 0.45]}, r: {at: [-0.25, 1.0, 0.45]}, k: 1}});
      X.push(<mesh key="bask" position={[9.05, 1.15, 6.5]}><cylinderGeometry args={[0.3, 0.22, 0.25, 14, 1, true]} /><meshStandardMaterial color="#b8823a" side={THREE.DoubleSide} /></mesh>);
    }
    cars();
  }
  // ===================================================== Oma laughs at Opa's joke -> Hicks x3 -> she is a satellite now (space)
  if (n === 'oma') {
    const inSpace = t > w(62) - 0.12;
    if (!inSpace) {
      const oq = hic(t, T_OMA, OMA);
      X.push(<group key="bench" position={[BENCH[0], 0.12, BENCH[2]]}>{[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.45, -0.15 + k * 0.15]}><boxGeometry args={[2.0, 0.05, 0.12]} /><meshStandardMaterial color="#a8723a" /></mesh>)}
        <mesh position={[0, 0.78, -0.28]} rotation={[-0.15, 0, 0]}><boxGeometry args={[2.0, 0.3, 0.05]} /><meshStandardMaterial color="#a8723a" /></mesh></group>);
      add({who: 'mrsgreen', p: oq.p, ry: 0, sit: oq.n ? 0 : 1, sitFix: true, expr: t > w(60) ? 'laugh' : 'smile', ...(oq.n ? AIR(1) : {})} as PP, gy(OMA[0], OMA[2]) + oq.p[1]);
      X.push(<Rollator key="rol" p={[OMA[0] + 1.1, gy(OMA[0], OMA[2]) + oq.p[1] * 0.98, OMA[2] + 0.5]} ry={0} />);
      add({who: 'ollie', p: OPA, ry: 0.4, sit: 1, sitFix: true, expr: 'grin', talk: t > w(57) && t < w(61) + 0.4 ? 0.5 + 0.5 * Math.sin(t * 13) : 0, hands: {r: {at: [-0.3, 1.25, 0.4]}, k: 1, kr: 1, kl: 0}});
      hb('ob', T_OMA, [OMA[0], 0.12 + oq.p[1], OMA[2]], 2.0);
      for (let i = 0; i < 4; i++) X.push(<mesh key={'pg' + i} position={[BENCH[0] + 1.6 + i * 0.4, 0.2, BENCH[2] + 1.2 + (i % 2) * 0.3]} scale={0.12}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#8a8f98" /></mesh>);
      walkers(); cars();
    } else {   // SPACE: Oma orbits the Earth with her rollator, waving; a satellite passes
      const a = (t - w(62)) * 0.5, op: V3 = [SPACE[0] + Math.cos(a) * 6, SPACE[1] + 1.5 * Math.sin(a * 2), SPACE[2] + Math.sin(a) * 6];
      X.push(<Space key="space" c={SPACE} />, <Satellite key="sat" p={[SPACE[0] - 9 + (t - w(62)) * 3, SPACE[1] + 4, SPACE[2] - 6]} t={t} />);
      add({who: 'mrsgreen', p: op, ry: a + Math.PI, expr: 'laugh', wave: 1, waveT: t * 1.5, sit: 0.6, sitFix: true} as PP, 0);
      X.push(<Rollator key="rol2" p={[op[0] + 0.6, op[1] + 0.2, op[2]]} ry={a} />);
    }
  }
  // ===================================================== Kevin walks + talks; around him the town hops (bubbles), somebody on a lamp, kids on a roof
  if (n === 'kevin' || n === 'folgt') {
    const d = n === 'kevin' ? 1.0 * Math.max(0, t - R.kevin) : 0, kp: V3 = n === 'kevin' ? [KW0[0] + d, 0, 6.2] : KF;
    add({who: 'kevin', p: kp, ry: n === 'kevin' ? Math.PI / 2 : 0, walk: d / 0.55, stepLen: 0.55, stride: n === 'kevin' ? 1 : 0, expr: n === 'folgt' ? 'grin' : t > w(74) ? 'sad' : 'smile', talk: talk(T),
      hands: n === 'folgt' && t > w(116) - 0.2 ? {r: {at: [-0.12, 1.32, 0.62]}, k: 1, kr: 1, kl: 0} : undefined});
    hoppers(n === 'kevin' ? [[4.0, 0, 18.6], [12.0, 0, 19.1], [16.5, 0, 4.9], [7.6, 0, 4.7]] : [[-18.5, 0, 4.8], [-11.0, 0, 4.9], [-16, 0, 18.8]]);
    add({who: 'leo', p: n === 'kevin' ? [20.0, 4.05, 8.0] : [-20.0, 4.05, 8.0], ry: Math.PI, expr: 'scared', hands: {l: {at: [0.2, 0.9, 0.0]}, r: {at: [-0.2, 0.9, 0.0]}, k: 1}}, 0);   // stuck on top of a street lamp
    cars();
  }
  // ===================================================== the kids on the roof laugh at Kevin: "Digga, klebst du am Boden fest?"
  if (n === 'lachen') {
    add({who: 'kevin', p: KL, ry: Math.PI - 0.3, expr: 'sad', look: 0, nod: -0.45});
    ([['kid', -1.8], ['maya', -0.6], ['leo', 0.6]] as [Who, number][]).forEach(([who, dx], i) => add({who, p: [ROOF0[0] + dx, ROOF0[1], ROOF0[2] + 0.4], ry: 0, sit: 1, sitFix: true, expr: 'laugh', nod: 0.35 + 0.1 * Math.sin(t * 12 + i),
      talk: i === 1 && t > w(81) - 0.1 ? talk(T) : 0, hands: i === 1 ? {r: {at: [-0.2, 1.0, 0.6]}, k: 1, kr: 1, kl: 0} : undefined}, 0));
    bub('dg', [ROOF0[0] - 0.6, ROOF0[1] + 1.8, ROOF0[2] + 0.4], w(81), 'HAHA!', 1.2, '#ff3b6b');
    add({who: 'nina', p: [3.2, 0, 7.3], ry: -0.9, expr: 'laugh'}); walkers(); cars();
  }
  // ===================================================== Huss training: cola / upside down / onion (buddy with a clipboard, a sign)
  if (n === 'huss1' || n === 'huss2' || n === 'huss3') {
    const hussK = [91, 92, 93, 97, 98, 99, 102, 103, 104].reduce((a, i) => a + Math.max(0, 1 - Math.abs(t - w(i) - 0.06) / 0.11), 0);
    X.push(<group key="sign" position={[KT[0] - 2.2, 0.12, KT[2] - 0.6]} scale={1.6}><Chalkboard p={[0, 0, 0]} ry={0.35} text="TRAINING" /></group>);
    add({who: 'leo', p: BUD, ry: -0.9, expr: n === 'huss3' ? 'sad' : 'grin', hands: {l: {at: [0.15, 1.1, 0.4]}, r: {at: [-0.15, 1.1, 0.4]}, k: 1}});
    X.push(<mesh key="clip" position={[BUD[0] - 0.35, 1.25, BUD[2] + 0.3]} rotation={[-0.5, -0.9, 0]}><boxGeometry args={[0.3, 0.4, 0.02]} /><meshStandardMaterial color="#c89a5a" /></mesh>);
    if (n === 'huss1') {
      const kc = add({who: 'kevin', p: KT, ry: 0.3, expr: t > w(96) + 0.2 ? 'sleep' : 'angry', hands: {r: {at: [-0.02, 1.62, 0.35]}, k: 1, kr: 1, kl: 0}, nod: -0.4 - 0.15 * hussK, lean: -0.1} as PP);
      const h = robloxPoint(kc, 'handR'); X.push(<Bottle key="cola" p={[h[0], h[1] - 0.05, h[2] + 0.05]} r={[-2.3 - 0.3 * hussK, 0, 0]} s={1.6} col="#3a1a0a" label="COLA" />);
      if (t > w(96) + 0.2) bub('nix', [KT[0] + 0.5, 2.3, KT[2]], w(96) + 0.25, '...', 1, '#ffffff');
    }
    if (n === 'huss2') {   // hanging upside down from a bar, drinking
      X.push(<Bar key="bar" p={[KT[0], 0.12, KT[2]]} ry={0.3} h={2.35} />);
      X.push(<group key="ud" position={[KT[0], 0.12 + 2.35, KT[2]]} rotation={[0, 0.3, Math.PI]}><Roblox c={{who: 'kevin', p: [0, 0, 0], ry: 0, t, blink: true, expr: 'angry', hands: {r: {at: [-0.1, 1.5, 0.35]}, k: 1, kr: 1, kl: 0}, arms: {flex: 0.3 * hussK, abd: 0.3, elbow: 0.2, k: 0.4}}} />
        <Glass p={[0.12, 1.5, 0.38]} r={[Math.PI, 0, 0]} s={1.4} /></group>);
      for (let i = 0; i < 6; i++) { const u = ((t * 2 + hsh(i)) % 1); X.push(<mesh key={'wd' + i} position={[KT[0] - 0.05, 0.12 + 2.35 - 1.6 - u * 0.6, KT[2] + 0.35]} scale={0.035}><sphereGeometry args={[1, 6, 4]} /><meshStandardMaterial color="#9fdcff" /></mesh>); }
    }
    if (n === 'huss3') {   // onion: tear fountains, the buddy holds an umbrella
      const kc = add({who: 'kevin', p: KT, ry: 0.3, expr: t > w(107) ? 'sad' : 'angry', hands: {r: {at: [-0.04, 1.58, 0.33]}, k: t < w(107) ? 1 : 0, kr: 1, kl: 0}} as PP);
      const h = robloxPoint(kc, 'handR'), hd = robloxPoint(kc, 'head'); if (t < w(107)) X.push(<Onion key="on" p={[h[0], h[1] + 0.05, h[2] + 0.04]} s={1.6} />);
      if (t > w(106)) for (let sd of [-1, 1]) for (let i = 0; i < 9; i++) { const u = ((t * 1.8 + i / 9) % 1), k2 = cl((t - w(106)) / 0.4);
        X.push(<mesh key={'tr' + sd + i} position={[hd[0] + sd * (0.18 + u * 1.2 * k2) * Math.cos(kc.ry), hd[1] + 0.05 + u * 0.8 * k2 - u * u * 1.6 * k2, hd[2] + 0.2 + u * 0.3 - sd * (0.18 + u * 1.2 * k2) * Math.sin(kc.ry)]} scale={0.045}><sphereGeometry args={[1, 6, 4]} /><meshStandardMaterial color="#6fc0ff" /></mesh>); }
      X.push(<group key="umb" position={[BUD[0] - 0.25, 1.95, BUD[2] + 0.1]} rotation={[0, 0, 0.5]}><mesh><coneGeometry args={[0.7, 0.35, 10, 1, true]} /><meshStandardMaterial color="#d8202a" side={THREE.DoubleSide} /></mesh><mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.015, 0.015, 1.0, 6]} /><meshStandardMaterial color="#222" /></mesh></group>);
    }
    hoppers([[-19, 0, 18.8], [-9, 0, 19.2]]); cars();
  }
  // ===================================================== NEW YEAR on the plaza (night): Sekt, fireworks, countdown ... midnight: everybody flies away
  if (n === 'silvester' || n === 'mitternacht') {
    X.push(<group key="ban" position={[11, 4.8, 19.4]} rotation={[0, Math.PI / 2, 0]}><Banner p={[0, 0, 0]} w={6.6} text="SILVESTER" sub="PARTY · RATHAUS" /></group>, <Lectern key="lec" p={[LECT[0], 0.12, LECT[2]]} ry={Math.PI} />);
    CROWD.forEach(([who, p], i) => { const ts = n === 'mitternacht' ? T_MN.map((x) => x + hsh(i) * 0.06) : [], q = hic(t, ts, p);
      const c = add({who, p: q.p, ry: Math.PI + 0.15 * (i - 4), expr: q.n ? 'scared' : 'laugh', ...(q.n ? AIR(1) : {hands: {r: {at: [-0.15, 1.55 + 0.1 * Math.sin(t * 3 + i), 0.4]}, k: 1, kr: 1, kl: 0}}), look: 0.2 * Math.sin(t + i)} as PP, gy(p[0], p[2]) + q.p[1]);
      if (!q.n) { const h = robloxPoint(c, 'handR'); X.push(<Glass key={'cg' + i} p={[h[0], h[1] - 0.04, h[2]]} s={1.2} />); }
      else if (q.n >= 3 && i < 4) X.push(<Glass key={'fg' + i} p={[p[0] + 0.3, 0.12, p[2] + 0.2]} r={[Math.PI / 2, 0, i]} s={1.2} fill={0} />);
      if (q.n && i % 2 === 0) hb('mh' + i, ts, [p[0], 0.12 + q.p[1], p[2]], 2.4); });
    add({who: 'kevin', p: KP, ry: Math.PI - 0.15, expr: n === 'mitternacht' && t > T_MN[2] ? 'wow' : 'smile', talk: talk(T), look: n === 'mitternacht' && t > T_MN[2] ? 0.3 * Math.sin(t * 2) : 0, hands: {r: {at: [-0.15, 1.15, 0.4]}, k: 1, kr: 1, kl: 0}});
    
    add({who: 'mayor', p: [11, 0, 17.4], ry: Math.PI, expr: 'laugh', ...(n === 'mitternacht' ? AIR(t > T_MN[0] ? 1 : 0) : {})}, 0.12 + (n === 'mitternacht' ? hic(t, T_MN, [0, 0, 0]).p[1] : 0));
  }
  // ===================================================== everybody is up in the sky - Kevin alone; the idea: ERSCHRECKEN
  if (n === 'idee' || n === 'buh' || n === 'landen' || n === 'mitternacht') {
    const floatK = n === 'mitternacht' ? cl((t - T_MN[2] - 0.4) / 0.6) : 1, scared = n === 'buh' && t > T_BUH;
    if (n !== 'mitternacht' || floatK > 0) CROWD.concat([['mayor', [11, 0, 17]], ['icecream', [13, 0, 12]], ['mrsgreen', [9, 0, 12]]] as [Who, V3][]).forEach(([who, p], i) => {
      if (n === 'landen' && (who === 'mayor' || who === 'mrsgreen' || (who === 'icecream' && i > 7))) return;
      const fall = n === 'landen' ? cl((t - R.landen - 0.3 - hsh(i) * 4) / 0.9) : 0, hy = 10 + hsh(i + 3) * 9;
      add({who, p: [p[0] + (hsh(i) - 0.5) * 12, (hy + Math.sin(t + i) * 0.6) * (1 - fall * fall) * floatK + (1 - floatK) * 30, p[2] + (hsh(i + 9) - 0.5) * 8], ry: i, expr: scared ? 'scared' : 'worried', ...AIR(1), lean: 0.2 * Math.sin(t * 2 + i)} as PP, 0); });
    if (n !== 'mitternacht') {
      const kv = add({who: 'kevin', p: n === 'idee' ? KP : [LECT[0], 0, LECT[2] + 0.6], ry: Math.PI - (n === 'idee' ? 0.15 : 0), expr: n === 'buh' ? (t > T_BUH - 0.4 ? 'angry' : 'grin') : t > w(148) ? 'grin' : 'worried', nod: n === 'idee' ? -0.5 : 0, look: n === 'idee' ? 0.3 * Math.sin(t) : 0, talk: talk(T),
        ...(n === 'buh' ? {hands: {r: {at: [-0.05, 1.62, 0.42]}, l: {at: [0.1, 1.55, 0.4]}, k: cl((t - w(153)) / 0.4)}} : {})}, n === 'buh' ? 0.12 : undefined);
      if (n === 'idee' && t > w(148) - 0.2) X.push(<group key="bulb" position={[KP[0], 2.65, KP[2]]}><mesh><sphereGeometry args={[0.18, 12, 10]} /><meshStandardMaterial color="#fff4a0" emissive="#ffe060" emissiveIntensity={2} /></mesh><Sparkle p={[0, 0, 0]} s={1.2} /></group>);
      if (n === 'buh') { X.push(<Lectern key="lec" p={[LECT[0], 0.12, LECT[2]]} ry={Math.PI} />);
        if (t > w(153)) { const hd = robloxPoint(kv, 'head'); X.push(<Megaphone key="mg" p={[hd[0] - 0.05, hd[1] - 0.2, hd[2] - 0.42]} r={[0.1, Math.PI, 0]} s={1.4} />); }
        if (t > T_BUH) { const u = cl((t - T_BUH) / 0.8); X.push(<mesh key="wave" position={[LECT[0], 1.7, LECT[2] - 0.3]} rotation={[Math.PI / 2, 0, 0]} scale={1 + u * 30}><torusGeometry args={[1, 0.04, 6, 40]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.8 * (1 - u)} /></mesh>);
          bub('buh', [LECT[0], 3.1, LECT[2] - 0.6], T_BUH, 'BUH!', 2.4, '#ff3b30'); } }
      X.push(<Glass key="gl0" p={[8.6, 0.12, 13.4]} r={[Math.PI / 2, 0, 0.5]} s={1.2} fill={0} />, <Glass key="gl1" p={[13.0, 0.12, 14.0]} r={[Math.PI / 2, 0, 2]} s={1.2} fill={0} />);
    }
  }
  // ===================================================== the landing: mayor -> fountain, baker -> dough, Oma -> rollator (and the rest everywhere)
  if (n === 'landen' || n === 'danke' || n === 'sekt' || n === 'schluck') {
    const L = n === 'landen', mF = L ? cl((t - T_LAND[0] + 0.7) / 0.7) : 1, bF = L ? cl((t - T_LAND[1] + 0.7) / 0.7) : 1, oF = L ? cl((t - T_LAND[2] + 0.7) / 0.7) : 1;
    X.push(<Fountain key="fo" p={FOUNT} t={T} splash={L ? cl((t - T_LAND[0]) / 0.8) : 0} />, <DoughBowl key="bowl" p={BOWL} splat={L ? cl((t - T_LAND[1]) / 0.4) : 1} />, <Rollator key="rol" p={[ROLL[0], 0.0, ROLL[2]]} ry={Math.PI - 0.4} />);
    if (n === 'landen' || n === 'danke') {
      add({who: 'mayor', p: [FOUNT[0], (1 - mF * mF) * 30 + (mF >= 1 ? -0.3 : 0), FOUNT[2]], ry: 0.4, expr: mF < 1 ? 'scared' : 'wow', ...(mF < 1 ? AIR(1) : {})} as PP, 0.3);
      add({who: 'icecream', p: [BOWL[0], (1 - bF * bF) * 30 - (bF >= 1 ? 0.6 : 0), BOWL[2]], ry: 0.6, expr: bF < 1 ? 'scared' : 'blank', ...(bF < 1 ? AIR(1) : {})} as PP, 0.4);
      add({who: 'mrsgreen', p: [ROLL[0], (1 - oF * oF) * 30, ROLL[2] + (oF >= 1 ? 0.1 : 0)], ry: Math.PI - 0.4, sit: oF >= 1 ? 1 : 0, sitFix: true, expr: oF < 1 ? 'scared' : 'laugh', ...(oF < 1 ? AIR(1) : {})} as PP, oF >= 1 ? 0.15 : 0);
      if (L && t > T_LAND[1]) X.push(<Sparkle key="dsp" p={[BOWL[0], 2.2, BOWL[2]]} s={0.6} />);
      if (L) { bub('pl1', [FOUNT[0], 2.4, FOUNT[2]], T_LAND[0], 'PLATSCH!', 1.3, '#3bd0ff'); bub('pl2', [BOWL[0], 2.6, BOWL[2]], T_LAND[1], 'PLOPP!', 1.3); bub('pl3', [ROLL[0], 2.6, ROLL[2]], T_LAND[2], 'ZACK!', 1.3); }
    }
    if (n === 'landen') add({who: 'kevin', p: [LECT[0], 0, LECT[2] + 0.6], ry: Math.PI + 0.4, expr: 'grin', talk: talk(T)}, 0.12);
    if (n === 'danke') {   // the town lifts Kevin up, confetti
      CROWD.forEach(([who, p], i) => add({who, p: [KP[0] + Math.cos(i * 0.8) * 1.4, 0, KP[2] + Math.sin(i * 0.8) * 1.2], ry: Math.atan2(KP[0] - (KP[0] + Math.cos(i * 0.8) * 1.4), KP[2] - (KP[2] + Math.sin(i * 0.8) * 1.2)),
        expr: 'laugh', hands: {l: {at: [0.2, 2.1, 0.3]}, r: {at: [-0.2, 2.1, 0.3]}, k: 1}, talk: 0.5 + 0.5 * Math.sin(t * 9 + i)}));
      add({who: 'kevin', p: [KP[0], 2.15 + 0.15 * Math.sin(t * 6), KP[2]], ry: 0, expr: 'laugh', arms: {flex: 2.8, abd: 0.6, elbow: 0.2, k: 1}}, 0);
      bub('dk', [KP[0] - 1.5, 3.4, KP[2] + 0.5], w(181), 'DANKE!', 1.4);
      for (let i = 0; i < 50; i++) { const u = ((t - R.danke) * (0.35 + hsh(i) * 0.3) + hsh(i + 1)) % 1; X.push(<mesh key={'cf' + i} position={[KP[0] - 5 + hsh(i + 2) * 10, 8 - u * 8, KP[2] - 3 + hsh(i + 3) * 6]} rotation={[t * 4 + i, t * 3, 0]} scale={[0.1, 0.06, 0.01]}>
        <boxGeometry /><meshBasicMaterial color={['#ff3b6b', '#ffd21f', '#3bd0ff', '#7bff5a', '#c05aff'][i % 5]} /></mesh>); }
    }
    if (n === 'sekt' || n === 'schluck') {
      const kq = n === 'schluck' ? hic(t, T_K.slice(0, 3), KP, RROOF) : {p: KP, air: 0, n: 0}, gone = n === 'schluck' && kq.n >= 3;
      const oc = add({who: 'mrsgreen', p: [KP[0] + 1.3, 0, KP[2] - 0.6 - (n === 'schluck' ? 0 : 0)], ry: -1.9, expr: n === 'schluck' && kq.n ? 'wow' : 'smile', talk: n === 'sekt' && t < w(191) ? 0.3 * Math.max(0, Math.sin(t * 10)) : 0,
        hands: n === 'sekt' && t < w(191) + 0.4 ? {r: {at: [-0.1, 1.2, 0.5]}, k: 1, kr: 1, kl: 0} : undefined});
      if (n === 'sekt' && t < w(191) + 0.4) { const h = robloxPoint(oc, 'handR'); X.push(<Glass key="og" p={[h[0], h[1] - 0.05, h[2]]} s={1.3} col="#ffd0e0" />); }
      X.push(<mesh key="tab2" position={[KP[0] + 2.2, 0.5, KP[2] - 0.8]}><boxGeometry args={[1.2, 0.06, 0.7]} /><meshStandardMaterial color="#f4f4ee" /></mesh>, <Bottle key="ks" p={[KP[0] + 2.2, 0.53, KP[2] - 0.7]} s={1.8} col="#e84a8a" label="KINDERSEKT" />);
      const drink = n === 'schluck' && t < T_K[0], hasG = n === 'sekt' ? t > w(191) : t < T_K[0] + 0.1;
      const kc = add({who: 'kevin', p: kq.p, ry: Math.PI - 0.5, expr: kq.n ? 'scared' : drink ? 'sleep' : 'smile', talk: n === 'sekt' ? talk(T) : 0, ...(kq.air ? AIR(1) : hasG ? {hands: {r: {at: drink ? [-0.02, 1.62, 0.33] : [-0.15, 1.15, 0.42]}, k: 1, kr: 1, kl: 0}} : {})} as PP,
        n === 'schluck' && kq.n >= 2 ? 0 : 0.12 + kq.p[1]);
      if (hasG && !kq.air) { const h = robloxPoint(kc, 'handR'); X.push(<Glass key="kg" p={[h[0], h[1] - 0.05, h[2]]} r={drink ? [-1.6, 0, 0] : [0, 0, 0]} s={1.3} col="#ffd0e0" />); }
      if (n === 'schluck') hb('kh', T_K.slice(0, 3), [kq.p[0], kq.n >= 2 ? kq.p[1] : 0.12 + kq.p[1], kq.p[2]], 2.4);
      CROWD.slice(0, 5).forEach(([who, p], i) => add({who, p: [p[0], 0, p[2] - 1.2], ry: Math.PI + 0.2 * (i - 2), expr: gone ? 'wow' : 'laugh', nod: gone ? -0.6 : 0}));
      void gone;
    }
  }
  // ===================================================== the end: Kevin floats next to Oma in space - nobody dares to scare him
  if (n === 'ende' || (n === 'schluck' && t > T_K[3] - 0.05)) {
    const a = (Math.min(t, R.ende + 0.3) - T_K[3]) * 0.12,   // he stops drifting once 'ende' starts (the close-up keeps him)
      c: V3 = [SPACE[0] + Math.cos(a) * 6, SPACE[1], SPACE[2] + Math.sin(a) * 6];
    X.push(<Space key="space2" c={SPACE} />, <Satellite key="sat2" p={[SPACE[0] + 8, SPACE[1] + 5, SPACE[2] - 4]} t={t} />);
    const rise = n === 'schluck' ? cl((t - T_K[3]) / 0.8) : 1;
    add({who: 'kevin', p: [c[0], c[1] - 6 * (1 - rise), c[2]], ry: 1.05 + 0.15 * Math.sin(t), expr: n === 'ende' ? 'grin' : 'scared', talk: n === 'ende' ? talk(T) : 0, arms: {flex: 0.6, abd: 1.3, elbow: 0.5, k: 1}} as PP, 0);
    add({who: 'mrsgreen', p: [c[0] + Math.cos(a + 1.3) * 2.2, c[1] + 0.8, c[2] + Math.sin(a + 1.3) * 2.2], ry: a + Math.PI - 0.5, expr: 'laugh', wave: 1, waveT: t * 1.5, sit: 0.6, sitFix: true} as PP, 0);
    X.push(<Rollator key="rol3" p={[c[0] + Math.cos(a + 1.45) * 2.6, c[1] + 0.9, c[2] + Math.sin(a + 1.45) * 2.6]} ry={a} />);
    if (n === 'schluck') bub('k4', [c[0] + 0.4, c[1] + 2.0, c[2]], T_K[3], '!', 1.2);
  }
  // fireworks over the plaza at night
  const fw = night && n !== 'schluck' ? <Fireworks t={T} list={Array.from({length: 18}, (_, i) => [2 + hsh(i) * 18, 22 + hsh(i + 1) * 12, 26 + hsh(i + 2) * 14, R.silvester + i * 1.4 + hsh(i + 4), ['#ff3b6b', '#ffd21f', '#3bd0ff', '#7bff5a', '#c05aff'][i % 5]] as [number, number, number, number, string])} /> : null;

  // ---- ENGINE LIFE (2026-12-07): town life, reacting extras, comic FX on every beat
  const pop = (k: string, kind: Parameters<typeof Pop>[0]['kind'], p: V3, t0: number, dur = 1.4, side = 0.4) => X.push(<Pop key={k} kind={kind} p={headTop([p[0], gy(p[0], p[2]), p[2]])} t={t} t0={t0} dur={dur} side={side} />);
  const rx = (sub: V3, mood: 'funny' | 'shock' | 'happy' | 'calm', nn = 3, seed = 0) => reactors(sub, cam, t, mood, nn, 3.4, seed).forEach((c) => ppl.push(c as PP));
  const CLR: Record<string, [number, number, number][]> = {hook: [[NB[0], NB[2], 3], [FLY[0], FLY[2], 2]], regel: [[-1, 9.4, 5], [-1, 15, 6]], baecker: [[12, 5.5, 5], [12, 11.5, 7], [12, 17, 5]], oma: [[-24.5, 5, 4], [-24, 11, 6]], kevin: [[12, 6.2, 9]],
    lachen: [[0, 5, 5]], huss1: [[-14, 6.2, 4]], huss2: [[-14, 6.2, 4]], huss3: [[-14, 6.2, 4]], folgt: [[-14.5, 6.2, 3]], bm: [[11, 15, 9]], silvester: [[11, 14, 9]]};
  const lifeOn = CLR[n] && !(n === 'oma' && t > w(62) - 0.12);
  if (n === 'regel') { rx(RG[1], 'funny', 3, 1); pop('r1', '!', [3.0, 0, 7.4], T_RG[0] + 0.1); pop('r2', '!?', [-5.2, 0, 7.3], T_RG[3] + 0.1, 1.8); }
  if (n === 'bm') { pop('b1', '!', CROWD[2][1], T_BM[0] + 0.1); pop('b2', 'sweat', CROWD[4][1], T_BM[1] + 0.2, 1.8); }
  if (n === 'baecker') { rx(BAKER, 'funny', 3, 2); if (t > w(45)) pop('bk', 'heart', [9.0, 0, 6.0], w(46), 2.5); }
  if (n === 'oma' && t < w(62) - 0.12) { rx(OMA, 'funny', 2, 3); pop('op', 'note', OPA, w(58), 1.6, -0.4); }
  if (n === 'lachen') pop('ks', 'sweat', KL, w(82), 2.2);
  if (n.startsWith('huss')) rx(KT, 'funny', 2, n.length);
  if (n === 'mitternacht') pop('mq', '?', KN0, w(135), 2.2);
  if (n === 'landen' && t > T_LAND[0]) X.push(<Dizzy key="dz" p={[FOUNT[0], 2.6, FOUNT[2]]} t={t} t0={T_LAND[0] + 0.1} dur={5} />);
  if (n === 'danke') X.push(<Hearts key="hh" p={[KP[0] + 1.5, 2.4, KP[2] + 1]} t={t} />);
  const LIFE: React.ReactNode[] = [];
  if (lifeOn) LIFE.push(<CityLife key="life" t={t} cam={cam} clear={PLZ.includes(n) ? CLR[n].map(([x, z, r]) => [x, z + PZ, r] as [number, number, number]) : CLR[n]} aim={[CLR[n][0][0], 1, CLR[n][0][1] + (PLZ.includes(n) ? PZ : 0)]} camR={4.5} density={n === 'hook' ? 2.2 : 1.5} night={night} cars={!PLZ.includes(n)} yards={!night} birds={!night} />);

  const space = (n === 'oma' && t > w(62) - 0.12) || n === 'ende';
  const plz = PLZ.includes(n);
  return (<>
    {!space && (plz ? <Suburb night={night} skip={[13, 14]} clear={[2.5, 23.5]} flat /> : <Suburb night={false} skip={n === 'baecker' ? [5] : []} flat />)}
    {!space && <><Woods /><Hills />{night ? <NightSky /> : <Clouds />}</>}
    {n === 'baecker' && <Bakery p={SHOP} t={t} boom={-1} />}
    {LIFE}
    <group position={[0, 0, plz ? PZ : 0]}>
      {!space && plz && <><Rathaus x={11} z={21.2} t={T} />
        <Plaza x0={2.5} x1={23.5} beds={[[3.2, 6.4, 15.0, 16.2], [20.6, 23.2, 13.6, 16.2]]} benches={[[4.6, 19.7, Math.PI], [19.4, 19.7, Math.PI]]} lamps={[[3.4, 10.0], [23.2, 16.0], [6.2, 16.1], [16.0, 16.1]]} trees={[[21.8, 15.0]]} /></>}
      {fw}
      {ppl.map((c, i) => { const s = c.sc ?? 1; return s !== 1 ? <group key={'p' + i + c.who} position={c.p} scale={s}><Roblox c={{...c, p: [0, 0, 0]}} /></group> : <Roblox key={'p' + i + c.who} c={c} />; })}
      {X}
    </group>
  </>);
};
export const SetAfter: React.FC<P> = () => null;

/** 2D: the hook title, the rule list (1x / 2x / 3x), the clock at midnight */
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const t = f / 30, k = width / 1080, font = '"Archivo Black", Impact, sans-serif';
  const st = (top: number, size: number, col = '#ffd21f'): React.CSSProperties => ({position: 'absolute', top: height * top, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: size * k, color: col, WebkitTextStroke: `${13 * k}px #000`, paintOrder: 'stroke fill', lineHeight: 1.1});
  const rules: [number, string][] = [[T_RG[0], '1× = 1 METER'], [T_RG[1], '2× = AUFS DACH'], [T_RG[3], '3× = TSCHÜSS 👋']];
  return (<>
    {t < 2.8 && <div style={{...st(0.1, 100), transform: `scale(${0.85 + 0.15 * cl(t / 0.15)})`, opacity: 1 - cl((t - 2.5) / 0.3)}}>SCHLUCKAUF = ABHEBEN 🚀</div>}
    {t > T_RG[0] - 0.05 && t < R.bm && <div style={st(0.1, 78)}>{rules.filter(([a]) => t >= a - 0.05).map(([, s]) => <div key={s}>{s}</div>)}</div>}
    {t > w(129) && t < T_MN[0] + 0.6 && <div style={{...st(0.12, 130, '#ffffff'), transform: `scale(${1 + 0.1 * Math.sin(t * 20)})`}}>🎆 00:00 🎆</div>}
  </>);
};
