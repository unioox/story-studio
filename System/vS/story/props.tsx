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

/** the aura score floating over a head: gold for +, red for -, pops in at t0 (and pulses during an edit).
 *  v2: 1024 px canvas (sharp), writes depth so the depth of field keeps it crisp like its owner */
export const AuraTag: React.FC<{p: V3; text: string; t: number; t0?: number; big?: boolean}> = ({p, text, t, t0 = -1, big}) => {
  const neg = text.startsWith('-') || text.startsWith('−');
  const tex = React.useMemo(() => canvasTex(1024, 320, (g) => {
    const fs = text.length > 7 ? 170 : 200; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.shadowColor = neg ? '#ff2030' : '#ffd21f'; g.shadowBlur = 40; g.lineWidth = 30; g.strokeStyle = '#000'; g.strokeText(text, 512, 168); g.shadowBlur = 0; g.strokeText(text, 512, 168);
    const gr = g.createLinearGradient(0, 80, 0, 250); if (neg) { gr.addColorStop(0, '#ff8a8a'); gr.addColorStop(1, '#e8141e'); } else { gr.addColorStop(0, '#fff3a0'); gr.addColorStop(0.5, '#ffd21f'); gr.addColorStop(1, '#f29a0a'); }
    g.fillStyle = gr; g.fillText(text, 512, 168); }), [text, neg]);
  const u = t0 < 0 ? 1 : cl((t - t0) / 0.25), pop = u < 1 ? 0.3 + 0.7 * u + 0.25 * Math.sin(u * Math.PI) : 1, k = (big ? 1.35 : 1) * pop * (1 + 0.04 * Math.sin(t * 6));
  if (t0 >= 0 && t < t0) return null;
  const y = p[1] + 0.08 * Math.sin(t * 2.4), col = neg ? '#ff3030' : '#ffd21f';
  // v4 (user: "die Zahl kann mehr Aura haben"): pulsing glow behind + 4 sparkles circling the number
  return (<group>
    <sprite position={[p[0], y, p[2]]} scale={[2.1 * k * (1 + 0.08 * Math.sin(t * 5)), 0.95 * k * (1 + 0.08 * Math.sin(t * 5)), 1]} renderOrder={4}><spriteMaterial map={glowTex()} color={col} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    <sprite position={[p[0], y, p[2]]} scale={[1.3 * k, 0.4 * k, 1]} renderOrder={5}><spriteMaterial map={tex} transparent alphaTest={0.25} depthWrite /></sprite>
    {[0, 1, 2, 3].map((i) => { const a = t * 2.2 + i * Math.PI / 2, s = 0.16 * k * (0.6 + 0.4 * Math.sin(t * 7 + i * 2));
      return <sprite key={i} position={[p[0] + Math.cos(a) * 0.75 * k, y + Math.sin(a) * 0.26 * k, p[2] + Math.sin(a) * 0.1]} scale={[s, s, 1]} renderOrder={6}><spriteMaterial map={starTex()} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>; })}
  </group>);
};
const glowTex = (() => { let tx: THREE.Texture | null = null; return () => tx ?? (tx = canvasTex(256, 128, (g) => { const gr = g.createRadialGradient(128, 64, 4, 128, 64, 124); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.save(); g.scale(1, 0.5); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.restore(); })); })();
const starTex = (() => { let tx: THREE.Texture | null = null; return () => tx ?? (tx = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 8 : 64; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fill(); })); })();
/** popsicle (Eis am Stiel); fell = the ice part is gone (only the stick stays) */
export const Popsicle: React.FC<{p: V3; r?: V3; fell?: boolean; s?: number}> = ({p, r = [0, 0, 0], fell, s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B p={[0, -0.06, 0]} s={[0.025, 0.14, 0.012]} c="#e8c890" />
  {!fell && <><mesh position={[0, 0.07, 0]} castShadow><boxGeometry args={[0.075, 0.15, 0.03]} /><M c="#ff6fa8" r={0.35} /></mesh><mesh position={[0, 0.135, 0]}><boxGeometry args={[0.077, 0.03, 0.032]} /><M c="#7a4a2a" r={0.4} /></mesh></>}
</group>);
export const IceBlob: React.FC<{p: V3}> = ({p}) => (<group position={p}><mesh scale={[0.12, 0.02, 0.09]}><sphereGeometry args={[1, 14, 8]} /><M c="#ff8ab8" r={0.25} /></mesh><B p={[0.02, 0.025, 0]} s={[0.07, 0.04, 0.03]} c="#ff6fa8" r={[0, 0.4, 1.4]} /></group>);
/** v4 (user: "das ist kein Rollator"): a real rollator - U-frame from aluminium tubes, 2 handles with brake levers + cables, seat with a net basket below, 4 wheels (front ones swivel) */
export const Rollator: React.FC<{p: V3; ry?: number; col?: string}> = ({p, ry = 0, col = '#c8202a'}) => { const tube = <meshStandardMaterial color={col} roughness={0.35} metalness={0.55} />;
  const T: React.FC<{a: V3; b: V3; r?: number}> = ({a, b, r = 0.022}) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} castShadow><cylinderGeometry args={[r, r, L, 8]} />{tube}</mesh>; };
  const wheel = (x: number, z: number, k: string) => (<group key={k} position={[x, 0.1, z]}><mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.045, 18]} /><meshStandardMaterial color="#1a1a1a" roughness={0.8} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 0.05, 12]} /><meshStandardMaterial color="#c8ccd4" metalness={0.8} roughness={0.3} /></mesh></group>);
  return (<group position={p} rotation={[0, ry, 0]}>
    {[-1, 1].map((sx) => <group key={sx}>
      <T a={[sx * 0.25, 0.12, 0.27]} b={[sx * 0.25, 0.9, 0.02]} />
      <T a={[sx * 0.25, 0.12, -0.3]} b={[sx * 0.25, 0.62, -0.05]} />
      <T a={[sx * 0.25, 0.9, 0.02]} b={[sx * 0.25, 0.95, -0.2]} r={0.02} />
      <mesh position={[sx * 0.25, 0.95, -0.28]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.032, 0.032, 0.18, 10]} /><meshStandardMaterial color="#222" roughness={0.7} /></mesh>
      <mesh position={[sx * 0.25, 0.9, -0.26]} rotation={[0.5, 0, 0]}><boxGeometry args={[0.03, 0.02, 0.14]} /><meshStandardMaterial color="#c8ccd4" metalness={0.8} roughness={0.3} /></mesh>
      <T a={[sx * 0.24, 0.9, -0.2]} b={[sx * 0.24, 0.3, 0.2]} r={0.006} />
      {wheel(sx * 0.25, 0.3, 'f' + sx)}{wheel(sx * 0.25, -0.32, 'b' + sx)}</group>)}
    <T a={[-0.25, 0.42, 0.0]} b={[0.25, 0.42, 0.0]} r={0.02} />
    <mesh position={[0, 0.58, -0.05]} castShadow><boxGeometry args={[0.5, 0.04, 0.3]} /><meshStandardMaterial color="#2a2a30" roughness={0.6} /></mesh>
    <mesh position={[0, 0.48, 0.12]} castShadow><boxGeometry args={[0.4, 0.16, 0.2]} /><meshStandardMaterial color="#2f63a8" roughness={0.9} /></mesh>
    <mesh position={[0, 0.49, 0.225]}><boxGeometry args={[0.36, 0.12, 0.01]} /><meshStandardMaterial color="#3f73b8" roughness={0.9} /></mesh>
  </group>); };
