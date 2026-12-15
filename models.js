// 물건 이름 → 3차원 모형. three.js 기본 도형을 조립해서 만든다.
import * as THREE from 'three';
import { PI, mat, METAL, add, sph, dome, box, rbox, cyl, cone, tor, lathe, ring, tilt, canvasTex, rng, B } from './kit.js';
import './models2.js';
import './models3.js';


B.apple = () => {
  const g = new THREE.Group();
  add(g, sph(1), '#e53935', null, null, [1, 0.9, 1], { roughness: 0.3 });
  add(g, cyl(0.05, 0.06, 0.4), '#6d4c41', [0.03, 0.98, 0], [0, 0, -0.2]);
  add(g, sph(0.28), '#43a047', [0.3, 1.08, 0], [0, 0, 0.4], [1, 0.22, 0.55]);
  return g;
};

B.banana = () => {
  const g = new THREE.Group();
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-1, 0.35, 0), new THREE.Vector3(0, -0.75, 0), new THREE.Vector3(1, 0.35, 0));
  add(g, new THREE.TubeGeometry(curve, 32, 0.25, 14), '#fdd835', null, null, null, { roughness: 0.45 });
  add(g, sph(0.25), '#fdd835', [-1, 0.35, 0]);
  add(g, sph(0.25), '#fdd835', [1, 0.35, 0]);
  add(g, cyl(0.07, 0.1, 0.3), '#6d4c41', [1.13, 0.52, 0], [0, 0, -0.75]);
  add(g, sph(0.09), '#4e342e', [-1.17, 0.5, 0]);
  return g;
};

B.watermelon = () => {
  const g = new THREE.Group();
  const tex = canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = '#2e7d32'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#14451a'; c.lineWidth = 16; c.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const x = (i + 0.5) * w / 12;
      c.beginPath(); c.moveTo(x, 0);
      for (let y = 0; y <= h; y += 16) c.lineTo(x + Math.sin(y / 14 + i) * 8, y);
      c.stroke();
    }
  });
  add(g, sph(1, 48, 32), mat('#ffffff', { map: tex, roughness: 0.4 }), null, null, [1.12, 1, 1.12]);
  add(g, cyl(0.04, 0.05, 0.25), '#6d4c41', [0, 1.05, 0], [0, 0, 0.3]);
  return g;
};

B.mandarin = () => {
  const g = new THREE.Group();
  add(g, sph(1), '#fb8c00', null, null, [1, 0.82, 1], { roughness: 0.75 });
  add(g, cyl(0.1, 0.12, 0.06, 5), '#388e3c', [0, 0.82, 0]);
  add(g, sph(0.25), '#43a047', [0.25, 0.88, 0], [0, 0, 0.25], [1, 0.18, 0.5]);
  return g;
};

B.grape = () => {
  const g = new THREE.Group();
  const layers = [[0.55, 0.62, 6], [0.1, 0.5, 5], [-0.33, 0.33, 4], [-0.72, 0.14, 2]];
  layers.forEach(([y, r, n], k) => ring(g, n, h => add(h, sph(0.31), '#6a1b9a', [r, y, 0], null, null, { roughness: 0.25 }), k * 0.5));
  add(g, sph(0.33), '#7b1fa2', [0, 0.6, 0], null, null, { roughness: 0.25 });
  add(g, sph(0.33), '#7b1fa2', [0, 0.15, 0], null, null, { roughness: 0.25 });
  add(g, sph(0.28), '#6a1b9a', [0, -1.02, 0], null, null, { roughness: 0.25 });
  add(g, cyl(0.05, 0.05, 0.5), '#6d4c41', [0, 1.05, 0]);
  add(g, sph(0.4), '#43a047', [0.35, 1.0, 0], [0, 0, 0.2], [1, 0.12, 0.75]);
  return g;
};

B.strawberry = () => {
  const g = new THREE.Group();
  const prof = [[0, -1], [0.22, -0.85], [0.5, -0.45], [0.74, 0.1], [0.78, 0.45], [0.6, 0.75], [0, 0.86]];
  add(g, lathe(prof), '#e53935', null, null, null, { roughness: 0.35 });
  const rAt = y => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return 0; };
  [-0.65, -0.35, -0.05, 0.25, 0.52].forEach((y, k) => ring(g, 5 + k * 2, h => add(h, sph(0.045, 8, 6), '#ffeb3b', [rAt(y) + 0.01, y, 0]), k * 0.4));
  ring(g, 6, h => add(h, sph(0.3, 16, 8), '#2e7d32', [0.3, 0.84, 0], [0, 0, -0.25], [1, 0.14, 0.45]));
  add(g, cyl(0.04, 0.04, 0.25), '#2e7d32', [0, 0.98, 0]);
  return g;
};

B.carrot = () => {
  const g = new THREE.Group();
  add(g, cone(0.42, 2, 24), '#f57c00', null, [PI, 0, 0]);
  add(g, dome(0.42), '#f57c00', [0, 1, 0], null, [1, 0.35, 1]);
  [0.3, 0.75, 1.2].forEach(y => add(g, tor(0.21 * (y + 0.6) + 0.004, 0.012), '#d86a00', [0, y - 1 + 0.6, 0], [PI / 2, 0, 0]));
  [[-0.13, 0.3], [0.13, -0.3], [0, 0]].forEach(([x, z]) => add(g, cone(0.13, 0.85, 8), '#43a047', [x, 1.5, 0], [0, 0, z]));
  return tilt(g, 0, 0, -0.5);
};

B.egg = () => {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * PI; pts.push([Math.sin(t) * (0.76 + 0.1 * Math.cos(t)), -Math.cos(t)]); }
  add(g, lathe(pts), '#ffe8cc', null, null, null, { roughness: 0.5 });
  return tilt(g, 0, 0, -0.25);
};

B.icecream = () => {
  const g = new THREE.Group();
  add(g, cone(0.6, 1.7, 14), '#d7a25b', [0, -0.75, 0], [PI, 0, 0], null, { flatShading: true });
  add(g, tor(0.6, 0.06), '#c98f46', [0, 0.1, 0], [PI / 2, 0, 0]);
  add(g, sph(0.68), '#f48fb1', [0, 0.5, 0], null, null, { roughness: 0.8 });
  add(g, sph(0.52), '#fff59d', [0, 1.25, 0], null, null, { roughness: 0.8 });
  add(g, sph(0.15), '#d32f2f', [0, 1.83, 0], null, null, { roughness: 0.2 });
  add(g, cyl(0.015, 0.015, 0.3), '#5d4037', [0.04, 2.05, 0], [0, 0, -0.3]);
  return g;
};

B.donut = () => {
  const g = new THREE.Group();
  add(g, tor(0.7, 0.38), '#c98b4e', null, [PI / 2, 0, 0]);
  add(g, tor(0.7, 0.385), '#f48fb1', [0, 0.1, 0], [PI / 2, 0, 0], [1, 1, 0.62], { roughness: 0.3 });
  const R = rng(7), cols = ['#ffffff', '#ffeb3b', '#4fc3f7', '#81c784', '#ff7043'];
  for (let i = 0; i < 22; i++) {
    const a = R() * PI * 2, r = 0.5 + R() * 0.4;
    const y = 0.1 + Math.sqrt(Math.max(0, 0.385 * 0.385 - (r - 0.7) * (r - 0.7))) * 0.62;
    add(g, cyl(0.03, 0.03, 0.15, 8), cols[i % 5], [Math.cos(a) * r, y, Math.sin(a) * r], [PI / 2, 0, R() * PI]);
  }
  return tilt(g, 0.5, 0, 0.1);
};

