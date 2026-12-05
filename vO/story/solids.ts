// 08 solids: suburb houses + lamps, the stage, the fountain; the two rooms under the town.
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const ROOM_P: [number, number, number] = [0, 0, 9];
export const TP: [number, number, number] = [4, 0, 10.6];
export const SOLIDS: Box[] = [...suburbSolids(), [9.5, 12.5, 0, 0.5, 11.4, 13.6, 'stage'], [14.6, 18.2, 0, 0.6, 10.8, 14.4, 'fountain']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'lehrer0', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer1', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer1~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer2', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'lehrer2~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'schwester1', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'}, {key: 'schwester1~', kind: 'CAMIN', why: 'room under the town (y -50), camera looks in through the open wall'},
  {key: 'dieter0', kind: 'CAMIN', why: 'room under the town (y -50), camera inside the room'}, {key: 'edit30', kind: 'CAMIN', why: 'room under the town'}, {key: 'schwester0', kind: 'CAMIN', why: 'bathroom under the town'},
  {key: 'edit20', kind: 'OCCL', why: 'one frame of the orbit passes a lamp post'}, {key: 'edit20', kind: 'CAMIN', why: 'one frame of the orbit passes a lamp post'}, {key: 'edit40', kind: 'CAMIN', why: 'one orbit frame grazes a parked car'}, {key: 'edit40', kind: 'OCCL', why: 'one orbit frame'}, {key: 'edit50', kind: 'CAMIN', why: '2 orbit frames graze the low fountain rim'}, {key: 'edit50', kind: 'OCCL', why: '1 orbit frame'}];