export const Chalkboard: React.FC<{p: V3; ry?: number; text: string}> = ({p, ry = 0, text}) => {
  const tex = React.useMemo(() => canvasTex(512, 320, (g) => { g.fillStyle = '#1f3a2a'; g.fillRect(0, 0, 512, 320); g.strokeStyle = '#8a5a2a'; g.lineWidth = 22; g.strokeRect(0, 0, 512, 320);
    g.fillStyle = '#f4f4ee'; g.font = '900 150px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 215); }), [text]);
  return (<group position={p} rotation={[0, ry, 0]}>
    {[-0.6, 0.6].map((x) => <B key={x} p={[x, 0.9, -0.1]} r={[0.15, 0, 0]} s={[0.06, 1.8, 0.06]} c="#8a5a2a" />)}
    <mesh position={[0, 1.35, 0]} rotation={[-0.15, 0, 0]}><planeGeometry args={[1.5, 0.94]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
  </group>);
};
/** a closed room (for scenes under the town at y = -50): floor, 4 walls, ceiling. w x d x h, wall + floor colour */
export const Room: React.FC<{p: V3; w: number; d: number; h: number; wall: string; floor: string; tiles?: boolean; open?: number[]}> = ({p, w, d, h, wall, floor, tiles, open = []}) => {
  const ft = React.useMemo(() => tiles ? canvasTex(256, 256, (g) => { g.fillStyle = '#f2f4f6'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b8c4cc'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } }) : null, [tiles]);
  if (ft) { ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(w / 1.2, h / 1.2); }
  return (<group position={p}>
    <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[w, 0.1, d]} /><M c={floor} r={0.85} /></mesh>
    <mesh position={[0, h + 0.05, 0]}><boxGeometry args={[w, 0.1, d]} /><M c="#e8e4dc" /></mesh>
    {[[0, -d / 2, w, 0.1], [0, d / 2, w, 0.1], [-w / 2, 0, 0.1, d], [w / 2, 0, 0.1, d]].map(([x, z, sx, sz], i) => open.includes(i) ? null : <mesh key={i} position={[x, h / 2, z]} receiveShadow><boxGeometry args={[sx, h, sz]} />{ft ? <meshStandardMaterial map={ft} roughness={0.4} /> : <M c={wall} r={0.9} />}</mesh>)}
  </group>);
};
export const Bulb: React.FC<{p: V3; i?: number}> = ({p, i = 6}) => (<group position={p}><B p={[0, 0.25, 0]} s={[0.02, 0.5, 0.02]} c="#222" /><mesh><sphereGeometry args={[0.09, 12, 10]} /><M c="#fff4c8" e="#ffd880" ei={2} /></mesh>
  <pointLight intensity={i} distance={8} decay={1.4} color="#ffd8a0" castShadow /></group>);
export const Sunglasses: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  {[-0.1, 0.1].map((x) => <mesh key={x} position={[x, 0, 0]}><boxGeometry args={[0.15, 0.08, 0.02]} /><M c="#0d0d12" r={0.1} m={0.6} /></mesh>)}<B p={[0, 0.02, 0]} s={[0.36, 0.025, 0.02]} c="#0d0d12" />
</group>);
export const Toothbrush: React.FC<{p: V3; r?: V3}> = ({p, r = [0, 0, 0]}) => (<group position={p} rotation={r}><B p={[0, 0, 0]} s={[0.02, 0.18, 0.02]} c="#38b0ff" /><B p={[0, 0.1, 0.012]} s={[0.022, 0.04, 0.02]} c="#ffffff" /></group>);
export const Sink: React.FC<{p: V3; ry?: number; glass?: boolean}> = ({p, ry = 0, glass}) => {
  const mt = React.useMemo(() => canvasTex(256, 320, (g) => { const gr = g.createLinearGradient(0, 0, 256, 320); gr.addColorStop(0, '#dff2ff'); gr.addColorStop(1, '#9fc8e6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(40, 120); g.lineTo(120, 40); g.moveTo(70, 160); g.lineTo(170, 60); g.stroke(); }), []);
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.42, 0]} s={[0.8, 0.84, 0.5]} c="#f6f6f2" /><mesh position={[0, 0.86, 0.03]}><boxGeometry args={[0.6, 0.06, 0.36]} /><M c="#dfe8ee" r={0.2} /></mesh>
    <B p={[0, 0.98, -0.18]} s={[0.05, 0.2, 0.05]} c="#c8ccd4" />
    {glass ? <>{[[0, 0.44 + 0.03, 0.78, 0.06], [0, -0.44 - 0.03, 0.78, 0.06]].map(([x, y, w, h], i) => <B key={i} p={[x, 1.55 + y, -0.255]} s={[w, h, 0.03]} c="#d8b23a" />)}
      {[-0.36, 0.36].map((x) => <B key={x} p={[x, 1.55, -0.255]} s={[0.06, 0.94, 0.03]} c="#d8b23a" />)}
      <mesh position={[0, 1.55, -0.25]}><planeGeometry args={[0.7, 0.88]} /><meshStandardMaterial color="#dff2ff" transparent opacity={0.12} roughness={0} metalness={0.5} depthWrite={false} /></mesh></>
      : <><mesh position={[0, 1.55, -0.24]}><planeGeometry args={[0.7, 0.88]} /><meshStandardMaterial map={mt} roughness={0.05} metalness={0.3} /></mesh><B p={[0, 1.55, -0.255]} s={[0.78, 0.96, 0.02]} c="#d8b23a" /></>}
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

// ---------------------------------------------------------------- v2 props
let CABIN: THREE.ExtrudeGeometry | null = null;
const cabinGeo = () => { if (CABIN) return CABIN; const sh = new THREE.Shape(); sh.moveTo(-1.32, 0.72); sh.lineTo(0.95, 0.72); sh.lineTo(0.33, 1.12); sh.lineTo(-0.86, 1.12); sh.closePath();
  CABIN = new THREE.ExtrudeGeometry(sh, {depth: 1.5, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2}); CABIN.translate(0, 0, -0.75); return CABIN; };
/** low red sports car (faces local +x like RCar). door = 0..1 driver door (local -z side) swung open; wheels spin with `roll` */
export const SportsCar: React.FC<{p: V3; ry: number; door?: number; roll?: number; col?: string}> = ({p, ry, door = 0, roll = 0, col = '#d8121e'}) => {
  const plate = React.useMemo(() => canvasTex(256, 64, (g) => { g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1f4fb0'; g.fillRect(0, 0, 26, 64); g.strokeStyle = '#111'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60);
    g.fillStyle = '#111'; g.font = '900 40px "Archivo Black", Arial'; g.textAlign = 'center'; g.fillText('AU 50000', 140, 46); }), []);
  const paint = <meshStandardMaterial color={col} roughness={0.18} metalness={0.45} />, black = <meshStandardMaterial color="#111318" roughness={0.4} />, chrome = <meshStandardMaterial color="#e8ecf2" roughness={0.15} metalness={0.95} />;
  return (<group position={p} rotation={[0, ry, 0]}>
    {/* body: low wedge + rounded cabin */}
    <mesh position={[0, 0.5, 0]} castShadow receiveShadow><boxGeometry args={[4.4, 0.46, 1.95]} />{paint}</mesh>
    <mesh position={[1.62, 0.44, 0]} rotation={[0, 0, -0.17]} castShadow><boxGeometry args={[1.35, 0.32, 1.92]} />{paint}</mesh>
    <mesh position={[-1.75, 0.55, 0]} rotation={[0, 0, 0.08]} castShadow><boxGeometry args={[0.95, 0.4, 1.92]} />{paint}</mesh>
    {/* v5 (user: "komische Fenster"): a real glass cabin - side profile extruded across the car, dark tinted glass all round,
        painted roof, A/B/C pillars and a window frame line, so it reads like a sports-car greenhouse */}
    <mesh geometry={cabinGeo()} castShadow><meshStandardMaterial color="#16222e" roughness={0.06} metalness={0.8} envMapIntensity={1.2} /></mesh>
    <mesh position={[-0.25, 1.135, 0]} castShadow><boxGeometry args={[1.25, 0.045, 1.52]} />{paint}</mesh>
    {[-1, 1].map((sd) => <group key={'pil' + sd}>
      <mesh position={[0.64, 0.92, sd * 0.77]} rotation={[0, 0, -0.573]}><boxGeometry args={[0.76, 0.05, 0.05]} />{paint}</mesh>
      <mesh position={[-1.09, 0.92, sd * 0.77]} rotation={[0, 0, 0.716]}><boxGeometry args={[0.63, 0.05, 0.05]} />{paint}</mesh>
      <mesh position={[-0.3, 0.92, sd * 0.77]}><boxGeometry args={[0.06, 0.4, 0.04]} />{paint}</mesh>
      <mesh position={[-0.2, 0.74, sd * 0.775]}><boxGeometry args={[2.2, 0.035, 0.03]} /><meshStandardMaterial color="#c8ccd4" metalness={0.9} roughness={0.2} /></mesh></group>)}
    {/* white racing stripes over the whole car */}
    {[-0.17, 0.17].map((z) => <group key={'st' + z}><mesh position={[0.2, 0.735, z]}><boxGeometry args={[4.2, 0.01, 0.2]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>
      <mesh position={[-0.25, 1.16, z]}><boxGeometry args={[1.2, 0.01, 0.2]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh></group>)}
    {/* spoiler, side skirts, side vents, mirrors, door seams */}
    <mesh position={[-2.05, 1.06, 0]}><boxGeometry args={[0.4, 0.05, 1.95]} />{black}</mesh>{[-0.75, 0.75].map((z) => <mesh key={'sp' + z} position={[-2.0, 0.88, z]}><boxGeometry args={[0.08, 0.34, 0.06]} />{black}</mesh>)}
    {[-1, 1].map((sd) => <group key={'sd' + sd}>
      <mesh position={[0, 0.27, sd * 0.99]}><boxGeometry args={[2.9, 0.12, 0.06]} />{black}</mesh>
      {[0, 1, 2].map((k) => <mesh key={k} position={[-1.05 + k * 0.12, 0.55, sd * 0.985]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.06, 0.24, 0.02]} />{black}</mesh>)}
      <mesh position={[0.55, 0.98, sd * 0.92]}><boxGeometry args={[0.16, 0.1, 0.18]} />{paint}</mesh>
      <mesh position={[0.15, 0.55, sd * 0.983]}><boxGeometry args={[0.02, 0.4, 0.01]} />{black}</mesh></group>)}
    {/* front: grille, headlights, splitter; rear: lights, diffuser, exhausts, plates */}
    <mesh position={[2.24, 0.4, 0]}><boxGeometry args={[0.04, 0.16, 1.1]} />{black}</mesh><mesh position={[2.2, 0.22, 0]}><boxGeometry args={[0.22, 0.04, 1.9]} />{black}</mesh>
    {[-0.66, 0.66].map((z) => <mesh key={'hl' + z} position={[2.22, 0.56, z]} rotation={[0, 0, -0.17]}><boxGeometry args={[0.05, 0.08, 0.46]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2.2} /></mesh>)}
    {[-0.6, 0.6].map((z) => <mesh key={'tl' + z} position={[-2.21, 0.62, z]}><boxGeometry args={[0.04, 0.09, 0.55]} /><meshStandardMaterial color="#ff2020" emissive="#ff1010" emissiveIntensity={2.6} /></mesh>)}
    <mesh position={[-2.18, 0.32, 0]}><boxGeometry args={[0.12, 0.14, 1.6]} />{black}</mesh>
    {[-0.35, 0.35].map((z) => <mesh key={'ex' + z} position={[-2.27, 0.32, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.055, 0.055, 0.12, 12]} />{chrome}</mesh>)}
    {[2.245, -2.245].map((x) => <mesh key={'pl' + x} position={[x, x > 0 ? 0.34 : 0.47, 0]} rotation={[0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}><planeGeometry args={[0.52, 0.13]} /><meshStandardMaterial map={plate} /></mesh>)}
    {/* wheels with 5-spoke chrome rims + red brake calipers */}
    {[-1.4, 1.45].map((x) => [-0.95, 0.95].map((z) => <group key={x + ':' + z} position={[x, 0.36, z]} rotation={[0, 0, -roll]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.37, 0.37, 0.3, 22]} /><meshStandardMaterial color="#161616" roughness={0.85} /></mesh>
      <mesh position={[0, 0, z > 0 ? 0.152 : -0.152]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.02, 20]} />{chrome}</mesh>
      {[0, 1, 2, 3, 4].map((k) => <mesh key={k} position={[0, 0, z > 0 ? 0.165 : -0.165]} rotation={[0, 0, k * 1.2566]}><boxGeometry args={[0.05, 0.42, 0.02]} /><meshStandardMaterial color="#9aa0a8" metalness={0.9} roughness={0.2} /></mesh>)}
      <mesh position={[0.12, 0.1, z > 0 ? 0.1 : -0.1]}><boxGeometry args={[0.1, 0.16, 0.05]} /><meshStandardMaterial color="#d8202a" /></mesh></group>))}
    {/* driver door (local -z side) */}
    <group position={[0.55, 0.5, -0.98]} rotation={[0, door * 1.15, 0]}><mesh position={[-0.6, 0.15, 0]} castShadow><boxGeometry args={[1.2, 0.75, 0.06]} />{paint}</mesh>
      <mesh position={[-0.6, 0.6, 0.01]}><boxGeometry args={[1.0, 0.3, 0.03]} /><meshStandardMaterial color="#1a2a3a" roughness={0.05} metalness={0.7} /></mesh></group>
  </group>);
};
/** a puff of tyre smoke: grows + fades over `life` seconds after t0 */
export const Puff: React.FC<{p: V3; t: number; t0: number; life?: number; s?: number; col?: string}> = ({p, t, t0, life = 1.4, s = 1, col = '#e8e8ec'}) => {
  const u = (t - t0) / life; if (u < 0 || u >= 1) return null;
  return <group position={[p[0], p[1] + 0.25 + u * 0.8 * s, p[2]]} scale={(0.3 + 0.9 * u) * s}>{[[0, 0, 0, 1], [0.5, 0.15, 0.2, 0.7], [-0.45, 0.1, -0.2, 0.75], [0.1, 0.45, 0, 0.6]].map(([x, y, z, r], i) =>
    <mesh key={i} position={[x, y, z]} scale={r}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35} roughness={1} transparent opacity={0.42 * (1 - u)} depthWrite={false} /></mesh>)}</group>;
};
/** black skid marks: a list of points on the floor */
export const Skid: React.FC<{pts: V3[]; w?: number}> = ({pts, w = 0.22}) => (<>{pts.slice(1).map((b, i) => { const a = pts[i], L = Math.hypot(b[0] - a[0], b[2] - a[2]); if (L < 0.01) return null;
  return <mesh key={i} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.012, (a[2] + b[2]) / 2]} rotation={[-Math.PI / 2, 0, -Math.atan2(b[2] - a[2], b[0] - a[0])]}><planeGeometry args={[L + 0.05, w]} /><meshBasicMaterial color="#101010" transparent opacity={0.7} depthWrite={false} /></mesh>; })}</>);
/** a 4-point star sparkle (teeth / sunglasses bling), screen facing */
export const Sparkle: React.FC<{p: V3; s: number}> = ({p, s}) => {
  const tex = React.useMemo(() => canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,240,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 14 : 128; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fill(); }), []);
  if (s <= 0) return null;
  return <sprite position={p} scale={[s, s, 1]} renderOrder={6}><spriteMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;
};
/** stocky pitbull with a spiked collar + sunglasses (faces local +z) */
export const Pitbull: React.FC<{p: V3; ry?: number; t: number; s?: number}> = ({p, ry = 0, t, s = 1}) => { const c = '#8a8f98', cd = '#6f747c', bl = '#f2efe8';
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <B p={[0, 0.42, 0]} s={[0.42, 0.36, 0.7]} c={c} /><B p={[0, 0.45, 0.28]} s={[0.46, 0.42, 0.3]} c={c} /><B p={[0, 0.36, 0.3]} s={[0.3, 0.24, 0.32]} c={bl} />
    <B p={[0, 0.66, 0.52]} s={[0.38, 0.32, 0.3]} c={c} /><B p={[0, 0.58, 0.7]} s={[0.3, 0.18, 0.14]} c={cd} /><B p={[0, 0.62, 0.78]} s={[0.1, 0.06, 0.03]} c="#111" />
    <B p={[0, 0.5, 0.71]} s={[0.26, 0.04, 0.1]} c="#111" /><B p={[0, 0.74, 0.69]} s={[0.04, 0.08, 0.02]} c={bl} />
    {[-1, 1].map((sd) => <B key={'e' + sd} p={[sd * 0.16, 0.84, 0.48]} r={[-0.3, 0, sd * 0.5]} s={[0.1, 0.1, 0.05]} c={cd} />)}
    <Sunglasses p={[0, 0.72, 0.68]} s={0.95} />
    <mesh position={[0, 0.55, 0.42]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.21, 0.035, 6, 18]} /><M c="#1a1a1a" /></mesh>
    {Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return <mesh key={'sp' + i} position={[Math.cos(a) * 0.24, 0.55 + Math.sin(a) * 0.24, 0.42]} rotation={[0, 0, a - Math.PI / 2]}><coneGeometry args={[0.03, 0.08, 5]} /><M c="#d8dce4" m={0.8} r={0.2} /></mesh>; })}
    {[[-0.15, 0.22], [0.15, 0.22], [-0.15, -0.24], [0.15, -0.24]].map(([x, z], i) => <group key={i}><B p={[x, 0.13, z]} s={[0.12, 0.26, 0.12]} c={c} /><B p={[x, 0.03, z + 0.03]} s={[0.13, 0.06, 0.16]} c={bl} /></group>)}
    <B p={[0, 0.58, -0.38]} r={[-0.9 + 0.35 * Math.sin(t * 16), 0, 0]} s={[0.06, 0.06, 0.22]} c={c} />
  </group>); };
