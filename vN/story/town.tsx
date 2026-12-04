// 07: the town around the kit street (same as 06): woods beyond the house rows, rolling hills on the horizon, toon clouds.
import React from 'react';
import * as THREE from 'three';
export const Hills: React.FC<{night?: boolean}> = ({night = false}) => {
  const hs = React.useMemo(() => { const out: [number, number, number, number][] = []; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) out.push([260 + r() * 260, -260 + r() * 560, 70 + r() * 90, 18 + r() * 26]);
    for (let i = 0; i < 14; i++) out.push([-200 + r() * 450, (r() > 0.5 ? 1 : -1) * (190 + r() * 120), 50 + r() * 60, 20 + r() * 35]); return out; }, []);
  return <>{hs.map(([x, z, r, h], i) => <mesh key={i} position={[x, -h * 0.15, z]} scale={[r, h, r]} receiveShadow><sphereGeometry args={[1, 24, 12, 0, 6.29, 0, Math.PI / 2]} /><meshStandardMaterial color={night ? '#1d3a2a' : ['#6fbf4a', '#5aa83c', '#7ccc55'][i % 3]} roughness={0.95} /></mesh>)}</>;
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
