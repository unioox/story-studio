// 09 solids: suburb houses + lamps. TP = where the truck parks for the encounter (near lane, faces +x; serving window on the kerb side).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'reich0', kind: 'CROP', why: 'top-down close-up of a lying face'}, {key: 'drone0', kind: 'CROP', why: 'aerial establishing over the town, no subject'}, {key: 'schliefen0', kind: 'CROP', why: 'aerial establishing over the night town, no subject'}];
