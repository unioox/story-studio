// 06 SCHLAFEN KOSTET GELD (German, Kevin Huss): street day/night, mayor's bedroom, Kevin's room. Characters + props per shot.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar, SUBURB, roofTileTex} from '../../engine/kits/suburb/suburb';
import {SkyDome} from '../../engine/kits/suburb/sky';
import {Bedroom, Lying, Blanket, ROOM} from '../../engine/kits/suburb/bedroom';
import {Roblox, sitHeight, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {ROOM_P} from './solids';
import {MOUTH} from './mouth';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'schlafen/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const talk = (t: number) => (MOUTH[Math.round(t * 30)] ?? 0) * (0.75 + 0.25 * Math.sin(t * 31));
const DAY = ['drone', 'sign', 'baker', 'augen', 'oma', 'halb', 'kevin', 'null', 'wach', 'rechnung', 'zahlen', 'zweitausend', 'undich', 'reichste'];
const NIGHT = ['folgt', 'folgt2', 'schliefen', 'huss1', 'zeitung', 'katze', 'katze2', 'paper', 'endhuss'];
const PAPER = '#f2efe6';

const canvasMat = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d')!);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return new THREE.MeshStandardMaterial({map: tx, roughness: 0.7}); };
/** the rule as a real sign in the town */
const Sign: React.FC<{p: V3}> = ({p}) => {
  const mat = React.useMemo(() => canvasMat(1024, 600, (g) => { g.fillStyle = '#2a3a8a'; g.fillRect(0, 0, 1024, 600); g.strokeStyle = '#ffd21f'; g.lineWidth = 22; g.strokeRect(20, 20, 984, 560);
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '900 120px "Arial Black", Arial, sans-serif'; g.fillText('1 STUNDE', 512, 190); g.fillText('SCHLAF', 512, 320);
    g.fillStyle = '#ffd21f'; g.font = '900 150px "Arial Black", Arial, sans-serif'; g.fillText('= 1 €', 512, 500); }), []);
  return (<group position={p}>
    {[-0.9, 0.9].map((x) => <mesh key={x} position={[x, 1.2, -0.05]} castShadow><cylinderGeometry args={[0.07, 0.07, 2.4, 14]} /><meshStandardMaterial color="#5a5f6a" metalness={0.5} roughness={0.4} /></mesh>)}
    <mesh position={[0, 2.55, -0.06]} castShadow><boxGeometry args={[2.3, 1.4, 0.08]} /><meshStandardMaterial color="#1c255e" /></mesh>
    <mesh position={[0, 2.55, 0]} material={mat}><planeGeometry args={[2.2, 1.29]} /></mesh>
  </group>);
};
/** the sleep bill the mayor holds */
const Bill: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const mat = React.useMemo(() => canvasMat(600, 800, (g) => { g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, 600, 800); g.fillStyle = '#c8202a'; g.fillRect(0, 0, 600, 120);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '900 54px "Arial Black", Arial, sans-serif'; g.fillText('SCHLAF-', 300, 58); g.fillText('RECHNUNG', 300, 110);
    g.textAlign = 'left'; g.fillStyle = '#333'; g.font = '700 40px Arial, sans-serif'; ['Mo   12 Std', 'Di   12 Std', 'Mi   13 Std', 'Do   12 Std', 'Fr   14 Std'].forEach((l, i) => g.fillText(l, 60, 200 + i * 60));
    g.strokeStyle = '#999'; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 520); g.lineTo(560, 520); g.stroke();
    g.textAlign = 'center'; g.fillStyle = '#222'; g.font = '900 44px "Arial Black", Arial, sans-serif'; g.fillText('ZU ZAHLEN:', 300, 600);
    g.fillStyle = '#c8202a'; g.font = '900 104px "Arial Black", Arial, sans-serif'; g.fillText('2.000 €', 300, 720); }), []);
  return <mesh position={p} rotation={[0, ry, 0]} material={mat} castShadow><planeGeometry args={[0.46, 0.62]} /></mesh>;
};
const Coins: React.FC<{piles: [number, number, number, number][]}> = ({piles}) => {
  const items: React.ReactNode[] = []; let k = 0;
  for (const [x, y, z, n] of piles) for (let i = 0; i < n; i++) { const a = i * 2.39, r = 0.06 * Math.sqrt(i);
    items.push(<mesh key={k++} position={[x + Math.cos(a) * r, y + 0.012 + (i % 5) * 0.022, z + Math.sin(a) * r]} rotation={[0.15 * Math.sin(i), 0, 0.15 * Math.cos(i)]} castShadow>
      <cylinderGeometry args={[0.055, 0.055, 0.02, 20]} /><meshStandardMaterial color="#ffc93a" metalness={0.75} roughness={0.3} /></mesh>); }
  return <>{items}</>;
};
/** for the big aerial flights: more streets of houses beside ours + green hills on the horizon (the town reaches the horizon) */
const AERIAL = ['drone', 'schliefen', 'wach', 'endhuss'];
const Hills: React.FC<{night: boolean}> = ({night}) => {
  const hs = React.useMemo(() => { const out: [number, number, number, number][] = []; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) out.push([260 + r() * 260, -260 + r() * 560, 70 + r() * 90, 18 + r() * 26]);
    for (let i = 0; i < 14; i++) out.push([-200 + r() * 450, (r() > 0.5 ? 1 : -1) * (190 + r() * 120), 50 + r() * 60, 20 + r() * 35]); return out; }, []);
  return <>{hs.map(([x, z, r, h], i) => <mesh key={i} position={[x, -h * 0.15, z]} scale={[r, h, r]} receiveShadow><sphereGeometry args={[1, 24, 12, 0, 6.29, 0, Math.PI / 2]} /><meshStandardMaterial color={night ? '#1d3a2a' : ['#6fbf4a', '#5aa83c', '#7ccc55'][i % 3]} roughness={0.95} /></mesh>)}</>;
};
/** background rows of simple pastel houses (instanced) behind our street, so the town reaches the horizon. Never touches the main street. */
const FillerTown: React.FC<{night: boolean}> = ({night}) => {
  // a real street grid behind our street: parallel streets, cross streets every 40 m, houses facing the streets, gardens + trees behind
  const STREETS = [-18.5, -49.5, 42.5, 72.5], CROSS = [-180, -120, -60, 60, 120, 180];   // rows 2+3 each side: street first, then the houses FACING it (toward our main street)
  const {bodies, roofs, trees, crowns, trim, chim, wins, doors, dashes, lpost, lhead, carb, carc} = React.useMemo(() => {
    const WALL = ['#f7a8c8', '#c7a6f2', '#9fd0f5', '#a6e6c2', '#ffe08a', '#ffc29e', '#f4f0ff', '#8fc4ff', '#ff9fb0'], ROOF = ['#e8433a', '#8a4fd8', '#3a78d8', '#f08a2a', '#2fa88a', '#d84a8a'];
    let sd = 5; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const B: any[] = [], Rf: any[] = [], T: any[] = [];
    for (const zs of (false ? STREETS : [])) { const side = zs < 0 ? -1 : 1, z = zs + side * 9.5;   // the row stands on the far side of its street, front toward the street
      for (let x = -228; x <= 228; x += 12.5 + r() * 2.5) { if (CROSS.some((cx) => Math.abs(x - cx) < 10)) continue;
        const w = 6.4 + r() * 1.6, d = 6.5 + r() * 1.2, h = [3.3, 3.3, 5.6, 5.6, 7.9][Math.floor(r() * 5)];
        B.push([x, h / 2, z, w, h, d, WALL[Math.floor(r() * WALL.length)], -side]); Rf.push([x, h, z, w + 0.5, d + 0.55, 1.5 + r() * 0.9, ROOF[Math.floor(r() * ROOF.length)]]);
        if (r() > 0.35) T.push([x + (r() - 0.5) * 6, z + side * (7 + r() * 3), 0.8 + r() * 0.6]); } }
    for (let i = 0; i < 520; i++) { const far = r() > 0.5 ? 1 : -1, z = far > 0 ? 102 + r() * 100 : -78 - r() * 100, x = -240 + r() * 480; T.push([x, z, 1.0 + r() * 0.9]); }   // woods + meadows beyond
    const box = new THREE.BoxGeometry(1, 1, 1);
    const prism = new THREE.CylinderGeometry(1, 1, 1, 3, 1); prism.rotateZ(Math.PI / 2); prism.rotateX(Math.PI / 6);
    { const pa = prism.attributes.position as THREE.BufferAttribute; let mn = 1e9, mx = -1e9; for (let i = 0; i < pa.count; i++) { mn = Math.min(mn, pa.getY(i)); mx = Math.max(mx, pa.getY(i)); }
      for (let i = 0; i < pa.count; i++) { pa.setY(i, (pa.getY(i) - mn) / (mx - mn)); pa.setZ(i, pa.getZ(i) / 1.732 * 2); } prism.computeVertexNormals(); }
    const inst = (g: THREE.BufferGeometry, m: THREE.Material, n: number) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; return o; };
    const tt = roofTileTex().clone(); tt.center.set(0.5, 0.5); tt.rotation = Math.PI / 2; tt.repeat.set(4, 6); tt.needsUpdate = true;
    const mb = inst(box, new THREE.MeshStandardMaterial({roughness: 0.8}), B.length), mr = inst(prism, new THREE.MeshStandardMaterial({roughness: 0.55, map: tt}), Rf.length);
    const ch = B.filter((_: any, i: number) => i % 3 !== 1);
    const mtrim = inst(box, new THREE.MeshStandardMaterial({color: '#fbfaf5', roughness: 0.45}), Rf.length * 2), mch = inst(box, new THREE.MeshStandardMaterial({color: '#a8503e', roughness: 0.8}), ch.length);
    const mt = inst(new THREE.CylinderGeometry(0.22, 0.3, 1, 6), new THREE.MeshStandardMaterial({color: '#7a5236', roughness: 0.9}), T.length);
    const mc = inst(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({roughness: 0.8, flatShading: true}), T.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    B.forEach(([x, y, z, w, h, d, col], i) => { m4.compose(V(x, y, z), q, V(w, h, d)); mb.setMatrixAt(i, m4); mb.setColorAt(i, c.set(col)); });
    Rf.forEach(([x, y, z, w, d, hh, col], i) => { m4.compose(V(x, y, z), q, V(w, hh, d)); mr.setMatrixAt(i, m4); mr.setColorAt(i, c.set(col));
      for (const sd of [0, 1]) { m4.compose(V(x, y - 0.02, z + (sd ? 1 : -1) * d / 2), q, V(w + 0.1, 0.22, 0.16)); mtrim.setMatrixAt(i * 2 + sd, m4); } });
    ch.forEach(([x, y, z, w, h, d], i) => { m4.compose(V(x + w * 0.25, h + 1.6, z - d * 0.15), q, V(0.75, 2.6, 0.75)); mch.setMatrixAt(i, m4); });
    T.forEach(([x, z, k], i) => { m4.compose(V(x, 1.2 * k, z), q, V(k, 2.4 * k, k)); mt.setMatrixAt(i, m4); m4.compose(V(x, 3.4 * k, z), q, V(2.0 * k, 1.8 * k, 2.0 * k)); mc.setMatrixAt(i, m4);
      mc.setColorAt(i, c.set(['#4fb043', '#5fc24a', '#3f9a3a', '#f2a8c8'][i % 4])); });
    // ---- windows (white frame, blue glass) on front + back, a coloured door on the street side
    const winTex = (() => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 80; const g2 = cv.getContext('2d')!;
      g2.fillStyle = '#ffffff'; g2.fillRect(0, 0, 64, 80); g2.fillStyle = '#7fbfe8'; g2.fillRect(8, 8, 48, 64); g2.fillStyle = '#b8e0fa'; g2.fillRect(8, 8, 48, 22);
      g2.fillStyle = '#ffffff'; g2.fillRect(29, 8, 6, 64); g2.fillRect(8, 36, 48, 5);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const W_: [number, number, number, number][] = [], D_: [number, number, number, number, string][] = [];   // x, y, z, facing (+1/-1 along z)
    const DOOR = ['#d8392f', '#2f63a8', '#2e9a5a', '#f2b632', '#8a4fd8'];
    B.forEach(([x, , z, w, h, d, , face]: any, i: number) => { const nf = Math.max(1, Math.round((h - 1) / 2.3));
      for (const f of [face, -face]) { const fz = z + f * (d / 2 + 0.03);
        for (let fl = 0; fl < nf; fl++) for (const wx of (fl === 0 && f === face ? [-w * 0.3, w * 0.3] : [-w * 0.3, 0, w * 0.3])) W_.push([x + wx, 1.6 + fl * 2.3, fz, f]);
        if (f === face) D_.push([x, 1.15, fz, f, DOOR[i % DOOR.length]]); } });
    const wm = inst(new THREE.PlaneGeometry(1.15, 1.4), new THREE.MeshStandardMaterial({map: winTex, roughness: 0.3}), W_.length);
    const dm = inst(new THREE.PlaneGeometry(1.1, 2.1), new THREE.MeshStandardMaterial({roughness: 0.6}), D_.length);
    const qf = new THREE.Quaternion(), qb = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), one = V(1, 1, 1);
    W_.forEach(([x, y, z, f], i) => { m4.compose(V(x, y, z), f > 0 ? qf : qb, one); wm.setMatrixAt(i, m4); });
    D_.forEach(([x, y, z, f, col], i) => { m4.compose(V(x, y, z), f > 0 ? qf : qb, one); dm.setMatrixAt(i, m4); dm.setColorAt(i, c.set(col)); });
    wm.castShadow = dm.castShadow = false;
    // ---- street furniture: centre dashes, curbs, lamps, parked cars
    const dash: [number, number][] = [], lamps: [number, number][] = [], cars: [number, number, string][] = [];
    for (const zs of STREETS) { for (let x = -236; x <= 236; x += 6) if (!CROSS.some((cx) => Math.abs(x - cx) < 6)) dash.push([x, zs]);
      for (let x = -225; x <= 225; x += 24) for (const sd of [-1, 1]) lamps.push([x + (sd > 0 ? 12 : 0), zs + sd * 4.6]);
      for (let k = 0; k < 9; k++) { const x = -220 + r() * 440; if (!CROSS.some((cx) => Math.abs(x - cx) < 8)) cars.push([x, zs + (r() > 0.5 ? 2.9 : -2.9), ['#e0302a', '#2f7ee8', '#f2b632', '#2aa860', '#f4f4f0', '#8a4fd8'][Math.floor(r() * 6)]]); } }
    const dmsh = inst(new THREE.BoxGeometry(2.6, 0.02, 0.16), new THREE.MeshStandardMaterial({color: '#f6f6f0', roughness: 0.6}), dash.length);
    dash.forEach(([x, z], i) => { m4.compose(V(x, 0.12, z), q, one); dmsh.setMatrixAt(i, m4); });
    const lp = inst(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 8), new THREE.MeshStandardMaterial({color: '#3a3c46', roughness: 0.5}), lamps.length);
    const lh = inst(new THREE.BoxGeometry(0.5, 0.35, 0.5), new THREE.MeshStandardMaterial({color: '#fff3c8', emissive: night ? '#ffd890' : '#000000', emissiveIntensity: night ? 1.4 : 0}), lamps.length);
    lamps.forEach(([x, z], i) => { m4.compose(V(x, 2.1, z), q, one); lp.setMatrixAt(i, m4); m4.compose(V(x, 4.3, z), q, one); lh.setMatrixAt(i, m4); });
    const cb = inst(new THREE.BoxGeometry(4.2, 1.0, 1.9), new THREE.MeshStandardMaterial({roughness: 0.35, metalness: 0.2}), cars.length);
    const cc = inst(new THREE.BoxGeometry(2.3, 0.75, 1.7), new THREE.MeshStandardMaterial({color: '#cfe6f5', roughness: 0.15, metalness: 0.3}), cars.length);
    cars.forEach(([x, z, col], i) => { m4.compose(V(x, 0.75, z), q, one); cb.setMatrixAt(i, m4); cb.setColorAt(i, c.set(col)); m4.compose(V(x - 0.2, 1.55, z), q, one); cc.setMatrixAt(i, m4); });
    return {bodies: mb, roofs: mr, trees: mt, crowns: mc, trim: mtrim, chim: mch, wins: wm, doors: dm, dashes: dmsh, lpost: lp, lhead: lh, carb: cb, carc: cc}; }, [night]);
  return <><primitive object={trees} /><primitive object={crowns} /></>;
};
/** fluffy white toon clouds (no fog, no shadows) */
const Clouds: React.FC = () => {
  const g = React.useMemo(() => { let sd = 9; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const geo = new THREE.IcosahedronGeometry(1, 2), mat = new THREE.MeshStandardMaterial({color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 1, fog: false});
    const P: [number, number, number, number][] = [];
    for (let c = 0; c < 30; c++) { const cx = 230 + r() * 320, cz = -300 + r() * 600, cy = 75 + r() * 55, k = 9 + r() * 10;   // far ahead (the camera looks +x), above the hills
      for (let b = 0; b < 6; b++) P.push([cx + (b - 2.5) * k * 0.9 + (r() - 0.5) * k, cy + (r() - 0.3) * k * 0.6, cz + (r() - 0.5) * k * 0.8, k * (0.7 + r() * 0.6)]); }
    const m = new THREE.InstancedMesh(geo, mat, P.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    P.forEach(([x, y, z, k], i) => { m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(k, k * 0.62, k)); m.setMatrixAt(i, m4); }); return m; }, []);
  return <primitive object={g} />;
};
const MoreTown: React.FC<{night: boolean}> = ({night}) => (<><FillerTown night={night} /><Hills night={night} /></>);
/** a mountain of gold coins (Kevin is the richest in town) */
const CoinHill: React.FC<{p: V3}> = ({p}) => {
  const coins = React.useMemo(() => { const out: [number, number, number, number, number][] = []; let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 260; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 1.45, h = Math.max(0, 1.0 - d * 0.62) + 0.02; out.push([Math.cos(a) * d, h, Math.sin(a) * d, r() * 0.8, r() * 6]); } return out; }, []);
  return (<group position={p}>
    <mesh position={[0, 0.48, 0]} castShadow receiveShadow><coneGeometry args={[1.55, 1.0, 32]} /><meshStandardMaterial color="#f2b82a" metalness={0.65} roughness={0.35} /></mesh>
    {coins.map(([x, y, z, rx, ry], i) => <mesh key={i} position={[x, y, z]} rotation={[rx, ry, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.025, 18]} /><meshStandardMaterial color="#ffd040" metalness={0.8} roughness={0.25} /></mesh>)}
  </group>);
};
const Bench: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[1.6, 0.08, 0.5]} /><meshStandardMaterial color="#b0703a" roughness={0.7} /></mesh>
  <mesh position={[0, 0.78, -0.24]} castShadow><boxGeometry args={[1.6, 0.5, 0.06]} /><meshStandardMaterial color="#b0703a" roughness={0.7} /></mesh>
  {[-0.7, 0.7].map((x) => <mesh key={x} position={[x, 0.2, 0]} castShadow><boxGeometry args={[0.08, 0.4, 0.45]} /><meshStandardMaterial color="#3a3a40" /></mesh>)}
