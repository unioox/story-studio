// 10 FLUGSAURIER: the church (flat tower top), the pterodactyl + baby, nest, egg, fire truck, police car, money, tinfoil hat.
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

const canvasMat = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.7}); };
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
/** the church from 07 with a FLAT tower top at y 19.45 (tower centre z +6.4 from p) */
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
    {/* flat top (v10: no spire - the nest sits here) */}
    <B p={[0, 19.3, 6.4]} s={[4.2, 0.3, 4.2]} c={trim} />
  </group>);
};

// ---------------------------------------------------------------- the pterodactyl (faces +z, feet at y=0). flap = wing phase (rad), fold 0..1 (perched), jaw 0..1, sad 0..1
const wingGeo = (() => { let g: THREE.BufferGeometry | null = null; return () => g ?? (g = (() => { const s = new THREE.Shape();
  s.moveTo(0, 0.55); s.lineTo(2.2, 0.45); s.lineTo(4.0, 0.15); s.lineTo(5.6, -0.25); s.quadraticCurveTo(3.6, -0.6, 2.6, -1.15); s.quadraticCurveTo(1.2, -1.2, 0, -1.6); s.closePath();
  const geo = new THREE.ShapeGeometry(s, 8); geo.rotateX(-Math.PI / 2); return geo; })()); })();
export const Ptero: React.FC<{p: V3; ry?: number; rx?: number; t: number; flap?: number; fold?: number; jaw?: number; sad?: number; s?: number; baby?: boolean}> = ({p, ry = 0, rx = 0, t, flap, fold = 0, jaw = 0, sad = 0, s = 1, baby}) => {
  const body = baby ? '#e08a4a' : '#c8642a', belly = '#f2c08a', wingC = baby ? '#d8784a' : '#a84a24', beak = '#f0c860', crest = '#d8301e';
  const ph = flap ?? t * 6, wa = (1 - fold) * (0.18 + 0.5 * Math.sin(ph)), breathe = 0.03 * Math.sin(t * 2.2);
  const wing = (side: number) => (<group position={[side * 0.45, 2.0, 0.35]} rotation={[0, side * (0.15 + 0.9 * fold), side * (wa + fold * 0.95)]} scale={[side * (1.3 - 0.9 * fold), 1, 1.25 - 0.3 * fold]}>
    <mesh geometry={wingGeo()} castShadow><meshStandardMaterial color={wingC} roughness={0.75} side={THREE.DoubleSide} /></mesh>
    <mesh position={[2.8, 0.02, -0.45]} rotation={[0, 0.1, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.05, 5.6, 6]} /><M c="#7a3418" /></mesh>
    {[1.3, 2.6, 3.9].map((x) => <mesh key={x} position={[x, 0.03, -0.55 - x * 0.08]} rotation={[0, -0.5, 0]}><boxGeometry args={[0.04, 0.02, 1.0]} /><M c="#8a3a1c" /></mesh>)}
    <mesh position={[2.2, 0.05, -0.45]} rotation={[0, 0, -0.3]}><coneGeometry args={[0.07, 0.3, 5]} /><M c="#f2e8d0" /></mesh></group>);
  return (<group position={p} rotation={[rx, ry, 0]} scale={s * (baby ? 1.0 : 1)}>
    <Ball p={[0, 1.7 + breathe, 0]} s={[0.5, 0.48, 1.1]} c={body} />
    <Ball p={[0, 1.58 + breathe, 0.2]} s={[0.4, 0.36, 0.82]} c={belly} />
    <mesh position={[0, 1.75, -1.4]} rotation={[-Math.PI / 2 - 0.15, 0, 0]} castShadow><coneGeometry args={[0.28, 1.4, 8]} /><M c={body} /></mesh>
    {wing(1)}{wing(-1)}
    <group position={[0, 2.1, 0.95]} rotation={[-0.55 + 0.35 * sad, 0, 0.05 * Math.sin(t * 1.3)]}>
      <mesh position={[0, 0.45, 0]} castShadow><cylinderGeometry args={[0.24, 0.32, 1.0, 10]} /><M c={body} /></mesh>
      <group position={[0, 1.0, 0.1]} rotation={[0.55 - 0.15 * jaw, 0, 0]}>
        <Ball p={[0, 0, 0.1]} s={[0.36, 0.4, 0.66]} c={body} />
        <mesh position={[0, 0.35, -0.95]} rotation={[-Math.PI / 2 - 0.4, 0, 0]} scale={[0.35, 1, 1]} castShadow><coneGeometry args={[0.5, 2.1, 4]} /><M c={crest} /></mesh>
        <mesh position={[0, 0.04, 1.35]} rotation={[Math.PI / 2, 0, 0]} scale={[0.75, 1, 1]} castShadow><coneGeometry args={[0.22, 1.9, 8]} /><M c={beak} r={0.4} /></mesh>
        <group position={[0, -0.1, 0.45]} rotation={[0.45 * jaw, 0, 0]}><mesh position={[0, -0.03, 0.75]} rotation={[Math.PI / 2, 0, 0]} scale={[0.75, 1, 1]}><coneGeometry args={[0.16, 1.5, 8]} /><M c="#e0b050" r={0.4} /></mesh></group>
        <Eye p={[0.3, 0.12, 0.32]} s={baby ? 0.22 : 0.18} blink={Math.max(blinkAt(t, 3), sad * 0.35)} /><Eye p={[-0.3, 0.12, 0.32]} s={baby ? 0.22 : 0.18} blink={Math.max(blinkAt(t, 3), sad * 0.35)} />
        {sad > 0.3 && [0.3, -0.3].map((x) => <mesh key={x} position={[x, 0.02 - ((t * 0.8) % 0.6), 0.4]} scale={0.045}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#9fdcff" /></mesh>)}
      </group></group>
    {[-0.3, 0.3].map((x) => <group key={x} position={[x, 1.25, -0.1]}>
      <mesh position={[0, -0.5, 0]} castShadow><cylinderGeometry args={[0.09, 0.07, 1.1, 6]} /><M c="#8a4a22" /></mesh>
      {[-0.12, 0, 0.12].map((dx) => <mesh key={dx} position={[dx, -1.08, 0.14]} rotation={[Math.PI / 2 + 0.3, 0, 0]}><coneGeometry args={[0.04, 0.28, 5]} /><M c="#2a2018" /></mesh>)}</group>)}
  </group>);
};
/** a big nest of sticks */
export const Nest: React.FC<{p: V3; r?: number}> = ({p, r = 1.7}) => (<group position={p}>
  <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[r, 0.38, 10, 28]} /><M c="#7a5a32" r={0.95} /></mesh>
  <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r, 24]} /><M c="#5a4024" r={1} /></mesh>
  {Array.from({length: 36}, (_, i) => { const a = i * 0.7, rr = r + Math.sin(i * 3.1) * 0.25; return <mesh key={i} position={[Math.cos(a) * rr, 0.2 + (i % 3) * 0.12, Math.sin(a) * rr]} rotation={[0.3 * Math.sin(i), -a, 0.4 * Math.cos(i * 2)]}><boxGeometry args={[0.06, 0.06, 1.2]} /><M c={i % 2 ? '#8a6a3a' : '#6a4a2a'} /></mesh>; })}
