// 추가 모형 ① 음식 · 학용품 · 생활용품
import * as THREE from 'three';
import { PI, mat, METAL, add, sph, dome, box, rbox, cyl, cone, tor, lathe, ring, tilt, canvasTex, rng, B, bar, slab } from './kit.js';

const G = () => new THREE.Group();
const cap = (r, len, seg = 20) => new THREE.CapsuleGeometry(r, len, 8, seg);
const GLOSS = { roughness: 0.25 };

// ───────── 음식 ─────────
B.pear = () => {
  const g = G();
  add(g, sph(1, 40, 28), '#d9b36a', null, null, [1.05, 0.95, 1.05], { roughness: 0.8 });
  const R = rng(5);
  for (let i = 0; i < 40; i++) { const th = R() * PI, ph = R() * PI * 2; add(g, sph(0.018, 6, 4), '#b08a4a', [Math.sin(th) * Math.cos(ph) * 1.05, Math.cos(th) * 0.95, Math.sin(th) * Math.sin(ph) * 1.05]); }
  add(g, cyl(0.035, 0.05, 0.45), '#5d4037', [0.02, 1.08, 0], [0, 0, -0.15]);
  return g;
};
B.peach = () => {
  const g = G();
  add(g, sph(1, 40, 28), '#ffab91', null, null, [1, 0.95, 0.98], { roughness: 0.9 });
  add(g, sph(0.6), '#f48a8a', [0.35, 0.25, 0.45], null, [1, 1, 0.9], { roughness: 0.9, transparent: true, opacity: 0.55 });
  add(g, tor(0.985, 0.03, PI), '#e57373', [0, 0, 0], [0, PI / 2, 0]);
  add(g, cyl(0.04, 0.05, 0.25), '#5d4037', [0, 0.98, 0]);
  add(g, sph(0.35), '#43a047', [0.3, 1.0, 0], [0, 0, 0.35], [1, 0.14, 0.5]);
  return g;
};
B.lemon = () => {
  const g = G();
  add(g, sph(1, 40, 28), '#fdd835', null, null, [1.2, 0.9, 0.9], { roughness: 0.7 });
  [-1, 1].forEach(s => add(g, sph(0.22), '#fdd835', [s * 1.18, 0, 0], null, [1.1, 0.8, 0.8], { roughness: 0.7 }));
  add(g, cyl(0.06, 0.06, 0.05, 6), '#7cb342', [1.42, 0, 0], [0, 0, PI / 2]);
  return tilt(g, 0, 0.3, 0.25);
};
B.tomato = () => {
  const g = G();
  add(g, sph(1, 40, 28), '#e53935', null, null, [1.05, 0.85, 1.05], GLOSS);
  ring(g, 6, h => add(h, sph(0.32), '#2e7d32', [0.3, 0.84, 0], [0, 0, -0.15], [1.1, 0.12, 0.35]));
  add(g, cyl(0.05, 0.06, 0.28), '#2e7d32', [0, 0.95, 0]);
  return g;
};
B.corn = () => {
  const g = G();
  const tex = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#f9c800'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 12; x++) {
      c.fillStyle = (x + y) % 2 ? '#fdd835' : '#ffe14d'; c.beginPath(); c.roundRect(x * w / 12 + 2, y * h / 16 + 2, w / 12 - 4, h / 16 - 4, 5); c.fill();
    }
  });
  add(g, lathe([[0, -1], [0.38, -0.9], [0.46, -0.3], [0.42, 0.4], [0.28, 0.9], [0, 1.05]]), mat('#ffffff', { map: tex, roughness: 0.5 }));
  ring(g, 3, h => add(h, sph(0.5), '#7cb342', [0.3, -0.55, 0], [0, 0, 0.25], [0.35, 1.3, 0.9]), 0.5);
  add(g, cyl(0.12, 0.16, 0.25), '#8bc34a', [0, -1.1, 0]);
  return tilt(g, 0, 0, -0.45);
};
B.eggplant = () => {
  const g = G();
  add(g, lathe([[0, -1], [0.34, -0.92], [0.52, -0.55], [0.48, -0.05], [0.33, 0.45], [0.22, 0.8], [0, 0.86]]), '#5e2a84', null, null, null, { roughness: 0.15 });
  ring(g, 5, h => add(h, cone(0.14, 0.4, 4), '#2e7d32', [0.16, 0.74, 0], [0, 0, -2.3], [1, 1, 0.5]));
  add(g, cyl(0.05, 0.07, 0.35), '#33691e', [0, 1.0, 0], [0, 0, 0.2]);
  return tilt(g, 0, 0, -0.6);
};
B.cucumber = () => {
  const g = G();
  add(g, cap(0.27, 1.7), '#3f8f2a', null, null, null, { roughness: 0.6 });
  const R = rng(9);
  for (let i = 0; i < 46; i++) { const a = R() * PI * 2, y = -0.9 + R() * 1.8; add(g, sph(0.03, 6, 4), '#2c6b1c', [Math.cos(a) * 0.27, y, Math.sin(a) * 0.27]); }
  add(g, sph(0.08), '#f0e68c', [0, 1.13, 0]);
  return tilt(g, 0, 0, -0.9);
};
B.pumpkin = () => {
  const g = G();
  ring(g, 9, h => add(h, sph(0.6, 24, 20), '#f57c00', [0.52, 0, 0], null, [0.85, 1.25, 0.95], { roughness: 0.6 }));
  add(g, sph(0.6), '#ef6c00', null, null, [1, 1.15, 1]);
  add(g, cyl(0.08, 0.14, 0.4, 8), '#558b2f', [0.03, 0.85, 0], [0, 0, -0.2]);
  return g;
};
B.onion = () => {
  const g = G();
  add(g, lathe([[0, -0.8], [0.45, -0.72], [0.85, -0.25], [0.82, 0.2], [0.5, 0.58], [0.16, 0.82], [0.07, 1.1], [0, 1.12]]), '#d98c4a', null, null, null, { roughness: 0.3 });
  ring(g, 10, h => add(h, tor(0.86, 0.008, PI * 0.8), '#b56a2c', [0, -0.05, 0], [0, 0, -PI * 0.4]));
  ring(g, 7, h => add(h, cyl(0.012, 0.012, 0.2, 5), '#efe0c0', [0.07, -0.86, 0], [0, 0, 0.6]));
  return g;
};
B.broccoli = () => {
  const g = G();
  add(g, cyl(0.26, 0.2, 0.9, 12), '#8bc34a', [0, -0.65, 0]);
  [[-0.35, -0.2], [0.35, -0.2]].forEach(([x, y]) => add(g, cyl(0.1, 0.12, 0.5, 8), '#8bc34a', [x * 0.8, y, 0], [0, 0, -x * 1.6]));
  const R = rng(21), o = { roughness: 0.95 };
  [[0, 0.35, 0, 0.55], [-0.5, 0.15, 0.1, 0.42], [0.5, 0.15, -0.1, 0.42], [0.1, 0.2, 0.5, 0.4], [-0.1, 0.2, -0.5, 0.4]].forEach(([x, y, z, r]) => {
    add(g, sph(r, 16, 12), '#2e7d32', [x, y, z], null, null, o);
    for (let i = 0; i < 14; i++) { const th = R() * 1.5, ph = R() * PI * 2; add(g, sph(r * 0.3, 8, 6), i % 2 ? '#388e3c' : '#33691e', [x + Math.sin(th) * Math.cos(ph) * r, y + Math.cos(th) * r, z + Math.sin(th) * Math.sin(ph) * r], null, null, o); }
  });
  return g;
};
B.cherry = () => {
  const g = G(), top = [0.15, 1.0, 0];
  [[-0.5, -0.5, 0], [0.5, -0.65, 0.1]].forEach(p => {
    add(g, sph(0.45), '#c62828', p, null, null, { roughness: 0.1 });
    const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(p[0], p[1] + 0.4, p[2]), new THREE.Vector3(p[0] * 0.6, 0.6, 0), new THREE.Vector3(...top));
    add(g, new THREE.TubeGeometry(c, 16, 0.025, 6), '#558b2f');
  });
  add(g, sph(0.4), '#43a047', [0.5, 1.05, 0], [0, 0, 0.3], [1, 0.12, 0.5]);
  return g;
};
B.pineapple = () => {
  const g = G();
  const tex = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#e0a030'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8d5a12'; c.lineWidth = 5;
    for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke(); c.beginPath(); c.moveTo(i * 32, h); c.lineTo(i * 32 + h, 0); c.stroke(); }
  });
  add(g, sph(1, 32, 24), mat('#ffffff', { map: tex, roughness: 0.8 }), [0, -0.35, 0], null, [0.72, 0.95, 0.72]);
  [[0.55, 7, 0.9, 0.5], [0.7, 6, 0.55, 0.6], [0.85, 4, 0.25, 0.7]].forEach(([y, n, tl, len], k) =>
    ring(g, n, h => add(h, cone(0.11, len, 4), '#2e7d32', [0.14 + tl * 0.18, y + len * 0.3, 0], [0, 0, -tl], [1, 1, 0.4]), k * 0.5));
  add(g, cone(0.1, 0.7, 4), '#388e3c', [0, 1.3, 0], null, [1, 1, 0.4]);
  return g;
};
B.bread = () => {
  const g = G();
  const part = (col, k, d) => {
    add(g, rbox(1.3 * k, 1.0 * k, d, 0.1), col, [0, -0.2, 0]);
    add(g, cyl(0.42 * k, 0.42 * k, d, 32), col, [-0.33, 0.33, 0], [PI / 2, 0, 0]);
    add(g, cyl(0.42 * k, 0.42 * k, d, 32), col, [0.33, 0.33, 0], [PI / 2, 0, 0]);
    add(g, box(0.7 * k, 0.5 * k, d), col, [0, 0.42, 0]);
  };
  part('#c98b4e', 1.07, 0.26); part('#fff3d6', 1, 0.3);
  return tilt(g, -0.15, -0.5, 0.08);
};
B.gimbap = () => {
  const g = G();
  add(g, cyl(0.85, 0.85, 0.5, 40), '#1b1b1b', null, [PI / 2, 0, 0], null, { roughness: 0.6 });
  add(g, cyl(0.78, 0.78, 0.52, 40), '#fafafa', null, [PI / 2, 0, 0], null, { roughness: 0.95 });
  [['#fdd835', -0.2, 0.15, 0.2], ['#fb8c00', 0.2, 0.2, 0.15], ['#43a047', 0.15, -0.2, 0.17], ['#f48fb1', -0.2, -0.2, 0.16], ['#8d6e63', 0, 0, 0.13]].forEach(([c, x, y, r]) =>
    add(g, cyl(r, r, 0.54, 16), c, [x, y, 0], [PI / 2, 0, 0]));
  return tilt(g, 0.1, -0.5, 0);
};
B.hotdog = () => {
  const g = G();
  add(g, cap(0.42, 0.9), '#d99a4a', [0, 0.35, 0], null, null, { roughness: 0.85 });
  add(g, cyl(0.05, 0.05, 1.0), '#e8d2a6', [0, -0.95, 0]);
  const pts = []; for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector3((i % 2 ? 0.2 : -0.2), -0.25 + i * 0.12, Math.sqrt(0.43 * 0.43 - 0.04)));
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.04, 8), '#d32f2f', null, null, null, GLOSS);
  return tilt(g, 0, -0.2, -0.25);
};
B.lollipop = () => {
  const g = G();
  const tex = canvasTex(256, 256, (c, w) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, w); c.strokeStyle = '#ec407a'; c.lineWidth = 22; c.beginPath();
    for (let a = 0; a < 26; a += 0.1) { const r = a * 5.2; c.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } c.stroke();
  });
  const m = new THREE.Mesh(cyl(0.8, 0.8, 0.22, 48), [mat('#ec407a', GLOSS), mat('#ffffff', { map: tex, roughness: 0.25 }), mat('#ffffff', { map: tex, roughness: 0.25 })]);
  m.rotation.x = PI / 2; m.position.y = 0.5; g.add(m);
  add(g, cyl(0.045, 0.045, 1.5), '#fafafa', [0, -0.9, 0]);
  return tilt(g, 0, -0.3, 0.15);
};
B.chocolate = () => {
  const g = G(), c = '#5d4037';
  add(g, rbox(1.3, 1.9, 0.14, 0.04), c);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) add(g, rbox(0.36, 0.36, 0.1, 0.04), '#6d4c41', [-0.42 + k * 0.42, 0.72 - r * 0.42, 0.08], null, null, { roughness: 0.3 });
  add(g, box(1.34, 0.75, 0.18), '#e53935', [0, -0.6, 0]);
  add(g, box(1.345, 0.12, 0.185), '#ffc93c', [0, -0.28, 0], null, null, METAL);
  return tilt(g, -0.2, -0.45, 0.2);
};
B.milk = () => {
  const g = G();
  add(g, box(0.95, 1.3, 0.95), '#fafafa', [0, -0.3, 0]);
  add(g, box(0.955, 0.4, 0.955), '#1e88e5', [0, -0.45, 0]);
  add(g, cone(0.672, 0.45, 4), '#fafafa', [0, 0.575, 0], [0, PI / 4, 0], [1, 1, 1]);
  add(g, box(0.95, 0.2, 0.06), '#eceff1', [0, 0.82, 0]);
  add(g, sph(0.16), '#fafafa', [0, -0.45, 0.48], null, [1, 1, 0.2]);
  return tilt(g, 0, -0.5, 0);
};
B.cheese = () => {
  const g = G();
  add(g, slab([[-1, -0.4], [1, -0.4], [1, 0.5], [-1, -0.05]], 1.0, 0.03), '#ffca28');
  [[0.5, 0.0, 0.52, 0.16], [-0.1, -0.2, 0.52, 0.11], [0.75, -0.25, 0.52, 0.09], [0.2, -0.15, -0.52, 0.14], [1.03, 0.1, 0.1, 0.15], [1.03, -0.2, -0.25, 0.1]].forEach(([x, y, z, r]) => add(g, sph(r), '#f9a825', [x, y, z]));
  return tilt(g, 0.15, -0.6, 0);
};
B.cookie = () => {
  const g = G(), R = rng(4);
  add(g, cyl(0.95, 0.9, 0.2, 40), '#c98b4e', null, null, null, { roughness: 0.95 });
  add(g, tor(0.9, 0.1), '#c98b4e', null, [PI / 2, 0, 0], null, { roughness: 0.95 });
  for (let i = 0; i < 12; i++) { const a = R() * PI * 2, r = R() * 0.75; add(g, sph(0.1 + R() * 0.05, 8, 6), '#3e2723', [Math.cos(a) * r, 0.1, Math.sin(a) * r], null, [1, 0.6, 1]); }
  return tilt(g, 0.9, 0, 0.1);
};

