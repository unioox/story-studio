// 06 Schlafen kostet Geld: camera = moves measured on the German Huss shorts (drone, worm-eye, bird-eye, push-ins, crane, punch).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'drone', why: 'HOOK: one long flight - high over the whole town, swooping down the street onto the sign', keys: [
    K(R.drone, ['pos:-10,3,12.5,16'], 'EWS', -84.5, 20, 52, {}),
    K(R.drone + 0.02, ['pos:4,1.6,12.5,2.6'], 'WS', -85.5, 9, 48, {move: 'dolly', lead: 0.0, dur: 1.85})]},
  {name: 'sign', why: 'the rule is a sign in the world: worm-eye push-in', keys: [K(R.sign, ['pos:0,2.4,5.0,1.0'], 'MS', 12, -12, 46, {push: 1.12})]},
  {name: 'mayorbed', why: 'the mayor asleep under a gold blanket', keys: [K(R.mayorbed, ['pos:-0.6,0.85,8.0,0.55'], 'MS', 70, 52, 62, {push: 1.06, arc: 6})]},
  {name: 'reich', why: 'close on his sleeping face', keys: [K(R.reich, ['pos:-0.8,0.9,8.0,0.42'], 'CU', 90, 62, 50, {push: 1.14, arc: 8})]},
  {name: 'baker', why: 'worm-eye: the baker shuffles by, never sleeps', keys: [K(R.baker, ['pos:-3.0,1.1,6.4,0.75'], 'MS', 50, -5, 44, {push: 1.1, arc: 14})]},
  {name: 'augen', why: 'close-up: eye bags', keys: [K(R.augen, ['pos:-3.0,1.75,6.4,0.32'], 'CU', 80, 2, 42, {push: 1.12})]},
  {name: 'oma', why: 'Oma asleep while knitting', keys: [K(R.oma, ['pos:-12,0.8,5.3,0.75'], 'MS', 18, 8, 44, {push: 1.04})]},
  {name: 'halb', why: 'only counts half', keys: [K(R.halb, ['pos:-12,1.25,5.3,0.32'], 'CU', -10, 6, 42, {push: 1.05})]},
  {name: 'kevin', why: 'Kevin walks toward us and talks', keys: [K(R.kevin, ['pos:4.6,0.95,6.4,0.7'], 'MS', 65, -6, 42, {push: 1.08, arc: 12})]},
  {name: 'null', why: 'NULL Euro: push in on Kevin', keys: [K(R.null, ['pos:4.7,1.38,6.4,0.34'], 'CU', 85, 4, 40, {push: 1.16})]},
  {name: 'wach', why: 'crane up to bird-eye', keys: [K(R.wach, ['pos:4.7,0.95,6.4,0.6'], 'MS', 40, 12, 42, {}), K(R.wach + 0.3, ['pos:4.7,0.6,6.6,2.2'], 'WS', 30, 55, 44, {move: 'dolly', lead: 0.0, dur: 1.4})]},
  {name: 'folgt', why: 'night: Kevin talks to us, beckons', keys: [K(R.folgt, ['pos:4.7,1.15,6.4,0.62'], 'MS', -10, -9, 44, {push: 1.12, arc: 16})]},
  {name: 'folgt2', why: 'folgt mir: close, grin', keys: [K(R.folgt2, ['pos:4.7,1.4,6.4,0.32'], 'CU', -8, 3, 40, {push: 1.08})]},
  {name: 'schliefen', why: 'drone over the sleeping town at night', keys: [K(R.schliefen, ['pos:-40,1,10,12'], 'EWS', -95, 45, 50, {}), K(R.schliefen + 0.05, ['pos:-10,1,9,5'], 'WS', -75, 26, 48, {move: 'dolly', lead: 0.0, dur: 1.25})]},
  {name: 'huss1', why: 'HUSS: Kevin sprints with the papers, low tracking', keys: [K(R.huss1, ['pos:-5.2,0.9,6.6,0.8'], 'FS', 70, 6, 44, {}), K(R.huss1 + 0.05, ['pos:-2.3,0.9,6.6,0.8'], 'FS', 70, 6, 44, {move: 'dolly', lead: 0.0, dur: 0.8})]},
  {name: 'zeitung', why: 'papers fly onto the porches', keys: [K(R.zeitung, ['pos:-1.5,1.0,6.2,1.6'], 'WS', 40, 18, 46, {}), K(R.zeitung + 0.05, ['pos:3.0,1.0,6.0,1.6'], 'WS', 30, 18, 46, {move: 'dolly', lead: 0.0, dur: 1.1})]},
  {name: 'katze', why: 'worm-eye: Kevin on the ladder reaches for the cat on the roof', keys: [K(R.katze, ['pos:-19.6,2.0,3.4,0.95'], 'MS', 28, 8, 48, {push: 1.08})]},
  {name: 'katze2', why: 'saved: Kevin holds the cat', keys: [K(R.katze2, ['pos:-18.5,1.1,4.6,0.55'], 'MS', 10, 4, 42, {push: 1.08})]},
  {name: 'wecker', why: 'in the mayor bedroom at night Kevin fixes the alarm clock', keys: [K(R.wecker, ['pos:1.5,1.0,8.3,0.6'], 'MS', -35, 14, 54, {push: 1.06})]},
  {name: 'wecker2', why: 'close on the clock in his hands', keys: [K(R.wecker2, ['pos:1.6,1.05,8.55,0.3'], 'CU', 15, 18, 46, {push: 1.08})]},
  {name: 'rechnung', why: 'morning: the mayor reads the sleep bill', keys: [K(R.rechnung, ['pos:2,1.5,6.4,0.75'], 'MS', 25, -14, 46, {push: 1.1, arc: -14})]},
  {name: 'zahlen', why: 'his shocked face', keys: [K(R.zahlen, ['pos:2,1.95,6.4,0.32'], 'CU', -10, 4, 40, {push: 1.08})]},
  {name: 'zweitausend', why: 'the bill: 2.000 EUR', keys: [K(R.zweitausend, ['pos:2,1.34,6.88,0.36'], 'CU', 0, 2, 40, {push: 1.14})]},
  {name: 'undich', why: 'und ich? Kevin grins', keys: [K(R.undich, ['pos:4.7,1.38,6.4,0.34'], 'CU', 20, 4, 40, {push: 1.12, arc: -10})]},
  {name: 'reichste', why: 'Kevin on a mountain of coins, crane up', keys: [K(R.reichste, ['pos:0,2.1,6.2,0.85'], 'MS', 10, -16, 48, {}), K(R.reichste + 0.35, ['pos:0,1.3,6.2,2.0'], 'WS', 15, 32, 46, {move: 'dolly', lead: 0.0, dur: 1.1})]},
  {name: 'schlafe', why: 'now Kevin sleeps twelve hours', keys: [K(R.schlafe, ['pos:-2.1,0.85,7.43,0.5'], 'CU', 30, 55, 45, {push: 1.08})]},
  {name: 'paper', why: 'four in the morning: the mayor delivers papers', keys: [K(R.paper, ['pos:-2.6,1.1,6.6,0.75'], 'MS', 70, 4, 44, {}), K(R.paper + 0.05, ['pos:-0.6,1.1,6.6,0.75'], 'MS', 70, 4, 44, {move: 'dolly', lead: 0.0, dur: 2.2})]},
  {name: 'endhuss', why: 'HUSS HUSS HUSS: he throws, then the camera rises over the whole sleeping town', keys: [
    K(R.endhuss, ['pos:-0.4,1.6,6.6,0.6'], 'MS', 60, 4, 40, {}),
    K(R.endhuss + 0.6, ['pos:0,1,9,9'], 'EWS', 40, 50, 50, {move: 'dolly', lead: 0.0, dur: 1.2})]},
];
export const KICKS: Kick[] = [{t: 10.98, a: 0.6, z: 0.06}, {t: 25.78, a: 0.6, z: 0.06}, {t: 16.5, a: 0.4, z: 0.04}, {t: 18.54, a: 0.4, z: 0.04}, {t: 20.54, a: 0.4, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
