// 07 ESSEN WERFEN (German, Kevin Huss): the whole story plays on the kit street (day). Characters, animals, food per shot.
// Places: Kevin x=4 (near sidewalk z 6.4) | Leo's fence x=-25 | church corner x=59 | "Autobahn" = west cross street x=-68 |
//         Oma's yard x=-12.5 (grill, pond, later bathtub) | mayor's yard x=25 (pool) | contest line x=8 | the giant beyond the hills (+x).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, type RobloxP, type RHands} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {MOUTH} from './mouth';
import {SHOT_REAL as R} from './timeline';
import {Hills, Woods, Clouds} from './town';
import {SkyDome} from '../../engine/kits/suburb/sky';
import {GuineaPig, Penguin, Croc, Hippo, Whale, Ant, AntSwarm, Cookie, Pretzel, Doner, Schnitzel, Cake, Pea, Melon, Fries, Roll, Food, FOODS,
  Fence, Church, Pond, Pool, Tub, Grill, Banner, RoadSign, Podium, CellarDoor} from './props';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'essen/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
/** rotate a character-local offset (x = its left, y up, z forward) by yaw ry into world */
const fwd = (p: V3, ry: number, l: V3): V3 => [p[0] + l[0] * Math.cos(ry) + l[2] * Math.sin(ry), p[1] + l[1], p[2] - l[0] * Math.sin(ry) + l[2] * Math.cos(ry)];
/** a thrown thing: parabola from -> to, h = extra height, dur seconds. null before the throw */
const fly = (t: number, t0: number, from: V3, to: V3, h = 1.4, dur = 0.7): V3 | null => { const u = (t - t0) / dur; if (u < 0) return null; const k = cl(u);
  return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + h * 4 * k * (1 - k), from[2] + (to[2] - from[2]) * k]; };
/** right-arm throw (local IK): wind up behind the head, snap forward-up at t0, then drop back */
const throwHands = (t: number, t0: number, weak = false): RHands | undefined => { const a = sm((t - (t0 - 0.38)) / 0.3), b = sm((t - t0) / 0.16), back = 1 - sm((t - t0 - 0.55) / 0.35);
  if (a <= 0 || back <= 0) return undefined;
  const rest: V3 = [-0.24, 0.95, 0.18], wind: V3 = [-0.3, 1.55, -0.32], rel: V3 = weak ? [-0.2, 1.15, 0.45] : [-0.16, 1.9, 0.5];
  return {r: {at: L3(L3(rest, wind, a), rel, b)}, kr: back * a, kl: 0}; };
/** both hands hold something in front of the chest */
const hold = (y = 1.02, z = 0.4, w = 0.18): RHands => ({l: {at: [w, y, z]}, r: {at: [-w, y, z]}, k: 1});
const flail = (t: number): RHands => ({l: {at: [0.3, 1.75 + 0.12 * Math.sin(t * 13), 0.1]}, r: {at: [-0.3, 1.75 + 0.12 * Math.sin(t * 13 + 2), 0.1]}, k: 1});

const STREET_LIFE = ['drone', 'wirft', 'angerannt', 'weiter', 'keks', 'meersch', 'brezel', 'pinguin', 'baecker', 'oma', 'dienstag', 'nilpferd', 'bm', 'torte', 'wal', 'kevin', 'arme', 'training', 'melonen', 'pintragen'];
const GIANT = ['berge', 'riese', 'hungrig', 'walweg', 'keller', 'wanne', 'nureiner', 'hugo2', 'freunde', 'millionen', 'kruemel', 'pommes', 'nichts', 'heim'];
const LEO_FENCE: V3 = [-25, 0, 4.0], CHURCH: V3 = [59, 0, -5], OMA: V3 = [-38.4, 0, 3.0], POND: V3 = [-34.8, 0, 1.7], GRILL: V3 = [-39.6, 0, 2.5], TUB: V3 = [-40.4, 0, 1.5];
const POOL: V3 = [25.6, 0, 1.4], KEV: V3 = [4.3, 0, 6.4], PEA_AT: V3 = [5.32, 0.03, 6.42], CELLAR: V3 = [-48.4, 0, 2.6];
/** contest line across the street at x=8 (z, who, food) */
const LINE: [number, RobloxP['who'], string][] = [[6.1, 'leo', 'cookie'], [7.3, 'maya', 'pretzel'], [8.6, 'dad', 'doner'], [9.9, 'mrsgreen', 'schnitzel'], [11.2, 'mayor', 'cake'], [12.5, 'mom', 'melon'], [13.8, 'sam', 'fries'], [15.1, 'nina', 'cookie'], [16.3, 'ollie', 'pretzel']];
/** the giant: a huge townsperson standing beyond the hills */
const Giant: React.FC<{p: V3; ry: number; t: number; s: number; expr: RobloxP['expr']; lean?: number; nod?: number; walk?: number; hands?: RHands; talkK?: number}> = ({p, ry, t, s, expr, lean = 0, nod = 0, walk, hands, talkK = 0}) => (
  <group position={p} scale={s}><Roblox c={{who: 'ollie', p: [0, 0, 0], ry, t, expr, lean, nod, walk, stepLen: 0.5, hands, blink: true, talk: talkK}} /></group>);
