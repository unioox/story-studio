// 09 solids: suburb houses + lamps.
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'mond0', kind: 'CROP', why: 'the moon is ~110 m away - the checker camera only sees 80 m (render far plane = 1000)'},
  {key: 'boom0', kind: 'CROP', why: 'the power plant on the horizon is ~280 m away - checker far plane 80 m'}];
