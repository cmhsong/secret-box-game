// 추가 모형 ② 옷·꾸미기 · 놀이·악기 · 탈것 · 동물 · 자연
import * as THREE from 'three';
import { PI, mat, METAL, add, sph, dome, box, rbox, cyl, cone, tor, lathe, ring, tilt, canvasTex, rng, B, bar, slab } from './kit.js';

const G = () => new THREE.Group();
const cap = (r, len, seg = 20) => new THREE.CapsuleGeometry(r, len, 8, seg);
const GLOSS = { roughness: 0.25 };
const GOLD = { metalness: 0.8, roughness: 0.25 };
const eyes = (g, x, y, z, r = 0.07, c = '#212121') => [-1, 1].forEach(s => add(g, sph(r, 12, 10), c, [s * x, y, z]));
const wheel = (g, x, y, z, r = 0.28, w = 0.2) => { add(g, cyl(r, r, w, 24), '#212121', [x, y, z], [PI / 2, 0, 0], null, { roughness: 0.9 }); add(g, cyl(r * 0.45, r * 0.45, w + 0.02, 16), '#cfd8dc', [x, y, z], [PI / 2, 0, 0], null, METAL); };

// ───────── 옷·꾸미기 ─────────
B.sock = () => {
  const g = G(), c = '#ef5350', o = { roughness: 0.95 };
  add(g, cyl(0.32, 0.3, 1.1, 24), c, [0, 0.35, 0], null, null, o);
  add(g, sph(0.33), c, [0.02, -0.3, 0], null, null, o);
  add(g, cap(0.3, 0.55), c, [0.42, -0.45, 0], [0, 0, PI / 2 - 0.15], null, o);
  add(g, sph(0.3), '#fafafa', [0.78, -0.5, 0], null, [0.8, 1, 1], o);
  add(g, cyl(0.34, 0.34, 0.25, 24), '#fafafa', [0, 0.85, 0], null, null, o);
  [0.5, 0.3].forEach(y => add(g, cyl(0.325, 0.325, 0.07, 24), '#fafafa', [0, y, 0]));
  return tilt(g, 0, -0.3, 0.1);
};
B.glove = () => {
  const g = G(), c = '#e53935', o = { roughness: 0.95 };
  add(g, rbox(0.95, 0.85, 0.32, 0.15), c, [0, -0.1, 0], null, null, o);
  [[-0.34, 0.55], [-0.11, 0.7], [0.12, 0.65], [0.35, 0.5]].forEach(([x, l]) => add(g, cap(0.11, l), c, [x, 0.3 + l / 2, 0], null, null, o));
  add(g, cap(0.12, 0.4), c, [-0.62, 0.0, 0], [0, 0, 0.9], null, o);
  add(g, cyl(0.42, 0.46, 0.4, 24), '#fafafa', [0, -0.7, 0], null, [1, 1, 0.5], o);
  return tilt(g, 0, -0.3, -0.15);
};
B.sneaker = () => {
  const g = G(), c = '#1e88e5';
  add(g, rbox(2.1, 0.2, 0.78, 0.09), '#fafafa', [0, -0.4, 0]);
  add(g, rbox(1.9, 0.45, 0.7, 0.2), c, [0.02, -0.12, 0], null, null, { roughness: 0.8 });
  add(g, rbox(0.85, 0.55, 0.68, 0.2), c, [-0.5, 0.25, 0], null, null, { roughness: 0.8 });
  add(g, sph(0.36), '#fafafa', [0.78, -0.12, 0], null, [1, 0.62, 0.98]);
  add(g, cyl(0.28, 0.28, 0.05, 20), '#0d47a1', [-0.52, 0.53, 0], null, [1.2, 1, 1]);
  for (let i = 0; i < 4; i++) add(g, box(0.06, 0.04, 0.45), '#fafafa', [-0.05 + i * 0.17, 0.14 - i * 0.07, 0], [0, 0.25, -0.4]);
  add(g, box(0.9, 0.08, 0.705), '#ffc93c', [0, -0.2, 0]);
  return tilt(g, 0, -0.5, 0);
};
B.scarf = () => {
  const g = G(), c = '#e53935', o = { roughness: 1 };
  add(g, tor(0.6, 0.24), c, [0, 0.5, 0], [PI / 2, 0, 0], [1, 1, 0.9], o);
  [[-0.25, 0.12, 1.2], [0.2, -0.1, 1.0]].forEach(([x, rz, len], k) => {
    const h = G(); h.position.set(x, 0.4, 0.55); h.rotation.z = rz;
    add(h, rbox(0.42, len, 0.14, 0.05), c, [0, -len / 2, 0], null, null, o);
    [0.3, 0.55].forEach(t => add(h, box(0.425, 0.08, 0.145), '#fafafa', [0, -len * t, 0]));
    for (let i = 0; i < 5; i++) add(h, box(0.04, 0.16, 0.04), '#fafafa', [-0.16 + i * 0.08, -len - 0.07, 0]);
    g.add(h);
  });
  return g;
};
B.ring = () => {
  const g = G();
  add(g, tor(0.7, 0.1), '#fbc02d', [0, -0.25, 0], null, null, GOLD);
  add(g, cyl(0.2, 0.12, 0.2, 8), '#fbc02d', [0, 0.53, 0], null, null, GOLD);
  add(g, new THREE.OctahedronGeometry(0.3), '#4fc3f7', [0, 0.82, 0], null, [1, 0.8, 1], { roughness: 0.05, metalness: 0.3, flatShading: true, emissive: '#0288d1', emissiveIntensity: 0.25 });
  return tilt(g, 0, -0.5, 0.15);
};
B.crown = () => {
  const g = G();
  add(g, cyl(0.8, 0.8, 0.5, 40, true), '#fbc02d', [0, -0.3, 0], null, null, { ...GOLD, side: THREE.DoubleSide });
  add(g, tor(0.8, 0.06), '#f9a825', [0, -0.55, 0], [PI / 2, 0, 0], null, GOLD);
  ring(g, 7, (h, i) => {
    add(h, cone(0.24, 0.7, 4), '#fbc02d', [0.76, 0.28, 0], [0, PI / 4, 0], [0.35, 1, 1], GOLD);
    add(h, sph(0.09), i % 2 ? '#e53935' : '#1e88e5', [0.78, 0.68, 0], null, null, GLOSS);
    add(h, sph(0.08), i % 2 ? '#1e88e5' : '#e53935', [0.82, -0.3, 0], null, null, GLOSS);
  });
  return tilt(g, 0.3, 0, 0);
};
B.tie = () => {
  const g = G(), c = '#c62828';
  add(g, slab([[-0.17, 0.75], [0.17, 0.75], [0.36, -0.75], [0, -1.15], [-0.36, -0.75]], 0.06, 0.02), c);
  add(g, slab([[-0.24, 1.1], [0.24, 1.1], [0.16, 0.72], [-0.16, 0.72]], 0.12, 0.03), '#b71c1c');
  for (let i = 0; i < 5; i++) add(g, box(0.7, 0.07, 0.012), '#ffc93c', [0, 0.45 - i * 0.3, 0.055], [0, 0, 0.5], [0.35 + i * 0.13, 1, 1]);
  return tilt(g, 0, -0.3, 0);
};
B.tshirt = () => {
  const g = G(), c = '#29b6f6';
  add(g, slab([[-0.7, -1], [0.7, -1], [0.7, 0.35], [1.0, 0.1], [1.3, 0.45], [0.7, 1], [0.3, 1], [0, 0.82], [-0.3, 1], [-0.7, 1], [-1.3, 0.45], [-1.0, 0.1], [-0.7, 0.35]], 0.16, 0.05), c, null, null, null, { roughness: 0.95 });
  add(g, tor(0.31, 0.04, PI), '#0288d1', [0, 1.0, 0.1], [0, 0, PI], [1, 0.6, 1]);
  add(g, slab([[0, 0.3], [0.09, 0.09], [0.32, 0.09], [0.14, -0.06], [0.2, -0.3], [0, -0.16], [-0.2, -0.3], [-0.14, -0.06], [-0.32, 0.09], [-0.09, 0.09]], 0.02, 0), '#ffeb3b', [0, 0.05, 0.14]);
  return tilt(g, 0, -0.3, 0);
};

