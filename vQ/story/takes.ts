// 10 Flugsaurier: boxes around people / the tower top / the flying dino; the flight is a chase (dolly keys every ~1 s along the path).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, WORDS} from './timeline';
import {gy, TOP, CAR0, FT, PC, MAY, KEV, OMA, FOUNT, KB, DL, CH, flight, FL0, FL1} from './set';
type V3 = [number, number, number];
const w = (i: number) => WORDS[i][1];
export const PROPS: Props = {};
let nb = 0;
const bx = (c: V3, h: V3) => { const k = 'b' + nb++; PROPS[k] = [c, h]; return 'prop:' + k; };
const fl = (p: V3) => p[1] + gy(p[0], p[2]);
const who = (p: V3, hw = 0.7) => bx([p[0], fl(p) + 1.15, p[2]], [hw, 1.15, 0.5]);
const grp = (...ps: V3[]) => { const x0 = Math.min(...ps.map((p) => p[0])) - 0.7, x1 = Math.max(...ps.map((p) => p[0])) + 0.7, z0 = Math.min(...ps.map((p) => p[2])) - 0.5, z1 = Math.max(...ps.map((p) => p[2])) + 0.5, f = Math.min(...ps.map(fl));
  return bx([(x0 + x1) / 2, f + 1.2, (z0 + z1) / 2], [(x1 - x0) / 2, 1.2, (z1 - z0) / 2]); };
