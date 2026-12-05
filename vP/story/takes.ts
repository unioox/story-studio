// 09 Huss: every shot frames a box (people incl. raised arms); hook = low phone angle like the trend videos.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, WORDS, beatT} from './timeline';
import {gy, KEV, FRONT, KB, STALL, KF, FOUNT, MOON, MAY, KM, SIGNP, KS, KN, MN, PLANT} from './set';
type V3 = [number, number, number];
const w = (i: number) => WORDS[i][1];
export const PROPS: Props = {};
let nb = 0;
const bx = (c: V3, h: V3) => { const k = 'b' + nb++; PROPS[k] = [c, h]; return 'prop:' + k; };
const fl = (p: V3) => p[1] + gy(p[0], p[2]);
const grp = (...ps: V3[]) => { const x0 = Math.min(...ps.map((p) => p[0])) - 0.7, x1 = Math.max(...ps.map((p) => p[0])) + 0.7, z0 = Math.min(...ps.map((p) => p[2])) - 0.5, z1 = Math.max(...ps.map((p) => p[2])) + 0.5, f = Math.min(...ps.map(fl));
  return bx([(x0 + x1) / 2, f + 1.2, (z0 + z1) / 2], [(x1 - x0) / 2, 1.2, (z1 - z0) / 2]); };
const who = (p: V3, hw = 0.7) => bx([p[0], fl(p) + 1.15, p[2]], [hw, 1.15, 0.5]);
const head = (p: V3, y = 1.75) => bx([p[0], fl(p) + y, p[2]], [0.42, 0.42, 0.42]);
const crowd = (y = 1.5, hy = 1.5) => bx([0, y, 10.0], [4.0, hy, 1.8]);
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK = THE TREND: two dancers, low phone angle, REC frame, everybody films', keys: [K(0, [grp(FRONT[0][1], FRONT[1][1])], 'MS', 0, -2, 62, {push: 1.03})]},
  {name: 'pull', why: 'pull back: the WHOLE town dances the same moves + records', keys: [K(R.pull, [crowd(1.6, 1.6)], 'MS', 0, 35, 60, {move: 'dolly', lead: 0, dur: 1.0, ease: 'out'})]},
  {name: 'still', why: '"Ausser mir": Kevin stands still in the middle', keys: [K(R.still, [bx([KEV[0], 1.2, KEV[2]], [1.9, 1.2, 0.8])], 'MS', 0, 4, 48, {push: 1.08})]},
  {name: 'explo', why: '"...irgendwas explodiert": the neighbours jump away', keys: [K(R.explo, [bx([KEV[0], 1.2, KEV[2]], [2.0, 1.2, 1.0])], 'MS', 8, 18, 52, {push: 1.04})]},
  {name: 'baecker', why: '1st recording: bakery -> flour everywhere', keys: [K(R.baecker, [bx([12.3, 1.65, 5.9], [1.6, 1.65, 1.2])], 'MS', 15, 5, 48), K(w(26) - 0.1, [bx([STALL[0], 2.6, 6.0], [4.0, 2.6, 2.0])], 'MS', 22, 14, 52)]},
  {name: 'brunnen', why: '2nd recording: the fountain blasts off', keys: [K(R.brunnen, [bx([(KF[0] + FOUNT[0]) / 2, 1.7, (KF[2] + FOUNT[2]) / 2], [1.9, 1.75, 1.6])], 'MS', 20, 6, 50), K(12.95, [bx([FOUNT[0], 8, FOUNT[2]], [3.0, 8, 3.0])], 'MS', 90, -8, 62)]},
  {name: 'mond', why: '"bis zum Mond": the water jet hits the moon', keys: [K(R.mond, [bx([MOON[0], MOON[1] - 22, MOON[2]], [18, 36, 18])], 'MS', 90, -30, 54)]},
  {name: 'bm', why: '3rd recording: Kevin + the mayor (top hat)', keys: [K(R.bm, [grp(MAY, KM)], 'MS', 15, 4, 48, {push: 1.04})]},
  {name: 'glatze', why: 'POOF - the mayor is bald, the hat comes down smoking', keys: [K(R.glatze, [bx([MAY[0] + 0.7, 1.4, MAY[2] + 0.3], [1.4, 1.4, 0.8])], 'MS', 10, 3, 48, {push: 1.08})]},
  {name: 'gesetz', why: 'the law sign (readable 3.7 s)', keys: [K(R.gesetz, [bx([SIGNP[0] + 0.1, 1.75, SIGNP[2] + 0.6], [1.75, 1.6, 0.9])], 'MS', 4, 4, 48, {push: 1.05})]},
  {name: 'cta', why: 'folgt mir', keys: [K(R.cta, [who(KS)], 'MS', 15, 2, 46, {push: 1.06})]},
  {name: 'rekord', why: 'world record at night, live, banner, the whole town dances', keys: [K(R.rekord, [bx([0, 3.0, 9.0], [4.0, 3.0, 2.6])], 'MS', 0, 35, 60, {arc: 8}), K(w(82) - 0.1, [grp(...FRONT.map((x) => x[1]))], 'MS', 0, 2, 50)]},
  {name: 'perfekt', why: 'low trend angle, everything perfect', keys: [K(R.perfekt, [grp(FRONT[0][1], FRONT[1][1])], 'MS', -10, -2, 62, {arc: 14})]},
  {name: 'strom', why: 'blackout: dark, everybody frozen mid-move', keys: [K(R.strom, [crowd()], 'MS', 0, 35, 60, {push: 1.04})]},
  {name: 'akku', why: 'only Kevin\'s phone still has battery - his face lit by it', keys: [K(R.akku, [head(KN, 1.25)], 'MS', -35, 2, 44, {push: 1.08})]},
  {name: 'bmsagt', why: 'the bald mayor: "Kevin. Drueck auf Aufnehmen."', keys: [K(R.bmsagt, [grp(KN, MN)], 'MS', 30, 4, 48, {push: 1.05})]},
  {name: 'druck', why: 'Kevin presses record (over the shoulder, the town + the power plant far away)', keys: [K(R.druck, [bx([KN[0], 1.3, KN[2]], [0.9, 1.2, 0.6])], 'MS', 165, 6, 50, {push: 1.04})]},
  {name: 'boom', why: 'the POWER PLANT explodes on the horizon', keys: [K(R.boom, [bx([PLANT[0] - 3, 26, PLANT[2] + 6], [24, 26, 12])], 'MS', 0, 6, 70)]},
  {name: 'kraftwerk', why: 'power back on: lights, confetti, the whole town dances - WELTREKORD', keys: [K(R.kraftwerk, [bx([0, 3.0, 9.0], [4.0, 3.0, 2.6])], 'MS', 0, 35, 60), K(beatT(115), [grp(KN, FRONT[2][1])], 'MS', 10, 6, 50, {arc: 6})]},
  {name: 'ende', why: 'Kevin may record now - he just warns first: everybody dives for cover', keys: [K(R.ende, [bx([0, 1.4, 12.6], [1.9, 1.4, 1.2])], 'MS', 10, 12, 64, {push: 1.03})]},
];
export const KICKS: Kick[] = [9.35, 12.85, 17.15, 46.75, 48.4].map((t) => ({t, a: 0.8, z: 0.06}));
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 9.35, a: 0.7}, {t: 12.85, a: 0.4}, {t: 17.15, a: 0.5}, {t: 46.75, a: 0.6}, {t: 48.4, a: 0.8}];
