// 12 Schluckauf: flat look by day, Roblox night from New Year's Eve on (plaza, fireworks); space shots stay night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const CUBE = true;
export const WIDE = true;   // 2026-12-07: the wide town (4-lane road, far half 7 m further out)
export const TOD: [number, Tod][] = [[0, 'rbxflat'], [R.silvester, 'rbxflatnight']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
