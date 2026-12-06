// 07 ESSEN WERFEN: blocky animals, food and set pieces (Roblox-toy look: chunky boxes, bright colours, big cartoon eyes).
import React from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
type V3 = [number, number, number];
const M: React.FC<{c: string; r?: number; m?: number; e?: string; ei?: number}> = ({c, r = 0.7, m = 0, e, ei = 0}) => <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? '#000000'} emissiveIntensity={ei} />;
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; rough?: number}> = ({p, s, c, r = [0, 0, 0], rough}) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><M c={c} r={rough} /></mesh>;
const Ball: React.FC<{p: V3; s: number | V3; c: string; rough?: number; seg?: number}> = ({p, s, c, rough, seg = 20}) => <mesh position={p} scale={typeof s === 'number' ? [s, s, s] : s} castShadow receiveShadow><sphereGeometry args={[1, seg, Math.round(seg * 0.7)]} /><M c={c} r={rough} /></mesh>;
/** cartoon eye: white ball + black pupil looking forward (+z) */
const Eye: React.FC<{p: V3; s: number; blink?: number; look?: number}> = ({p, s, blink = 0, look = 0}) => (<group position={p} scale={[s, s * (1 - 0.9 * blink), s]}>
  <mesh><sphereGeometry args={[1, 16, 12]} /><M c="#ffffff" r={0.3} /></mesh>
  <mesh position={[look * 0.35, 0.05, 0.72]}><sphereGeometry args={[0.45, 12, 10]} /><M c="#111111" r={0.2} /></mesh>
  <mesh position={[look * 0.35 + 0.15, 0.25, 1.0]}><sphereGeometry args={[0.13, 8, 6]} /><M c="#ffffff" e="#ffffff" ei={0.6} /></mesh>
</group>);
const blinkAt = (t: number, seed = 0) => { const u = (t + seed * 1.7) % 3.1; return u < 0.12 ? Math.sin(u / 0.12 * Math.PI) : 0; };
/** step bob for 4-legged runners */
const legs4 = (ph: number, a = 0.5) => [Math.sin(ph) * a, -Math.sin(ph) * a, -Math.sin(ph) * a, Math.sin(ph) * a];