/** cobweb between two points (a few thin strands + rings) */
export const Cobweb: React.FC<{a: V3; b: V3}> = ({a, b}) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize());
  return (<group position={m} quaternion={q}>{[-0.06, 0, 0.06].map((o, i) => <mesh key={i} position={[o, 0, o * 0.5]}><cylinderGeometry args={[0.004, 0.004, L, 3]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.8} /></mesh>)}
    {[-0.3, 0, 0.3].map((y, i) => <mesh key={'r' + i} position={[0, y * L, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.07 + i * 0.03, 0.003, 3, 10]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.7} /></mesh>)}</group>); };
/** a pigeon (sits on things, faces local +z) */
export const Pigeon: React.FC<{p: V3; ry?: number; t: number}> = ({p, ry = 0, t}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, 0.1, 0]} scale={[0.09, 0.09, 0.15]} castShadow><sphereGeometry args={[1, 10, 8]} /><M c="#8a90a0" /></mesh>
  <mesh position={[0, 0.2, 0.1 + 0.02 * Math.sin(t * 9)]} scale={0.06}><sphereGeometry args={[1, 10, 8]} /><M c="#5f6a80" /></mesh>
  <mesh position={[0, 0.2, 0.17 + 0.02 * Math.sin(t * 9)]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.015, 0.05, 5]} /><M c="#e8a030" /></mesh>
  <B p={[0, 0.1, -0.17]} s={[0.1, 0.02, 0.1]} c="#5f6a80" />
</group>);
/** school desk */
export const Desk: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.74, 0]} s={[1.1, 0.05, 0.6]} c="#c8a070" /><B p={[0, 0.5, -0.25]} s={[1.05, 0.4, 0.04]} c="#6a7a8a" />
  {[-0.5, 0.5].map((x) => [-0.25, 0.25].map((z) => <B key={x + ':' + z} p={[x, 0.36, z]} s={[0.04, 0.72, 0.04]} c="#6a7a8a" />))}
  <B p={[-0.2, 0.775, 0.05]} s={[0.3, 0.02, 0.22]} c="#f4f4ee" /><B p={[0.25, 0.775, 0.0]} s={[0.15, 0.015, 0.02]} c="#ffcc30" />
</group>);
/** v3 (user: "der Kiefer soll aus dem Gesicht rausstehen"): a chiseled sigma jaw that sticks out under the mouth. p = front of the face (between the eyes), s = head scale */
export const SigmaJaw: React.FC<{p: V3; ry: number; s?: number; skin?: string}> = ({p, ry, s = 1, skin = '#93624a'}) => {
  // v6 (user: "der Kiefer soll an das Gesicht passen, nicht abstehen"): a squarer LOWER FACE that sits flush in the head - same width as the
  // head, only 1 cm in front of the face, top hidden inside the head, bottom = chin line; plus a soft chin cleft + jaw-line shading
  const geo = React.useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(-0.235, 0.0); sh.lineTo(0.235, 0.0); sh.lineTo(0.235, -0.07); sh.lineTo(0.15, -0.135); sh.lineTo(-0.15, -0.135); sh.lineTo(-0.235, -0.07); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, {depth: 0.4, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3}); g.translate(0, 0, -0.41); return g; }, []);
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <group position={[0, -0.075, 0.0]}>
      <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color={skin} roughness={0.55} /></mesh>
      <mesh position={[0, -0.095, 0.004]}><boxGeometry args={[0.008, 0.045, 0.004]} /><meshStandardMaterial color="#5a3424" /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.195, -0.1, 0.0]} rotation={[0, 0, sd * 0.62]}><boxGeometry args={[0.006, 0.08, 0.004]} /><meshStandardMaterial color="#6a3e2a" /></mesh>)}
    </group></group>);
};
/** postman cap (dark blue, yellow band) */
export const PostCap: React.FC<{p: V3; ry: number}> = ({p, ry}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh castShadow><cylinderGeometry args={[0.27, 0.29, 0.2, 18]} /><M c="#1f2f6a" /></mesh>
  <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.295, 0.295, 0.06, 18]} /><M c="#ffcc00" /></mesh>
  <mesh position={[0, -0.09, 0.26]} rotation={[0.25, 0, 0]}><boxGeometry args={[0.4, 0.03, 0.2]} /><M c="#111" /></mesh>
</group>);
/** yellow postman shoulder bag with a strap */
export const PostBag: React.FC<{p: V3; ry: number}> = ({p, ry}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0, 0]} s={[0.14, 0.38, 0.5]} c="#ffcc00" /><B p={[0.075, 0.08, 0]} s={[0.02, 0.22, 0.48]} c="#e8b800" />
  <mesh position={[-0.28, 0.45, 0]} rotation={[0, 0, 0.75]}><boxGeometry args={[0.05, 1.05, 0.06]} /><M c="#3a2a1a" /></mesh>
