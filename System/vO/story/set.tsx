// 08 AURA v2 (German, Kevin Huss): everybody has an aura score over the head. 6 aura edits (orbit camera + slow motion + bass drop / phonk).
// v2 (user feedback 2026-12-05): sigma guy drifts in with a sports car + long phonk edit (sigma face, teeth sparkle), several people with scores
// doing different things, Oma drifts her rollator, classroom + bathroom + basement as real rooms (under the town, y = -50, camera side open),
// pitbull, real fall, grip-by-grip lamp climb, the mayor at a real house door (cobweb + pigeon), ending: Kevin sneezes on the sigma guy.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, sitHeight, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {SkyDome} from '../../engine/kits/suburb/sky';
import {StreetDetails, kkStreetPreload, KK, kkPreload} from '../../engine/kits/kaykit/kaykit';
import type {Stage} from './stage';
import {MOUTH} from './mouth';
import {SHOT_REAL as R, WORDS} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {AuraTag, Popsicle, IceBlob, Rollator, Chalkboard, Room, Bulb, Sunglasses, Toothbrush, Sink, Parcel, PaintWall, Fountain, Balloon, Bus, Banner,
  SportsCar, Puff, Skid, Sparkle, Pitbull, Cobweb, Pigeon, Desk, SigmaJaw, PostBag, WallBoard, Poster, WallClock, BookShelf, Window3, Toilet, Bathtub, TowelRail, WashMachine, Boxes, Pipes, OldBike, OldSofa, Shelf, Plant2, Rathaus, Plaza} from './props';
kkStreetPreload(); kkPreload('furniture', ['shelf_B_large_decorated', 'cabinet_medium_decorated', 'lamp_standing']); kkPreload('restaurant', ['crate_buns']);
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'aura/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
const fwd = (p: V3, ry: number, l: V3): V3 => [p[0] + l[0] * Math.cos(ry) + l[2] * Math.sin(ry), p[1] + l[1], p[2] - l[0] * Math.sin(ry) + l[2] * Math.cos(ry)];
const fly = (t: number, t0: number, from: V3, to: V3, h = 1.4, dur = 0.7): V3 | null => { const u = (t - t0) / dur; if (u < 0) return null; const k = cl(u);
  return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + h * 4 * k * (1 - k), from[2] + (to[2] - from[2]) * k]; };
/** floor height: sidewalks 12 cm, lawns 8 cm, road 0 */
export const gy = (x: number, z: number) => { if (z <= 4.27 || z >= 20.73) return 0.08; if ((z > 4.27 && z < 8.23) || (z > 16.77 && z < 20.73)) return 0.12; return 0; };
/** start time of word i */
const w = (i: number) => WORDS[i][1];
/** slow motion inside an aura edit: time runs at 25 % from the edit start */
const EDITS = ['edit0', 'edit1', 'edit2', 'edit3', 'edit4', 'edit5'];
const slow = (t: number, n: string) => EDITS.includes(n) ? R[n] + (t - R[n]) * 0.25 : t;
/** front of the face (between the ears, pushed forward) + head width -> sunglasses sit on every character */
const face = (c: RobloxP): [V3, number] => { const a = robloxPoint(c, 'earL'), b = robloxPoint(c, 'earR'), wd = Math.hypot(a[0] - b[0], a[2] - b[2]);
  return [[(a[0] + b[0]) / 2 + Math.sin(c.ry) * wd * 0.52, (a[1] + b[1]) / 2 + 0.04 * wd / 0.45, (a[2] + b[2]) / 2 + Math.cos(c.ry) * wd * 0.52], wd / 0.45]; };
const hand = (c: RobloxP, side: 'R' | 'L' = 'R'): V3 => robloxPoint(c, side === 'R' ? 'handR' : 'handL');
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- places (exported: takes.ts + subjects.ts frame the same spots)
export const CARP: V3 = [-3.5, 0, 9.45];       // where the sports car stops
export const SIG: V3 = [-3.3, 0, 7.5];         // the sigma guy after stepping out
export const G: V3 = [2.2, 0, 6.4];            // the ice-cream guy
export const BAKER: V3 = [9.4, 0, 5.4], CUSTOMER: V3 = [7.9, 0, 5.4];
export const OMA0: V3 = [-3.6, 0, 6.6], OMA1: V3 = [-11.9, 0, 5.15];
export const CLASS: V3 = [60, -50, 0], TEACH: V3 = [60.9, -50, -3.4];
export const BASE: V3 = [0, -50, 0], BATH: V3 = [30, -50, 0];
export const SISTER: V3 = [30.3, -50, -0.95], MIRZ = -1.92;   // the bathroom mirror plane (z)
export const POST: V3 = [26.0, 0, 6.6], WIN: V3 = [27.54, 1.75, -1.0];   // v6: a real ground-floor window of house 25N (right of the door, not behind the tree)
export const MAYOR: V3 = [8.4, 0, 6.2], DOG: V3 = [7.1, 0, 6.9], KEV: V3 = [4.3, 0, 6.4];
export const WALL: V3 = [-6, 0, 4.75];
export const STAGE: V3 = [11, 0, 12.5], FOUNT: V3 = [16.4, 0, 12.6], LAMP: V3 = [20, 0, 8.0], GIRL: V3 = [18.6, 0, 9.5], KEND: V3 = [14.6, 0, 9.0], GEND: V3 = [15.8, 0, 9.1];
export const DOOR_X = 13.214, DOOR_Z = -1.0, HINGE: V3 = [DOOR_X - 0.55, 0.125, DOOR_Z], MAY2: V3 = [12.15, 0.3, 0.2];
export const TRIP_X = 3.2;                     // where Kevin trips
export const SNEEZE: V3 = [5.5, 0, 6.6];       // the sigma guy next to Kevin at the end
/** sports car: drift in from the left on the near lane, slide to the kerb (0 .. 1.3 s) */
export const carAt = (t: number): {p: V3; ry: number; dist: number} => { const u = cl(t / 1.3), e = 1 - (1 - u) * (1 - u);
  return {p: [-15 + 11.5 * e, 0, 11.1 + (CARP[2] - 11.1) * sm((t - 0.3) / 0.9)], ry: 0.8 * Math.sin(Math.PI * cl((t + 0.1) / 1.35)), dist: 11.5 * e}; };
/** Oma's rollator drift: slides backwards from OMA0 to OMA1 with a full spin (k 0..1) */
export const omaAt = (t: number): {p: V3; ry: number; k: number} => { const k = cl((t - w(38) + 0.25) / 1.6), e = 1 - Math.pow(1 - k, 2.2);
  return {p: [OMA0[0] + (OMA1[0] - OMA0[0]) * e, 0, OMA0[2] + (OMA1[2] - OMA0[2]) * sm((k - 0.55) / 0.45)], ry: -Math.PI / 2 + 2 * Math.PI * (1 - e), k}; };
/** Kevin trips here (time) */
export const tripT = () => w(114) + 0.15;
const STREET = ['hook', 'edit0', 'eis', 'plus500', 'edit1', 'baecker', 'oma', 'edit2', 'post', 'hund', 'kevin', 'stolper', 'folgt', 'training', 'wand', 'wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5', 'seitdem', 'oma2', 'bm2', 'nies'];
/** v4: these shots play on the town-hall PLAZA (road + far side, x 2.5 .. 23.5) */
export const PLZ = ['wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5'];
const FAIR = ['wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5', 'seitdem', 'oma2'];