// ---------------------------------------------------------------- animals (all face +z, feet at y=0)
export const GuineaPig: React.FC<{p: V3; ry?: number; t: number; run?: number; s?: number}> = ({p, ry = 0, t, run = 0, s = 1}) => {
  const hop = run ? Math.abs(Math.sin(t * 16)) * 0.04 : 0;
  return (<group position={[p[0], p[1] + hop, p[2]]} rotation={[0, ry, 0]} scale={s}>
    <B p={[0, 0.13, 0]} s={[0.24, 0.2, 0.36]} c="#c98a4a" rough={0.9} /><B p={[0, 0.2, -0.06]} s={[0.25, 0.1, 0.18]} c="#f4efe6" rough={0.9} />
    <B p={[0, 0.17, 0.2]} s={[0.2, 0.17, 0.12]} c="#c98a4a" rough={0.9} /><B p={[0, 0.13, 0.27]} s={[0.08, 0.06, 0.04]} c="#f0b0a8" />
    {[-0.11, 0.11].map((x) => <B key={x} p={[x, 0.27, 0.17]} s={[0.07, 0.05, 0.04]} c="#e8a090" />)}
    {[-0.065, 0.065].map((x) => <Eye key={'e' + x} p={[x, 0.2, 0.26]} s={0.034} blink={blinkAt(t, 1)} />)}
    {[[-0.08, 0.1], [0.08, 0.1], [-0.08, -0.12], [0.08, -0.12]].map(([x, z], i) => <B key={'l' + i} p={[x, 0.025, z + (run ? Math.sin(t * 16 + i * 1.6) * 0.03 : 0)]} s={[0.05, 0.05, 0.06]} c="#8a5a2a" />)}
  </group>);
};
export const Penguin: React.FC<{p: V3; ry?: number; t: number; walk?: number; s?: number; sleepy?: number}> = ({p, ry = 0, t, walk = 0, s = 1, sleepy = 0}) => {
  const w = walk ? Math.sin(t * 9) : 0;
  return (<group position={p} rotation={[0, ry, w * 0.12]} scale={s}>
    <B p={[0, 0.42, 0]} s={[0.44, 0.62, 0.36]} c="#1d2230" rough={0.5} /><B p={[0, 0.4, 0.13]} s={[0.34, 0.5, 0.12]} c="#f6f4ee" rough={0.6} />
    <B p={[0, 0.86, 0.02]} s={[0.36, 0.3, 0.32]} c="#1d2230" rough={0.5} /><B p={[0, 0.83, 0.15]} s={[0.26, 0.2, 0.08]} c="#f6f4ee" />
    <B p={[0, 0.82, 0.24]} s={[0.12, 0.07, 0.12]} c="#f29a1a" />
    {[-0.07, 0.07].map((x) => <Eye key={x} p={[x, 0.9, 0.19]} s={0.04} blink={sleepy ? 0.7 : blinkAt(t, 2)} />)}
    {[-1, 1].map((sd) => <B key={'f' + sd} p={[sd * 0.25, 0.48, 0]} r={[0, 0, sd * (0.25 + (walk ? 0.25 * Math.abs(Math.sin(t * 9)) : 0))]} s={[0.07, 0.4, 0.2]} c="#1d2230" />)}
    {[-0.1, 0.1].map((x, i) => <B key={'ft' + x} p={[x, 0.03 + (walk ? Math.max(0, Math.sin(t * 9 + i * Math.PI)) * 0.04 : 0), 0.08]} s={[0.12, 0.05, 0.2]} c="#f29a1a" />)}
  </group>);
};
export const Croc: React.FC<{p: V3; ry?: number; t: number; run?: number; jaw?: number; s?: number}> = ({p, ry = 0, t, run = 0, jaw, s = 1}) => {
  const L = legs4(t * 14, run ? 0.6 : 0), j = jaw ?? (0.15 + 0.15 * Math.max(0, Math.sin(t * 5))), wig = run ? Math.sin(t * 14) * 0.12 : Math.sin(t * 2) * 0.04;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <B p={[0, 0.3, 0]} s={[0.6, 0.32, 1.3]} c="#3f9a3a" rough={0.8} />
    {[-0.15, 0.15].map((x) => [0.4, 0.1, -0.2, -0.5].map((z) => <B key={x + ':' + z} p={[x, 0.48, z]} s={[0.12, 0.06, 0.12]} c="#2f7a2c" />))}
    <group position={[0, 0.3, -0.62]} rotation={[0, wig, 0]}><B p={[0, -0.02, -0.4]} s={[0.4, 0.24, 0.8]} c="#3f9a3a" /><B p={[0, -0.05, -0.95]} s={[0.24, 0.16, 0.5]} c="#3f9a3a" /></group>
    <group position={[0, 0.34, 0.62]}>
      <B p={[0, 0.06, 0.12]} s={[0.5, 0.26, 0.32]} c="#3f9a3a" />
      {[-0.14, 0.14].map((x) => <Eye key={x} p={[x, 0.24, 0.12]} s={0.07} blink={blinkAt(t, 3)} />)}
      <group rotation={[-j, 0, 0]} position={[0, 0.02, 0.24]}><B p={[0, 0.04, 0.3]} s={[0.4, 0.1, 0.62]} c="#3f9a3a" />{[-0.15, -0.05, 0.05, 0.15].map((x) => <B key={x} p={[x, -0.03, 0.42]} s={[0.04, 0.06, 0.04]} c="#ffffff" />)}</group>
      <group rotation={[j * 0.6, 0, 0]} position={[0, -0.06, 0.24]}><B p={[0, -0.02, 0.28]} s={[0.38, 0.08, 0.58]} c="#e8d9a8" /><B p={[0, 0.02, 0.28]} s={[0.3, 0.02, 0.5]} c="#c8384a" /></group>
    </group>
    {[[-0.34, 0.4], [0.34, 0.4], [-0.34, -0.4], [0.34, -0.4]].map(([x, z], i) => <B key={'l' + i} p={[x, 0.1, z + L[i] * 0.15]} r={[L[i], 0, 0]} s={[0.14, 0.22, 0.18]} c="#2f7a2c" />)}
  </group>);
};
export const Hippo: React.FC<{p: V3; ry?: number; t: number; mouth?: number; s?: number; sit?: boolean}> = ({p, ry = 0, t, mouth, s = 1, sit}) => {
  const mo = mouth ?? 0.25 + 0.25 * Math.max(0, Math.sin(t * 3)), br = Math.sin(t * 2.2) * 0.02;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <B p={[0, 0.75, 0]} s={[1.3, 1.0 + br, 1.9]} c="#9a86b8" rough={0.85} />
    <group position={[0, sit ? 1.15 : 1.05, 1.05]} rotation={[sit ? -0.25 : 0, 0, 0]}>
      <B p={[0, 0.1, 0]} s={[1.0, 0.6, 0.6]} c="#9a86b8" />
      {[-0.32, 0.32].map((x) => <B key={'r' + x} p={[x, 0.46, -0.1]} s={[0.16, 0.16, 0.1]} c="#8a76a8" />)}
      {[-0.22, 0.22].map((x) => <Eye key={x} p={[x, 0.42, 0.1]} s={0.09} blink={blinkAt(t, 4)} />)}
      <group position={[0, 0.0, 0.3]} rotation={[-mo * 0.5, 0, 0]}><B p={[0, 0.08, 0.28]} s={[0.9, 0.3, 0.6]} c="#b8a4d4" />{[-0.08, 0.08].map((x) => <B key={x} p={[x, 0.24, 0.5]} s={[0.06, 0.04, 0.06]} c="#5a4a70" />)}</group>
      <group position={[0, -0.12, 0.3]} rotation={[mo * 0.6, 0, 0]}><B p={[0, -0.06, 0.26]} s={[0.86, 0.18, 0.56]} c="#b8a4d4" /><B p={[0, 0.04, 0.24]} s={[0.7, 0.04, 0.44]} c="#e0607a" />{[-0.3, 0.3].map((x) => <B key={x} p={[x, 0.1, 0.48]} s={[0.08, 0.14, 0.08]} c="#ffffff" />)}</group>
    </group>
    {!sit && [[-0.45, 0.65], [0.45, 0.65], [-0.45, -0.65], [0.45, -0.65]].map(([x, z], i) => <B key={'l' + i} p={[x, 0.15, z]} s={[0.34, 0.32, 0.34]} c="#8a76a8" />)}
    <B p={[0, 0.85, -0.98]} s={[0.08, 0.08, 0.16]} c="#8a76a8" />
  </group>);
};
/** big blue whale (lies in water: belly at y=0), spout optional */
export const Whale: React.FC<{p: V3; ry?: number; t: number; spout?: number; s?: number}> = ({p, ry = 0, t, spout = 1, s = 1}) => {
  const tail = Math.sin(t * 2.4) * 0.25;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <B p={[0, 0.7, 0]} s={[2.0, 1.6, 4.2]} c="#3c6fd0" rough={0.5} /><B p={[0, 0.2, 0.2]} s={[1.9, 0.6, 3.8]} c="#dfe8f4" rough={0.6} />
    <B p={[0, 1.0, 2.25]} s={[1.8, 1.2, 0.5]} c="#3c6fd0" />
    {[-0.6, 0.6].map((x) => <Eye key={x} p={[x * 1.05, 0.95, 2.1]} s={0.16} blink={blinkAt(t, 5)} />)}
    <B p={[0, 0.45, 2.42]} s={[1.4, 0.06, 0.1]} c="#1a2a50" />
    <group position={[0, 0.8, -2.1]} rotation={[tail, 0, 0]}><B p={[0, 0, -0.7]} s={[1.0, 0.8, 1.4]} c="#3c6fd0" /><B p={[0, 0.1, -1.5]} s={[2.4, 0.18, 0.7]} c="#3c6fd0" /></group>
    {[-1, 1].map((sd) => <B key={sd} p={[sd * 1.15, 0.3, 0.9]} r={[0, 0, sd * 0.5]} s={[0.7, 0.12, 0.6]} c="#3c6fd0" />)}
    {spout > 0 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = ((t * 1.6 + i / 8) % 1); return <mesh key={'w' + i} position={[Math.sin(i * 2.4) * u * 0.6, 1.6 + u * 2.2 * spout, 0.9 + Math.cos(i * 2.4) * u * 0.6]} scale={0.22 * (1 - u * 0.5)}><sphereGeometry args={[1, 10, 8]} /><M c="#e8f6ff" e="#cfefff" ei={0.3} r={0.2} /></mesh>; })}
  </group>);
};
/** Hugo the ant (cartoon size ~25 cm so we can see him): 3 body parts, 6 legs, antennae, big eyes. mood: 0 happy, 1 determined */
export const Ant: React.FC<{p: V3; ry?: number; t: number; walk?: number; s?: number; mood?: number; hat?: boolean; wave?: number}> = ({p, ry = 0, t, walk = 0, s = 1, mood = 0, hat, wave = 0}) => {
  const ph = t * 18, bob = walk ? Math.abs(Math.sin(ph)) * 0.008 : 0, ant = Math.sin(t * 4) * 0.15;
  const legs = [-1, 1].flatMap((sd) => [0.05, 0, -0.05].map((z, i) => ({sd, z, a: walk ? Math.sin(ph + i * 2.1 + (sd > 0 ? Math.PI : 0)) * 0.5 : 0})));
  return (<group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, 0]} scale={s}>
    <Ball p={[0, 0.06, -0.09]} s={[0.05, 0.045, 0.07]} c="#3a2418" rough={0.35} />
    <Ball p={[0, 0.065, 0.0]} s={[0.03, 0.028, 0.04]} c="#3a2418" rough={0.35} />
    <group position={[0, 0.08 + (wave ? 0.01 : 0), 0.065]} rotation={[-0.15, 0, 0]}>
      <Ball p={[0, 0, 0]} s={[0.045, 0.042, 0.04]} c="#3a2418" rough={0.35} />
      {[-0.02, 0.02].map((x) => <Eye key={x} p={[x, 0.015, 0.03]} s={0.017} blink={blinkAt(t, 6)} />)}
      {mood > 0 && [-1, 1].map((sd) => <B key={'br' + sd} p={[sd * 0.02, 0.036, 0.04]} r={[0, 0, -sd * 0.5 * mood]} s={[0.02, 0.005, 0.005]} c="#111" />)}
      <B p={[0, -0.018, 0.04]} s={[0.022, 0.004, 0.004]} c={mood > 0 ? '#111' : '#d84a4a'} />
      {[-1, 1].map((sd) => <group key={'an' + sd} position={[sd * 0.015, 0.035, 0.01]} rotation={[-0.6 + (sd > 0 ? ant : -ant) + (wave && sd > 0 ? -0.8 * wave : 0), 0, sd * 0.35]}>
        <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.0025, 0.0025, 0.06, 6]} /><M c="#3a2418" /></mesh><Ball p={[0, 0.062, 0]} s={0.006} c="#3a2418" seg={8} /></group>)}
      {hat && <group position={[0, 0.05, -0.005]} rotation={[0.15, 0, 0]}><mesh position={[0, 0.003, 0]}><cylinderGeometry args={[0.035, 0.035, 0.004, 20]} /><M c="#15151a" /></mesh><mesh position={[0, 0.025, 0]}><cylinderGeometry args={[0.022, 0.022, 0.045, 20]} /><M c="#15151a" /></mesh><mesh position={[0, 0.01, 0]}><cylinderGeometry args={[0.0225, 0.0225, 0.008, 20]} /><M c="#c8202a" /></mesh></group>}
    </group>
    {hat && [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = -0.9 + i * 0.3; return <Ball key={'ch' + i} p={[Math.sin(a) * 0.028, 0.05 - Math.cos(a) * 0.012, 0.03 + Math.cos(a) * 0.006]} s={0.006} c="#ffc93a" seg={8} />; })}
    {legs.map(({sd, z, a}, i) => <group key={'lg' + i} position={[sd * 0.02, 0.06, z]} rotation={[a * 0.4, a * 0.3, sd * -1.0]}>
      <mesh position={[0, -0.03, 0]}><cylinderGeometry args={[0.003, 0.003, 0.07, 5]} /><M c="#3a2418" /></mesh></group>)}
  </group>);
};
/** the ant army: n instanced simple ants on paths. pos(i, t) -> [x, z, heading] or null */
/** the ant army: n instanced ants that look like Hugo (3 body parts, white eyes, legs, antennae). pos(i, t) -> [x, z, heading] or null.
 *  ground(x, z) = floor height there (sidewalk 0.12 etc.) */
