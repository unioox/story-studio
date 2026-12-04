// 07 subject check: for every shot, WHO/WHAT must be fully in frame (user: "die Sache oder Person muss ganz zu sehen sein").
// run: VIDEO=07_essen npx tsx --tsconfig src/videos/07_essen/tsconfig.json src/videos/07_essen/subjects.ts
import * as THREE from 'three';
import {camAt, applyCam, ASPECT} from '../../engine/camera/camera';
import {SHOT_REAL as R, END_REAL} from './timeline';
type V3 = [number, number, number];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const gy = (x: number, z: number) => { const cross = Math.abs(x - 68) < 6.2 || Math.abs(x + 68) < 6.2;
  if (!cross && ((z > 4.27 && z < 8.23) || (z > 16.77 && z < 20.73))) return 0.12; if (z <= 4.27 || z >= 20.73) return cross ? 0 : 0.08; return 0; };
/** a box around a thing: centre on the floor, half width, height */
const box = (p: V3, hw: number, h: number, hd = hw): V3[] => { const y0 = p[1] + gy(p[0], p[2]); const o: V3[] = [];
  for (const dx of [-hw, hw]) for (const dz of [-hd, hd]) for (const y of [y0, y0 + h]) o.push([p[0] + dx, y, p[2] + dz]); return o; };
