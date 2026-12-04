// 07 ESSEN WERFEN: blocky animals, food and set pieces (Roblox-toy look: chunky boxes, bright colours, big cartoon eyes).
import React from 'react';
import * as THREE from 'three';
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
export const AntSwarm: React.FC<{n: number; t: number; pos: (i: number, t: number) => [number, number, number] | null; s?: number}> = ({n, t, pos, s = 1}) => {
  const mesh = React.useMemo(() => { const g = new THREE.BoxGeometry(0.05, 0.04, 0.16); const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({color: '#120a06', roughness: 0.35}), n); m.castShadow = true; m.frustumCulled = false; return m; }, [n]);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), ax = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3(s, s, s), zero = new THREE.Vector3(0, 0, 0);
  for (let i = 0; i < n; i++) { const p = pos(i, t);
    if (!p) { m4.compose(v.set(0, -50, 0), q, zero); } else { q.setFromAxisAngle(ax, p[2]); m4.compose(v.set(p[0], 0.03 * s + Math.abs(Math.sin(t * 20 + i)) * 0.004 * s, p[1]), q, sc); }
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
export const Schnitzel: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  <mesh castShadow scale={[0.2, 0.025, 0.14]}><sphereGeometry args={[1, 18, 10]} /><M c="#d89a3a" r={0.95} /></mesh>
  <mesh position={[0.08, 0.02, 0.04]}><boxGeometry args={[0.05, 0.012, 0.03]} /><M c="#f2e85a" /></mesh>
</group>);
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
export const Church: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const roof = '#c8402a';
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 3.2, 0]} s={[7, 6.4, 11]} c="#f6f1e6" rough={0.8} />
    <mesh position={[0, 6.4, 0]} rotation={[0, 0, 0]} castShadow scale={[3.9, 3.2, 5.8]}><cylinderGeometry args={[0, 1, 1, 4, 1]} /><M c={roof} /></mesh>
    <B p={[0, 7.5, 6.2]} s={[3.2, 15, 3.2]} c="#f6f1e6" rough={0.8} />
    <mesh position={[0, 17.5, 6.2]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.4, 5, 4]} /><M c={roof} /></mesh>
    <B p={[0, 20.6, 6.2]} s={[0.15, 1.2, 0.15]} c="#ffc93a" /><B p={[0, 20.8, 6.2]} s={[0.7, 0.15, 0.15]} c="#ffc93a" />
    <mesh position={[0, 12.2, 7.82]}><circleGeometry args={[0.9, 28]} /><M c="#fbfbf4" /></mesh>
    <B p={[0, 1.3, 7.82]} s={[1.6, 2.6, 0.06]} c="#7a4a2a" />
    {[-2.4, 2.4].map((x) => [1, -2, -5].map((z) => <B key={x + ':' + z} p={[x > 0 ? 3.52 : -3.52, 3.6, z]} s={[0.05, 2.6, 1.0]} c="#7fbfe8" />))}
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