let _antGeo: THREE.BufferGeometry | null = null;
function antGeo() {
  if (_antGeo) return _antGeo;
  const parts: THREE.BufferGeometry[] = [], col = (g: THREE.BufferGeometry, c: string) => { const cc = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
  const ball = (x: number, y: number, z: number, sx: number, sy: number, sz: number, c: string, seg = 10) => { const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)); g.scale(sx, sy, sz); g.translate(x, y, z); parts.push(col(g, c)); };
  const BR = '#4a2a1a';
  ball(0, 0.06, -0.09, 0.05, 0.045, 0.07, BR); ball(0, 0.065, 0, 0.03, 0.028, 0.04, BR); ball(0, 0.085, 0.065, 0.045, 0.042, 0.04, BR);
  for (const x of [-0.02, 0.02]) { ball(x, 0.1, 0.095, 0.017, 0.017, 0.012, '#ffffff', 8); ball(x, 0.1, 0.105, 0.008, 0.008, 0.006, '#111111', 6); }
  for (const sd of [-1, 1]) { for (const z of [0.05, 0, -0.05]) { const g = new THREE.BoxGeometry(0.075, 0.006, 0.006); g.rotateZ(sd * 0.5); g.translate(sd * 0.04, 0.035, z); parts.push(col(g, BR)); }
    const a = new THREE.BoxGeometry(0.005, 0.06, 0.005); a.rotateX(-0.5); a.rotateZ(sd * 0.35); a.translate(sd * 0.022, 0.14, 0.085); parts.push(col(a, BR)); }
  const g = mergeGeometries(parts.map((p) => p.toNonIndexed()), false)!; g.computeVertexNormals(); return (_antGeo = g);
}
export const AntSwarm: React.FC<{n: number; t: number; pos: (i: number, t: number) => [number, number, number] | null; s?: number; ground?: (x: number, z: number) => number}> = ({n, t, pos, s = 1, ground}) => {
  const mesh = React.useMemo(() => { const m = new THREE.InstancedMesh(antGeo(), new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.35}), n); m.castShadow = true; m.frustumCulled = false; return m; }, [n]);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), ax = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3(s, s, s), zero = new THREE.Vector3(0, 0, 0);
  for (let i = 0; i < n; i++) { const p = pos(i, t);
    if (!p) { m4.compose(v.set(0, -50, 0), q, zero); } else { q.setFromAxisAngle(ax, p[2]); m4.compose(v.set(p[0], (ground ? ground(p[0], p[1]) : 0) + 0.004 + Math.abs(Math.sin(t * 20 + i)) * 0.004 * s, p[1]), q, sc); }
    mesh.setMatrixAt(i, m4); }
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};

// ---------------------------------------------------------------- food (centred at origin)
export const Cookie: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <mesh castShadow><cylinderGeometry args={[0.09, 0.09, 0.025, 20]} /><M c="#d8a05a" r={0.9} /></mesh>
  {[[0.03, 0.02], [-0.04, 0.03], [0.01, -0.05], [-0.03, -0.02], [0.05, -0.02]].map(([x, z], i) => <mesh key={i} position={[x, 0.014, z]}><boxGeometry args={[0.02, 0.01, 0.02]} /><M c="#4a2a14" /></mesh>)}
</group>);
export const Pretzel: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.13, 0.03, 10, 24]} /><M c="#a8582a" r={0.5} /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.05, 0, 0.02]} rotation={[Math.PI / 2, 0, sd * 0.6]} castShadow><torusGeometry args={[0.06, 0.026, 8, 16]} /><M c="#a8582a" r={0.5} /></mesh>)}
</group>);
export const Doner: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <mesh castShadow rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.26, 14]} /><M c="#f0d8a0" r={0.9} /></mesh>
  <mesh position={[0.13, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.065, 0.065, 0.03, 14]} /><M c="#8a4a2a" /></mesh>
  <mesh position={[0.15, 0.03, 0]}><boxGeometry args={[0.03, 0.04, 0.1]} /><M c="#5aa83c" /></mesh><mesh position={[0.15, -0.02, 0.02]}><boxGeometry args={[0.03, 0.03, 0.06]} /><M c="#e0302a" /></mesh>
</group>);
let _schGeo: THREE.BufferGeometry | null = null, _schMat: THREE.Material | null = null;
/** a real Wiener schnitzel: irregular cutlet shape, golden breadcrumb crust (texture + bumps), lemon slice + parsley */
export const Schnitzel: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => {
  if (!_schGeo) { const sh = new THREE.Shape(); const N = 28;
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, rr = 1 + 0.12 * Math.sin(a * 3 + 1) + 0.07 * Math.sin(a * 7) - (a > 4.2 && a < 5.0 ? 0.18 * Math.sin((a - 4.2) / 0.8 * Math.PI) : 0);
      const x = Math.cos(a) * 0.2 * rr, y = Math.sin(a) * 0.13 * rr; if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y); }
    const g = new THREE.ExtrudeGeometry(sh, {depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 3, curveSegments: 4});
    g.rotateX(-Math.PI / 2); g.center(); const pa = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); pa.setY(i, pa.getY(i) + 0.006 * Math.sin(x * 60) * Math.cos(z * 70) + 0.01 * Math.sin(x * 9)); }
    g.computeVertexNormals(); const uv = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.2 + 0.5, uv.getY(i) * 2.2 + 0.5);
    const c = document.createElement('canvas'); c.width = c.height = 256; const x2 = c.getContext('2d')!; x2.fillStyle = '#d99a3c'; x2.fillRect(0, 0, 256, 256);
    let sd = 3; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2600; i++) { const v = rn(); x2.fillStyle = v < 0.35 ? '#b86e22' : v < 0.7 ? '#f0c060' : v < 0.85 ? '#8f4f16' : '#fbe09a'; const r2 = 1 + rn() * 3; x2.beginPath(); x2.arc(rn() * 256, rn() * 256, r2, 0, 7); x2.fill(); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    _schGeo = g; _schMat = new THREE.MeshStandardMaterial({map: tx, roughness: 0.85, bumpMap: tx, bumpScale: 0.004}); }
  return (<group position={p} rotation={r} scale={s}>
    <mesh geometry={_schGeo!} material={_schMat!} castShadow />
    <group position={[0.07, 0.022, 0.03]} rotation={[0.08, 0, 0.05]}><mesh><cylinderGeometry args={[0.035, 0.035, 0.008, 20]} /><M c="#f2e04a" r={0.4} /></mesh><mesh position={[0, 0.002, 0]}><cylinderGeometry args={[0.028, 0.028, 0.009, 20]} /><M c="#fbf4c8" r={0.4} /></mesh></group>
    {[[0.02, 0.05], [0.035, 0.06], [0.01, 0.065]].map(([x, z], i) => <mesh key={i} position={[x, 0.024, z]} scale={0.012}><sphereGeometry args={[1, 8, 6]} /><M c="#3f9a2a" /></mesh>)}
  </group>);
};
export const Cake: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  {[[0.3, 0.18, 0.09], [0.22, 0.16, 0.26], [0.14, 0.14, 0.41]].map(([rr, h, y], i) => <group key={i}>
    <mesh position={[0, y, 0]} castShadow><cylinderGeometry args={[rr, rr, h, 28]} /><M c="#fbf6ee" r={0.6} /></mesh>
    <mesh position={[0, y - h / 2 + 0.015, 0]}><torusGeometry args={[rr, 0.018, 8, 28]} /><M c="#f2a8c8" /></mesh>
    {[0, 1, 2, 3, 4, 5].map((k) => <mesh key={k} position={[Math.cos(k * 1.05) * rr * 0.8, y + h / 2 + 0.02, Math.sin(k * 1.05) * rr * 0.8]}><sphereGeometry args={[0.025, 8, 6]} /><M c="#d82a3a" r={0.3} /></mesh>)}
  </group>)}
  <mesh position={[0, 0.52, 0]}><boxGeometry args={[0.03, 0.08, 0.03]} /><M c="#222" /></mesh><mesh position={[0.04, 0.52, 0]}><boxGeometry args={[0.03, 0.08, 0.03]} /><M c="#f6f6f6" /></mesh>
