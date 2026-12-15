// 모형 조립 도구: 기본 도형과 배치 도우미. models*.js가 함께 쓴다.
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

export const PI = Math.PI;

export function mat(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o });
}
export const METAL = { metalness: 0.75, roughness: 0.3 };

// g에 메시를 하나 붙인다. p 위치, r 회전, s 크기, o 재질 옵션
export function add(g, geo, color, p, r, s, o) {
  const m = new THREE.Mesh(geo, color && color.isMaterial ? color : mat(color, o));
  if (p) m.position.set(p[0], p[1], p[2]);
  if (r) m.rotation.set(r[0], r[1], r[2]);
  if (s) Array.isArray(s) ? m.scale.set(s[0], s[1], s[2]) : m.scale.setScalar(s);
  g.add(m);
  return m;
}
export const sph = (r = 1, w = 32, h = 24) => new THREE.SphereGeometry(r, w, h);
export const dome = (r = 1, w = 32) => new THREE.SphereGeometry(r, w, 16, 0, PI * 2, 0, PI / 2);
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 4, r);
export const cyl = (rt, rb, h, seg = 32, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const cone = (r, h, seg = 32) => new THREE.ConeGeometry(r, h, seg);
export const tor = (R, r, arc = PI * 2) => new THREE.TorusGeometry(R, r, 16, 48, arc);
export const lathe = (pts, seg = 40) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);

// y축 둘레로 n개를 빙 둘러 놓는다
export function ring(g, n, fn, offset = 0) {
  for (let i = 0; i < n; i++) {
    const h = new THREE.Group();
    h.rotation.y = offset + (i / n) * PI * 2;
    fn(h, i);
    g.add(h);
  }
}
export function tilt(g, x = 0, y = 0, z = 0) {
  const o = new THREE.Group();
  g.rotation.set(x, y, z);
  o.add(g);
  return o;
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// 늘 같은 모양이 나오도록 하는 난수
export function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}


// 물건 id → 모형을 만드는 함수
export const B = {};

// 두 점을 잇는 막대
export function bar(g, a, b, r, color, o) {
  const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b);
  const m = add(g, cyl(r, r, A.distanceTo(Bv), 12), color, null, null, null, o);
  m.position.copy(A).add(Bv).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize());
  return m;
}
// 평면 도형을 두께 있게
export function slab(pts, depth = 0.15, bevel = 0.04) {
  const sh = new THREE.Shape();
  pts.forEach((p, i) => sh[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}