B.cake = () => {
  const g = new THREE.Group();
  add(g, cyl(1.3, 1.3, 0.06), '#eceff1', [0, -0.45, 0]);
  add(g, cyl(1, 1, 0.8, 48), '#fff8e1', null, null, null, { roughness: 0.8 });
  add(g, cyl(1.02, 1.02, 0.14, 48), '#f48fb1', [0, 0.42, 0]);
  ring(g, 10, h => add(h, sph(0.13), '#ffffff', [0.84, 0.55, 0]));
  ring(g, 10, h => add(h, sph(0.1), '#f48fb1', [1.0, -0.36, 0]));
  ['#42a5f5', '#66bb6a', '#ffa726'].forEach((c, i) => {
    const x = (i - 1) * 0.32;
    add(g, cyl(0.045, 0.045, 0.5), c, [x, 0.74, 0]);
    add(g, cone(0.06, 0.18), '#ffb300', [x, 1.09, 0], null, null, { emissive: '#ff8f00', emissiveIntensity: 1 });
  });
  add(g, sph(0.16), '#e53935', [0, 0.58, 0.5], null, [1, 1.1, 1]);
  return g;
};

B.pizza = () => {
  const g = new THREE.Group();
  add(g, cyl(1.2, 1.15, 0.14, 48), '#d9a05b');
  add(g, tor(1.12, 0.1), '#c98b4e', [0, 0.04, 0], [PI / 2, 0, 0]);
  add(g, cyl(1.03, 1.03, 0.16, 48), '#ffd54f', [0, 0.01, 0], null, null, { roughness: 0.4 });
  const R = rng(3);
  ring(g, 6, h => add(h, cyl(0.17, 0.17, 0.04, 20), '#c62828', [0.68, 0.1, 0]), 0.3);
  add(g, cyl(0.17, 0.17, 0.04, 20), '#c62828', [0.05, 0.1, 0.05]);
  for (let i = 0; i < 12; i++) { const a = R() * PI * 2, r = 0.2 + R() * 0.75; add(g, box(0.1, 0.03, 0.05), '#388e3c', [Math.cos(a) * r, 0.1, Math.sin(a) * r], [0, R() * PI, 0]); }
  for (let i = 0; i < 3; i++) add(g, box(2.06, 0.012, 0.02), '#e6a93a', [0, 0.095, 0], [0, i * PI / 3, 0]);
  return tilt(g, 0.75, 0, 0);
};

B.burger = () => {
  const g = new THREE.Group();
  add(g, cyl(0.95, 0.85, 0.32), '#d9954a', [0, -0.5, 0]);
  add(g, cyl(1.0, 1.0, 0.26), '#5d4037', [0, -0.2, 0], null, null, { roughness: 0.9 });
  add(g, box(1.85, 0.06, 1.85), '#ffca28', [0, -0.04, 0], [0, 0.6, 0]);
  add(g, cyl(1.1, 1.06, 0.08, 14), '#66bb6a', [0, 0.05, 0], null, null, { flatShading: true });
  add(g, cyl(0.9, 0.9, 0.1), '#e53935', [0, 0.14, 0]);
  add(g, dome(1), '#d9954a', [0, 0.19, 0], null, [1, 0.7, 1]);
  const R = rng(11);
  for (let i = 0; i < 16; i++) {
    const th = 0.15 + R() * 0.9, ph = R() * PI * 2;
    add(g, sph(0.045, 8, 6), '#fff8e1', [Math.sin(th) * Math.cos(ph), 0.19 + Math.cos(th) * 0.7, Math.sin(th) * Math.sin(ph)], null, [1, 0.5, 1.6]);
  }
  return g;
};

B.pencil = () => {
  const g = new THREE.Group();
  add(g, cyl(0.16, 0.16, 1.8, 6), '#fbc02d', null, null, null, { flatShading: true });
  add(g, cone(0.16, 0.42, 6), '#e8c9a0', [0, -1.11, 0], [PI, 0, 0], null, { flatShading: true });
  add(g, cone(0.065, 0.17, 6), '#333333', [0, -1.235, 0], [PI, 0, 0]);
  add(g, cyl(0.168, 0.168, 0.16, 20), '#bdbdbd', [0, 0.98, 0], null, null, METAL);
  add(g, cyl(0.15, 0.15, 0.2, 20), '#f48fb1', [0, 1.15, 0]);
  return tilt(g, 0, 0, -0.7);
};

B.eraser = () => {
  const g = new THREE.Group();
  add(g, rbox(1.7, 0.5, 0.85, 0.08), '#fafafa');
  add(g, box(1.0, 0.54, 0.89), '#1e88e5', [-0.3, 0, 0]);
  add(g, box(0.7, 0.545, 0.2), '#ffffff', [-0.3, 0, 0]);
  return tilt(g, 0.5, 0.5, 0.15);
};

B.scissors = () => {
  const g = new THREE.Group();
  [1, -1].forEach(s => {
    const h = new THREE.Group();
    h.rotation.z = s * 0.2; h.position.z = s * 0.03;
    add(h, box(0.17, 1.5, 0.04), '#cfd8dc', [0, 0.68, 0], null, null, METAL);
    add(h, cone(0.085, 0.25, 4), '#cfd8dc', [0, 1.55, 0], [0, PI / 4, 0], [1, 1, 0.3], METAL);
    add(h, box(0.13, 0.45, 0.06), '#e53935', [0, -0.25, 0]);
    add(h, tor(0.27, 0.075), '#e53935', [s * 0.1, -0.72, 0], null, [1, 1.2, 1]);
    g.add(h);
  });
  add(g, cyl(0.07, 0.07, 0.16), '#455a64', null, [PI / 2, 0, 0], null, METAL);
  return tilt(g, 0, 0, 0.5);
};

B.book = () => {
  const g = new THREE.Group();
  add(g, box(1.4, 1.9, 0.05), '#1e88e5', [0, 0, 0.16]);
  add(g, box(1.4, 1.9, 0.05), '#1e88e5', [0, 0, -0.16]);
  add(g, box(0.05, 1.9, 0.37), '#1565c0', [-0.7, 0, 0]);
  add(g, box(1.32, 1.8, 0.28), '#fffde7', [0.01, 0, 0]);
  add(g, box(0.85, 0.32, 0.012), '#ffeb3b', [0, 0.42, 0.19]);
  add(g, box(0.5, 0.06, 0.012), '#ffffff', [0, 0, 0.19]);
  add(g, box(0.06, 0.5, 0.02), '#e53935', [0.35, -1.0, 0]);
  return tilt(g, -0.25, -0.55, 0.1);
};

B.ruler = () => {
  const g = new THREE.Group();
  add(g, box(2.4, 0.5, 0.05), '#ffd54f', null, null, null, { transparent: true, opacity: 0.88, roughness: 0.2 });
  for (let i = 0; i <= 24; i++) {
    const h = i % 5 === 0 ? 0.22 : 0.12;
    add(g, box(0.014, h, 0.056), '#3e2723', [-1.1 + i * 0.0917, 0.25 - h / 2, 0]);
  }
  add(g, cyl(0.06, 0.06, 0.06), '#f9a825', [1.08, -0.12, 0], [PI / 2, 0, 0]);
  return tilt(g, -0.3, -0.3, 0.35);
};

B.cup = () => {
  const g = new THREE.Group();
  add(g, lathe([[0, -0.6], [0.58, -0.6], [0.62, -0.55], [0.62, 0.6], [0.55, 0.6], [0.54, -0.5], [0, -0.5]]), '#42a5f5', null, null, null, { side: THREE.DoubleSide, roughness: 0.25 });
  add(g, tor(0.3, 0.075, PI), '#42a5f5', [0.6, 0, 0], [0, 0, -PI / 2], null, { roughness: 0.25 });
  add(g, cyl(0.545, 0.545, 0.02), '#6d4c41', [0, 0.42, 0], null, null, { roughness: 0.2 });
  return tilt(g, 0.3, -0.4, 0);
};