</group>);
/** the egg (crack 0..1 = top breaks off) */
export const Egg: React.FC<{p: V3; s?: number; crack?: number; glow?: number}> = ({p, s = 1, crack = 0, glow = 0}) => { const mat = <meshStandardMaterial color="#f4ecd8" roughness={0.6} emissive="#fff2b0" emissiveIntensity={glow} />;
  return (<group position={p} scale={s}>
    <mesh position={[0, 0.42, 0]} scale={[0.32, 0.42, 0.32]} castShadow>{crack > 0.5 ? <sphereGeometry args={[1, 20, 14, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55]} /> : <sphereGeometry args={[1, 20, 14]} />}{mat}</mesh>
    {[[0.2, 0.55, 0.22], [-0.25, 0.35, 0.15], [0.05, 0.7, -0.28], [-0.1, 0.25, -0.3]].map(([x, y, z], i) => <mesh key={i} position={[x, y, z]} scale={0.07}><sphereGeometry args={[1, 8, 6]} /><M c="#c8864a" /></mesh>)}
    {crack > 0 && crack <= 0.5 && <mesh position={[0, 0.62, 0.33]} rotation={[0, 0, 0.4]}><boxGeometry args={[0.3, 0.02, 0.01]} /><M c="#4a3a2a" /></mesh>}
    {crack > 0.5 && <mesh position={[0.2 + crack * 0.4, 0.75 + crack * 0.3, 0]} rotation={[crack * 2, 0, crack]} scale={[0.32, 0.2, 0.32]}><sphereGeometry args={[1, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.45]} />{mat}</mesh>}
  </group>); };