</group>);
/** a big green chalkboard on the classroom wall with TEST + scribbles */
export const WallBoard: React.FC<{p: V3}> = ({p}) => {
  const tex = React.useMemo(() => canvasTex(1024, 400, (g) => { g.fillStyle = '#1f4a32'; g.fillRect(0, 0, 1024, 400); g.strokeStyle = '#8a5a2a'; g.lineWidth = 26; g.strokeRect(0, 0, 1024, 400);
    g.fillStyle = '#f4f4ee'; g.font = '900 190px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('TEST', 512, 260);
    g.font = '40px "Archivo Black", Arial'; g.textAlign = 'left'; g.globalAlpha = 0.6; g.fillText('2 + 2 = ?', 60, 90); g.fillText('a² + b² = c²', 680, 360); g.globalAlpha = 1; }), []);
  return (<group position={p}><mesh><planeGeometry args={[4.4, 1.72]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
    <B p={[0, -0.92, 0.06]} s={[4.4, 0.06, 0.14]} c="#8a5a2a" /><B p={[-1.5, -0.87, 0.1]} s={[0.18, 0.05, 0.05]} c="#f4f4ee" /></group>);
};

// ---------------------------------------------------------------- v4 room details (user: "mehr Sachen" in Klasse, Keller, Bad)
/** a paper poster on a wall (faces +z; rotate the group to put it on another wall) */
export const Poster: React.FC<{p: V3; ry?: number; w?: number; h?: number; kind: 'abc' | 'map' | 'math' | 'planets' | 'band' | 'rules'}> = ({p, ry = 0, w = 1.0, h = 0.7, kind}) => {
  const tex = React.useMemo(() => canvasTex(512, 360, (g) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, 512, 360); g.textAlign = 'center';
    if (kind === 'abc') { const cs = ['#e8402a', '#2a7ae8', '#2aa860', '#f2b632', '#a85ad8']; 'ABCDEFGHIJKLMNOPQRST'.split('').forEach((c, i) => { g.fillStyle = cs[i % 5]; g.font = '900 64px "Archivo Black", Arial'; g.fillText(c, 52 + (i % 5) * 102, 80 + Math.floor(i / 5) * 82); }); }
    if (kind === 'map') { g.fillStyle = '#7ec8f0'; g.fillRect(20, 20, 472, 320); g.fillStyle = '#5ab84a'; for (const [x, y, rx, ry] of [[130, 120, 80, 60], [150, 250, 40, 70], [290, 110, 50, 40], [300, 220, 50, 70], [400, 140, 80, 50], [430, 280, 40, 25]]) { g.beginPath(); g.ellipse(x, y, rx, ry, 0.3, 0, 7); g.fill(); } }
    if (kind === 'math') { g.fillStyle = '#1f4a8a'; g.font = '900 54px "Archivo Black", Arial'; g.fillText('1 x 1', 256, 70); g.font = '700 34px Arial'; for (let i = 0; i < 8; i++) g.fillText(`${i + 2} x ${i + 3} = ${(i + 2) * (i + 3)}`, 256, 120 + i * 30); }
    if (kind === 'planets') { g.fillStyle = '#101838'; g.fillRect(0, 0, 512, 360); [['#ffcc33', 60, 180, 50], ['#c88a5a', 150, 180, 14], ['#e8c070', 200, 180, 20], ['#3a8ae8', 260, 180, 22], ['#d8502a', 320, 180, 16], ['#e8a860', 400, 180, 38], ['#d8c890', 470, 180, 30]].forEach(([c, x, y, r]) => { g.fillStyle = c as string; g.beginPath(); g.arc(x as number, y as number, r as number, 0, 7); g.fill(); }); }
    if (kind === 'band') { g.fillStyle = '#d82a6a'; g.fillRect(0, 0, 512, 360); g.fillStyle = '#ffd21f'; g.font = '900 70px "Archivo Black", Arial'; g.fillText('ROCK', 256, 150); g.fillText('FEST', 256, 240); g.fillStyle = '#fff'; g.font = '700 30px Arial'; g.fillText('1987', 256, 310); }
    if (kind === 'rules') { g.fillStyle = '#2aa860'; g.font = '900 46px "Archivo Black", Arial'; g.fillText('REGELN', 256, 64); g.fillStyle = '#333'; g.font = '700 30px Arial'; ['1. Leise sein', '2. Melden', '3. Nicht abschreiben', '4. Kein Kaugummi'].forEach((r, i) => g.fillText(r, 256, 130 + i * 55)); }
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 8; g.strokeRect(0, 0, 512, 360); }), [kind]);
  return (<group position={p} rotation={[0, ry, 0]}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.85} /></mesh>
    {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y], i) => <mesh key={i} position={[x * (w / 2 - 0.04), y * (h / 2 - 0.04), 0.01]}><sphereGeometry args={[0.018, 6, 4]} /><M c="#d8202a" /></mesh>)}</group>);
};
export const WallClock: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.28, 0.28, 0.05, 28]} /><M c="#f8f8f4" /></mesh><mesh position={[0, 0, 0.02]}><torusGeometry args={[0.28, 0.03, 8, 28]} /><M c="#d82a2a" /></mesh>
  <B p={[0, 0.07, 0.035]} s={[0.02, 0.16, 0.01]} c="#111" /><B p={[0.08, 0, 0.035]} r={[0, 0, 1.1]} s={[0.02, 0.2, 0.01]} c="#111" /></group>);
/** a bookshelf with colourful books */
export const BookShelf: React.FC<{p: V3; ry?: number; w?: number; rows?: number}> = ({p, ry = 0, w = 1.6, rows = 3}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, rows * 0.22, 0]} s={[w, 0.04, 0.32]} c="#a87a4a" />{Array.from({length: rows}, (_, r) => <group key={r}><B p={[0, r * 0.45 + 0.02, 0]} s={[w, 0.04, 0.32]} c="#a87a4a" />
    {Array.from({length: Math.floor(w / 0.09)}, (_, i) => { const hh = 0.26 + ((i * 7 + r * 3) % 5) * 0.025; return <B key={i} p={[-w / 2 + 0.07 + i * 0.09, r * 0.45 + 0.04 + hh / 2, 0.02]} s={[0.07, hh, 0.24]} c={['#d8402a', '#2a6ad8', '#2aa860', '#f2b632', '#8a4ad8', '#e87a2a'][(i + r * 2) % 6]} />; })}</group>)}
  {[-1, 1].map((sd) => <B key={sd} p={[sd * w / 2, rows * 0.225, 0]} s={[0.04, rows * 0.45 + 0.04, 0.32]} c="#a87a4a" />)}</group>);
/** a real window: frame, cross bars, sill, curtains */
export const Window3: React.FC<{p: V3; ry?: number; w?: number; h?: number; sky?: string}> = ({p, ry = 0, w = 2.0, h = 1.3, sky = '#bfe4ff'}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh><planeGeometry args={[w, h]} /><meshStandardMaterial color={sky} emissive={sky} emissiveIntensity={0.7} /></mesh>
  {[[0, h / 2, w + 0.1, 0.08], [0, -h / 2, w + 0.1, 0.08], [0, 0, w, 0.05]].map(([x, y, ww, hh], i) => <B key={'h' + i} p={[x, y, 0.03]} s={[ww, hh, 0.06]} c="#f4f4f0" />)}
  {[-w / 2, 0, w / 2].map((x, i) => <B key={'v' + i} p={[x, 0, 0.03]} s={[i === 1 ? 0.05 : 0.08, h, 0.06]} c="#f4f4f0" />)}
  <B p={[0, -h / 2 - 0.06, 0.1]} s={[w + 0.3, 0.06, 0.22]} c="#e8e4dc" /><B p={[w * 0.3, -h / 2 + 0.05, 0.14]} s={[0.18, 0.16, 0.14]} c="#c85a2a" /><mesh position={[w * 0.3, -h / 2 + 0.22, 0.14]} scale={0.14}><sphereGeometry args={[1, 10, 8]} /><M c="#3aa84a" /></mesh>
  {[-1, 1].map((sd) => <mesh key={'c' + sd} position={[sd * (w / 2 + 0.12), 0.05, 0.12]}><boxGeometry args={[0.3, h + 0.3, 0.04]} /><M c="#e8a84a" r={0.95} /></mesh>)}</group>);
export const Toilet: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, 0.2, 0.05]} castShadow><cylinderGeometry args={[0.18, 0.15, 0.4, 16]} /><M c="#f8f8f6" r={0.2} /></mesh><mesh position={[0, 0.42, 0.08]} scale={[1, 0.25, 1.3]}><cylinderGeometry args={[0.2, 0.2, 0.2, 18]} /><M c="#f2f2ee" r={0.2} /></mesh>
  <B p={[0, 0.6, -0.2]} s={[0.4, 0.36, 0.16]} c="#f8f8f6" /><B p={[0.12, 0.8, -0.2]} s={[0.08, 0.03, 0.06]} c="#c8ccd4" /></group>);
export const Bathtub: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.28, 0]} s={[1.7, 0.56, 0.8]} c="#f8f8f6" /><mesh position={[0, 0.5, 0]}><boxGeometry args={[1.5, 0.06, 0.6]} /><meshStandardMaterial color="#9fd8f8" roughness={0.05} /></mesh>
  {[0, 1, 2].map((i) => <mesh key={i} position={[-0.3 + i * 0.25, 0.56, 0.05 * i]} scale={0.1}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.9} /></mesh>)}
  <mesh position={[0.4, 0.56, 0]} scale={[0.08, 0.07, 0.1]}><sphereGeometry args={[1, 10, 8]} /><M c="#ffd21f" /></mesh>
  <B p={[-0.82, 0.75, 0]} s={[0.04, 0.4, 0.04]} c="#c8ccd4" /><B p={[0, 2.1, -0.42]} s={[1.8, 0.03, 0.03]} c="#c8ccd4" /><mesh position={[0.45, 1.35, -0.42]}><boxGeometry args={[0.8, 1.5, 0.02]} /><meshStandardMaterial color="#8ad0f0" transparent opacity={0.8} /></mesh></group>);
export const TowelRail: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0, 0]} s={[0.7, 0.03, 0.03]} c="#c8ccd4" /><B p={[-0.18, -0.25, 0.03]} s={[0.28, 0.5, 0.03]} c="#f2a8c8" /><B p={[0.17, -0.2, 0.03]} s={[0.26, 0.4, 0.03]} c="#7ec8f0" /></group>);
export const WashMachine: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.42, 0]} s={[0.6, 0.84, 0.6]} c="#e8e8e4" /><mesh position={[0, 0.42, 0.305]}><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color="#3a4a5a" roughness={0.1} metalness={0.4} /></mesh>
  <mesh position={[0, 0.42, 0.302]}><ringGeometry args={[0.2, 0.24, 24]} /><M c="#c8ccd4" /></mesh><B p={[0.15, 0.76, 0.302]} s={[0.2, 0.06, 0.01]} c="#3a3a40" /></group>);
export const Boxes: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[[0, 0.2, 0, 0.6, 0.4, 0.5], [0.05, 0.6, 0.02, 0.5, 0.4, 0.45], [-0.6, 0.15, 0.1, 0.45, 0.3, 0.4], [0.02, 0.92, 0, 0.36, 0.24, 0.3]].map(([x, y, z, w, h, d], i) => <group key={i}><B p={[x, y, z]} s={[w, h, d]} c={i % 2 ? '#b88a52' : '#c89a62'} rough={0.95} />
    <B p={[x, y + h / 2 + 0.002, z]} s={[w, 0.004, 0.06]} c="#e8d8a8" /></group>)}</group>);
