// 06 Schlafen: sunny day street, day room, night street, night room, morning, day room, night street (4 o'clock).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'rbxair'], [1.9, 'rbxday'], [2.401, 'rbxdayin'], [4.888, 'rbxday'], [12.822, 'rbxnight'], [20.542, 'rbxkitchen'], [23.277, 'rbxday'], [29.031, 'rbxdayin'], [30.535, 'rbxnight']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
