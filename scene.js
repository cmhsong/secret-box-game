// 3차원 무대: 비밀상자, 상자 속 물건, 방석게임 진행자와 방석
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { buildModel, buildMC, buildCushion, EDIT_SCALE } from './models.js';

let renderer, scene, camera, controls, clock;
let boxG, lidPivot, objH, obj = null, mcG, cushion, ground;
let mode = 'box', cushionOn = false, editOn = false, grid;
let t = 0, openT = 0, shakeT = 0, hopT = 0, camT = 0, talkT = 0, cheerT = 0;
const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
const cushHome = new THREE.Vector3(2.5, -1.02, 1.9), cushTo = new THREE.Vector3();
let cushT = 1, cushFrom = new THREE.Vector3();

const W = 2.6, H = 2.0, TH = 0.12;
const ease = x => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const clamp = x => Math.min(1, Math.max(0, x));

function qTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.font = 'bold 230px "Jua","Malgun Gothic",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 16; x.strokeStyle = '#3b1d8a'; x.strokeText('?', 128, 140);
  x.fillStyle = '#ffd54f'; x.fillText('?', 128, 140);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

function buildBox() {
  const g = new THREE.Group();
  const m = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const purple = m('#6c3fd1'), dark = m('#3b1d8a'), gold = new THREE.MeshStandardMaterial({ color: '#ffc93c', roughness: 0.35, metalness: 0.3 });
  const mk = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); g.add(o); return o; };
  const cy = -0.2;
  mk(new THREE.BoxGeometry(W, H, TH), purple, 0, cy, W / 2 - TH / 2);
  mk(new THREE.BoxGeometry(W, H, TH), purple, 0, cy, -W / 2 + TH / 2);
  mk(new THREE.BoxGeometry(TH, H, W), purple, -W / 2 + TH / 2, cy, 0);
  mk(new THREE.BoxGeometry(TH, H, W), purple, W / 2 - TH / 2, cy, 0);
  mk(new THREE.BoxGeometry(W, TH, W), dark, 0, -1.2 + TH / 2, 0);
  // 리본
  mk(new THREE.BoxGeometry(0.36, H, 0.02), gold, 0, cy, W / 2 + 0.01);
  mk(new THREE.BoxGeometry(0.36, H, 0.02), gold, 0, cy, -W / 2 - 0.01);
  mk(new THREE.BoxGeometry(0.02, H, 0.36), gold, W / 2 + 0.01, cy, 0);
  mk(new THREE.BoxGeometry(0.02, H, 0.36), gold, -W / 2 - 0.01, cy, 0);
  // 물음표
  const qm = new THREE.MeshBasicMaterial({ map: qTexture(), transparent: true });
  const qg = new THREE.PlaneGeometry(0.85, 0.85);
  for (let i = 0; i < 4; i++) {
    const h = new THREE.Group(); h.rotation.y = i * Math.PI / 2;
    [-0.74, 0.74].forEach(x => { const p = new THREE.Mesh(qg, qm); p.position.set(x, cy, W / 2 + 0.015); h.add(p); });
    g.add(h);
  }
  // 뚜껑: 뒤쪽 모서리를 축으로 열린다
  lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.8, -W / 2 - 0.12);
  const lid = new THREE.Group(); lid.position.set(0, 0.17, W / 2 + 0.12);
  const L = W + 0.24;
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(L, 0.34, L), m('#7e57e0')));
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.35, L + 0.02), gold));
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(L + 0.02, 0.35, 0.36), gold));
  [-1, 1].forEach(s => {
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.09, 12, 32), gold);
    b.position.set(s * 0.3, 0.36, 0); b.rotation.set(0, 0, s * 0.5); b.scale.set(1.2, 0.8, 1);
    lid.add(b);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), gold); knot.position.y = 0.26; lid.add(knot);
  lidPivot.add(lid);
  g.add(lidPivot);
  return g;
}

function disposeTree(o) {
  o.traverse(n => {
    if (!n.isMesh) return;
    n.geometry.dispose();
    const ms = Array.isArray(n.material) ? n.material : [n.material];
    ms.forEach(mt => { if (mt.map) mt.map.dispose(); mt.dispose(); });
  });
}