export const Pipes: React.FC<{p: V3; len: number}> = ({p, len}) => (<group position={p}>
  {[0, 0.18].map((z, i) => <mesh key={i} position={[0, -i * 0.05, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, len, 10]} /><meshStandardMaterial color={i ? '#8a6a4a' : '#9aa0a8'} metalness={0.6} roughness={0.4} /></mesh>)}
  {Array.from({length: Math.floor(len / 1.2)}, (_, k) => <B key={k} p={[-len / 2 + 0.6 + k * 1.2, 0.08, 0.09]} s={[0.05, 0.16, 0.32]} c="#555" />)}</group>);
export const OldBike: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[-0.5, 0.5].map((x) => <mesh key={x} position={[x, 0.34, 0]}><torusGeometry args={[0.32, 0.03, 8, 24]} /><M c="#222" /></mesh>)}
  <B p={[0, 0.5, 0]} r={[0, 0, 0.3]} s={[0.9, 0.04, 0.04]} c="#2a6a3a" /><B p={[-0.15, 0.6, 0]} r={[0, 0, -0.5]} s={[0.04, 0.5, 0.04]} c="#2a6a3a" /><B p={[-0.25, 0.85, 0]} s={[0.22, 0.05, 0.1]} c="#222" /><B p={[0.42, 0.85, 0]} s={[0.04, 0.04, 0.45]} c="#aaa" /></group>);
export const OldSofa: React.FC<{p: V3; ry?: number; col?: string}> = ({p, ry = 0, col = '#7a5a3a'}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.25, 0]} s={[1.9, 0.3, 0.8]} c={col} rough={0.95} /><B p={[0, 0.65, -0.33]} s={[1.9, 0.6, 0.18]} c={col} rough={0.95} />
  {[-1, 1].map((sd) => <B key={sd} p={[sd * 0.88, 0.5, 0]} s={[0.18, 0.4, 0.8]} c={col} rough={0.95} />)}
  {[-0.42, 0.42].map((x) => <B key={x} p={[x, 0.44, 0.03]} s={[0.8, 0.1, 0.7]} c="#8a6a48" rough={0.95} />)}
  <B p={[0.3, 0.46, 0.05]} r={[0, 0, 0.3]} s={[0.3, 0.02, 0.25]} c="#5a3a22" /><B p={[-0.5, 0.62, -0.2]} r={[0.4, 0.3, 0]} s={[0.38, 0.32, 0.1]} c="#c8a040" rough={0.95} />
  {[[-0.85, -0.3], [0.85, -0.3], [-0.85, 0.3], [0.85, 0.3]].map(([x, z], i) => <B key={'f' + i} p={[x, 0.05, z]} s={[0.08, 0.1, 0.08]} c="#3a2a1a" />)}</group>);
export const Shelf: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0, 0]} s={[0.8, 0.03, 0.18]} c="#f4f4f0" />
  {[['#38b0ff', 0.12, -0.3], ['#ff6fa8', 0.16, -0.15], ['#7bd85a', 0.1, 0], ['#ffd21f', 0.14, 0.15], ['#ffffff', 0.18, 0.3]].map(([c, h, x], i) => <group key={i}>
    <mesh position={[x as number, 0.015 + (h as number) / 2, 0]}><cylinderGeometry args={[0.035, 0.04, h as number, 10]} /><M c={c as string} r={0.3} /></mesh>
    <mesh position={[x as number, 0.03 + (h as number), 0]}><cylinderGeometry args={[0.015, 0.015, 0.03, 8]} /><M c="#ffffff" /></mesh></group>)}</group>);
export const Plant2: React.FC<{p: V3}> = ({p}) => (<group position={p}><mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.18, 0.14, 0.4, 14]} /><M c="#e8e4dc" /></mesh>
  {Array.from({length: 7}, (_, i) => <mesh key={i} position={[Math.sin(i * 0.9) * 0.12, 0.6 + (i % 3) * 0.1, Math.cos(i * 0.9) * 0.12]} rotation={[Math.cos(i * 0.9) * 0.5, 0, -Math.sin(i * 0.9) * 0.5]} scale={[0.07, 0.3, 0.02]}><sphereGeometry args={[1, 8, 6]} /><M c="#3aa84a" /></mesh>)}</group>);

// ---------------------------------------------------------------- v4 town-hall plaza (user: "Wettbewerb vor dem Rathaus, mit Brunnen, Baenken, Laternen, Gras, Busch")
/** the RATHAUS on the far side (front face at z, faces -z towards the plaza): stone facade, 2 window rows, portico with 6 columns + pediment,
 *  steps, RATHAUS frieze, clock tower with a flag, planters with bushes */