</group>);
/** rolled newspaper */
const Paper: React.FC<{p: V3; r?: V3}> = ({p, r = [0, 0, 0]}) => (<group position={p} rotation={r}>
  <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.34, 14]} /><meshStandardMaterial color={PAPER} roughness={0.8} /></mesh>
  <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.058, 0.058, 0.05, 14]} /><meshStandardMaterial color="#c8202a" roughness={0.7} /></mesh>
</group>);
const Stack: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0, i * 0.045, 0]} rotation={[0, (i % 2) * 0.12, 0]} castShadow><boxGeometry args={[0.34, 0.04, 0.26]} /><meshStandardMaterial color={i % 2 ? '#e8e4d8' : PAPER} roughness={0.85} /></mesh>)}
</group>);
/** blocky orange cat (body, head, ears, tail) */
const Cat: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => {
  const fur = <meshStandardMaterial color="#f29a38" roughness={0.8} />, dark = <meshStandardMaterial color="#1a1410" />;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[0.22, 0.2, 0.4]} />{fur}</mesh>
    <mesh position={[0, 0.32, 0.2]} castShadow><boxGeometry args={[0.22, 0.2, 0.18]} />{fur}</mesh>
    {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0.45, 0.2]} castShadow><coneGeometry args={[0.04, 0.08, 4]} />{fur}</mesh>)}
    {[-0.05, 0.05].map((x) => <mesh key={'e' + x} position={[x, 0.34, 0.295]}><boxGeometry args={[0.03, 0.04, 0.01]} />{dark}</mesh>)}
    <mesh position={[0, 0.3, -0.24]} rotation={[0.7, 0, 0]} castShadow><boxGeometry args={[0.05, 0.05, 0.3]} />{fur}</mesh>
    {[[-0.07, 0.12], [0.07, 0.12], [-0.07, -0.12], [0.07, -0.12]].map(([x, z]) => <mesh key={'l' + x + z} position={[x, 0.04, z]}><boxGeometry args={[0.05, 0.08, 0.05]} />{fur}</mesh>)}
  </group>);
};
const Shed: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 1.05, 0]} castShadow receiveShadow><boxGeometry args={[1.8, 2.1, 1.6]} /><meshStandardMaterial color="#8a5a3a" roughness={0.8} /></mesh>
  <mesh position={[0, 2.18, 0]} castShadow><boxGeometry args={[2.0, 0.16, 1.8]} /><meshStandardMaterial color="#3a3a46" roughness={0.7} /></mesh>
  <mesh position={[0.91, 0.8, 0]}><boxGeometry args={[0.02, 1.5, 0.7]} /><meshStandardMaterial color="#6a4228" /></mesh>
