// 11 Wer luegt, waechst: camera = flatcam grammar (cut ~1.5 s, walk-and-talk, frontal + centred, punch-ins, frog views for the giants).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {WALKTALK, FRONT, PUNCH, FROG, WIDE, OTS} from '../../engine/camera/flatcam';
import {SHOT_REAL as R} from './timeline';
import {gy, w, HOOK, T_HOOK, T_FART, BAKER, OMA_K, MAYOR, PAPA, SIS, TEACH, KWALK0, KST, MIR, BENCH, KFEST, OMA_F, KOMA, T_KGROW, T_KBIG, S_BAKER, S_OMA, S_MAYOR, S_PAPA, S_TEACH, S_SIS} from './set';
type V3 = [number, number, number];
export const PROPS: Props = {};
let nb = 0;
const bx = (c: V3, h: V3) => { const k = 'b' + nb++; PROPS[k] = [[c[0], c[1] + gy(c[0], c[2]), c[2]], h]; return 'prop:' + k; };
/** person box (scale s): feet .. head top */
const who = (p: V3, s = 1, hw = 0.8) => bx([p[0], 0.98 * s, p[2]], [hw * Math.max(1, s * 0.8), 0.98 * s, 0.6 * Math.max(1, s * 0.8)]);
const face = (p: V3, s = 1, y = 1.6) => bx([p[0], y * s, p[2]], [0.38 * s, 0.42 * s, 0.38 * s]);
const upper = (p: V3, s = 1) => bx([p[0], 1.35 * s, p[2]], [0.75 * s, 0.6 * s, 0.6 * s]);
const kx = (t: number) => -7 + Math.min(1.05 * Math.max(0, t - R.typ), 4.2);
const kwx = (t: number) => KWALK0[0] + 1.0 * Math.max(0, t - R.kevin);
const sx = (t: number) => -9.6 + Math.min(1.05 * Math.max(0, t - R.typ), 3.0);
export const TAKES: Take[] = [
  {name: 'hook', why: 'the rule in 1 s: a guy lies -> WUMMS, one metre taller (frontal -> frog view -> wide)', keys: [
    FRONT(0, upper(HOOK), 0, -3, 44, 1.06), FROG(T_HOOK + 0.03, who(HOOK, 1.55), 0, -16, 58), WIDE(w(7) - 0.1, bx([HOOK[0] + 0.6, 1.5, 6.6], [2.6, 1.6, 1.6]), 22, 6, 50)]},
  {name: 'typ', why: 'walk-and-talk: Kevin towards the camera, the tall guy behind him says "nicht gefurzt" -> grows again', keys: [
    ...WALKTALK(R.typ, w(19) - 0.1, bx([kx(R.typ) - 1.0, 1.4, 6.8], [1.8, 1.5, 1.2]), bx([kx(w(19)) - 1.0, 1.4, 6.8], [1.8, 1.5, 1.2]), 90, -5, 52),
    FRONT(w(19) - 0.1, upper([sx(w(19)), 0, 7.4], 1.55), 40, -4, 46, 1.05), FROG(T_FART + 0.03, who([sx(R.baecker), 0, 7.4], 2.1), 40, -18, 60)]},
  {name: 'baecker', why: 'frog view past the customer up to the 8 m baker, then his face', keys: [
    FROG(R.baecker, bx([BAKER[0], 2.4 * S_BAKER / 2, BAKER[2]], [1.8, 2.3 * S_BAKER / 2, 1.4]), 0, -10, 60), FRONT(w(28) - 0.12, face(BAKER, S_BAKER, 1.62), 0, 2, 46, 1.06)]},
  {name: 'oma', why: 'giant Oma knitting with street lamps (frog wide), then her face', keys: [
    FROG(R.oma, who(OMA_K, S_OMA, 0.7), 90, -14, 58), FRONT(w(37) - 0.12, face(OMA_K, S_OMA, 1.5), 90, 0, 44, 1.07)]},
  {name: 'bm', why: 'the mayor: from his shoes up into the clouds (one continuous crane)', keys: [
    K(R.bm, bx([MAYOR[0], 2.2, MAYOR[2]], [5, 2.2, 5]), 'MS', 90, 2, 60), K(R.bm + 0.05, face(MAYOR, S_MAYOR, 1.62), 'MS', 90, -4, 58, {move: 'dolly', lead: 0, dur: 2.6, ease: 'io'})]},
  {name: 'papa', why: 'Papa as tall as the house on his phone, then his face', keys: [
    WIDE(R.papa, bx([PAPA[0] + 0.6, 3.4, 3.0], [2.6, 3.4, 2.4]), 6, 4, 54), FRONT(w(51) - 0.12, face(PAPA, S_PAPA, 1.62), 0, 0, 46, 1.06)]},
  {name: 'schwester', why: 'sister holds the phone up, Kevin jumps (low)', keys: [
    FROG(R.schwester, bx([7.75, 2.2, 6.15], [1.9, 2.2, 1.0]), 8, -5, 54), FRONT(w(61), bx([SIS[0], 2.05 * S_SIS, SIS[2]], [0.6 * S_SIS, 0.55 * S_SIS, 0.5 * S_SIS]), 25, -12, 50, 1.05)]},
  {name: 'lehrer', why: 'teacher + giant TEST board, then his face', keys: [
    WIDE(R.lehrer, bx([TEACH[0] + 0.8, 3.4, TEACH[2] - 1.4], [2.8, 3.5, 2.4]), 180, 8, 60), FRONT(w(68) - 0.12, face(TEACH, S_TEACH, 1.58), 171, 0, 46, 1.06)]},
  {name: 'kevin', why: 'walk-and-talk: Kevin the smallest between the walking giants', keys: [
    ...WALKTALK(R.kevin, R.ehrlich, bx([kwx(R.kevin), 1.2, 6.4], [0.9, 1.25, 0.9]), bx([kwx(R.ehrlich), 1.2, 6.4], [0.9, 1.25, 0.9]), 90, -8, 56)]},
  {name: 'ehrlich', why: 'frontal, then punch-in on "kein einziges Mal"', keys: [FRONT(R.ehrlich, upper(KST), 0, -3, 46, 1.06), ...PUNCH(w(92), upper(KST), face(KST), 0)]},
  {name: 'folgt', why: 'folgt mir: frontal push, then close on "folgt mir"', keys: [FRONT(R.folgt, who(KST), 15, -3, 46, 1.08), FRONT(w(102) - 0.08, upper(KST), 0, -2, 44, 1.08)]},
  {name: 'huss1', why: 'huss training at the mirror: over the shoulder -> his mirror face -> side wide (penguin)', keys: [
    OTS(R.huss1, bx([MIR[0], 1.2, MIR[2]], [1.0, 1.25, 1.4]), 0, 24, 52), FRONT(w(108) - 0.05, upper([MIR[0], 0, MIR[2] - 1.0]), 32, 8, 46, 1.06),
    WIDE(w(111) - 0.08, bx([MIR[0], 1.2, MIR[2]], [0.8, 1.3, 1.7]), 90, 8, 50)]},
  {name: 'huss2', why: 'poker face close on the mirror image, he cracks up', keys: [FRONT(R.huss2, face([MIR[0], 0, MIR[2] - 1.0]), 30, 6, 44, 1.1)]},
  {name: 'huss3', why: 'crossed fingers behind his back (from above-behind), then the sweaty mirror face', keys: [
    K(R.huss3, bx([MIR[0], 1.05, MIR[2] + 1.3], [0.55, 0.55, 0.45]), 'MS', 0, 36, 46, {push: 1.06}), FRONT(w(120) - 0.05, face([MIR[0], 0, MIR[2] - 1.0]), 30, 6, 44, 1.08)]},
  {name: 'nichts', why: 'Kevin alone on the bench, the giants walk past behind him; then his sad face', keys: [
    WIDE(R.nichts, bx([BENCH[0], 2.6, 8.2], [3.2, 2.6, 3.6]), 25, 12, 54), FRONT(w(125) - 0.1, upper([BENCH[0], -0.45, BENCH[2] + 0.05]), 0, 0, 44, 1.06)]},
  {name: 'fest', why: 'town fair: frog view behind Kevin into the wall of giant legs -> high wide -> Kevin jumping', keys: [
    FROG(R.fest, bx([12.2, 2.8, 10.6], [1.8, 2.8, 2.0]), 180, -4, 68), WIDE(w(133) - 0.05, bx([12.2, 3.8, 11.0], [5.0, 3.9, 3.0]), 165, 42, 60)]},
  {name: 'frage', why: 'frog behind Kevin up to Oma bending down, then her face asking', keys: [
    FROG(R.frage, bx([16.3, 8.4, OMA_F[2]], [2.6, 2.6, 2.2]), -90, -24, 58), FRONT(w(147) - 0.1, bx([16.6, 8.7, OMA_F[2]], [1.5, 1.5, 1.5]), -90, 2, 46, 1.06)]},
  {name: 'antwort', why: 'Kevin frontal, punch-in on "schönste Oma", in the silence he GROWS (frog)', keys: [
    FRONT(R.antwort, upper(KOMA), 60, -2, 46, 1.05), ...PUNCH(w(160) - 0.05, upper(KOMA), face(KOMA), 60), FROG(w(163) + 0.45, who(KOMA, 1.8), 40, -10, 56)]},
  {name: 'lacht', why: 'both laugh (wide side by side), then Oma laughing', keys: [WIDE(R.lacht, bx([14.4, 4.4, 10.3], [3.4, 4.4, 2.0]), -125, 8, 64), FRONT(w(167) - 0.1, bx([16.9, 9.4, OMA_F[2]], [1.6, 1.6, 1.6]), -90, 2, 46, 1.05)]},
  {name: 'stolz', why: 'walk-and-talk: Kevin (bigger now) proud towards the camera', keys: [
    ...WALKTALK(R.stolz, R.ende, bx([KOMA[0] - 0.0, 1.5, KOMA[2]], [0.9, 1.55, 0.8]), bx([KOMA[0] - 1.5, 1.5, KOMA[2]], [0.9, 1.55, 0.8]), -90, -6, 52)]},
  {name: 'ende', why: '"mein bestes Video" -> WUMMS, he shoots up 5 m, the camera cranes up with him', keys: [
    FRONT(R.ende, upper([KOMA[0] - 1.5, 0, KOMA[2]], 1.55), -90, -3, 46, 1.05),
    K(T_KBIG + 0.05, bx([KOMA[0] - 1.5, 5.8, KOMA[2]], [3.2, 5.9, 2.8]), 'MS', -115, 12, 58, {move: 'dolly', lead: 0, dur: 1.6, ease: 'out'})]},
];
void S_MAYOR;
const POPT = [T_HOOK, T_FART, T_KGROW, T_KBIG];
export const KICKS: Kick[] = [...POPT.map((t) => ({t, a: 0.8, z: 0.06})), {t: w(39), a: 0.4, z: 0.03}, {t: w(92), a: 0.5, z: 0.04}, {t: w(160) - 0.05, a: 0.5, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = POPT.map((t) => ({t, a: 0.45}));