</group>);
export const Pea: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => <mesh position={p} scale={0.03 * s} castShadow><sphereGeometry args={[1, 16, 12]} /><M c="#6fcf3a" r={0.4} /></mesh>;
export const Melon: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => {
  const mat = React.useMemo(() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d')!; g.fillStyle = '#3f8a2a'; g.fillRect(0, 0, 128, 64);
    g.fillStyle = '#1f5a1a'; for (let i = 0; i < 8; i++) { g.beginPath(); for (let y = 0; y <= 64; y += 4) g.lineTo(i * 16 + 4 + Math.sin(y * 0.4) * 2, y); for (let y = 64; y >= 0; y -= 4) g.lineTo(i * 16 + 10 + Math.sin(y * 0.4) * 2, y); g.fill(); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.5}); }, []);
  return <mesh position={p} rotation={r} scale={[0.2 * (s), 0.17 * s, 0.17 * s]} material={mat} castShadow><sphereGeometry args={[1, 20, 14]} /></mesh>;
};
export const Fries: React.FC<{p: V3; r?: V3; s?: number; box?: boolean}> = ({p, r = [0, 0, 0], s = 1, box = true}) => (<group position={p} rotation={r} scale={s}>
  {box && <mesh position={[0, 0.05, 0]} castShadow><boxGeometry args={[0.1, 0.1, 0.06]} /><M c="#d82a2a" /></mesh>}
  {[-0.03, -0.01, 0.01, 0.03].map((x, i) => <mesh key={i} position={[x, box ? 0.12 : 0, (i % 2) * 0.012]} rotation={[0, 0, (i - 1.5) * 0.12]} castShadow><boxGeometry args={[0.012, box ? 0.1 : 0.012, box ? 0.012 : 0.09]} /><M c="#f6cf4a" /></mesh>)}
</group>);
export const Roll: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => <mesh position={p} scale={[0.07 * s, 0.045 * s, 0.05 * s]} castShadow><sphereGeometry args={[1, 14, 10]} /><M c="#d89040" r={0.8} /></mesh>;

/** food by name (for the big throwing contest) */
export const FOODS = ['cookie', 'pretzel', 'doner', 'schnitzel', 'cake', 'melon', 'fries'] as const;
export const Food: React.FC<{k: string; p: V3; r?: V3; s?: number}> = ({k, p, r, s}) => k === 'cookie' ? <Cookie p={p} r={r} s={s} /> : k === 'pretzel' ? <Pretzel p={p} r={r} s={s} /> : k === 'doner' ? <Doner p={p} r={r} s={s} />
  : k === 'schnitzel' ? <Schnitzel p={p} r={r} s={s} /> : k === 'cake' ? <Cake p={p} r={r} s={s} /> : k === 'melon' ? <Melon p={p} r={r} s={s} /> : <Fries p={p} r={r} s={s} />;

// ---------------------------------------------------------------- set pieces
const canvasMat = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.7}); };
export const Fence: React.FC<{p: V3; len: number; gap?: number}> = ({p, len, gap = 0}) => {
  const n = Math.round(len / 0.32), out: React.ReactNode[] = [];
  for (let i = 0; i <= n; i++) { const x = -len / 2 + i * len / n; if (gap && Math.abs(x) < gap / 2) continue; out.push(<B key={i} p={[x, 0.5, 0]} s={[0.12, 1.0, 0.05]} c="#fbfaf5" rough={0.6} />); }
  return (<group position={p}>{out}{[0.3, 0.75].map((y) => gap ? [-1, 1].map((sd) => <B key={y + ':' + sd} p={[sd * (len + gap) / 4, y, -0.04]} s={[(len - gap) / 2, 0.08, 0.03]} c="#f0ede4" />) : <B key={y} p={[0, y, -0.04]} s={[len, 0.08, 0.03]} c="#f0ede4" />)}</group>);
};
const stainMat = (() => { let m: THREE.Material | null = null; return () => m ?? (m = canvasMat(128, 256, (g) => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, 128, 256);
  g.beginPath(); g.moveTo(10, 250); g.lineTo(10, 64); g.arc(64, 64, 54, Math.PI, 0); g.lineTo(118, 250); g.closePath(); g.fillStyle = '#2a3a8a'; g.fill();
  const cs = ['#d84a3a', '#3a8ad8', '#f2c230', '#4ab860', '#a85ad8']; for (let y = 20; y < 250; y += 26) for (let x = 16; x < 112; x += 24) { g.fillStyle = cs[(x + y) % 5]; g.globalAlpha = 0.85; g.fillRect(x, y, 20, 22); }
  g.globalAlpha = 1; g.strokeStyle = '#3a3020'; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 10); g.lineTo(64, 250); g.moveTo(10, 140); g.lineTo(118, 140); g.stroke(); })); })();
const roseMat = (() => { let m: THREE.Material | null = null; return () => m ?? (m = canvasMat(256, 256, (g) => { g.translate(128, 128); g.fillStyle = '#2a3a8a'; g.beginPath(); g.arc(0, 0, 124, 0, 7); g.fill();
  const cs = ['#d84a3a', '#3a8ad8', '#f2c230', '#4ab860']; for (let k = 0; k < 12; k++) { g.rotate(Math.PI / 6); g.fillStyle = cs[k % 4]; g.beginPath(); g.ellipse(0, -70, 20, 46, 0, 0, 7); g.fill(); }
  g.fillStyle = '#f2c230'; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.strokeStyle = '#e8e0c8'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 122, 0, 7); g.stroke(); })); })();
const doorMat = (() => { let m: THREE.Material | null = null; return () => m ?? (m = canvasMat(256, 384, (g) => { g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, 256, 384);
  g.beginPath(); g.moveTo(16, 384); g.lineTo(16, 128); g.arc(128, 128, 112, Math.PI, 0); g.lineTo(240, 384); g.closePath(); g.fillStyle = '#6a3a1c'; g.fill();
  g.strokeStyle = '#4a2610'; g.lineWidth = 6; for (let x = 40; x < 230; x += 26) { g.beginPath(); g.moveTo(x, 60); g.lineTo(x, 384); g.stroke(); }
  g.strokeStyle = '#c8a050'; g.lineWidth = 8; g.beginPath(); g.moveTo(128, 30); g.lineTo(128, 384); g.stroke(); [176, 300].forEach((y) => { g.beginPath(); g.moveTo(16, y); g.lineTo(240, y); g.stroke(); });
  g.fillStyle = '#ffd040'; [108, 148].forEach((x) => { g.beginPath(); g.arc(x, 240, 9, 0, 7); g.fill(); }); })); })();