export const SetBefore: React.FC<P> = ({f}) => {
  const sh = shotAt(f), T = f / 30, n = sh.name, t = slow(T, n);
  const ppl: RobloxP[] = [], X: React.ReactNode[] = [];
  const add = (c: RobloxP, floor?: number): RobloxP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const shades = (key: string, c: RobloxP, drop = 0) => { const [fp, k] = face(c); X.push(<Sunglasses key={key} p={[fp[0], fp[1] - drop, fp[2]]} ry={c.ry} s={k} />); };
  /** score over a head: p = the character's floor point (y = its floor height or room floor) */
  const tag = (key: string, p: V3, text: string, t0 = -1, big = false, dy = 0) => X.push(<AuraTag key={'tag' + key} p={[p[0], p[1] + (p[1] < -10 ? 0 : gy(p[0], p[2])) + 2.5 + dy, p[2]]} text={text} t={T} t0={t0} big={big} />);
  const street = STREET.includes(n);
  const carParked = street && !FAIR.includes(n) && !['hook', 'edit0', 'wand'].includes(n);   // v5: not in 'wand' (it stood right in front of the camera)

  // ================================================================ HOOK: the sigma guy drifts in with a sports car; people with scores all around
  if (n === 'hook' || n === 'edit0') {
    const c = n === 'hook' ? carAt(T) : carAt(9), door = sm((t - 1.15) / 0.35);
    X.push(<SportsCar key="car" p={c.p} ry={c.ry} door={door} roll={c.dist / 0.36} />);
    X.push(<RCar key="gapA" p={[CARP[0] - 6.4, 0, CARP[2]]} ry={0} col="#3fae6a" />, <RCar key="gapB" p={[CARP[0] + 6.0, 0, CARP[2]]} ry={0} col="#f2b632" />);   // v6: wider gap (the drift hit the green car)
    const rear = (tt: number): V3[] => { const q = carAt(tt); return [-0.95, 0.95].map((z) => fwd(q.p, q.ry, [-1.4, 0, z])); };
    const sk: V3[][] = [[], []]; const tEnd = n === 'hook' ? Math.min(T, 1.3) : 1.3;
    for (let tt = 0.05; tt <= tEnd + 1e-6; tt += 0.05) { const r = rear(tt); sk[0].push(r[0]); sk[1].push(r[1]); }
    X.push(<Skid key="sk0" pts={sk[0]} />, <Skid key="sk1" pts={sk[1]} />);
    if (n === 'hook') for (let k = 0; k < 18; k++) { const t0 = 0.02 + k * 0.075, r = rear(t0)[k % 2]; X.push(<Puff key={'pf' + k} p={r} t={n === 'hook' ? T : 1.7} t0={t0} life={0.9} s={0.75} />); }
    // the sigma guy: steps out (1.45 .. 2.25), then stands. Edit: adjusts the glasses, smirk, teeth sparkle
    const out = cl((t - 1.45) / 0.8), sp = L3([CARP[0] - 0.05, 0, 8.75], SIG, sm(out));
    if (t > 1.42) {
      const ed = n === 'edit0', fix = ed && T < R.edit0 + 1.6;
      const sc = add({who: 'dad', p: sp, ry: Math.PI + (2 * Math.PI - 1.27 - Math.PI) * sm(out), expr: 'sigma', walk: out < 1 ? sm(out) * 1.7 / 0.5 : 0, stepLen: 0.5, nod: -0.06, look: ed ? 0 : 0.15,
        hands: fix ? {r: {at: [-0.13, 1.83, 0.26]}, k: sm((T - R.edit0 - 0.1) / 0.3) * (1 - sm((T - R.edit0 - 1.3) / 0.3))} : {l: {at: [0.3, 0.95, 0.05]}, r: {at: [-0.3, 0.95, 0.05]}, k: 0.35}});
      shades('sgS', sc); { const [fp, k] = face(sc); X.push(<SigmaJaw key="jawS" p={fp} ry={sc.ry} s={k} />); }
      if (ed) { const [fp, k] = face(sc), sp1 = cl(1 - Math.abs(T - R.edit0 - 0.2) / 0.18), sp2 = cl(1 - Math.abs(T - R.edit0 - 4.75) / 0.25);
        X.push(<Sparkle key="spG" p={[fp[0] + 0.12 * k, fp[1] + 0.03, fp[2] + 0.03]} s={0.5 * sp1} />, <Sparkle key="spT" p={[fp[0] - Math.cos(sc.ry) * 0.09 * k + Math.sin(sc.ry) * 0.05, fp[1] - 0.07 * k, fp[2] + Math.sin(sc.ry) * 0.09 * k + Math.cos(sc.ry) * 0.05]} s={0.22 * sp2} />); }
      { const cnt = ed ? Math.min(50000, Math.round(42000 + 8000 * sm((T - R.edit0) / 5.1))) : 42000, txt = cnt.toLocaleString('de-DE');
        if (!(ed && ((T > R.edit0 + 0.9 && T < R.edit0 + 1.75) || (T > R.edit0 + 2.6 && T < R.edit0 + 3.45) || (T > R.edit0 + 4.3 && T < R.edit0 + 5.15)))) tag('sig', sp, ed ? txt : '42.000', n === 'hook' ? 1.7 : -1, ed); }
    }
    // people with scores doing different things (background of the hook)
    const jx = -12 + 4.2 * T;
    tag('jog', [jx, 0, 5.0], '+150'); add({who: 'sam', p: [jx, 0, 5.0], ry: Math.PI / 2, walk: 4.2 * T / 1.0, stepLen: 1.0, run: 1, expr: 'smile'});
    const sel = add({who: 'nina', p: [-8.4, 0, 2.6], ry: 0.5, expr: 'grin', hands: {r: {at: [-0.15, 1.75, 0.5]}, k: 1}, tilt: 0.15}); tag('sel', [-8.4, 0, 2.6], '+80');
    { const h = hand(sel); X.push(<mesh key="phone" position={[h[0], h[1] + 0.06, h[2]]} rotation={[0, 0.5, 0]}><boxGeometry args={[0.08, 0.15, 0.015]} /><meshStandardMaterial color="#111" /></mesh>); }
    add({who: 'kid', p: [0.6, 0, 2.7], ry: 0.2, expr: 'laugh', wave: 1, waveT: t * 2.2, nod: 0.12 * Math.sin(t * 11), sway: 2}); tag('dance', [0.6, 0, 2.7], '-40');
    add({who: 'mom', p: [-12.6, 0, 2.4], ry: -0.6, expr: 'smile', hands: {r: {at: [-0.2, 1.0, 0.45]}, k: 1}}); tag('mom', [-12.6, 0, 2.4], '+20');
    X.push(...[0, 1, 2, 3, 4, 5].map((i) => { const u = ((t * 1.4 + i / 6) % 1); return <mesh key={'wat' + i} position={[-12.95, 1.0 - 1.0 * u * u, 2.85 + 0.55 * u]} scale={0.03}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#8fd4ff" /></mesh>; }));
    const gc = add({who: 'leo', p: G, ry: 0.2, expr: 'smile', hands: {r: {at: [-0.08, 1.12, 0.28]}, k: 1}, nod: -0.05}); shades('sgG', gc); { const hp = hand(gc); X.push(<Popsicle key="popH" p={[hp[0], hp[1] + 0.12, hp[2]]} r={[0.2, 0.2, -0.2]} s={1.5} />); }
    tag('gH', G, '9.400');
  }
  // ================================================================ the ice-cream guy (eis -> edit1)
  if (['eis', 'plus500', 'edit1'].includes(n)) {
    const fall = w(15), dropK = sm((t - fall + 0.3) / 0.35), ry = 0.2;
    const gc = add({who: 'leo', p: G, ry, expr: t < fall ? 'smile' : 'neutral', hands: {r: {at: [-0.08, 1.12, 0.28]}, k: 1}, nod: -0.05, look: 0.1, talk: t > fall ? 0.3 + 0.3 * Math.sin(t * 9) : 0});
    shades('sg', gc); const hp = hand(gc);
    X.push(<Popsicle key="pop" p={[hp[0], hp[1] + 0.12, hp[2]]} r={[0.2, ry, -0.2]} fell={t > fall - 0.3} s={1.5} />);
    if (t > fall - 0.3) { const k = dropK, fp: V3 = [hp[0] + Math.sin(ry) * 0.1, (hp[1] + 0.2) * (1 - k * k) + 0.14, hp[2] + Math.cos(ry) * 0.1]; X.push(k < 1 ? <Popsicle key="ice" p={fp} r={[k * 3, 0, 0]} s={1.5} /> : <IceBlob key="blob" p={fwd([G[0], 0.13, G[2]], ry, [-0.1, 0, 0.5])} />); }
    tag('g', G, n === 'eis' ? '9.400' : '9.900', n === 'plus500' ? w(22) : -1, n === 'edit1');
    if (n === 'plus500') tag('g5', [G[0] + 1.1, G[1], G[2]], '+500', w(22), false, -0.55);
    add({who: 'nina', p: [4.6, 0, 7.4], ry: -1.9, expr: 'wow'}); add({who: 'kid', p: [-0.4, 0, 7.6], ry: 1.9, expr: 'wow'});
  }
  // ================================================================ baker throws rolls into the bag without looking
  if (n === 'baecker') {
    add({who: 'icecream', p: BAKER, ry: 0, look: 1.0, expr: 'grin', hands: {r: {at: [-0.3, 1.2 + 0.2 * Math.sin(t * 9), 0.3]}, k: 1}});
    add({who: 'mom', p: CUSTOMER, ry: Math.PI / 2, expr: 'wow', hands: {l: {at: [0.12, 1.0, 0.45]}, r: {at: [-0.12, 1.0, 0.45]}, k: 1}});
    X.push(<KK key="crate" pack="restaurant" name="crate_buns" p={[BAKER[0] + 0.6, 0.12, BAKER[2] - 0.3]} />);
    X.push(<group key="bag" position={[CUSTOMER[0] + 0.5, 1.05 + 0.12, CUSTOMER[2]]}><mesh castShadow><boxGeometry args={[0.32, 0.42, 0.22]} /><meshStandardMaterial color="#d8b880" roughness={0.9} /></mesh></group>);
    for (let k = 0; k < 4; k++) { const t0 = R.baecker + 0.4 + k * 0.7, q = fly(t, t0, [BAKER[0] - 0.25, 1.4, BAKER[2] + 0.3], [CUSTOMER[0] + 0.5, 1.3, CUSTOMER[2]], 0.9, 0.55);
      if (q && t < t0 + 0.55) X.push(<mesh key={'roll' + k} position={[q[0], q[1] + 0.12, q[2]]} rotation={[t * 8, k, 0]} scale={[0.09, 0.06, 0.07]} castShadow><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#d89040" roughness={0.8} /></mesh>); }
    tag('b', BAKER, '+300', w(34));
  }
  // ================================================================ Oma DRIFTS her rollator backwards into the gap - one hand, sunglasses, smoke + skid marks
  if (n === 'oma' || n === 'edit2') {
    const o = omaAt(n === 'oma' ? t : 1e9), op = o.p;
    const oc = add({who: 'mrsgreen', p: op, ry: o.ry, expr: o.k > 0.02 && o.k < 1 ? 'grin' : 'smile', lean: o.k > 0 && o.k < 1 ? -0.12 : 0,
      hands: n === 'edit2' || o.k >= 1 ? {r: {at: [-0.2, 1.0, 0.45]}, l: {at: [0.3, 1.75, 0.15]}, k: 1, kl: n === 'edit2' ? 1 : sm((t - w(42)) / 0.3), kr: 1} : {r: {at: [-0.2, 1.0, 0.45]}, k: 1, kl: 0, kr: 1}});
    if (t > w(38) + 0.1 || n === 'edit2') shades('sgO', oc);
    const rp = fwd([op[0], 0.12, op[2]], o.ry, [0, 0, 0.55]); X.push(<Rollator key="rol" p={rp} ry={o.ry} />);
    const trail: V3[] = [], tE = n === 'oma' ? Math.min(t, w(38) + 1.4) : w(38) + 1.4;
    for (let tt = w(38) - 0.2; tt <= tE; tt += 0.04) { const q = omaAt(tt); trail.push(fwd([q.p[0], 0.12, q.p[2]], q.ry, [0, 0, 0.55])); }
    X.push(<Skid key="osk" pts={trail} w={0.12} />);
    for (let k = 0; k < 14; k++) { const t0 = w(38) - 0.15 + k * 0.1, q = omaAt(t0); X.push(<Puff key={'op' + k} p={fwd([q.p[0], 0.12, q.p[2]], q.ry, [0, -0.25, 0.4])} t={n === 'oma' ? t : w(38) + 3.2} t0={t0} life={1.5} s={0.7} />); }
    X.push(<Rollator key="r1" p={[OMA1[0] - 1.3, 0.12, OMA1[2]]} ry={-Math.PI / 2} col="#2f63a8" />, <Rollator key="r2" p={[OMA1[0] + 1.3, 0.12, OMA1[2]]} ry={-Math.PI / 2} col="#2aa860" />);
    add({who: 'dad', p: [-8.6, 0, 6.2], ry: -1.3, expr: o.k > 0.4 ? 'wow' : 'neutral'}); add({who: 'kid', p: [-9.2, 0, 7.4], ry: -1.9, expr: o.k > 0.4 ? 'wow' : 'smile'});
    tag('o', op, '+900', w(45), n === 'edit2');
  }
  // ================================================================ teacher: "Test." - whole class minus 200 (classroom under the town)
  if (n === 'lehrer') {   // v3: real classroom - big board on the front wall, the teacher in front of it FACING the class, camera from the back / the open side
    X.push(<Room key="class" p={CLASS} w={10} d={9} h={3.6} wall="#efe4c4" floor="#b98a5a" open={[1, 3]} />);
    X.push(<pointLight key="cl1" position={[CLASS[0] - 1.5, CLASS[1] + 3.2, CLASS[2]]} intensity={16} distance={12} decay={1.2} color="#fff4e0" />, <pointLight key="cl2" position={[CLASS[0] + 1.5, CLASS[1] + 3.2, CLASS[2] - 2.5]} intensity={14} distance={12} decay={1.2} color="#fff4e0" />);
    X.push(<WallBoard key="board" p={[CLASS[0] - 0.6, CLASS[1] + 1.75, CLASS[2] - 4.43]} />);
    // v4 (user: Plakate, Fenster mit Details, Wand hinter den Kindern): window with frame/sill/curtains, posters, clock, bookshelf;
    // the back wall (+z, behind the kids) is ONE-SIDED (faces into the room) so the camera behind it still sees through it
    const C = (x: number, y: number, z: number): V3 => [CLASS[0] + x, CLASS[1] + y, CLASS[2] + z];
    X.push(<Window3 key="win" p={C(-4.88, 1.95, -0.5)} ry={Math.PI / 2} w={2.4} h={1.3} />,
      <Poster key="pmap" p={C(-4.89, 2.0, -3.1)} ry={Math.PI / 2} kind="map" w={1.1} h={0.8} />, <Poster key="ppl" p={C(-4.89, 2.35, 2.6)} ry={Math.PI / 2} kind="planets" w={1.0} h={0.7} />,
      <BookShelf key="bsh" p={C(-4.7, 0, 3.4)} ry={Math.PI / 2} w={1.6} />, <WallClock key="clk" p={C(3.4, 2.85, -4.42)} />, <Poster key="prl" p={C(3.4, 1.7, -4.43)} kind="rules" w={1.1} h={0.8} />,
      <mesh key="backwall" position={C(0, 1.8, 4.45)} rotation={[0, Math.PI, 0]}><planeGeometry args={[10, 3.6]} /><meshStandardMaterial color="#e8dcbc" roughness={0.9} /></mesh>,
      <mesh key="backskirt" position={C(0, 0.1, 4.44)} rotation={[0, Math.PI, 0]}><planeGeometry args={[10, 0.2]} /><meshStandardMaterial color="#8a6a48" /></mesh>,
      <Poster key="pabc" p={C(-2.6, 2.1, 4.43)} ry={Math.PI} kind="abc" w={1.4} h={0.95} />, <Poster key="pmath" p={C(0.2, 2.1, 4.43)} ry={Math.PI} kind="math" w={1.1} h={0.8} />,
      ...[0, 1, 2, 3].map((i) => <mesh key={'draw' + i} position={C(2.2 + (i % 2) * 0.75, 1.75 + Math.floor(i / 2) * 0.6, 4.43)} rotation={[0, Math.PI, (i - 1.5) * 0.06]}><planeGeometry args={[0.6, 0.45]} /><meshStandardMaterial color={['#ffe08a', '#bfe4ff', '#ffc0d8', '#c8f0b0'][i]} /></mesh>),
      <mesh key="coatrail" position={C(-2.6, 1.35, 4.42)} rotation={[0, Math.PI, 0]}><planeGeometry args={[2.0, 0.08]} /><meshStandardMaterial color="#8a6a48" /></mesh>);
    add({who: 'icecream', p: TEACH, ry: 0, expr: t > w(52) - 0.1 ? 'grin' : 'neutral', talk: t < w(52) - 0.1 ? talk(T) : 0, hands: t < w(52) - 0.1 ? {r: {at: [-0.45, 1.5, 0.15]}, k: 1, kr: 1, kl: 0} : undefined}, 0);
    const kids: [RobloxP['who'], number, number][] = [['leo', -1.8, -0.8], ['nina', 0, -0.8], ['kid', 1.8, -0.8], ['maya', -1.8, 1.2], ['sam', 0, 1.2], ['kevin', 1.8, 1.2]];
    kids.forEach(([who, dx, dz], i) => { const p: V3 = [CLASS[0] + dx, CLASS[1], CLASS[2] + dz], shh = sitHeight(who) - 0.04;
      X.push(<Desk key={'desk' + i} p={[p[0], p[1], p[2] - 0.62]} ry={Math.PI} />, <mesh key={'stool' + i} position={[p[0], p[1] + shh / 2, p[2] + 0.12]} castShadow><boxGeometry args={[0.5, shh, 0.45]} /><meshStandardMaterial color="#6a7a8a" /></mesh>);
      const scared = t > w(57) + i * 0.06; add({who, p, ry: Math.PI, sit: 1, sitFix: true, expr: scared ? 'scared' : t > w(51) + 0.3 ? 'worried' : 'neutral', look: (i % 3 - 1) * 0.15}, 0);
      if (scared && i % 2 === 0) tag('k' + i, [p[0], p[1] - 0.55, p[2]], '-200', w(57) + i * 0.06); });
  }
  // ================================================================ Dieter: sunglasses, at night, in the basement (room under the town, camera side open)
  if (n === 'dieter' || n === 'edit3') {
    const dp: V3 = [BASE[0], BASE[1], BASE[2] - 0.6];
    X.push(<Room key="cellar" p={BASE} w={7} d={6} h={3.0} wall="#6a6a72" floor="#4a4a52" open={[1]} />, <Bulb key="bulb" p={[BASE[0], BASE[1] + 2.5, BASE[2] - 0.2]} i={9} />);
    X.push(<KK key="sh1" pack="furniture" name="shelf_B_large_decorated" p={[BASE[0] - 2.4, BASE[1], BASE[2] - 2.6]} />, <KK key="sh2" pack="furniture" name="cabinet_medium_decorated" p={[BASE[0] + 2.2, BASE[1], BASE[2] - 2.5]} />);
    // v4 (user: "im Keller kann mehr sein, alte Moebel"): old sofa, boxes, washing machine, old bike, pipes, rolled carpet
    const Bp = (x: number, y: number, z: number): V3 => [BASE[0] + x, BASE[1] + y, BASE[2] + z];
    X.push(<OldSofa key="sofa" p={Bp(-2.6, 0, 0.2)} ry={Math.PI / 2} />, <Boxes key="boxes" p={Bp(0.9, 0, -2.4)} />, <WashMachine key="wm" p={Bp(3.05, 0, -0.6)} ry={-Math.PI / 2} />,
      <OldBike key="bike" p={Bp(3.0, 0, 1.2)} ry={Math.PI / 2 + 0.1} />, <Pipes key="pipes" p={Bp(0, 2.65, -2.8)} len={6.8} />,
      <mesh key="rug" position={Bp(-1.0, 0.03, 0.8)} scale={[1.6, 0.02, 1.0]}><cylinderGeometry args={[1, 1, 1, 24]} /><meshStandardMaterial color="#8a3a2a" roughness={1} /></mesh>,
      <mesh key="rolled" position={Bp(-1.4, 0.15, -2.6)} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.15, 0.15, 1.6, 12]} /><meshStandardMaterial color="#6a5a8a" roughness={1} /></mesh>);
    const dc = add({who: 'sam', p: dp, ry: 0, expr: n === 'edit3' ? 'sigma' : 'neutral', hands: {l: {at: [-0.14, 0.95, 0.26]}, r: {at: [0.14, 0.98, 0.27]}, k: 1}, nod: -0.08}, 0); shades('sgd', dc);
    tag('d', dp, '+1.000', w(66), n === 'edit3');
  }
  // ================================================================ sister nods to her mirror image (bathroom under the town; the mirror is a window into a mirrored twin room)
  if (n === 'schwester') {
    const B0 = BATH[0], Y = BATH[1], H = 3.2;
    X.push(<Room key="bath" p={BATH} w={5} d={2 * Math.abs(MIRZ) - 0.06} h={H} wall="#f2f4f6" floor="#9fc8e6" tiles open={[0, 1]} />, <Sink key="sink" p={[B0, Y, MIRZ + 0.25]} glass />);
    // back wall with the mirror hole (x B0 +- 0.35, y 1.11 .. 1.99)
    const wl = (k: string, x0: number, x1: number, y0: number, y1: number) => X.push(<mesh key={k} position={[(x0 + x1) / 2, Y + (y0 + y1) / 2, MIRZ - 0.05]} receiveShadow><boxGeometry args={[x1 - x0, y1 - y0, 0.1]} /><meshStandardMaterial color="#dfe9ef" roughness={0.5} /></mesh>);
    wl('w0a', B0 - 2.5, B0 - 0.35, 0, H); wl('w0b', B0 + 0.35, B0 + 2.5, 0, H); wl('w0c', B0 - 0.35, B0 + 0.35, 0, 1.11); wl('w0d', B0 - 0.35, B0 + 0.35, 1.99, H);
    // v4 (user: "im Bad auch mehr Details"): bathtub with foam + duck + shower curtain, toilet, towels, bottle shelf, plant, bath mat
    X.push(<Bathtub key="tub" p={[B0 + 2.0, Y, -0.55]} ry={-Math.PI / 2} />, <Toilet key="wc" p={[B0 - 1.7, Y, MIRZ + 0.35]} />, <TowelRail key="towel" p={[B0 - 2.42, Y + 1.35, 0.2]} ry={Math.PI / 2} />,
      <Shelf key="shelf" p={[B0 + 0.85, Y + 1.25, MIRZ + 0.12]} />, <Plant2 key="plant" p={[B0 - 2.1, Y, 1.4]} />,
      <mesh key="mat" position={[SISTER[0], Y + 0.015, SISTER[2] + 0.1]}><boxGeometry args={[0.9, 0.02, 0.6]} /><meshStandardMaterial color="#7ec8f0" roughness={1} /></mesh>);
    X.push(<Room key="twinroom" p={[B0, Y, MIRZ - 1.2]} w={3} d={2.3} h={H} wall="#f2f4f6" floor="#9fc8e6" tiles open={[1]} />);
    X.push(<pointLight key="bl1" position={[B0, Y + 2.8, 0.4]} intensity={7} distance={10} decay={1.3} color="#fff6e8" />, <pointLight key="bl2" position={[B0, Y + 2.6, MIRZ - 1.3]} intensity={3} distance={4} decay={1.3} color="#fff6e8" />);
    const nodK = Math.max(0, Math.sin((t - w(70)) * 7)) * (t > w(70) && t < w(75) + 0.6 ? 1 : 0), brush = t < w(70) ? 0.02 * Math.sin(t * 20) : 0;
    const mc = add({who: 'maya', p: SISTER, ry: Math.PI, expr: t > w(70) ? 'sigma' : 'smile', nod: 0.28 * nodK, hands: {r: {at: 'ear'}, k: 0.8}}, 0); const [fp] = face(mc);
    X.push(<Toothbrush key="tb" p={[fp[0] + 0.02, fp[1] - 0.08 + brush, fp[2]]} r={[0, 0, Math.PI / 2]} />);
    const tz = 2 * MIRZ - SISTER[2], tw = add({who: 'maya', p: [SISTER[0], Y, tz], ry: 0, expr: t > w(70) ? 'sigma' : 'smile', nod: 0.28 * nodK, hands: {l: {at: 'ear'}, k: 0.8}}, 0); const [fp2] = face(tw);
    X.push(<Toothbrush key="tb2" p={[fp2[0] - 0.02, fp2[1] - 0.08 + brush, fp2[2]]} r={[0, 0, -Math.PI / 2]} />);
    tag('s', SISTER, '+50', w(76));
  }
  // ================================================================ postman throws a parcel over his shoulder through the open window
  if (n === 'post') {
    const t0 = w(80) + 0.2, ry = 0;
    const pc = add({who: 'postman', p: POST, ry, expr: 'grin', look: 0.2, hands: t < t0 + 0.2 ? {r: {at: L3([-0.2, 1.0, 0.35], [-0.15, 1.8, -0.1], sm((t - t0 + 0.4) / 0.4))}, k: 1} : undefined});
    const q = fly(t, t0, hand({...pc, hands: {r: {at: [-0.15, 1.8, -0.1]}, k: 1}}), WIN, 1.6, 0.9);
    if (!q) { const h2 = hand(pc); X.push(<Parcel key="pc0" p={[h2[0], h2[1] + 0.05, h2[2]]} />); } else if (t < t0 + 0.92) X.push(<Parcel key="pc" p={q} r={[t * 4, t * 2, 0]} />);
    { const hd = robloxPoint(pc, 'head'), ch = robloxPoint(pc, 'chest'); void hd; X.push(<PostBag key="pbag" p={[ch[0] + 0.32, ch[1] - 0.45, ch[2] + 0.05]} ry={pc.ry} />); }
    // v6 (user: "das Fenster ist nicht offen"): an OPEN window - dark room behind, both casements swung out, curtain blowing out
    X.push(<group key="openwin" position={[WIN[0], WIN[1], -1.1]}>
      <mesh><boxGeometry args={[1.25, 1.45, 0.05]} /><meshStandardMaterial color="#2a2430" roughness={1} /></mesh>
      <mesh position={[0, 0, 0.03]}><boxGeometry args={[1.42, 1.62, 0.04]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
      <mesh position={[0, 0, 0.035]}><boxGeometry args={[1.25, 1.45, 0.06]} /><meshStandardMaterial color="#2a2430" roughness={1} /></mesh>
      {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.62, 0, 0.07]} rotation={[0, sd * 1.15, 0]}><mesh position={[-sd * 0.31, 0, 0]}><boxGeometry args={[0.62, 1.42, 0.04]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
        <mesh position={[-sd * 0.31, 0, 0.025]}><planeGeometry args={[0.5, 1.28]} /><meshStandardMaterial color="#bfe4ff" roughness={0.05} metalness={0.3} transparent opacity={0.7} /></mesh></group>)}
      <mesh position={[-0.35, -0.1, 0.2 + 0.08 * Math.sin(T * 5)]} rotation={[0.25 + 0.1 * Math.sin(T * 4), 0, 0]}><planeGeometry args={[0.4, 1.2]} /><meshStandardMaterial color="#f2c8d8" side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.8, 0.12]}><boxGeometry args={[1.5, 0.08, 0.25]} /><meshStandardMaterial color="#ffffff" /></mesh></group>);
    tag('p', POST, '+2.000', w(90));
  }
  // ================================================================ even the mayor's dog (a pitbull) has more aura than me / Kevin / the trip
  if (n === 'hund') { add({who: 'mayor', p: MAYOR, ry: -0.25, expr: 'grin', hands: {l: {at: [0.25, 0.95, 0.3]}, k: 1, kl: 1, kr: 0}}); X.push(<Pitbull key="dog" p={[DOG[0], gy(DOG[0], DOG[2]), DOG[2]]} ry={0.15} t={t} s={1.45} />);
    tag('dog', [DOG[0], 0, DOG[2]], '+5.000', -1, false, -0.55); tag('may', MAYOR, '99.999'); }
  if (n === 'kevin') {   // v4 (user: "die Geh-Animation besser"): a real walk the whole shot, steady 1.05 m/s, feet locked to the stride, slight bounce + arm swing
    const dir = Math.PI / 2 - 0.55, d = 1.05 * Math.max(0, t - R.kevin), x0: V3 = [KEV[0] - Math.sin(dir) * 1.5, 0, KEV[2] - Math.cos(dir) * 1.5];
    const kp: V3 = [x0[0] + Math.sin(dir) * d, 0, x0[2] + Math.cos(dir) * d];
    add({who: 'kevin', p: kp, ry: dir, walk: d / 0.55, stepLen: 0.55, stride: 1, expr: 'smile', talk: talk(T), look: -0.35, nod: 0.03 * Math.abs(Math.sin(d / 0.55 * Math.PI))}); tag('kev', kp, '-3.000', w(107)); }
  if (n === 'stolper') {   // tripping over his own shoelace in front of the school - real fall (no more walking once he is down)
    const tt = tripT(), v = 1.25, x0 = TRIP_X - v * (tt - R.stolper), xw = x0 + v * (Math.min(t, tt) - R.stolper), k = sm((t - tt) / 0.75), slide = 0.35 * sm((t - tt) / 0.9);
    const x = xw + slide, fl = gy(x, 6.4), lie = k * (Math.PI / 2 - 0.08);
    X.push(<group key="trip" position={[x, fl + 0.18 * k, 6.4]} rotation={[0, Math.PI / 2, 0]}><group rotation={[lie, 0, 0]}><Roblox c={{who: 'kevin', p: [0, 0, 0], ry: 0, t, expr: k > 0.15 ? 'scared' : 'smile',
      walk: (Math.min(t, tt) - R.stolper) * v / 0.5, stride: t < tt ? 1 : 1 - k, stepLen: 0.5, arms: {flex: 2.4 * k, abd: 0.5 * k, elbow: 0.3, k}}} /></group></group>);
    X.push(<mesh key="lace" position={[x + 0.25, fl + 0.02, 6.48]} rotation={[0, 0.3, 0]}><boxGeometry args={[0.35, 0.01, 0.015]} /><meshStandardMaterial color="#ffffff" /></mesh>);
    if (k > 0.9) X.push(...[0, 1, 2, 3].map((i) => <Puff key={'dust' + i} p={[x + 0.7 + i * 0.3, fl - 0.25, 6.4 + (i % 2 ? 0.3 : -0.3)]} t={t} t0={tt + 0.7 + i * 0.05} life={0.9} s={0.5} col="#d8cbb0" />));
    ([['leo', [6.6, 0, 7.6], -2.3], ['nina', [7.3, 0, 6.1], -1.4], ['kid', [-0.4, 0, 7.8], 1.9], ['maya', [6.0, 0, 4.9], -2.0], ['sam', [-0.8, 0, 5.4], 1.4]] as [RobloxP['who'], V3, number][]).forEach(([who, p, ry], i) =>
      add({who, p, ry, expr: t > w(115) ? 'laugh' : 'neutral', nod: t > w(115) ? 0.1 * Math.sin(T * 14 + i) : 0}));
    tag('kev2', [x + 0.9 * k, 0, 6.4], '-3.000', -1, false, -1.3 * k);
  }
  if (n === 'folgt') { add({who: 'kevin', p: KEV, ry: 0, expr: 'grin', talk: talk(T), nod: 0.04 * talk(T), wave: t > R.folgt + 1.2 ? 0.8 : 0, waveT: t * 1.4}); tag('kev3', KEV, '-3.000'); }
  // ================================================================ training: cool face (huss) / leaning on the freshly painted wall
  if (n === 'training') { const huss = t > w(135) - 0.05 && t < w(137) + 0.3;
    const kc = add({who: 'kevin', p: KEV, ry: 0.15, expr: huss ? (Math.floor(t * 6) % 2 ? 'angry' : 'sigma') : t > w(138) ? 'sigma' : 'angry', nod: huss ? -0.1 : 0, look: huss ? 0.25 * Math.sin(t * 18) : 0}); shades('ksg', kc, t > w(138) ? 0.08 : 0); tag('kev4', KEV, '-3.000'); }
  if (n === 'wand') { const lean = t > w(143) && t < w(152) + 0.4, kp: V3 = [WALL[0] + 0.5, 0, WALL[2] + 0.45];
    X.push(<PaintWall key="pw" p={[WALL[0], gy(WALL[0], WALL[2]), WALL[2]]} len={4.5} />);
    add({who: 'kevin', p: kp, ry: 0, lean: lean ? -0.18 : 0, expr: t > w(149) ? 'scared' : 'sigma', hands: lean ? {l: {at: [0.3, 1.0, -0.15]}, r: {at: [-0.3, 1.0, -0.15]}, k: 1} : undefined});
    if (t > w(149)) X.push(<mesh key="stripe" position={[kp[0], gy(kp[0], kp[2]) + 1.25, kp[2] - 0.17]}><boxGeometry args={[0.7, 0.5, 0.02]} /><meshStandardMaterial color="#4fb3ff" /></mesh>);
    tag('kev5', kp, t > w(153) ? '-3.500' : '-3.000', t > w(153) ? w(153) : -1); if (t > w(153)) tag('kev5b', [kp[0] + 1.1, 0, kp[2]], '-500', w(153), false, -0.6); }
  // ================================================================ the aura contest: the mayor with 99,999
  if (FAIR.includes(n) && !['seitdem', 'oma2'].includes(n)) {
    X.push(<group key="ban" position={[10.6, 3.6, 14.9]} rotation={[0, Math.PI / 2, 0]}><Banner p={[0, 0, 0]} w={4.6} text="AURA" sub="WETTBEWERB · HEUTE" /></group>);
    X.push(<Fountain key="fo" p={FOUNT} t={T} splash={n === 'brunnen' ? cl((t - w(191) - 0.15) / 0.8) : 0} />);
    X.push(<mesh key="stage" position={[STAGE[0], 0.25, STAGE[2]]} castShadow receiveShadow><boxGeometry args={[3, 0.5, 2.2]} /><meshStandardMaterial color="#c8202a" roughness={0.6} /></mesh>);
    const mcc = add({who: 'mayor', p: [STAGE[0], 0.5, STAGE[2]], ry: Math.PI + 0.3, expr: n === 'edit4' ? 'sigma' : 'grin', nod: -0.06, hands: n === 'edit4' ? {l: {at: [0.35, 1.9, 0.1]}, r: {at: [-0.35, 1.9, 0.1]}, k: 1} : undefined}, 0); shades('msg', mcc);
    tag('mayor', [STAGE[0], 0.5, STAGE[2]], '99.999', n === 'wettbewerb' ? w(163) : -1, n === 'edit4');
    const away = ['weg', 'renn'].includes(n);
    ([['leo', [8.0, 0, 10.0], 0.5], ['nina', [9.4, 0, 9.6], 0.2], ['sam', [13.4, 0, 9.8], -0.5], ['icecream', [7.2, 0, 11.6], 1.1], ['mrsgreen', [12.2, 0, 10.2], -0.3], ['dad', [10.6, 0, 9.4], 0.05]] as [RobloxP['who'], V3, number][]).forEach(([who, p, ry], i) =>
      add({who, p, ry: ry + (away ? (i % 2 ? 1 : -1) * 2.4 * sm((T - R.weg - 0.15 - i * 0.12) / 0.45) : 0), expr: n === 'gibt' || n === 'unendlich' || n === 'edit5' ? 'wow' : away ? 'sigma' : 'smile',
        look: away ? (i % 2 ? 0.5 : -0.5) * sm((T - R.weg - i * 0.12) / 0.3) : 0, nod: away ? -0.12 * sm((T - R.weg - 0.4 - i * 0.12) / 0.3) : 0}));
    // the girl + her balloon
    const relT = w(172) - 0.1, rise = Math.max(0, t - relT), grab = w(187);
    const after = ['gibt', 'unendlich', 'edit5'].includes(n), have = t > grab && !after;
    const gcc = add({who: 'maya', p: after ? GEND : GIRL, ry: after ? Math.PI + 0.35 : 0.6, expr: after ? 'laugh' : rise > 0 ? 'sad' : 'smile', nod: rise > 0 && !after ? -0.3 : 0,
      hands: after ? {r: {at: [-0.2, 1.25, 0.3]}, k: 1} : rise <= 0 ? {r: {at: [-0.2, 1.1, 0.25]}, k: 1} : undefined}); const gh = hand(gcc);
    if (!have && !after) { const h0: V3 = [gh[0], gh[1] + 1.36, gh[2]], bp: V3 = rise <= 0 ? h0 : L3(h0, [LAMP[0] - 0.3, 5.3, LAMP[2] + 0.3], sm(rise / 2.2)); X.push(<Balloon key="bal" p={bp} t={T} />); }
    if (after) X.push(<Balloon key="bal3" p={[gh[0], gh[1] + 1.36, gh[2]]} t={T} />);
    // Kevin: run - up the lamp grip by grip - grab - fall into the fountain - give it back
    if (['renn', 'brunnen', 'gibt', 'unendlich', 'edit5'].includes(n)) {
      let kp: V3 = [7.2, 0, 9.0], ry = 0.8, pose: Partial<RobloxP> = {}, floor = 0, kbal = false;
      const tr = R.renn, run = cl((t - tr) / 1.1), climb = cl((t - w(183) - 0.05) / 1.35), fall = cl((t - w(188)) / 0.55);
      const pole: [number, number] = [LAMP[0], LAMP[2]], off: [number, number] = [-0.22, 0.18];   // Kevin's centre relative to the pole
      if (n === 'renn') {
        if (climb <= 0) { kp = L3([7.2, 0, 9.0], [pole[0] + off[0], 0, pole[1] + off[1]], sm(run)); ry = 1.65; pose = {walk: run * 9, stepLen: 1.0, run: 1, expr: 'angry'}; floor = gy(kp[0], kp[2]); }
        else { const N = 4, u = climb * N, i = Math.min(N - 1, Math.floor(u)), fr = u - i, pull = sm(fr / 0.75), y = 0.12 + 0.75 * (i + pull);
          kp = [pole[0] + off[0], y, pole[1] + off[1]]; ry = Math.atan2(-off[0], -off[1]); floor = 0;
          // one hand grips (fixed on the pole) while the body pulls up, the other reaches to the next grip - they swap every pull
          const grip = 0.12 + 0.75 * i + 1.4, next = grip + 0.75, rk = sm((fr - 0.35) / 0.55);
          const handAt = (side: number, yy: number): V3 => [pole[0] - 0.07 * side * Math.cos(ry) - 0.06 * Math.sin(ry), yy, pole[1] + 0.07 * side * Math.sin(ry) - 0.06 * Math.cos(ry)];
          const upR = i % 2 === 0, reachY = grip - 0.75 + (next - grip + 0.75) * rk;
          pose = {expr: 'angry', sit: 0.45, sitFix: true, hands: {space: 'world', l: handAt(1, upR ? grip : reachY), r: handAt(-1, upR ? reachY : grip), k: 1}}; }
        kbal = t > grab;
      } else if (n === 'brunnen') {
        const a: V3 = [pole[0] + off[0], 3.1, pole[1] + off[1]], b: V3 = [FOUNT[0] + 0.5, 0.2, FOUNT[2] - 0.3];
        kp = [a[0] + (b[0] - a[0]) * fall, a[1] + (b[1] - a[1]) * fall * fall, a[2] + (b[2] - a[2]) * fall]; ry = 0.9; floor = 0;
        pose = {expr: 'scared', hands: {l: {at: [0.4, 2.0, 0.1]}, r: {at: [-0.3, 2.4, 0.1]}, k: 1}};
        kbal = true;
      } else {
        kp = KEND; ry = Math.PI - 0.35; floor = gy(kp[0], kp[2]);
        pose = {expr: n === 'gibt' ? 'smile' : n === 'edit5' ? 'sigma' : 'laugh', hands: n === 'gibt' && t < w(198) + 0.4 ? {l: {at: [0.3, 1.4, 0.4]}, k: 1, kl: 1, kr: 0} : n === 'edit5' ? {l: {at: [0.35, 1.95, 0.1]}, r: {at: [-0.35, 1.95, 0.1]}, k: 1} : undefined};
        X.push(...[0, 1, 2, 3, 4].map((i) => <mesh key={'drip' + i} position={[kp[0] + (hsh(i) - 0.5) * 0.5, floor + 1.6 - ((T * 2 + hsh(i + 3)) % 1) * 1.5, kp[2] + (hsh(i + 7) - 0.5) * 0.3]} scale={0.03}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#9fdcff" /></mesh>));
      }
      const kc2 = add({who: 'kevin', p: kp, ry, ...pose} as RobloxP, floor);
      if (n === 'edit5') { shades('ksg5', kc2); const [fp, k] = face(kc2), s2 = cl(1 - Math.abs(T - R.edit5 - 2.2) / 0.25); X.push(<Sparkle key="spK" p={[fp[0] + Math.sin(kc2.ry) * 0.05, fp[1] - 0.075 * k, fp[2] + Math.cos(kc2.ry) * 0.05]} s={0.3 * s2} />); }
      if (kbal) { const kh = hand(kc2, n === 'renn' && climb > 0 ? 'L' : 'R'); X.push(<Balloon key="bal2" p={[kh[0], kh[1] + 0.76, kh[2]]} t={T} str={0.4} />); }
      if (!(n === 'edit5' && T > R.edit5 + 2.0)) tag('kevA', [kp[0], kp[1] + floor - gy(kp[0], kp[2]), kp[2]], n === 'unendlich' || n === 'edit5' ? '∞' : '-3.500', n === 'unendlich' ? w(205) : -1, n === 'edit5');
    }
  }
  // ================================================================ since then everybody helps everybody
  if (n === 'seitdem' || n === 'oma2') { const x = 4 - 2.2 * cl((t - R.seitdem) / 3.5);
    const oc = add({who: 'mrsgreen', p: [x, 0, 11.5], ry: -Math.PI / 2, walk: (t - R.seitdem) * 2, stepLen: 0.4, expr: 'grin', hands: {l: {at: [0.3, 2.25, 0]}, r: {at: [-0.3, 2.25, 0]}, k: 1}}); shades('sgO2', oc);
    X.push(<Bus key="bus" p={[x, 2.25, 11.5]} r={[0.03 * Math.sin(T * 3), 0, 0]} s={0.42} />); tag('oma3', [x, 1.25, 11.5], '+900');
    add({who: 'leo', p: [-2.6, 0, 7.4], ry: 0.4, expr: 'smile', hands: {l: {at: [0.25, 1.0, 0.4]}, r: {at: [-0.25, 1.0, 0.4]}, k: 1}}); X.push(<Parcel key="help" p={[-2.45, 1.15, 7.8]} />);
    add({who: 'kid', p: [8.2, 0, 7.2], ry: -0.5, expr: 'laugh', wave: 1, waveT: t * 2}); }
  // ================================================================ the mayor holds the door of his house open - for six hours (cobweb, pigeon on the hat, people walking in)
  if (n === 'bm2') {
    X.push(<mesh key="hole" position={[DOOR_X, 1.25, DOOR_Z - 0.02]}><boxGeometry args={[1.12, 2.26, 0.12]} /><meshStandardMaterial color="#f2d9a0" emissive="#e8b860" emissiveIntensity={0.55} roughness={1} /></mesh>,   // v6: warm lit hallway behind the open door (reads as OPEN)
      <mesh key="rug" position={[DOOR_X, 0.14, DOOR_Z + 0.55]}><boxGeometry args={[1.0, 0.02, 0.9]} /><meshStandardMaterial color="#c8202a" roughness={1} /></mesh>);
    X.push(<group key="leaf" position={HINGE} rotation={[0, -Math.PI / 2 + 0.1, 0]}><mesh position={[0.55, 1.12, 0]} castShadow><boxGeometry args={[1.1, 2.25, 0.07]} /><meshStandardMaterial color="#2f63a8" roughness={0.5} /></mesh>
      <mesh position={[0.95, 1.1, 0.06]}><sphereGeometry args={[0.05, 8, 6]} /><meshStandardMaterial color="#ffc93a" metalness={0.8} roughness={0.3} /></mesh></group>);
    const mc = add({who: 'mayor', p: MAY2, ry: 0.35, expr: 'tired', nod: 0.12, hands: {space: 'world', l: [HINGE[0] + 0.1, 1.5, HINGE[2] + 1.05], k: 1, kl: 1, kr: 0}}, MAY2[1]);
    const hd = robloxPoint(mc, 'head'); X.push(<Pigeon key="pig" p={[hd[0], hd[1] + 0.58, hd[2]]} ry={1.2} t={T} />, <Cobweb key="web" a={[hd[0] - 0.05, hd[1] + 0.3, hd[2]]} b={[HINGE[0] - 0.08, 2.45, HINGE[2] + 0.05]} />);
    ([['leo', 0], ['nina', 1.1], ['kid', 2.2]] as [RobloxP['who'], number][]).forEach(([who, d], i) => { const u = cl((T - R.bm2 - 1.2 - d * 0.55) / 2.0), z = 3.4 - 4.6 * u;
      if (u > 0 && z > DOOR_Z + 0.25) add({who, p: [DOOR_X + 0.25, 0, z], ry: Math.PI, walk: (3.4 - z) / 0.5, stepLen: 0.5, expr: i === 1 ? 'smile' : 'grin', look: 0.6}, z < 0.46 ? 0.3 : 0.08); });
    tag('may2', [MAY2[0] - 0.9, MAY2[1], MAY2[2] + 0.7], '99.999', -1, false, -0.85); }
  // ================================================================ END: Kevin sneezes - right onto the sigma guy. Minus infinite.
  if (n === 'nies') { const sn = T > w(232) - 0.25 ? sm((T - w(232) + 0.25) / 0.15) * (1 - sm((T - w(232)) / 0.3)) : 0, hit = T > w(232) + 0.12;
    add({who: 'kevin', p: KEV, ry: Math.PI / 2 - 0.45, expr: T > w(233) ? 'scared' : sn > 0.2 ? 'blank' : 'smile', nod: 0.5 * sn - 0.2 * (T > w(232) - 0.6 && sn < 0.1 && T < w(232) ? 1 : 0), lean: 0.25 * sn, talk: T < w(232) - 0.3 ? talk(T) : 0});
    const sg = add({who: 'dad', p: SNEEZE, ry: -Math.PI / 2 + 0.45, expr: hit ? 'scared' : 'sigma', lean: hit ? -0.15 : 0, hands: hit ? {l: {at: [0.2, 1.7, 0.3]}, r: {at: [-0.2, 1.7, 0.3]}, k: sm((T - w(232) - 0.2) / 0.3)} : undefined});
    X.push(<SigmaJaw key="jawN" p={face(sg)[0]} ry={sg.ry} s={face(sg)[1]} />);
    const [sfp, sk] = face(sg), gfall = cl((T - w(232) - 0.15) / 0.5);
    X.push(<Sunglasses key="sgfall" p={[sfp[0] + 0.15 * gfall, sfp[1] - (sfp[1] - 0.15) * gfall * gfall, sfp[2] + 0.1 * gfall]} ry={sg.ry + gfall * 2} s={sk} />);
    if (T > w(232) - 0.05) for (let i = 0; i < 14; i++) { const u = cl((T - w(232) + 0.05 - hsh(i) * 0.08) / 0.3), a = hsh(i + 20) - 0.5, b = hsh(i + 40) - 0.5;
      if (u > 0) X.push(<mesh key={'sn' + i} position={[KEV[0] + 0.3 + (SNEEZE[0] - KEV[0] - 0.4) * u, 1.75 + gy(KEV[0], KEV[2]) + a * 0.4 * u, KEV[2] + 0.05 + (SNEEZE[2] - KEV[2]) * u + b * 0.4 * u]} scale={0.035 + 0.02 * hsh(i)}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#b8f0a0" transparent opacity={0.85} /></mesh>); }
    add({who: 'nina', p: [3.0, 0, 8.4], ry: 2.6, expr: T > w(232) ? 'wow' : 'smile'}); add({who: 'leo', p: [6.9, 0, 8.3], ry: -2.4, expr: T > w(232) ? 'laugh' : 'smile'});
    tag('kevN', KEV, T > w(233) ? '-∞' : '∞', T > w(233) ? w(233) : -1, true); tag('sigN', SNEEZE, '50.000'); }

  return (<>
    {street && <>{PLZ.includes(n) ? <><Suburb night={false} skip={[13, 14]} clear={[2.5, 23.5]} /><Rathaus x={11} z={21.2} t={T} />
      <Plaza x0={2.5} x1={23.5} beds={[[3.2, 6.4, 13.2, 16.2], [7.0, 8.0, 15.4, 16.4]]} benches={[[5.2, 11.6, Math.PI / 2], [17.6, 16.2, Math.PI], [4.6, 19.7, Math.PI], [19.4, 19.7, Math.PI]]}
        lamps={[[3.4, 10.0], [23.2, 16.0], [6.2, 16.1], [15.4, 16.1]]} trees={[[4.8, 14.7]]} /></> : <Suburb night={false} />}<SkyDome /><Woods /><Hills /><Clouds /><StreetDetails clear={[[-16, 27]]} />
      {!['hook', 'edit0', 'oma', 'edit2'].includes(n) && <RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" />}{carParked && <><SportsCar p={CARP} ry={0} /></>}
      </>}
    {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
    {X}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