</group>);
const Ladder: React.FC<{p: V3; lean?: number}> = ({p, lean = 0.22}) => (<group position={p} rotation={[0, 0, lean]}>
  {[-0.22, 0.22].map((z) => <mesh key={z} position={[0, 1.15, z]} castShadow><boxGeometry args={[0.06, 2.3, 0.06]} /><meshStandardMaterial color="#c8ccd4" metalness={0.5} roughness={0.4} /></mesh>)}
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={i} position={[0, 0.2 + i * 0.32, 0]}><boxGeometry args={[0.05, 0.05, 0.44]} /><meshStandardMaterial color="#c8ccd4" metalness={0.5} roughness={0.4} /></mesh>)}
</group>);
/** classic twin-bell alarm clock */
const Clock: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const face = React.useMemo(() => canvasMat(256, 256, (g) => { g.fillStyle = '#fbfbf4'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = '#222';
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; g.save(); g.translate(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); g.rotate(a); g.fillRect(-4, -12, 8, k % 3 ? 14 : 24); g.restore(); }
    g.lineCap = 'round'; g.strokeStyle = '#222'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 60); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(180, 150); g.stroke(); }), []);
  return (<group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.13, 0.13, 0.09, 28]} /><meshStandardMaterial color="#e0302a" roughness={0.35} /></mesh>
    <mesh position={[0, 0.14, 0.047]} material={face}><circleGeometry args={[0.11, 28]} /></mesh>
    {[-1, 1].map((sx) => <mesh key={sx} position={[sx * 0.08, 0.28, 0]} castShadow><sphereGeometry args={[0.055, 16, 10, 0, 6.3, 0, 1.6]} /><meshStandardMaterial color="#f2c230" metalness={0.6} roughness={0.3} /></mesh>)}
    {[-1, 1].map((sx) => <mesh key={'l' + sx} position={[sx * 0.08, 0.02, 0]}><boxGeometry args={[0.03, 0.05, 0.03]} /><meshStandardMaterial color="#222" /></mesh>)}
  </group>);
};
/** rotate a character-local offset (x left?, y up, z forward) by the character yaw ry into world */
const fwd = (p: V3, ry: number, l: V3): V3 => [p[0] + l[0] * Math.cos(ry) + l[2] * Math.sin(ry), p[1] + l[1], p[2] - l[0] * Math.sin(ry) + l[2] * Math.cos(ry)];
const flying = (t: number, t0: number, from: V3, to: V3, h = 1.4): V3 | null => { const u = (t - t0) / 0.7; if (u < 0) return null; const k = Math.min(1, u);
  return [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + h * 4 * k * (1 - k), from[2] + (to[2] - from[2]) * k]; };