/** fire truck (faces +x); ladder: up 0..1 (raised toward the tower), len metres, gone = ladder missing */
export const FireTruck: React.FC<{p: V3; ry?: number; up?: number; yaw?: number; len?: number; gone?: boolean; t: number}> = ({p, ry = 0, up = 0, yaw = 0, len = 4, gone, t}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0.3, 1.3, 0]} s={[6.2, 1.9, 2.4]} c="#d8121e" /><B p={[3.55, 1.25, 0]} s={[1.6, 2.1, 2.3]} c="#d8121e" /><B p={[4.0, 1.75, 0]} s={[0.7, 0.8, 2.15]} c="#1a2a3a" />
  <B p={[0.3, 0.55, 1.21]} s={[6.0, 0.2, 0.02]} c="#f2f2f2" /><B p={[0.3, 0.55, -1.21]} s={[6.0, 0.2, 0.02]} c="#f2f2f2" />
  {[-2.0, -0.6, 3.4].map((x) => [-1.2, 1.2].map((z) => <mesh key={x + ':' + z} position={[x, 0.48, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.48, 0.48, 0.35, 16]} /><M c="#1a1a1a" /></mesh>))}
  <mesh position={[3.6, 2.42, 0]}><boxGeometry args={[0.3, 0.15, 1.6]} /><M c="#2050ff" e="#3060ff" ei={Math.floor(t * 4) % 2 ? 2 : 0.2} /></mesh>
  <B p={[-1.8, 2.35, 0]} s={[0.8, 0.2, 0.8]} c="#555" />
  {!gone && <group position={[-1.8, 2.5, 0]} rotation={[0, yaw, up * 0.95]}><group position={[len / 2, 0, 0]}>
    {[-0.3, 0.3].map((z) => <mesh key={z} position={[0, 0, z]} castShadow><boxGeometry args={[len, 0.1, 0.08]} /><M c="#d8dce4" m={0.6} r={0.3} /></mesh>)}
    {Array.from({length: Math.floor(len / 0.45)}, (_, i) => <mesh key={i} position={[-len / 2 + 0.2 + i * 0.45, 0, 0]}><boxGeometry args={[0.05, 0.05, 0.6]} /><M c="#c8ccd4" m={0.6} /></mesh>)}</group></group>}
</group>);
/** a ladder on its own (in the nest / falling) */
export const Ladder: React.FC<{p: V3; r?: V3; len?: number}> = ({p, r = [0, 0, 0], len = 4}) => (<group position={p} rotation={r}>
  {[-0.3, 0.3].map((z) => <mesh key={z} position={[0, 0, z]} castShadow><boxGeometry args={[len, 0.1, 0.08]} /><M c="#d8dce4" m={0.6} r={0.3} /></mesh>)}
  {Array.from({length: Math.floor(len / 0.45)}, (_, i) => <mesh key={i} position={[-len / 2 + 0.2 + i * 0.45, 0, 0]}><boxGeometry args={[0.05, 0.05, 0.6]} /><M c="#c8ccd4" m={0.6} /></mesh>)}
</group>);
/** police car (faces +x); bar = light bar on the roof */
export const PoliceCar: React.FC<{p: V3; ry?: number; bar?: boolean; t: number}> = ({p, ry = 0, bar = true, t}) => (<group position={p} rotation={[0, ry, 0]}>
  <B p={[0, 0.7, 0]} s={[4.2, 0.8, 1.9]} c="#f4f4f0" /><B p={[-0.2, 1.4, 0]} s={[2.3, 0.75, 1.75]} c="#f4f4f0" /><B p={[-0.2, 1.42, 0]} s={[2.32, 0.5, 1.6]} c="#1a2a3a" />
  <B p={[0, 0.75, 0.96]} s={[4.0, 0.3, 0.02]} c="#1f6a3a" /><B p={[0, 0.75, -0.96]} s={[4.0, 0.3, 0.02]} c="#1f6a3a" />
  {[-1.4, 1.4].map((x) => [-0.95, 0.95].map((z) => <mesh key={x + ':' + z} position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.38, 0.38, 0.28, 16]} /><M c="#1a1a1a" /></mesh>))}
  {bar && <LightBar p={[-0.2, 1.86, 0]} t={t} />}