export function init(canvas, host) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 1.6, 9.5);
  controls = new OrbitControls(camera, canvas);
  controls.enablePan = false; controls.enableDamping = true;
  controls.minDistance = 4; controls.maxDistance = 16; controls.maxPolarAngle = Math.PI * 0.62;
  controls.addEventListener('start', () => { camT = 0; });

  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9b8e8, 1.25));
  const d1 = new THREE.DirectionalLight(0xffffff, 1.9); d1.position.set(4, 8, 6); scene.add(d1);
  const d2 = new THREE.DirectionalLight(0xfff0d0, 0.6); d2.position.set(-6, 3, -4); scene.add(d2);

  ground = new THREE.Mesh(new THREE.CircleGeometry(5.2, 64), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.22; scene.add(ground);

  boxG = buildBox(); scene.add(boxG);
  objH = new THREE.Group(); objH.visible = false; scene.add(objH);

  mcG = buildMC(); mcG.scale.setScalar(1.12); mcG.position.set(-2.5, -1.2, -1.5); mcG.rotation.y = 0.3; mcG.visible = false; scene.add(mcG);
  cushion = buildCushion(); cushion.scale.setScalar(0.75); cushion.position.copy(cushHome); cushion.visible = false; scene.add(cushion);

  // 디자인 도구의 바닥 눈금
  grid = new THREE.GridHelper(3 * EDIT_SCALE, 6, '#9d83e6', '#cfc3f0');
  grid.position.y = -1.5 * EDIT_SCALE; grid.visible = false; scene.add(grid);

  clock = new THREE.Clock();
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 세로로 긴 화면에서도 좌우가 잘리지 않게 시야각을 넓힌다
    const base = Math.tan(THREE.MathUtils.degToRad(20));
    const need = cushionOn ? 1.25 : 1.0;
    camera.fov = Math.min(80, THREE.MathUtils.radToDeg(2 * Math.atan(base * Math.max(1, need / camera.aspect))));
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  init.resize = resize;
  resize();
  setMode('box', true);
  renderer.setAnimationLoop(tick);
}

function aim(px, py, pz, tx, ty, tz, snap) {
  camPos.set(px, py, pz); camTgt.set(tx, ty, tz);
  if (snap) { camera.position.copy(camPos); controls.target.copy(camTgt); camT = 0; } else camT = 1.6;
}

export function setCushionMode(on) {
  cushionOn = !!on;
  mcG.visible = cushionOn && mode !== 'preview';
  cushion.visible = cushionOn && mode !== 'preview';
  if (init.resize) init.resize();
}

export function setObject(spec, opt) {
  if (obj) { objH.remove(obj); disposeTree(obj); }
  obj = buildModel(spec, opt);
  objH.add(obj);
}

export const getMode = () => mode;
// 디자인 도구: 모형이 저절로 돌지 않고, 바닥 눈금이 보인다
export function setEdit(on) {
  on = !!on && mode === 'preview';
  if (on !== editOn) objH.rotation.set(0, 0, 0);
  editOn = on;
  grid.visible = on; ground.visible = !on;
  if (mode === 'preview') objH.scale.setScalar(on ? 1 : 1.3);
}
export function setMode(m, snap) {
  mode = m;
  editOn = false; if (grid) grid.visible = false;
  boxG.visible = m !== 'preview';
  mcG.visible = cushionOn && m !== 'preview';
  cushion.visible = cushionOn && m !== 'preview';
  ground.visible = true;
  if (m === 'box') {
    objH.visible = false; lidPivot.rotation.x = 0; boxG.rotation.set(0, 0, 0); boxG.position.set(0, 0, 0);
    cushionHome();
    cushionOn ? aim(0, 2.8, 13.4, 0, 1.25, 0, snap) : aim(0, 2.1, 10.4, 0, 0.55, 0, snap);
  } else if (m === 'preview') {
    objH.visible = true; objH.position.set(0, 0, 0); objH.scale.setScalar(1.3); objH.rotation.set(0, 0, 0);
    aim(0, 1.0, 7, 0, 0, 0, snap);
  } else if (m === 'open') {
    openT = 0; objH.rotation.set(0, 0, 0);
    cushionOn ? aim(0, 3.0, 13.8, 0, 1.3, 0, snap) : aim(0, 3.0, 12, 0, 1.3, 0, snap);
  }
}