export const Rathaus: React.FC<{x: number; z: number; t: number}> = ({x, z, t}) => {
  const W = 17, H = 9, D = 11;
  const frieze = React.useMemo(() => canvasTex(1024, 160, (g) => { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#5a4a32'; g.font = '900 120px "Archivo Black", Impact, serif'; g.textAlign = 'center'; g.fillText('RATHAUS', 512, 128); }), []);
  const clock = React.useMemo(() => canvasTex(256, 256, (g) => { g.fillStyle = '#f8f4ea'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 10; g.stroke();
    g.fillStyle = '#2a2a2a'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 98 - 5, 128 - Math.cos(a) * 98 - 9, 10, 18); }
    g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 60); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(190, 128); g.stroke(); }), []);
  const flag = React.useMemo(() => canvasTex(256, 160, (g) => { g.fillStyle = '#2a5ab8'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#f2c230'; g.fillRect(0, 80, 256, 80); }), []);
  const S = (q: V3, s: V3, c: string, r = 0.85) => <mesh position={q} castShadow receiveShadow><boxGeometry args={s} /><M c={c} r={r} /></mesh>;
  const stone = '#e8dcc4', dark = '#c8b898', roof = '#6a7a8a';
  return (<group position={[x, 0.12, z]}>
    {S([0, H / 2, D / 2], [W, H, D], stone)}
    {S([0, 0.4, -0.02], [W + 0.1, 0.8, 0.1], dark)}{S([0, H + 0.2, D / 2], [W + 0.4, 0.4, D + 0.4], dark)}{S([0, H / 2 + 0.3, -0.05], [W, 0.15, 0.15], dark)}
    <mesh position={[0, H + 1.6, D / 2]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[W * 0.72, 2.6, 4, 1]} /><M c={roof} r={0.6} /></mesh>
    {/* v5 (user: "normale Fenster wie immer"): house-style windows - white frame, cross bars, sill, green shutters */}
    {[0, 1].map((r) => [-7, -5.2, -3.4, 3.4, 5.2, 7].map((wx) => <group key={r + ':' + wx} position={[wx, 2.4 + r * 3.6, -0.03]}>
      <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.3, 2.0, 0.08]} /><M c="#ffffff" r={0.5} /></mesh>
      <mesh position={[0, 0, -0.07]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.08, 1.78]} /><meshStandardMaterial color="#9fd0f0" roughness={0.05} metalness={0.2} emissive="#5a8ab0" emissiveIntensity={0.25} /></mesh>
      {S([0, 0, -0.09], [0.07, 1.78, 0.05], '#ffffff', 0.5)}{S([0, 0.2, -0.09], [1.08, 0.07, 0.05], '#ffffff', 0.5)}
      {S([0, -1.07, -0.12], [1.45, 0.1, 0.22], '#ffffff', 0.5)}
      {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.92, 0, -0.08]}>{S([0, 0, 0], [0.5, 2.0, 0.06], '#2f6a4a', 0.7)}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <mesh key={k} position={[0, -0.85 + k * 0.24, -0.035]}><boxGeometry args={[0.42, 0.04, 0.02]} /><M c="#24583c" /></mesh>)}</group>)}</group>))}
    {/* portico: 6 columns, entablature with the RATHAUS frieze, pediment, steps, doors */}
    {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((cx) => <group key={'col' + cx} position={[cx * 1.15, 0, -1.6]}><mesh position={[0, 3.0, 0]} castShadow><cylinderGeometry args={[0.24, 0.28, 5.4, 16]} /><M c="#f4f0e6" r={0.6} /></mesh>
      {S([0, 0.25, 0], [0.7, 0.3, 0.7], dark)}{S([0, 5.8, 0], [0.7, 0.25, 0.7], dark)}</group>)}
    {S([0, 6.35, -1.4], [7.6, 0.9, 1.6], stone)}
    <mesh position={[0, 6.35, -2.22]} rotation={[0, Math.PI, 0]}><planeGeometry args={[6.6, 0.8]} /><meshStandardMaterial map={frieze} roughness={0.8} /></mesh>
    <mesh position={[0, 7.45, -1.4]} rotation={[-Math.PI / 2, 0, 0]} scale={[4.4, 1.6, 1.0]} castShadow><cylinderGeometry args={[1, 1, 1, 3, 1]} /><M c={stone} /></mesh>
    {[0, 1, 2].map((k) => S([0, -0.06 + k * 0.0, -2.4 + k * 0.4 + 0.2], [8.4 - k * 0.4, 0.12 + k * 0.12, 0.4 + 0.0], '#d8ccb0'))}
    {S([0, 0.12, -1.6], [7.6, 0.24, 2.2], '#d8ccb0')}
    {/* v5: big wooden double door - stone frame with an arch, planked leaves with panels, brass handles + studs */}
    {S([0, 1.95, -0.05], [3.3, 3.9, 0.12], dark)}
    <mesh position={[0, 3.6, -0.12]} rotation={[0, Math.PI, 0]}><circleGeometry args={[1.35, 24, 0, Math.PI]} /><M c="#7a4a26" r={0.7} /></mesh>
    {[-0.65, 0.65].map((dx) => <group key={'dr' + dx} position={[dx, 0.24, -0.13]}>
      <mesh position={[0, 1.68, 0]} castShadow><boxGeometry args={[1.28, 3.36, 0.1]} /><M c="#7a4a26" r={0.75} /></mesh>
      {[-0.42, -0.14, 0.14, 0.42].map((px) => <mesh key={px} position={[px, 1.68, -0.055]}><boxGeometry args={[0.02, 3.3, 0.01]} /><M c="#5a3418" /></mesh>)}
      {[0.75, 2.45].map((py) => <mesh key={py} position={[0, py, -0.06]}><boxGeometry args={[1.0, 1.2, 0.03]} /><M c="#8a5a30" r={0.7} /></mesh>)}
      {[0.4, 1.68, 2.96].map((py) => <mesh key={'h' + py} position={[0, py, -0.06]}><boxGeometry args={[1.28, 0.08, 0.03]} /><M c="#2a2a2a" m={0.6} r={0.4} /></mesh>)}
      <mesh position={[-Math.sign(dx) * 0.48, 1.6, -0.12]}><torusGeometry args={[0.09, 0.02, 8, 16]} /><M c="#c8a040" m={0.85} r={0.25} /></mesh></group>)}
    {S([0, 3.95, -0.1], [3.4, 0.2, 0.2], dark)}
    {/* clock tower + flag */}
    {S([0, H + 3.0, 3.0], [3.6, 6.0, 3.6], stone)}{S([0, H + 6.1, 3.0], [4.0, 0.3, 4.0], dark)}
    <mesh position={[0, H + 7.4, 3.0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.8, 2.6, 4]} /><M c="#3a8a6a" r={0.5} m={0.3} /></mesh>
    <mesh position={[0, H + 3.6, 1.17]} rotation={[0, Math.PI, 0]}><circleGeometry args={[1.25, 32]} /><meshStandardMaterial map={clock} roughness={0.6} /></mesh>
    <mesh position={[0, H + 3.6, 1.16]} rotation={[0, Math.PI, 0]}><ringGeometry args={[1.25, 1.42, 32]} /><M c="#c8a040" m={0.6} r={0.3} /></mesh>
    <mesh position={[0, H + 10.2, 3.0]}><cylinderGeometry args={[0.05, 0.05, 3.2, 6]} /><M c="#c8ccd4" m={0.7} r={0.3} /></mesh>
    <mesh position={[0.75, H + 11.3, 3.0]} rotation={[0, 0.12 * Math.sin(t * 2), 0.04 * Math.sin(t * 3)]}><planeGeometry args={[1.4, 0.9, 6, 1]} /><meshStandardMaterial map={flag} side={THREE.DoubleSide} /></mesh>
    {/* planters with bushes along the facade */}
    {[-7.6, -5.4, 5.4, 7.6].map((px) => <group key={'pl' + px} position={[px, 0, -0.7]}>{S([0, 0.3, 0], [1.4, 0.6, 0.9], '#b8a888')}
      <mesh position={[0, 0.95, 0]} scale={[0.75, 0.55, 0.5]} castShadow><sphereGeometry args={[1, 14, 10]} /><M c="#2f7a3a" r={0.9} /></mesh></group>)}
  </group>);
};
/** the plaza floor over the road (cobbles), grass beds with bushes + trees, flower ring, benches, ornate lamps, bins */
export const Plaza: React.FC<{x0: number; x1: number; beds: [number, number, number, number][]; benches: [number, number, number][]; lamps: [number, number][]; trees: [number, number][]}> = ({x0, x1, beds, benches, lamps, trees}) => {
  const tex = React.useMemo(() => { const t = canvasTex(512, 512, (g) => { g.fillStyle = '#b8a890'; g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -16 : 0; x < 512; x += 32) { const v = 170 + ((x * 7 + y * 13) % 40); g.fillStyle = `rgb(${v + 20},${v + 8},${v - 12})`; g.fillRect(x + 2, y + 2, 28, 28); }
    g.strokeStyle = '#9a8a72'; g.lineWidth = 6; g.strokeRect(0, 0, 512, 512); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set((x1 - x0) / 4, 2.2); return t; }, [x0, x1]);
  return (<group>
    <mesh position={[(x0 + x1) / 2, 0.012, 12.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[x1 - x0, 8.42]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
    {[8.35, 16.65].map((bz) => <mesh key={bz} position={[(x0 + x1) / 2, 0.06, bz]} receiveShadow><boxGeometry args={[x1 - x0, 0.12, 0.14]} /><M c="#a89c88" /></mesh>)}
    {beds.map(([bx0, bx1, bz0, bz1], i) => <group key={'bed' + i}>
      <mesh position={[(bx0 + bx1) / 2, 0.08, (bz0 + bz1) / 2]} receiveShadow><boxGeometry args={[bx1 - bx0, 0.14, bz1 - bz0]} /><M c="#5aa84a" r={0.95} /></mesh>
      <mesh position={[(bx0 + bx1) / 2, 0.07, (bz0 + bz1) / 2]}><boxGeometry args={[bx1 - bx0 + 0.2, 0.12, bz1 - bz0 + 0.2]} /><M c="#c8bca8" /></mesh>
      {Array.from({length: Math.max(2, Math.round((bx1 - bx0) * (bz1 - bz0) / 2.2))}, (_, k) => { const u = ((k * 0.618) % 1), v = ((k * 0.381 + 0.2) % 1);
        return <mesh key={k} position={[bx0 + 0.45 + u * (bx1 - bx0 - 0.9), 0.45, bz0 + 0.45 + v * (bz1 - bz0 - 0.9)]} scale={[0.5, 0.4, 0.5]} castShadow><sphereGeometry args={[1, 12, 9]} /><M c={k % 3 ? '#3a8a3a' : '#2f7a30'} r={0.95} /></mesh>; })}
      {Array.from({length: 10}, (_, k) => <mesh key={'fl' + k} position={[bx0 + 0.2 + (k / 9) * (bx1 - bx0 - 0.4), 0.2, k % 2 ? bz0 + 0.15 : bz1 - 0.15]} scale={0.07}><icosahedronGeometry args={[1, 0]} /><M c={['#ff4a6a', '#ffd21f', '#c05aff', '#ffffff'][k % 4]} /></mesh>)}</group>)}
    {trees.map(([tx, tz], i) => <group key={'tr' + i} position={[tx, 0.14, tz]}><mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[0.13, 0.18, 2.4, 8]} /><M c="#6a4a2a" /></mesh>
      <mesh position={[0, 3.0, 0]} scale={[1.3, 1.1, 1.3]} castShadow><icosahedronGeometry args={[1, 1]} /><M c="#3a9a3a" r={0.9} /></mesh></group>)}
    {benches.map(([bx, bz, ry], i) => <group key={'be' + i} position={[bx, 0.012, bz]} rotation={[0, ry, 0]}>
      {[0, 1, 2].map((k) => <B key={k} p={[0, 0.45, -0.15 + k * 0.15]} s={[1.6, 0.05, 0.12]} c="#a8723a" />)}{[0, 1].map((k) => <B key={'b' + k} p={[0, 0.65 + k * 0.17, -0.27]} r={[-0.15, 0, 0]} s={[1.6, 0.1, 0.04]} c="#a8723a" />)}
      {[-0.7, 0.7].map((sx) => <B key={sx} p={[sx, 0.3, -0.05]} s={[0.07, 0.6, 0.5]} c="#2a2a2a" />)}</group>)}
    {lamps.map(([lx, lz], i) => <group key={'la' + i} position={[lx, 0.012, lz]}><mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.2, 0.26, 0.4, 10]} /><M c="#2a3a32" m={0.5} /></mesh>
      <mesh position={[0, 1.9, 0]}><cylinderGeometry args={[0.06, 0.09, 3.4, 8]} /><M c="#2a3a32" m={0.5} r={0.4} /></mesh>
      {[-1, 1].map((sd) => <group key={sd}><B p={[sd * 0.32, 3.55, 0]} s={[0.64, 0.05, 0.05]} c="#2a3a32" />
        <mesh position={[sd * 0.6, 3.35, 0]}><cylinderGeometry args={[0.16, 0.1, 0.36, 6]} /><meshStandardMaterial color="#fff4c8" emissive="#ffd880" emissiveIntensity={0.5} transparent opacity={0.9} /></mesh>
        <mesh position={[sd * 0.6, 3.58, 0]}><coneGeometry args={[0.22, 0.16, 6]} /><M c="#2a3a32" m={0.5} /></mesh></group>)}
      <mesh position={[0, 3.75, 0]}><sphereGeometry args={[0.08, 8, 6]} /><M c="#c8a040" m={0.7} /></mesh></group>)}
  </group>);
};

