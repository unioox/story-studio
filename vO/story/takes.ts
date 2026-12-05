// 08 Aura: aura edits = full 360 orbit + low angle + flash + kick on the bass drop (slow motion is in the set). Normal shots: worm-eye / push / arc.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, DROPS} from './timeline';
export const PROPS: Props = {};
const ORBIT = (at: number, pos: string, az: number) => K(at, [pos], 'MS', az, -10, 44, {arc: 360, ease: 'io', smooth: 1});
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: the coolest guy in town, close, low, his aura number glowing', keys: [K(R.hook, ['pos:2.2,1.55,6.4,0.55'], 'MS', 20, -12, 42, {push: 1.1, arc: 12})]},
  {name: 'eis', why: 'his popsicle falls off - he keeps licking the stick', keys: [K(R.eis, ['pos:2.2,1.4,6.4,0.8'], 'MS', 25, -6, 44, {push: 1.08, arc: -14})]},
  {name: 'plus500', why: '+500', keys: [K(R.plus500, ['pos:2.2,1.9,6.4,0.7'], 'MS', 5, -4, 42, {push: 1.1})]},
  {name: 'edit1', why: 'AURA EDIT 1', keys: [ORBIT(R.edit1, 'pos:2.2,1.5,6.4,0.75', 20)]},
  {name: 'baecker', why: 'the baker throws rolls into the bag without looking', keys: [K(R.baecker, ['pos:8.7,1.2,5.4,1.4'], 'FS', 20, 4, 46, {push: 1.06, arc: 12})]},
  {name: 'oma', why: 'Oma parks her rollator backwards, one hand', keys: [K(R.oma, ['pos:-11.2,1.0,5.2,1.6'], 'FS', 25, 6, 46, {push: 1.06, arc: -10})]},
  {name: 'edit2', why: 'AURA EDIT 2: Oma', keys: [K(R.edit2, ['pos:-11.9,1.3,5.2,0.62'], 'MS', 30, -10, 44, {arc: 360, ease: 'io', smooth: 1})]},
  {name: 'lehrer', why: 'the teacher says TEST and smiles - the whole class minus 200', keys: [K(R.lehrer, ['pos:16,1.3,6.2,1.8'], 'FS', 40, 6, 48, {push: 1.05, arc: 10})]},
  {name: 'dieter', why: 'Dieter: sunglasses, at night, in the basement', keys: [K(R.dieter, ['pos:0,-48.6,-0.4,0.55'], 'MS', 10, -4, 50, {push: 1.08})]},
  {name: 'edit3', why: 'AURA EDIT 3: Dieter (small orbit inside the room)', keys: [K(R.edit3, ['pos:0,-48.7,-0.4,0.5'], 'MS', 10, -6, 50, {arc: 330, ease: 'io', smooth: 1})]},
  {name: 'schwester', why: 'sister nods at her mirror image', keys: [K(R.schwester, ['pos:30,-48.5,-1.0,0.55'], 'MS', 70, 2, 50, {push: 1.06})]},
  {name: 'post', why: 'postman throws a parcel over his shoulder through the window', keys: [K(R.post, ['pos:24.2,1.8,3.0,3.2'], 'WS', 25, 8, 50, {push: 1.04})]},
  {name: 'hund', why: "the mayor's dog has more aura than Kevin", keys: [K(R.hund, ['pos:6.8,1.2,6.5,1.6'], 'FS', 10, 2, 46, {push: 1.06})]},
  {name: 'kevin', why: 'Kevin: minus 3000', keys: [K(R.kevin, ['pos:4.4,1.3,6.4,0.7'], 'MS', 30, -6, 42, {push: 1.08, arc: -10})]},
  {name: 'stolper', why: 'trips over his shoelace - slow motion - everybody laughs', keys: [K(R.stolper, ['pos:2.6,0.9,6.6,1.6'], 'FS', 20, 6, 46, {}), K(R.stolper + 0.05, ['pos:3.4,0.8,6.6,1.6'], 'FS', 15, 8, 46, {move: 'dolly', lead: 0, dur: 2.0})]},
  {name: 'folgt', why: 'folgt mir', keys: [K(R.folgt, ['pos:4.3,1.4,6.4,0.6'], 'MS', -8, -6, 42, {push: 1.1})]},
  {name: 'training', why: 'huss: cool face training', keys: [K(R.training, ['pos:4.3,1.6,6.4,0.45'], 'CU', 10, -2, 40, {push: 1.08})]},
  {name: 'wand', why: 'leaning on the freshly painted wall', keys: [K(R.wand, ['pos:-5.6,1.2,5.4,1.4'], 'FS', 30, 4, 46, {push: 1.05, arc: 10})]},
  {name: 'wettbewerb', why: 'the aura contest, the mayor on stage', keys: [K(R.wettbewerb, ['pos:11,1.8,12.5,3.2'], 'WS', 60, 10, 50, {push: 1.05, arc: 14})]},
  {name: 'edit4', why: 'AURA EDIT 4: the mayor 99,999', keys: [K(R.edit4, ['pos:11,2.0,12.5,0.7'], 'MS', 60, -8, 44, {arc: 360, ease: 'io', smooth: 1})]},
  {name: 'ballon', why: 'a little girl lets go of her balloon', keys: [K(R.ballon, ['pos:18.8,1.8,9.4,1.3'], 'MS', 25, -4, 46, {push: 1.04})]},
  {name: 'weg', why: 'everybody looks away - too cool to help', keys: [K(R.weg, ['pos:11,1.2,12.5,2.5'], 'FS', 20, 10, 50, {arc: -10})]},
  {name: 'renn', why: 'Kevin runs and climbs the lamp', keys: [K(R.renn, ['pos:12,1.2,10.6,2.4'], 'WS', 30, 6, 48, {}), K(R.renn + 1.0, ['pos:19.6,2.4,8.4,1.6'], 'FS', 40, -8, 48, {move: 'dolly', lead: 0, dur: 1.2})]},
  {name: 'brunnen', why: 'he falls into the fountain', keys: [K(R.brunnen, ['pos:18,1.6,10.8,2.8'], 'WS', 40, 8, 50, {})]},
  {name: 'gibt', why: 'he gives her the balloon, she laughs', keys: [K(R.gibt, ['pos:15.2,1.3,9.0,1.4'], 'FS', 180, 4, 46, {push: 1.06})]},
  {name: 'unendlich', why: 'his aura: infinite', keys: [K(R.unendlich, ['pos:14.6,1.6,9.0,0.7'], 'MS', 190, -10, 44, {push: 1.1})]},
  {name: 'edit5', why: 'AURA EDIT 5 (big): Kevin infinite', keys: [K(R.edit5, ['pos:14.6,1.5,9.0,0.62'], 'MS', 190, -12, 44, {arc: 360, ease: 'io', smooth: 1})]},
  {name: 'seitdem', why: 'since then everybody helps everybody', keys: [K(R.seitdem, ['pos:3,1.8,11.5,2.6'], 'FS', 10, 6, 50, {arc: 8})]},
  {name: 'oma2', why: 'Oma carries the bus across the street', keys: [K(R.oma2, ['pos:2.5,1.8,11.5,2.8'], 'FS', 20, -4, 50, {push: 1.05})]},
  {name: 'bm2', why: 'the mayor holds the door - for six hours', keys: [K(R.bm2, ['pos:10.8,1.2,5.4,1.6'], 'FS', 20, 4, 46, {push: 1.06})]},
  {name: 'nies', why: 'Kevin sneezes: minus infinite', keys: [K(R.nies, ['pos:4.3,1.5,6.4,0.55'], 'MS', 0, -4, 42, {push: 1.1})]},
];
export const KICKS: Kick[] = DROPS.map((t, i) => ({t, a: i === 4 ? 1.0 : 0.8, z: 0.07}));
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = DROPS.map((t, i) => ({t, a: i === 4 ? 0.85 : 0.6}));