B.toothbrush = () => {
  const g = new THREE.Group();
  add(g, new THREE.CapsuleGeometry(0.11, 1.9, 6, 14), '#26c6da', [0, -0.3, 0], null, [1, 1, 0.6], { roughness: 0.3 });
  add(g, rbox(0.3, 0.62, 0.12, 0.05), '#26c6da', [0, 1.0, 0], null, null, { roughness: 0.3 });
  add(g, box(0.24, 0.54, 0.22), '#ffffff', [0, 1.0, 0.16], null, null, { roughness: 0.9 });
  add(g, box(0.08, 0.545, 0.225), '#80deea', [0, 1.0, 0.16], null, null, { roughness: 0.9 });
  return tilt(g, 0, -0.6, -0.6);
};

B.umbrella = () => {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1.2, 8, 5, 0, PI * 2, 0, PI / 2);
  add(g, geo, '#e53935', [0, 0.3, 0], null, [1, 0.6, 1], { flatShading: true, side: THREE.DoubleSide });
  add(g, cone(0.04, 0.25), '#795548', [0, 1.13, 0]);
  add(g, cyl(0.035, 0.035, 2.1), '#8d6e63', [0, -0.05, 0]);
  add(g, tor(0.15, 0.045, PI), '#5d4037', [0.15, -1.1, 0], [0, 0, PI]);
  return tilt(g, 0, 0, 0.3);
};

B.clock = () => {
  const g = new THREE.Group();
  add(g, cyl(1, 1, 0.2, 48), '#ffffff', null, [PI / 2, 0, 0]);
  add(g, tor(1, 0.1), '#1e88e5');
  for (let i = 0; i < 12; i++) {
    const h = new THREE.Group(); h.rotation.z = -i * PI / 6;
    add(h, box(i % 3 === 0 ? 0.07 : 0.04, 0.17, 0.02), '#333333', [0, 0.8, 0.105]);
    g.add(h);
  }
  const hh = new THREE.Group(); hh.rotation.z = -PI / 3; add(hh, box(0.08, 0.5, 0.03), '#212121', [0, 0.22, 0.12]); g.add(hh);
  const mh = new THREE.Group(); add(mh, box(0.05, 0.75, 0.03), '#212121', [0, 0.34, 0.14]); g.add(mh);
  add(g, sph(0.07), '#e53935', [0, 0, 0.14]);
  return tilt(g, 0, -0.35, 0);
};

B.key = () => {
  const g = new THREE.Group();
  const o = { metalness: 0.8, roughness: 0.3 };
  add(g, tor(0.36, 0.11), '#fbc02d', [0, 0.8, 0], null, null, o);
  add(g, cyl(0.075, 0.075, 1.45), '#fbc02d', [0, -0.3, 0], null, null, o);
  add(g, box(0.28, 0.13, 0.09), '#fbc02d', [0.16, -0.88, 0], null, null, o);
  add(g, box(0.2, 0.13, 0.09), '#fbc02d', [0.12, -0.62, 0], null, null, o);
  return tilt(g, 0, -0.3, 0.6);
};

B.spoon = () => {
  const g = new THREE.Group();
  add(g, sph(0.42), '#cfd8dc', [0, 0.85, 0], null, [0.85, 1.2, 0.22], METAL);
  add(g, cyl(0.045, 0.075, 1.6), '#cfd8dc', [0, -0.3, 0], null, [1, 1, 0.5], METAL);
  add(g, sph(0.085), '#cfd8dc', [0, -1.1, 0], null, [1, 1, 0.5], METAL);
  return tilt(g, 0, -0.4, -0.6);
};

B.glasses = () => {
  const g = new THREE.Group();
  [-0.5, 0.5].forEach(x => {
    add(g, tor(0.4, 0.05), '#212121', [x, 0, 0]);
    add(g, new THREE.CircleGeometry(0.39, 32), '#b3e5fc', [x, 0, 0], null, null, { transparent: true, opacity: 0.4, side: THREE.DoubleSide, roughness: 0.1 });
    add(g, box(0.05, 0.06, 1.3), '#212121', [x * 1.88, 0.08, -0.65]);
    add(g, box(0.05, 0.06, 0.3), '#212121', [x * 1.88, -0.02, -1.38], [0.6, 0, 0]);
  });
  add(g, tor(0.12, 0.04, PI), '#212121', [0, 0.05, 0]);
  return tilt(g, 0.15, -0.6, 0);
};

B.hat = () => {
  const g = new THREE.Group();
  add(g, cyl(1.3, 1.3, 0.06, 48), '#e6c27a');
  add(g, tor(1.3, 0.035), '#d4ac5a', null, [PI / 2, 0, 0]);
  add(g, cyl(0.6, 0.7, 0.6, 40), '#e6c27a', [0, 0.3, 0]);
  add(g, dome(0.6), '#e6c27a', [0, 0.6, 0], null, [1, 0.25, 1]);
  add(g, cyl(0.715, 0.725, 0.16, 40), '#e53935', [0, 0.11, 0]);
  return tilt(g, 0.4, 0, 0.1);
};

B.chair = () => {
  const g = new THREE.Group();
  const c = '#a1662f';
  add(g, box(1.1, 0.12, 1.1), c);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => add(g, box(0.12, 1.0, 0.12), '#8d5524', [x * 0.45, -0.55, z * 0.45]));
  [-1, 1].forEach(x => add(g, box(0.12, 1.2, 0.12), '#8d5524', [x * 0.45, 0.6, -0.45]));
  add(g, box(1.0, 0.5, 0.1), c, [0, 0.85, -0.45]);
  return tilt(g, 0, -0.6, 0);
};

B.bulb = () => {
  const g = new THREE.Group();
  const glass = { emissive: '#ffd600', emissiveIntensity: 0.55, roughness: 0.15, transparent: true, opacity: 0.92 };
  add(g, sph(0.7), '#fff59d', [0, 0.4, 0], null, null, glass);
  add(g, cyl(0.5, 0.3, 0.45), '#fff59d', [0, -0.25, 0], null, null, glass);
  add(g, cyl(0.3, 0.27, 0.45), '#9e9e9e', [0, -0.68, 0], null, null, METAL);
  [-0.55, -0.68, -0.81].forEach(y => add(g, tor(0.3, 0.035), '#bdbdbd', [0, y, 0], [PI / 2, 0, 0], null, METAL));
  add(g, sph(0.13), '#424242', [0, -0.93, 0]);
  return g;
};

B.phone = () => {
  const g = new THREE.Group();
  add(g, rbox(1.0, 2.0, 0.12, 0.1), '#263238', null, null, null, { roughness: 0.3 });
  add(g, box(0.88, 1.84, 0.01), '#4fc3f7', [0, 0, 0.062], null, null, { emissive: '#0288d1', emissiveIntensity: 0.35, roughness: 0.15 });
  const cols = ['#ef5350', '#66bb6a', '#ffca28', '#ab47bc', '#ff7043', '#26a69a', '#ffffff', '#ec407a'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
    add(g, rbox(0.15, 0.15, 0.012, 0.03), cols[(r * 3 + c) % 8], [-0.3 + c * 0.2, 0.6 - r * 0.24, 0.07]);
  add(g, cyl(0.07, 0.07, 0.04), '#111111', [0.3, 0.75, -0.07], [PI / 2, 0, 0]);
  add(g, box(0.3, 0.03, 0.012), '#e1f5fe', [0, -0.82, 0.07]);
  return tilt(g, -0.15, -0.45, 0.15);
};

B.tv = () => {
  const g = new THREE.Group();
  add(g, rbox(2.4, 1.4, 0.14, 0.05), '#212121', [0, 0.1, 0]);
  const tex = canvasTex(256, 144, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4fc3f7'); gr.addColorStop(1, '#e1f5fe');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#66bb6a'; c.beginPath(); c.ellipse(70, h + 10, 130, 60, 0, 0, 7); c.fill();
    c.fillStyle = '#43a047'; c.beginPath(); c.ellipse(210, h + 20, 110, 60, 0, 0, 7); c.fill();
    c.fillStyle = '#ffeb3b'; c.beginPath(); c.arc(200, 38, 20, 0, 7); c.fill();
  });
  add(g, box(2.26, 1.26, 0.01), mat('#ffffff', { map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35, roughness: 0.2 }), [0, 0.1, 0.072]);
  add(g, box(0.16, 0.32, 0.1), '#424242', [0, -0.72, 0]);
  add(g, rbox(1.0, 0.06, 0.5, 0.02), '#424242', [0, -0.9, 0]);
  return tilt(g, 0, -0.35, 0);
};

