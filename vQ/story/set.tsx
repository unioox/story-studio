// 10 FLUGSAURIER (German, Kevin Huss, ~54 s): a pterodactyl sits on the church tower and snatches everything shiny (the mayor's car, the fire ladder,
// the blue light, the mayor + his money). Kevin (afraid of pigeons) puts on Oma's tinfoil hat, climbs the tower, gets snatched, flies over the town,
// sees the egg in the fountain -> it wasn't stealing, it was searching. He brings the egg back, everything is returned (except the money), the baby hatches: "Mama".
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
import {SHOT_REAL as R, WORDS} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {Church, Ptero, Nest, Egg, FireTruck, Ladder, PoliceCar, LightBar, Money, TinfoilHat, Pigeon, Fountain, Sparkle, Puff} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ptero/voice.mp3', bed: null};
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

// ---------------------------------------------------------------- places
export const CH: V3 = [59, 0, -5];                       // the church (tower centre = CH + z 6.4)
export const TOP: V3 = [59, 19.45, 1.4];                 // flat tower top (the nest)
export const CAR0: V3 = [54, 0, 9.45];                   // the mayor's car (snatched in the hook)
export const FT: V3 = [59.5, 0, 11.4];                   // fire truck
export const PC: V3 = [40.5, 0, 11.1];                   // police car
export const MAY: V3 = [54.4, 0, 6.8];                   // the mayor with the money
export const KEV: V3 = [52.5, 0, 6.6], OMA: V3 = [51.2, 0, 6.3];
export const FOUNT: V3 = [47.5, 0, 13.4];
export const KB: V3 = [49.6, 0, 11.0], DL: V3 = [52.4, 0, 11.0];   // the return: Kevin with the egg, the dino landed in front of him
export const CROWD: [Who, V3, number][] = [['nina', [50.6, 0, 7.4], 0.3], ['leo', [53.2, 0, 7.6], -0.2], ['kid', [57.6, 0, 7.5], -0.5], ['maya', [48.8, 0, 6.8], 0.6], ['sam', [61.2, 0, 7.2], -0.8]];
/** dino in the nest (perched) */
const PERCH: V3 = [TOP[0], TOP[1] + 0.1, TOP[2] + 0.55];
/** a swoop: perch -> target (grab at mid) -> back to perch, over dur s */
export const swoop = (t: number, t0: number, target: V3, dur = 1.8, from: V3 = PERCH): {p: V3; ry: number; k: number} | null => {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return null;
  const a = u < 0.5 ? sm(u / 0.5) : 1 - sm((u - 0.5) / 0.5), up = Math.sin(Math.PI * u) * 2.5;
  const p = L3(from, [target[0], target[1] + 2.4, target[2]], a); p[1] += up * (1 - a);
  const dir = u < 0.5 ? [target[0] - from[0], target[2] - from[2]] : [from[0] - target[0], from[2] - target[2]];
  return {p, ry: Math.atan2(dir[0], dir[1]), k: u};
};
/** Kevin's flight: a big loop over the town, back to the tower (30.56 .. 37.6) */
export const FL0 = 30.2, FL1 = 37.6;
export const flight = (t: number): {p: V3; ry: number} => { const s = cl((t - FL0) / (FL1 - FL0)), c: V3 = [50, 0, 8], th0 = Math.atan2(TOP[2] - c[2], TOP[0] - c[0]);
  const at = (q: number): V3 => { const th = th0 - 2 * Math.PI * 0.92 * q, r = 11 + 13 * Math.sin(Math.PI * q); return [c[0] + r * Math.cos(th), 21 + 9 * Math.sin(Math.PI * q), c[2] + r * Math.sin(th)]; };
  const p = at(s), q = at(Math.min(1, s + 0.01)), d = [q[0] - p[0], q[2] - p[2]]; return {p, ry: Math.atan2(d[0], d[1] || 1e-6)};
};
const HOOK_GRAB = 0.95, T_LADDER = 7.0, T_BAR = 10.4, T_MAYOR = 14.4, T_PIGEON = 18.35, T_SNATCH = 29.65, T_LAND = 40.2;
const T_DROP_L = 43.75, T_DROP_B = 44.7, T_DROP_M = 45.75, T_CRACK = 49.55, T_HATCH = 50.1;

