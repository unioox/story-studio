// 12 Schluckauf: camera = the measured grammar of the 19 reference videos (2026-12-07): aerial OPENER down the main road, cut ~1.6 s,
// 42 % slow push, crash-in on every HICKS, frog views when people shoot up, ESTABLISH a new place from outside, FGCU face + prop.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {WALKTALK, FRONT, PUNCH, FROG, WIDE, OTS, OPENER, ESTABLISH, FGCU} from '../../engine/camera/flatcam';
import {SHOT_REAL as R} from './timeline';
import {gy, w, NB, RG, ROOF0, LECT, MAYOR, RROOF, SHOP, BAKER, BENCH, OMA, OPA, SPACE, KW0, KL, KT, BUD, KF, KP, FOUNT, BOWL, ROLL,
  T_NB, T_RG, T_BM, T_BK, T_OMA, T_MN, T_BUH, T_K} from './set';
type V3 = [number, number, number];
export const PROPS: Props = {};
let nb = 0;
const bx = (c: V3, h: V3, floor = true) => { const k = 'b' + nb++; PROPS[k] = [[c[0], c[1] + (floor ? gy(c[0], c[2]) : 0), c[2]], h]; return 'prop:' + k; };
const who = (p: V3, hw = 0.8) => bx([p[0], p[1] + 1.0, p[2]], [hw, 1.0, 0.6]);
const upper = (p: V3) => bx([p[0], p[1] + 1.4, p[2]], [0.7, 0.6, 0.55]);
const face = (p: V3) => bx([p[0], p[1] + 1.82, p[2]], [0.45, 0.45, 0.4]);
const KN: V3 = [KP[0], 0, KP[2]], KLECT: V3 = [LECT[0], 0, LECT[2] + 0.6];
/** space: Oma's / Kevin's orbit positions (same formulas as set.tsx) */
const omaS = (t: number): V3 => { const a = (t - w(62)) * 0.5; return [SPACE[0] + Math.cos(a) * 6, SPACE[1] + 1.5 * Math.sin(a * 2), SPACE[2] + Math.sin(a) * 6]; };
const kevS = (t: number): V3 => { const a = (t - T_K[3]) * 0.12; return [SPACE[0] + Math.cos(a) * 6, SPACE[1], SPACE[2] + Math.sin(a) * 6]; };
const kwx = (t: number) => KW0[0] + 1.0 * Math.max(0, t - R.kevin);
export const TAKES: Take[] = [
  {name: 'hook', why: 'OPENER: aerial down the main road, a man rockets out on "Hicks.", people float over the town; cut to the neighbour hopping on "ab."', keys: [
    ...OPENER(0, bx([6, 3, 12.5], [9, 3, 9]), bx([4, 2.2, 10], [3.5, 2.2, 3.5]), -70, 2.2), ...PUNCH(T_NB - 0.3, upper(NB), bx([NB[0], 2.3, NB[2]], [0.8, 1.2, 0.6]), 0, 0.3)]},
  {name: 'regel', why: 'the rule shown on three neighbours: 1x hop (front), 2x up on the roof (frog), 3x gone (frog up)', keys: [
    FRONT(R.regel, bx([-1.0, 1.4, 6.0], [2.8, 1.5, 0.6]), 0, 16, 50, 1.08), FROG(w(14) - 0.05, bx([RG[1][0], 4.6, 1.5], [1.4, 4.6, 4.6]), 20, -18, 60),
    FRONT(w(17) - 0.08, upper(RG[2]), 0, 10, 46, 1.06), FROG(T_RG[5] + 0.02, bx([RG[2][0], 4.5, RG[2][2] - 2], [2.5, 4.5, 3.0]), 0, -8, 62)]},
  {name: 'bm', why: 'ESTABLISH the town hall + reception, mayor with the Sekt glass, crash-in on Hicks, frog up to the roof, wide on the roof', keys: [
    ESTABLISH(R.bm, bx([11, 3.4, 18.5], [5, 3.4, 2.5]), 180, 24), FGCU(w(23) - 0.1, bx([MAYOR[0], 1.55, MAYOR[2]], [0.55, 0.55, 0.5]), 180),
    ...PUNCH(w(25), upper(MAYOR), face(MAYOR), 180), FROG(T_BM[0] - 0.03, bx([11, 3.6, 18.0], [1.8, 3.6, 2.0]), 180, -10, 60), FROG(T_BM[1] - 0.02, bx([11, 5.2, 19.6], [1.6, 5.2, 2.6]), 180, -18, 62),
    WIDE(w(28) - 0.1, bx([RROOF[0], RROOF[1] + 1.1, RROOF[2]], [1.0, 1.1, 0.8], false), 180, 26, 46)]},
  {name: 'baecker', why: 'ESTABLISH the bakery, the baker stuffing bread (face + bread), crash-in on hicks, frog up, rolls as shooting stars + kid with basket', keys: [
    ESTABLISH(R.baecker, bx([SHOP[0], 3.0, SHOP[2] - 1.0], [4.2, 3.0, 2.0]), 0, 6), FGCU(w(37) - 0.1, bx([BAKER[0], 1.55, BAKER[2]], [0.55, 0.5, 0.5]), 6),
    ...PUNCH(w(41), upper(BAKER), face(BAKER), 6), FROG(T_BK[0] - 0.03, bx([BAKER[0], 3.5, BAKER[2]], [2.0, 3.5, 1.5]), 0, -8, 60),
    WIDE(w(45) - 0.1, bx([11, 4.0, 6.0], [4, 4.0, 2]), 0, 14, 60)]},
  {name: 'oma', why: 'Oma + Opa on the bench (establish), Opa tells the joke, Oma laughs -> hicks -> frog up -> she orbits the Earth', keys: [
    WIDE(R.oma, bx([BENCH[0], 1.1, BENCH[2] + 0.3], [2.4, 1.2, 1.0]), 8, 8, 52), FRONT(w(57) - 0.1, bx([OPA[0], 1.1, OPA[2]], [0.55, 0.55, 0.5]), 22, 2, 44, 1.07),
    FRONT(w(61) - 0.1, bx([OMA[0], 1.1, OMA[2]], [0.55, 0.6, 0.5]), -12, 2, 44, 1.07), FROG(T_OMA[2] + 0.05, bx([OMA[0], 5, OMA[2]], [1.2, 5, 1.0]), 0, -16, 62),
    K(w(62) - 0.1, bx([omaS(24.3)[0], omaS(24.3)[1] + 1.1, omaS(24.3)[2]], [1.1, 1.2, 1.1], false), 'MS', -150, 6, 50, {track: 0, smooth: 0, move: 'cut'})]},
  {name: 'kevin', why: 'walk-and-talk: Kevin towards the camera, the town hops around him', keys: [
    ...WALKTALK(R.kevin, R.lachen, bx([kwx(R.kevin), 1.2, 6.2], [0.9, 1.25, 0.9]), bx([kwx(R.lachen), 1.2, 6.2], [0.9, 1.25, 0.9]), 90, 3, 54),
    ...PUNCH(w(76) - 0.05, upper([kwx(w(76)), 0, 6.2]), face([kwx(w(76)) + 0.1, 0, 6.2]), 90)]},
  {name: 'lachen', why: 'over Kevin\'s shoulder up to the kids on the roof, the kids from below, Kevin small from above', keys: [
    OTS(R.lachen, bx([-0.4, 5.0, 1.8], [2.2, 4.8, 5.0]), -17, 10, 60), FRONT(w(81) - 0.1, bx([ROOF0[0] - 0.6, ROOF0[1] + 1.25, ROOF0[2] + 0.4], [1.8, 0.75, 0.5], false), 8, 16, 46, 1.04),
    K(w(85) - 0.1, upper(KL), 'MS', 125, 30, 48, {push: 1.06, move: 'cut'})]},
  {name: 'huss1', why: 'training: wide with the sign + buddy, crash-in on HUSS, Kevin with the cola bottle (face + prop)', keys: [
    WIDE(R.huss1, bx([KT[0] + 0.2, 1.2, KT[2]], [2.4, 1.3, 1.0]), 17, 12, 52), ...PUNCH(w(91) - 0.02, upper(KT), face(KT), 17), FGCU(w(94) - 0.1, bx([KT[0], 1.6, KT[2]], [0.55, 0.55, 0.5]), 17)]},
  {name: 'huss2', why: 'upside down on the bar (wide), then close', keys: [
    WIDE(R.huss2, bx([KT[0], 1.6, KT[2]], [1.2, 1.6, 0.8]), 17, 4, 52), FRONT(w(100) - 0.1, bx([KT[0], 0.95, KT[2]], [0.6, 0.6, 0.5]), 17, 0, 44, 1.06)]},
  {name: 'huss3', why: 'onion: face + onion, crash-in on the tears, wide with the buddy and his umbrella', keys: [
    FGCU(R.huss3, bx([KT[0], 1.6, KT[2]], [0.55, 0.55, 0.5]), 17), ...PUNCH(w(106) - 0.05, upper(KT), face(KT), 17), WIDE(w(107) - 0.05, bx([(KT[0] + BUD[0]) / 2, 1.3, KT[2]], [2.0, 1.4, 1.0]), 10, 6, 52)]},
  {name: 'folgt', why: 'frontal push, punch-in on "Folgt mir"', keys: [FRONT(R.folgt, who(KF), -12, -3, 48, 1.08), ...PUNCH(w(116) - 0.05, upper(KF), face(KF), 5)]},
  {name: 'silvester', why: 'AERIAL down onto the night plaza (fireworks), crowd with Sekt, Kevin with his juice in front of them', keys: [
    K(R.silvester, bx([12, 3, 14], [10, 3, 6]), 'MS', 180, 44, 62), K(R.silvester + 0.04, bx([11, 1.5, 14.0], [3.6, 1.6, 2.2]), 'MS', 205, 24, 58, {move: 'dolly', lead: 0, dur: 1.4, ease: 'io'}),
    FRONT(w(123) - 0.1, bx([KN[0], 1.3, KN[2] + 0.8], [1.6, 1.3, 1.4]), 170, 3, 50, 1.06)]},
  {name: 'mitternacht', why: 'midnight: crowd, crash-in on the first hicks, frog: everybody shoots up, Kevin alone (high top shot)', keys: [
    WIDE(R.mitternacht, bx([11, 1.4, 14.6], [3.6, 1.5, 1.8]), 205, 24, 58), ...PUNCH(w(130) - 0.02, upper(KN), face(KN), 172), WIDE(T_MN[0] - 0.03, bx([11, 2.2, 14.6], [3.6, 2.2, 1.8]), 218, 10, 58),
    FROG(T_MN[2] + 0.02, bx([11, 6, 14.5], [4, 6, 2]), 200, -8, 66), FRONT(w(134) - 0.05, upper(KN), 172, -2, 46, 1.06), WIDE(w(136) - 0.05, bx([KN[0], 1.0, KN[2]], [3.5, 1.0, 3.5]), 180, 62, 56)]},
  {name: 'idee', why: 'from behind Kevin up to the floating town, then his face + the idea', keys: [
    FROG(R.idee, bx([11, 8, 13.0], [3.5, 8, 2.5]), 172, -20, 72), ...PUNCH(w(148) - 0.05, upper(KN), face(KN), 172)]},
  {name: 'buh', why: 'Kevin grabs the megaphone (front), slow push, BUH! crash-in + kick, frog up to the shocked floaters', keys: [
    FRONT(R.buh, upper(KLECT), 180, -2, 48, 1.06), FGCU(w(157) - 0.05, bx([KLECT[0], 1.6, KLECT[2] - 0.2], [0.6, 0.5, 0.6]), 180, 2, 42),
    ...PUNCH(T_BUH - 0.02, upper(KLECT), face(KLECT), 180, 0.22), FROG(T_BUH + 0.9, bx([11, 14, 15], [6, 14, 4]), 180, -40, 66)]},
  {name: 'landen', why: 'the landings pay off: fountain / dough / rollator (each a wide, cut on the word)', keys: [
    WIDE(R.landen, bx([FOUNT[0], 2.0, FOUNT[2]], [2.2, 2.0, 2.2]), 210, 6, 54), WIDE(w(167) - 0.1, bx([BOWL[0], 1.6, BOWL[2]], [1.8, 1.6, 1.6]), 160, 8, 52),
    WIDE(w(172) - 0.1, bx([ROLL[0], 1.4, ROLL[2]], [1.6, 1.4, 1.4]), 200, 8, 52), FRONT(w(176) - 0.1, bx([ROLL[0], 1.1, ROLL[2]], [0.6, 0.6, 0.6]), 200, 4, 44, 1.06)]},
  {name: 'danke', why: 'the town lifts Kevin up (wide, confetti), frog under him', keys: [
    WIDE(R.danke, bx([KN[0], 2.0, KN[2]], [2.4, 2.1, 2.0]), 180, 6, 54), FROG(w(181) - 0.08, bx([KN[0], 2.9, KN[2]], [0.9, 1.0, 0.8]), 180, -26, 56)]},
  {name: 'sekt', why: 'Oma hands Kevin a glass: wide of both, then Kevin face + glass', keys: [
    K(R.sekt, bx([KN[0] + 0.65, 1.25, KN[2] - 0.3], [1.1, 1.0, 0.8]), 'MS', 150, 6, 48, {push: 1.06}), FGCU(w(191) - 0.1, bx([KN[0], 1.5, KN[2]], [0.55, 0.55, 0.5]), 151)]},
  {name: 'schluck', why: 'first sip (face + glass), crash-in on HICKS, frog: up to the roof, then gone', keys: [
    FGCU(R.schluck, bx([KN[0], 1.5, KN[2]], [0.55, 0.55, 0.5]), 151), ...PUNCH(T_K[0] - 0.02, upper(KN), face(KN), 151), FROG(T_K[1] - 0.02, bx([11, 5.5, 17.2], [2.2, 5.5, 5]), 160, -10, 64),
    FROG(T_K[2] + 0.02, bx([RROOF[0], RROOF[1] + 6, RROOF[2]], [1.5, 6, 1.5], false), 180, -30, 62),
    K(T_K[3] - 0.03, bx([kevS(72)[0], kevS(72)[1] - 1.2, kevS(72)[2]], [1.1, 1.8, 1.1], false), 'MS', 60, 6, 52, {track: 0, smooth: 0, move: 'cut'})]},
  {name: 'ende', why: 'Kevin next to Oma in orbit, slow drift; he says nobody dares to scare him', keys: [
    K(R.ende, bx([kevS(73)[0] + 0.6, kevS(73)[1] + 1.2, kevS(73)[2] + 0.6], [1.8, 1.3, 1.8], false), 'MS', 60, 6, 50, {push: 1.06, move: 'cut'}), FRONT(w(204) - 0.1, bx([kevS(74.5)[0], kevS(74.5)[1] + 1.5, kevS(74.5)[2]], [0.7, 0.7, 0.6], false), 60, 2, 46, 1.06)]},
];
void BAKER; void ROOF0; void OMA;
export const KICKS: Kick[] = [{t: T_FLY0(), a: 0.5, z: 0.03}, {t: T_NB, a: 0.6, z: 0.05}, {t: T_BUH, a: 1.0, z: 0.08}, ...T_K.slice(0, 3).map((t) => ({t, a: 0.5, z: 0.04})), {t: T_BM[0], a: 0.4, z: 0.03}, {t: T_BK[0], a: 0.4, z: 0.03}, {t: T_MN[0], a: 0.5, z: 0.04}];
function T_FLY0() { return w(0); }
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T_BUH, a: 0.5}, {t: T_MN[2], a: 0.35}];
