// 08 AURA (German, Kevin Huss): everybody has an aura score over the head. 5 aura edits (orbit camera + slow motion + bass drop).
// Street scenes on the kit main street around x 0..22; two rooms UNDER the town (y = -50): Dieter's basement (x 0) and the bathroom (x 30).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, type RobloxP, type RHands} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {SkyDome} from '../../engine/kits/suburb/sky';
import {StreetDetails, kkStreetPreload, KK, kkPreload} from '../../engine/kits/kaykit/kaykit';
import type {Stage} from './stage';
import {MOUTH} from './mouth';
import {SHOT_REAL as R, WORDS, DROPS} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {AuraTag, Popsicle, IceBlob, Rollator, Chalkboard, Room, Bulb, Sunglasses, Toothbrush, Sink, Parcel, Dog, PaintWall, Fountain, Balloon, Bus, DoorFrame, Banner} from './props';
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
/** floor height: sidewalks 12 cm, lawns 8 cm, road 0 (rooms under the town: their own floor) */
const gy = (x: number, z: number) => { if (z <= 4.27 || z >= 20.73) return 0.08; if ((z > 4.27 && z < 8.23) || (z > 16.77 && z < 20.73)) return 0.12; return 0; };
/** start time of word i */
const w = (i: number) => WORDS[i][1];
/** slow motion inside an aura edit: time runs at 25 % from the edit start */
const EDITS = ['edit1', 'edit2', 'edit3', 'edit4', 'edit5'];
const slow = (t: number, n: string) => EDITS.includes(n) ? R[n] + (t - R[n]) * 0.25 : t;
/** front of the face (between the ears, pushed forward) + head width -> sunglasses sit on every character */
const face = (c: RobloxP): [V3, number] => { const a = robloxPoint(c, 'earL'), b = robloxPoint(c, 'earR'), wd = Math.hypot(a[0] - b[0], a[2] - b[2]);
  return [[(a[0] + b[0]) / 2 + Math.sin(c.ry) * wd * 0.52, (a[1] + b[1]) / 2 + 0.04 * wd / 0.45, (a[2] + b[2]) / 2 + Math.cos(c.ry) * wd * 0.52], wd / 0.45]; };
const hand = (c: RobloxP, side: 'R' | 'L' = 'R'): V3 => robloxPoint(c, side === 'R' ? 'handR' : 'handL');
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// places
const G: V3 = [2.2, 0, 6.4];          // the ice-cream guy
const BAKER: V3 = [9.4, 0, 5.4], CUSTOMER: V3 = [7.9, 0, 5.4];
const OMA0: V3 = [-10.2, 0, 5.2], OMA1: V3 = [-11.9, 0, 5.2];
const TEACH: V3 = [16, 0, 5.3];
const BASE: V3 = [0, -50, 0], BATH: V3 = [30, -50, 0];
const POST: V3 = [24.2, 0, 6.6], WIN: V3 = [24.0, 2.1, -1.0];
const MAYOR: V3 = [8.2, 0, 6.3], DOG: V3 = [9.1, 0, 6.8], KEV: V3 = [4.3, 0, 6.4];
const WALL: V3 = [-6, 0, 4.75];
const STAGE: V3 = [11, 0, 12.5], FOUNT: V3 = [16.4, 0, 12.6], LAMP: V3 = [20, 0, 8.0], GIRL: V3 = [18.6, 0, 9.5], KEND: V3 = [14.6, 0, 9.0], GEND: V3 = [15.8, 0, 9.1];
const STREET = ['hook', 'eis', 'plus500', 'edit1', 'baecker', 'oma', 'edit2', 'lehrer', 'post', 'hund', 'kevin', 'stolper', 'folgt', 'training', 'wand', 'wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5', 'seitdem', 'oma2', 'bm2', 'nies'];