</group>);
export const LightBar: React.FC<{p: V3; r?: V3; t: number; s?: number}> = ({p, r = [0, 0, 0], t, s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B p={[0, 0, 0]} s={[0.5, 0.12, 1.4]} c="#222" />
  <mesh position={[0, 0.1, 0.4]}><boxGeometry args={[0.45, 0.16, 0.55]} /><M c="#2050ff" e="#3060ff" ei={Math.floor(t * 5) % 2 ? 3 : 0.2} /></mesh>
  <mesh position={[0, 0.1, -0.4]}><boxGeometry args={[0.45, 0.16, 0.55]} /><M c="#2050ff" e="#3060ff" ei={Math.floor(t * 5) % 2 ? 0.2 : 3} /></mesh>
</group>);
/** a fan of 50-euro bills */
export const Money: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (<group position={p} rotation={r} scale={s}>
  {[-0.5, -0.25, 0, 0.25, 0.5].map((a, i) => <mesh key={i} position={[0, 0.002 * i, 0]} rotation={[0, a, 0]}><boxGeometry args={[0.42, 0.004, 0.22]} /><M c={i % 2 ? '#e8a040' : '#d89030'} /></mesh>)}
</group>);
/** Oma's tinfoil hat (shiny cone) */
export const TinfoilHat: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  <mesh position={[0, 0.22, 0]} castShadow><coneGeometry args={[0.3, 0.5, 10]} /><meshStandardMaterial color="#eef1f6" metalness={0.45} roughness={0.3} emissive="#9aa4b4" emissiveIntensity={0.25} flatShading /></mesh>
  <mesh position={[0, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.3, 0.04, 6, 14]} /><meshStandardMaterial color="#d8dce4" metalness={0.45} roughness={0.3} emissive="#8a94a4" emissiveIntensity={0.2} /></mesh>
</group>);
export const Pigeon: React.FC<{p: V3; ry?: number; t: number; fly?: number}> = ({p, ry = 0, t, fly = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh position={[0, 0.1, 0]} scale={[0.09, 0.09, 0.15]} castShadow><sphereGeometry args={[1, 10, 8]} /><M c="#8a90a0" /></mesh>
  <mesh position={[0, 0.2, 0.1 + 0.02 * Math.sin(t * 9)]} scale={0.06}><sphereGeometry args={[1, 10, 8]} /><M c="#5f6a80" /></mesh>
  <mesh position={[0, 0.2, 0.17 + 0.02 * Math.sin(t * 9)]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.015, 0.05, 5]} /><M c="#e8a030" /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.09, 0.13, 0]} rotation={[0, 0, sd * (0.2 + fly * Math.sin(t * 30) * 0.9)]}><boxGeometry args={[0.18 * (fly ? 1.5 : 0.6), 0.015, 0.12]} /><M c="#6f7890" /></mesh>)}
</group>);
/** fountain (from 08) */
export const Fountain: React.FC<{p: V3; t: number}> = ({p, t}) => (<group position={p}>
  <mesh position={[0, 0.3, 0]} castShadow receiveShadow><cylinderGeometry args={[1.8, 1.9, 0.6, 32, 1, true]} /><meshStandardMaterial color="#c8c4ba" roughness={0.8} side={THREE.DoubleSide} /></mesh>
  <mesh position={[0, 0.6, 0]}><torusGeometry args={[1.85, 0.1, 8, 40]} /><M c="#d8d4ca" /></mesh>
  <mesh position={[0, 0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.8, 32]} /><meshStandardMaterial color="#4ab8e8" roughness={0.08} metalness={0.1} /></mesh>
  <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.18, 0.25, 0.9, 16]} /><M c="#d8d4ca" /></mesh><mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.6, 0.3, 0.15, 24]} /><M c="#d8d4ca" /></mesh>
  {Array.from({length: 10}, (_, i) => { const u = (t * 1.2 + i / 10) % 1, a = i * 0.63; return <mesh key={i} position={[Math.cos(a) * u * 0.55, 1.55 + 0.6 * Math.sin(u * Math.PI), Math.sin(a) * u * 0.55]} scale={0.06}><sphereGeometry args={[1, 8, 6]} /><M c="#cfefff" e="#bfe8ff" ei={0.3} /></mesh>; })}
</group>);
/** sparkle star (screen facing) */
export const Sparkle: React.FC<{p: V3; s: number}> = ({p, s}) => {
  const tex = React.useMemo(() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 8 : 64; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fill(); const t = new THREE.CanvasTexture(c); return t; }, []);
  if (s <= 0) return null; return <sprite position={p} scale={[s, s, 1]}><spriteMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;
};
export const Puff: React.FC<{p: V3; t: number; t0: number; life?: number; s?: number; col?: string}> = ({p, t, t0, life = 1.4, s = 1, col = '#e8e8ec'}) => {
  const u = (t - t0) / life; if (u < 0 || u >= 1) return null;
  return <group position={[p[0], p[1] + 0.25 + u * 0.8 * s, p[2]]} scale={(0.3 + 0.9 * u) * s}>{[[0, 0, 0, 1], [0.5, 0.15, 0.2, 0.7], [-0.45, 0.1, -0.2, 0.75]].map(([x, y, z, r], i) =>
    <mesh key={i} position={[x, y, z]} scale={r}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color={col} roughness={1} transparent opacity={0.45 * (1 - u)} depthWrite={false} /></mesh>)}</group>;
};