B.hammer = () => {
  const g = new THREE.Group();
  add(g, cyl(0.08, 0.1, 1.8), '#a1662f', [0, -0.25, 0]);
  add(g, rbox(0.95, 0.36, 0.36, 0.05), '#78909c', [0, 0.75, 0], null, null, METAL);
  add(g, cyl(0.2, 0.2, 0.1), '#90a4ae', [0.5, 0.75, 0], [0, 0, PI / 2], null, METAL);
  return tilt(g, 0, -0.4, 0.55);
};

B.soccer = () => {
  const g = new THREE.Group();
  add(g, sph(1, 48, 32), '#fafafa', null, null, null, { roughness: 0.4 });
  const t = (1 + Math.sqrt(5)) / 2, up = new THREE.Vector3(0, 1, 0);
  const vs = [];
  [-1, 1].forEach(a => [-t, t].forEach(b => { vs.push([0, a, b], [a, b, 0], [b, 0, a]); }));
  vs.forEach(v => {
    const cap = add(g, new THREE.SphereGeometry(1.006, 5, 4, 0, PI * 2, 0, 0.34), '#212121', null, null, null, { roughness: 0.4 });
    cap.quaternion.setFromUnitVectors(up, new THREE.Vector3(...v).normalize());
  });
  return tilt(g, 0.4, 0.3, 0);
};

B.basketball = () => {
  const g = new THREE.Group();
  add(g, sph(1, 48, 32), '#ef6c00', null, null, null, { roughness: 0.85 });
  const c = '#212121';
  add(g, tor(1.0, 0.022), c);
  add(g, tor(1.0, 0.022), c, null, [PI / 2, 0, 0]);
  add(g, tor(0.8, 0.022), c, [0.6, 0, 0], [0, PI / 2, 0]);
  add(g, tor(0.8, 0.022), c, [-0.6, 0, 0], [0, PI / 2, 0]);
  return tilt(g, 0.3, 0.5, 0.3);
};

B.balloon = () => {
  const g = new THREE.Group();
  add(g, sph(1, 48, 32), '#e53935', [0, 0.5, 0], null, [0.86, 1, 0.86], { roughness: 0.12 });
  add(g, cone(0.1, 0.16), '#c62828', [0, -0.56, 0]);
  const curve = new THREE.CatmullRomCurve3([[0, -0.62, 0], [0.1, -1.0, 0.05], [-0.08, -1.4, -0.04], [0.06, -1.8, 0]].map(p => new THREE.Vector3(...p)));
  add(g, new THREE.TubeGeometry(curve, 24, 0.014, 6), '#757575');
  return g;
};

B.dice = () => {
  const g = new THREE.Group();
  add(g, rbox(1.4, 1.4, 1.4, 0.16), '#fafafa', null, null, null, { roughness: 0.3 });
  const L = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]],
    5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
  [[1, [0, 1, 0]], [6, [0, -1, 0]], [2, [1, 0, 0]], [5, [-1, 0, 0]], [3, [0, 0, 1]], [4, [0, 0, -1]]].forEach(([n, nv]) => {
    const N = new THREE.Vector3(...nv), U = nv[1] ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), V = new THREE.Vector3().crossVectors(N, U);
    L[n].forEach(([a, b]) => {
      const p = N.clone().multiplyScalar(0.66).addScaledVector(U, a * 0.36).addScaledVector(V, b * 0.36);
      add(g, sph(n === 1 ? 0.17 : 0.12, 16, 12), n === 1 ? '#e53935' : '#212121', [p.x, p.y, p.z]);
    });
  });
  return tilt(g, 0.5, 0.6, 0);
};

B.car = () => {
  const g = new THREE.Group();
  add(g, rbox(2.2, 0.5, 1.0, 0.12), '#e53935', null, null, null, { roughness: 0.3 });
  add(g, rbox(1.15, 0.5, 0.88, 0.14), '#e53935', [-0.1, 0.42, 0], null, null, { roughness: 0.3 });
  add(g, box(0.92, 0.26, 0.9), '#b3e5fc', [-0.1, 0.47, 0], null, null, { roughness: 0.1 });
  add(g, box(1.17, 0.26, 0.7), '#b3e5fc', [-0.1, 0.47, 0], null, null, { roughness: 0.1 });
  [[-0.7, 0.5], [0.7, 0.5], [-0.7, -0.5], [0.7, -0.5]].forEach(([x, z]) => {
    add(g, cyl(0.29, 0.29, 0.2), '#212121', [x, -0.3, z], [PI / 2, 0, 0], null, { roughness: 0.9 });
    add(g, cyl(0.13, 0.13, 0.22), '#cfd8dc', [x, -0.3, z], [PI / 2, 0, 0], null, METAL);
  });
  [-0.3, 0.3].forEach(z => {
    add(g, sph(0.09), '#fff59d', [1.08, 0.05, z], null, null, { emissive: '#ffeb3b', emissiveIntensity: 0.6 });
    add(g, sph(0.07), '#b71c1c', [-1.08, 0.05, z]);
  });
  return tilt(g, 0, -0.6, 0);
};

B.robot = () => {
  const g = new THREE.Group();
  const a = '#90a4ae', b = '#78909c', o = { metalness: 0.5, roughness: 0.35 };
  add(g, rbox(0.9, 0.7, 0.7, 0.08), a, [0, 0.95, 0], null, null, o);
  [-0.2, 0.2].forEach(x => add(g, sph(0.11), '#29b6f6', [x, 1.02, 0.34], null, null, { emissive: '#03a9f4', emissiveIntensity: 0.9 }));
  add(g, box(0.4, 0.06, 0.02), '#263238', [0, 0.78, 0.355]);
  add(g, cyl(0.02, 0.02, 0.3), '#546e7a', [0, 1.45, 0]);
  add(g, sph(0.08), '#e53935', [0, 1.62, 0], null, null, { emissive: '#e53935', emissiveIntensity: 0.6 });
  add(g, cyl(0.15, 0.15, 0.12), '#546e7a', [0, 0.57, 0]);
  add(g, rbox(1.1, 1.0, 0.7, 0.08), b, [0, 0.02, 0], null, null, o);
  add(g, box(0.5, 0.36, 0.02), '#ffca28', [0, 0.12, 0.355]);
  ['#e53935', '#43a047', '#1e88e5'].forEach((c, i) => add(g, cyl(0.05, 0.05, 0.03), c, [-0.15 + i * 0.15, 0.12, 0.37], [PI / 2, 0, 0]));
  [-1, 1].forEach(s => {
    add(g, rbox(0.2, 0.9, 0.2, 0.05), a, [s * 0.7, 0.02, 0], null, null, o);
    add(g, sph(0.14), '#546e7a', [s * 0.7, -0.5, 0]);
    add(g, rbox(0.3, 0.6, 0.3, 0.05), a, [s * 0.28, -0.75, 0], null, null, o);
    add(g, rbox(0.36, 0.14, 0.52, 0.04), '#546e7a', [s * 0.28, -1.1, 0.08]);
  });
  return tilt(g, 0, -0.35, 0);
};

