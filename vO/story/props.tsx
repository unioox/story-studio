// 08 AURA: props - aura number over the head, popsicle, rollator, chalkboard, rooms (basement, bathroom), parcel, dog, fresh-paint wall,
// fountain, bus, balloon, sunglasses, toothbrush. Toy look like the town.
import React from 'react';
import * as THREE from 'three';
type V3 = [number, number, number];
const M: React.FC<{c: string; r?: number; m?: number; e?: string; ei?: number; t?: number}> = ({c, r = 0.7, m = 0, e, ei = 0, t}) => <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? '#000000'} emissiveIntensity={ei} transparent={t !== undefined} opacity={t ?? 1} />;
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; rough?: number; e?: string; ei?: number}> = ({p, s, c, r = [0, 0, 0], rough, e, ei}) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><M c={c} r={rough} e={e} ei={ei} /></mesh>;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const canvasTex = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

/** the aura score floating over a head: gold for +, red for -, pops in at t0 (and pulses during an edit) */
export const AuraTag: React.FC<{p: V3; text: string; t: number; t0?: number; big?: boolean}> = ({p, text, t, t0 = -1, big}) => {
  const neg = text.startsWith('-') || text.startsWith('−');
  const tex = React.useMemo(() => canvasTex(512, 160, (g) => {
    g.font = '900 104px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = neg ? '#ff2030' : '#ffd21f'; g.shadowBlur = 26; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText(text, 256, 84);
    g.fillStyle = neg ? '#ff4a4a' : '#ffd21f'; g.fillText(text, 256, 84); g.shadowBlur = 0; g.fillText(text, 256, 84); }), [text, neg]);
  const u = t0 < 0 ? 1 : cl((t - t0) / 0.25), pop = u < 1 ? 0.3 + 0.7 * u + 0.25 * Math.sin(u * Math.PI) : 1, k = (big ? 1.7 : 1) * pop * (1 + 0.04 * Math.sin(t * 6));
  if (t0 >= 0 && t < t0) return null;
  return <sprite position={[p[0], p[1] + 0.12 * Math.sin(t * 2.4), p[2]]} scale={[1.6 * k, 0.5 * k, 1]}><spriteMaterial map={tex} transparent depthTest={false} /></sprite>;
};
/** popsicle (Eis am Stiel); fell = the ice part is gone (only the stick stays) */
export const Popsicle: React.FC<{p: V3; r?: V3; fell?: boolean; s?: number}> = ({p, r = [0, 0, 0], fell, s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B p={[0, -0.06, 0]} s={[0.025, 0.14, 0.012]} c="#e8c890" />
  {!fell && <><mesh position={[0, 0.07, 0]} castShadow><boxGeometry args={[0.075, 0.15, 0.03]} /><M c="#ff6fa8" r={0.35} /></mesh><mesh position={[0, 0.135, 0]}><boxGeometry args={[0.077, 0.03, 0.032]} /><M c="#7a4a2a" r={0.4} /></mesh></>}
</group>);
export const IceBlob: React.FC<{p: V3}> = ({p}) => (<group position={p}><mesh scale={[0.12, 0.02, 0.09]}><sphereGeometry args={[1, 14, 8]} /><M c="#ff8ab8" r={0.25} /></mesh><B p={[0.02, 0.025, 0]} s={[0.07, 0.04, 0.03]} c="#ff6fa8" r={[0, 0.4, 1.4]} /></group>);
export const Rollator: React.FC<{p: V3; ry?: number; col?: string}> = ({p, ry = 0, col = '#c8202a'}) => (<group position={p} rotation={[0, ry, 0]}>
  {[-1, 1].map((sx) => <group key={sx}><B p={[sx * 0.24, 0.5, 0.1]} r={[0.18, 0, 0]} s={[0.04, 0.9, 0.04]} c={col} /><B p={[sx * 0.24, 0.45, -0.2]} r={[-0.18, 0, 0]} s={[0.04, 0.85, 0.04]} c={col} />
    {[0.25, -0.33].map((z) => <mesh key={z} position={[sx * 0.24, 0.08, z]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.05, 14]} /><M c="#222" /></mesh>)}
    <B p={[sx * 0.24, 0.96, 0.18]} s={[0.05, 0.05, 0.2]} c="#222" /></group>)}
  <B p={[0, 0.5, -0.04]} s={[0.46, 0.04, 0.36]} c="#333" /><B p={[0, 0.62, -0.04]} s={[0.4, 0.2, 0.3]} c="#2f63a8" />
</group>);
export const Chalkboard: React.FC<{p: V3; ry?: number; text: string}> = ({p, ry = 0, text}) => {
  const tex = React.useMemo(() => canvasTex(512, 320, (g) => { g.fillStyle = '#1f3a2a'; g.fillRect(0, 0, 512, 320); g.strokeStyle = '#8a5a2a'; g.lineWidth = 22; g.strokeRect(0, 0, 512, 320);
    g.fillStyle = '#f4f4ee'; g.font = '900 150px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 215); }), [text]);
  return (<group position={p} rotation={[0, ry, 0]}>
    {[-0.6, 0.6].map((x) => <B key={x} p={[x, 0.9, -0.1]} r={[0.15, 0, 0]} s={[0.06, 1.8, 0.06]} c="#8a5a2a" />)}
    <mesh position={[0, 1.35, 0]} rotation={[-0.15, 0, 0]}><planeGeometry args={[1.5, 0.94]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
  </group>);
};
/** a closed room (for scenes under the town at y = -50): floor, 4 walls, ceiling. w x d x h, wall + floor colour */
export const Room: React.FC<{p: V3; w: number; d: number; h: number; wall: string; floor: string; tiles?: boolean}> = ({p, w, d, h, wall, floor, tiles}) => {
  const ft = React.useMemo(() => tiles ? canvasTex(256, 256, (g) => { g.fillStyle = '#f2f4f6'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b8c4cc'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } }) : null, [tiles]);
  if (ft) { ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(w / 1.2, h / 1.2); }
  return (<group position={p}>
    <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[w, 0.1, d]} /><M c={floor} r={0.85} /></mesh>
    <mesh position={[0, h + 0.05, 0]}><boxGeometry args={[w, 0.1, d]} /><M c="#e8e4dc" /></mesh>
    {[[0, -d / 2, w, 0.1], [0, d / 2, w, 0.1], [-w / 2, 0, 0.1, d], [w / 2, 0, 0.1, d]].map(([x, z, sx, sz], i) => <mesh key={i} position={[x, h / 2, z]} receiveShadow><boxGeometry args={[sx, h, sz]} />{ft ? <meshStandardMaterial map={ft} roughness={0.4} /> : <M c={wall} r={0.9} />}</mesh>)}
  </group>);
};
export const Bulb: React.FC<{p: V3; i?: number}> = ({p, i = 6}) => (<group position={p}><B p={[0, 0.25, 0]} s={[0.02, 0.5, 0.02]} c="#222" /><mesh><sphereGeometry args={[0.09, 12, 10]} /><M c="#fff4c8" e="#ffd880" ei={2} /></mesh>
  <pointLight intensity={i} distance={8} decay={1.4} color="#ffd8a0" castShadow /></group>);
export const Sunglasses: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  {[-0.1, 0.1].map((x) => <mesh key={x} position={[x, 0, 0]}><boxGeometry args={[0.15, 0.08, 0.02]} /><M c="#0d0d12" r={0.1} m={0.6} /></mesh>)}<B p={[0, 0.02, 0]} s={[0.36, 0.025, 0.02]} c="#0d0d12" />
</group>);
export const Toothbrush: React.FC<{p: V3; r?: V3}> = ({p, r = [0, 0, 0]}) => (<group position={p} rotation={r}><B p={[0, 0, 0]} s={[0.02, 0.18, 0.02]} c="#38b0ff" /><B p={[0, 0.1, 0.012]} s={[0.022, 0.04, 0.02]} c="#ffffff" /></group>);
export const Sink: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const mt = React.useMemo(() => canvasTex(256, 320, (g) => { const gr = g.createLinearGradient(0, 0, 256, 320); gr.addColorStop(0, '#dff2ff'); gr.addColorStop(1, '#9fc8e6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(40, 120); g.lineTo(120, 40); g.moveTo(70, 160); g.lineTo(170, 60); g.stroke(); }), []);
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.42, 0]} s={[0.8, 0.84, 0.5]} c="#f6f6f2" /><mesh position={[0, 0.86, 0.03]}><boxGeometry args={[0.6, 0.06, 0.36]} /><M c="#dfe8ee" r={0.2} /></mesh>
    <B p={[0, 0.98, -0.18]} s={[0.05, 0.2, 0.05]} c="#c8ccd4" />
    <mesh position={[0, 1.55, -0.24]}><planeGeometry args={[0.7, 0.88]} /><meshStandardMaterial map={mt} roughness={0.05} metalness={0.3} /></mesh><B p={[0, 1.55, -0.255]} s={[0.78, 0.96, 0.02]} c="#d8b23a" />
  </group>);
};
export const Parcel: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B p={[0, 0, 0]} s={[0.45, 0.3, 0.32]} c="#c8964a" rough={0.9} /><B p={[0, 0.151, 0]} s={[0.46, 0.004, 0.06]} c="#e8d8a8" /><B p={[0, 0.151, 0]} s={[0.06, 0.004, 0.33]} c="#e8d8a8" />
</group>);
export const Dog: React.FC<{p: V3; ry?: number; t: number; s?: number}> = ({p, ry = 0, t, s = 1}) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  <B p={[0, 0.32, 0]} s={[0.26, 0.24, 0.55]} c="#f2f0ea" /><B p={[0, 0.5, 0.3]} s={[0.22, 0.22, 0.22]} c="#f2f0ea" /><B p={[0, 0.46, 0.44]} s={[0.12, 0.1, 0.1]} c="#e8e4dc" />
  <B p={[0, 0.48, 0.5]} s={[0.05, 0.04, 0.02]} c="#111" />{[-0.07, 0.07].map((x) => <B key={x} p={[x, 0.55, 0.415]} s={[0.04, 0.04, 0.01]} c="#111" />)}
  {[-1, 1].map((sd) => <B key={'e' + sd} p={[sd * 0.12, 0.56, 0.28]} r={[0, 0, sd * 0.3]} s={[0.05, 0.14, 0.08]} c="#3a2a1a" />)}
  {[[-0.08, 0.18], [0.08, 0.18], [-0.08, -0.18], [0.08, -0.18]].map(([x, z], i) => <B key={i} p={[x, 0.1, z]} s={[0.07, 0.2, 0.07]} c="#f2f0ea" />)}
  <B p={[0, 0.42, -0.3]} r={[0.6 + 0.3 * Math.sin(t * 14), 0, 0]} s={[0.05, 0.05, 0.2]} c="#f2f0ea" />
  <Sunglasses p={[0, 0.56, 0.42]} s={0.6} /><B p={[0, 0.4, 0.2]} s={[0.28, 0.04, 0.06]} c="#ffc93a" />
</group>);
/** a garden wall with a "FRISCH GESTRICHEN" sign */
export const PaintWall: React.FC<{p: V3; len: number; col?: string}> = ({p, len, col = '#4fb3ff'}) => {
  const sign = React.useMemo(() => canvasTex(512, 200, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 200); g.strokeStyle = '#d8202a'; g.lineWidth = 14; g.strokeRect(7, 7, 498, 186);
    g.fillStyle = '#d8202a'; g.font = '900 60px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('FRISCH', 256, 90); g.fillText('GESTRICHEN!', 256, 160); }), []);
  return (<group position={p}>
    <mesh position={[0, 0.9, 0]} castShadow receiveShadow><boxGeometry args={[len, 1.8, 0.3]} /><M c={col} r={0.25} /></mesh>
    <mesh position={[len * 0.3, 1.25, 0.16]}><planeGeometry args={[0.9, 0.35]} /><meshStandardMaterial map={sign} /></mesh>
    <B p={[len * 0.3 + 0.55, 0.15, 0.4]} s={[0.25, 0.3, 0.25]} c="#c8ccd4" /><B p={[len * 0.3 + 0.55, 0.31, 0.4]} s={[0.2, 0.02, 0.2]} c={col} />
  </group>);
};
export const Fountain: React.FC<{p: V3; t: number; splash?: number}> = ({p, t, splash = 0}) => (<group position={p}>
  <mesh position={[0, 0.3, 0]} castShadow receiveShadow><cylinderGeometry args={[1.8, 1.9, 0.6, 32, 1, true]} /><meshStandardMaterial color="#c8c4ba" roughness={0.8} side={THREE.DoubleSide} /></mesh>
  <mesh position={[0, 0.6, 0]}><torusGeometry args={[1.85, 0.1, 8, 40]} /><M c="#d8d4ca" /></mesh>
  <mesh position={[0, 0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.8, 32]} /><meshStandardMaterial color="#4ab8e8" roughness={0.08} metalness={0.1} /></mesh>
  <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.18, 0.25, 0.9, 16]} /><M c="#d8d4ca" /></mesh><mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.6, 0.3, 0.15, 24]} /><M c="#d8d4ca" /></mesh>
  {Array.from({length: 10}, (_, i) => { const u = (t * 1.2 + i / 10) % 1, a = i * 0.63; return <mesh key={i} position={[Math.cos(a) * u * 0.55, 1.55 + 0.6 * Math.sin(u * Math.PI), Math.sin(a) * u * 0.55]} scale={0.06}><sphereGeometry args={[1, 8, 6]} /><M c="#cfefff" e="#bfe8ff" ei={0.3} /></mesh>; })}
  {splash > 0 && splash < 1 && Array.from({length: 16}, (_, i) => { const a = i * 0.39, u = splash; return <mesh key={'s' + i} position={[0.6 + Math.cos(a) * u * 1.4, 0.5 + 2.6 * u * (1 - u) * 4 * (0.5 + 0.5 * Math.sin(i * 2.3)), Math.sin(a) * u * 1.4]} scale={0.13 * (1 - 0.6 * u)}><sphereGeometry args={[1, 8, 6]} /><M c="#dff4ff" e="#cfefff" ei={0.3} /></mesh>; })}
</group>);
export const Balloon: React.FC<{p: V3; t: number; col?: string; str?: number}> = ({p, t, col = '#ff3b6b', str = 1.0}) => (<group position={p}>
  <mesh position={[Math.sin(t * 1.7) * 0.03, 0, 0]} scale={[0.26, 0.32, 0.26]} castShadow><sphereGeometry args={[1, 18, 14]} /><M c={col} r={0.2} /></mesh>
  <mesh position={[0, -0.34, 0]}><coneGeometry args={[0.04, 0.06, 6]} /><M c={col} /></mesh>
  <mesh position={[0, -0.36 - str / 2, 0]}><cylinderGeometry args={[0.005, 0.005, str, 4]} /><M c="#ffffff" /></mesh>
</group>);
export const Bus: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B p={[0, 1.4, 0]} s={[10, 2.4, 2.5]} c="#f2b632" rough={0.4} /><B p={[0, 2.66, 0]} s={[9.6, 0.15, 2.3]} c="#e8e8e0" />
  {Array.from({length: 7}, (_, i) => <mesh key={i} position={[-3.9 + i * 1.3, 1.8, 1.26]}><planeGeometry args={[1.05, 0.8]} /><M c="#203040" r={0.1} m={0.3} /></mesh>)}
  {Array.from({length: 7}, (_, i) => <mesh key={'b' + i} position={[-3.9 + i * 1.3, 1.8, -1.26]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.05, 0.8]} /><M c="#203040" r={0.1} m={0.3} /></mesh>)}
  <B p={[5.01, 1.6, 0]} s={[0.02, 1.4, 2.1]} c="#203040" /><B p={[0, 0.55, 0]} s={[10.05, 0.25, 2.55]} c="#2a2a30" />
  {[-3.4, 3.4].map((x) => [-1.26, 1.26].map((z) => <mesh key={x + ':' + z} position={[x, 0.42, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.45, 0.45, 0.3, 18]} /><M c="#1d1d20" /></mesh>))}