export const shake = () => { shakeT = 0.5; };
export const hop = () => { hopT = 0.45; talkT = 2.2; };
export const cheer = () => { cheerT = 2.4; };

function cushionMove(to) { cushFrom.copy(cushion.position); cushTo.copy(to); cushT = 0; }
export function cushionHome() { cushionMove(cushHome); }
// side: 0 왼쪽 팀, 1 오른쪽 팀
export function cushionGrab(side) { cushionMove(new THREE.Vector3(side ? 3.6 : -3.6, -0.55, 3.3)); }

function tick() {
  const dt = Math.min(clock.getDelta(), 0.1);
  t += dt;

  if (mode === 'box') {
    boxG.rotation.y = Math.sin(t * 0.5) * 0.28;
    boxG.rotation.z = Math.sin(t * 2.2) * 0.025;
    boxG.position.y = Math.abs(Math.sin(t * 2.2)) * 0.05;
    lidPivot.rotation.x = 0;
  }
  if (shakeT > 0) { shakeT -= dt; boxG.position.x = Math.sin(shakeT * 42) * 0.14 * Math.max(0, shakeT / 0.5); } else boxG.position.x = 0;
  if (hopT > 0 && mode === 'box') {
    hopT -= dt;
    const k = Math.sin(clamp(1 - hopT / 0.45) * Math.PI);
    boxG.position.y += k * 0.35; lidPivot.rotation.x = -k * 0.14;
  }
  if (mode === 'open') {
    openT = Math.min(1, openT + dt / 2.4);
    boxG.rotation.z = 0; boxG.position.y = 0;
    boxG.rotation.y *= 0.94;
    lidPivot.rotation.x = -1.95 * ease(clamp(openT / 0.35));
    const k = ease(clamp((openT - 0.2) / 0.75));
    objH.visible = openT > 0.2;
    objH.position.set(0, -0.3 + k * 2.95 + (openT >= 1 ? Math.sin(t * 1.6) * 0.08 : 0), 0);
    objH.scale.setScalar(0.25 + 0.9 * k);
    objH.rotation.y += dt * (0.6 + 5 * (1 - k));
  }
  if (mode === 'preview' && !editOn) objH.rotation.y += dt * 0.6;

  // 진행자: 숨쉬듯 까딱, 말할 때 마이크 든 팔을 흔들고, 정답이면 폴짝
  if (mcG.visible) {
    const u = mcG.userData;
    u.head.rotation.z = Math.sin(t * 1.7) * 0.05;
    u.head.rotation.y = Math.sin(t * 0.9) * 0.12;
    if (talkT > 0) { talkT -= dt; u.armR.rotation.x = -1.15 + Math.sin(t * 11) * 0.09; u.head.rotation.x = Math.sin(t * 9) * 0.04; }
    else { u.armR.rotation.x = -1.15; u.head.rotation.x = 0; }
    let y = -1.2;
    if (cheerT > 0) { cheerT -= dt; y += Math.abs(Math.sin(cheerT * 7)) * 0.45; u.armL.rotation.z = 2.4 + Math.sin(t * 14) * 0.25; }
    else u.armL.rotation.z = 0.35;
    mcG.position.y = y;
  }
  if (cushion.visible) {
    if (cushT < 1) {
      cushT = Math.min(1, cushT + dt / 0.5);
      const k = ease(cushT);
      cushion.position.lerpVectors(cushFrom, cushTo, k);
      cushion.position.y += Math.sin(k * Math.PI) * 1.2;
      cushion.rotation.x = k * Math.PI * 2;
    } else {
      const held = cushion.position.y > -0.9;
      cushion.rotation.x = 0;
      cushion.rotation.z = held ? Math.sin(t * 5) * 0.12 : 0;
      cushion.rotation.y += dt * (held ? 1.5 : 0.3);
    }
  }

  if (camT > 0) {
    camT -= dt;
    const a = 1 - Math.pow(0.02, dt);
    camera.position.lerp(camPos, a); controls.target.lerp(camTgt, a);
  }
  controls.update();
  renderer.render(scene, camera);
}