/** village church: nave with gable roof, stained-glass arched windows, rose window, arched double door with lamps, steps,
 *  tower with clock, open belfry + bell, spire, golden cross. Front (tower) faces +z. */
export const Church: React.FC<{p: V3; ry?: number; t?: number}> = ({p, ry = 0, t = 0}) => {
  const roof = '#c8402a', wall = '#f6f1e6', trim = '#d8cfba';
  const gable = React.useMemo(() => { const s = new THREE.Shape(); s.moveTo(-4, 0); s.lineTo(4, 0); s.lineTo(0, 3.6); s.closePath(); const g = new THREE.ExtrudeGeometry(s, {depth: 11.6, bevelEnabled: false}); g.translate(0, 0, -5.8); return g; }, []);
  const bell = Math.sin(t * 3) * 0.25;
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 3.2, 0]} s={[7, 6.4, 11]} c={wall} rough={0.8} />
    <mesh geometry={gable} position={[0, 6.4, 0]} castShadow receiveShadow><M c={roof} r={0.6} /></mesh>
    <mesh position={[0, 6.4, 0]} castShadow><boxGeometry args={[8.1, 0.18, 11.7]} /><M c="#fbfaf5" /></mesh>
    {[-3.51, 3.51].map((x) => [3, 0, -3].map((z) => <mesh key={x + ':' + z} position={[x, 3.4, z]} rotation={[0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={stainMat()}><planeGeometry args={[1.1, 2.6]} /></mesh>))}
    {[-3.5, 3.5].map((x) => [4.6, 1.5, -1.5, -4.6].map((z) => <B key={'bt' + x + z} p={[x * 1.02, 2.6, z]} s={[0.3, 5.2, 0.4]} c={trim} />))}
    <mesh position={[0, 7.3, 5.82]} material={roseMat()}><circleGeometry args={[1.1, 32]} /></mesh>
    <B p={[0, 7.85, 6.4]} s={[3.6, 15.7, 3.6]} c={wall} rough={0.8} />
    {[3.2, 9.4, 15.5].map((y) => <B key={'band' + y} p={[0, y, 6.4]} s={[3.75, 0.2, 3.75]} c={trim} />)}
    <mesh position={[0, 1.5, 8.22]} material={doorMat()}><planeGeometry args={[2.2, 3.1]} /></mesh>
    {[-1.35, 1.35].map((x) => <group key={'lamp' + x} position={[x, 2.3, 8.3]}><B p={[0, 0, -0.05]} s={[0.08, 0.3, 0.12]} c="#222" /><mesh position={[0, 0.25, 0.08]}><boxGeometry args={[0.2, 0.3, 0.2]} /><M c="#fff2c0" e="#ffd880" ei={0.8} /></mesh><B p={[0, 0.43, 0.08]} s={[0.26, 0.06, 0.26]} c="#222" /></group>)}
    {[0, 1, 2].map((i) => <B key={'st' + i} p={[0, 0.1 + i * 0.12, 8.95 + 0.9 - i * 0.3]} s={[3.2 - i * 0.4, 0.24 + i * 0.24, 0.6 + i * 0.3]} c="#c8c4ba" />)}
    <mesh position={[0, 12.4, 8.22]}><circleGeometry args={[0.85, 32]} /><M c="#fbfbf4" /></mesh>
    <mesh position={[0, 12.4, 8.21]}><ringGeometry args={[0.85, 0.98, 32]} /><M c="#c8a050" m={0.5} /></mesh>
    <B p={[0, 12.6, 8.25]} s={[0.07, 0.5, 0.02]} c="#222" /><B p={[0.18, 12.4, 8.25]} r={[0, 0, 1.2]} s={[0.06, 0.4, 0.02]} c="#222" />
    {/* corner quoins (Eckquader) */}
    {[-1, 1].map((sx) => [-1, 1].map((sz) => Array.from({length: 19}, (_, k) => <B key={'q' + sx + sz + k} p={[sx * 1.81, 0.4 + k * 0.8, 6.4 + sz * 1.81]} s={[k % 2 ? 0.5 : 0.75, 0.38, k % 2 ? 0.75 : 0.5]} c="#e2d8c2" />)))}
    {/* slit windows on the tower */}
    {[4.6, 7.4].map((y) => <B key={'sl' + y} p={[0, y, 8.21]} s={[0.28, 1.1, 0.04]} c="#2a2a38" />)}
    {[-1, 1].map((sx) => [4.6, 7.4].map((y) => <B key={'ss' + sx + y} p={[sx * 1.81, y, 6.4]} s={[0.04, 1.1, 0.28]} c="#2a2a38" />))}
    {/* clock on all four sides */}
    {[[1.82, 6.4, Math.PI / 2], [-1.82, 6.4, -Math.PI / 2], [0, 4.58, Math.PI]].map(([x, z, r], i) => <group key={'clk' + i} position={[x, 12.4, z]} rotation={[0, r, 0]}>
      <mesh><circleGeometry args={[0.85, 32]} /><M c="#fbfbf4" /></mesh><mesh position={[0, 0, -0.01]}><ringGeometry args={[0.85, 0.98, 32]} /><M c="#c8a050" m={0.5} /></mesh>
      <B p={[0, 0.2, 0.03]} s={[0.07, 0.5, 0.02]} c="#222" /><B p={[0.18, 0, 0.03]} r={[0, 0, 1.2]} s={[0.06, 0.4, 0.02]} c="#222" /></group>)}
    {/* gallery with railing under the belfry */}
    <B p={[0, 15.6, 6.4]} s={[4.5, 0.22, 4.5]} c={trim} />
    {[-1, 1].map((sd) => <B key={'rlx' + sd} p={[0, 16.05, 6.4 + sd * 2.18]} s={[4.4, 0.06, 0.06]} c="#5a4a3a" />)}{[-1, 1].map((sd) => <B key={'rlz' + sd} p={[sd * 2.18, 16.05, 6.4]} s={[0.06, 0.06, 4.4]} c="#5a4a3a" />)}
    {Array.from({length: 9}, (_, k) => -2.0 + k * 0.5).flatMap((u) => [[u, 2.18], [u, -2.18], [2.18, u], [-2.18, u]]).map(([x, z], i) => <B key={'rp' + i} p={[x, 15.88, 6.4 + z]} s={[0.05, 0.4, 0.05]} c="#5a4a3a" />)}
    {/* belfry: corner pillars + arched sound openings with wooden louvres (the bell hangs behind) */}
    {[[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]].map(([x, z], i) => <B key={'pil' + i} p={[x, 17.35, 6.4 + z]} s={[0.6, 3.3, 0.6]} c={wall} />)}
    {[0, 1, 2, 3].map((k) => <group key={'arch' + k} position={[0, 0, 6.4]} rotation={[0, k * Math.PI / 2, 0]}>
      <B p={[0, 18.75, 1.62]} s={[3.0, 0.5, 0.36]} c={wall} />
      <mesh position={[0, 18.5, 1.81]}><ringGeometry args={[1.05, 1.2, 24, 1, 0, Math.PI]} /><M c={trim} /></mesh>
      {[16.2, 16.55, 16.9].map((y) => <B key={y} p={[0, y, 1.55]} r={[0.55, 0, 0]} s={[2.3, 0.05, 0.36]} c="#6a4a2a" />)}</group>)}
    <B p={[0, 15.72, 6.4]} s={[3.6, 0.04, 3.6]} c="#8a7a62" />
    <B p={[0, 15.7, 6.4]} s={[3.6, 0.3, 3.6]} c={trim} /><B p={[0, 19.0, 6.4]} s={[3.9, 0.3, 3.9]} c={trim} />
    <group position={[0, 18.3, 6.4]} rotation={[bell, 0, 0]}><mesh position={[0, -0.6, 0]} castShadow><cylinderGeometry args={[0.35, 0.75, 1.0, 20, 1, true]} /><meshStandardMaterial color="#c8902a" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.1, 0]}><sphereGeometry args={[0.36, 16, 8, 0, 6.3, 0, Math.PI / 2]} /><M c="#c8902a" m={0.8} r={0.3} /></mesh><mesh position={[0, -1.15, 0]}><sphereGeometry args={[0.12, 10, 8]} /><M c="#8a6020" m={0.6} /></mesh></group>
    <mesh position={[0, 22.4, 6.4]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.75, 6.5, 4]} /><M c={roof} r={0.6} /></mesh>
    {/* spire dormers (Gauben) */}
    {[0, 1, 2, 3].map((k) => <group key={'gb' + k} position={[0, 0, 6.4]} rotation={[0, k * Math.PI / 2, 0]}><group position={[0, 20.4, 1.15]}>
      <B p={[0, 0, 0]} s={[0.6, 0.7, 0.6]} c={wall} /><B p={[0, 0, 0.31]} s={[0.32, 0.42, 0.02]} c="#2a2a38" />
      <mesh position={[0, 0.5, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.5, 0.35, 4]} /><M c={roof} /></mesh></group></group>)}
    {/* tower ball, weather rooster, cross */}
    <B p={[0, 26.4, 6.4]} s={[0.09, 2.4, 0.09]} c="#c8a050" />
    <mesh position={[0, 25.75, 6.4]}><sphereGeometry args={[0.3, 16, 12]} /><M c="#ffc93a" m={0.7} r={0.25} /></mesh>
    <group position={[0, 26.55, 6.4]} rotation={[0, t * 0.15, 0]}>
      <B p={[0, 0, 0]} s={[0.05, 0.32, 0.5]} c="#ffc93a" /><B p={[0, 0.25, 0.2]} s={[0.05, 0.22, 0.16]} c="#ffc93a" /><B p={[0, 0.4, 0.22]} s={[0.05, 0.09, 0.12]} c="#e0302a" />
      <B p={[0, 0.1, -0.33]} r={[0.6, 0, 0]} s={[0.05, 0.4, 0.22]} c="#ffc93a" /><B p={[0, 0.23, 0.33]} s={[0.05, 0.05, 0.12]} c="#f29a1a" /></group>
    <B p={[0, 27.35, 6.4]} s={[0.12, 0.9, 0.12]} c="#ffc93a" /><B p={[0, 27.55, 6.4]} s={[0.55, 0.12, 0.12]} c="#ffc93a" />
  </group>);
};
export const Pond: React.FC<{p: V3; r: number; t: number; splash?: number}> = ({p, r, t, splash = 0}) => (<group position={p}>
  <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[r + 0.25, 32]} /><M c="#9a9a92" r={0.9} /></mesh>
  <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[r, 32]} /><meshStandardMaterial color="#4aa8d8" roughness={0.12} metalness={0.1} /></mesh>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <B key={i} p={[Math.cos(i * 0.785) * (r + 0.2), 0.08, Math.sin(i * 0.785) * (r + 0.2)]} r={[0, i, 0]} s={[0.35, 0.16, 0.28]} c="#a8a8a0" />)}
  {splash > 0 && splash < 1 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = i * 0.52, u = splash; return <mesh key={'s' + i} position={[Math.cos(a) * u * 1.2, 0.1 + 1.6 * u * (1 - u) * 4 * (0.6 + 0.4 * Math.sin(i * 3)), Math.sin(a) * u * 1.2]} scale={0.1 * (1 - u * 0.6)}><sphereGeometry args={[1, 8, 6]} /><M c="#cfeeff" e="#bfe8ff" ei={0.3} /></mesh>; })}
  {[0, 1].map((i) => <mesh key={'lp' + i} position={[-r * 0.5 + i * 0.4, 0.075, r * 0.3 - i * 0.5]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.2, 12]} /><M c="#4fb043" /></mesh>)}