const Scooter: React.FC<{p: V3; ry: number; t: number}> = ({p, ry, t}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[0.36, 0.06, 0.9]} /><meshStandardMaterial color="#e0302a" roughness={0.4} /></mesh>
  {[-0.38, 0.38].map((z) => <mesh key={z} position={[0, 0.1, z]} rotation={[t * 20, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.07, 14]} /><meshStandardMaterial color="#222" /></mesh>)}
  <mesh position={[0, 0.6, 0.4]} castShadow><boxGeometry args={[0.05, 0.9, 0.05]} /><meshStandardMaterial color="#888" metalness={0.5} /></mesh>
  <mesh position={[0, 1.05, 0.4]}><boxGeometry args={[0.5, 0.05, 0.05]} /><meshStandardMaterial color="#222" /></mesh>
  <mesh position={[0, 0.42, -0.3]} castShadow><boxGeometry args={[0.42, 0.3, 0.36]} /><meshStandardMaterial color="#c8903a" roughness={0.9} /></mesh>
  {[[-0.1, -0.38], [0.1, -0.26], [0.0, -0.34], [-0.08, -0.22], [0.1, -0.4]].map(([x, z], i) => <Roll key={i} p={[x, 0.6 + (i % 2) * 0.03, z]} s={1.1} />)}