export const SetBefore: React.FC<P> = ({f}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  const ppl: RobloxP[] = [], extra: React.ReactNode[] = [];
  if (DAY.includes(n) || NIGHT.includes(n)) {
    const night = NIGHT.includes(n);
    if (!night && !['rechnung', 'zahlen', 'zweitausend', 'undich', 'reichste', 'sign'].includes(n)) {   // town life (day): people walking on the near sidewalk in both directions
      const walker = (who: RobloxP['who'], x0: number, z: number, dir: number, v: number) => { const d = v * t; ppl.push({who, p: [x0 + dir * d, 0, z], ry: dir * Math.PI / 2, walk: d / 0.5, stepLen: 0.5, expr: 'smile', t, blink: true}); };
      walker('mom', -24, 6.9, 1, 1.1); walker('sam', -8 + (t > 20 ? 30 : 0), 7.7, -1, 1.2); walker('nina', -30, 7.5, 1, 1.0); walker('dad', 34, 7.9, -1, 1.1); walker('maya', 22 + (t > 20 ? 10 : 0), 7.6, -1, 1.0);
    }
    if (n === 'sign' || n === 'drone') { ppl.push({who: 'leo', p: [-0.5, 0, 6.0], ry: Math.PI * 0.9, expr: 'wow', t, blink: true}); ppl.push({who: 'kid', p: [0.6, 0, 6.2], ry: Math.PI * 1.1, expr: 'scared', t, blink: true}); }
    if (n === 'baker' || n === 'augen') { const d = 0.35 * Math.max(0, t - 4.888);
      ppl.push({who: 'icecream', p: [-3.6 + d, 0, 6.4], ry: Math.PI / 2, walk: d / 0.3, stepLen: 0.3, sleepwalk: 0.6, expr: 'tired', nod: 0.15, t}); }
    if (n === 'oma' || n === 'halb') ppl.push({who: 'mrsgreen', p: [-12, 0.42 + 0.07 - sitHeight('mrsgreen'), 5.32], ry: 0, sit: 1, sitFix: true, expr: 'sleep', nod: 0.3 + 0.05 * Math.sin(t * 1.3), tilt: 0.12, t});
    if (n === 'kevin' || n === 'null' || n === 'wach') { const d = 0.55 * Math.min(0.85, Math.max(0, t - 9.65));
      ppl.push({who: 'kevin', p: [4.2 + d, 0, 6.4], ry: Math.PI / 2, walk: d / 0.5, stepLen: 0.5, t, blink: true, talk: talk(t), nod: 0.04 * talk(t),
        expr: t < 10.9 ? 'smile' : t < 11.8 ? 'wow' : 'angry', wave: n === 'kevin' && t > 9.9 && t < 10.5 ? 0.8 : 0, waveT: t}); }
    if (n === 'folgt' || n === 'folgt2') ppl.push({who: 'kevin', p: [4.7, 0, 6.4], ry: 0, t, blink: true, talk: talk(t), nod: 0.05 * talk(t), expr: n === 'folgt2' ? 'grin' : 'smile', wave: n === 'folgt' ? 0.7 : 0, waveT: t * 1.4});
    if (n === 'huss1' || n === 'zeitung' || n === 'schliefen') { const d = 4.6 * Math.max(0, t - 15.6), x = -9 + d;
      ppl.push({who: 'kevin', p: [x, 0.12, 6.6], ry: Math.PI / 2, walk: d / 1.1, stepLen: 1.1, run: 1, expr: 'laugh', sway: 1.1, t});
      extra.push(<Stack key="st" p={[x + 0.1, 1.05, 6.95]} ry={0.2} />);
      for (const [k, t0] of [[0, 16.5], [1, 16.76], [2, 16.98], [3, 17.5], [4, 17.95]] as [number, number][]) {
        const x0 = -9 + 4.6 * (t0 - 15.6), q = flying(t, t0, [x0, 1.2, 6.3], [x0 + 1.6, 0.06, 3.6]); if (q) extra.push(<Paper key={'pp' + k} p={q} r={[t * 9, 0.3, 0]} />); } }
    if (n === 'katze') { ppl.push({who: 'kevin', p: [-19.1, 0.52, 3.4], ry: -Math.PI / 2, expr: 'wow', t, blink: true, hands: {l: {at: [0.12, 1.9, 0.62]}, r: {at: [-0.12, 1.85, 0.6]}, k: sm((t - 18.6) / 0.4)}});
      extra.push(<Cat key="cat" p={[-19.75, 2.26, 3.4]} ry={Math.PI / 2} />); }
    if (n === 'katze2') { const kp: V3 = [-18.5, 0, 4.6]; ppl.push({who: 'kevin', p: kp, ry: 0, expr: 'laugh', t, blink: true, hands: {l: {at: [0.18, 0.98, 0.3]}, r: {at: [-0.18, 0.98, 0.3]}, k: 1}});
      extra.push(<Cat key="cat2" p={fwd(kp, 0, [0, 0.86, 0.32])} ry={Math.PI / 2} s={1.1} />); }
    if (n === 'katze' || n === 'katze2') { extra.push(<Shed key="shed" p={[-20.6, 0, 3.4]} />, <Ladder key="lad" p={[-19.35, 0, 3.4]} />); }
    if (n === 'rechnung' || n === 'zahlen' || n === 'zweitausend') { const mp: V3 = [2, 0, 6.4];
      ppl.push({who: 'mayor', p: mp, ry: 0, t, blink: true, expr: n === 'rechnung' ? 'worried' : 'scared', nod: n === 'rechnung' ? 0.12 : -0.04, hands: {l: {at: [0.29, 1.34, 0.44]}, r: {at: [-0.29, 1.34, 0.44]}, k: 1}});
      extra.push(<Bill key="bill" p={[2, 1.34, 6.88]} />); }
    if (n === 'undich') ppl.push({who: 'kevin', p: [4.7, 0, 6.4], ry: 0, t, blink: true, expr: 'grin', talk: talk(t), look: -0.2});
    if (n === 'reichste') { const hop = 0.12 * Math.abs(Math.sin((t - 27.6) * 7));
      ppl.push({who: 'kevin', p: [0, 0.98 + hop, 6.2], ry: 0.15, t, expr: 'laugh', hands: {l: {at: [0.42, 2.05, 0.05]}, r: {at: [-0.42, 2.05, 0.05]}, k: 1}, talk: talk(t)});
      extra.push(<CoinHill key="hill" p={[0, 0, 6.2]} />);
      for (let i = 0; i < 14; i++) { const t0 = 27.7 + i * 0.09, q = flying(t, t0, [0, 1.6, 6.2], [Math.cos(i * 1.7) * 2.2, 0.03, 6.2 + Math.sin(i * 1.7) * 1.4], 1.6); if (q) extra.push(<mesh key={'c' + i} position={q} rotation={[t * 8 + i, i, 0]}><cylinderGeometry args={[0.08, 0.08, 0.025, 18]} /><meshStandardMaterial color="#ffd040" metalness={0.8} roughness={0.25} /></mesh>); } }
    if (n === 'paper' || n === 'endhuss') { const d = 0.9 * Math.min(Math.max(0, t - 30.4), 2.4), x = -3.4 + d, mp: V3 = [x, 0, 6.6];
      const throwing = n === 'endhuss';
      ppl.push({who: 'mayor', p: mp, ry: Math.PI / 2, walk: d / 0.5, stepLen: 0.5, stride: throwing ? 0.2 : 1, expr: 'tired', nod: 0.18, t, blink: true,
        hands: throwing ? undefined : {l: {at: [0.2, 1.08, 0.42]}, r: {at: [-0.2, 1.08, 0.42]}, k: 1}});
      if (!throwing) extra.push(<Stack key="st2" p={fwd(mp, Math.PI / 2, [0, 1.12, 0.45])} ry={Math.PI / 2} />);
      if (throwing) for (const [k, t0] of [[0, 32.81], [1, 32.99], [2, 33.19]] as [number, number][]) { const q = flying(t, t0, [x + 0.3, 1.4, 6.5], [x + 1.2, 0.06, 3.7]); if (q) extra.push(<Paper key={'mp' + k} p={q} r={[t * 9, 0.4, 0]} />); } }
    return (<>
      <Suburb night={night} />
      <MoreTown night={night} />
      {!night && <><SkyDome /><Clouds /></>}
      <RCar p={[13.5, 0, 9.45]} ry={Math.PI} col="#d23b32" /><RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" />
      {!night && <RCar p={[-40 + 9 * (t % 9), 0, 11.4]} ry={Math.PI / 2} col="#f2b632" />}{!night && <RCar p={[30 - 8 * (t % 8), 0, 14.6]} ry={-Math.PI / 2} col="#3fae6a" />}
      <Sign p={[0, 0, 5.0]} />
      <Bench p={[-12, 0, 5.3]} />
      {(n === 'oma' || n === 'halb') && <mesh position={[-12, 0.62, 5.62]} castShadow><sphereGeometry args={[0.1, 16, 12]} /><meshStandardMaterial color="#e05a9a" roughness={0.9} /></mesh>}
      {ppl.map((c, i) => <Roblox key={'p' + i + c.who} c={c} />)}
      {extra}
      {night && SUBURB.lampsX.map((x) => <pointLight key={x} position={[x, 3.9, 7.3]} intensity={30} distance={18} decay={1.6} color={'#ffcf88'} />)}
      {night && <pointLight position={[(n === 'katze' || n === 'katze2') ? -18 : (n === 'paper' || n === 'endhuss') ? 0 : 4.7, 2.2, 8.2]} intensity={6} distance={6} decay={1.5} color="#ffe2c4" />}
    </>);
  }
  const [rx, , rz] = ROOM_P;
  if (n === 'mayorbed' || n === 'reich' || n === 'wecker' || n === 'wecker2') {   // the mayor's bedroom
    const b = ROOM.dbed, cz = rz + (b.z0 + b.z1) / 2, wk = n === 'wecker' || n === 'wecker2';
    if (wk) { const kp: V3 = [rx + 1.5, 0, rz - 0.9], ry = 0.25; ppl.push({who: 'kevin', p: kp, ry, t, blink: true, expr: 'smile', nod: 0.28, hands: {l: {at: [0.17, 0.98, 0.34]}, r: {at: [-0.17, 0.98, 0.34]}, k: 1}});
      extra.push(<Clock key="clk" p={fwd(kp, ry, [0, 0.86, 0.36])} ry={ry + Math.PI * 0} />); }
    return (<>
      <Bedroom r={{kind: 'parents', p: ROOM_P, lamp: wk ? 0.35 : 0, wind: 0.05, windT: t, night: wk}} />
      <Lying who="mayor" feet={[rx + 0.95, b.top + 0.16, cz]} expr="sleep" />
      <Blanket x0={rx - 0.15} x1={rx + 1.25} z={cz} w={1.3} y={b.top + 0.3} a="#d8b23a" b="#f2d46a" />
      <Coins piles={[[rx - 1.9, 0, rz + 0.3, 40], [rx + 1.9, 0, rz + 0.1, 36], [rx - 1.6, 0, rz + 1.2, 28], [rx + 1.3, 0, rz + 1.1, 30]]} />
      {ppl.map((c, i) => <Roblox key={'b' + i + c.who} c={c} />)}
      {extra}
      <pointLight position={[rx + 1.2, 1.9, rz + 1.6]} intensity={wk ? 2.2 : 1.6} distance={5} decay={1.6} color={wk ? '#ffd8a8' : '#fff0d8'} />
      <pointLight position={[rx - 0.6, 1.7, cz + 0.6]} intensity={wk ? 2.4 : 1.2} distance={2.6} decay={1.6} color="#ffe6cc" />
    </>);
  }
  // ---- Kevin's room (he sleeps twelve hours now)
  const b = ROOM.bed, bz = rz + (b.z0 + b.z1) / 2;
  return (<>
    <Bedroom r={{kind: 'kids', p: ROOM_P, time: '12:00', lamp: 0, wind: 0.05, windT: t, night: false, noBell: true}} />
    <Lying who="kevin" feet={[rx + b.x0 + 1.78, b.top + 0.16, bz]} expr="sleep" />
    <Blanket x0={rx + b.x0 + 0.75} x1={rx + b.x1 - 0.05} z={bz} w={b.z1 - b.z0 - 0.02} y={b.top + 0.3} a="#d8b23a" b="#f2d46a" />
    <Coins piles={[[rx - 0.2, 0, rz - 0.4, 30], [rx + 0.6, 0, rz - 1.2, 24]]} />
    <pointLight position={[rx - 1.4, 1.6, bz + 0.8]} intensity={2.2} distance={3} decay={1.6} color="#ffe6cc" />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