</group>);
export const Pool: React.FC<{p: V3; w: number; d: number}> = ({p, w, d}) => (<group position={p}>
  {[[0, -d / 2], [0, d / 2]].map(([x, z], i) => <B key={'a' + i} p={[x, 0.15, z]} s={[w + 0.5, 0.3, 0.25]} c="#f4f0e6" />)}
  {[[-w / 2, 0], [w / 2, 0]].map(([x, z], i) => <B key={'b' + i} p={[x, 0.15, z]} s={[0.25, 0.3, d + 0.5]} c="#f4f0e6" />)}
  <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[w, d]} /><meshStandardMaterial color="#3fc8e8" roughness={0.1} metalness={0.1} /></mesh>
  <B p={[w / 2 - 0.4, 0.55, -d / 2 - 0.05]} s={[0.05, 0.7, 0.05]} c="#c8ccd4" /><B p={[w / 2 - 0.9, 0.55, -d / 2 - 0.05]} s={[0.05, 0.7, 0.05]} c="#c8ccd4" />
</group>);
export const Tub: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.45, 0]} s={[1.0, 0.6, 2.0]} c="#fbfbf8" rough={0.25} />
  <mesh position={[0, 0.76, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.82, 1.8]} /><meshStandardMaterial color="#9fe0f5" roughness={0.1} /></mesh>
  {[[-0.4, -0.85], [0.4, -0.85], [-0.4, 0.85], [0.4, 0.85]].map(([x, z], i) => <B key={i} p={[x, 0.08, z]} s={[0.14, 0.16, 0.14]} c="#d8b23a" />)}
  {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={'b' + i} position={[Math.sin(i * 2.1) * 0.4, 0.82, Math.cos(i * 1.3) * 0.8]} scale={0.1}><sphereGeometry args={[1, 8, 6]} /><M c="#ffffff" e="#ffffff" ei={0.3} /></mesh>)}