</group>);
export const DoorFrame: React.FC<{p: V3; ry?: number; open?: number}> = ({p, ry = 0, open = 1}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[-0.62, 1.15, 0]} s={[0.14, 2.3, 0.3]} c="#f6f6f2" /><B p={[0.62, 1.15, 0]} s={[0.14, 2.3, 0.3]} c="#f6f6f2" /><B p={[0, 2.36, 0]} s={[1.4, 0.14, 0.3]} c="#f6f6f2" />
  <group position={[0.55, 0, 0]} rotation={[0, open * 1.4, 0]}><B p={[-0.55, 1.1, 0]} s={[1.1, 2.2, 0.06]} c="#2f63a8" /><B p={[-0.95, 1.1, 0.05]} s={[0.06, 0.06, 0.06]} c="#ffc93a" /></group>
</group>);
export const Banner: React.FC<{p: V3; w: number; text: string; sub?: string}> = ({p, w, text, sub}) => {
  const tex = React.useMemo(() => canvasTex(1600, 300, (g) => { const gr = g.createLinearGradient(0, 0, 1600, 0); gr.addColorStop(0, '#6a2ad8'); gr.addColorStop(1, '#d82a9a'); g.fillStyle = gr; g.fillRect(0, 0, 1600, 300);
    g.strokeStyle = '#ffd21f'; g.lineWidth = 16; g.strokeRect(14, 14, 1572, 272); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '900 150px "Archivo Black", Arial, sans-serif'; g.fillText(text, 800, sub ? 170 : 200);
    if (sub) { g.fillStyle = '#ffd21f'; g.font = '900 70px "Archivo Black", Arial, sans-serif'; g.fillText(sub, 800, 260); } }), [text, sub]);
  return (<group position={p}>
    {[-1, 1].map((sd) => <B key={sd} p={[0, -2.5, sd * w / 2]} s={[0.14, 7, 0.14]} c="#6a6f7a" />)}
    {[-1, 1].map((sd) => <mesh key={'f' + sd} position={[sd * 0.01, 0.3, 0]} rotation={[0, sd * Math.PI / 2, 0]}><planeGeometry args={[w - 0.4, 1.6]} /><meshStandardMaterial map={tex} /></mesh>)}
  </group>);
};