B.drum = () => {
  const g = new THREE.Group();
  add(g, cyl(0.9, 0.9, 0.9, 48), '#e53935');
  [-1, 1].forEach(s => {
    add(g, cyl(0.93, 0.93, 0.08, 48), '#fff8e1', [0, s * 0.47, 0]);
    add(g, cyl(0.945, 0.945, 0.07, 48, true), '#fbc02d', [0, s * 0.39, 0], null, null, { ...METAL, side: THREE.DoubleSide });
  });
  for (let i = 0; i < 10; i++) {
    const a0 = (i / 10) * PI * 2, a1 = ((i + 0.5) / 10) * PI * 2, a2 = ((i + 1) / 10) * PI * 2, r = 0.91;
    [[a0, 0.36, a1, -0.36], [a1, -0.36, a2, 0.36]].forEach(([p, y0, q, y1]) => {
      const A = new THREE.Vector3(Math.cos(p) * r, y0, Math.sin(p) * r), Bv = new THREE.Vector3(Math.cos(q) * r, y1, Math.sin(q) * r);
      const m = add(g, cyl(0.012, 0.012, A.distanceTo(Bv), 6), '#fff8e1', null);
      m.position.copy(A).add(Bv).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize());
    });
  }
  [-1, 1].forEach(s => {
    const st = new THREE.Group();
    add(st, cyl(0.035, 0.045, 1.4, 12), '#d7b98a');
    add(st, sph(0.08), '#d7b98a', [0, 0.72, 0]);
    st.position.set(s * 0.25, 0.75, 0.2); st.rotation.set(PI / 2 - 0.25, 0, s * 0.45);
    g.add(st);
  });
  return tilt(g, 0.3, 0, 0);
};

B.rocket = () => {
  const g = new THREE.Group();
  add(g, cyl(0.45, 0.45, 1.4), '#fafafa', null, null, null, { roughness: 0.3 });
  add(g, cone(0.45, 0.75), '#e53935', [0, 1.075, 0], null, null, { roughness: 0.3 });
  add(g, cyl(0.455, 0.455, 0.12), '#e53935', [0, -0.5, 0]);
  ring(g, 3, h => add(h, box(0.55, 0.6, 0.07), '#e53935', [0.58, -0.6, 0], [0, 0, -0.35]), PI / 2);
  add(g, tor(0.17, 0.045), '#1e88e5', [0, 0.3, 0.44]);
  add(g, new THREE.CircleGeometry(0.16, 24), '#b3e5fc', [0, 0.3, 0.455], null, null, { roughness: 0.1 });
  add(g, cyl(0.3, 0.38, 0.2), '#616161', [0, -0.8, 0]);
  add(g, cone(0.27, 0.7), '#ffb300', [0, -1.25, 0], [PI, 0, 0], null, { emissive: '#ff6f00', emissiveIntensity: 1 });
  add(g, cone(0.15, 0.45), '#fff176', [0, -1.12, 0], [PI, 0, 0], null, { emissive: '#ffeb3b', emissiveIntensity: 1 });
  return tilt(g, 0, 0, -0.3);
};

B.snowman = () => {
  const g = new THREE.Group();
  const snow = { roughness: 0.9 };
  add(g, sph(0.8), '#ffffff', [0, -0.5, 0], null, null, snow);
  add(g, sph(0.55), '#ffffff', [0, 0.5, 0], null, null, snow);
  [-0.18, 0.18].forEach(x => add(g, sph(0.06), '#212121', [x, 0.63, 0.5]));
  add(g, cone(0.07, 0.38), '#f57c00', [0, 0.5, 0.72], [PI / 2, 0, 0]);
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.22; add(g, sph(0.035), '#212121', [Math.sin(a) * 0.3, 0.36 - Math.cos(a) * 0.06 + 0.02, 0.47]); }
  [[-0.15, 0.75], [-0.5, 0.8], [-0.85, 0.72]].forEach(([y, z]) => add(g, sph(0.065), '#212121', [0, y, z]));
  add(g, cyl(0.5, 0.5, 0.05), '#212121', [0, 0.98, 0]);
  add(g, cyl(0.33, 0.33, 0.45), '#212121', [0, 1.22, 0]);
  add(g, cyl(0.335, 0.335, 0.1), '#e53935', [0, 1.06, 0]);
  add(g, tor(0.43, 0.1), '#e53935', [0, 0.13, 0], [PI / 2, 0, 0]);
  add(g, box(0.18, 0.5, 0.08), '#e53935', [0.25, -0.1, 0.5], [0.25, 0, -0.15]);
  [-1, 1].forEach(s => add(g, cyl(0.03, 0.03, 0.8), '#6d4c41', [s * 0.98, -0.05, 0], [0, 0, -s * 1.0]));
  return g;
};

B.tree = () => {
  const g = new THREE.Group();
  const ico = r => new THREE.IcosahedronGeometry(r, 1), o = { flatShading: true, roughness: 0.8 };
  add(g, cyl(0.2, 0.3, 1.1, 10), '#795548', [0, -0.85, 0], null, null, o);
  add(g, ico(0.8), '#43a047', [0, 0.25, 0], null, null, o);
  add(g, ico(0.55), '#4caf50', [-0.55, -0.05, 0.15], null, null, o);
  add(g, ico(0.55), '#388e3c', [0.55, -0.05, -0.15], null, null, o);
  add(g, ico(0.5), '#4caf50', [0.1, 0.0, 0.55], null, null, o);
  add(g, ico(0.5), '#388e3c', [-0.1, 0.05, -0.5], null, null, o);
  add(g, ico(0.5), '#66bb6a', [0, 0.85, 0], null, null, o);
  return g;
};

B.flower = () => {
  const g = new THREE.Group();
  add(g, cyl(0.42, 0.3, 0.5), '#bf6f3f', [0, -1.3, 0]);
  add(g, cyl(0.46, 0.46, 0.1), '#a85d32', [0, -1.03, 0]);
  add(g, cyl(0.4, 0.4, 0.02), '#4e342e', [0, -1.0, 0]);
  add(g, cyl(0.05, 0.05, 1.5), '#43a047', [0, -0.3, 0]);
  [-1, 1].forEach(s => add(g, sph(0.35), '#4caf50', [s * 0.3, -0.5 + s * 0.12, 0], [0, 0, s * 0.5], [1, 0.12, 0.45]));
  const head = new THREE.Group(); head.position.set(0, 0.55, 0.05); head.rotation.x = -0.25;
  for (let i = 0; i < 8; i++) {
    const h = new THREE.Group(); h.rotation.z = i * PI / 4;
    add(h, sph(0.3), '#f06292', [0.48, 0, 0], null, [1, 0.5, 0.2]);
    head.add(h);
  }
  add(head, sph(0.28), '#fbc02d', [0, 0, 0.03], null, [1, 1, 0.5]);
  g.add(head);
  return g;
};

B.mushroom = () => {
  const g = new THREE.Group();
  add(g, cyl(0.3, 0.42, 0.95), '#fff3e0', [0, -0.55, 0]);
  add(g, dome(1), '#e53935', [0, -0.1, 0], null, [1, 0.78, 1], { roughness: 0.35 });
  add(g, new THREE.CircleGeometry(1, 40), '#ffe0b2', [0, -0.1, 0], [PI / 2, 0, 0], null, { side: THREE.DoubleSide });
  [[0.05, 0], [0.6, 0.3], [0.65, 1.6], [0.6, 2.9], [0.7, 4.2], [0.62, 5.4], [1.15, 0.9], [1.2, 2.2], [1.15, 3.6], [1.2, 4.9], [1.18, 6.0]].forEach(([th, ph]) => {
    const p = new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th) * 0.78, Math.sin(th) * Math.sin(ph));
    add(g, sph(th < 0.3 ? 0.2 : 0.14), '#ffffff', [p.x, p.y - 0.1, p.z], null, [1, 0.5, 1]);
  });
  return g;
};