export const SetBefore: React.FC<P> = ({f}) => {
  const T = f / 30, t = T, n = shotAt(f).name;
  const ppl: RobloxP[] = [], X: React.ReactNode[] = [];
  const add = (c: RobloxP, floor?: number): RobloxP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const late = t >= R.zurueck;
  // what is in the nest right now
  const hasCar = t >= HOOK_GRAB + 0.9 && t < 52, hasLadder = t >= T_LADDER + 0.9 && t < T_DROP_L, hasBar = t >= T_BAR + 0.9 && t < T_DROP_B, mayorUp = t >= T_MAYOR + 0.9 && t < T_DROP_M - 0.6;

  // ================================================== the church + the nest
  X.push(<Church key="church" p={CH} t={t} />, <Nest key="nest" p={[TOP[0], TOP[1], TOP[2]]} r={1.75} />);
  if (hasCar) X.push(<RCar key="carNest" p={[TOP[0], TOP[1] + 0.3, TOP[2] - 1.45]} ry={0.05} col="#c0392b" />);
  if (hasLadder) X.push(<Ladder key="ladNest" p={[TOP[0] + 0.8, TOP[1] + 0.9, TOP[2] + 0.2]} r={[0.2, 0.9, 0.5]} len={5} />);
  if (hasBar) X.push(<LightBar key="barNest" p={[TOP[0] - 1.0, TOP[1] + 0.55, TOP[2] + 1.0]} r={[0.2, 0.6, 0.1]} t={t} />);
  if (mayorUp) add({who: 'mayor', p: [TOP[0] + 0.9, TOP[1] + 0.1, TOP[2] + 0.9], ry: 0.4, sit: 1, sitFix: true, expr: n === 'bmnest' ? 'grin' : 'worried', wave: n === 'bmnest' ? 1 : 0, waveT: t * 1.6}, 0);
  // sparkles on the shiny things (Kevin notices: it only takes shiny things)
  if (n === 'nest' || n === 'glanz' && t > 24.0) [[TOP[0] + 1.6, TOP[1] + 1.6, TOP[2] - 1.0], [TOP[0] + 1.9, TOP[1] + 1.5, TOP[2] + 0.9], [TOP[0] - 1.1, TOP[1] + 1.0, TOP[2] + 1.7], [TOP[0] + 0.9, TOP[1] + 1.7, TOP[2] + 1.6], [TOP[0] - 1.6, TOP[1] + 1.4, TOP[2] - 1.2]].forEach((p, i) =>
    X.push(<Sparkle key={'gl' + i} p={p as V3} s={1.8 * (0.55 + 0.45 * Math.sin(t * 5 + i * 1.7))} />));

  // ================================================== the dino: perched / swooping / flying with Kevin / landed
  { let dp: V3 = PERCH, dry = 0.3, flap: number | undefined, fold = 1, jaw = 0, sad = 0, rx = 0;
    let carry: React.ReactNode = null;
    const sw = (t0: number, tg: V3, dur = 1.8) => swoop(t, t0, tg, dur);
    const hook = t < 2.3 ? (() => { const u = cl(t / 2.3), a: V3 = [40, 15, 22], g: V3 = [CAR0[0], 2.6, CAR0[2]];
      const p = u < 0.41 ? L3(a, g, sm(u / 0.41)) : L3(g, [PERCH[0], PERCH[1] + 2.5, PERCH[2] + 1.5], sm((u - 0.41) / 0.59)); return {p, ry: u < 0.41 ? Math.atan2(g[0] - a[0], g[2] - a[2]) : Math.atan2(PERCH[0] - g[0], PERCH[2] - g[2]), k: u}; })() : null;
    const s1 = sw(T_LADDER - 0.9, [FT[0] - 3.5, 13, FT[2] - 4]), s2 = sw(T_BAR - 0.9, [PC[0], 1.9, PC[2]]), s3 = sw(T_MAYOR - 0.9, [MAY[0], 2.2, MAY[2]]);
    const flying = t >= T_SNATCH - 0.6 && t < FL1 + 0.4;
    if (hook) { dp = hook.p; dry = hook.ry; flap = t * 7; fold = 0; jaw = t < 0.7 ? 1 : 0; rx = 0.15;
      if (t > HOOK_GRAB) carry = <RCar key="carFly" p={[dp[0], dp[1] - 2.3, dp[2]]} ry={dry - Math.PI / 2} col="#c0392b" />; }
    else if (s1 || s2 || s3) { const s = (s1 || s2 || s3)!; dp = s.p; dry = s.ry; flap = t * 7; fold = 0; jaw = s.k < 0.5 ? 0.6 : 0;
      if (s.k > 0.5) carry = s1 ? <Ladder key="ladFly" p={[dp[0], dp[1] - 0.6, dp[2]]} r={[0, dry, 0.3]} len={5} /> : s2 ? <LightBar key="barFly" p={[dp[0], dp[1] - 0.3, dp[2]]} t={t} /> :
        <group key="mayFly"><Roblox c={{who: 'mayor', p: [dp[0], dp[1] - 1.95, dp[2]], ry: dry, t, expr: 'scared', arms: {flex: 2.9, abd: 0.3, elbow: 0.2, k: 1}}} /><Money p={[dp[0], dp[1] + 0.2, dp[2] + 0.5]} r={[0.3, dry, 0]} s={1.4} /></group>; }
    else if (flying) { const fl = t < FL0 ? {p: L3(PERCH, flight(FL0).p, sm((t - T_SNATCH + 0.6) / 0.6)), ry: flight(FL0).ry} : flight(t); dp = fl.p; dry = fl.ry; flap = t * 6; fold = 0; jaw = t > 30.2 && t < 30.6 ? 1 : 0;
      if (t >= T_SNATCH) carry = <group key="kevFly"><Roblox c={{who: 'kevin', p: [dp[0], dp[1] - 2.0, dp[2]], ry: dry, t, expr: t > 32.4 ? 'wow' : 'scared', arms: {flex: 2.9, abd: 0.25, elbow: 0.2, k: 1}, walk: (t * 5) % 8, stepLen: 0.01, stride: 0.6}} />
        <TinfoilHat p={[dp[0], dp[1] - 2.0 + 1.5, dp[2]]} ry={dry} s={0.9} /></group>; }
    else if (t >= T_LAND - 0.7 && t < 47.9) { const u = sm((t - T_LAND + 0.7) / 0.7); dp = L3(PERCH, DL, u); dry = -Math.PI / 2; fold = u; flap = u < 1 ? t * 7 : undefined; sad = 0;
      jaw = n === 'geld' ? 0 : 0; }
    else if (t >= 47.9) { dp = DL; dry = -Math.PI / 2 + 0.4; fold = 1; }
    if (n === 'gesucht' || n === 'ei' && t > 36.8) { sad = 1; }
    if (n === 'turm' || n === 'keiner') jaw = Math.max(0, Math.sin(t * 3)) * 0.4;
    X.push(<Ptero key="dino" p={dp} ry={dry} rx={rx} t={t} flap={flap} fold={fold} jaw={jaw} sad={sad} s={1.25} />);
    if (carry) X.push(carry);
    // the money stays in its beak at the end
    if (t >= 46.6 && t < 52) X.push(<Money key="beakMoney" p={[dp[0] - 2.0, dp[1] + 3.35, dp[2] - 0.1]} r={[0.2, dry, 0.1]} s={1.3} />); }

  // ================================================== hook: the crowd screams, the mayor's car is gone
  if (t < R.turm) { CROWD.forEach(([who, p, ry], i) => add({who, p, ry: ry + Math.PI, expr: 'scared', hands: {l: {at: 'ear'}, r: {at: 'ear'}, k: i % 2 ? 1 : 0}, lean: -0.1} as RobloxP));
    if (t < HOOK_GRAB) X.push(<RCar key="car0" p={CAR0} ry={0} col="#c0392b" />); }
  if (n === 'keiner') CROWD.forEach(([who, p, ry], i) => add({who, p, ry: ry + Math.PI, expr: i % 2 ? 'scared' : 'worried', look: 0.1 * Math.sin(t + i), nod: -0.35} as RobloxP));
  // ================================================== fire brigade, police, the mayor
  if (['feuer', 'leiter', 'zurueck', 'geld', 'baby', 'bringt'].includes(n)) {
    const up = n === 'feuer' ? sm((t - R.feuer - 0.1) / 0.8) : 0, len = n === 'feuer' ? 4 + 12 * sm((t - R.feuer - 0.5) / 0.9) : 4;
    const ladderBack = t >= T_DROP_L + 0.5, gone = n !== 'feuer' && !ladderBack || n === 'feuer' && t >= T_LADDER;
    X.push(<FireTruck key="ft" p={FT} up={n === 'feuer' ? up : 0} yaw={1.15} len={len} gone={gone} t={t} />);
    if (n === 'feuer') add({who: 'sam', p: [FT[0] - 4.2, 0, FT[2] - 1.6], ry: -2.4, expr: t > T_LADDER ? 'scared' : 'smile', hands: {r: {at: [-0.15, 1.0, 0.4]}, k: 1, kr: 1, kl: 0}}, 0);
    if (n === 'feuer') X.push(<FireHelmet key="fh" c={ppl[ppl.length - 1]} />);
    if (t >= T_DROP_L && t < T_DROP_L + 0.5) { const u = (t - T_DROP_L) / 0.5; X.push(<Ladder key="ladDrop" p={[FT[0] - 1.8 + 2, 2.6 + 14 * (1 - u * u), FT[2]]} r={[0, 0, 0]} len={4} />); }
  }
  if (['polizei', 'zurueck', 'geld', 'baby', 'bringt'].includes(n)) {
    const barOn = n === 'polizei' ? t < T_BAR : t >= T_DROP_B + 0.45;
    X.push(<PoliceCar key="pc" p={PC} bar={barOn} t={t} />);
    if (t >= T_DROP_B && t < T_DROP_B + 0.45) { const u = (t - T_DROP_B) / 0.45; X.push(<LightBar key="barDrop" p={[PC[0] - 0.2, 1.86 + 14 * (1 - u * u), PC[2]]} t={t} />); }
    if (n === 'polizei') { const pc = add({who: 'ollie', p: [PC[0] + 1.0, 0, PC[2] - 1.7], ry: 0.6, expr: t > T_BAR ? 'scared' : 'angry', hands: t < T_BAR ? {r: {at: [-0.3, 1.9, 0.3]}, k: 1, kr: 1, kl: 0} : {l: {at: 'ear'}, r: {at: 'ear'}, k: 1}});
      X.push(<CopCap key="cc" c={pc} />); }
  }
  if (n === 'bm' && t < T_MAYOR + 0.05) { const mc = add({who: 'mayor', p: MAY, ry: -0.5, expr: t > T_MAYOR - 0.6 ? 'scared' : 'grin', talk: t < 13.9 ? talk(T) : 0, hands: {r: {at: [-0.2, 2.0, 0.35]}, k: 1, kr: 1, kl: 0}});
    const h = robloxPoint(mc, 'handR'); X.push(<Money key="m0" p={[h[0], h[1] + 0.12, h[2]]} r={[1.2, mc.ry, 0]} s={1.3} />); }
  // ================================================== Kevin: pigeon, CTA, notices, tinfoil hat, climbs
  if (n === 'kevin' || n === 'cta') { const pg = t >= T_PIGEON, scream = t > T_PIGEON + 0.45 && n === 'kevin';
    const kc = add({who: 'kevin', p: KEV, ry: 0.25, expr: scream ? 'scared' : n === 'cta' ? 'angry' : 'smile', talk: talk(T), hands: scream ? {l: {at: 'ear'}, r: {at: 'ear'}, k: 1} : undefined, lean: scream ? -0.15 : 0, nod: n === 'cta' ? 0.05 : 0} as RobloxP);
    if (n === 'kevin' && pg) { const hd = robloxPoint(kc, 'head'), land = sm((t - T_PIGEON) / 0.35), fly = t > T_PIGEON + 0.9;
      const pp: V3 = fly ? [hd[0] + (t - T_PIGEON - 0.9) * 3, hd[1] + 0.35 + (t - T_PIGEON - 0.9) * 2.5, hd[2]] : L3([hd[0] + 1.5, hd[1] + 1.2, hd[2] + 0.6], [hd[0], hd[1] + 0.35, hd[2]], land);
      X.push(<Pigeon key="pig" p={pp} ry={-1.2} t={t} fly={land < 1 || fly ? 1 : 0} />); } }
  if (n === 'glanz' || n === 'nest') { const kc = add({who: 'kevin', p: KEV, ry: Math.PI - 0.3, expr: t > 24.0 ? 'wow' : 'neutral', nod: -0.45, hands: {l: {at: [0.1, 1.5, 0.3]}, r: {at: [-0.1, 1.5, 0.3]}, k: 1}} as RobloxP);
    const h1 = robloxPoint(kc, 'handL'), h2 = robloxPoint(kc, 'handR'); X.push(<Binocs key="bin" a={h1} b={h2} ry={kc.ry} />); }
  if (n === 'hut') { const on = sm((t - 26.6) / 0.4);
    const kc = add({who: 'kevin', p: KEV, ry: -0.5, expr: on > 0.5 ? 'angry' : 'neutral', nod: -0.05} as RobloxP);
    const oc = add({who: 'mrsgreen', p: OMA, ry: 0.9, expr: 'grin', hands: on < 1 ? {r: {at: [-0.1, 1.5, 0.45]}, k: 1, kr: 1, kl: 0} : undefined}); void oc;
    const hd = robloxPoint(kc, 'head'), oh = robloxPoint(oc, 'handR'); X.push(<TinfoilHat key="hat" p={L3([oh[0], oh[1] + 0.05, oh[2]], [hd[0], hd[1] + 0.3, hd[2]], on)} ry={kc.ry} s={1.1} />);
    if (on > 0.9) X.push(<Sparkle key="hsp" p={[hd[0] + 0.1, hd[1] + 0.65, hd[2]]} s={0.6 * Math.max(0, Math.sin(t * 6))} />); }
  if (n === 'klettern' || n === 'schnapp' && t < T_SNATCH) {   // grip by grip up the tower front (z = tower face)
    const u = cl((t - R.klettern) / 1.6), N = 4, i = Math.min(N - 1, Math.floor(u * N)), fr = u * N - i, y = 12.2 + 1.0 * (i + sm(fr / 0.75)), face = CH[2] + 6.4 + 1.85 + 0.32;
    const kc = add({who: 'kevin', p: [TOP[0] + 0.6, y, face], ry: Math.PI, expr: 'angry', sit: 0.4, sitFix: true,
      hands: {space: 'world', l: [TOP[0] + 0.85, y + 1.55 + (i % 2 ? 0.3 * sm(fr) : 0), face - 0.12], r: [TOP[0] + 0.35, y + 1.55 + (i % 2 ? 0 : 0.3 * sm(fr)), face - 0.12], k: 1}} as RobloxP, 0);
    const hd = robloxPoint(kc, 'head'); X.push(<TinfoilHat key="hat2" p={[hd[0], hd[1] + 0.3, hd[2]]} ry={kc.ry} s={1.1} />, <Sparkle key="hsp2" p={[hd[0], hd[1] + 0.7, hd[2] + 0.2]} s={0.5 * Math.max(0, Math.sin(t * 6))} />); }
  // ================================================== the egg in the fountain, the return, the money, the baby
  X.push(<Fountain key="fo" p={FOUNT} t={t} />);
  const eggInFountain = t < R.bringt - 0.2;
  if (eggInFountain) X.push(<Egg key="eggF" p={[FOUNT[0] + 1.0, 0.42, FOUNT[2] + 0.55]} s={1.2} glow={n === 'ei' || n === 'sieht' ? 0.5 + 0.4 * Math.sin(t * 6) : 0} />);
  if (['bringt', 'zurueck', 'geld', 'baby'].includes(n)) {
    const holding = t < 41.9, eggP: V3 = holding ? [KB[0] + 0.5, 1.15, KB[2]] : [KB[0] + 1.0, gy(KB[0], KB[2]), KB[2] + 0.2];
    const kc = add({who: 'kevin', p: KB, ry: Math.PI / 2, expr: n === 'baby' && t > T_HATCH ? 'wow' : n === 'geld' ? 'laugh' : 'smile', talk: talk(T),
      hands: holding ? {l: {at: [0.18, 1.15, 0.45]}, r: {at: [-0.18, 1.15, 0.45]}, k: 1} : undefined, sit: n === 'baby' && t > T_HATCH + 0.6 ? 0.5 : 0, sitFix: true} as RobloxP); void kc;
    const crack = n === 'baby' ? cl((t - T_CRACK) / 0.6) : 0;
    X.push(<Egg key="egg2" p={eggP} s={1.2} crack={crack} />);
    if (t >= T_HATCH) { const u = sm((t - T_HATCH) / 0.5), hug = t > T_HATCH + 0.9;
      X.push(<Ptero key="baby" p={hug ? [eggP[0] - 0.55, eggP[1], eggP[2]] : [eggP[0], eggP[1] + 0.35 * u, eggP[2]]} ry={-Math.PI / 2} t={t} fold={1} jaw={t > 50.6 && t < 51.2 ? 0.8 : 0} s={0.3 * (0.7 + 0.3 * u)} baby />);
      if (t > 50.6 && t < 52) X.push(<Sparkle key="hrt" p={[eggP[0] - 0.4, eggP[1] + 1.0 + (t - 50.6) * 0.3, eggP[2]]} s={0.4} />); }
    // the mayor drops into the fountain (splash), then stands there wet + angry about the money
    if (t >= T_DROP_M - 0.6) { const u = cl((t - T_DROP_M + 0.6) / 0.6), mp: V3 = [FOUNT[0] - 0.3, 0.25 + 12 * (1 - u * u), FOUNT[2] - 0.2];
      add({who: 'mayor', p: mp, ry: 0.9, expr: n === 'geld' ? 'angry' : u < 1 ? 'scared' : 'worried', arms: u < 1 ? {flex: 2.8, abd: 0.5, elbow: 0.2, k: 1} : undefined, talk: 0} as RobloxP, 0);
      if (u >= 1) X.push(...[0, 1, 2, 3, 4, 5].map((i) => <Puff key={'spl' + i} p={[FOUNT[0] + Math.cos(i) * 0.9, 0.2, FOUNT[2] + Math.sin(i) * 0.9]} t={t} t0={T_DROP_M + i * 0.03} life={0.9} s={0.6} col="#cfefff" />)); }
    if (n === 'baby' || n === 'geld') CROWD.slice(0, 3).forEach(([who, p], i) => add({who, p: [p[0] - 2 + i * 0.4, 0, p[2] + 2.2], ry: Math.PI / 2 + 0.6, expr: n === 'baby' ? 'wow' : 'laugh'} as RobloxP));
  }

  return (<>
    <Suburb night={false} skip={[16, 17]} /><SkyDome /><Woods /><Hills /><Clouds />
    
    {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
    {X}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

/** firefighter helmet + police cap on a character's head */
const FireHelmet: React.FC<{c: RobloxP}> = ({c}) => { const hd = robloxPoint(c, 'head'); return (<group position={[hd[0], hd[1] + 0.24, hd[2]]} rotation={[0, c.ry, 0]}>
  <mesh castShadow><sphereGeometry args={[0.33, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#d8121e" roughness={0.4} /></mesh>
  <mesh position={[0, 0.0, -0.05]} rotation={[-0.1, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.03, 20]} /><meshStandardMaterial color="#b80e18" /></mesh>
  <mesh position={[0, 0.2, 0.28]}><boxGeometry args={[0.16, 0.14, 0.03]} /><meshStandardMaterial color="#ffd21f" metalness={0.6} /></mesh></group>); };
const CopCap: React.FC<{c: RobloxP}> = ({c}) => { const hd = robloxPoint(c, 'head'); return (<group position={[hd[0], hd[1] + 0.22, hd[2]]} rotation={[0, c.ry, 0]}>
  <mesh castShadow><cylinderGeometry args={[0.3, 0.27, 0.16, 18]} /><meshStandardMaterial color="#1f3a6a" /></mesh><mesh position={[0, 0.09, 0]}><cylinderGeometry args={[0.33, 0.3, 0.04, 18]} /><meshStandardMaterial color="#1f3a6a" /></mesh>
  <mesh position={[0, -0.06, 0.26]} rotation={[0.3, 0, 0]}><boxGeometry args={[0.4, 0.03, 0.18]} /><meshStandardMaterial color="#111" /></mesh><mesh position={[0, 0.02, 0.29]}><boxGeometry args={[0.1, 0.1, 0.02]} /><meshStandardMaterial color="#ffd21f" metalness={0.6} /></mesh></group>); };
/** binoculars between both hands */
const Binocs: React.FC<{a: V3; b: V3; ry: number}> = ({a, b, ry}) => { const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.05, (a[2] + b[2]) / 2];
  return (<group position={m} rotation={[-0.6, ry, 0]}>{[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.06, 0.2, 12]} /><meshStandardMaterial color="#1a1a1a" /></mesh>)}</group>); };
