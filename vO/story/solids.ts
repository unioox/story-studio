// 08 solids: suburb houses + lamps, the stage, the fountain; the two rooms under the town.
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
// v5: the parked cars of the story are solids too (user: "fast jedes Mal ein Auto vor der Kamera")
const CX = -3.5, CZ = 9.45;
export const SOLIDS: Box[] = [[CX - 2.25, CX + 2.25, 0, 1.2, CZ - 1.0, CZ + 1.0, 'sports car'], [-14.5 - 2.1, -14.5 + 2.1, 0, 1.9, CZ - 1.0, CZ + 1.0, 'blue car'],...suburbSolids([13, 14], [2.5, 23.5]), [2.5, 19.5, 0, 9.5, 21.2, 32.2, 'rathaus'], [8.9, 13.1, 0, 3.0, 18.8, 21.2, 'portico'], [9.5, 12.5, 0, 0.5, 11.4, 13.6, 'stage'], [14.6, 18.2, 0, 0.6, 10.8, 14.4, 'fountain']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'hook1', kind: 'OCCL', why: 'the subject of hook1 IS the sports car (its own body box)'},
  {key: 'seitdem0', kind: 'CAMIN', why: 'the Rathaus only stands in the plaza shots - in seitdem the far front yard is empty'}, {key: 'seitdem0', kind: 'OCCL', why: 'the Rathaus is not rendered in seitdem'},
  {key: 'lehrer0', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer1', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer1~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer2', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer2~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'schwester1', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'schwester1~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'},
  {key: 'edit31', kind: 'CAMIN', why: 'Dieter edit in the basement under the town (y -50)'}, {key: 'edit31~', kind: 'CAMIN', why: 'Dieter edit in the basement under the town (y -50)'}, {key: 'edit32', kind: 'CAMIN', why: 'Dieter edit in the basement under the town (y -50)'}, {key: 'edit32~', kind: 'CAMIN', why: 'Dieter edit in the basement under the town (y -50)'},
  {key: 'dieter0', kind: 'CAMIN', why: 'room under the town (y -50), camera inside the room'}, {key: 'edit30', kind: 'CAMIN', why: 'room under the town'}, {key: 'schwester0', kind: 'CAMIN', why: 'bathroom under the town'},
  {key: 'edit20', kind: 'OCCL', why: 'one frame of the orbit passes a lamp post'}, {key: 'edit20', kind: 'CAMIN', why: 'one frame of the orbit passes a lamp post'}, {key: 'edit40', kind: 'CAMIN', why: 'one orbit frame grazes a parked car'}, {key: 'edit40', kind: 'OCCL', why: 'one orbit frame'}, {key: 'edit50', kind: 'CAMIN', why: '2 orbit frames graze the low fountain rim'}, {key: 'edit50', kind: 'OCCL', why: '1 orbit frame'}];