B.house = () => {
  const g = new THREE.Group();
  add(g, box(1.6, 1.1, 1.4), '#ffe0b2', [0, -0.45, 0]);
  add(g, cone(1.4, 0.95, 4), '#e53935', [0, 0.57, 0], [0, PI / 4, 0], null, { flatShading: true });
  add(g, box(0.36, 0.62, 0.03), '#795548', [0, -0.69, 0.71]);
  add(g, sph(0.035), '#fbc02d', [0.11, -0.7, 0.735]);
  [-0.52, 0.52].forEach(x => {
    add(g, box(0.34, 0.34, 0.03), '#81d4fa', [x, -0.35, 0.71]);
    add(g, box(0.36, 0.03, 0.04), '#ffffff', [x, -0.35, 0.715]);
    add(g, box(0.03, 0.36, 0.04), '#ffffff', [x, -0.35, 0.715]);
  });
  add(g, box(0.22, 0.55, 0.22), '#8d6e63', [0.5, 0.7, 0.25]);
  add(g, box(2.4, 0.06, 2.2), '#81c784', [0, -1.03, 0]);
  return tilt(g, 0, -0.5, 0);
};

// ───────── 목록에 없는 물건을 위한 기본 도형 ─────────
function extrudeShape(shape, depth = 0.5) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4, curveSegments: 24 });
  geo.center();
  return geo;
}
export const SHAPES = [
  { id: 'sphere', name: '공', make: c => add(new THREE.Group(), sph(1, 48, 32), c).parent },
  { id: 'box', name: '상자', make: c => tilt(add(new THREE.Group(), rbox(1.6, 1.6, 1.6, 0.1), c).parent, 0.4, 0.6, 0) },
  { id: 'cylinder', name: '원기둥', make: c => tilt(add(new THREE.Group(), cyl(0.75, 0.75, 1.8, 48), c).parent, 0.3, 0, 0.15) },
  { id: 'cone', name: '원뿔', make: c => tilt(add(new THREE.Group(), cone(0.9, 1.9, 48), c).parent, 0.2, 0, 0) },
  { id: 'torus', name: '도넛', make: c => tilt(add(new THREE.Group(), tor(0.7, 0.35), c).parent, -0.5, 0.3, 0) },
  { id: 'egg', name: '달걀꼴', make: c => { const g = B.egg(); g.traverse(o => { if (o.isMesh) o.material = mat(c); }); return g; } },
  { id: 'disc', name: '납작한 원', make: c => tilt(add(new THREE.Group(), cyl(1.1, 1.1, 0.25, 48), c).parent, 0.9, 0, 0.1) },
  { id: 'stick', name: '막대', make: c => tilt(add(new THREE.Group(), new THREE.CapsuleGeometry(0.22, 1.7, 8, 20), c).parent, 0, 0, -0.6) },
  { id: 'plate', name: '네모판', make: c => tilt(add(new THREE.Group(), rbox(1.9, 1.3, 0.18, 0.06), c).parent, -0.2, -0.5, 0.1) },
  { id: 'star', name: '별', make: c => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.45 : 1, a = PI / 2 + i * PI / 5; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    s.closePath();
    return add(new THREE.Group(), extrudeShape(s, 0.35), c).parent;
  } },
  { id: 'heart', name: '하트', make: c => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.9);
    s.bezierCurveTo(-1.6, 0.1, -0.9, 1.2, 0, 0.45);
    s.bezierCurveTo(0.9, 1.2, 1.6, 0.1, 0, -0.9);
    return add(new THREE.Group(), extrudeShape(s, 0.4), c).parent;
  } },
];

function normalize(g, size = 2) {
  const outer = new THREE.Group();
  outer.add(g);
  const bb = new THREE.Box3().setFromObject(outer);
  const sz = bb.getSize(new THREE.Vector3()), ct = bb.getCenter(new THREE.Vector3());
  const k = size / Math.max(sz.x, sz.y, sz.z);
  g.position.sub(ct);
  const wrap = new THREE.Group();
  outer.scale.setScalar(k);
  wrap.add(outer);
  return wrap;
}