// ---------------------------------------------------------------- 12 SCHLUCKAUF props
/** bakery shop (from 09) */
export const Bakery: React.FC<{p: V3; t: number; boom: number}> = ({p, t, boom}) => {
  const W = 6.6, H = 4.4;
  const sign = React.useMemo(() => canvasTex(1024, 256, (g) => { g.fillStyle = '#5a2e14'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#e8b24a'; g.lineWidth = 12; g.strokeRect(14, 14, 996, 228);
    g.fillStyle = '#ffe9b8'; g.font = '900 136px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('BÄCKEREI', 560, 160); g.fillStyle = '#e8b24a'; g.font = '900 40px "Archivo Black", Arial'; g.fillText('SEIT 1952 · FRISCH GEBACKEN', 560, 222);
    g.strokeStyle = '#e8b24a'; g.lineWidth = 16; g.beginPath(); g.arc(110, 120, 52, 0.3, Math.PI * 2 - 0.3); g.stroke(); g.beginPath(); g.moveTo(70, 160); g.lineTo(150, 80); g.moveTo(150, 160); g.lineTo(70, 80); g.stroke(); }), []);
  const shelf = React.useMemo(() => canvasTex(1024, 512, (g) => { g.fillStyle = '#f6e6cc'; g.fillRect(0, 0, 1024, 512); g.fillStyle = 'rgba(255,240,200,0.9)'; for (let x = 80; x < 1024; x += 220) g.fillRect(x, 0, 120, 14);
    for (let r = 0; r < 3; r++) { const y = 120 + r * 120; g.fillStyle = '#8a5a30'; g.fillRect(0, y + 40, 1024, 16);
      for (let x = 20; x < 1010; x += 70 + (r * 13 + x) % 20) { g.fillStyle = ['#c8823a', '#a8622a', '#e0a050', '#d89a48'][(x + r) % 4]; g.beginPath();
        if (r === 1) { g.lineWidth = 12; g.strokeStyle = '#a8622a'; g.arc(x + 25, y + 12, 22, 0.4, 5.9); g.stroke(); } else { g.ellipse(x + 28, y + 18, 30, 20, 0, 0, 7); g.fill(); g.strokeStyle = '#f0d8a8'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 14, y + 10); g.lineTo(x + 24, y + 26); g.moveTo(x + 30, y + 8); g.lineTo(x + 40, y + 24); g.stroke(); } } }
    g.fillStyle = '#f4f1ea'; g.fillRect(0, 440, 1024, 72); for (let x = 30; x < 1024; x += 110) { g.fillStyle = ['#f0b8c8', '#7a4a2a', '#fbe7b0', '#e86a8a'][(x / 110 | 0) % 4]; g.beginPath(); g.ellipse(x + 30, 438, 34, 22, 0, Math.PI, 0); g.fill(); } }), []);
  const chalk = React.useMemo(() => canvasTex(256, 360, (g) => { g.fillStyle = '#26302a'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#f4f1ea'; g.textAlign = 'center'; g.font = '900 38px "Archivo Black", Arial'; g.fillText('HEUTE', 128, 60);
    g.font = '700 30px Arial'; ['Brötchen 0,40', 'Brezel 0,90', 'Kuchen 2,20', 'Kaffee 1,80'].forEach((x, k) => g.fillText(x, 128, 125 + k * 52)); }), []);
  const awn = React.useMemo(() => canvasTex(256, 64, (g) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#ffffff' : '#c8202a'; g.fillRect(k * 32, 0, 32, 64); } }), []);
  const open = React.useMemo(() => canvasTex(256, 96, (g) => { g.fillStyle = '#151515'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#7bff5a'; g.font = '900 60px "Archivo Black", Arial'; g.textAlign = 'center'; g.fillText('OFFEN', 128, 70); }), []);
  const Bx = ({q, sz, c, r = 0.8, m = 0}: {q: V3; sz: V3; c: string; r?: number; m?: number}) => <mesh position={q} castShadow receiveShadow><boxGeometry args={sz} /><meshStandardMaterial color={c} roughness={r} metalness={m} /></mesh>;
  const shake = boom > 0 && boom < 0.6 ? 0.04 * Math.sin(t * 90) * (1 - boom / 0.6) : 0;
  return (<group position={[p[0] + shake, p[1], p[2]]}>
    <Bx q={[0, H / 2, -4.8]} sz={[W, H, 9.6]} c="#f2dfc0" r={0.9} />
    <Bx q={[0, 0.3, 0.02]} sz={[W + 0.06, 0.6, 0.12]} c="#9a4a32" r={0.95} />
    {Array.from({length: 22}, (_, i) => <mesh key={'bk' + i} position={[-W / 2 + 0.15 + i * 0.3, 0.3, 0.085]}><boxGeometry args={[0.02, 0.6, 0.01]} /><meshStandardMaterial color="#d8c8b8" /></mesh>)}
    <Bx q={[0, H + 0.08, 0.05]} sz={[W + 0.3, 0.2, 0.25]} c="#e8d4b0" /><Bx q={[0, H + 0.35, -0.02]} sz={[W, 0.4, 0.12]} c="#f2dfc0" />
    <mesh position={[0, 3.55, 0.09]}><planeGeometry args={[4.6, 1.15]} /><meshStandardMaterial map={sign} emissiveMap={sign} emissive="#ffffff" emissiveIntensity={0.18} /></mesh>
    {[-1.95, 1.95].map((x) => <group key={'win' + x} position={[x, 1.55, 0]}>
      <mesh position={[0, 0, 0.02]}><planeGeometry args={[2.1, 1.7]} /><meshStandardMaterial map={shelf} emissiveMap={shelf} emissive="#fff0d0" emissiveIntensity={0.45} /></mesh>
      <mesh position={[0, 0, 0.07]}><planeGeometry args={[2.1, 1.7]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.18} roughness={0.05} metalness={0.3} /></mesh>
      {[[0, 0.88, 2.3, 0.1], [0, -0.88, 2.3, 0.1]].map(([px, py, w, h], i) => <Bx key={i} q={[px, py, 0.08]} sz={[w, h, 0.1]} c="#5a2e14" />)}
      {[-1.1, 0, 1.1].map((px) => <Bx key={px} q={[px, 0, 0.08]} sz={[px ? 0.1 : 0.05, 1.8, 0.1]} c="#5a2e14" />)}
      <Bx q={[0, -0.97, 0.2]} sz={[2.4, 0.08, 0.35]} c="#e8d4b0" />
      {[-0.6, 0, 0.6].map((bx, i) => <mesh key={'cake' + i} position={[bx, -0.55, 0.3]} castShadow><cylinderGeometry args={[0.18, 0.18, 0.18, 18]} /><meshStandardMaterial color={['#f0b8c8', '#7a4a2a', '#fbe7b0'][i]} /></mesh>)}
    </group>)}
    <mesh position={[0, 1.15, 0.03]}><planeGeometry args={[1.0, 2.2]} /><meshStandardMaterial map={shelf} emissiveMap={shelf} emissive="#fff0d0" emissiveIntensity={0.35} /></mesh>
    <mesh position={[0, 1.15, 0.08]}><planeGeometry args={[1.0, 2.2]} /><meshStandardMaterial color="#cfe8ff" transparent opacity={0.25} roughness={0.05} /></mesh>
    {[[-0.55, 1.15, 0.1, 2.35], [0.55, 1.15, 0.1, 2.35], [0, 2.3, 1.2, 0.1]].map(([x, y, w, h], i) => <Bx key={'df' + i} q={[x, y, 0.09]} sz={[w, h, 0.12]} c="#5a2e14" />)}
    <mesh position={[0, 1.75, 0.15]}><planeGeometry args={[0.5, 0.19]} /><meshStandardMaterial map={open} emissiveMap={open} emissive="#ffffff" emissiveIntensity={0.9} /></mesh>
    <Bx q={[0.38, 1.1, 0.16]} sz={[0.04, 0.3, 0.04]} c="#c8a040" m={0.7} r={0.3} />
    {/* awning: sloped stripes + scalloped edge */}
    <mesh position={[0, 2.72, 0.62]} rotation={[0.5, 0, 0]}><planeGeometry args={[W - 0.2, 1.4]} /><meshStandardMaterial map={awn} side={THREE.DoubleSide} roughness={0.9} /></mesh>
    {Array.from({length: 16}, (_, i) => <mesh key={'sc' + i} position={[-W / 2 + 0.3 + i * 0.4, 2.1, 1.23]} rotation={[0, 0, Math.PI]}><circleGeometry args={[0.2, 12, 0, Math.PI]} /><meshStandardMaterial color={i % 2 ? '#ffffff' : '#c8202a'} side={THREE.DoubleSide} /></mesh>)}
    {/* hanging pretzel sign on a bracket */}
    <Bx q={[W / 2 - 0.1, 3.0, 0.55]} sz={[0.06, 0.06, 1.0]} c="#2a2a2a" m={0.6} />
    <group position={[W / 2 - 0.1, 2.55, 0.95]} rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 0.05, 0]}><torusGeometry args={[0.3, 0.07, 10, 24, Math.PI * 1.6]} /><meshStandardMaterial color="#b8682a" roughness={0.6} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.1, -0.08, 0]} rotation={[0, 0, sd * 0.7]}><cylinderGeometry args={[0.06, 0.06, 0.55, 8]} /><meshStandardMaterial color="#b8682a" roughness={0.6} /></mesh>)}
      {[[-0.12, 0.2], [0.1, 0.1], [0.15, -0.15]].map(([x, y], i) => <mesh key={'salt' + i} position={[x, y, 0.07]} scale={0.02}><boxGeometry /><meshStandardMaterial color="#ffffff" /></mesh>)}</group>
    {/* outside: bread table, chalkboard, bench, plant pots, lamps */}
    <group position={[-2.2, 0, 1.0]}><Bx q={[0, 0.8, 0]} sz={[1.6, 0.06, 0.7]} c="#a8723a" />{[[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]].map(([x, z], i) => <Bx key={i} q={[x, 0.4, z]} sz={[0.06, 0.8, 0.06]} c="#7a4a2a" />)}
      {[-0.45, 0.05, 0.5].map((x, i) => <group key={'bk' + i} position={[x, 0.9, 0]}><mesh scale={[0.26, 0.1, 0.22]}><cylinderGeometry args={[1, 0.8, 1, 14]} /><meshStandardMaterial color="#c89a5a" roughness={0.95} /></mesh>
        {[0, 1, 2].map((k) => <mesh key={k} position={[(k - 1) * 0.11, 0.08, (k % 2) * 0.05]} scale={[0.1, 0.06, 0.07]} castShadow><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={['#c8823a', '#e0a050', '#a8622a'][(k + i) % 3]} roughness={0.8} /></mesh>)}</group>)}</group>
    <group position={[2.4, 0, 1.15]} rotation={[0, -0.3, 0]}><mesh position={[0, 0.55, 0]} rotation={[-0.15, 0, 0]}><planeGeometry args={[0.6, 0.85]} /><meshStandardMaterial map={chalk} side={THREE.DoubleSide} /></mesh>
      {[-0.3, 0.3].map((x) => <Bx key={x} q={[x, 0.5, -0.04]} sz={[0.05, 1.0, 0.05]} c="#7a4a2a" />)}</group>
    <group position={[3.3, 0, 0.5]}><Bx q={[0, 0.45, 0]} sz={[0.2, 0.06, 1.2]} c="#a8723a" /><Bx q={[0.08, 0.7, 0]} sz={[0.05, 0.4, 1.2]} c="#a8723a" />{[-0.5, 0.5].map((z) => <Bx key={z} q={[0, 0.22, z]} sz={[0.16, 0.44, 0.06]} c="#333" />)}</group>
    {[-W / 2 + 0.3, W / 2 - 0.3].map((x) => <group key={'pl' + x} position={[x, 0, 0.35]}><mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.22, 0.17, 0.5, 14]} /><meshStandardMaterial color="#b85a32" /></mesh>
      <mesh position={[0, 0.75, 0]} scale={[0.32, 0.45, 0.32]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#3a8a3a" roughness={0.9} /></mesh></group>)}
    {[-1.95, 1.95].map((x) => <group key={'wl' + x} position={[x, 3.05, 0.2]}><Bx q={[0, 0, 0]} sz={[0.05, 0.05, 0.3]} c="#222" /><mesh position={[0, -0.08, 0.16]}><sphereGeometry args={[0.08, 10, 8]} /><meshStandardMaterial color="#fff4c8" emissive="#ffd880" emissiveIntensity={1.5} /></mesh></group>)}
    <Bx q={[0, 0.02, 1.3]} sz={[W + 0.6, 0.04, 2.6]} c="#b8b0a4" r={0.95} />
    <pointLight position={[0, 2.0, -1.0]} intensity={8} distance={7} decay={1.5} color="#ffe0b0" />
    {/* roof: AC unit + chimney */}
    <Bx q={[1.6, H + 0.4, -3]} sz={[1.0, 0.6, 0.8]} c="#c8ccd4" m={0.4} r={0.4} /><Bx q={[-2.0, H + 0.8, -5]} sz={[0.6, 1.6, 0.6]} c="#9a4a32" />
  </group>);
};