// ───────── 놀이·악기 ─────────
B.baseball = () => {
  const g = G();
  add(g, sph(1, 48, 32), '#fafafa', null, null, null, { roughness: 0.7 });
  [-1, 1].forEach(s => {
    add(g, tor(0.8, 0.02), '#d32f2f', [s * 0.6, 0, 0], [0, PI / 2, 0]);
    for (let i = 0; i < 26; i++) { const a = i * PI * 2 / 26; add(g, box(0.1, 0.02, 0.02), '#d32f2f', [s * 0.61, Math.sin(a) * 0.8, Math.cos(a) * 0.8], [a, 0, s * 0.6]); }
  });
  return tilt(g, 0.3, 0.6, 0.3);
};
B.bat = () => {
  const g = G();
  add(g, lathe([[0, -1.25], [0.12, -1.25], [0.13, -1.18], [0.07, -1.12], [0.07, -0.4], [0.19, 0.55], [0.22, 1.1], [0.16, 1.24], [0, 1.26]]), '#c98b4e', null, null, null, { roughness: 0.4 });
  add(g, cyl(0.075, 0.075, 0.6, 16), '#263238', [0, -0.8, 0]);
  return tilt(g, 0, 0, -0.75);
};
B.paddle = () => {
  const g = G();
  add(g, cyl(0.75, 0.75, 0.05, 40), '#d7b98a', [0, 0.35, 0], [PI / 2, 0, 0], [1, 1, 1.08]);
  add(g, cyl(0.72, 0.72, 0.03, 40), '#d32f2f', [0, 0.35, 0.04], [PI / 2, 0, 0], [1, 1, 1.08], { roughness: 0.9 });
  add(g, cyl(0.72, 0.72, 0.03, 40), '#212121', [0, 0.35, -0.04], [PI / 2, 0, 0], [1, 1, 1.08], { roughness: 0.9 });
  add(g, rbox(0.24, 0.85, 0.2, 0.06), '#a1662f', [0, -0.8, 0]);
  add(g, sph(0.2), '#fff3e0', [0.95, -0.7, 0.2], null, null, { roughness: 0.4 });
  return tilt(g, 0, -0.4, 0.3);
};
B.bowlingpin = () => {
  const g = G();
  add(g, lathe([[0, -1.1], [0.26, -1.1], [0.38, -0.8], [0.42, -0.45], [0.33, 0.0], [0.16, 0.38], [0.15, 0.55], [0.22, 0.8], [0.18, 1.02], [0, 1.1]]), '#fafafa', null, null, null, { roughness: 0.2 });
  [0.4, 0.52].forEach(y => add(g, cyl(0.165, 0.165, 0.06, 24), '#d32f2f', [0, y, 0]));
  return tilt(g, 0, 0, -0.2);
};
B.top = () => {
  const g = G();
  add(g, lathe([[0, -0.9], [0.05, -0.85], [0.78, 0.05], [0.8, 0.3], [0.3, 0.42], [0.09, 0.46], [0.09, 0.9], [0, 0.92]]), '#e53935', null, null, null, GLOSS);
  add(g, tor(0.79, 0.06), '#fdd835', [0, 0.18, 0], [PI / 2, 0, 0]);
  add(g, tor(0.45, 0.04), '#1e88e5', [0, -0.37, 0], [PI / 2, 0, 0]);
  add(g, cone(0.06, 0.14, 12), '#90a4ae', [0, -0.95, 0], [PI, 0, 0], null, METAL);
  return tilt(g, 0, 0, 0.3);
};
B.kite = () => {
  const g = G();
  const D = [[0, 1.1], [0.75, 0.25], [0, -1.0], [-0.75, 0.25]];
  add(g, slab(D, 0.03, 0), '#e53935');
  add(g, slab([[0, 1.1], [0.75, 0.25], [0, 0.25]], 0.034, 0), '#fdd835');
  add(g, slab([[0, 0.25], [0, -1.0], [-0.75, 0.25]], 0.034, 0), '#1e88e5');
  add(g, box(0.035, 2.1, 0.05), '#8d5524', [0, 0.05, 0]); add(g, box(1.5, 0.035, 0.05), '#8d5524', [0, 0.25, 0]);
  const pts = [[0, -1.0, 0], [0.25, -1.4, 0], [-0.1, -1.8, 0], [0.3, -2.2, 0], [0.05, -2.6, 0]];
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 30, 0.015, 6), '#616161');
  pts.slice(1, 4).forEach((p, i) => [-1, 1].forEach(s => add(g, cone(0.1, 0.2, 3), ['#fdd835', '#43a047', '#ec407a'][i], [p[0] + s * 0.1, p[1], 0], [0, 0, s * PI / 2], [1, 1, 0.3])));
  return tilt(g, 0, -0.3, 0.3);
};
B.blocks = () => {
  const g = G();
  const brick = (c, x, y, w) => {
    add(g, rbox(w, 0.5, 0.8, 0.03), c, [x, y, 0], null, null, { roughness: 0.25 });
    for (let i = 0; i < Math.round(w / 0.4); i++) [-0.2, 0.2].forEach(z => add(g, cyl(0.12, 0.12, 0.1, 16), c, [x - w / 2 + 0.2 + i * 0.4, y + 0.3, z], null, null, { roughness: 0.25 }));
  };
  brick('#e53935', 0, -0.6, 1.6); brick('#1e88e5', -0.4, -0.1, 0.8); brick('#fdd835', 0.4, -0.1, 0.8); brick('#43a047', 0, 0.4, 0.8);
  return tilt(g, 0, -0.55, 0);
};
B.teddy = () => {
  const g = G(), c = '#a1662f', l = '#e8c9a0', o = { roughness: 1 };
  add(g, sph(0.62), c, [0, -0.45, 0], null, [1, 1.05, 0.9], o);
  add(g, sph(0.38), l, [0, -0.45, 0.3], null, [1, 1.1, 0.6], o);
  add(g, sph(0.52), c, [0, 0.5, 0], null, null, o);
  [-1, 1].forEach(s => {
    add(g, sph(0.2), c, [s * 0.42, 0.92, 0], null, [1, 1, 0.6], o); add(g, sph(0.11), l, [s * 0.42, 0.92, 0.08], null, [1, 1, 0.5], o);
    add(g, sph(0.22), c, [s * 0.68, -0.2, 0.1], null, [0.9, 1.5, 0.9], o);
    add(g, sph(0.25), c, [s * 0.4, -1.0, 0.25], null, [0.9, 0.9, 1.4], o); add(g, sph(0.14), l, [s * 0.4, -1.0, 0.55], null, [1, 1, 0.4], o);
  });
  add(g, sph(0.22), l, [0, 0.38, 0.42], null, [1, 0.8, 0.8], o);
  add(g, sph(0.07), '#212121', [0, 0.45, 0.6]); eyes(g, 0.2, 0.62, 0.45, 0.06);
  [-1, 1].forEach(s => add(g, cone(0.14, 0.26, 4), '#e53935', [s * 0.15, 0.03, 0.5], [0, 0, s * PI / 2], [1, 1, 0.5]));
  return g;
};
B.piano = () => {
  const g = G(), k = '#1b1b1b';
  add(g, box(2.2, 1.4, 0.55), k, [0, 0.15, -0.2], null, null, { roughness: 0.15 });
  add(g, box(2.2, 0.16, 0.5), k, [0, -0.2, 0.3], null, null, { roughness: 0.15 });
  add(g, box(2.0, 0.06, 0.4), '#fafafa', [0, -0.1, 0.33]);
  for (let i = 0; i < 14; i++) {
    add(g, box(0.008, 0.062, 0.4), '#9e9e9e', [-1 + (i + 1) * (2 / 14), -0.1, 0.33]);
    if (![2, 6, 9, 13].includes(i)) add(g, box(0.08, 0.06, 0.24), k, [-1 + (i + 1) * (2 / 14), -0.05, 0.25]);
  }
  [-1, 1].forEach(s => { add(g, box(0.12, 0.6, 0.12), k, [s * 1.0, -0.58, 0.45]); add(g, box(0.14, 0.75, 0.55), k, [s * 1.03, -0.9, -0.2]); });
  add(g, box(0.9, 0.5, 0.02), '#fffde7', [0, 0.45, 0.085], [-0.15, 0, 0]);
  [-0.12, 0, 0.12].forEach(x => add(g, box(0.07, 0.03, 0.2), '#fbc02d', [x, -1.2, 0.15], null, null, GOLD));
  return tilt(g, 0, -0.5, 0);
};
B.guitar = () => {
  const g = G(), c = '#c98b4e';
  add(g, cyl(0.72, 0.72, 0.24, 40), c, [0, -0.75, 0], [PI / 2, 0, 0], null, GLOSS);
  add(g, cyl(0.55, 0.55, 0.24, 40), c, [0, 0.05, 0], [PI / 2, 0, 0], null, GLOSS);
  add(g, cyl(0.2, 0.2, 0.25, 24), '#212121', [0, -0.25, 0], [PI / 2, 0, 0]);
  add(g, tor(0.22, 0.025), '#5d4037', [0, -0.25, 0.125]);
  add(g, box(0.5, 0.09, 0.06), '#3e2723', [0, -0.95, 0.14]);
  add(g, box(0.18, 1.5, 0.08), '#4e342e', [0, 1.25, 0.06]);
  add(g, rbox(0.3, 0.45, 0.08, 0.04), '#3e2723', [0, 2.15, 0.06]);
  for (let i = 0; i < 6; i++) { add(g, box(0.008, 3.0, 0.008), '#eceff1', [-0.06 + i * 0.024, 0.55, 0.135]); add(g, sph(0.04), '#cfd8dc', [i < 3 ? -0.19 : 0.19, 2.02 + (i % 3) * 0.13, 0.06], null, null, METAL); }
  for (let i = 0; i < 7; i++) add(g, box(0.18, 0.012, 0.085), '#cfd8dc', [0, 0.6 + i * 0.2, 0.06]);
  return tilt(g, 0, -0.3, -0.45);
};
B.xylophone = () => {
  const g = G();
  [-1, 1].forEach(s => add(g, box(2.3, 0.14, 0.1), '#8d5524', [0, -0.1, s * 0.28], [0, s * 0.1, 0]));
  ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#29b6f6', '#1e88e5', '#8e24aa', '#ec407a'].forEach((c, i) => {
    const len = 1.25 - i * 0.09; add(g, rbox(0.22, 0.08, len, 0.03), c, [-0.98 + i * 0.28, 0.02, 0], null, null, GLOSS);
    [-1, 1].forEach(s => add(g, sph(0.03), '#cfd8dc', [-0.98 + i * 0.28, 0.07, s * (len / 2 - 0.12)], null, null, METAL));
  });
  [[-0.3, 0.5], [0.5, -0.3]].forEach(([x, rz]) => { const h = G(); add(h, cyl(0.025, 0.025, 1.1, 8), '#d7b98a'); add(h, sph(0.1), '#e53935', [0, 0.55, 0]); h.position.set(x, 0.3, 0.75); h.rotation.set(PI / 2 - 0.3, 0, rz); g.add(h); });
  return tilt(g, 0.55, -0.25, 0);
};
B.slide = () => {
  const g = G(), red = '#e53935', blue = '#1e88e5';
  add(g, box(0.8, 0.08, 0.8), blue, [-0.7, 0.5, 0]);
  [[-1.05, 0.35], [-1.05, -0.35], [-0.35, 0.35], [-0.35, -0.35]].forEach(([x, z]) => add(g, cyl(0.045, 0.045, 1.7, 10), red, [x, -0.35, z]));
  [-1, 1].forEach(s => { add(g, cyl(0.03, 0.03, 0.5, 8), red, [-1.05, 0.8, s * 0.35]); add(g, cyl(0.03, 0.03, 0.7, 8), red, [-0.7, 1.05, s * 0.35], [0, 0, PI / 2]); add(g, cyl(0.03, 0.03, 0.5, 8), red, [-0.35, 0.8, s * 0.35]); });
  for (let i = 0; i < 5; i++) add(g, cyl(0.03, 0.03, 0.7, 8), '#cfd8dc', [-1.05, -0.9 + i * 0.3, 0], [PI / 2, 0, 0], null, METAL);
  const ch = G(); ch.position.set(0.45, -0.32, 0); ch.rotation.z = -0.72;
  add(ch, box(2.3, 0.06, 0.6), '#fdd835'); [-1, 1].forEach(s => add(ch, box(2.3, 0.2, 0.05), red, [0, 0.08, s * 0.32]));
  g.add(ch);
  return tilt(g, 0, -0.55, 0);
};

