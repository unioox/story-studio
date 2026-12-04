// 07 solids: suburb houses + lamps (+ the church and the podium).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids(), [55.5, 62.5, 0, 10, -10.5, 0.5, 'church'], [57.4, 60.6, 0, 20, -0.4, 2.8, 'tower']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'drone0', kind: 'CROP', why: 'aerial establishing over the town'}, {key: 'millionen0', kind: 'CROP', why: 'aerial: the ant river'},
  {key: 'berge0', kind: 'CROP', why: 'landscape: the hills on the horizon'}, {key: 'riese0', kind: 'CROP', why: 'the giant rises behind the hills'}, {key: 'riese0', kind: 'OCCL', why: 'church tower at the frame edge, giant is above it'},
  {key: 'heim0', kind: 'CROP', why: 'the giant walks away behind the hills'}, {key: 'alle1', kind: 'CROP', why: 'aerial: food flying over the town'},
  {key: 'nichts0', kind: 'CROP', why: 'the giant searches the town (telephoto)'}, {key: 'torte1', kind: 'CROP', why: 'the cake flies off toward the horizon'}, {key: 'hugobm1', kind: 'CROP', why: 'final crane over the town'}];