</group>);
/** yellow measuring tape on the ground: from -> 1 m */
const Tape: React.FC<{a: V3; len: number}> = ({a, len}) => {
  const mat = React.useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 64; const g = c.getContext('2d')!; g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 1024, 64); g.fillStyle = '#222';
    for (let i = 0; i <= 100; i++) g.fillRect(i * 10.2, 0, 2, i % 10 ? 18 : 34); g.font = '900 30px Arial'; for (let i = 1; i <= 9; i++) g.fillText(String(i * 10), i * 102 - 16, 58);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.5}); }, []);
  return (<group position={a}><mesh position={[len / 2, 0.006, 0.08]} rotation={[-Math.PI / 2, 0, 0]} material={mat}><planeGeometry args={[len, 0.05]} /></mesh>
    <mesh position={[-0.05, 0.03, 0.08]}><boxGeometry args={[0.1, 0.06, 0.1]} /><meshStandardMaterial color="#e0302a" /></mesh></group>);
};
const hsh = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const SetBefore: React.FC<P> = ({f}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name, at = (k: string) => R[k];
  const ppl: RobloxP[] = [], X: React.ReactNode[] = [];
  const add = (c: RobloxP) => ppl.push({blink: true, t, ...c});
  const giantOn = GIANT.includes(n);
  // ---- town life: people strolling on the far sidewalk (never in the crowd shots)
  if (STREET_LIFE.includes(n)) {
    const walker = (who: RobloxP['who'], x0: number, z: number, dir: number, v: number) => { const d = v * t; add({who, p: [x0 + dir * d, 0, z], ry: dir * Math.PI / 2, walk: d / 0.5, stepLen: 0.5, expr: 'smile'}); };
    if (!['keks', 'meersch'].includes(n)) walker('nina', -40, 17.6, 1, 1.0);
    walker('dad', 50, 17.9, -1, 1.1); walker('ollie', 10, 17.4, -1, 0.9);
  }
  // ---- persistent set pieces
  X.push(<Fence key="fence" p={LEO_FENCE} len={7} gap={1.1} />, ...(['berge', 'riese', 'hungrig', 'nichts', 'heim', 'nureiner', 'hugo2', 'freunde'].includes(n) ? [] : [<Church key="church" p={CHURCH} />]), <Pond key="pond" p={POND} r={1.35} t={t} splash={n === 'dienstag' ? cl((t - 20.55) / 0.8) : 0} />,
    <Grill key="grill" p={GRILL} t={t} smoke={t < at('wanne') ? 1 : 0} />, <Pool key="pool" p={POOL} w={4.6} d={2.6} />, <RoadSign key="ab" p={[-62.6, 0, 5.2]} ry={Math.PI / 2} text="AUTOBAHN" />,
    <CellarDoor key="cel" p={CELLAR} open={n === 'keller' ? sm((t - at('keller') - 0.2) / 0.3) * (1 - sm((t - at('keller') - 1.4) / 0.3)) : 0} />);
  if (t >= at('wettwerfen') - 0.01 && !giantOn && n !== 'erbsen' && n !== 'hugobm') X.push(<Banner key="ban" p={[11, 6.6, 12.5]} w={9.2} text="WETTWERFEN" sub="HEUTE · GANZE STADT" />);
  if (n === 'erbsen' || n === 'hugobm') X.push(<Banner key="ban2" p={[11, 6.6, 12.5]} w={9.2} text="ERBSEN-WERFEN" sub="MAX. 1 METER" />);
  // ---- animals that live in the town once they arrived (background continuity)
  const whaleHome = t >= at('wal') - 0.01 && t < at('walweg'), hippoPond = t >= at('nilpferd') - 0.01 && t < at('wanne');
  if (whaleHome) X.push(<Whale key="whale" p={[POOL[0], 0.0, POOL[2]]} ry={Math.PI / 2} t={t} s={0.62} />);
  if (hippoPond) X.push(<Hippo key="hip" p={[POND[0], -0.62, POND[2] + 0.1]} ry={0.5} t={t} />);

  // ================================================================ shots
  if (n === 'drone') {   // hook: flight over the town onto Sam about to throw
    add({who: 'sam', p: [3, 0, 6.6], ry: Math.PI / 2, expr: 'grin'}); X.push(<Cookie key="ck" p={fwd([3, 0, 6.6], Math.PI / 2, [-0.24, 0.98, 0.2])} r={[1.2, 0, 0]} />);
    add({who: 'kid', p: [-2, 0, 7.0], ry: Math.PI / 2, expr: 'wow'});
  }
  if (n === 'wirft' || n === 'angerannt') {   // Sam throws a cookie down the street, a cat comes running for it
    const sp: V3 = [3, 0, 6.6], t0 = at('wirft') + 0.45;
    add({who: 'sam', p: sp, ry: Math.PI / 2, expr: t < at('angerannt') ? 'grin' : 'laugh', hands: throwHands(t, t0), look: n === 'angerannt' ? 0.4 : 0});
    const q = fly(t, t0, fwd(sp, Math.PI / 2, [-0.2, 1.8, 0.4]), [11, 0.03, 7.2], 1.6, 0.8);
    X.push(<Cookie key="ck" p={q ?? fwd(sp, Math.PI / 2, [-0.24, 0.98, 0.2])} r={[t * 9, 0, 0.5]} />);
    if (n === 'angerannt') { const k = sm((t - at('angerannt')) / 1.6), cp = L3([16, 0, 8.6], [4.2, 0, 7.0], k);
      X.push(<group key="cat" position={cp} rotation={[0, -Math.PI / 2 - 0.2, 0]}><CatRun t={t} run={k < 1} /></group>); }
    add({who: 'kid', p: [-0.8, 0, 7.2], ry: Math.PI / 2, expr: 'wow'});
  }
  if (n === 'weiter') {   // three throwers, three distances: the further, the better
    const thr: [RobloxP['who'], V3, string, number, number][] = [['maya', [-6, 0, 6.6], 'cookie', 8, 2], ['dad', [-4, 0, 7.4], 'doner', 22, 7], ['mom', [-2, 0, 6.2], 'cake', 45, 14]];
    thr.forEach(([who, p, k, dist, h], i) => { const t0 = at('weiter') + 0.3 + i * 0.35; add({who, p, ry: Math.PI / 2, expr: 'grin', hands: throwHands(t, t0)});
      const q = fly(t, t0, fwd(p, Math.PI / 2, [-0.16, 1.9, 0.5]), [p[0] + dist, 0.05, p[2] + 1], h, 0.7 + dist / 30); if (q) X.push(<Food key={'f' + i} k={k} p={q} r={[t * 6, i, 0]} s={k === 'cake' ? 0.5 : 1} />); });
  }
  if (n === 'keks' || n === 'meersch') {   // Leo throws a cookie over the garden fence, a guinea pig runs out through the gate
    const lp: V3 = [-25.2, 0, 6.0], t0 = at('keks') + 0.55;
    add({who: 'leo', p: lp, ry: Math.PI, expr: n === 'meersch' ? 'laugh' : 'grin', hands: throwHands(t, t0)});
    const q = fly(t, t0, fwd(lp, Math.PI, [-0.16, 1.9, 0.5]), [-25.6, 0.02, 1.4], 1.2, 0.7);
    if (n === 'keks') X.push(<Cookie key="ck" p={q ?? fwd(lp, Math.PI, [-0.24, 0.98, 0.2])} r={[t * 8, 0, 0]} />);
    if (n === 'meersch') { const k = sm((t - at('meersch') - 0.1) / 1.0); X.push(<GuineaPig key="gp" p={L3([-25.5, 0, 1.6], [-25.15, 0, 5.3], k)} ry={0.1} t={t} run={k < 1 ? 1 : 0} s={1.4} />); }
  }
  if (n === 'brezel' || n === 'pinguin') {   // Maya throws a pretzel over the church roof, a penguin waddles round the church
    const mp: V3 = [57.2, 0, 7.0], t0 = at('brezel') + 0.5;
    add({who: 'maya', p: mp, ry: Math.PI, expr: n === 'pinguin' ? 'wow' : 'grin', hands: throwHands(t, t0), look: n === 'pinguin' ? -0.5 : 0});
    const q = fly(t, t0, fwd(mp, Math.PI, [-0.16, 1.9, 0.5]), [60, 0, -22], 15, 1.6);
    if (q && q[2] > -21) X.push(<Pretzel key="pz" p={q} r={[t * 5, t * 3, 0]} s={1.8} />);
    if (!q) X.push(<Pretzel key="pz0" p={fwd(mp, Math.PI, [-0.24, 0.98, 0.2])} r={[1.4, 0, 0]} />);
    if (n === 'pinguin') { const k = sm((t - at('pinguin')) / 1.0); X.push(<Penguin key="pg" p={L3([63.8, 0, 2.6], [58.4, 0, 5.9], k)} ry={-0.9 + 0.5 * k} t={t} walk={k < 1 ? 1 : 0} />); }
  }
  if (n === 'baecker') {   // the penguin delivers the baker's rolls on a scooter
    const x = -7 + 6.2 * (t - at('baecker')), pp: V3 = [x, 0, 10.6];
    X.push(<Scooter key="sc" p={pp} ry={Math.PI / 2} t={t} />, <Penguin key="pg" p={[x - 0.05, 0.2, 10.6]} ry={Math.PI / 2} t={t * 0.3} />);
    add({who: 'icecream', p: [2.5, 0, 6.8], ry: Math.PI, expr: 'tired', wave: 0.8, waveT: t});
  }
  if (n === 'doener' || n === 'kroko') {   // dad throws a döner across the "Autobahn" (west cross street), a crocodile runs back across
    const dp: V3 = [-61.6, 0, 7.0], t0 = at('doener') + 0.6;
    add({who: 'dad', p: dp, ry: -Math.PI / 2, expr: n === 'kroko' ? 'scared' : 'grin', hands: n === 'kroko' ? flail(t) : throwHands(t, t0)});
    const q = fly(t, t0, fwd(dp, -Math.PI / 2, [-0.16, 1.9, 0.5]), [-80, 0.05, 5.5], 6, 1.1);
    if (n === 'doener') X.push(<Doner key="dn" p={q ?? fwd(dp, -Math.PI / 2, [-0.24, 0.98, 0.2])} r={[0, t * 6, 0.3]} s={1.6} />);
    if (n === 'kroko') { const k = sm((t - at('kroko')) / 1.2); X.push(<Croc key="cr" p={L3([-79, 0, 5.2], [-63.2, 0, 6.6], k)} ry={Math.PI / 2 + 0.1} t={t} run={k < 1 ? 1 : 0} s={1.3} jaw={0.5} />); }
  }
  if (n === 'oma' || n === 'dienstag') {   // Oma throws a schnitzel from the grill party: it lands on Tuesday (in the pond)
    const t0 = at('oma') + 1.0;
    add({who: 'mrsgreen', p: OMA, ry: 0.15, expr: n === 'dienstag' ? 'wow' : 'grin', hands: throwHands(t, t0), look: n === 'dienstag' ? 0.6 : 0, nod: n === 'dienstag' ? -0.3 : 0});
    if (n === 'oma') { const q = fly(t, t0, fwd(OMA, 0.15, [-0.16, 1.9, 0.5]), [-37, 45, 4], 0, 1.4); X.push(<Schnitzel key="sn" p={q ?? fwd(OMA, 0.15, [-0.24, 0.98, 0.25])} r={[t * 7, 0, t * 3]} s={2.4} />); }
    if (n === 'dienstag') { const u = cl((t - at('dienstag')) / (20.55 - at('dienstag'))); if (u < 1) X.push(<Schnitzel key="sn2" p={[POND[0], 30 * (1 - u * u) + 0.1, POND[2]]} r={[t * 9, 0, 0]} s={1.5} />); }
    add({who: 'kid', p: [-36.8, 0, 3.7], ry: -0.4, expr: 'laugh'});
    X.push(<Calendar key="cal" p={[-37.4, 1.6, -1.15]} day={n === 'dienstag' ? 'DIENSTAG' : 'SAMSTAG'} />);
  }
  if (n === 'nilpferd') add({who: 'mrsgreen', p: [-36.8, 0, 3.5], ry: -0.5, expr: 'laugh', wave: 0.7, waveT: t});
  if (n === 'bm' || n === 'torte') {   // the mayor and his wedding cake: over the sea (toward the horizon)
    const mp: V3 = [23.6, 0, 6.0], ry = n === 'bm' ? 0 : Math.PI / 2, t0 = at('torte') + 0.7;
    const hh = n === 'bm' || t < t0 - 0.4 ? hold(1.08, 0.42, 0.22) : throwHands(t, t0);
    add({who: 'mayor', p: mp, ry, expr: 'grin', hands: hh, talk: n === 'bm' ? 0 : 0});
    const q = n === 'torte' ? fly(t, t0, fwd(mp, ry, [-0.16, 1.9, 0.5]), [260, 20, 12], 60, 2.0) : null;
    X.push(<Cake key="ck" p={q ?? fwd(mp, ry, [0, 1.12, 0.45])} r={q ? [t * 3, 0, t * 2] : [0, 0, 0]} s={q ? 1.6 : 0.75} />);
  }
  if (n === 'wal') add({who: 'mayor', p: [22.7, 0, 4.4], ry: 0.6, expr: 'laugh', wave: 0.6, waveT: t});
  if (n === 'kevin' || n === 'arme') {   // Kevin
    const d = n === 'kevin' ? 0.6 * Math.min(0.8, Math.max(0, t - at('kevin'))) : 0.48;
    add({who: 'kevin', p: [KEV[0] - 0.48 + d, 0, KEV[2]], ry: n === 'kevin' ? Math.PI / 2 - 0.9 : 0, walk: d / 0.5, stepLen: 0.5, talk: talk(t), nod: 0.04 * talk(t),
      expr: n === 'kevin' ? 'smile' : t < at('arme') + 0.6 ? 'grin' : 'sad',
      hands: n === 'arme' ? {l: {at: [0.36, 1.48 + 0.04 * Math.sin(t * 9), 0.06]}, r: {at: [-0.36, 1.48 + 0.04 * Math.sin(t * 9 + 1), 0.06]}, k: sm((t - at('arme')) / 0.25)} : undefined});
  }
  if (n === 'wurf' || n === 'meter' || n === 'gekommen' || n === 'hugo') {   // a pea, one metre. An ant comes: Hugo.
    const t0 = at('wurf') + 1.1;
    add({who: 'kevin', p: KEV, ry: Math.PI / 2, expr: n === 'wurf' ? 'grin' : n === 'meter' ? 'sad' : 'wow', hands: throwHands(t, t0, true), nod: n === 'gekommen' || n === 'hugo' ? 0.35 : 0});
    const q = fly(t, t0, fwd(KEV, Math.PI / 2, [-0.2, 1.15, 0.45]), PEA_AT, 0.25, 0.45);
    X.push(<Pea key="pea" p={q ?? fwd(KEV, Math.PI / 2, [-0.24, 0.98, 0.2])} s={1.3} />);
    if (n === 'meter') X.push(<Tape key="tape" a={[KEV[0] + 0.12, 0.004, KEV[2] - 0.1]} len={cl((t - at('meter')) / 0.5) * 1.0} />);
    if (n === 'gekommen' || n === 'hugo') { const k = sm((t - at('gekommen') - 0.4) / 1.6); X.push(<Ant key="hugo" p={L3([6.9, 0, 6.55], [5.46, 0, 6.43], k)} ry={-Math.PI / 2} t={t} walk={k < 1 ? 1 : 0} s={1.6} wave={n === 'hugo' ? sm((t - at('hugo') - 0.3) / 0.3) : 0} />); }
  }
  if (n === 'lachen') {   // everyone laughs at Kevin's ant (with their big animals)
    add({who: 'kevin', p: KEV, ry: 0.4, expr: 'sad', nod: 0.2});
    X.push(<Ant key="hugo" p={[KEV[0] + 0.45, 0, KEV[2] + 0.35]} ry={0.4} t={t} s={1.6} />);
    const crowd: [RobloxP['who'], V3, number][] = [['leo', [6.6, 0, 8.6], -2.4], ['maya', [2.0, 0, 9.0], 2.6], ['dad', [7.4, 0, 6.4], -1.6], ['mayor', [1.2, 0, 7.4], 1.9], ['sam', [4.6, 0, 9.7], 3.1]];
    crowd.forEach(([who, p, ry], i) => add({who, p, ry, expr: 'laugh', nod: 0.12 * Math.sin(t * 14 + i), lean: 0.1 + 0.08 * Math.sin(t * 14 + i)}));
    X.push(<GuineaPig key="gp" p={[7.2, 0, 9.1]} ry={-2.4} t={t} s={1.4} />, <Penguin key="pg" p={[2.6, 0, 9.6]} ry={2.6} t={t} />, <Croc key="cr" p={[8.6, 0, 5.6]} ry={-1.8} t={t} s={1.0} />);
  }
  if (n === 'folgt') {   // Kevin talks to us, Hugo on his shoulder
    add({who: 'kevin', p: KEV, ry: 0, expr: t < at('folgt') + 1.6 ? 'smile' : 'grin', talk: talk(t), nod: 0.04 * talk(t), wave: t > at('folgt') + 2.2 ? 0.8 : 0, waveT: t * 1.4});
    X.push(<Ant key="hugo" p={[KEV[0] + 0.3, 1.5, KEV[2] + 0.02]} ry={0} t={t} s={1.7} wave={sm((t - at('folgt') - 2.2) / 0.3)} />);
  }
  if (n === 'training') {   // shadow boxing
    const pu = (k: number) => Math.max(0, Math.sin(t * 11 + k * Math.PI));
    add({who: 'kevin', p: KEV, ry: 0.3, expr: 'angry', hands: {l: {at: [0.2, 1.42, 0.25 + 0.4 * pu(0)]}, r: {at: [-0.2, 1.42, 0.25 + 0.4 * pu(1)]}, k: 1}, nod: 0.08});
    X.push(<Ant key="hugo" p={[KEV[0] + 0.6, 0, KEV[2] + 0.4]} ry={-0.4} t={t} s={1.6} mood={1} />);
  }
  if (n === 'liege') {   // push-ups, Hugo rides on his back
    const a = 1.02 + 0.12 * (0.5 + 0.5 * Math.sin(t * 12));
    X.push(<group key="pu" position={[KEV[0] - 0.4, 0, KEV[2]]} rotation={[0, Math.PI / 2, 0]}><group rotation={[a, 0, 0]}>
      <Roblox c={{who: 'kevin', p: [0, 0, 0], ry: 0, t, expr: 'angry', blink: true, idle: 0, hands: {l: {at: [0.3, 1.25, 0.52]}, r: {at: [-0.3, 1.25, 0.52]}, k: 1}, nod: -0.9}} />
      <group position={[0, 1.0, -0.2]} rotation={[-Math.PI / 2, 0, 0]}><Ant p={[0, 0, 0]} ry={Math.PI} t={t} s={1.6} mood={1} /></group>
    </group></group>);
  }
  if (n === 'melonen') {   // running with Oma's watermelons
    const d = 4.6 * (t - at('melonen')), kp: V3 = [-6 + d, 0, 6.8];
    add({who: 'kevin', p: kp, ry: Math.PI / 2, walk: d / 1.1, stepLen: 1.1, run: 1, expr: 'angry', hands: hold(1.0, 0.36, 0.2)});
    X.push(<Melon key="m" p={fwd(kp, Math.PI / 2, [0, 1.02, 0.44])} s={1.15} />);
    add({who: 'mrsgreen', p: [-3, 0, 5.0], ry: 0.6, expr: 'laugh', wave: 0.8, waveT: t});
    [[-3.9, 4.7], [-3.6, 5.2], [-4.2, 5.2], [-3.9, 5.0]].forEach(([x, z], i) => X.push(<Melon key={'mm' + i} p={[x, 0.17 + (i === 3 ? 0.3 : 0), z]} r={[0, i, 0]} />));
  }
  if (n === 'pintragen') {   // carrying the tired penguin
    const d = 4.0 * (t - at('pintragen')), kp: V3 = [-2 + d, 0, 6.8];
    add({who: 'kevin', p: kp, ry: Math.PI / 2, walk: d / 1.0, stepLen: 1.0, run: 1, expr: 'angry', hands: hold(1.0, 0.36, 0.24)});
    X.push(<group key="pg" position={fwd(kp, Math.PI / 2, [0, 0.82, 0.42])} rotation={[0, Math.PI / 2, 0]}><group rotation={[-1.25, 0, 0]}><Penguin p={[0, -0.45, 0]} t={t} sleepy={1} s={0.85} /></group></group>);
  }
  if (n === 'wettwerfen' || n === 'alle') {   // the big contest: the whole town throws at once toward the hills
    LINE.forEach(([z, who, k], i) => { const p: V3 = [8 - (i % 2) * 0.3, 0, z], t0 = at('alle') + 0.45 + i * 0.07;
      add({who, p, ry: Math.PI / 2, expr: n === 'alle' ? 'laugh' : 'grin', hands: n === 'alle' ? throwHands(t, t0) : hold(1.02, 0.4, 0.18)});
      const q = n === 'alle' ? fly(t, t0, fwd(p, Math.PI / 2, [-0.16, 1.9, 0.5]), [140 + hsh(i) * 120, 0, z + (hsh(i + 9) - 0.5) * 40], 35 + hsh(i + 3) * 25, 2.2) : null;
      X.push(<Food key={'fd' + i} k={k} p={q ?? fwd(p, Math.PI / 2, [0, 1.08, 0.45])} r={q ? [t * 4 + i, i, 0] : [0, 0, 0]} s={q ? 2.2 : k === 'cake' ? 0.55 : 1} />); });
    if (n === 'alle') for (let i = 0; i < 60; i++) { const x0 = -70 + hsh(i + 40) * 140, z0 = hsh(i + 41) > 0.5 ? 6.5 : 18.2, t0 = at('alle') + 0.4 + hsh(i + 42) * 0.6;
      const q = fly(t, t0, [x0, 1.8, z0], [x0 + 120 + hsh(i + 43) * 140, 0, z0 + (hsh(i + 44) - 0.5) * 60], 30 + hsh(i + 45) * 30, 2.4); if (q) X.push(<Food key={'ft' + i} k={FOODS[i % FOODS.length]} p={q} r={[t * 4 + i, i, 0]} s={4} />); }
    add({who: 'kevin', p: [6.2, 0, 5.4], ry: Math.PI / 2, expr: 'smile'}); X.push(<Ant key="hugo" p={[6.5, 0, 5.0]} ry={Math.PI / 2} t={t} s={1.6} />);
  }
  // ---- the giant
  if (n === 'berge' || n === 'riese' || n === 'hungrig' || n === 'nichts' || n === 'heim') {
    const rise = n === 'berge' ? -1 : n === 'riese' ? sm((t - at('riese')) / 1.1) : 1;
    if (rise > -1) {
      const base: V3 = n === 'nichts' ? [230, 0, 14] : n === 'heim' ? [330 + 30 * sm((t - at('heim')) / 2), -40 * sm((t - at('heim') - 0.6) / 1.6), 14] : [330, -95 * (1 - rise), 14];
      X.push(<Giant key="giant" p={base} ry={n === 'heim' ? Math.PI / 2 : -Math.PI / 2} t={t} s={48} expr={n === 'nichts' || n === 'heim' ? 'sad' : 'angry'}
        lean={n === 'hungrig' ? 0.35 : n === 'nichts' ? 0.45 : 0} nod={n === 'nichts' ? 0.5 : n === 'hungrig' ? 0.25 : 0} walk={n === 'heim' ? (t - at('heim')) * 2.4 : undefined}
        talkK={n === 'hungrig' ? 0.8 + 0.2 * Math.sin(t * 6) : 0} hands={n === 'nichts' ? {l: {at: [0.5, 1.3, 0.25]}, r: {at: [-0.5, 1.3, 0.25]}, k: 1} : n === 'hungrig' ? {l: {at: [0.3, 1.2, 0.6]}, r: {at: [-0.3, 1.2, 0.6]}, k: 1} : undefined} />);
    }
    if (n === 'hungrig') [['mom', [27, 0, 6.8]], ['sam', [28.4, 0, 7.6]], ['nina', [26.0, 0, 7.9]], ['leo', [29.4, 0, 6.6]]].forEach(([who, p], i) =>
      add({who: who as RobloxP['who'], p: p as V3, ry: Math.PI / 2 + (i - 1.5) * 0.15, expr: 'scared', hands: flail(t + i), lean: -0.15}));
    if (n === 'nichts') X.push(<Ant key="hugo" p={[30, 0, 12.5]} ry={Math.PI / 2} t={t} s={1.6} mood={1} />);
  }
  if (n === 'walweg') {   // the whale flops out of the pool and away down the street
    const k = sm((t - at('walweg')) / 1.4), wp = L3([POOL[0], 0, POOL[2] + 1.5], [15, 0, 12.5], k);
    X.push(<Whale key="wh" p={[wp[0], Math.abs(Math.sin(t * 7)) * 0.6 * (k < 1 ? 1 : 0), wp[2]]} ry={-Math.PI / 2 - 0.4 * k} t={t} s={0.62} spout={0} />);
    add({who: 'mayor', p: [23.4, 0, 6.0], ry: 0.5, expr: 'scared', hands: flail(t)});
  }
  if (n === 'keller') {   // the crocodile dives into the cellar
    const k = sm((t - at('keller')) / 1.0), cp = L3([-43.5, 0, 6.6], [CELLAR[0], 0, CELLAR[2] + 0.2], k), dive = sm((t - at('keller') - 0.95) / 0.35);
    if (dive < 1) X.push(<group key="cr" position={[cp[0], 0.5 * dive - 1.2 * dive * dive, cp[2]]} rotation={[0.9 * dive, 0, 0]}><Croc p={[0, 0, 0]} ry={-Math.PI / 2 - 0.6} t={t} run={1} s={1.1} /></group>);
    add({who: 'dad', p: [-46.0, 0, 7.6], ry: -0.5, expr: 'scared', hands: flail(t)});
  }
  if (n === 'wanne') {   // the hippo jumps into Oma's bathtub
    const u = cl((t - at('wanne') - 0.2) / 0.7), hp = L3([POND[0], -0.62, POND[2] + 0.1], [TUB[0], 0.35, TUB[2]], u);
    X.push(<Hippo key="hip" p={[hp[0], hp[1] + 2.2 * 4 * u * (1 - u), hp[2]]} ry={0.5 - 1.2 * u} t={t} s={u >= 1 ? 0.72 : 0.85} sit={u >= 1} mouth={u >= 1 ? 0.15 : 0.6} />);
    X.push(<Tub key="tub" p={TUB} ry={0.2} />);
    add({who: 'mrsgreen', p: [-37.8, 0, 3.7], ry: -0.4, expr: 'scared', hands: {l: 'ear', r: 'ear', k: 1}});
  }
  if (n === 'nureiner' || n === 'hugo2' || n === 'freunde') {   // only Hugo stays (in the middle of the empty street, facing the giant)
    X.push(<Giant key="giant" p={[330, 0, 14]} ry={-Math.PI / 2} t={t} s={48} expr="angry" lean={0.3} nod={0.2} />);
    X.push(<Ant key="hugo" p={[8, 0, 12.5]} ry={Math.PI / 2} t={t} s={1.8} mood={n === 'nureiner' ? 0.4 : 1} wave={n === 'freunde' ? 0.6 + 0.4 * Math.sin(t * 10) : 0} />);
    if (n === 'freunde') { const t0 = at('freunde') + 0.5;
      X.push(<AntSwarm key="sw" n={900} t={t} s={1.6} pos={(i, tt) => { const a = hsh(i) * 6.283, d0 = 0.6 + hsh(i + 7) * 6, e = cl((tt - t0 - hsh(i + 3) * 1.2) / 1.0); if (e <= 0) return null;
        const r = d0 * (1.6 - 0.6 * e) + 0.2; return [8 + Math.cos(a) * r, 12.5 + Math.sin(a) * r * 0.9, Math.atan2(-Math.cos(a), -Math.sin(a))]; }} />); }
  }
  if (n === 'millionen') {   // ten million ants: a black river through every street
    X.push(<Giant key="giant" p={[330, 0, 14]} ry={-Math.PI / 2} t={t} s={48} expr="wow" />);
    X.push(<AntSwarm key="riv" n={20000} t={t} s={8} pos={(i, tt) => { const lane = i % 3, u = hsh(i), w = hsh(i + 5);
      if (lane < 2) { const x = ((u * 340 - 170 - tt * 3 + 1000) % 340) - 170; return [x, 8.8 + w * 7.6, -Math.PI / 2]; }   // main street, flowing out of town (-x)
      const cx = hsh(i + 11) > 0.5 ? 68 : -68, z = ((u * 260 - 120 + tt * 3) % 260) - 120; return [cx - 3.6 + w * 7.2, z, 0]; }} />);
  }
  if (n === 'kruemel' || n === 'pommes') {   // the ants carry every crumb out of town
    const v = 1.3, base = n === 'kruemel' ? at('kruemel') : at('kruemel');
    X.push(<AntSwarm key="sw" n={1400} t={t} s={1.6} pos={(i, tt) => { const x = ((hsh(i) * 40 - (tt - base) * v + 400) % 40) - 14, z = 6.0 + hsh(i + 4) * 2.2; return [x, z, -Math.PI / 2]; }} />);
    for (let i = 0; i < 18; i++) { const x = 8 - i * 0.9 - (t - base) * v, z = 6.9 + (i % 3) * 0.35, ld = ['crumb', 'fries', 'cookie', 'fries', 'crumb', 'schnitzel'][i % 6];
      X.push(<Ant key={'a' + i} p={[x, 0, z]} ry={-Math.PI / 2} t={t + i * 0.13} walk={1} s={1.6} />);
      const cp: V3 = [x - 0.02, 0.17, z];
      X.push(ld === 'fries' ? <Fries key={'l' + i} p={cp} box={false} s={1.4} /> : ld === 'cookie' ? <Cookie key={'l' + i} p={cp} s={0.9} /> : ld === 'schnitzel' ? <Schnitzel key={'l' + i} p={cp} s={0.5} />
        : <mesh key={'l' + i} position={cp}><boxGeometry args={[0.05, 0.04, 0.05]} /><meshStandardMaterial color="#d8a05a" /></mesh>); }
    if (n === 'pommes') { const cx = 9.5 - (t - at('pommes')) * v * 1.1;   // the wedding cake on a carpet of ants
      X.push(<Cake key="cake" p={[cx, 0.12, 7.4]} s={1.0} />, <AntSwarm key="carpet" n={160} t={t} s={1.6} pos={(i) => [cx - 0.35 + hsh(i) * 0.7, 7.05 + hsh(i + 2) * 0.7, -Math.PI / 2]} />); }
    X.push(<Giant key="giant" p={[330, 0, 14]} ry={-Math.PI / 2} t={t} s={48} expr="angry" />);
  }
  if (n === 'erbsen') {   // now the whole town throws peas. one metre.
    const row: [RobloxP['who'], number][] = [['leo', -2.4], ['maya', -0.6], ['dad', 1.2], ['mrsgreen', 3.0], ['mayor', 4.8], ['mom', 6.6]];
    row.forEach(([who, x], i) => { const p: V3 = [x, 0, 6.0], t0 = at('erbsen') + 0.4 + i * 0.32;
      add({who, p, ry: 0, expr: 'sad', hands: throwHands(t, t0, true), nod: 0.15});
      const q = fly(t, t0, fwd(p, 0, [-0.2, 1.15, 0.45]), [x - 0.2, 0.03, 7.0], 0.25, 0.45); X.push(<Pea key={'p' + i} p={q ?? fwd(p, 0, [-0.24, 0.98, 0.2])} s={1.3} />); });
    X.push(<Penguin key="pg" p={[-1.5, 0, 6.9]} ry={0.3} t={t} />, <Croc key="cr" p={[8.6, 0, 6.4]} ry={-0.6} t={t} s={0.9} />);
  }
  if (n === 'hugobm') {   // Hugo is mayor now: top hat, gold chain, on the podium
    const pd: V3 = [4, 0, 5.2];
    X.push(<Podium key="pod" p={pd} />, <Ant key="hugo" p={[pd[0], 1.15, pd[2] + 0.05]} ry={0} t={t} s={2.6} hat wave={0.5 + 0.5 * Math.sin(t * 6)} />);
    const clap = (k: number): RHands => ({l: {at: [0.06 + 0.07 * Math.abs(Math.sin(t * 9 + k)), 1.3, 0.38]}, r: {at: [-0.06 - 0.07 * Math.abs(Math.sin(t * 9 + k)), 1.3, 0.38]}, k: 1});
    add({who: 'mayor', p: [5.6, 0, 5.0], ry: -0.4, expr: 'smile', hands: clap(0)}); add({who: 'kevin', p: [2.4, 0, 5.4], ry: 0.4, expr: 'laugh', hands: clap(1)});
    [['leo', [1.0, 0, 8.6], 2.6], ['maya', [3.4, 0, 9.4], 3.1], ['dad', [6.2, 0, 9.0], -2.8], ['mrsgreen', [8.0, 0, 8.0], -2.3], ['sam', [-0.6, 0, 7.4], 2.2]].forEach(([who, p, ry], i) =>
      add({who: who as RobloxP['who'], p: p as V3, ry: ry as number, expr: 'laugh', hands: clap(i + 2)}));
    X.push(<Penguin key="pg" p={[2.2, 0, 7.6]} ry={2.8} t={t} />, <Croc key="cr" p={[7.6, 0, 6.6]} ry={-2.2} t={t} s={0.9} />, <GuineaPig key="gp" p={[4.8, 0, 7.2]} ry={3.0} t={t} s={1.4} />);
  }
  const traffic = !giantOn && n !== 'millionen';
  return (<>
    <Suburb night={false} />
    <SkyDome /><Woods /><Hills /><Clouds />
    {!['wettwerfen', 'alle', 'erbsen', 'hugobm', 'lachen', 'hungrig', 'walweg'].includes(n) && <><RCar p={[13.5, 0, 9.45]} ry={Math.PI} col="#d23b32" /><RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" /></>}
    {traffic && !['baecker', 'wettwerfen', 'alle', 'erbsen', 'hugobm', 'lachen'].includes(n) && <RCar p={[-40 + 9 * (t % 9), 0, 11.1]} ry={0} col="#f2b632" />}
    {(n === 'doener' || n === 'kroko') && [0, 1, 2, 3, 4, 5].map((i) => { const dir = i % 2 ? 1 : -1, z = dir * (((t * 22 + i * 37) % 160) - 80); if (n === 'kroko' && z > -6 && z < 16) return null;
      return <RCar key={'ab' + i} p={[-68 + dir * 2.0, 0, z]} ry={dir > 0 ? -Math.PI / 2 : Math.PI / 2} col={['#e0302a', '#2f7ee8', '#f2b632', '#2aa860', '#f4f4f0', '#8a4fd8'][i]} />; })}
    {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
    {X}
  </>);
};
/** the small orange cat from 06, running */
const CatRun: React.FC<{t: number; run: boolean}> = ({t, run}) => {
  const fur = <meshStandardMaterial color="#f29a38" roughness={0.8} />, ph = run ? t * 18 : 0;
  return (<group scale={1.9} position={[0, run ? Math.abs(Math.sin(ph)) * 0.03 : 0, 0]}>
    <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[0.22, 0.2, 0.4]} />{fur}</mesh>
    <mesh position={[0, 0.32, 0.2]} castShadow><boxGeometry args={[0.22, 0.2, 0.18]} />{fur}</mesh>
    {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0.45, 0.2]} castShadow><coneGeometry args={[0.04, 0.08, 4]} />{fur}</mesh>)}
    {[-0.05, 0.05].map((x) => <mesh key={'e' + x} position={[x, 0.34, 0.295]}><boxGeometry args={[0.03, 0.04, 0.01]} /><meshStandardMaterial color="#1a1410" /></mesh>)}
    <mesh position={[0, 0.3, -0.24]} rotation={[0.7, 0, 0]} castShadow><boxGeometry args={[0.05, 0.05, 0.3]} />{fur}</mesh>
    {[[-0.07, 0.12], [0.07, 0.12], [-0.07, -0.12], [0.07, -0.12]].map(([x, z], i) => <mesh key={'l' + i} position={[x, 0.04, z + Math.sin(ph + i * 1.6) * 0.04]}><boxGeometry args={[0.05, 0.08, 0.05]} />{fur}</mesh>)}
  </group>);
};
/** wall calendar on Oma's house */
const Calendar: React.FC<{p: V3; day: string}> = ({p, day}) => {
  const mat = React.useMemo(() => { const c = document.createElement('canvas'); c.width = 400; c.height = 300; const g = c.getContext('2d')!; g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, 400, 300);
    g.fillStyle = '#d8202a'; g.fillRect(0, 0, 400, 90); g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '900 64px "Arial Black", Arial'; g.fillText(day, 200, 70);
    g.fillStyle = '#222'; g.font = '900 150px "Arial Black", Arial'; g.fillText(day === 'DIENSTAG' ? '17' : '14', 200, 260);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.7}); }, [day]);
  return <mesh position={p} material={mat}><planeGeometry args={[0.8, 0.6]} /></mesh>;
};
export const SetAfter: React.FC<P> = () => null;