const nest = (h = 2.2) => bx([TOP[0], TOP[1] + 1.6, TOP[2]], [h, 1.8, h]);
/** chase the flight: a key every 1.1 s, the camera dollies behind/beside the dino */
/** the flight: the camera hangs in the middle of the loop and PANS after the dino (pan = keep the position, re-aim every 0.4 s) */
const chase: ReturnType<typeof K>[] = []; for (let t = FL0 + 0.35; t < R.sieht - 0.1; t += 0.4) { const f = flight(t + 0.2);
  chase.push(K(t, [bx([f.p[0], f.p[1] - 0.4, f.p[2]], [3.0, 3.2, 3.0])], 'MS', -36, 8, 50, chase.length ? {pan: true, move: 'pan', lead: 0, dur: 0.4, ease: 'lin'} : {})); }
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: a pterodactyl dives onto the street and snatches the mayor\'s car - people scream', keys: [
    K(0, [bx([CAR0[0] - 2, 5.5, CAR0[2]], [5, 5.5, 3])], 'MS', -22, -4, 62), K(0.95, [bx([CAR0[0] + 2, 9, CAR0[2] - 3], [5, 9, 4])], 'MS', -15, -8, 62, {move: 'dolly', lead: 0, dur: 1.3})]},
  {name: 'turm', why: 'the dino on the church tower, the car in its nest', keys: [K(R.turm, [bx([TOP[0], 17.5, TOP[2] + 1], [4.0, 5, 3.5])], 'MS', 18, 10, 58, {push: 1.04})]},
  {name: 'keiner', why: 'nobody dares - the crowd looks up', keys: [K(R.keiner, [bx([56, 7, 4.5], [5.5, 7, 3.5])], 'MS', 12, -12, 62)]},
  {name: 'feuer', why: 'the fire brigade raises the ladder', keys: [K(R.feuer, [bx([FT[0] - 1, 6, FT[2] - 3], [4, 7, 4])], 'MS', 35, 2, 60)]},
  {name: 'leiter', why: 'the ladder now lives in its nest', keys: [K(R.leiter, [nest()], 'MS', 25, 10, 50, {push: 1.05})]},
  {name: 'polizei', why: 'police - the dino plucks the blue light off the roof', keys: [K(R.polizei, [bx([PC[0], 2.6, PC[2]], [3.4, 2.6, 2.4])], 'MS', 25, 4, 56)]},
  {name: 'bm', why: 'the mayor offers 1000 euro - it takes the money AND the mayor', keys: [K(R.bm, [who(MAY)], 'MS', 15, 2, 48, {push: 1.04}), K(13.9, [bx([MAY[0], 5.6, MAY[2]], [3.0, 5.6, 2.4])], 'MS', 30, -6, 62)]},
  {name: 'bmnest', why: 'the mayor sits in the nest and waves', keys: [K(R.bmnest, [nest()], 'MS', 30, 8, 50, {push: 1.05})]},
  {name: 'kevin', why: 'Kevin - afraid of pigeons (a pigeon lands on his head)', keys: [K(R.kevin, [who(KEV)], 'MS', 15, 3, 46, {push: 1.05})]},
  {name: 'cta', why: 'folgt mir', keys: [K(R.cta, [who(KEV)], 'MS', 5, 2, 44, {push: 1.06})]},
  {name: 'glanz', why: 'Kevin watches the nest through binoculars', keys: [K(R.glanz, [who(KEV)], 'MS', 160, -8, 48, {push: 1.04})]},
  {name: 'nest', why: 'the nest: everything shiny sparkles', keys: [K(R.nest, [nest(2.4)], 'MS', 20, 12, 48, {push: 1.06})]},
  {name: 'hut', why: 'Oma gives him her tinfoil hat', keys: [K(R.hut, [grp(KEV, OMA)], 'MS', 20, 3, 48, {push: 1.04})]},
  {name: 'klettern', why: 'he climbs the tower grip by grip (the hat shines)', keys: [K(R.klettern, [bx([TOP[0] + 0.6, 14.4, CH[2] + 8.6], [1.4, 2.4, 1.0])], 'MS', 25, -8, 52)]},
  {name: 'schnapp', why: 'the dino snatches him', keys: [K(R.schnapp, [bx([TOP[0], 18, TOP[2] + 2], [3.4, 3.2, 3])], 'MS', 30, 0, 58)]},
  {name: 'flug', why: 'flight over the whole town (chase cam)', keys: chase},
  {name: 'sieht', why: 'from up there: the town below', keys: [K(R.sieht, [bx([FOUNT[0], 1, FOUNT[2] - 2], [9, 2, 9])], 'MS', 30, 65, 60)]},
  {name: 'ei', why: 'the egg in the fountain - his egg', keys: [K(R.ei, [bx([FOUNT[0], 0.8, FOUNT[2]], [1.9, 0.9, 1.9])], 'MS', 160, 72, 50, {push: 1.08})]},
  {name: 'gesucht', why: 'it was searching, not stealing (sad dino)', keys: [K(R.gesucht, [bx([TOP[0], TOP[1] + 3.2, TOP[2] + 1.6], [1.2, 1.1, 1.2])], 'MS', 15, 2, 44, {push: 1.06})]},
  {name: 'bringt', why: 'Kevin brings the egg, the dino lands', keys: [K(R.bringt, [grp(KB, DL)], 'MS', 15, 4, 54, {push: 1.03})]},
  {name: 'zurueck', why: 'everything comes back: ladder, blue light, the mayor (into the fountain)', keys: [K(R.zurueck, [bx([52, 3, 11.5], [7.5, 4, 3])], 'MS', 15, 10, 62), K(w(138) - 0.1, [bx([PC[0] + 1, 2, PC[2]], [3, 2.4, 2.2])], 'MS', 20, 6, 56), K(w(139), [bx([FOUNT[0], 2.5, FOUNT[2]], [2.4, 3, 2.2])], 'MS', -150, 6, 56)]},
  {name: 'geld', why: 'only the money not (in its beak), the mayor wet', keys: [K(R.geld, [grp(DL, FOUNT)], 'MS', 10, 6, 58)]},
  {name: 'baby', why: 'the egg hatches - the baby says Mama to Kevin', keys: [K(R.baby, [grp(KB, [KB[0] + 1.0, 0, KB[2] + 0.2])], 'MS', 10, 6, 46, {push: 1.06}), K(50.3, [bx([KB[0] + 0.5, 0.9, KB[2] + 0.2], [1.2, 0.9, 1.0])], 'MS', -15, 10, 46, {push: 1.05})]},
];
export const KICKS: Kick[] = [{t: 0.95, a: 0.9, z: 0.06}, {t: 10.4, a: 0.5, z: 0.04}, {t: 14.4, a: 0.6, z: 0.05}, {t: 29.65, a: 0.8, z: 0.06}, {t: 45.75, a: 0.5, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