</group>);
export const Grill: React.FC<{p: V3; smoke?: number; t?: number}> = ({p, smoke = 1, t = 0}) => (<group position={p}>
  <mesh position={[0, 0.85, 0]} castShadow><sphereGeometry args={[0.35, 18, 10, 0, 6.3, Math.PI / 2, Math.PI / 2]} /><M c="#222226" r={0.4} m={0.3} /></mesh>
  <mesh position={[0, 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.33, 20]} /><M c="#e05a1a" e="#ff5a1a" ei={0.8} /></mesh>
  {[0, 2.1, 4.2].map((a) => <B key={a} p={[Math.cos(a) * 0.2, 0.35, Math.sin(a) * 0.2]} r={[Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]} s={[0.04, 0.75, 0.04]} c="#333" />)}
  {smoke > 0 && [0, 1, 2, 3, 4].map((i) => { const u = (t * 0.5 + i / 5) % 1; return <mesh key={'s' + i} position={[Math.sin(i * 2 + t) * 0.1, 1.0 + u * 1.4, 0]} scale={0.12 + u * 0.2}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#e8e8e8" transparent opacity={0.5 * (1 - u)} depthWrite={false} /></mesh>; })}
</group>);
export const Banner: React.FC<{p: V3; w: number; text: string; sub?: string}> = ({p, w, text, sub}) => {
  const mat = React.useMemo(() => canvasMat(1600, 300, (g) => { g.fillStyle = '#d8202a'; g.fillRect(0, 0, 1600, 300); g.strokeStyle = '#ffd21f'; g.lineWidth = 16; g.strokeRect(14, 14, 1572, 272);
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '900 150px "Arial Black", Arial, sans-serif'; g.fillText(text, 800, sub ? 170 : 200);
    if (sub) { g.fillStyle = '#ffd21f'; g.font = '900 70px "Arial Black", Arial, sans-serif'; g.fillText(sub, 800, 260); } }), [text, sub]);
  return (<group position={p}>
    {[-1, 1].map((sd) => <B key={sd} p={[0, -2.5, sd * w / 2]} s={[0.14, 7, 0.14]} c="#6a6f7a" />)}
    <mesh position={[0, 0.3, 0]} rotation={[0, -Math.PI / 2, 0]} material={mat}><planeGeometry args={[w - 0.4, 1.6]} /></mesh>
    <mesh position={[0.01, 0.3, 0]} rotation={[0, Math.PI / 2, 0]} material={mat}><planeGeometry args={[w - 0.4, 1.6]} /></mesh>
  </group>);
};
export const RoadSign: React.FC<{p: V3; ry?: number; text: string; col?: string}> = ({p, ry = 0, text, col = '#1a5ac8'}) => {
  const mat = React.useMemo(() => canvasMat(800, 300, (g) => { g.fillStyle = col; g.fillRect(0, 0, 800, 300); g.strokeStyle = '#fff'; g.lineWidth = 14; g.strokeRect(16, 16, 768, 268);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '900 120px "Arial Black", Arial, sans-serif'; g.fillText(text, 400, 195); }), [text, col]);
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 1.5, -0.06]} s={[0.1, 3.0, 0.1]} c="#6a6f7a" />
    <mesh position={[0, 3.0, 0]} material={mat}><planeGeometry args={[2.4, 0.9]} /></mesh><B p={[0, 3.0, -0.03]} s={[2.45, 0.95, 0.04]} c="#555a66" />
  </group>);
};
export const Podium: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const mat = React.useMemo(() => canvasMat(800, 260, (g) => { g.fillStyle = '#1c255e'; g.fillRect(0, 0, 800, 260); g.strokeStyle = '#ffd21f'; g.lineWidth = 12; g.strokeRect(10, 10, 780, 240);
    g.textAlign = 'center'; g.fillStyle = '#ffd21f'; g.font = '900 88px "Arial Black", Arial, sans-serif'; g.fillText('BÜRGERMEISTER', 400, 160); }), []);
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.55, 0]} s={[1.6, 1.1, 0.8]} c="#c8a050" rough={0.5} /><mesh position={[0, 0.65, 0.41]} material={mat}><planeGeometry args={[1.5, 0.48]} /></mesh>
    <B p={[0, 1.12, 0]} s={[1.7, 0.06, 0.9]} c="#8a5a2a" />
    {[-0.5, 0.5].map((x) => <mesh key={x} position={[x, 1.6, -0.2]}><cylinderGeometry args={[0.02, 0.02, 1.0, 6]} /><M c="#999" /></mesh>)}
  </group>);
};
export const CellarDoor: React.FC<{p: V3; open: number}> = ({p, open}) => (<group position={p}>
  <B p={[0, 0.25, 0]} s={[1.6, 0.5, 1.4]} c="#9a9a92" />
  <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.3, 1.1]} /><M c="#111" /></mesh>
  {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.66, 0.52, 0]} rotation={[0, 0, -sd * open * 1.8]}><B p={[-sd * 0.33, 0.02, 0]} s={[0.64, 0.05, 1.1]} c="#7a2a1a" /></group>)}
</group>);
/** a shaking crowd banner of food items laid on a table for the contest */
export const Table: React.FC<{p: V3; ry?: number; items?: string[]}> = ({p, ry = 0, items = []}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.75, 0]} s={[2.0, 0.06, 0.8]} c="#f2f2ee" />{[[-0.9, -0.3], [0.9, -0.3], [-0.9, 0.3], [0.9, 0.3]].map(([x, z], i) => <B key={i} p={[x, 0.37, z]} s={[0.05, 0.74, 0.05]} c="#888" />)}
  {items.map((k, i) => <Food key={i} k={k} p={[-0.7 + i * 0.35, 0.82, 0]} s={0.8} />)}
</group>);

/** a proper little cat (about 45 cm): rounded body, head with ears + big eyes + pink nose + whiskers, tabby stripes, curled tail, running legs */
export const Cat: React.FC<{p: V3; ry?: number; t: number; run?: boolean; s?: number}> = ({p, ry = 0, t, run = false, s = 1}) => {
  const ph = run ? t * 16 : 0, bob = run ? Math.abs(Math.sin(ph)) * 0.025 : 0, fur = '#f0a050', dark = '#c46a24', cream = '#fbe6c8';
  return (<group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, 0]} scale={s}>
    <Ball p={[0, 0.2, 0]} s={[0.11, 0.1, 0.19]} c={fur} rough={0.85} />
    <Ball p={[0, 0.17, 0.03]} s={[0.09, 0.07, 0.14]} c={cream} rough={0.9} />
    {[-0.08, 0, 0.08].map((z) => <B key={'st' + z} p={[0, 0.295, z]} s={[0.12, 0.012, 0.03]} c={dark} />)}
    <group position={[0, 0.32, 0.19]} rotation={[run ? 0.15 : 0, 0, 0]}>
      <Ball p={[0, 0, 0]} s={[0.095, 0.085, 0.085]} c={fur} rough={0.85} />
      <Ball p={[0, -0.03, 0.06]} s={[0.05, 0.035, 0.035]} c={cream} />
      {[-1, 1].map((sd) => <mesh key={'ear' + sd} position={[sd * 0.05, 0.085, -0.005]} rotation={[0, 0, -sd * 0.25]} castShadow><coneGeometry args={[0.035, 0.07, 4]} /><M c={fur} /></mesh>)}
      {[-1, 1].map((sd) => <mesh key={'ei' + sd} position={[sd * 0.05, 0.082, 0.008]} rotation={[0, 0, -sd * 0.25]}><coneGeometry args={[0.02, 0.045, 4]} /><M c="#f4a8b0" /></mesh>)}
      {[-0.035, 0.035].map((x) => <Eye key={'e' + x} p={[x, 0.015, 0.07]} s={0.022} blink={blinkAt(t, 7)} />)}
      <B p={[0, -0.012, 0.094]} s={[0.018, 0.012, 0.01]} c="#e86a80" />
      {[-1, 1].map((sd) => [0.008, -0.008].map((dy) => <B key={'w' + sd + dy} p={[sd * 0.06, -0.02 + dy, 0.075]} r={[0, sd * 0.15, sd * dy * 8]} s={[0.07, 0.002, 0.002]} c="#ffffff" />))}
    </group>
    {[[-0.06, 0.12], [0.06, 0.12], [-0.06, -0.12], [0.06, -0.12]].map(([x, z], i) => { const a = run ? Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? 1.2 : 0)) * 0.6 : 0;
      return <group key={'l' + i} position={[x, 0.15, z]} rotation={[a, 0, 0]}><B p={[0, -0.07, 0]} s={[0.045, 0.14, 0.05]} c={fur} /><B p={[0, -0.14, 0.012]} s={[0.05, 0.025, 0.065]} c={cream} /></group>; })}
    {[0, 1, 2, 3, 4, 5].map((i) => { const u = i / 5, a = 0.6 + u * 1.6 + Math.sin(t * 4) * 0.2 * u; return <Ball key={'tl' + i} p={[Math.sin(t * 3 + u * 2) * 0.03 * u, 0.24 + Math.sin(a) * 0.18 * u, -0.18 - Math.cos(a) * 0.12 * u - u * 0.04]} s={0.024} c={i > 3 ? dark : fur} seg={8} />; })}
  </group>);
};
/** the mayor's garden furniture: table + chairs + parasol, two loungers, flower beds */
export const GardenSet: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 0.74, 0]} castShadow><cylinderGeometry args={[0.6, 0.6, 0.05, 24]} /><M c="#fbfaf5" /></mesh>
  <B p={[0, 0.37, 0]} s={[0.08, 0.72, 0.08]} c="#888" />
  {[0, 1, 2, 3].map((k) => { const a = k * Math.PI / 2 + 0.4, x = Math.cos(a) * 0.95, z = Math.sin(a) * 0.95; return <group key={k} position={[x, 0, z]} rotation={[0, -a - Math.PI / 2, 0]}>
    <B p={[0, 0.45, 0]} s={[0.45, 0.05, 0.45]} c="#2f7ee8" /><B p={[0, 0.75, -0.2]} s={[0.45, 0.55, 0.05]} c="#2f7ee8" />{[[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].map(([lx, lz], i) => <B key={i} p={[lx, 0.22, lz]} s={[0.04, 0.45, 0.04]} c="#ddd" />)}</group>; })}
  <B p={[0, 1.3, 0]} s={[0.05, 2.6, 0.05]} c="#ddd" />
  <mesh position={[0, 2.5, 0]} castShadow><coneGeometry args={[1.5, 0.55, 8, 1, true]} /><meshStandardMaterial color="#e0302a" roughness={0.7} side={THREE.DoubleSide} /></mesh>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <mesh key={'pr' + k} position={[Math.cos(k * 0.785) * 1.38, 2.22, Math.sin(k * 0.785) * 1.38]}><boxGeometry args={[0.3, 0.12, 0.02]} /><M c={k % 2 ? '#ffffff' : '#e0302a'} /></mesh>)}
