// 07: the town around the kit street (same as 06): woods beyond the house rows, rolling hills on the horizon, toon clouds.
import React from 'react';
import * as THREE from 'three';
export const Hills: React.FC<{night?: boolean}> = ({night = false}) => {
  const hs = React.useMemo(() => { const out: [number, number, number, number][] = []; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) out.push([260 + r() * 260, -260 + r() * 560, 70 + r() * 90, 18 + r() * 26]);
    for (let i = 0; i < 14; i++) out.push([-200 + r() * 450, (r() > 0.5 ? 1 : -1) * (190 + r() * 120), 50 + r() * 60, 20 + r() * 35]); return out; }, []);
  const deco = React.useMemo(() => { let s2 = 21; const r = () => ((s2 = (s2 * 16807) % 2147483647) / 2147483647);
    const T: [number, number, number, number][] = [], Rk: [number, number, number, number][] = [];
    const hy = (x: number, z: number) => { let y = -1e9; for (const [hx, hz, rr, hh] of hs) { const d2 = ((x - hx) ** 2 + (z - hz) ** 2) / (rr * rr); if (d2 < 1) y = Math.max(y, hh * Math.sqrt(1 - d2) - hh * 0.15); } return y; };
    for (let i = 0; i < 2600 && T.length < 900; i++) { const x = 170 + r() * 300, z = -220 + r() * 440, y = hy(x, z); if (y < 1) continue; T.push([x, y, z, 2.2 + r() * 2.8]); }
    for (let i = 0; i < 1200 && Rk.length < 90; i++) { const x = 170 + r() * 300, z = -200 + r() * 400, y = hy(x, z); if (y < 1) continue; Rk.push([x, y, z, 1.5 + r() * 3]); }
    const inst = (g: THREE.BufferGeometry, m: THREE.Material, n: number) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = false; o.receiveShadow = false; return o; };
    const trunk = inst(new THREE.CylinderGeometry(0.2, 0.28, 1, 5), new THREE.MeshStandardMaterial({color: '#6a4a2a', roughness: 0.9}), T.length);
    const crown = inst(new THREE.ConeGeometry(1, 1, 7), new THREE.MeshStandardMaterial({roughness: 0.85, flatShading: true}), T.length);
    const rock = inst(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#9a9a92', roughness: 0.9, flatShading: true}), Rk.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    T.forEach(([x, y, z, k], i) => { m4.compose(V(x, y + 0.5 * k * 0.6, z), q, V(k * 0.6, k * 0.6, k * 0.6)); trunk.setMatrixAt(i, m4); m4.compose(V(x, y + k * 1.6, z), q, V(k, k * 2.2, k)); crown.setMatrixAt(i, m4);
      crown.setColorAt(i, c.set(['#2f7a32', '#3f8a3a', '#286a2c', '#4a9a40'][i % 4])); });
    Rk.forEach(([x, y, z, k], i) => { q.setFromEuler(new THREE.Euler(i, i * 2, 0)); m4.compose(V(x, y + k * 0.2, z), q, V(k, k * 0.7, k)); rock.setMatrixAt(i, m4); });
    return {trunk, crown, rock}; }, []);
  const mts = React.useMemo(() => { let s3 = 77; const r = () => ((s3 = (s3 * 16807) % 2147483647) / 2147483647);
    return Array.from({length: 11}, (_, i) => [560 + r() * 150, -330 + i * 66 + (r() - 0.5) * 30, 90 + r() * 60, 150 + r() * 110] as [number, number, number, number]); }, []);
  return <>{hs.map(([x, z, r, h], i) => <mesh key={i} position={[x, -h * 0.15, z]} scale={[r, h, r]} receiveShadow><sphereGeometry args={[1, 24, 12, 0, 6.29, 0, Math.PI / 2]} /><meshStandardMaterial color={night ? '#1d3a2a' : ['#6fbf4a', '#5aa83c', '#7ccc55'][i % 3]} roughness={0.95} /></mesh>)}
    <primitive object={deco.trunk} /><primitive object={deco.crown} /><primitive object={deco.rock} />
    {mts.map(([x, z, r, h], i) => <group key={'mt' + i} position={[x, -5, z]} rotation={[0, i * 0.7, 0]}>
      <mesh position={[0, h / 2, 0]}><coneGeometry args={[r, h, 7, 1]} /><meshStandardMaterial color={['#7a8aa8', '#8a96b0', '#6f7f9c'][i % 3]} roughness={0.9} flatShading /></mesh>
      <mesh position={[0, h * 0.84, 0]}><coneGeometry args={[r * 0.33, h * 0.33, 7, 1]} /><meshStandardMaterial color="#f8fbff" roughness={0.6} flatShading /></mesh></group>)}</>;
};
export const Woods: React.FC = () => {
  const {trees, crowns} = React.useMemo(() => {
    let sd = 5; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); const T: [number, number, number][] = [];
    for (let i = 0; i < 520; i++) { const far = r() > 0.5 ? 1 : -1, z = far > 0 ? 102 + r() * 100 : -78 - r() * 100, x = -240 + r() * 480; T.push([x, z, 1.0 + r() * 0.9]); }
    const inst = (g: THREE.BufferGeometry, m: THREE.Material, n: number) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; return o; };
    const mt = inst(new THREE.CylinderGeometry(0.22, 0.3, 1, 6), new THREE.MeshStandardMaterial({color: '#7a5236', roughness: 0.9}), T.length);
    const mc = inst(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({roughness: 0.8, flatShading: true}), T.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    T.forEach(([x, z, k], i) => { m4.compose(V(x, 1.2 * k, z), q, V(k, 2.4 * k, k)); mt.setMatrixAt(i, m4); m4.compose(V(x, 3.4 * k, z), q, V(2.0 * k, 1.8 * k, 2.0 * k)); mc.setMatrixAt(i, m4);
      mc.setColorAt(i, c.set(['#4fb043', '#5fc24a', '#3f9a3a', '#f2a8c8'][i % 4])); });
    return {trees: mt, crowns: mc}; }, []);
  return <><primitive object={trees} /><primitive object={crowns} /></>;
};
export const Clouds: React.FC = () => {
  const g = React.useMemo(() => { let sd = 9; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const geo = new THREE.IcosahedronGeometry(1, 2), mat = new THREE.MeshStandardMaterial({color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 1, fog: false});
    const P: [number, number, number, number][] = [];
    for (let c = 0; c < 30; c++) { const cx = 230 + r() * 320, cz = -300 + r() * 600, cy = 75 + r() * 55, k = 9 + r() * 10;
      for (let b = 0; b < 6; b++) P.push([cx + (b - 2.5) * k * 0.9 + (r() - 0.5) * k, cy + (r() - 0.3) * k * 0.6, cz + (r() - 0.5) * k * 0.8, k * (0.7 + r() * 0.6)]); }
    for (let c = 0; c < 14; c++) { const cx = -300 + r() * 520, cz = (r() > 0.5 ? 1 : -1) * (120 + r() * 200), cy = 60 + r() * 50, k = 8 + r() * 8;   // some on the other sides too (crowd shots look back)
      for (let b = 0; b < 5; b++) P.push([cx + (b - 2) * k * 0.9 + (r() - 0.5) * k, cy + (r() - 0.3) * k * 0.6, cz + (r() - 0.5) * k * 0.8, k * (0.7 + r() * 0.6)]); }
    const m = new THREE.InstancedMesh(geo, mat, P.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    P.forEach(([x, y, z, k], i) => { m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(k, k * 0.62, k)); m.setMatrixAt(i, m4); }); return m; }, []);
  return <primitive object={g} />;
};