// ───────── 디자인 도구: 조각을 붙여 만드는 모형 ─────────
// 조각 하나의 기본 크기는 1. 너비·높이·두께로 늘이고, 위치와 기울기를 정한다.
const half = geo => { geo.scale(0.5, 0.5, 0.5); return geo; };
export const PARTS = [
  { id: 'sphere', name: '공', geo: () => sph(0.5, 40, 28) },
  { id: 'box', name: '상자', geo: () => rbox(1, 1, 1, 0.06) },
  { id: 'cylinder', name: '원기둥', geo: () => cyl(0.5, 0.5, 1, 40) },
  { id: 'cone', name: '원뿔', geo: () => cone(0.5, 1, 40) },
  { id: 'dome', name: '반구', geo: () => { const g = new THREE.SphereGeometry(0.5, 40, 16, 0, PI * 2, 0, PI / 2); g.translate(0, -0.25, 0); return g; } },
  { id: 'torus', name: '도넛', geo: () => tor(0.36, 0.14) },
  { id: 'stick', name: '막대', geo: () => new THREE.CapsuleGeometry(0.12, 0.76, 8, 20) },
  { id: 'egg', name: '달걀꼴', geo: () => { const pts = []; for (let i = 0; i <= 24; i++) { const t = (i / 24) * PI; pts.push([Math.sin(t) * (0.38 + 0.05 * Math.cos(t)), -Math.cos(t) * 0.5]); } return lathe(pts); } },
  { id: 'star', name: '별', geo: () => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.45 : 1, a = PI / 2 + i * PI / 5; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return half(extrudeShape(sh, 0.35)); } },
  { id: 'heart', name: '하트', geo: () => { const sh = new THREE.Shape(); sh.moveTo(0, -0.9); sh.bezierCurveTo(-1.6, 0.1, -0.9, 1.2, 0, 0.45); sh.bezierCurveTo(0.9, 1.2, 1.6, 0.1, 0, -0.9); return half(extrudeShape(sh, 0.4)); } },
];
export const MAX_PARTS = 40;
const num = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v * 100) / 100)) : d; };
export function cleanPart(p = {}) {
  return {
    s: PARTS.some(x => x.id === p.s) ? p.s : 'sphere',
    c: /^#[0-9a-f]{6}$/i.test(p.c || '') ? p.c : '#fb8c00',
    x: num(p.x, -1.5, 1.5, 0), y: num(p.y, -1.5, 1.5, 0), z: num(p.z, -1.5, 1.5, 0),
    w: num(p.w, 0.1, 3, 1), h: num(p.h, 0.1, 3, 1), d: num(p.d, 0.1, 3, 1),
    rx: num(p.rx, -180, 180, 0), ry: num(p.ry, -180, 180, 0), rz: num(p.rz, -180, 180, 0),
  };
}
export const cleanParts = arr => (Array.isArray(arr) ? arr : []).slice(0, MAX_PARTS).map(cleanPart);
const P = (s, c, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) => ({ s, c, x, y, z, w, h, d, rx, ry, rz });
// 시작 틀: 비슷한 생김새를 골라 조각을 고쳐 쓴다
export const TEMPLATES = [
  { id: 'blank', name: '⚪ 빈 틀', p: [P('sphere', '#fb8c00')] },
  { id: 'stack', name: '⛄ 쌓은 공', p: [P('sphere', '#fafafa', 0, -0.45, 0, 1.3, 1.3, 1.3), P('sphere', '#fafafa', 0, 0.55, 0, 0.9, 0.9, 0.9)] },
  { id: 'pop', name: '🍭 막대와 공', p: [P('stick', '#fafafa', 0, -0.55, 0, 1, 1.5, 1), P('sphere', '#ec407a', 0, 0.6, 0, 1.1, 1.1, 1.1)] },
  { id: 'ride', name: '🚗 탈것', p: [P('box', '#1e88e5', 0, 0, 0, 2.1, 0.7, 1), P('box', '#1e88e5', -0.1, 0.55, 0, 1.1, 0.5, 0.9),
    ...[[-0.65, 0.5], [0.65, 0.5], [-0.65, -0.5], [0.65, -0.5]].map(([x, z]) => P('cylinder', '#37474f', x, -0.4, z, 0.55, 0.2, 0.55, 90))] },
  { id: 'face', name: '🐻 동물 얼굴', p: [P('sphere', '#8d6e63', 0, 0, 0, 1.7, 1.6, 1.5), P('sphere', '#8d6e63', -0.65, 0.7, 0, 0.6, 0.6, 0.4), P('sphere', '#8d6e63', 0.65, 0.7, 0, 0.6, 0.6, 0.4),
    P('sphere', '#37474f', -0.3, 0.15, 0.7, 0.16, 0.2, 0.16), P('sphere', '#37474f', 0.3, 0.15, 0.7, 0.16, 0.2, 0.16), P('sphere', '#fafafa', 0, -0.2, 0.65, 0.6, 0.45, 0.4), P('sphere', '#37474f', 0, -0.1, 0.85, 0.2, 0.15, 0.15)] },
  { id: 'bottle', name: '🍾 병', p: [P('cylinder', '#43a047', 0, -0.3, 0, 0.9, 1.6, 0.9), P('cone', '#43a047', 0, 0.62, 0, 0.9, 0.35, 0.9), P('cylinder', '#43a047', 0, 0.85, 0, 0.35, 0.5, 0.35), P('cylinder', '#e53935', 0, 1.15, 0, 0.42, 0.16, 0.42)] },
  { id: 'cap', name: '🍄 기둥과 지붕', p: [P('cylinder', '#fafafa', 0, -0.45, 0, 0.5, 1.2, 0.5), P('dome', '#e53935', 0, 0.35, 0, 1.9, 1.5, 1.9)] },
  { id: 'house', name: '🏠 집', p: [P('box', '#fdd835', 0, -0.35, 0, 1.5, 1.1, 1.3), P('cone', '#e53935', 0, 0.62, 0, 2.1, 0.9, 2.1), P('box', '#8d6e63', 0, -0.6, 0.66, 0.35, 0.6, 0.05)] },
  { id: 'tree', name: '🌳 나무', p: [P('cylinder', '#8d6e63', 0, -0.7, 0, 0.4, 1.2, 0.4), P('sphere', '#43a047', 0, 0.4, 0, 1.6, 1.5, 1.6)] },
  { id: 'cup', name: '☕ 컵', p: [P('cylinder', '#1e88e5', 0, 0, 0, 1.1, 1.2, 1.1), P('torus', '#1e88e5', 0.62, 0, 0, 0.8, 0.8, 0.8), P('cylinder', '#8d6e63', 0, 0.56, 0, 0.95, 0.1, 0.95)] },
];
function buildParts(spec, sel) {
  const g = new THREE.Group(), R = PI / 180;
  cleanParts(spec.p).forEach((p, i) => {
    const def = PARTS.find(x => x.id === p.s);
    const m = new THREE.Mesh(def.geo(), mat(p.c, i === sel ? { emissive: '#7c4dff', emissiveIntensity: 0.4 } : {}));
    m.position.set(p.x, p.y, p.z); m.scale.set(p.w, p.h, p.d); m.rotation.set(p.rx * R, p.ry * R, p.rz * R);
    g.add(m);
  });
  return g;
}
export const EDIT_SCALE = 0.8;

// spec: {t:'cat', id} 목록에 있는 물건 / {t:'shape', s, c} 기본 도형 + 색 / {t:'parts', p:[…]} 조각으로 디자인한 모형
// opt.edit: 디자인 중에는 크기·자리를 맞추지 않고 작업 공간 그대로 보여 준다. opt.sel: 고른 조각 번호
// ───────── 사진으로 만든 모형 ─────────
// spec: {t:'photo', img:데이터주소, a:가로÷세로, form:'stand'|'cube'|'ball'|'can', cut:배경을 지웠는지}
export const PHOTO_FORMS = [['stand', '🖼️ 세움판'], ['cube', '📦 상자에 붙이기'], ['ball', '⚽ 공에 입히기'], ['can', '🥫 원통에 두르기']];
function buildPhoto(spec) {
  const g = new THREE.Group();
  const img = new Image(), tex = new THREE.Texture(img);
  tex.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => { tex.needsUpdate = true; };
  img.src = spec.img;
  const pm = (o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, ...o });
  const plain = c => mat(c, { roughness: 0.6 });
  const form = PHOTO_FORMS.some(f => f[0] === spec.form) ? spec.form : 'stand';
  if (form === 'ball') add(g, sph(1, 48, 32), pm(), null, [0, -PI / 2, 0]);
  else if (form === 'can') {
    const m = new THREE.Mesh(cyl(0.72, 0.72, 1.7, 48), [pm(), plain('#cfd8dc'), plain('#cfd8dc')]);
    m.rotation.y = -PI / 2; g.add(m);
    return tilt(g, 0.15, 0, 0);
  } else if (form === 'cube') {
    add(g, box(1.5, 1.5, 1.5), pm());
    return tilt(g, 0.35, 0.6, 0);
  } else {
    const a = Math.min(3, Math.max(0.33, Number(spec.a) || 1));
    const w = a >= 1 ? 2 : 2 * a, h = a >= 1 ? 2 / a : 2;
    if (spec.cut) {
      // 배경을 지운 사진: 여러 장을 겹쳐 두께가 있는 오려 낸 모양으로
      for (let i = -3; i <= 3; i++) add(g, new THREE.PlaneGeometry(w, h), pm({ alphaTest: 0.5, side: THREE.DoubleSide }), [0, 0, i * 0.018]);
    } else {
      const edge = plain('#ffffff');
      g.add(new THREE.Mesh(box(w, h, 0.08), [edge, edge, edge, edge, pm(), pm()]));
      const fr = plain('#ffc93c');
      [[0, h / 2 + 0.04, w + 0.16, 0.08], [0, -h / 2 - 0.04, w + 0.16, 0.08]].forEach(([x, y, bw, bh]) => add(g, box(bw, bh, 0.12), fr, [x, y, 0]));
      [-1, 1].forEach(sd => add(g, box(0.08, h, 0.12), fr, [sd * (w / 2 + 0.04), 0, 0]));
    }
    add(g, cyl(0.55, 0.62, 0.1, 40), plain('#ffc93c'), [0, -h / 2 - 0.1, 0], null, [Math.max(0.6, w / 2), 1, 0.6]);
  }
  return g;
}

export function buildModel(spec, opt = {}) {
  let g;
  if (spec && spec.t === 'photo' && typeof spec.img === 'string' && spec.img.startsWith('data:image/')) return normalize(buildPhoto(spec));
  if (spec && spec.t === 'parts' && cleanParts(spec.p).length) {
    g = buildParts(spec, opt.edit ? opt.sel : -1);
    if (opt.edit) { g.scale.setScalar(EDIT_SCALE); const w = new THREE.Group(); w.add(g); return w; }
  } else if (spec && spec.t === 'cat' && B[spec.id]) g = B[spec.id]();
  else {
    const sh = SHAPES.find(s => s.id === (spec && spec.s)) || SHAPES[0];
    const col = /^#[0-9a-f]{6}$/i.test((spec && spec.c) || '') ? spec.c : '#ff8a3d';
    g = sh.make(col);
  }
  return normalize(g);
}
export const hasModel = id => !!B[id];