</group>);
export const Lounger: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.3, 0]} s={[0.7, 0.08, 1.4]} c="#fbfaf5" /><B p={[0, 0.55, -0.6]} r={[-0.6, 0, 0]} s={[0.7, 0.08, 0.6]} c="#fbfaf5" />
  <B p={[0, 0.36, 0.1]} s={[0.62, 0.05, 1.2]} c="#f2b632" />{[[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.6], [0.3, 0.6]].map(([x, z], i) => <B key={i} p={[x, 0.13, z]} s={[0.05, 0.26, 0.05]} c="#bbb" />)}
</group>);
export const Hedge: React.FC<{p: V3; len: number; h?: number; ry?: number}> = ({p, len, h = 0.8, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[len, h, 0.6]} /><M c="#3f9a3a" r={0.95} /></mesh>
  {Array.from({length: Math.max(2, Math.round(len / 0.7))}, (_, i) => <mesh key={i} position={[-len / 2 + 0.35 + i * 0.7, h, 0]} scale={[0.4, 0.22, 0.34]} castShadow><sphereGeometry args={[1, 10, 8]} /><M c={i % 2 ? '#4fb043' : '#3f9a3a'} r={0.95} /></mesh>)}
</group>);
export const FlowerBed: React.FC<{p: V3; len: number}> = ({p, len}) => (<group position={p}>
  <B p={[0, 0.06, 0]} s={[len, 0.12, 0.6]} c="#6a4a2a" />
  {Array.from({length: Math.round(len / 0.25)}, (_, i) => <mesh key={i} position={[-len / 2 + 0.12 + i * 0.25, 0.25, (i % 2 ? 0.12 : -0.12)]} scale={0.07}><sphereGeometry args={[1, 8, 6]} /><M c={['#e0302a', '#f2b632', '#e86ab0', '#8a4fd8', '#ffffff'][i % 5]} /></mesh>)}
</group>);
/** party: triangle flag garlands between two points */
export const Bunting: React.FC<{a: V3; b: V3; sag?: number; seed?: number}> = ({a, b, sag = 0.8, seed = 0}) => {
  const n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.6)), cs = ['#e0302a', '#f2b632', '#2f7ee8', '#2aa860', '#e86ab0', '#ffffff'];
  const ang = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  return (<>{Array.from({length: n + 1}, (_, i) => { const u = i / n, x = a[0] + (b[0] - a[0]) * u, z = a[2] + (b[2] - a[2]) * u, y = a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u);
    return <mesh key={i} position={[x, y - 0.18, z]} rotation={[0, ang, Math.PI]}><coneGeometry args={[0.2, 0.36, 3, 1]} /><M c={cs[(i + seed) % cs.length]} r={0.6} /></mesh>; })}</>);
};
export const Balloons: React.FC<{p: V3; t: number; n?: number; seed?: number}> = ({p, t, n = 5, seed = 0}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const a = i * 2.4 + seed, x = Math.cos(a) * 0.25, z = Math.sin(a) * 0.25, y = 1.9 + (i % 3) * 0.25 + Math.sin(t * 2 + i) * 0.05;
    return <group key={i}><mesh position={[x + Math.sin(t + i) * 0.04, y, z]} scale={[0.22, 0.27, 0.22]} castShadow><sphereGeometry args={[1, 16, 12]} /><M c={['#e0302a', '#f2b632', '#2f7ee8', '#2aa860', '#e86ab0'][(i + seed) % 5]} r={0.25} /></mesh>
      <mesh position={[x * 0.5, y / 2 - 0.1, z * 0.5]}><cylinderGeometry args={[0.004, 0.004, y - 0.2, 4]} /><M c="#ffffff" /></mesh></group>; })}
</group>);
export const Confetti: React.FC<{c: V3; t: number; t0: number; n?: number; w?: number}> = ({c, t, t0, n = 260, w = 6}) => {
  const mesh = React.useMemo(() => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.06, 0.1), new THREE.MeshStandardMaterial({side: THREE.DoubleSide, roughness: 0.6}), n); m.frustumCulled = false;
    const col = new THREE.Color(), cs = ['#e0302a', '#f2b632', '#2f7ee8', '#2aa860', '#e86ab0', '#ffffff']; for (let i = 0; i < n; i++) m.setColorAt(i, col.set(cs[i % cs.length])); return m; }, [n]);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < n; i++) { const h = (k: number) => { const x = Math.sin((i + k) * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const tt = t - t0 - h(1) * 1.5, u = (tt * 0.35 + h(2)) % 1; const y = tt < 0 ? -50 : c[1] + 6 - u * 6;
    v.set(c[0] + (h(3) - 0.5) * w + Math.sin(t * 2 + i) * 0.2, y, c[2] + (h(4) - 0.5) * w); e.set(t * 5 + i, t * 3 + i * 2, 0); q.setFromEuler(e); m4.compose(v, q, one); mesh.setMatrixAt(i, m4); }
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};
export const RedCarpet: React.FC<{p: V3; len: number; ry?: number}> = ({p, len, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, 0.012, 0]} receiveShadow><boxGeometry args={[1.2, 0.02, len]} /><M c="#c8202a" r={0.9} /></mesh>
  {[-0.62, 0.62].map((x) => <mesh key={x} position={[x, 0.014, 0]}><boxGeometry args={[0.05, 0.022, len]} /><M c="#f2c230" /></mesh>)}
</group>);

/** a big, readable hot dog: soft bun, sausage sticking out at both ends, mustard + ketchup zigzag */
export const HotDog: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  {[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.028]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.75]} castShadow><capsuleGeometry args={[0.032, 0.17, 6, 12]} /><M c="#e0a050" r={0.8} /></mesh>)}
  <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.024, 0.24, 6, 12]} /><M c="#b8452a" r={0.45} /></mesh>
  {Array.from({length: 7}, (_, i) => <mesh key={'m' + i} position={[-0.09 + i * 0.03, 0.047, (i % 2 ? 0.008 : -0.008)]} rotation={[0, (i % 2 ? 0.8 : -0.8), 0]}><boxGeometry args={[0.03, 0.008, 0.006]} /><M c="#f2c418" r={0.3} /></mesh>)}
  {Array.from({length: 6}, (_, i) => <mesh key={'k' + i} position={[-0.075 + i * 0.03, 0.045, (i % 2 ? -0.012 : 0.012)]} rotation={[0, (i % 2 ? -0.8 : 0.8), 0]}><boxGeometry args={[0.03, 0.008, 0.006]} /><M c="#d82a2a" r={0.3} /></mesh>)}
</group>);
