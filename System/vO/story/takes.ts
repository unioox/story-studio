// 08 Aura v2: every shot frames a BOX (person + aura score above the head) so people + numbers are always fully in frame (user feedback 2026-12-05).
// Aura edits = orbit + slow motion + flash/kick on the drop; edit0 (sigma) + edit5 (Kevin) are long phonk edits ending on a face close-up (teeth sparkle).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, DROPS, WORDS} from './timeline';
import {gy, carAt, SIG, G, BAKER, CUSTOMER, OMA0, OMA1, CLASS, TEACH, BASE, BATH, POST, MAYOR, DOG, KEV, WALL, LAMP, GIRL, KEND, GEND, DOOR_X, MAY2, TRIP_X, SNEEZE, tripT} from './set';
type V3 = [number, number, number];
const w = (i: number) => WORDS[i][1];
export const PROPS: Props = {};
let nb = 0;
/** a framing box: centre + half extents */
const bx = (c: V3, h: V3) => { const k = 'b' + nb++; PROPS[k] = [c, h]; return 'prop:' + k; };
const fl = (p: V3) => p[1] < -10 ? p[1] : p[1] + gy(p[0], p[2]);
/** a standing person + the score over the head (0 .. 3.15 m) */
const who = (p: V3, hw = 0.75) => bx([p[0], fl(p) + 1.5, p[2]], [hw, 1.5, 0.5]);
/** several people (+ scores) */
const grp = (...ps: V3[]) => { const x0 = Math.min(...ps.map((p) => p[0])) - 0.7, x1 = Math.max(...ps.map((p) => p[0])) + 0.7, z0 = Math.min(...ps.map((p) => p[2])) - 0.5, z1 = Math.max(...ps.map((p) => p[2])) + 0.5, f = Math.min(...ps.map(fl));
  return bx([(x0 + x1) / 2, f + 1.5, (z0 + z1) / 2], [(x1 - x0) / 2, 1.5, (z1 - z0) / 2]); };
/** head + score (edits): 1.2 .. 3.15 m */
const head = (p: V3) => bx([p[0], fl(p) + 2.05, p[2]], [0.9, 0.95, 0.9]);
const face = (p: V3, y = 1.72) => bx([p[0], fl(p) + y, p[2]], [0.3, 0.32, 0.3]);
const ORBIT = (at: number, sub: string, az: number, arc = 360, el = -10) => K(at, [sub], 'MS', az, el, 46, {arc, ease: 'io', smooth: 1});
/** v3 aura edit (user: "der Aura-Edit muss besser sein"): 3 cuts on the beat of "Numbers" (124.6 BPM, beat 0 at 0.27 s) - orbit -> face close-up -> low hero shot */
const NB = 60 / 124.6, NB0 = 0.27;
export const snapBeat = (t: number) => NB0 + Math.round((t - NB0) / NB) * NB;
const EDITK = (a: number, b: number, p: V3, front: number, faceY = 1.72, headY = 2.05) => { const d = b - a, c1 = snapBeat(a + d * 0.36), c2 = snapBeat(a + d * 0.68);
  return [K(a, [bx([p[0], fl(p) + headY, p[2]], [0.9, 0.95 * headY / 2.05, 0.9])], 'MS', front + 55, -12, 46, {arc: -80, ease: 'io', smooth: 1}), K(c1, [face(p, faceY)], 'MS', front, -4, 40, {push: 1.12}), K(c2, [bx([p[0], fl(p) + headY * 0.72, p[2]], [0.75, headY * 0.72, 0.5])], 'MS', front + 25, -16, 50, {push: 1.06})]; };