export const SetBefore: React.FC<P> = ({f}) => {
  const sh = shotAt(f), T = f / 30, n = sh.name, t = slow(T, n);
  const ppl: RobloxP[] = [], X: React.ReactNode[] = [];
  const add = (c: RobloxP, floor?: number): RobloxP => { const o = {blink: true, t, ...c, p: [c.p[0], c.p[1] + (floor ?? gy(c.p[0], c.p[2])), c.p[2]] as V3}; ppl.push(o); return o; };
  const shades = (key: string, c: RobloxP, drop = 0) => { const [fp, k] = face(c); X.push(<Sunglasses key={key} p={[fp[0], fp[1] - drop, fp[2]]} ry={c.ry} s={k} />); };
  const tag = (key: string, p: V3, text: string, t0 = -1, big = false) => X.push(<AuraTag key={'tag' + key} p={[p[0], p[1] + (p[1] < -10 ? 0 : gy(p[0], p[2])) + 2.55, p[2]]} text={text} t={T} t0={t0} big={big} />);
  const street = STREET.includes(n);

  // ================================================================ the ice-cream guy (hook -> edit1)
  if (['hook', 'eis', 'plus500', 'edit1'].includes(n)) {
    const fall = w(15), dropK = sm((t - fall + 0.3) / 0.35), ry = 0.2;
    const gc = add({who: 'leo', p: G, ry, expr: t < fall ? 'smile' : 'neutral', hands: {r: {at: [-0.08, 1.12, 0.28]}, k: 1}, nod: -0.05, look: 0.1, talk: t > fall ? 0.3 + 0.3 * Math.sin(t * 9) : 0});
    shades('sg', gc); const hp = hand(gc);
    X.push(<Popsicle key="pop" p={[hp[0], hp[1] + 0.12, hp[2]]} r={[0.2, ry, -0.2]} fell={t > fall - 0.3} s={1.5} />);
    if (t > fall - 0.3) { const k = dropK, fp: V3 = [hp[0] + Math.sin(ry) * 0.1, (hp[1] + 0.2) * (1 - k * k) + 0.14, hp[2] + Math.cos(ry) * 0.1]; X.push(k < 1 ? <Popsicle key="ice" p={fp} r={[k * 3, 0, 0]} s={1.5} /> : <IceBlob key="blob" p={fwd([G[0], 0.13, G[2]], ry, [-0.1, 0, 0.5])} />); }
    tag('g', G, n === 'hook' || n === 'eis' ? '9.400' : '9.900', n === 'plus500' ? w(22) : -1, n === 'edit1');
    if (n === 'plus500') tag('g5', [G[0] + 0.7, G[1] + 0.5, G[2]], '+500', w(22));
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
  // ================================================================ Oma parks her rollator backwards, one hand
  if (n === 'oma' || n === 'edit2') {
    const k = sm((t - R.oma - 0.6) / 1.4), op = L3(OMA0, OMA1, k);
    add({who: 'mrsgreen', p: op, ry: -Math.PI / 2, look: 0.9, expr: k > 0.95 ? 'grin' : 'smile', hands: {r: {at: [-0.2, 1.0, 0.45]}, kl: 0, kr: 1}});
    X.push(<Rollator key="rol" p={fwd([op[0], 0.12, op[2]], -Math.PI / 2, [0, 0, 0.55])} ry={-Math.PI / 2} />);
    X.push(<Rollator key="r1" p={[OMA1[0] - 1.25, 0.12, OMA1[2]]} ry={Math.PI / 2} col="#2f63a8" />, <Rollator key="r2" p={[OMA1[0] + 2.0, 0.12, OMA1[2]]} ry={-Math.PI / 2} col="#2aa860" />);
    tag('o', op, n === 'edit2' ? '+900' : '+900', w(45), n === 'edit2');
  }
  // ================================================================ teacher: "Test." - whole class minus 200
  if (n === 'lehrer') {
    add({who: 'dad', p: TEACH, ry: 0, expr: t > w(52) ? 'grin' : 'neutral', talk: t < w(52) ? talk(T) : 0});
    X.push(<Chalkboard key="cb" p={[TEACH[0] + 1.3, 0.12, TEACH[2] - 0.2]} text="TEST" />);
    ([['leo', [14.4, 0, 7.4]], ['nina', [15.6, 0, 7.7]], ['kid', [16.8, 0, 7.5]], ['maya', [17.8, 0, 7.3]]] as [RobloxP['who'], V3][]).forEach(([who, p], i) => {
      add({who, p, ry: Math.PI + (i - 1.5) * 0.15, expr: t > w(57) ? 'scared' : 'neutral'}); if (t > w(57)) tag('k' + i, p, '-200', w(57) + i * 0.05); });
  }
  // ================================================================ Dieter: sunglasses, at night, in the basement (room under the town)
  if (n === 'dieter' || n === 'edit3') {
    const dp: V3 = [BASE[0], BASE[1], BASE[2] - 0.4];
    X.push(<Room key="cellar" p={BASE} w={6} d={5} h={2.7} wall="#6a6a72" floor="#4a4a52" />, <Bulb key="bulb" p={[BASE[0], BASE[1] + 2.3, BASE[2]]} i={9} />);
    X.push(<KK key="sh1" pack="furniture" name="shelf_B_large_decorated" p={[BASE[0] - 2.2, BASE[1], BASE[2] - 2.2]} />, <KK key="sh2" pack="furniture" name="cabinet_medium_decorated" p={[BASE[0] + 2.0, BASE[1], BASE[2] - 2.1]} />);
    const dc = add({who: 'sam', p: dp, ry: 0, expr: 'neutral', hands: {l: {at: [-0.14, 0.95, 0.26]}, r: {at: [0.14, 0.98, 0.27]}, k: 1}, nod: -0.08}, 0); shades('sgd', dc);
    tag('d', dp, '+1.000', w(66), n === 'edit3');
  }
  // ================================================================ sister nods to her mirror while brushing her teeth (bathroom under the town)
  if (n === 'schwester') {
    X.push(<Room key="bath" p={BATH} w={4.5} d={4} h={2.7} wall="#f2f4f6" floor="#9fc8e6" tiles />, <Sink key="sink" p={[BATH[0], BATH[1], BATH[2] - 1.65]} />);
    X.push(<pointLight key="bl1" position={[BATH[0], BATH[1] + 2.4, BATH[2]]} intensity={14} distance={9} decay={1.3} color="#fff6e8" />);
    const sp: V3 = [BATH[0], BATH[1], BATH[2] - 0.75], nodK = Math.max(0, Math.sin((t - w(70)) * 7)) * (t > w(70) && t < w(75) + 0.6 ? 1 : 0);
    const mc = add({who: 'maya', p: sp, ry: Math.PI, expr: 'grin', nod: 0.25 * nodK, hands: {r: {at: 'ear'}, k: 0.8}}, 0); const [fp] = face(mc);
    X.push(<Toothbrush key="tb" p={[fp[0] + 0.02, fp[1] - 0.08 + 0.02 * Math.sin(t * 20), fp[2]]} r={[0, 0, Math.PI / 2]} />);
    tag('s', sp, '+50', w(76));
  }
  // ================================================================ postman throws a parcel over his shoulder through the open window
  if (n === 'post') {
    const t0 = w(80) + 0.2, ry = 0;
    const pc = add({who: 'dad', p: POST, ry, expr: 'grin', look: 0.2, hands: t < t0 + 0.2 ? {r: {at: L3([-0.2, 1.0, 0.35], [-0.15, 1.8, -0.1], sm((t - t0 + 0.4) / 0.4))}, k: 1} : undefined});
    const q = fly(t, t0, hand({...pc, hands: {r: {at: [-0.15, 1.8, -0.1]}, k: 1}}), WIN, 1.6, 0.9);
    if (!q) { const h2 = hand(pc); X.push(<Parcel key="pc0" p={[h2[0], h2[1] + 0.05, h2[2]]} />); } else if (t < t0 + 0.92) X.push(<Parcel key="pc" p={q} r={[t * 4, t * 2, 0]} />);
    tag('p', POST, '+2.000', w(90));
  }
  // ================================================================ even the mayor's dog has more aura than me
  if (n === 'hund' || n === 'kevin' || n === 'stolper') {
    if (n === 'hund') { add({who: 'mayor', p: MAYOR, ry: -0.3, expr: 'smile'}); X.push(<Dog key="dog" p={[DOG[0], gy(DOG[0], DOG[2]), DOG[2]]} ry={-0.5} t={t} s={1.3} />); tag('dog', [DOG[0], -1.0, DOG[2]], '+5.000'); tag('may', MAYOR, '+99.999'); }
    if (n === 'hund' || n === 'kevin') { const d = n === 'kevin' ? 0.55 * Math.min(0.8, Math.max(0, t - R.kevin)) : 0;
      add({who: 'kevin', p: [KEV[0] - 0.44 + d, 0, KEV[2]], ry: n === 'kevin' ? Math.PI / 2 - 0.8 : 0.4, walk: d / 0.5, stepLen: 0.5, expr: n === 'hund' ? 'sad' : 'smile', talk: n === 'kevin' ? talk(T) : 0}); tag('kev', KEV, '-3.000'); }
    if (n === 'stolper') {   // tripping over his own shoelace in front of the school - in slow motion
      const k = sm((t - w(110)) / 1.6), x = 1.5 + 1.6 * cl((t - R.stolper) / 2.0);
      X.push(<group key="trip" position={[x, gy(x, 6.4), 6.4]} rotation={[0, Math.PI / 2, 0]}><group rotation={[1.35 * k, 0, 0]}><Roblox c={{who: 'kevin', p: [0, 0, 0], ry: 0, t, expr: k > 0.3 ? 'scared' : 'smile', walk: (t - R.stolper) * 3, stepLen: 0.5, arms: {flex: 1.4 * k, abd: 0.4 * k, elbow: 0.2, k}}} /></group></group>);
      X.push(<mesh key="lace" position={[x + 0.25, gy(x, 6.4) + 0.02, 6.48]} rotation={[0, 0.3, 0]}><boxGeometry args={[0.35, 0.01, 0.015]} /><meshStandardMaterial color="#ffffff" /></mesh>);
      ([['leo', [6.0, 0, 7.6], -2.2], ['nina', [6.8, 0, 6.2], -1.4], ['kid', [-0.6, 0, 7.8], 1.9]] as [RobloxP['who'], V3, number][]).forEach(([who, p, ry], i) => add({who, p, ry, expr: t > w(115) ? 'laugh' : 'neutral', nod: t > w(115) ? 0.1 * Math.sin(T * 14 + i) : 0}));
      tag('kev2', [x, 0, 6.4], '-3.000');
    }
  }
  if (n === 'folgt') { add({who: 'kevin', p: KEV, ry: 0, expr: 'grin', talk: talk(T), nod: 0.04 * talk(T), wave: t > R.folgt + 1.2 ? 0.8 : 0, waveT: t * 1.4}); tag('kev3', KEV, '-3.000'); }
  // ================================================================ training: cool face (huss) / leaning on the freshly painted wall
  if (n === 'training') { const huss = t > w(135) - 0.05 && t < w(137) + 0.3;
    const kc = add({who: 'kevin', p: KEV, ry: 0.15, expr: huss ? (Math.floor(t * 6) % 2 ? 'angry' : 'grin') : 'angry', nod: huss ? -0.1 : 0, look: huss ? 0.25 * Math.sin(t * 18) : 0}); shades('ksg', kc, t > w(138) ? 0.08 : 0); tag('kev4', KEV, '-3.000'); }
  if (n === 'wand') { const lean = t > w(143) && t < w(152) + 0.4, kp: V3 = [WALL[0] + 0.5, 0, WALL[2] + 0.45];
    X.push(<PaintWall key="pw" p={[WALL[0], gy(WALL[0], WALL[2]), WALL[2]]} len={4.5} />);
    add({who: 'kevin', p: kp, ry: 0, lean: lean ? -0.18 : 0, expr: t > w(149) ? 'scared' : 'grin', hands: lean ? {l: {at: [0.3, 1.0, -0.15]}, r: {at: [-0.3, 1.0, -0.15]}, k: 1} : undefined});
    if (t > w(149)) X.push(<mesh key="stripe" position={[kp[0], gy(kp[0], kp[2]) + 1.25, kp[2] - 0.17]}><boxGeometry args={[0.7, 0.5, 0.02]} /><meshStandardMaterial color="#4fb3ff" /></mesh>);
    tag('kev5', kp, t > w(153) ? '-3.500' : '-3.000', t > w(153) ? w(153) : -1); if (t > w(153)) tag('kev5b', [kp[0] + 0.8, 0.5, kp[2]], '-500', w(153)); }
  // ================================================================ the aura contest: the mayor with 99,999
  if (['wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5'].includes(n)) {
    X.push(<Banner key="ban" p={[6, 6.6, 12.5]} w={9.2} text="AURA-WETTBEWERB" sub="HEUTE · MARKTPLATZ" />, <Fountain key="fo" p={FOUNT} t={T} splash={n === 'brunnen' ? cl((t - w(191) - 0.15) / 0.8) : 0} />);
    X.push(<mesh key="stage" position={[STAGE[0], 0.25, STAGE[2]]} castShadow receiveShadow><boxGeometry args={[3, 0.5, 2.2]} /><meshStandardMaterial color="#c8202a" roughness={0.6} /></mesh>);
    const mcc = add({who: 'mayor', p: [STAGE[0], 0.5, STAGE[2]], ry: 0.6, expr: 'grin', nod: -0.06, hands: n === 'edit4' ? {l: {at: [0.35, 1.9, 0.1]}, r: {at: [-0.35, 1.9, 0.1]}, k: 1} : undefined}, 0); shades('msg', mcc);
    tag('mayor', [STAGE[0], 0.5, STAGE[2]], '99.999', n === 'wettbewerb' ? w(163) : -1, n === 'edit4');
    const away = ['weg', 'renn'].includes(n);
    ([['leo', [8.2, 0, 15.6], 2.8], ['nina', [10.0, 0, 16.2], 3.1], ['sam', [13.0, 0, 15.8], -2.8], ['icecream', [7.4, 0, 9.4], 0.8], ['mrsgreen', [11.6, 0, 9.0], -0.3], ['dad', [9.0, 0, 9.0], 0.3]] as [RobloxP['who'], V3, number][]).forEach(([who, p, ry], i) =>
      add({who, p, ry, expr: n === 'gibt' || n === 'unendlich' || n === 'edit5' ? 'wow' : away ? 'neutral' : 'smile', look: away ? (i % 2 ? 1.3 : -1.3) : 0}));
    // the girl + her balloon
    const relT = w(172) - 0.1, rise = Math.max(0, t - relT), grab = w(187), have = t > grab && !['gibt', 'unendlich', 'edit5'].includes(n);
    const after = ['gibt', 'unendlich', 'edit5'].includes(n);
    const gcc = add({who: 'maya', p: after ? GEND : GIRL, ry: after ? Math.PI + 0.35 : 0.6, expr: n === 'gibt' || n === 'unendlich' || n === 'edit5' ? 'laugh' : rise > 0 ? 'sad' : 'smile', nod: rise > 0 && n !== 'gibt' ? -0.3 : 0,
      hands: after ? {r: {at: [-0.2, 1.25, 0.3]}, k: 1} : rise <= 0 ? {r: {at: [-0.2, 1.1, 0.25]}, k: 1} : undefined}); const gh = hand(gcc);
    if (!have && !['gibt', 'unendlich', 'edit5'].includes(n)) { const h0: V3 = [gh[0], gh[1] + 1.36, gh[2]], bp: V3 = rise <= 0 ? h0 : L3(h0, [LAMP[0] - 0.3, 5.3, LAMP[2] + 0.3], sm(rise / 2.2)); X.push(<Balloon key="bal" p={bp} t={T} />); }
    if (['gibt', 'unendlich', 'edit5'].includes(n)) X.push(<Balloon key="bal3" p={[gh[0], gh[1] + 1.36, gh[2]]} t={T} />);
    // Kevin: run - up the lamp - grab - fall into the fountain - give it back
    if (['renn', 'brunnen', 'gibt', 'unendlich', 'edit5'].includes(n)) {
      let kp: V3 = [9, 0, 10], ry = 0.8, pose: Partial<RobloxP> = {}, floor = 0, kbal = false;
      const tr = R.renn, run = cl((t - tr) / 1.1), climb = cl((t - w(183) - 0.1) / 0.9), fall = cl((t - w(188)) / 0.55);
      if (n === 'renn') {
        if (climb <= 0) { kp = L3([9, 0, 10.6], [LAMP[0] - 0.35, 0, LAMP[2] + 0.3], sm(run)); ry = 1.75; pose = {walk: run * 9, stepLen: 1.0, run: 1, expr: 'angry'}; floor = gy(kp[0], kp[2]); }
        else { kp = [LAMP[0] - 0.35, 0.12 + 3.0 * sm(climb), LAMP[2] + 0.3]; ry = 2.2; pose = {expr: 'angry', hands: {l: {at: [0.15, 2.3, 0.2]}, r: {at: [-0.15, 2.5 - 0.3 * Math.sin(t * 12), 0.2]}, k: 1}}; floor = 0; }
        kbal = t > grab;
      } else if (n === 'brunnen') {
        const a: V3 = [LAMP[0] - 0.35, 3.1, LAMP[2] + 0.3], b: V3 = [FOUNT[0] + 0.5, 0.2, FOUNT[2] - 0.3];
        kp = [a[0] + (b[0] - a[0]) * fall, a[1] + (b[1] - a[1]) * fall * fall, a[2] + (b[2] - a[2]) * fall]; ry = 0.9; floor = 0;
        pose = {expr: 'scared', hands: {l: {at: [0.4, 2.0, 0.1]}, r: {at: [-0.3, 2.4, 0.1]}, k: 1}};
        kbal = true;
      } else {
        kp = KEND; ry = Math.PI - 0.35; floor = gy(kp[0], kp[2]);
        pose = {expr: n === 'gibt' ? 'smile' : 'laugh', hands: n === 'gibt' && t < w(198) + 0.4 ? {l: {at: [0.3, 1.4, 0.4]}, k: 1, kl: 1, kr: 0} : n === 'edit5' ? {l: {at: [0.35, 1.95, 0.1]}, r: {at: [-0.35, 1.95, 0.1]}, k: 1} : undefined};
        X.push(...[0, 1, 2, 3, 4].map((i) => <mesh key={'drip' + i} position={[kp[0] + (hsh(i) - 0.5) * 0.5, floor + 1.6 - ((T * 2 + hsh(i + 3)) % 1) * 1.5, kp[2] + (hsh(i + 7) - 0.5) * 0.3]} scale={0.03}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#9fdcff" /></mesh>));
      }
      const kc2 = add({who: 'kevin', p: kp, ry, ...pose} as RobloxP, floor);
      if (kbal) { const kh = hand(kc2); X.push(<Balloon key="bal2" p={[kh[0], kh[1] + 0.76, kh[2]]} t={T} str={0.4} />); }
      tag('kevA', [kp[0], kp[1] + floor - gy(kp[0], kp[2]), kp[2]], n === 'unendlich' || n === 'edit5' ? '∞' : '-3.500', n === 'unendlich' ? w(205) : -1, n === 'edit5');
    }
  }
  // ================================================================ since then everybody helps everybody
  if (n === 'seitdem' || n === 'oma2') { const x = 4 - 2.2 * cl((t - R.seitdem) / 3.5);
    add({who: 'mrsgreen', p: [x, 0, 11.5], ry: Math.PI, walk: (t - R.seitdem) * 2, stepLen: 0.4, expr: 'grin', hands: {l: {at: [0.3, 2.25, 0]}, r: {at: [-0.3, 2.25, 0]}, k: 1}});
    X.push(<Bus key="bus" p={[x, 2.25, 11.5]} r={[0, Math.PI / 2, 0.03 * Math.sin(T * 3)]} s={0.42} />); tag('oma3', [x, 1.2, 11.5], '+900'); }
  if (n === 'bm2') { add({who: 'mayor', p: [10.6, 0, 5.6], ry: 0.2, expr: 'tired', hands: {l: {at: [0.5, 1.2, 0.2]}, k: 1, kl: 1, kr: 0}});
    X.push(<DoorFrame key="door" p={[10, gy(10, 5.0), 5.0]} open={1} />, <Chalkboard key="cb6" p={[12.0, 0.12, 5.2]} text="6 STD" />); tag('may2', [10.6, 0, 5.6], '99.999'); }
  if (n === 'nies') { const sn = T > w(232) - 0.25 ? sm((T - w(232) + 0.25) / 0.15) * (1 - sm((T - w(232)) / 0.3)) : 0;
    add({who: 'kevin', p: KEV, ry: 0, expr: T > w(233) ? 'scared' : sn > 0.2 ? 'blank' : 'smile', nod: 0.5 * sn - 0.2 * (T > w(232) - 0.6 && sn < 0.1 && T < w(232) ? 1 : 0), lean: 0.25 * sn});
    tag('kevN', KEV, T > w(233) ? '-∞' : '∞', T > w(233) ? w(233) : -1, true); }

  return (<>
    {street && <><Suburb night={false} /><SkyDome /><Woods /><Hills /><Clouds /><StreetDetails clear={[[-16, 27]]} />
      <RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" />{!['wettbewerb', 'edit4', 'ballon', 'weg', 'renn', 'brunnen', 'gibt', 'unendlich', 'edit5', 'seitdem', 'oma2'].includes(n) && <><RCar p={[-40 + 9 * (T % 9), 0, 11.1]} ry={0} col="#f2b632" /><RCar p={[30 - 8 * (T % 8), 0, 13.6]} ry={Math.PI} col="#3fae6a" /></>}</>}
    {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
    {X}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