// ───────── 방석게임: 진행자 피규어와 방석 ─────────
// 안경을 쓰고 정장을 입은 국민 MC를 본뜬 장난감 피규어 (2등신, 반짝이는 플라스틱 느낌)
export function buildMC() {
  const g = new THREE.Group();
  const toy = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.18, ...o });
  const skin = toy('#ffd3ad'), hair = toy('#1c1c1c'), suit = toy('#1f2f5c'), white = toy('#ffffff'), black = toy('#111111');

  // 받침대
  add(g, cyl(1.05, 1.15, 0.22, 48), toy('#ffc93c'), [0, 0.11, 0]);
  add(g, cyl(0.95, 0.95, 0.04, 48), toy('#fff3c4'), [0, 0.235, 0]);
  const plate = canvasTex(512, 96, (c, w, h) => {
    c.fillStyle = '#6c3fd1'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.font = 'bold 60px "Jua","Malgun Gothic",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('MC 유재석', w / 2, h / 2 + 4);
  });
  const pl = add(g, cyl(1.12, 1.16, 0.19, 48, true), new THREE.MeshPhysicalMaterial({ map: plate, roughness: 0.3, clearcoat: 1 }), [0, 0.11, 0]);
  plate.wrapS = THREE.RepeatWrapping; plate.repeat.set(3, 1); pl.rotation.y = PI / 2 + PI / 3;

  // 다리와 구두
  [-1, 1].forEach(s => {
    add(g, cyl(0.2, 0.18, 0.75, 20), suit, [s * 0.24, 0.62, 0]);
    add(g, sph(0.22), black, [s * 0.24, 0.3, 0.1], null, [1, 0.55, 1.5]);
  });
  // 몸통 (정장 윗옷)
  add(g, cyl(0.42, 0.52, 0.95, 28), suit, [0, 1.42, 0]);
  add(g, sph(0.42), suit, [0, 1.88, 0], null, [1, 0.45, 1]);
  // 셔츠와 넥타이
  add(g, cone(0.2, 0.5, 3), white, [0, 1.66, 0.37], [PI + 0.12, PI, 0], [1, 1, 0.3]);
  add(g, box(0.1, 0.42, 0.04), toy('#e53935'), [0, 1.52, 0.47], [0.1, 0, 0]);
  add(g, sph(0.075), toy('#e53935'), [0, 1.78, 0.44]);
  [-1, 1].forEach(s => add(g, box(0.07, 0.5, 0.03), toy('#182548'), [s * 0.17, 1.6, 0.44], [0.1, 0, s * 0.33]));
  add(g, sph(0.04), toy('#ffc93c'), [0, 1.2, 0.5]);

  // 왼팔(보는 쪽에서 오른쪽): 내려서 큐카드를 든다
  const armL = new THREE.Group(); armL.position.set(0.5, 1.85, 0); armL.rotation.z = 0.35;
  add(armL, cyl(0.14, 0.13, 0.75, 16), suit, [0, -0.37, 0]);
  add(armL, sph(0.16), skin, [0, -0.8, 0]);
  add(armL, box(0.5, 0.36, 0.03), toy('#fffde7'), [0.02, -0.9, 0.16], [0.2, 0, -0.35]);
  g.add(armL);
  // 오른팔: 마이크를 들어 입 가까이
  const armR = new THREE.Group(); armR.position.set(-0.5, 1.85, 0); armR.rotation.set(-1.15, 0, -0.25);
  add(armR, cyl(0.14, 0.13, 0.75, 16), suit, [0, -0.37, 0]);
  add(armR, sph(0.16), skin, [0, -0.8, 0]);
  const mic = new THREE.Group(); mic.position.set(0, -0.82, 0); mic.rotation.x = 1.9;
  add(mic, cyl(0.055, 0.045, 0.5, 12), black, [0, 0.2, 0]);
  add(mic, sph(0.13), toy('#9e9e9e', { metalness: 0.8, roughness: 0.4 }), [0, 0.52, 0]);
  armR.add(mic);
  g.add(armR);

  // 머리
  const head = new THREE.Group(); head.position.set(0, 2.85, 0);
  add(head, sph(0.95, 48, 32), skin, null, null, [1, 1.02, 0.96]);
  [-1, 1].forEach(s => add(head, sph(0.2), skin, [s * 0.94, -0.05, 0], null, [0.5, 1, 0.8]));
  // 머리카락: 짧고 단정하게, 앞머리는 살짝 옆으로
  add(head, new THREE.SphereGeometry(1.0, 40, 20, 0, PI * 2, 0, PI * 0.47), hair, [0, 0.06, -0.06], [-0.28, 0, 0], [1.02, 1.03, 1.0]);
  add(head, sph(0.5), hair, [-0.25, 0.72, 0.5], [0, 0, 0.2], [1.3, 0.42, 0.75]);
  add(head, sph(0.4), hair, [0.42, 0.66, 0.46], [0, 0, -0.5], [1.0, 0.4, 0.8]);
  // 둥근 뿔테 안경
  [-1, 1].forEach(s => {
    add(head, tor(0.27, 0.04), black, [s * 0.34, 0.08, 0.86], [0, s * 0.18, 0]);
    add(head, new THREE.CircleGeometry(0.25, 24), new THREE.MeshPhysicalMaterial({ color: '#e3f6ff', transparent: true, opacity: 0.35, roughness: 0.05 }), [s * 0.34, 0.08, 0.86], [0, s * 0.18, 0]);
    add(head, box(0.04, 0.05, 0.75), black, [s * 0.68, 0.1, 0.48], [0, s * 0.3, 0]);
    add(head, sph(0.07), black, [s * 0.33, 0.08, 0.83], null, [1, 1.25, 0.5]);        // 눈
    add(head, box(0.3, 0.05, 0.04), hair, [s * 0.34, 0.45, 0.84], [0, s * 0.2, -s * 0.12]); // 눈썹
  });
  add(head, box(0.14, 0.04, 0.04), black, [0, 0.1, 0.92]);
  add(head, sph(0.09), toy('#f5b88f'), [0, -0.14, 0.95]);
  // 활짝 웃는 입
  const smile = new THREE.Shape(); smile.moveTo(-0.3, 0); smile.quadraticCurveTo(0, -0.42, 0.3, 0); smile.closePath();
  add(head, new THREE.ShapeGeometry(smile, 16), toy('#b3261e', { side: THREE.DoubleSide }), [0, -0.36, 0.875], [-0.15, 0, 0]);
  const teeth = new THREE.Shape(); teeth.moveTo(-0.27, 0); teeth.quadraticCurveTo(0, -0.14, 0.27, 0); teeth.closePath();
  add(head, new THREE.ShapeGeometry(teeth, 16), toy('#ffffff', { side: THREE.DoubleSide }), [0, -0.365, 0.885], [-0.15, 0, 0]);
  [-1, 1].forEach(s => add(head, sph(0.13), toy('#ffb199'), [s * 0.58, -0.25, 0.68], null, [1, 0.6, 0.4]));
  g.add(head);

  g.userData = { head, armR, armL };
  return g;
}

export function buildCushion() {
  const g = new THREE.Group();
  const body = add(g, sph(1, 40, 24), '#ffc93c', null, null, [1, 0.3, 1], { roughness: 0.85 });
  add(g, tor(0.9, 0.06), '#e53935', null, [PI / 2, 0, 0]);
  add(g, sph(0.14), '#e53935', [0, 0.26, 0], null, [1, 0.5, 1]);
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([x, z]) => add(g, sph(0.1), '#e53935', [x * 0.67, 0, z * 0.67]));
  g.userData.body = body;
  return g;
}