export const EDIT_CUTS: number[] = [];
const c0 = carAt(0).p, c1 = carAt(1.3).p;
const tt = tripT(), x0 = TRIP_X - 1.25 * (tt - R.stolper);
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: a red sports car drifts in (smoke, skid marks) - the sigma guy steps out; people with scores everywhere', keys: [
    K(0, [bx([c0[0] + 2.5, 0.9, c0[2]], [2.4, 0.9, 1.2])], 'MS', 55, 12, 52),
    K(0.03, [bx([c1[0], 0.9, c1[2]], [2.4, 0.9, 1.2])], 'MS', 20, 19, 52, {move: 'dolly', lead: 0, dur: 1.3, ease: 'out'}),
    K(1.95, [bx([SIG[0] - 0.1, fl(SIG) + 1.45, 7.9], [0.75, 1.0, 0.7])], 'MS', -155, 6, 48, {push: 1.05})]},
  {name: 'edit0', why: 'SIGMA EDIT (phonk): 320 deg slow-mo orbit (glasses sparkle) -> face close-up, smirk, teeth sparkle', keys: [   // v4 (user: "der Aura-Edit kann laenger sein", Vorbild: viele schnelle Schnitte) - 6 s, 7 cuts
    // v5 (user: "die Kamera darf nicht durch etwas fliegen"): every cut stays on the free side in front of him (he faces az -73; the sports car is
    // behind him at +z, the green car further -x) - az -150 .. -80 only, never through a car, never under the floor
    ORBIT(R.edit0, head(SIG), -150, 70, -8),
    K(R.edit0 + 0.9, [face(SIG)], 'MS', -80, -4, 40, {push: 1.12, roll: -6}),
    K(R.edit0 + 1.75, [who(SIG)], 'MS', -120, -15, 56, {push: 1.08, roll: 8}),
    K(R.edit0 + 2.6, [face(SIG, 1.62)], 'MS', -95, -3, 40, {push: 1.1}),
    K(R.edit0 + 3.45, [bx([SIG[0] - 0.3, 1.5, 7.9], [2.0, 1.6, 1.2])], 'MS', -112, -6, 58, {push: 1.05, arc: 20}),
    K(R.edit0 + 4.3, [face(SIG)], 'MS', -85, 0, 38, {push: 1.15}),
    K(R.edit0 + 5.15, [head(SIG)], 'MS', -130, -12, 52, {push: 1.08, roll: -5})]},
  {name: 'eis', why: 'his popsicle falls off - he keeps licking the stick', keys: [K(R.eis, [who(G)], 'MS', 25, 4, 46, {push: 1.06, arc: -10})]},
  {name: 'plus500', why: '+500', keys: [K(R.plus500, [bx([G[0] + 0.55, fl(G) + 1.5, G[2]], [1.3, 1.5, 0.5])], 'MS', 5, 2, 46, {push: 1.05})]},
  {name: 'edit1', why: 'AURA EDIT 1 (leo is a kid: lower face + head boxes, camera at his height)', keys: EDITK(R.edit1, R.baecker, G, 11, 1.18, 1.35)},
  {name: 'baecker', why: 'the baker throws rolls into the bag without looking', keys: [K(R.baecker, [grp(BAKER, CUSTOMER)], 'MS', 38, 4, 48, {push: 1.04, arc: 8})]},
  {name: 'oma', why: 'Oma DRIFTS her rollator backwards into the gap, one hand (camera follows the slide)', keys: [
    K(R.oma, [who(OMA0, 0.9)], 'MS', -40, 8, 50), K(w(38) - 0.2, [who(OMA1, 1.6)], 'MS', -40, 9, 50, {move: 'dolly', lead: 0, dur: 1.6, ease: 'out'})]},
  {name: 'edit2', why: 'AURA EDIT 2: Oma with sunglasses', keys: EDITK(R.edit2, R.lehrer, OMA1, -60)},
  {name: 'lehrer', why: 'classroom: the board with TEST on the front wall, the teacher faces the class (camera from the back), then the scared faces from the open side', keys: [
    K(R.lehrer, [bx([60, -50 + 1.5, -1.8], [2.6, 1.5, 2.6])], 'MS', 12, 14, 54),
    K(w(52) - 0.1, [face(TEACH, 1.95)], 'MS', 8, 2, 44, {push: 1.08}),
    K(w(54), [bx([60, -50 + 1.15, 0.2], [2.4, 1.25, 1.6])], 'MS', 105, 10, 52, {push: 1.04})]},
  {name: 'dieter', why: 'Dieter: sunglasses, at night, in the basement', keys: [K(R.dieter, [who([BASE[0], BASE[1], BASE[2] - 0.6])], 'MS', 10, 3, 48, {push: 1.05})]},
  {name: 'edit3', why: 'AURA EDIT 3: Dieter (half orbit, the open side of the room)', keys: EDITK(R.edit3, R.schwester, [BASE[0], BASE[1], BASE[2] - 0.6], 0)},
  {name: 'schwester', why: 'sister nods at her mirror image (the twin behind the mirror nods back)', keys: [
    K(R.schwester, [bx([BATH[0] + 0.2, -50 + 1.6, -1.35], [0.8, 1.6, 0.8])], 'MS', -30, 4, 48),
    K(w(70) - 0.15, [bx([BATH[0] + 0.3, -50 + 2.0, -1.8], [0.8, 0.85, 1.0])], 'MS', -30, 2, 46, {push: 1.02})]},
  {name: 'post', why: 'postman throws a parcel over his shoulder through the window', keys: [K(R.post, [bx([26.8, 1.9, 3.4], [1.5, 1.9, 3.3])], 'MS', -10, 8, 54, {push: 1.03})]},
  {name: 'hund', why: "the mayor's pitbull has more aura than Kevin", keys: [K(R.hund, [grp(MAYOR, DOG)], 'MS', -22, 5, 48, {push: 1.05})]},
  {name: 'kevin', why: 'Kevin walks (minus 3000) - the camera pans along with him', keys: [
    K(R.kevin, [bx([KEV[0] - 0.9, fl(KEV) + 1.5, KEV[2] - 0.6], [1.3, 1.5, 0.8])], 'MS', 35, 3, 48),
    K(R.kevin + 0.05, [bx([KEV[0] + 1.0, fl(KEV) + 1.5, KEV[2] + 0.5], [1.3, 1.5, 0.8])], 'MS', 30, 3, 48, {move: 'pan', lead: 0, dur: 2.8, ease: 'lin'})]},
  {name: 'stolper', why: 'trips over his shoelace - falls flat - everybody laughs', keys: [
    K(R.stolper, [who([x0 + 0.6, 0, 6.4])], 'MS', 20, 5, 50), K(R.stolper + 0.05, [bx([TRIP_X + 1.0, 1.25, 6.4], [1.4, 1.3, 0.6])], 'MS', 18, 8, 50, {move: 'dolly', lead: 0, dur: tt - R.stolper + 0.6})]},
  {name: 'folgt', why: 'folgt mir', keys: [K(R.folgt, [who(KEV)], 'MS', -8, 2, 46, {push: 1.06})]},
  {name: 'training', why: 'huss: cool face training', keys: [K(R.training, [head(KEV)], 'MS', 10, -2, 44, {push: 1.06})]},
  {name: 'wand', why: 'leaning on the freshly painted wall', keys: [K(R.wand, [bx([WALL[0] + 1.0, fl(WALL) + 1.5, WALL[2] + 0.45], [1.35, 1.5, 0.6])], 'MS', 25, 4, 48, {push: 1.04, arc: 8})]},
  {name: 'wettbewerb', why: 'the aura contest: stage, mayor, AURA banner fully in frame', keys: [K(R.wettbewerb, [bx([10.8, 2.75, 13.4], [2.6, 2.75, 1.6])], 'MS', 172, 8, 58, {push: 1.03, arc: 4})]},
  {name: 'edit4', why: 'AURA EDIT 4: the mayor 99,999', keys: EDITK(R.edit4, R.ballon, [11, 0.5, 12.5], 197, 1.95)},
  {name: 'ballon', why: 'a little girl lets go of her balloon - it flies up to the lamp', keys: [K(R.ballon, [bx([19.1, 2.7, 9.0], [0.9, 2.75, 0.8])], 'MS', 30, 2, 50, {push: 1.03})]},
  {name: 'weg', why: 'everybody TURNS AWAY one after the other - too cool to help (user: at 1:14 nothing happened)', keys: [
    K(R.weg, [bx([10.6, 1.9, 10.2], [2.7, 1.9, 1.1])], 'MS', 162, 28, 60, {arc: -12, push: 1.04}),
    K(R.weg + 1.25, [bx([9.4, 1.7, 9.6], [0.9, 1.7, 0.6])], 'MS', 170, 3, 46, {push: 1.06})]},
  {name: 'renn', why: 'Kevin runs and climbs the lamp grip by grip', keys: [
    K(R.renn, [who([7.2, 0, 9.0])], 'MS', 200, 5, 50), K(R.renn + 0.05, [who([LAMP[0] - 0.4, 0, LAMP[2] + 0.3])], 'MS', 120, 5, 50, {move: 'dolly', lead: 0, dur: 1.1}),
    K(w(183), [bx([LAMP[0] - 0.2, 2.85, LAMP[2] + 0.2], [0.95, 2.9, 0.6])], 'MS', 55, 2, 50, {push: 1.03})]},
  {name: 'brunnen', why: 'he falls into the fountain', keys: [K(R.brunnen, [bx([18.0, 2.0, 10.6], [1.8, 2.1, 1.8])], 'MS', 40, 8, 52)]},
  {name: 'gibt', why: 'he gives her the balloon, she laughs', keys: [K(R.gibt, [grp(KEND, GEND)], 'MS', 180, 13, 48, {push: 1.05})]},
  {name: 'unendlich', why: 'his aura: infinite', keys: [K(R.unendlich, [who(KEND)], 'MS', 190, -2, 46, {push: 1.06})]},
  {name: 'edit5', why: 'AURA EDIT 5 (big, phonk): Kevin infinite -> face close-up + sparkle', keys: [ORBIT(R.edit5, head(KEND), 200, 200, -12), K(snapBeat(R.edit5 + 1.25), [who(KEND)], 'MS', 185, -18, 50, {push: 1.06}), K(R.edit5 + 2.0, [face(KEND)], 'MS', 160, -4, 40, {push: 1.12})]},
  {name: 'seitdem', why: 'since then everybody helps everybody', keys: [K(R.seitdem, [bx([2.6, 2.6, 11.5], [2.6, 2.65, 1.0])], 'MS', -140, 8, 54, {arc: 6})]},
  {name: 'oma2', why: 'Oma carries the bus across the street', keys: [K(R.oma2, [bx([2.0, 2.4, 11.5], [2.6, 2.45, 1.0])], 'MS', -125, 8, 54, {push: 1.04})]},
  {name: 'bm2', why: 'the mayor holds his own front door open - for six hours (cobweb, pigeon)', keys: [K(R.bm2, [bx([(MAY2[0] + DOOR_X) / 2 - 0.1, 1.5, -0.2], [1.6, 1.5, 0.9])], 'MS', -32, 9, 50, {push: 1.04})]},
  {name: 'nies', why: 'Kevin sneezes - onto the sigma guy - minus infinite', keys: [K(R.nies, [grp(KEV, SNEEZE)], 'MS', 8, 3, 46, {push: 1.04}), K(w(233), [head(KEV)], 'MS', 15, -4, 44, {push: 1.08})]},
];
/** kicks on every beat of "Numbers" inside the edits, flash on the edit start + each cut */
const EDITS: [number, number][] = [[R.edit0, R.eis], [R.edit1, R.baecker], [R.edit2, R.lehrer], [R.edit3, R.schwester], [R.edit4, R.ballon], [R.edit5, R.seitdem]];
const beatsIn = (a: number, b: number) => { const o: number[] = []; for (let x = snapBeat(a); x < b - 0.1; x += NB) if (x >= a - 0.02) o.push(x); return o; };
export const KICKS: Kick[] = EDITS.flatMap(([a, b], i) => [{t: a, a: 1.0, z: 0.08}, ...beatsIn(a + 0.2, b).map((t) => ({t, a: 0.45, z: 0.035}))]);
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = EDITS.flatMap(([a, b]) => [{t: a, a: 0.85}, ...TAKES.filter((k) => k.keys.length > 1 && k.keys[0].at === a).flatMap((k) => k.keys.slice(1).map((s) => ({t: s.at, a: 0.4})))]);
