// 11 solids: suburb houses + lamps (plaza shots: lots 13/14 replaced by the town hall), the town hall; the giants are people (not solids).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids([13, 14], [2.5, 23.5]), [2.5, 19.5, 0, 9.5, 21.2, 32.2, 'rathaus'], [8.9, 13.1, 0, 3.0, 18.8, 21.2, 'portico']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
const RH = 'the town hall only stands in the plaza shots (fest .. ende) - this shot is on the street';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'lehrer0', kind: 'CAMIN', why: RH}, {key: 'lehrer1~', kind: 'CAMIN', why: RH}, {key: 'lehrer0', kind: 'OCCL', why: RH}];