// ───────── 탈것 ─────────
B.bus = () => {
  const g = G();
  add(g, rbox(2.5, 1.0, 0.95, 0.14), '#fdd835', [0, 0.1, 0], null, null, GLOSS);
  add(g, box(2.2, 0.36, 0.97), '#b3e5fc', [-0.05, 0.28, 0], null, null, { roughness: 0.1 });
  for (let i = 0; i < 5; i++) add(g, box(0.05, 0.38, 0.975), '#fdd835', [-1.0 + i * 0.44, 0.28, 0]);
  add(g, box(0.04, 0.4, 0.8), '#b3e5fc', [1.245, 0.25, 0], null, null, { roughness: 0.1 });
  add(g, box(2.52, 0.07, 0.96), '#212121', [0, -0.12, 0]);
  add(g, box(0.3, 0.7, 0.02), '#f9a825', [0.85, -0.02, 0.48]);
  [[-0.8, 0.45], [0.75, 0.45], [-0.8, -0.45], [0.75, -0.45]].forEach(([x, z]) => wheel(g, x, -0.42, z, 0.27, 0.18));
  [-0.3, 0.3].forEach(z => add(g, sph(0.07), '#fff59d', [1.25, -0.2, z], null, null, { emissive: '#ffeb3b', emissiveIntensity: 0.6 }));
  return tilt(g, 0, -0.6, 0);
};
B.train = () => {
  const g = G(), blue = '#1e88e5', red = '#e53935';
  add(g, cyl(0.42, 0.42, 1.4, 28), blue, [0.35, 0.1, 0], [0, 0, PI / 2], null, GLOSS);
  add(g, cyl(0.44, 0.44, 0.1, 28), '#fbc02d', [1.05, 0.1, 0], [0, 0, PI / 2], null, GOLD);
  add(g, rbox(0.85, 1.1, 0.95, 0.06), red, [-0.75, 0.3, 0], null, null, GLOSS);
  add(g, box(0.5, 0.4, 0.97), '#b3e5fc', [-0.75, 0.48, 0]);
  add(g, rbox(1.0, 0.1, 1.1, 0.04), '#b71c1c', [-0.75, 0.9, 0]);
  add(g, cyl(0.13, 0.1, 0.45, 16), '#212121', [0.7, 0.7, 0]); add(g, cyl(0.2, 0.13, 0.16, 16), '#212121', [0.7, 0.98, 0]);
  add(g, sph(0.16), '#fbc02d', [0.2, 0.58, 0], null, null, GOLD);
  add(g, box(2.3, 0.14, 0.85), '#37474f', [-0.05, -0.32, 0]);
  [-0.85, -0.2, 0.5].forEach(x => [-1, 1].forEach(s => { add(g, cyl(0.28, 0.28, 0.1, 24), red, [x, -0.5, s * 0.46], [PI / 2, 0, 0]); add(g, cyl(0.1, 0.1, 0.12, 16), '#fbc02d', [x, -0.5, s * 0.46], [PI / 2, 0, 0]); }));
  add(g, cone(0.45, 0.4, 4), '#37474f', [1.25, -0.35, 0], [0, PI / 4, -PI / 2], [0.6, 1, 1.3]);
  add(g, sph(0.1), '#fff59d', [1.1, 0.1, 0], null, null, { emissive: '#ffeb3b', emissiveIntensity: 0.8 });
  [[0.75, 1.3, 0.16], [0.6, 1.6, 0.22], [0.4, 1.95, 0.28]].forEach(([x, y, r]) => add(g, sph(r), '#eceff1', [x, y, 0], null, null, { transparent: true, opacity: 0.85 }));
  return tilt(g, 0, -0.6, 0);
};
B.airplane = () => {
  const g = G(), w = '#fafafa', b = '#1e88e5';
  add(g, cap(0.32, 1.9), w, null, [0, 0, PI / 2], null, GLOSS);
  add(g, sph(0.2), '#263238', [1.1, 0.08, 0], null, [1.2, 0.6, 1.1], GLOSS);
  [-1, 1].forEach(s => {
    add(g, slab([[0.35, 0], [-0.25, 0], [-0.55, 1.35], [-0.2, 1.35]], 0.06, 0.02), b, [0.1, -0.08, s * 0.25], [s * PI / 2, 0, 0]);
    add(g, slab([[0.2, 0], [-0.15, 0], [-0.3, 0.55], [-0.1, 0.55]], 0.05, 0.02), b, [-1.0, 0.1, s * 0.15], [s * PI / 2, 0, 0]);
    add(g, cyl(0.12, 0.12, 0.4, 16), '#cfd8dc', [0.05, -0.22, s * 0.75], [0, 0, PI / 2], null, METAL);
    for (let i = 0; i < 7; i++) add(g, sph(0.05), '#4fc3f7', [0.75 - i * 0.22, 0.1, s * 0.3], null, [1, 1, 0.3]);
  });
  add(g, slab([[0.25, 0], [-0.2, 0], [-0.4, 0.65], [-0.15, 0.65]], 0.06, 0.02), b, [-1.0, 0.2, 0]);
  add(g, cyl(0.325, 0.325, 0.12, 28), b, [-0.4, 0, 0], [0, 0, PI / 2]);
  return tilt(g, 0.2, -0.6, 0.15);
};
B.sailboat = () => {
  const g = G();
  add(g, slab([[-1.1, 0.2], [1.3, 0.2], [0.8, -0.35], [-0.8, -0.35]], 0.7, 0.05), '#a1662f', [0, -0.75, 0]);
  add(g, box(2.3, 0.06, 0.82), '#d7b98a', [0.1, -0.52, 0]);
  add(g, cyl(0.045, 0.045, 2.2, 10), '#6d4c41', [0, 0.55, 0]);
  const sail = (pts, c) => { const s = new THREE.Shape(); pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](p[0], p[1])); add(g, new THREE.ShapeGeometry(s), c, null, null, null, { side: THREE.DoubleSide, roughness: 0.9 }); };
  sail([[0.07, 1.55], [0.07, -0.35], [1.15, -0.35]], '#fafafa'); sail([[-0.07, 1.3], [-0.07, -0.35], [-0.85, -0.35]], '#e3f2fd');
  add(g, slab([[0, 0], [0.35, 0.1], [0, 0.2]], 0.02, 0), '#e53935', [0.04, 1.5, 0]);
  add(g, cyl(1.5, 1.5, 0.03, 40), '#4fc3f7', [0.1, -1.0, 0], null, [1, 1, 0.7], { transparent: true, opacity: 0.7, roughness: 0.1 });
  return tilt(g, 0, -0.4, 0);
};
B.bicycle = () => {
  const g = G(), c = '#e53935', R = [-0.8, 0, 0], F = [0.8, 0, 0], P = [-0.1, 0, 0], S = [-0.32, 0.72, 0], H = [0.52, 0.72, 0];
  [R, F].forEach(p => {
    add(g, tor(0.55, 0.055), '#212121', p); add(g, tor(0.5, 0.015), '#cfd8dc', p, null, null, METAL);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; bar(g, p, [p[0] + Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], 0.008, '#b0bec5'); }
    add(g, cyl(0.06, 0.06, 0.14, 12), '#90a4ae', p, [PI / 2, 0, 0]);
  });
  [[R, P], [P, S], [R, S], [S, H], [P, H], [H, F]].forEach(([a, b]) => bar(g, a, b, 0.04, c));
  bar(g, H, [0.45, 1.05, 0], 0.035, '#90a4ae'); bar(g, [0.45, 1.05, -0.35], [0.45, 1.05, 0.35], 0.03, '#212121');
  bar(g, S, [-0.36, 0.9, 0], 0.03, '#90a4ae'); add(g, sph(0.2), '#212121', [-0.4, 0.95, 0], null, [1.4, 0.35, 0.7]);
  add(g, cyl(0.13, 0.13, 0.04, 20), '#90a4ae', P, [PI / 2, 0, 0]);
  bar(g, [-0.1, 0, -0.16], [-0.1, 0.2, -0.16], 0.02, '#616161'); bar(g, [-0.1, 0, 0.16], [-0.1, -0.2, 0.16], 0.02, '#616161');
  add(g, box(0.18, 0.04, 0.1), '#212121', [-0.1, 0.2, -0.2]); add(g, box(0.18, 0.04, 0.1), '#212121', [-0.1, -0.2, 0.2]);
  return tilt(g, 0, -0.45, 0);
};
B.truck = () => {
  const g = G();
  add(g, box(2.5, 0.16, 0.85), '#37474f', [0, -0.28, 0]);
  add(g, rbox(0.8, 0.95, 0.95, 0.1), '#e53935', [0.85, 0.2, 0], null, null, GLOSS);
  add(g, box(0.5, 0.32, 0.97), '#b3e5fc', [0.9, 0.42, 0]); add(g, box(0.03, 0.34, 0.75), '#b3e5fc', [1.25, 0.42, 0]);
  add(g, box(1.6, 0.06, 0.95), '#fb8c00', [-0.42, -0.15, 0]);
  [-0.47, 0.47].forEach(z => add(g, box(1.6, 0.6, 0.05), '#fb8c00', [-0.42, 0.15, z]));
  add(g, box(0.05, 0.6, 0.95), '#fb8c00', [-1.2, 0.15, 0]); add(g, box(0.05, 0.75, 0.95), '#ef6c00', [0.38, 0.22, 0]);
  [[-0.2, 0.12, 0.1, 0.32], [-0.7, 0.1, -0.1, 0.3], [-0.45, 0.25, 0.15, 0.26]].forEach(([x, y, z, r]) => add(g, new THREE.IcosahedronGeometry(r, 1), '#8d6e63', [x, y, z], null, null, { flatShading: true }));
  [-0.9, -0.3, 0.85].forEach(x => [-0.46, 0.46].forEach(z => wheel(g, x, -0.45, z, 0.26, 0.18)));
  return tilt(g, 0, -0.6, 0);
};
B.helicopter = () => {
  const g = G(), c = '#e53935';
  add(g, sph(0.6, 32, 24), c, null, null, [1.2, 0.95, 0.9], GLOSS);
  add(g, sph(0.5, 32, 24), '#b3e5fc', [0.35, 0.05, 0], null, [1.05, 0.9, 0.95], { roughness: 0.05, transparent: true, opacity: 0.8 });
  bar(g, [-0.5, 0.1, 0], [-1.7, 0.3, 0], 0.09, c);
  add(g, slab([[0, 0], [-0.3, 0.45], [-0.12, 0.45], [0.15, 0]], 0.05, 0.01), c, [-1.6, 0.3, 0]);
  [0, PI / 2].forEach(a => add(g, box(0.5, 0.05, 0.02), '#37474f', [-1.7, 0.32, 0.1], [0, 0, a]));
  add(g, cyl(0.05, 0.05, 0.3, 10), '#37474f', [0, 0.68, 0]); add(g, sph(0.09), '#37474f', [0, 0.84, 0]);
  [0.3, 0.3 + PI / 2].forEach(a => add(g, box(2.8, 0.025, 0.14), '#455a64', [0, 0.82, 0], [0, a, 0]));
  [-0.4, 0.4].forEach(z => { bar(g, [-0.6, -0.75, z], [0.75, -0.75, z], 0.035, '#37474f'); bar(g, [-0.3, -0.45, z * 0.8], [-0.3, -0.75, z], 0.025, '#37474f'); bar(g, [0.35, -0.45, z * 0.8], [0.35, -0.75, z], 0.025, '#37474f'); });
  return tilt(g, 0.1, -0.6, 0.05);
};
B.hotairballoon = () => {
  const g = G();
  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  const tex = canvasTex(384, 64, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = cols[i % 6]; c.fillRect(i * w / 12, 0, w / 12 + 1, h); } });
  add(g, lathe([[0.25, -0.55], [0.55, -0.15], [0.95, 0.5], [1.0, 0.9], [0.8, 1.4], [0.4, 1.7], [0, 1.78]], 48), mat('#ffffff', { map: tex, roughness: 0.7, side: THREE.DoubleSide }));
  add(g, rbox(0.5, 0.4, 0.5, 0.05), '#a1662f', [0, -1.3, 0], null, null, { roughness: 1 });
  add(g, tor(0.36, 0.04), '#8d5524', [0, -1.1, 0], [PI / 2, 0, PI / 4], [1, 1, 1]);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => bar(g, [x * 0.22, -1.1, z * 0.22], [x * 0.2, -0.5, z * 0.2], 0.012, '#5d4037'));
  add(g, cone(0.1, 0.3, 12), '#ffb300', [0, -0.8, 0], null, null, { emissive: '#ff6f00', emissiveIntensity: 1 });
  return g;
};

