// 10 solids: suburb houses + lamps; the church.
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids([16, 17]), [55.5, 62.5, 0, 10, -10.5, 0.5, 'church'], [57.2, 60.8, 0, 19.4, -0.4, 3.2, 'tower']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'turm0', kind: 'OCCL', why: 'the framing box is the tower itself (centre inside the tower) - the nest on top is visible'}];