// ───────── 학용품 ─────────
B.notebook = () => {
  const g = G();
  add(g, box(1.4, 1.9, 0.14), '#fffde7', [0.02, 0, 0]);
  add(g, box(1.42, 1.92, 0.03), '#43a047', [0, 0, 0.08]);
  add(g, box(1.42, 1.92, 0.03), '#43a047', [0, 0, -0.08]);
  add(g, box(0.8, 0.4, 0.012), '#ffffff', [0.1, 0.4, 0.1]);
  [0.47, 0.37].forEach(y => add(g, box(0.6, 0.02, 0.014), '#90a4ae', [0.1, y, 0.1]));
  for (let i = 0; i < 12; i++) add(g, tor(0.09, 0.018), '#78909c', [-0.68, 0.83 - i * 0.15, 0], [PI / 2, 0, 0], null, METAL);
  return tilt(g, -0.2, -0.5, 0.1);
};
B.pencilcase = () => {
  const g = G();
  add(g, rbox(2.1, 0.6, 0.75, 0.25), '#ec407a', null, null, null, { roughness: 0.8 });
  add(g, box(1.7, 0.03, 0.05), '#90a4ae', [0, 0.305, 0], null, null, METAL);
  add(g, box(0.1, 0.05, 0.08), '#cfd8dc', [0.7, 0.33, 0], null, null, METAL);
  add(g, tor(0.07, 0.02), '#cfd8dc', [0.82, 0.33, 0], [PI / 2, 0, 0], null, METAL);
  add(g, sph(0.14), '#ffeb3b', [-0.5, 0, 0.38], null, [1, 1, 0.2]);
  return tilt(g, 0.3, -0.4, 0.1);
};
B.glue = () => {
  const g = G();
  add(g, cyl(0.4, 0.4, 1.3, 32), '#fdd835');
  add(g, cyl(0.405, 0.405, 0.55, 32), '#fafafa', [0, -0.05, 0]);
  add(g, cyl(0.43, 0.43, 0.45, 32), '#e53935', [0, 0.85, 0]);
  add(g, cyl(0.42, 0.42, 0.14, 20), '#e53935', [0, -0.72, 0]);
  return tilt(g, 0, 0, -0.3);
};
B.crayon = () => {
  const g = G();
  ['#e53935', '#1e88e5', '#fdd835'].forEach((c, i) => {
    const h = G();
    add(h, cyl(0.2, 0.2, 1.3, 20), c);
    add(h, cyl(0.21, 0.21, 0.8, 20), '#fff3e0', [0, -0.1, 0]);
    add(h, cyl(0.212, 0.212, 0.06, 20), c, [0, 0.15, 0]); add(h, cyl(0.212, 0.212, 0.06, 20), c, [0, -0.35, 0]);
    add(h, cone(0.2, 0.4, 20), c, [0, 0.85, 0]);
    h.position.x = (i - 1) * 0.5; h.rotation.z = (i - 1) * -0.14; h.position.y = i === 1 ? 0.1 : 0;
    g.add(h);
  });
  return tilt(g, 0, 0, -0.2);
};
B.backpack = () => {
  const g = G(), c = '#1e88e5', o = { roughness: 0.85 };
  add(g, rbox(1.4, 1.7, 0.8, 0.3), c, null, null, null, o);
  add(g, rbox(1.05, 0.7, 0.3, 0.12), '#1565c0', [0, -0.4, 0.4], null, null, o);
  add(g, box(0.8, 0.03, 0.03), '#ffc93c', [0, -0.15, 0.56]);
  add(g, tor(0.52, 0.02, PI), '#ffc93c', [0, 0.25, 0.4], null, [1, 0.9, 1]);
  add(g, tor(0.2, 0.05, PI), '#0d47a1', [0, 0.85, 0]);
  [-1, 1].forEach(s => add(g, rbox(0.22, 1.5, 0.1, 0.05), '#0d47a1', [s * 0.4, -0.05, -0.44]));
  return tilt(g, 0, -0.5, 0);
};
B.blackboard = () => {
  const g = G(), wood = '#a1662f';
  const tex = canvasTex(512, 300, (c, w, h) => {
    c.fillStyle = '#2e5d3a'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.92)';
    c.font = '90px "Jua","Malgun Gothic",sans-serif'; c.textBaseline = 'middle'; c.fillText('1 + 2 = 3', 60, 110);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.beginPath(); c.arc(400, 215, 40, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(60, 190); c.lineTo(160, 250); c.lineTo(250, 190); c.closePath(); c.stroke();
  });
  add(g, box(2.4, 1.4, 0.08), mat('#ffffff', { map: tex, roughness: 0.9 }));
  [[0, 0.74, 2.56, 0.1], [0, -0.74, 2.56, 0.1]].forEach(([x, y, w, h]) => add(g, box(w, h, 0.14), wood, [x, y, 0]));
  [-1.24, 1.24].forEach(x => add(g, box(0.1, 1.4, 0.14), wood, [x, 0, 0]));
  add(g, box(2.3, 0.05, 0.22), wood, [0, -0.78, 0.12]);
  add(g, cyl(0.03, 0.03, 0.25, 8), '#fafafa', [-0.5, -0.73, 0.15], [0, 0, PI / 2]);
  add(g, box(0.3, 0.1, 0.14), '#5d4037', [0.6, -0.71, 0.14]);
  return tilt(g, 0, -0.3, 0);
};
B.globe = () => {
  const g = G();
  const tex = canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#1e88e5'; c.fillRect(0, 0, w, h); c.fillStyle = '#66bb6a';
    [[90, 80, 60, 45], [130, 160, 35, 55], [270, 70, 50, 35], [280, 150, 40, 50], [380, 90, 70, 45], [430, 180, 35, 25], [200, 30, 40, 14]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, 0.3, 0, 7); c.fill(); });
    c.fillStyle = '#fafafa'; c.fillRect(0, 0, w, 12); c.fillRect(0, h - 14, w, 14);
  });
  const ball = G(); ball.rotation.z = -0.4;
  add(ball, sph(0.85, 40, 28), mat('#ffffff', { map: tex, roughness: 0.4 }));
  add(ball, cyl(0.03, 0.03, 2.0), '#b0bec5', null, null, null, METAL);
  add(ball, tor(0.97, 0.035, PI), '#fbc02d', null, [0, 0, -PI / 2], null, METAL);
  ball.position.y = 0.25; g.add(ball);
  add(g, cyl(0.05, 0.08, 0.5), '#fbc02d', [0.32, -0.85, 0], null, null, METAL);
  add(g, cyl(0.6, 0.7, 0.12, 32), '#5d4037', [0.2, -1.1, 0]);
  return g;
};
B.palette = () => {
  const g = G();
  add(g, cyl(1.1, 1.1, 0.08, 48), '#e8d2a6', null, null, [1.2, 1, 0.95]);
  add(g, cyl(0.17, 0.17, 0.09, 20), '#4e342e', [0.75, 0, 0.45]);
  ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#6c3fd1', '#fafafa'].forEach((c, i) => {
    const a = PI * 0.95 + i * 0.42; add(g, sph(0.2), c, [Math.cos(a) * 0.85 * 1.2, 0.05, -Math.sin(a) * 0.8 * 0.95 - 0.02], null, [1, 0.35, 1], GLOSS);
  });
  return tilt(g, 0.95, 0, 0.1);
};
B.brush = () => {
  const g = G();
  add(g, cyl(0.06, 0.1, 1.6, 16), '#a1662f', [0, -0.35, 0], null, null, GLOSS);
  add(g, cyl(0.1, 0.1, 0.3, 16), '#cfd8dc', [0, 0.58, 0], null, null, METAL);
  add(g, lathe([[0.1, 0], [0.14, 0.15], [0.1, 0.4], [0, 0.62]]), '#212121', [0, 0.72, 0]);
  add(g, sph(0.05), '#e53935', [0, 1.3, 0], null, [1, 1.3, 1]);
  return tilt(g, 0, 0, -0.6);
};
B.magnet = () => {
  const g = G();
  add(g, tor(0.6, 0.22, PI), '#e53935', [0, 0.25, 0]);
  [-1, 1].forEach(s => {
    add(g, cyl(0.22, 0.22, 0.6, 24), s < 0 ? '#e53935' : '#1e88e5', [s * 0.6, -0.05, 0]);
    add(g, cyl(0.22, 0.22, 0.35, 24), '#cfd8dc', [s * 0.6, -0.52, 0], null, null, METAL);
  });
  add(g, tor(0.6, 0.221, PI / 2), '#1e88e5', [0, 0.25, 0]);
  return tilt(g, 0, -0.3, 0);
};