// ───────── 동물 ─────────
B.pig = () => {
  const g = G(), c = '#f8a5b8', d = '#ec8aa0';
  add(g, sph(0.9, 36, 28), c, null, null, [1.2, 1, 1]);
  add(g, cyl(0.3, 0.32, 0.22, 24), d, [1.05, 0.05, 0], [0, 0, PI / 2]);
  [-0.11, 0.11].forEach(z => add(g, sph(0.06), '#ad5a70', [1.16, 0.05, z], null, [0.4, 1.3, 1]));
  [-1, 1].forEach(s => {
    add(g, sph(0.07), '#212121', [0.85, 0.38, s * 0.33]);
    add(g, cone(0.2, 0.35, 4), d, [0.55, 0.85, s * 0.42], [s * 0.4, 0, -0.5], [1, 1, 0.5]);
    add(g, cyl(0.16, 0.14, 0.4, 14), c, [0.5, -0.85, s * 0.4]); add(g, cyl(0.16, 0.14, 0.4, 14), c, [-0.5, -0.85, s * 0.4]);
    add(g, cyl(0.145, 0.145, 0.1, 14), '#ad5a70', [0.5, -1.02, s * 0.4]); add(g, cyl(0.145, 0.145, 0.1, 14), '#ad5a70', [-0.5, -1.02, s * 0.4]);
  });
  add(g, tor(0.12, 0.035, PI * 1.6), d, [-1.12, 0.25, 0], [0, 0.4, 0]);
  return tilt(g, 0, -0.6, 0);
};
B.rabbit = () => {
  const g = G(), w = '#fafafa', o = { roughness: 0.95 };
  add(g, sph(0.65), w, [0, -0.5, 0], null, [1, 1.05, 0.95], o);
  add(g, sph(0.52), w, [0, 0.4, 0.05], null, null, o);
  [-1, 1].forEach(s => {
    add(g, cap(0.13, 0.75), w, [s * 0.22, 1.2, 0], [0, 0, -s * 0.13], [1, 1, 0.55], o);
    add(g, cap(0.07, 0.6), '#f8bbd0', [s * 0.22, 1.2, 0.06], [0, 0, -s * 0.13], [1, 1, 0.3]);
    add(g, sph(0.2), w, [s * 0.35, -1.05, 0.3], null, [0.9, 0.6, 1.5], o);
    add(g, sph(0.16), w, [s * 0.45, -0.35, 0.4], null, [0.8, 1.2, 0.8], o);
    add(g, sph(0.13), '#f8bbd0', [s * 0.3, 0.25, 0.42], null, [1, 0.8, 0.5]);
  });
  eyes(g, 0.2, 0.5, 0.5, 0.065);
  add(g, sph(0.06), '#ec407a', [0, 0.36, 0.56]);
  add(g, box(0.12, 0.1, 0.02), '#ffffff', [0, 0.22, 0.52]);
  add(g, sph(0.2), w, [0, -0.7, -0.6], null, null, o);
  return g;
};
B.chick = () => {
  const g = G(), y = '#ffd93b', o = { roughness: 0.95 };
  add(g, sph(0.75), y, [0, -0.3, 0], null, [1, 0.95, 1], o);
  add(g, sph(0.5), y, [0, 0.55, 0.1], null, null, o);
  eyes(g, 0.2, 0.65, 0.53, 0.06);
  add(g, cone(0.12, 0.28, 12), '#fb8c00', [0, 0.5, 0.65], [PI / 2, 0, 0]);
  [-1, 1].forEach(s => {
    add(g, sph(0.35), '#ffca28', [s * 0.72, -0.25, 0], [0, 0, s * 0.3], [0.3, 1, 0.8], o);
    add(g, cyl(0.03, 0.03, 0.25, 8), '#fb8c00', [s * 0.25, -1.08, 0.05]);
    [-0.4, 0, 0.4].forEach(a => add(g, box(0.04, 0.03, 0.22), '#fb8c00', [s * 0.25 + Math.sin(a) * 0.1, -1.2, 0.15], [0, a, 0]));
    add(g, sph(0.1), '#ffb199', [s * 0.36, 0.48, 0.42], null, [1, 0.7, 0.4]);
  });
  [-0.15, 0, 0.15].forEach(r => add(g, cone(0.05, 0.25, 6), y, [r * 0.6, 1.1, 0.1], [0, 0, -r * 2]));
  return g;
};
B.penguin = () => {
  const g = G(), k = '#263238';
  add(g, sph(0.8, 36, 28), k, null, null, [0.9, 1.25, 0.85]);
  add(g, sph(0.68, 32, 24), '#fafafa', [0, -0.12, 0.2], null, [0.85, 1.2, 0.75]);
  [-1, 1].forEach(s => {
    add(g, sph(0.15), '#fafafa', [s * 0.22, 0.55, 0.6], null, [1, 1.1, 0.5]); add(g, sph(0.07), '#212121', [s * 0.22, 0.55, 0.69]);
    add(g, sph(0.4), k, [s * 0.75, -0.05, 0], [0, 0, s * 0.35], [0.25, 1.3, 0.7]);
    add(g, sph(0.22), '#fb8c00', [s * 0.3, -0.98, 0.3], null, [1, 0.3, 1.5]);
  });
  add(g, cone(0.12, 0.3, 12), '#fb8c00', [0, 0.38, 0.75], [PI / 2, 0, 0], [1, 1, 0.7]);
  return g;
};
B.fish = () => {
  const g = G(), c = '#fb8c00';
  add(g, sph(0.8, 36, 28), c, null, null, [1.35, 0.9, 0.45], GLOSS);
  add(g, cone(0.6, 0.75, 4), c, [-1.3, 0, 0], [PI / 4, 0, -PI / 2], [1, 1, 0.22]);
  add(g, cone(0.3, 0.5, 4), '#ef6c00', [0, 0.8, 0], [0, PI / 4, -0.4], [1, 1, 0.2]);
  add(g, cone(0.2, 0.35, 4), '#ef6c00', [0.1, -0.75, 0], [0, PI / 4, PI + 0.4], [1, 1, 0.2]);
  [-1, 1].forEach(s => {
    add(g, sph(0.14), '#fafafa', [0.72, 0.15, s * 0.26], null, [1, 1, 0.5]); add(g, sph(0.07), '#212121', [0.76, 0.15, s * 0.31]);
    add(g, cone(0.18, 0.4, 4), '#ef6c00', [0.15, -0.2, s * 0.38], [0, 0, 2.2], [1, 1, 0.2]);
    [-0.1, -0.5].forEach(x => add(g, tor(0.62 - Math.abs(x) * 0.25, 0.03, PI), '#fafafa', [x, 0, s * 0.02], [0, PI / 2, 0], [0.5, 1.08, 1]));
  });
  add(g, tor(0.07, 0.025), '#bf360c', [1.07, -0.08, 0], [0, PI / 2, 0]);
  [[1.4, 0.5, 0.08], [1.55, 0.8, 0.12]].forEach(([x, y, r]) => add(g, sph(r), '#b3e5fc', [x, y, 0], null, null, { transparent: true, opacity: 0.6, roughness: 0.05 }));
  return tilt(g, 0, -0.4, 0);
};
B.turtle = () => {
  const g = G(), sk = '#8bc34a';
  add(g, dome(0.9), '#2e7d32', [0, -0.1, 0], null, [1.05, 0.7, 1.2]);
  add(g, cyl(0.93, 0.93, 0.1, 32), '#fff3c4', [0, -0.13, 0], null, [1.05, 1, 1.2]);
  [[0, 0, 0.32], [0.45, 0, 0.26], [-0.45, 0, 0.26], [0.22, 0.42, 0.26], [-0.22, 0.42, 0.26], [0.22, -0.42, 0.26], [-0.22, -0.42, 0.26]].forEach(([x, z, r]) => {
    const y = Math.sqrt(Math.max(0, 1 - (x / 0.95) ** 2 - (z / 1.08) ** 2)) * 0.63 - 0.1;
    add(g, cyl(r, r, 0.05, 6), '#66bb6a', [x, y, z], [z * 0.6, 0, -x * 0.7]);
  });
  add(g, sph(0.32), sk, [0, 0.05, 1.25], null, [0.9, 0.85, 1.1]);
  [-1, 1].forEach(s => {
    add(g, sph(0.05), '#212121', [s * 0.17, 0.17, 1.45]);
    add(g, sph(0.25), sk, [s * 0.9, -0.2, 0.65], [0, s * 0.6, 0], [1.3, 0.4, 0.8]); add(g, sph(0.22), sk, [s * 0.85, -0.2, -0.75], [0, -s * 0.6, 0], [1.2, 0.4, 0.8]);
  });
  add(g, cone(0.1, 0.35, 8), sk, [0, -0.15, -1.2], [-PI / 2, 0, 0]);
  return tilt(g, 0.35, -0.6, 0);
};
B.elephant = () => {
  const g = G(), c = '#90a4ae', d = '#78909c', o = { roughness: 0.9 };
  add(g, sph(0.85, 36, 28), c, [-0.2, 0, 0], null, [1.2, 1, 0.95], o);
  add(g, sph(0.6, 32, 24), c, [0.85, 0.3, 0], null, null, o);
  const tr = new THREE.CatmullRomCurve3([[1.3, 0.2, 0], [1.6, -0.1, 0], [1.65, -0.6, 0], [1.5, -0.95, 0], [1.7, -1.1, 0]].map(p => new THREE.Vector3(...p)));
  add(g, new THREE.TubeGeometry(tr, 24, 0.14, 12), c, null, null, null, o);
  [-1, 1].forEach(s => {
    add(g, sph(0.55), d, [0.6, 0.4, s * 0.6], [0, s * 0.5, 0], [0.9, 1.1, 0.12], o);
    add(g, sph(0.06), '#212121', [1.3, 0.45, s * 0.28]);
    add(g, cone(0.07, 0.4, 10), '#fffde7', [1.35, -0.05, s * 0.3], [0, 0, -2.0]);
    [0.4, -0.75].forEach(x => { add(g, cyl(0.22, 0.22, 0.75, 16), c, [x, -0.85, s * 0.4], null, null, o); add(g, cyl(0.225, 0.225, 0.08, 16), '#eceff1', [x, -1.2, s * 0.4]); });
  });
  bar(g, [-1.2, 0.2, 0], [-1.4, -0.4, 0], 0.03, d);
  return tilt(g, 0, -0.55, 0);
};
B.frog = () => {
  const g = G(), c = '#4caf50', l = '#c5e1a5';
  add(g, sph(0.85, 36, 28), c, null, null, [1.05, 0.75, 1]);
  add(g, sph(0.7), l, [0, -0.18, 0.2], null, [0.95, 0.6, 0.9]);
  [-1, 1].forEach(s => {
    add(g, sph(0.27), c, [s * 0.4, 0.6, 0.35]); add(g, sph(0.2), '#fafafa', [s * 0.4, 0.62, 0.5]); add(g, sph(0.1), '#212121', [s * 0.4, 0.63, 0.66]);
    add(g, sph(0.4), '#388e3c', [s * 0.85, -0.35, -0.15], [0, 0, s * 0.4], [0.6, 0.9, 1.2]);
    add(g, sph(0.22), '#388e3c', [s * 0.95, -0.68, 0.45], null, [1.2, 0.3, 1.5]);
    add(g, sph(0.17), '#388e3c', [s * 0.42, -0.66, 0.8], null, [1.1, 0.3, 1.4]);
    add(g, sph(0.1), '#f48fb1', [s * 0.62, 0.12, 0.72], null, [1, 0.6, 0.4]);
  });
  add(g, tor(0.4, 0.025, PI), '#1b5e20', [0, 0.2, 0.72], [0.35, 0, PI], [1, 0.5, 1]);
  return g;
};
B.ladybug = () => {
  const g = G(), k = '#212121';
  add(g, dome(0.95), '#e53935', [0, -0.3, 0], null, [1, 0.8, 1.15], GLOSS);
  add(g, cyl(0.93, 0.93, 0.08, 32), k, [0, -0.33, 0], null, [1, 1, 1.15]);
  add(g, tor(0.955, 0.02, PI), k, [0, -0.3, 0], [0, PI / 2, 0], [1.15, 0.8, 1]);
  add(g, sph(0.45), k, [0, -0.15, 1.0], null, [1, 0.8, 0.9]);
  [[0.45, 0.5], [0.5, -0.35], [0.3, -0.85], [0.3, 0.05]].forEach(([x, z], i) => [-1, 1].forEach(s => {
    const y = Math.sqrt(Math.max(0, 1 - (x / 0.95) ** 2 - (z / 1.09) ** 2)) * 0.76 - 0.3;
    if (i < 3 || s > 0) add(g, sph(i === 3 ? 0.12 : 0.17), k, [s * x, y, z], null, [1, 0.35, 1]);
  }));
  [-1, 1].forEach(s => {
    add(g, sph(0.1), '#fafafa', [s * 0.2, 0.0, 1.35], null, [1, 1, 0.5]); add(g, sph(0.05), k, [s * 0.2, 0.0, 1.41]);
    bar(g, [s * 0.15, 0.15, 1.15], [s * 0.35, 0.5, 1.4], 0.02, k); add(g, sph(0.05), k, [s * 0.35, 0.5, 1.4]);
    [-0.6, 0, 0.6].forEach(z => bar(g, [s * 0.8, -0.35, z], [s * 1.15, -0.6, z + 0.1], 0.03, k));
  });
  return tilt(g, 0.5, -0.5, 0);
};
B.snail = () => {
  const g = G(), b = '#f0d9a8';
  add(g, cap(0.24, 1.6), b, [0, -0.7, 0], [0, 0, PI / 2], [1, 0.75, 1]);
  add(g, cap(0.2, 0.5), b, [0.85, -0.35, 0], [0, 0, -0.5]);
  [-1, 1].forEach(s => { bar(g, [1.0, -0.05, s * 0.1], [1.15, 0.5, s * 0.22], 0.035, b); add(g, sph(0.08), '#212121', [1.15, 0.52, s * 0.22]); });
  add(g, tor(0.12, 0.015, PI), '#8d6e63', [1.02, -0.3, 0.2], [0, 0.3, PI], [1, 0.5, 1]);
  const tex = canvasTex(256, 256, (c, w) => {
    c.fillStyle = '#d98c4a'; c.fillRect(0, 0, w, w); c.strokeStyle = '#8d5524'; c.lineWidth = 12; c.beginPath();
    for (let a = 0; a < 19; a += 0.1) { const r = a * 6.4; c.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } c.stroke();
  });
  const face = mat('#ffffff', { map: tex, roughness: 0.4 });
  const sh = new THREE.Mesh(cyl(0.75, 0.75, 0.5, 40), [mat('#c97b3a', { roughness: 0.4 }), face, face]);
  sh.rotation.x = PI / 2; sh.position.set(-0.15, 0.05, 0); g.add(sh);
  add(g, tor(0.75, 0.25), '#c97b3a', [-0.15, 0.05, 0], null, [1, 1, 0.98], { roughness: 0.4 });
  return tilt(g, 0, -0.35, 0);
};
B.octopus = () => {
  const g = G(), c = '#e57373', o = { roughness: 0.5 };
  add(g, sph(0.8, 36, 28), c, [0, 0.45, 0], null, [1, 1.1, 1], o);
  ring(g, 8, (h, i) => {
    const w = i % 2 ? 0.25 : -0.1;
    const cv = new THREE.CatmullRomCurve3([[0.45, -0.1, 0], [0.9, -0.65, w], [1.25, -1.0, -w], [1.6, -0.85, w * 1.5]].map(p => new THREE.Vector3(...p)));
    add(h, new THREE.TubeGeometry(cv, 20, 0.15, 10), c, null, null, null, o); add(h, sph(0.15), c, [1.6, -0.85, w * 1.5], null, null, o);
    [[0.9, -0.74], [1.22, -1.1]].forEach(([x, y]) => add(h, sph(0.05), '#ffcdd2', [x, y, i % 2 ? 0.18 : -0.05]));
  }, 0.2);
  [-1, 1].forEach(s => { add(g, sph(0.17), '#fafafa', [s * 0.28, 0.5, 0.68], null, [1, 1.15, 0.6]); add(g, sph(0.09), '#212121', [s * 0.28, 0.5, 0.78]); add(g, sph(0.11), '#f8bbd0', [s * 0.52, 0.25, 0.6], null, [1, 0.6, 0.4]); });
  add(g, tor(0.09, 0.03), '#b71c1c', [0, 0.2, 0.78]);
  return g;
};
B.bee = () => {
  const g = G(), k = '#212121';
  add(g, sph(0.7, 36, 28), '#fdd835', null, null, [1.3, 0.95, 0.95]);
  [-0.45, 0, 0.42].forEach(x => { const r = 0.7 * Math.sqrt(1 - (x / 0.91) ** 2); add(g, tor(r * 0.955, 0.07), k, [x, 0, 0], [0, PI / 2, 0], [1, 0.98, 1]); });
  add(g, cone(0.12, 0.35, 12), k, [-1.0, 0, 0], [0, 0, PI / 2]);
  [-1, 1].forEach(s => {
    add(g, sph(0.45), '#e3f2fd', [-0.05, 0.75, s * 0.35], [s * 0.6, 0, -0.3], [0.9, 0.08, 0.55], { transparent: true, opacity: 0.6, roughness: 0.1 });
    add(g, sph(0.13), '#fafafa', [0.72, 0.15, s * 0.28], null, [0.7, 1, 0.7]); add(g, sph(0.07), k, [0.79, 0.15, s * 0.3]);
    bar(g, [0.65, 0.5, s * 0.12], [0.95, 0.9, s * 0.2], 0.02, k); add(g, sph(0.06), k, [0.95, 0.9, s * 0.2]);
    add(g, sph(0.09), '#ffab91', [0.72, -0.12, s * 0.38], null, [0.5, 0.6, 1]);
  });
  add(g, tor(0.12, 0.02, PI), k, [0.88, -0.08, 0], [0, PI / 2, PI], [1, 0.6, 1]);
  return tilt(g, 0, -0.5, 0.1);
};

