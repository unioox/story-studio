// 12 solids: suburb houses + lamps; in the plaza shots lots 13/14 are the town hall (same as 11).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
import {DZ} from '../../engine/kits/suburb/layout';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids([13, 14], [2.5, 23.5]), [2.5, 19.5, 0, 9.5, 21.2 + DZ, 32.2 + DZ, 'rathaus'], [8.9, 13.1, 0, 3.0, 18.8 + DZ, 21.2 + DZ, 'portico']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
const RH = 'the town hall only stands in the plaza shots - this shot is on the street';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['baecker0', 'baecker5', 'baecker5~', 'baecker4~', 'baecker1', 'baecker2', 'baecker3'].flatMap((key) => [{key, kind: 'CAMIN', why: RH}, {key, kind: 'OCCL', why: RH}])
  .concat([{key: 'lachen1', kind: 'OCCL', why: 'the kids SIT ON the roof ridge of house -0N: the solid box of the house reaches 4.2 m above the walls, the real roof is lower'}]);
void RH;