// ───────── 생활용품 ─────────
B.bed = () => {
  const g = G(), wood = '#8d5524';
  add(g, box(2.3, 0.3, 1.4), wood, [0, -0.35, 0]);
  add(g, rbox(2.2, 0.35, 1.32, 0.1), '#fafafa', [0, -0.05, 0]);
  add(g, rbox(1.4, 0.36, 1.36, 0.1), '#42a5f5', [0.42, 0.0, 0], null, null, { roughness: 0.9 });
  add(g, rbox(0.2, 0.37, 1.37, 0.08), '#bbdefb', [-0.28, 0.0, 0]);
  add(g, rbox(0.5, 0.2, 0.9, 0.1), '#fff8e1', [-0.75, 0.2, 0]);
  add(g, rbox(0.14, 1.2, 1.5, 0.05), wood, [-1.15, 0.1, 0]);
  add(g, rbox(0.12, 0.7, 1.5, 0.05), wood, [1.15, -0.15, 0]);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => add(g, box(0.12, 0.3, 0.12), '#6d4c41', [x * 1.05, -0.65, z * 0.6]));
  return tilt(g, 0, -0.6, 0);
};
B.desk = () => {
  const g = G(), wood = '#c98b4e';
  add(g, rbox(2.1, 0.12, 1.1, 0.03), wood, [0, 0.45, 0]);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => add(g, box(0.1, 1.2, 0.1), '#8d5524', [x * 0.95, -0.2, z * 0.45]));
  add(g, box(0.7, 0.55, 0.95), wood, [0.6, 0.12, 0]);
  [0.25, 0.0].forEach(y => { add(g, box(0.6, 0.22, 0.02), '#b0763a', [0.6, y, 0.48]); add(g, sph(0.04), '#5d4037', [0.6, y, 0.5]); });
  add(g, box(0.5, 0.06, 0.35), '#1e88e5', [-0.45, 0.54, 0.05], [0, 0.3, 0]);
  return tilt(g, 0, -0.5, 0);
};
B.sofa = () => {
  const g = G(), c = '#26a69a', o = { roughness: 0.9 };
  add(g, rbox(2.2, 0.45, 1.0, 0.12), c, [0, -0.3, 0], null, null, o);
  add(g, rbox(2.2, 1.0, 0.35, 0.14), c, [0, 0.15, -0.38], null, null, o);
  [-1, 1].forEach(s => {
    add(g, rbox(0.36, 0.8, 1.05, 0.14), '#00897b', [s * 1.12, -0.1, 0], null, null, o);
    add(g, rbox(0.9, 0.22, 0.7, 0.1), '#4db6ac', [s * 0.47, 0.0, 0.1], null, null, o);
    add(g, cyl(0.06, 0.04, 0.22, 10), '#5d4037', [s * 1.0, -0.62, 0.35]); add(g, cyl(0.06, 0.04, 0.22, 10), '#5d4037', [s * 1.0, -0.62, -0.35]);
  });
  add(g, rbox(0.45, 0.45, 0.16, 0.08), '#ffc93c', [-0.55, 0.3, -0.12], [-0.3, 0, 0.2]);
  return tilt(g, 0, -0.45, 0);
};
B.fridge = () => {
  const g = G();
  add(g, rbox(1.1, 2.2, 1.0, 0.06), '#eceff1', null, null, null, { roughness: 0.3, metalness: 0.2 });
  add(g, box(1.105, 0.025, 1.005), '#90a4ae', [0, 0.35, 0]);
  add(g, box(0.05, 0.5, 0.06), '#78909c', [-0.4, 0.75, 0.52], null, null, METAL);
  add(g, box(0.05, 0.8, 0.06), '#78909c', [-0.4, -0.3, 0.52], null, null, METAL);
  add(g, box(0.25, 0.12, 0.01), '#4fc3f7', [0.25, 0.85, 0.505], null, null, { emissive: '#0288d1', emissiveIntensity: 0.5 });
  return tilt(g, 0, -0.5, 0);
};
B.washer = () => {
  const g = G();
  add(g, rbox(1.4, 1.6, 1.3, 0.06), '#fafafa', null, null, null, { roughness: 0.3 });
  add(g, box(1.3, 0.24, 0.02), '#cfd8dc', [0, 0.62, 0.65]);
  add(g, cyl(0.09, 0.09, 0.06, 20), '#546e7a', [0.45, 0.62, 0.67], [PI / 2, 0, 0]);
  add(g, box(0.4, 0.1, 0.01), '#4fc3f7', [-0.35, 0.62, 0.665], null, null, { emissive: '#0288d1', emissiveIntensity: 0.5 });
  add(g, tor(0.46, 0.08), '#90a4ae', [0, -0.12, 0.66], null, null, METAL);
  add(g, new THREE.CircleGeometry(0.44, 32), '#4fc3f7', [0, -0.12, 0.665], null, null, { transparent: true, opacity: 0.75, roughness: 0.1 });
  [[-0.15, -0.2, 0.1], [0.15, -0.05, 0.08], [0.02, -0.3, 0.06]].forEach(([x, y, r]) => add(g, sph(r), '#ffffff', [x, y, 0.66], null, [1, 1, 0.3], { transparent: true, opacity: 0.8 }));
  return tilt(g, 0, -0.45, 0);
};
B.fan = () => {
  const g = G();
  add(g, cyl(0.6, 0.65, 0.12, 32), '#eceff1', [0, -1.25, 0]);
  add(g, cyl(0.06, 0.06, 1.0), '#cfd8dc', [0, -0.7, 0]);
  const head = G(); head.position.y = 0.3;
  [0.85, 0.6, 0.35].forEach(r => { add(head, tor(r, 0.02), '#90a4ae', [0, 0, 0.16], null, null, METAL); add(head, tor(r, 0.02), '#90a4ae', [0, 0, -0.16], null, null, METAL); });
  add(head, cyl(0.86, 0.86, 0.32, 40, true), '#b0bec5', null, [PI / 2, 0, 0], null, { transparent: true, opacity: 0.25, side: THREE.DoubleSide });
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; bar(head, [0, 0, 0.17], [Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0.16], 0.008, '#90a4ae'); }
  for (let i = 0; i < 3; i++) { const h = G(); h.rotation.z = i * PI * 2 / 3; add(h, sph(0.4), '#42a5f5', [0.42, 0, 0], [0.5, 0, 0], [1, 0.5, 0.08]); head.add(h); }
  add(head, sph(0.14), '#1e88e5', [0, 0, 0.05]);
  add(head, cyl(0.2, 0.25, 0.4), '#eceff1', [0, 0, -0.32], [PI / 2, 0, 0]);
  g.add(head);
  return tilt(g, 0, -0.35, 0);
};
B.broom = () => {
  const g = G();
  add(g, cyl(0.045, 0.045, 1.9, 12), '#a1662f', [0, 0.4, 0]);
  add(g, cyl(0.14, 0.5, 0.8, 16), '#e0b050', [0, -0.95, 0], null, [1, 1, 0.35], { roughness: 1 });
  add(g, cyl(0.15, 0.17, 0.12, 16), '#e53935', [0, -0.55, 0], null, [1, 1, 0.5]);
  for (let i = 0; i < 9; i++) add(g, box(0.012, 0.6, 0.012), '#b8892e', [-0.36 + i * 0.09, -1.02, 0.14], [0, 0, (i - 4) * -0.11]);
  return tilt(g, 0, 0, 0.35);
};
B.soap = () => {
  const g = G();
  add(g, rbox(1.5, 0.45, 0.95, 0.2), '#f8bbd0', null, null, null, { roughness: 0.35 });
  add(g, rbox(0.8, 0.02, 0.4, 0.01), '#f48fb1', [0, 0.225, 0]);
  [[0.6, 0.4, 0.2, 0.22], [0.85, 0.3, -0.1, 0.15], [0.45, 0.6, -0.15, 0.12], [-0.7, 0.38, 0.3, 0.13]].forEach(([x, y, z, r]) => add(g, sph(r), '#ffffff', [x, y, z], null, null, { transparent: true, opacity: 0.45, roughness: 0.05 }));
  return tilt(g, 0.45, -0.4, 0.05);
};
B.toothpaste = () => {
  const g = G();
  add(g, cyl(0.3, 0.34, 1.35, 24), '#fafafa', null, null, [1, 1, 0.62]);
  add(g, box(0.72, 0.16, 0.05), '#eceff1', [0, -0.74, 0]);
  add(g, cyl(0.305, 0.325, 0.4, 24), '#1e88e5', [0, -0.15, 0], null, [1, 1, 0.63]);
  add(g, cyl(0.31, 0.325, 0.1, 24), '#e53935', [0, 0.12, 0], null, [1, 1, 0.63]);
  add(g, cone(0.3, 0.22, 24), '#fafafa', [0, 0.78, 0], null, [1, 1, 0.62]);
  add(g, cyl(0.13, 0.16, 0.28, 16), '#1e88e5', [0, 0.95, 0]);
  return tilt(g, 0, -0.3, -0.7);
};
B.comb = () => {
  const g = G(), c = '#26c6da';
  add(g, rbox(1.9, 0.3, 0.09, 0.04), c, [0, 0.35, 0]);
  for (let i = 0; i < 17; i++) add(g, box(0.05, 0.65, 0.06), c, [-0.88 + i * 0.11, -0.1, 0]);
  [-0.92, 0.92].forEach(x => add(g, box(0.09, 0.7, 0.09), c, [x, -0.08, 0]));
  return tilt(g, 0, -0.3, 0.3);
};
B.mirror = () => {
  const g = G();
  add(g, cyl(0.72, 0.72, 0.1, 40), '#ec407a', [0, 0.5, 0], [PI / 2, 0, 0]);
  add(g, tor(0.72, 0.08), '#ec407a', [0, 0.5, 0]);
  add(g, new THREE.CircleGeometry(0.64, 40), '#d6ecff', [0, 0.5, 0.055], null, null, { metalness: 0.15, roughness: 0.1 });
  add(g, box(0.5, 0.05, 0.001), '#ffffff', [-0.2, 0.72, 0.06], [0, 0, 0.7], null, { transparent: true, opacity: 0.7 });
  add(g, cyl(0.09, 0.11, 1.0, 16), '#ec407a', [0, -0.75, 0]);
  return tilt(g, 0, -0.35, 0.2);
};
B.candle = () => {
  const g = G();
  add(g, cyl(0.7, 0.55, 0.1, 32), '#fbc02d', [0, -1.0, 0], null, null, METAL);
  add(g, cyl(0.3, 0.3, 1.4, 24), '#fff8e1', [0, -0.28, 0]);
  [[0.3, 0.3, 0], [-0.25, 0.25, 0.17], [0.05, 0.2, -0.3]].forEach(([x, y, z]) => add(g, sph(0.09), '#fff8e1', [x, y, z], null, [0.7, 1.8, 0.7]));
  add(g, cyl(0.015, 0.015, 0.16, 6), '#212121', [0, 0.5, 0]);
  add(g, lathe([[0, 0], [0.13, 0.12], [0.1, 0.3], [0, 0.55]]), '#ffb300', [0, 0.52, 0], null, null, { emissive: '#ff8f00', emissiveIntensity: 1.2 });
  add(g, sph(0.06), '#fff59d', [0, 0.66, 0], null, [1, 1.6, 1], { emissive: '#fff59d', emissiveIntensity: 1 });
  return g;
};
B.flashlight = () => {
  const g = G();
  add(g, cyl(0.25, 0.25, 1.3, 24), '#37474f', [-0.3, 0, 0], [0, 0, PI / 2]);
  add(g, cyl(0.26, 0.26, 0.08, 24), '#fbc02d', [-0.6, 0, 0], [0, 0, PI / 2]);
  add(g, cyl(0.25, 0.44, 0.45, 24), '#455a64', [0.55, 0, 0], [0, 0, PI / 2]);
  add(g, cyl(0.42, 0.42, 0.03, 24), '#fff59d', [0.78, 0, 0], [0, 0, PI / 2], null, { emissive: '#ffeb3b', emissiveIntensity: 1.2 });
  add(g, box(0.25, 0.07, 0.12), '#e53935', [-0.1, 0.26, 0]);
  add(g, cone(0.75, 0.9, 24), '#fff59d', [1.25, 0, 0], [0, 0, PI / 2], null, { transparent: true, opacity: 0.25, emissive: '#fff59d', emissiveIntensity: 0.5, side: THREE.DoubleSide, depthWrite: false });
  return tilt(g, 0, -0.5, 0.2);
};
B.pot = () => {
  const g = G(), o = { ...METAL, side: THREE.DoubleSide };
  add(g, lathe([[0, -0.55], [0.85, -0.55], [0.9, -0.5], [0.9, 0.3], [0.84, 0.3], [0.84, -0.48], [0, -0.48]]), '#b0bec5', null, null, null, o);
  [-1, 1].forEach(s => add(g, tor(0.2, 0.055, PI), '#212121', [s * 0.92, 0.12, 0], [PI / 2, 0, s < 0 ? PI / 2 : -PI / 2]));
  add(g, dome(0.92), '#cfd8dc', [0, 0.3, 0], null, [1, 0.22, 1], METAL);
  add(g, cyl(0.93, 0.93, 0.04, 40), '#90a4ae', [0, 0.3, 0], null, null, METAL);
  add(g, sph(0.12), '#212121', [0, 0.58, 0]);
  return tilt(g, 0.25, 0, 0);
};
B.pan = () => {
  const g = G();
  add(g, lathe([[0, -0.05], [0.8, -0.05], [0.95, 0.15], [0.9, 0.15], [0.77, 0], [0, 0]]), '#263238', null, null, null, { side: THREE.DoubleSide, roughness: 0.4, metalness: 0.4 });
  add(g, rbox(1.1, 0.1, 0.18, 0.04), '#212121', [1.45, 0.14, 0], [0, 0, 0.08]);
  add(g, sph(0.42), '#fafafa', [-0.1, 0.02, 0.05], null, [1.1, 0.08, 0.9]);
  add(g, sph(0.17), '#ffb300', [-0.05, 0.06, 0.05], null, [1, 0.6, 1], GLOSS);
  return tilt(g, 0.75, 0.3, 0);
};
B.plate = () => {
  const g = G();
  add(g, lathe([[0, 0], [0.62, 0], [1.05, 0.16], [1.08, 0.2], [0.6, 0.06], [0, 0.06]]), '#fafafa', null, null, null, { side: THREE.DoubleSide, roughness: 0.2 });
  add(g, tor(1.0, 0.018), '#1e88e5', [0, 0.17, 0], [PI / 2, 0, 0]);
  add(g, tor(0.62, 0.012), '#90caf9', [0, 0.065, 0], [PI / 2, 0, 0]);
  return tilt(g, 0.95, 0, 0);
};
B.fork = () => {
  const g = G();
  add(g, cyl(0.045, 0.075, 1.3), '#cfd8dc', [0, -0.55, 0], null, [1, 1, 0.5], METAL);
  add(g, rbox(0.42, 0.3, 0.05, 0.02), '#cfd8dc', [0, 0.22, 0], null, null, METAL);
  for (let i = 0; i < 4; i++) add(g, box(0.06, 0.6, 0.04), '#cfd8dc', [-0.18 + i * 0.12, 0.62, 0], null, null, METAL);
  return tilt(g, 0, -0.35, -0.6);
};
B.chopsticks = () => {
  const g = G();
  [-1, 1].forEach(s => { const h = G(); add(h, cyl(0.055, 0.03, 2.3, 8), '#a1662f'); add(h, cyl(0.057, 0.057, 0.35, 8), '#e53935', [0, 0.95, 0]); h.position.x = s * 0.12; h.rotation.z = s * 0.06; g.add(h); });
  return tilt(g, 0, 0, -0.65);
};
B.kettle = () => {
  const g = G(), c = '#e53935';
  add(g, sph(0.85, 40, 28), c, [0, -0.1, 0], null, [1, 0.85, 1], GLOSS);
  add(g, cyl(0.6, 0.7, 0.1, 32), '#b71c1c', [0, -0.8, 0]);
  add(g, cyl(0.4, 0.45, 0.1, 32), '#cfd8dc', [0, 0.62, 0], null, null, METAL);
  add(g, sph(0.11), '#212121', [0, 0.75, 0]);
  bar(g, [0.6, -0.2, 0], [1.25, 0.45, 0], 0.09, c, GLOSS);
  add(g, tor(0.62, 0.05, PI), '#212121', [0, 0.45, 0], null, [1, 0.95, 1]);
  return tilt(g, 0, -0.3, 0);
};
B.waterbottle = () => {
  const g = G(), glass = { transparent: true, opacity: 0.45, roughness: 0.08 };
  add(g, cyl(0.42, 0.42, 1.4, 32), '#b3e5fc', [0, -0.3, 0], null, null, glass);
  add(g, cyl(0.38, 0.38, 1.0, 32), '#29b6f6', [0, -0.48, 0], null, null, { transparent: true, opacity: 0.75, roughness: 0.1 });
  add(g, cyl(0.16, 0.42, 0.35, 32), '#b3e5fc', [0, 0.57, 0], null, null, glass);
  add(g, cyl(0.16, 0.16, 0.18, 24), '#b3e5fc', [0, 0.83, 0], null, null, glass);
  add(g, cyl(0.19, 0.19, 0.2, 24), '#1e88e5', [0, 1.0, 0]);
  add(g, cyl(0.425, 0.425, 0.45, 32, true), '#fafafa', [0, -0.15, 0], null, null, { side: THREE.DoubleSide });
  add(g, cyl(0.428, 0.428, 0.12, 32, true), '#1e88e5', [0, -0.15, 0], null, null, { side: THREE.DoubleSide });
  return g;
};
B.tissue = () => {
  const g = G(), o = { roughness: 1 };
  add(g, cyl(0.75, 0.75, 0.95, 48), '#fafafa', null, null, null, o);
  add(g, cyl(0.27, 0.27, 0.96, 24), '#bcaa8a');
  add(g, cyl(0.2, 0.2, 0.97, 24), '#4e342e');
  add(g, box(0.03, 0.75, 0.95), '#fafafa', [0.76, -0.38, 0], null, null, o);
  for (let i = 1; i < 3; i++) add(g, box(0.034, 0.008, 0.95), '#cfd8dc', [0.76, -i * 0.26, 0]);
  return tilt(g, 0.5, -0.5, 0.15);
};
B.trashcan = () => {
  const g = G();
  add(g, cyl(0.7, 0.55, 1.5, 32), '#43a047', [0, -0.2, 0]);
  [-0.5, 0.05].forEach(y => add(g, tor(0.6 + (y + 0.95) * 0.1, 0.025), '#2e7d32', [0, y, 0], [PI / 2, 0, 0]));
  add(g, cyl(0.76, 0.76, 0.1, 32), '#2e7d32', [0, 0.58, 0]);
  add(g, dome(0.72), '#388e3c', [0, 0.62, 0], null, [1, 0.35, 1]);
  add(g, sph(0.1), '#1b5e20', [0, 0.9, 0]);
  add(g, box(0.3, 0.06, 0.25), '#212121', [0, -0.92, 0.6]);
  return tilt(g, 0, -0.3, 0);
};
B.bucket = () => {
  const g = G();
  add(g, lathe([[0, -0.7], [0.55, -0.7], [0.8, 0.5], [0.85, 0.5], [0.85, 0.56], [0.74, 0.56], [0.5, -0.63], [0, -0.63]]), '#1e88e5', null, null, null, { side: THREE.DoubleSide });
  add(g, cyl(0.7, 0.68, 0.02, 32), '#81d4fa', [0, 0.3, 0], null, null, { transparent: true, opacity: 0.85, roughness: 0.1 });
  add(g, tor(0.84, 0.03, PI), '#cfd8dc', [0, 0.5, 0], null, [1, 0.9, 1], METAL);
  [-1, 1].forEach(s => add(g, sph(0.07), '#cfd8dc', [s * 0.84, 0.5, 0], null, null, METAL));
  return tilt(g, 0.3, -0.3, 0);
};
B.ladder = () => {
  const g = G(), c = '#fb8c00';
  [-0.45, 0.45].forEach(x => add(g, box(0.1, 2.5, 0.12), c, [x, 0, 0]));
  for (let i = 0; i < 7; i++) add(g, box(0.9, 0.07, 0.1), '#cfd8dc', [0, -1.02 + i * 0.34, 0], null, null, METAL);
  [-0.45, 0.45].forEach(x => add(g, box(0.14, 0.1, 0.16), '#212121', [x, -1.28, 0]));
  return tilt(g, -0.3, -0.5, 0);
};
B.remote = () => {
  const g = G();
  add(g, rbox(0.62, 1.9, 0.18, 0.09), '#263238', null, null, null, { roughness: 0.4 });
  add(g, cyl(0.08, 0.08, 0.05, 16), '#e53935', [-0.17, 0.75, 0.09], [PI / 2, 0, 0]);
  add(g, tor(0.15, 0.04), '#90a4ae', [0, 0.35, 0.09]); add(g, cyl(0.07, 0.07, 0.05, 16), '#cfd8dc', [0, 0.35, 0.09], [PI / 2, 0, 0]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) add(g, rbox(0.12, 0.1, 0.04, 0.02), r === 3 && c !== 1 ? '#1e88e5' : '#b0bec5', [-0.17 + c * 0.17, 0.02 - r * 0.17, 0.09]);
  return tilt(g, -0.4, -0.4, 0.25);
};