// ───────── 자연 ─────────
B.sun = () => {
  const g = G(), glow = { emissive: '#ffb300', emissiveIntensity: 0.55, roughness: 0.6 };
  add(g, sph(0.75, 40, 28), '#ffc93c', null, null, [1, 1, 0.7], glow);
  for (let i = 0; i < 12; i++) { const h = G(); h.rotation.z = i * PI / 6; add(h, cone(0.14, i % 2 ? 0.34 : 0.5, 4), '#ff9800', [0, i % 2 ? 1.0 : 1.08, 0], [0, PI / 4, 0], [1, 1, 0.5], { emissive: '#ff6f00', emissiveIntensity: 0.4 }); g.add(h); }
  eyes(g, 0.25, 0.15, 0.5, 0.07, '#5d4037');
  add(g, tor(0.28, 0.035, PI), '#5d4037', [0, -0.05, 0.5], [0, 0, PI]);
  [-1, 1].forEach(s => add(g, sph(0.12), '#ff8a65', [s * 0.46, -0.08, 0.44], null, [1, 0.6, 0.4]));
  return g;
};
B.cloud = () => {
  const g = G(), o = { roughness: 1 };
  [[0, 0.15, 0, 0.7], [-0.75, -0.05, 0, 0.52], [0.75, -0.02, 0, 0.56], [-0.35, 0.4, 0.1, 0.5], [0.4, 0.42, -0.05, 0.48], [-1.2, -0.2, 0, 0.36], [1.25, -0.2, 0, 0.36], [0.1, -0.1, 0.35, 0.5]].forEach(([x, y, z, r]) => add(g, sph(r, 28, 20), '#ffffff', [x, y, z], null, null, o));
  add(g, cap(0.4, 2.0), '#f5f7fa', [0, -0.3, 0], [0, 0, PI / 2], [0.9, 1, 1.2], o);
  return g;
};
B.rainbow = () => {
  const g = G();
  ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'].forEach((c, i) => add(g, tor(1.3 - i * 0.12, 0.062, PI), c, [0, -0.5, 0], null, [1, 1, 1.6], { roughness: 0.5 }));
  [-1, 1].forEach(s => [[0, 0, 0.36], [-0.3, -0.05, 0.26], [0.3, -0.05, 0.26], [0, 0.2, 0.26]].forEach(([x, y, r]) => add(g, sph(r), '#ffffff', [s * 0.95 + x, -0.55 + y, 0.05], null, null, { roughness: 1 })));
  return g;
};
B.cactus = () => {
  const g = G(), c = '#43a047';
  add(g, cyl(0.5, 0.36, 0.55, 24), '#bf6f3f', [0, -1.0, 0]); add(g, cyl(0.55, 0.55, 0.12, 24), '#a85d32', [0, -0.72, 0]);
  add(g, cap(0.33, 1.3), c, [0, 0.15, 0]);
  [[-1, 0.0, 0.5], [1, 0.3, 0.4]].forEach(([s, y, len]) => {
    bar(g, [0, y, 0], [s * 0.65, y, 0], 0.17, c); add(g, sph(0.17), c, [s * 0.65, y, 0]);
    add(g, cap(0.17, len), c, [s * 0.65, y + len / 2, 0]);
  });
  const R = rng(13);
  for (let i = 0; i < 40; i++) { const a = R() * PI * 2, y = -0.5 + R() * 1.4; add(g, cone(0.015, 0.12, 4), '#fffde7', [Math.cos(a) * 0.36, y, Math.sin(a) * 0.36], [Math.sin(a) * PI / 2, 0, -Math.cos(a) * PI / 2]); }
  ring(g, 6, h => add(h, sph(0.12), '#ec407a', [0.12, 1.15, 0], null, [1, 0.5, 0.7]));
  add(g, sph(0.08), '#fdd835', [0, 1.18, 0]);
  return g;
};
B.trafficlight = () => {
  const g = G();
  add(g, cyl(0.4, 0.45, 0.14, 24), '#546e7a', [0, -1.25, 0]);
  add(g, cyl(0.07, 0.07, 1.3, 12), '#78909c', [0, -0.55, 0], null, null, METAL);
  add(g, rbox(0.65, 1.6, 0.42, 0.1), '#263238', [0, 0.65, 0]);
  [['#e53935', 1.15], ['#fdd835', 0.65], ['#43a047', 0.15]].forEach(([c, y]) => {
    add(g, sph(0.2), c, [0, y, 0.16], null, [1, 1, 0.6], { emissive: c, emissiveIntensity: 0.9 });
    add(g, cyl(0.24, 0.24, 0.2, 20, true), '#37474f', [0, y + 0.05, 0.28], [PI / 2, 0, 0], [1, 1, 0.9], { side: THREE.DoubleSide });
  });
  return tilt(g, 0, -0.4, 0);
};