/** comic speech bubble sprite ("HICKS!", "BUH!") that pops for `life` s */
const BUB: Record<string, THREE.Texture> = {};
export const Bubble: React.FC<{p: V3; text: string; t: number; t0: number; life?: number; s?: number; col?: string}> = ({p, text, t, t0, life = 0.6, s = 1, col = '#ffd21f'}) => {
  const tex = BUB[text + col] ??= canvasTex(512, 256, (g) => { g.fillStyle = '#ffffff'; g.strokeStyle = '#111'; g.lineWidth = 14; g.beginPath(); g.ellipse(256, 115, 235, 100, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(200, 205); g.lineTo(170, 250); g.lineTo(250, 210); g.fill(); g.font = '900 120px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeText(text, 256, 118); g.fillStyle = col; g.fillText(text, 256, 118); });
  const u = (t - t0) / life; if (u < 0 || u > 1) return null; const k = s * (u < 0.15 ? 0.4 + 4 * u : 1) * (u > 0.8 ? 1 - (u - 0.8) * 4 : 1);
  return <sprite position={[p[0], p[1] + 0.3 * u, p[2]]} scale={[1.1 * k, 0.55 * k, 1]} renderOrder={8}><spriteMaterial map={tex} transparent depthWrite={false} /></sprite>;
};
export const Megaphone: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.18]}><cylinderGeometry args={[0.17, 0.06, 0.36, 18, 1, true]} /><meshStandardMaterial color="#f2f2ee" side={THREE.DoubleSide} /></mesh>
  <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.36]}><torusGeometry args={[0.17, 0.02, 8, 20]} /><M c="#d8202a" /></mesh><B p={[0, -0.09, 0.02]} s={[0.05, 0.16, 0.06]} c="#2a2a2a" /></group>);
export const Glass: React.FC<{p: V3; r?: V3; s?: number; fill?: number; col?: string}> = ({p, r = [0, 0, 0], s = 1, fill = 0.7, col = '#f2d050'}) => (<group position={p} rotation={r} scale={s}>
  <mesh position={[0, 0.11, 0]}><cylinderGeometry args={[0.035, 0.02, 0.13, 12, 1, true]} /><meshStandardMaterial color="#e8f4ff" transparent opacity={0.45} roughness={0.05} side={THREE.DoubleSide} /></mesh>
  {fill > 0 && <mesh position={[0, 0.05 + 0.065 * fill, 0]}><cylinderGeometry args={[0.028, 0.02, 0.12 * fill, 12]} /><meshStandardMaterial color={col} transparent opacity={0.85} /></mesh>}
  <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.005, 0.005, 0.06, 6]} /><meshStandardMaterial color="#e8f4ff" transparent opacity={0.6} /></mesh><mesh><cylinderGeometry args={[0.03, 0.03, 0.006, 12]} /><meshStandardMaterial color="#e8f4ff" transparent opacity={0.6} /></mesh></group>);
export const Bottle: React.FC<{p: V3; r?: V3; s?: number; col?: string; label?: string}> = ({p, r = [0, 0, 0], s = 1, col = '#2a6a3a', label = ''}) => {
  const tex = React.useMemo(() => label ? canvasTex(256, 128, (g) => { g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#c8202a'; g.font = '900 40px "Archivo Black", Arial'; g.textAlign = 'center'; g.fillText(label, 128, 80); }) : null, [label]);
  return (<group position={p} rotation={r} scale={s}><mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.05, 0.05, 0.24, 14]} /><meshStandardMaterial color={col} roughness={0.15} metalness={0.2} /></mesh>
    <mesh position={[0, 0.28, 0]}><cylinderGeometry args={[0.018, 0.05, 0.1, 12]} /><meshStandardMaterial color={col} roughness={0.15} /></mesh><mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.02, 0.02, 0.04, 10]} /><M c="#d8a830" m={0.6} /></mesh>
    {tex && <mesh position={[0, 0.12, 0.051]}><planeGeometry args={[0.09, 0.07]} /><meshStandardMaterial map={tex} /></mesh>}</group>); };
export const Onion: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (<group position={p} scale={s}><mesh scale={[1, 0.9, 1]}><sphereGeometry args={[0.07, 14, 10]} /><M c="#c87a3a" r={0.5} /></mesh><mesh position={[0, 0.08, 0]}><coneGeometry args={[0.02, 0.06, 8]} /><M c="#8a5a2a" /></mesh></group>);
export const DoughBowl: React.FC<{p: V3; splat?: number}> = ({p, splat = 0}) => (<group position={p}>
  <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[1.3, 0.9, 0.9, 24, 1, true]} /><meshStandardMaterial color="#c8ccd4" metalness={0.6} roughness={0.3} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.9, 0.9, 0.04, 24]} /><M c="#a8acb4" m={0.5} /></mesh>
  <mesh position={[0, 0.65 + 0.05 * splat, 0]} scale={[1, 0.35 + 0.25 * splat, 1]}><sphereGeometry args={[1.18, 20, 12]} /><M c="#f2e2c0" r={0.9} /></mesh>
  {splat > 0 && Array.from({length: 8}, (_, i) => <mesh key={i} position={[Math.cos(i * 0.8) * (1.2 + splat * 0.9), 0.9 + Math.sin(i * 2) * 0.2 - splat * 0.3, Math.sin(i * 0.8) * (1.2 + splat * 0.9)]} scale={0.18 * (1 - splat * 0.3)}><sphereGeometry args={[1, 8, 6]} /><M c="#f2e2c0" /></mesh>)}</group>);
export const Bar: React.FC<{p: V3; ry?: number; h?: number}> = ({p, ry = 0, h = 2.3}) => (<group position={p} rotation={[0, ry, 0]}>{[-0.9, 0.9].map((x) => <B key={x} p={[x, h / 2, 0]} s={[0.08, h, 0.08]} c="#d8202a" />)}
  <mesh position={[0, h, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 1.9, 10]} /><M c="#c8ccd4" m={0.7} r={0.3} /></mesh></group>);
export const Lectern: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}><B p={[0, 0.55, 0]} s={[0.6, 1.1, 0.4]} c="#6a3a1e" /><B p={[0, 1.12, -0.02]} r={[-0.3, 0, 0]} s={[0.7, 0.05, 0.5]} c="#7a4a26" />
  <mesh position={[0, 1.3, 0.12]} rotation={[0.6, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.35, 6]} /><M c="#222" /></mesh><mesh position={[0, 1.44, 0.22]}><sphereGeometry args={[0.04, 10, 8]} /><M c="#333" /></mesh></group>);
export const Satellite: React.FC<{p: V3; t: number}> = ({p, t}) => (<group position={p} rotation={[t * 0.3, t * 0.5, 0]}><B p={[0, 0, 0]} s={[0.8, 0.8, 1.2]} c="#d8a830" />
  {[-1, 1].map((sd) => <B key={sd} p={[sd * 1.6, 0, 0]} s={[2.2, 0.05, 0.9]} c="#1f3a8a" />)}<mesh position={[0, 0.6, 0.3]} rotation={[0.5, 0, 0]}><coneGeometry args={[0.35, 0.3, 14, 1, true]} /><meshStandardMaterial color="#e8e8e8" side={THREE.DoubleSide} /></mesh></group>);
/** space: black dome with stars + the Earth below (put the camera inside, r 140) */
export const Space: React.FC<{c: V3}> = ({c}) => { const st = React.useMemo(() => { const g = new THREE.BufferGeometry(), P: number[] = []; let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 1500; i++) { const a = r() * 6.283, e = Math.asin(r() * 2 - 1), R = 130; P.push(Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R, Math.sin(a) * Math.cos(e) * R); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g; }, []);
  return (<group position={c}><mesh renderOrder={-9} frustumCulled={false}><sphereGeometry args={[140, 32, 16]} /><meshBasicMaterial color="#050818" side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
    <points geometry={st} frustumCulled={false}><pointsMaterial color="#ffffff" size={2.4} sizeAttenuation={false} fog={false} /></points>
    <mesh position={[0, -70, 0]}><sphereGeometry args={[60, 48, 32]} /><meshStandardMaterial color="#2f7fe0" emissive="#1f5fb0" emissiveIntensity={0.35} roughness={0.8} fog={false} /></mesh>
    {[[20, -14, 18, 16], [-26, -18, 6, 20], [5, -16, -30, 14], [-10, -12, 35, 12]].map(([x, y, z, rr], i) => <mesh key={i} position={[x, y - 70 + 60 * 0.98, z]} scale={[rr, 3, rr * 0.7]}><sphereGeometry args={[1, 14, 8]} /><meshStandardMaterial color="#3fae4a" fog={false} /></mesh>)}
    <mesh position={[0, -70, 0]}><sphereGeometry args={[62.5, 48, 32]} /><meshBasicMaterial color="#8fd0ff" transparent opacity={0.18} fog={false} side={THREE.BackSide} /></mesh>
    <directionalLight position={[40, 30, 30]} intensity={2.2} /><ambientLight intensity={0.5} /></group>); };
/** night sky dome + stars (for the street at night) */
export const NightSky: React.FC = () => { const st = React.useMemo(() => { const g = new THREE.BufferGeometry(), P: number[] = []; let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) { const a = r() * 6.283, e = 0.08 + r() * 1.3, R = 780; P.push(Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R, Math.sin(a) * Math.cos(e) * R); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g; }, []);
  return (<><mesh renderOrder={-10} frustumCulled={false}><sphereGeometry args={[800, 32, 16]} /><meshBasicMaterial color="#0b1433" side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
    <points geometry={st} frustumCulled={false}><pointsMaterial color="#ffffff" size={2.2} sizeAttenuation={false} fog={false} /></points>
    <mesh position={[-200, 260, -420]}><sphereGeometry args={[28, 24, 16]} /><meshBasicMaterial color="#fff6d8" fog={false} /></mesh></>); };
/** firework bursts: [x, y, z, t0, colour] */
export const Fireworks: React.FC<{t: number; list: [number, number, number, number, string][]}> = ({t, list}) => (<>{list.map(([x, y, z, t0, c], j) => { const u = t - t0; if (u < 0 || u > 1.6) return null;
  const R = 2 + 6 * Math.sqrt(Math.min(1, u / 0.9)), fade = 1 - Math.max(0, (u - 0.8) / 0.8);
  return <group key={j} position={[x, y - u * u * 1.2, z]}>{Array.from({length: 22}, (_, i) => { const a = i * 2.4, e = Math.sin(i * 1.7) * 1.1; return <mesh key={i} position={[Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R, Math.sin(a) * Math.cos(e) * R]} scale={0.22 * fade}>
    <sphereGeometry args={[1, 6, 4]} /><meshBasicMaterial color={c} fog={false} /></mesh>; })}{u < 0.25 && <pointLight intensity={60} distance={40} color={c} />}</group>; })}</>);