const person = (p: V3) => box(p, 0.3, 1.95);
const at = (k: string) => R[k];
const KEV: V3 = [4.3, 0, 6.4], POOL: V3 = [37.4, 0, -3.2], POND: V3 = [-34.8, 0, 1.7], OMA: V3 = [-38.4, 0, 3.0], TUB: V3 = [-40.4, 0, 1.5], CELLAR: V3 = [43.0, 0, -6.6], GATE: V3 = [42.2, 0, 4.0];
/** shot -> what must be visible at time t (list of points) */
const S: Record<string, (t: number) => V3[]> = {
  wirft: () => person([3, 0, 6.6]),
  angerannt: (t) => box(L3([16, 0, 8.6], [4.2, 0, 7.0], sm((t - at('angerannt')) / 1.6)), 0.3, 0.5),
  keks: () => person([-25.2, 0, 6.0]),
  meersch: (t) => box(L3([-25.5, 0, 1.6], [-25.15, 0, 5.3], sm((t - at('meersch') - 0.1) / 1.0)), 0.25, 0.35),
  brezel: () => [...box([59, 0, -5], 3.5, 9.6, 5.5).filter((_, i) => i % 2 === 1), [59, 26.5, 1.4]],
  pinguin: (t) => box(L3([63.8, 0, 2.6], [58.4, 0, 5.9], sm((t - at('pinguin')) / 1.0)), 0.3, 1.05),
  baecker: (t) => box([-7 + 6.2 * (t - at('baecker')), 0, 10.6], 0.35, 1.2, 0.5),
  doener: () => person([-61.6, 0, 7.0]),
  kroko: (t) => box(L3([-79, 0, 5.2], [-63.2, 0, 6.6], sm((t - at('kroko')) / 1.2)), 0.6, 0.7, 1.3),
  oma: (t) => t < at('oma') + 1.0 ? person(OMA) : [],
  dienstag: () => box(POND, 1.5, 0.3),
  nilpferd: () => box([POND[0], -0.62, POND[2] + 0.1], 1.0, 1.9, 1.3),
  bm: () => box([23.6, 0, 6.0], 0.35, 2.3),
  wal: () => box(POOL, 2.6, 1.7, 1.6),
  kevin: () => person(KEV), arme: () => box([4.3, 1.0, 6.4], 0.45, 1.05),
  wurf: () => person(KEV), meter: () => [[4.4, 0.13, 6.4], [5.4, 0.13, 6.45]],
  gekommen: (t) => box(L3([6.9, 0, 6.55], [5.46, 0, 6.43], sm((t - at('gekommen') - 0.4) / 1.6)), 0.1, 0.2, 0.15),
  hugo: () => box([5.46, 0, 6.43], 0.12, 0.22),
  lachen: () => [...person(KEV), ...person([6.6, 0, 8.6]), ...person([2.0, 0, 9.0])],
  folgt: () => [...box([KEV[0], 0.9, KEV[2]], 0.4, 1.1), [KEV[0] + 0.3, 1.36 + 0.12 + 0.25, KEV[2]]],
  training: () => person(KEV), liege: () => box([KEV[0] + 0.3, 0, KEV[2]], 1.0, 0.8, 0.4),
  melonen: (t) => person([-6 + 4.6 * (t - at('melonen')), 0, 6.8]), pintragen: (t) => person([-2 + 4.0 * (t - at('pintragen')), 0, 6.8]),
  wettwerfen: () => [...person([8, 0, 6.1]), ...person([8, 0, 16.3])],
  riese: (t) => t > at('riese') + 0.8 ? box([330, 0, 14], 25, 96, 8) : [],
  nichts: () => box([230, 0, 14], 25, 96, 8).filter((p) => p[1] > 40),
  hungrig: () => [...person([27, 0, 6.8]), ...person([29.4, 0, 6.6])],
  walweg: (t) => box(L3(POOL, [30, 0, 12.5], sm((t - at('walweg')) / 1.4)), 1.3, 1.5, 1.3),
  keller: (t) => { const k = sm((t - at('keller')) / 1.0); return k > 0.9 ? box(CELLAR, 0.8, 0.5) : box(k < 0.45 ? L3([36, 0, 6.6], GATE, k / 0.45) : L3(GATE, CELLAR, (k - 0.45) / 0.55), 0.6, 0.7); },
  wanne: () => [...box(TUB, 0.6, 1.6, 1.0), ...person([-37.8, 0, 3.7])],
  nureiner: () => box([8, 0, 12.5], 0.15, 0.3), hugo2: () => box([8, 0, 12.5], 0.1, 0.32).filter((p) => p[2] > 12.5),
  kruemel: (t) => box([5.6 - (t - at('kruemel')) * 1.3, 0, 7.2], 0.5, 0.25), pommes: (t) => box([9.5 - (t - at('pommes')) * 1.43, 0.12, 7.4], 0.35, 0.7),
  erbsen: (t) => person([-2.4 + 9 * cl((t - at('erbsen')) / 3.4), 0, 6.0]),
  hugobm: (t) => t < at('hugobm') + 1.4 ? box([4, 1.27, 5.25], 0.2, 0.75) : [],
};
const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 1000);
const names = Object.entries(R).sort((a, b) => a[1] - b[1]);
let bad = 0;
for (let i = 0; i < names.length; i++) { const [n, a] = names[i], b = i + 1 < names.length ? names[i + 1][1] : END_REAL, f = S[n]; if (!f) continue;
  const rep: string[] = [];
  for (const u of [0.08, 0.3, 0.5, 0.7, 0.92]) { const t = a + (b - a) * u, pts = f(t); if (!pts.length) continue; applyCam(cam, camAt(t)); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    let out = 0, behind = 0, mx = 0; for (const p of pts) { const v = new THREE.Vector3(...p).project(cam); if (v.z > 1) { behind++; continue; } const e = Math.max(Math.abs(v.x), Math.abs(v.y)); if (e > 0.97) out++; mx = Math.max(mx, e); }
    if (out || behind) rep.push(`${(u * 100).toFixed(0)}%: ${out + behind}/${pts.length} raus (max ${mx.toFixed(2)})`); }
  if (rep.length) { bad++; console.log('X ' + n.padEnd(11) + rep.join(' | ')); } else console.log('ok ' + n); }
console.log(bad ? `\n${bad} Szenen mit Problemen` : '\nalle Hauptsachen ganz im Bild');
