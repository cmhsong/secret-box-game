// 비밀상자 게임 — 화면과 놀이 규칙
import { CATALOG, CATS } from './items.js';
import { SHAPES, hasModel, PARTS, TEMPLATES, MAX_PARTS, cleanPart, cleanParts, PHOTO_FORMS } from './models.js';
import * as stage from './scene.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().replace(/[\s.,!?~'"“”‘’·…]/g, '');
const hasJong = w => { const c = String(w).trim().slice(-1).charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 && c % 28 !== 0; };
const josa = (w, a, b) => w + (hasJong(w) ? a : b);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ───────── 저장 ─────────
const KEY = 'secretbox.v1';
let store = { ov: {}, custom: [], set: {} };
try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* 처음 */ }
const S = store.set = Object.assign({ voice: true, max: 10, mode: 'say', game: 'solo', cats: ['all'], teams: ['청팀', '홍팀'] }, store.set);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); return true; } catch { return false; /* 저장 못 해도 놀이는 계속 */ } };

const COLORS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#6c3fd1', '#ec407a', '#8d6e63', '#fafafa', '#37474f'];

// ───────── 물건 ─────────
const catItem = c => ({ id: c.id, name: c.name, alias: c.alias || [], cat: c.cat, model: { t: 'cat', id: c.id }, f: (store.ov[c.id] || c.f).slice(), builtin: true });
const customItem = c => ({ id: c.id, name: c.name, alias: (c.alias || []).slice(), cat: 'custom', model: JSON.parse(JSON.stringify(c.model)), f: c.f.slice() });
function findByName(name) {
  const n = norm(name);
  const c = CATALOG.find(c => [c.name, ...(c.alias || [])].some(a => norm(a) === n));
  if (c) return catItem(c);
  const u = store.custom.find(c => norm(c.name) === n);
  return u ? customItem(u) : null;
}
function persist(item) {
  if (item.builtin) {
    const def = CATALOG.find(c => c.id === item.id).f;
    if (JSON.stringify(def) === JSON.stringify(item.f)) delete store.ov[item.id]; else store.ov[item.id] = item.f.slice();
  } else if (item.cat === 'custom') {
    const rec = { id: item.id, name: item.name, alias: item.alias.slice(), model: JSON.parse(JSON.stringify(item.model)), f: item.f.slice() };
    const i = store.custom.findIndex(c => c.id === item.id);
    if (i >= 0) store.custom[i] = rec; else store.custom.push(rec);
  }
  save();
}
function pickFeats(f, max) {
  if (!max || f.length <= max) return f.slice();
  const out = [];
  for (let i = 0; i < max; i++) out.push(f[Math.round(i * (f.length - 1) / (max - 1))]);
  return out;
}

// ───────── 소리 ─────────
let voices = [];
if ('speechSynthesis' in window) {
  const load = () => { voices = speechSynthesis.getVoices(); };
  load(); speechSynthesis.addEventListener('voiceschanged', load);
}
function speak(text) {
  if (!S.voice || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ko-KR'; u.rate = 0.9;
  const v = voices.find(v => v.lang && v.lang.replace('_', '-').startsWith('ko'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
let ac;
function tone(f, at, d, type = 'sine', vol = 0.14) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + d);
  o.connect(g).connect(ac.destination); o.start(at); o.stop(at + d);
}
function sfx(k) {
  if (!S.voice) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const n = ac.currentTime;
    if (k === 'ok') [523, 659, 784, 1047].forEach((f, i) => tone(f, n + i * 0.1, 0.28));
    if (k === 'no') { tone(220, n, 0.25, 'square', 0.07); tone(165, n + 0.2, 0.35, 'square', 0.07); }
    if (k === 'hint') tone(880, n, 0.12);
    if (k === 'grab') { tone(660, n, 0.1, 'triangle'); tone(990, n + 0.08, 0.16, 'triangle'); }
  } catch { /* 소리 없이 진행 */ }
}

// ───────── 상태 ─────────
let view = 'home';
let cur = null;      // 지금 문제
let mk = null;       // 문제 만들기에서 고른 물건
let shared = null;   // 링크로 받은 문제
const used = new Set();
const score = { ok: 0, total: 0, stars: 0, team: [0, 0] };
let turnTimer = null, pending = null;
const panel = $('#panel'), bubbleEl = $('#bubble'), flagEl = $('#teamflag');
const cushion = () => S.game === 'cushion';

function bubble(text, tag) {
  if (!text) { bubbleEl.hidden = true; return; }
  bubbleEl.hidden = false;
  bubbleEl.innerHTML = (tag ? `<small>${esc(tag)}</small>` : '') + esc(text);
  bubbleEl.classList.remove('pop'); void bubbleEl.offsetWidth; bubbleEl.classList.add('pop');
}
function renderScore() {
  const el = $('#score');
  if (cushion()) el.innerHTML = `<b class="t0">${esc(S.teams[0])} ${score.team[0]}</b> : <b class="t1">${score.team[1]} ${esc(S.teams[1])}</b>`;
  else el.textContent = score.total ? `⭐ ${score.stars}  ·  ${score.ok}/${score.total} 문제` : '';
  const vb = $('#voiceBtn');
  vb.setAttribute('aria-pressed', S.voice); vb.textContent = S.voice ? '🔊 소리 켬' : '🔇 소리 끔';
}
function clearTimers() {
  clearInterval(turnTimer); turnTimer = null;
  clearTimeout(pending); pending = null;
}
function go(v) {
  clearTimers();
  view = v;
  render();
}

// ───────── 화면 그리기 ─────────
function render() {
  renderScore();
  flagEl.hidden = true;
  if (view === 'home') return renderHome();
  if (view === 'make') return renderMake();
  if (view === 'play') return renderPlay();
  if (view === 'done') return renderDone();
  if (view === 'shared') return renderShared();
}
const seg = (act, cur, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('')}</div>`;

function renderHome() {
  stage.setTeams(S.teams);
  stage.setCushionMode(cushion());
  stage.setMode('box');
  bubble(cushion() ? '방석을 먼저 잡고 정답을 외쳐요!' : '상자 안에 무엇이 있을까요?', cushion() ? 'MC 유재석' : '');
  const all = S.cats.includes('all');
  const catChips = [['all', '🎁 모두'], ...CATS.map(c => [c.id, `${c.icon} ${c.name}`]), ...(store.custom.length ? [['custom', '⭐ 내가 만든 문제']] : [])]
    .map(([id, l]) => `<button class="chip" data-act="cat" data-v="${id}" aria-pressed="${id === 'all' ? all : !all && S.cats.includes(id)}">${l}</button>`).join(' ');
  const catName = all ? '모든 물건' : S.cats.map(id => id === 'custom' ? '내가 만든 문제' : (CATS.find(c => c.id === id) || {}).name).filter(Boolean).join('·');
  const sum = `${catName} · 특징 ${S.max ? S.max + '개' : '모두'} · ${S.mode === 'say' ? '말하기·쓰기' : '보기 고르기'}`;
  const modeCard = (v, icon, title, desc) => `<button class="mode" data-act="game" data-v="${v}" aria-pressed="${S.game === v}">
      <span class="mi">${icon}</span><span class="mt">${title}</span><span class="md">${desc}</span></button>`;
  panel.innerHTML = `
    <h1>비밀상자 안에<br>무엇이 있을까요?</h1>
    <p class="lead">특징을 하나씩 듣고, 물건의 이름을 말해 보세요.</p>

    <div class="step"><b>1</b> 놀이 방법을 골라요</div>
    <div class="modes">
      ${modeCard('solo', '🙋', '다 함께 맞히기', '특징을 듣고 누구나 답해요')}
      ${modeCard('cushion', '🟡', '방석게임', '방석을 먼저 잡은 팀이 답해요')}
    </div>
    ${cushion() ? `<div class="card tight">
        <div class="row">
          <input class="grow" type="text" id="team0" maxlength="8" value="${esc(S.teams[0])}" aria-label="왼쪽 팀 이름" style="border-color:var(--blue)">
          <span class="vs">VS</span>
          <input class="grow" type="text" id="team1" maxlength="8" value="${esc(S.teams[1])}" aria-label="오른쪽 팀 이름" style="border-color:var(--red)">
        </div>
        <p class="mini" style="margin:8px 0 0">MC 유재석 피규어가 특징을 읽어 줘요. 틀린 팀은 다음 특징까지 쉬어요.
        적게 듣고 맞힐수록 점수가 커요(3·2·1점). 키보드 <kbd>A</kbd> 왼쪽 팀 · <kbd>L</kbd> 오른쪽 팀</p>
      </div>` : ''}

    <div class="step"><b>2</b> 시작해요</div>
    <div class="stack">
      <button class="btn big gold" data-act="start">▶ 게임 시작</button>
      <button class="btn ghost" data-act="make">✏️ 내가 물건 넣기 <span class="sub">문제 내기</span></button>
    </div>

    <details class="card opts" ${S.optOpen ? 'open' : ''} id="opts">
      <summary><span>⚙️ 설정</span><span class="sum">${esc(sum)}</span></summary>
      <div class="label">물건 종류</div>
      <div class="row">${catChips}</div>
      <div class="label">특징 개수 <span class="mini">한 문제에 들려줄 수</span></div>
      ${seg('max', S.max, [[5, '5개'], [7, '7개'], [10, '10개'], [0, '모두']])}
      <div class="label">답하는 방법</div>
      ${seg('mode', S.mode, [['say', '🎤 말하기 · 쓰기'], ['pick', '👆 보기에서 고르기']])}
      ${score.total ? `<div style="margin-top:14px"><button class="btn ghost sm" data-act="reset-score">점수 지우기</button></div>` : ''}
    </details>
    <p class="foot">물건 ${CATALOG.length}가지 · 물건마다 특징 10개 · 직접 만든 문제는 이 기기에만 저장돼요.<br>
    오픈소스 <a href="https://github.com/mrdoob/three.js" target="_blank" rel="noopener">three.js</a>(MIT) ·
    <a href="https://github.com/catdad/canvas-confetti" target="_blank" rel="noopener">canvas-confetti</a>(ISC) ·
    글꼴 Jua, Noto Sans KR(OFL) · <a href="https://github.com/cmhsong/secret-box-game" target="_blank" rel="noopener">소스 코드</a></p>`;
}

// 특징 추가 입력칸 (만들기·놀이·결과 화면에서 함께 쓴다)
function adderHTML(name, open = true) {
  const tpl = [['색깔', '색깔은 ○○색이에요.'], ['모양', '모양은 ○○해요.'], ['크기', '크기는 ○○만 해요.'], ['촉감', '만지면 ○○해요.'], ['쓰임', '○○할 때 써요.'],
    ['장소', '○○에서 볼 수 있어요.'], ['소리', '○○ 소리가 나요.'], ['맛·냄새', '○○한 맛이 나요.'], ['재료', '○○(으)로 만들어요.']];
  return `<div id="adder" ${open ? '' : 'hidden'}>
    <div class="label">특징 추가하기 — 아래 낱말을 누르면 문장 틀이 들어가요</div>
    <div class="row" style="margin-bottom:8px">
      ${tpl.map(([l, t]) => `<button class="chip" data-act="tpl" data-v="${esc(t)}">${l}</button>`).join('')}
      ${name ? `<button class="chip" data-act="auto-len">글자 수</button><button class="chip" data-act="auto-cho">첫소리</button>` : ''}
    </div>
    <div class="row"><input class="grow" type="text" id="newf" maxlength="100" placeholder="예) 만지면 말랑말랑해요." aria-label="새 특징">
      <button class="btn sm" data-act="addf">추가</button></div>
    <div class="mini" id="adderMsg" style="min-height:20px;margin-top:4px"></div>
  </div>`;
}
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
function autoHint(kind, name) {
  const n = name.replace(/\s/g, '');
  if (kind === 'len') return `이름은 ${[...n].length}글자예요.`;
  const code = n.charCodeAt(0) - 0xac00;
  return code >= 0 && code < 11172 ? `이름의 첫 글자는 '${CHO[Math.floor(code / 588)]}' 소리로 시작해요.` : `이름은 '${n[0]}'(으)로 시작해요.`;
}

function renderMake() {
  stage.setCushionMode(false);
  const it = mk && mk.item;
  const tab = it && !it.builtin ? (mk.tab || (it.model.t === 'cat' ? 'cat' : it.model.t === 'parts' ? 'parts' : it.model.t === 'photo' ? 'photo' : 'shape')) : '';
  const edit = tab === 'parts' && it.model.t === 'parts';
  if (it) {
    if (edit) mk.sel = Math.min(Math.max(mk.sel || 0, 0), it.model.p.length - 1);
    stage.setObject(it.model, { edit, sel: mk.sel });
    if (stage.getMode() !== 'preview') stage.setMode('preview');
    stage.setEdit(edit);
    bubble('');
  }
  else { stage.setMode('box'); bubble('어떤 물건을 넣을까요?'); }
  const names = CATALOG.map(c => `<option value="${esc(c.name)}">`).join('');
  let h = `
    <h1>내가 물건 넣기</h1>
    <div class="warn">🙈 문제 내는 사람만 보세요! 맞히는 친구에게는 화면을 보여 주지 않아요.</div>
    <div class="card">
      <div class="label" style="margin-top:0">상자에 넣을 물건 이름</div>
      <div class="row"><input class="grow" type="text" id="mkname" maxlength="20" list="names" placeholder="예) 사과, 우산, 배구공" value="${it ? esc(it.name) : ''}" autocomplete="off">
        <button class="btn" data-act="mk-build">3D로 만들기</button></div>
      <datalist id="names">${names}</datalist>
      ${store.custom.length ? `<div class="label">내가 만든 문제</div><div class="row">${store.custom.map(c => `<button class="chip" data-act="mk-load" data-v="${esc(c.name)}">${esc(c.name)}</button>`).join('')}</div>` : ''}
    </div>`;
  if (it) {
    const need = Math.max(0, 5 - it.f.length);
    h += `<div class="card">
      <h3 style="margin-top:0">① 3차원 모형</h3>`;
    if (it.builtin) h += `<p class="mini">‘${esc(it.name)}’ 모형을 왼쪽에 만들었어요. 끌어서 돌려 볼 수 있어요.</p>`;
    else {
      const simId = it.model.t === 'cat' ? it.model.id : '';
      h += `<p class="mini">‘${esc(it.name)}’${hasJong(it.name) ? '은' : '는'} 준비된 모형이 없어요. 네 가지 방법 중 하나로 만들어요.</p>
        ${seg('mk-tab', tab, [['shape', '🔵 모양 하나 고르기'], ['parts', '🧩 직접 디자인하기'], ['photo', '📷 사진으로 만들기'], ['cat', '📦 닮은 물건 빌리기']])}`;
      if (tab === 'shape') h += `
        <div class="label">모양</div>
        <div class="shapes">${SHAPES.map(s => `<button class="chip" data-act="mk-shape" data-v="${s.id}" aria-pressed="${it.model.t === 'shape' && it.model.s === s.id}">${s.name}</button>`).join('')}</div>
        <div class="label">색깔</div>
        <div class="swatches">${COLORS.map(c => `<button data-act="mk-color" data-v="${c}" style="background:${c}" aria-label="색 ${c}" aria-pressed="${it.model.t === 'shape' && it.model.c === c}"></button>`).join('')}</div>`;
      else if (tab === 'cat') h += `
        <div class="label">닮은 물건을 고르면 그 모형을 그대로 써요</div>
        <select id="mksim"><option value="">— 골라 주세요 —</option>${CATALOG.map(c => `<option value="${c.id}" ${simId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>`;
      else if (tab === 'photo') h += photoHTML(it);
      else h += designerHTML(it);
      h += `
        <div class="label">정답으로 인정할 다른 이름 <span class="mini">쉼표로 나누어 써요</span></div>
        <input type="text" id="mkalias" maxlength="60" value="${esc(it.alias.join(', '))}" placeholder="예) 발리볼">`;
    }
    h += `</div>
    <div class="card">
      <h3 style="margin-top:0">② 특징 ${it.f.length}개 ${need ? `<span class="mini">(${need}개 더 필요해요 · 5개 이상)</span>` : '<span class="mini">✓ 준비됐어요</span>'}</h3>
      <p class="mini">위에서부터 차례로 들려줘요. 어려운 특징을 위에, 쉬운 특징을 아래에 두면 좋아요.</p>
      <ol class="flist">${it.f.map((t, i) => `<li><span class="n">${i + 1}</span><span class="tx">${esc(t)}</span>
        <button class="icon" data-act="f-up" data-i="${i}" aria-label="위로" ${i ? '' : 'disabled'}>▲</button>
        <button class="icon" data-act="f-down" data-i="${i}" aria-label="아래로" ${i < it.f.length - 1 ? '' : 'disabled'}>▼</button>
        <button class="icon del" data-act="f-del" data-i="${i}" aria-label="지우기">✕</button></li>`).join('')}</ol>
      ${adderHTML(it.name)}
      ${it.builtin && store.ov[it.id] ? `<button class="btn ghost sm" data-act="f-reset">기본 특징으로 되돌리기</button>` : ''}
    </div>
    <div class="stack">
      <button class="btn big gold" data-act="mk-start" ${need ? 'disabled' : ''}>🎁 상자에 넣고 시작</button>
      <div class="row">
        <button class="btn ghost sm grow" data-act="mk-link" ${need ? 'disabled' : ''}>🔗 문제 링크 복사</button>
        ${!it.builtin && store.custom.some(c => c.id === it.id) ? `<button class="btn no sm" data-act="mk-del">이 문제 지우기</button>` : ''}
      </div>
      <div class="mini" id="mkMsg"></div>
    </div>`;
  }
  panel.innerHTML = h;
}

// 디자인 도구: 조각을 붙여 3차원 모형을 만든다
const partName = p => (PARTS.find(x => x.id === p.s) || PARTS[0]).name;
const SLIDERS = [
  ['크기', [['w', '너비', 0.1, 3, 0.05], ['h', '높이', 0.1, 3, 0.05], ['d', '두께', 0.1, 3, 0.05]]],
  ['자리', [['x', '왼쪽 ↔ 오른쪽', -1.5, 1.5, 0.05], ['y', '아래 ↔ 위', -1.5, 1.5, 0.05], ['z', '뒤 ↔ 앞', -1.5, 1.5, 0.05]]],
  ['기울기', [['rz', '옆으로 기울이기', -180, 180, 5], ['rx', '앞뒤로 눕히기', -180, 180, 5], ['ry', '빙글 돌리기', -180, 180, 5]]],
];
const fmtVal = (k, v) => (k[0] === 'r' ? `${v}°` : Number(v).toFixed(2));
function designerHTML(it) {
  const ps = it.model.p, sel = mk.sel, p = ps[sel];
  return `
    <div class="dz">
      <div class="dz-h"><b>①</b> 틀 고르기 <span class="mini">비슷한 생김새에서 시작해요 (지금 조각은 바뀌어요)</span></div>
      <div class="row">${TEMPLATES.map(t => `<button class="chip" data-act="pt-tpl" data-v="${t.id}">${t.name}</button>`).join('')}</div>

      <div class="dz-h"><b>②</b> 조각 붙이기 <span class="mini">${ps.length} / ${MAX_PARTS}개</span></div>
      <div class="row">${PARTS.map(s => `<button class="chip add" data-act="pt-add" data-v="${s.id}" ${ps.length >= MAX_PARTS ? 'disabled' : ''}>＋ ${s.name}</button>`).join('')}</div>

      <div class="dz-h"><b>③</b> 조각 다듬기 <span class="mini">고칠 조각을 눌러요 (보라색으로 빛나요)</span></div>
      <div class="row">${ps.map((q, i) => `<button class="chip pchip" data-act="pt-sel" data-v="${i}" aria-pressed="${i === sel}"><i style="background:${q.c}"></i>${i + 1} ${partName(q)}</button>`).join('')}</div>
      <div class="pedit">
        <div class="row" style="justify-content:space-between">
          <b class="pe-t">${sel + 1}번 ${partName(p)}</b>
          <span class="row">
            <button class="btn ghost sm" data-act="pt-scale" data-v="0.9" aria-label="전체 작게">－ 작게</button>
            <button class="btn ghost sm" data-act="pt-scale" data-v="1.1" aria-label="전체 크게">＋ 크게</button>
            <button class="btn ghost sm" data-act="pt-dup" ${ps.length >= MAX_PARTS ? 'disabled' : ''}>복사</button>
            <button class="btn no sm" data-act="pt-del" ${ps.length > 1 ? '' : 'disabled'}>지우기</button>
          </span>
        </div>
        <div class="label">색깔</div>
        <div class="swatches">${COLORS.map(c => `<button data-act="pt-color" data-v="${c}" style="background:${c}" aria-label="색 ${c}" aria-pressed="${p.c === c}"></button>`).join('')}
          <label class="pick" title="다른 색"><input type="color" id="ptcolor" value="${p.c}" aria-label="다른 색 고르기">🎨</label></div>
        ${SLIDERS.map(([g, rows]) => `<div class="label">${g}</div>${rows.map(([k, l, lo, hi, st]) => `<label class="sl"><span>${l}</span>
          <input type="range" data-pk="${k}" min="${lo}" max="${hi}" step="${st}" value="${p[k]}"><output>${fmtVal(k, p[k])}</output></label>`).join('')}`).join('')}
        <button class="btn ghost sm" data-act="pt-reset" style="margin-top:8px">이 조각 처음 모양으로</button>
      </div>
      <p class="mini" style="margin:8px 0 0">왼쪽 화면을 끌면 여러 방향에서 볼 수 있어요. 바닥 눈금 한 칸은 0.5예요. 게임에서는 크기가 알맞게 맞춰져요.</p>
    </div>`;
}
// 사진으로 만들기: 구글에서 무료 사진을 찾아 복사·붙여넣기 하면 3차원 모형이 된다
function photoHTML(it) {
  const has = it.model.t === 'photo', q = encodeURIComponent(it.name);
  return `
    <div class="dz">
      <div class="dz-h"><b>①</b> 무료 사진 찾기</div>
      <a class="btn ghost sm" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&tbs=sur:cl&q=${q}">🔍 구글에서 ‘${esc(it.name)}’ 무료 사진 찾기</a>
      <p class="mini" style="margin:8px 0 0">새 창에 <b>크리에이티브 커먼즈 라이선스</b>(자유 이용) 사진만 나와요. 마음에 드는 사진을 눌러 크게 본 다음,
      <b>마우스 오른쪽 버튼 → 이미지 복사</b>를 하세요. 물건 하나가 <b>하얀 배경</b>에 있는 사진이 가장 잘 나와요.</p>

      <div class="dz-h"><b>②</b> 사진 넣기</div>
      <label class="drop" id="drop"><input type="file" id="photofile" accept="image/*" hidden>
        <span class="big">📋 이 화면에서 <kbd>Ctrl</kbd> + <kbd>V</kbd></span>
        <span>또는 여기를 눌러 파일 고르기 · 사진을 끌어다 놓기</span></label>
      <div class="row" style="margin-top:8px"><button class="btn ghost sm" data-act="ph-paste">📋 복사한 사진 붙여넣기</button>
        <span class="mini" id="phMsg" aria-live="polite"></span></div>
      ${has ? `
      <div class="dz-h"><b>③</b> 다듬기</div>
      <div class="row" style="align-items:flex-start">
        <img class="thumb" src="${it.model.img}" alt="넣은 사진">
        <div class="grow">
          ${mk.raw ? `<div class="label" style="margin-top:0">배경</div>${seg('ph-cut', it.model.cut ? 1 : 0, [[1, '✂️ 배경 지우기'], [0, '🖼️ 그대로 두기']])}` : ''}
          <div class="label">모양</div>
          ${seg('ph-form', it.model.form || 'stand', PHOTO_FORMS)}
        </div>
      </div>` : ''}
      <p class="mini" style="margin:10px 0 0">사진은 작게 줄여서 이 기기에만 저장해요. 사진으로 만든 문제는 링크로 보낼 수 없어요.
      직접 찍은 사진도 넣을 수 있어요. 사람 얼굴이 나온 사진이나 사용이 허락되지 않은 사진은 쓰지 마세요.</p>
    </div>`;
}
const loadImage = blob => new Promise((ok, no) => { const u = URL.createObjectURL(blob), im = new Image(); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error('image')); }; im.src = u; });
// 가장자리와 이어진 배경색을 투명하게 만들고, 남은 부분만 잘라 낸다
function removeBg(src) {
  const w = src.width, h = src.height, c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.drawImage(src, 0, 0);
  const im = x.getImageData(0, 0, w, h), d = im.data;
  const corners = [0, w - 1, (h - 1) * w, h * w - 1].map(i => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2], d[i * 4 + 3]]);
  const ref = [0, 1, 2].map(k => corners.reduce((a, p) => a + p[k], 0) / 4);
  const near = i => d[i * 4 + 3] < 20 || Math.abs(d[i * 4] - ref[0]) + Math.abs(d[i * 4 + 1] - ref[1]) + Math.abs(d[i * 4 + 2] - ref[2]) < 84;
  const seen = new Uint8Array(w * h), stack = [];
  const push = i => { if (!seen[i] && near(i)) { seen[i] = 1; stack.push(i); } };
  for (let i = 0; i < w; i++) { push(i); push((h - 1) * w + i); }
  for (let j = 0; j < h; j++) { push(j * w); push(j * w + w - 1); }
  let removed = 0;
  while (stack.length) {
    const i = stack.pop(), px = i % w, py = (i - px) / w;
    d[i * 4 + 3] = 0; removed++;
    if (px > 0) push(i - 1); if (px < w - 1) push(i + 1); if (py > 0) push(i - w); if (py < h - 1) push(i + w);
  }
  if (removed < w * h * 0.04 || removed > w * h * 0.97) return null;   // 지울 배경이 없거나 다 지워지면 그대로 둔다
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 0) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  x.putImageData(im, 0, 0);
  const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
  o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return o;
}
async function usePhoto(blob) {
  const msg = $('#phMsg');
  try {
    if (!blob || !/^image\//.test(blob.type)) throw new Error('type');
    const im = await loadImage(blob), k = Math.min(1, 320 / Math.max(im.naturalWidth, im.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    mk.raw = c;
    applyPhoto(true);
  } catch { if (msg) msg.textContent = '사진을 읽지 못했어요. 다른 사진으로 해 보세요.'; }
}
function applyPhoto(wantCut) {
  const it = mk.item, prev = it.model.t === 'photo' ? it.model : {};
  const cutC = wantCut ? removeBg(mk.raw) : null, c = cutC || mk.raw;
  const img = c.toDataURL(cutC ? 'image/webp' : 'image/jpeg', 0.85);
  it.model = { t: 'photo', img, a: Math.round(c.width / c.height * 100) / 100, form: prev.form || 'stand', cut: !!cutC };
  mk.tab = 'photo';
  const ok = (persist(it), save());
  keepScroll();
  const msg = $('#phMsg');
  if (msg) msg.textContent = !ok ? '저장 공간이 부족해 이 기기에 저장하지 못했어요. 지금 바로 게임은 할 수 있어요.' : wantCut && !cutC ? '배경을 구분하기 어려워 사진을 그대로 썼어요.' : '사진을 넣었어요!';
}

function partsChanged() { persist(mk.item); keepScroll(); }

function renderPlay() {
  const c = cur;
  const ansHTML = S.mode === 'pick'
    ? `<div class="choices">${c.choices.map(n => `<button class="btn ghost ansctl" data-act="choose" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>`
    : `<div class="row">
        <button class="btn mic ansctl" data-act="mic" id="micBtn" aria-label="말로 답하기">🎤 말하기</button>
        <input class="grow ansctl" type="text" id="ans" maxlength="30" placeholder="물건 이름을 써요" autocomplete="off" aria-label="정답">
        <button class="btn ansctl" data-act="submit">확인</button></div>`;
  panel.innerHTML = `
    <div class="step"><b>1</b> 특징을 들어요</div>
    <div class="prog" id="prog"></div>
    <ul class="hints" id="hints"></ul>
    <div class="row" style="margin-bottom:10px">
      <button class="btn gold grow" data-act="hint" id="hintBtn">💡 다음 특징 듣기</button>
      <button class="btn ghost" data-act="adder-toggle">＋ 특징 추가</button>
    </div>
    <div class="card" id="adderCard" hidden>${adderHTML('')}</div>
    ${cushion() ? `<div class="step"><b>2</b> 방석을 먼저 잡은 팀이 답해요</div>
      <div class="buzz">
        <button class="btn t0" data-act="grab" data-v="0" id="buzz0">🟡 ${esc(S.teams[0])} 방석!<small>키보드 A</small></button>
        <button class="btn t1" data-act="grab" data-v="1" id="buzz1">🟡 ${esc(S.teams[1])} 방석!<small>키보드 L</small></button>
      </div>
      <div class="timer" id="timer" hidden><i></i></div>` : '<div class="step"><b>2</b> 무엇일까요? 이름을 말해요</div>'}
    ${ansHTML}
    <div class="fb" id="fb" aria-live="polite"></div>
    <div class="teacher">
      <span class="mini">선생님 버튼 · 말로 답했을 때</span>
      <div class="row">
        <button class="btn ok sm" data-act="t-ok">⭕ 맞았어요</button>
        <button class="btn no sm" data-act="t-no">❌ 틀렸어요</button>
        <button class="btn ghost sm" data-act="reveal">👀 정답 보기</button>
      </div>
    </div>`;
  updateHints();
  updateTurn();
}
function updateHints(fresh) {
  const c = cur;
  $('#prog').innerHTML = c.feats.map((_, i) => `<i class="${i < c.shown ? 'on' : ''}"></i>`).join('') + `<span>특징 ${c.shown} / ${c.feats.length}</span>`;
  const ul = $('#hints');
  ul.innerHTML = c.feats.slice(0, c.shown).map((t, i) => `<li class="${fresh && i === c.shown - 1 ? 'new' : ''}"><span class="n">${i + 1}</span><span class="tx">${esc(t)}</span>
    <button class="say" data-act="resay" data-i="${i}" aria-label="${i + 1}번 특징 다시 듣기">🔊</button></li>`).join('');
  if (fresh && ul.lastElementChild) ul.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function updateTurn() {
  if (view !== 'play') return;
  const c = cur, more = c.shown < c.feats.length;
  const hb = $('#hintBtn');
  hb.disabled = !more || (cushion() && c.turn != null);
  hb.textContent = more ? (c.shown ? '💡 다음 특징 듣기' : '💡 첫 번째 특징 듣기') : '특징을 모두 들었어요';
  const locked = cushion() && c.turn == null;
  panel.querySelectorAll('.ansctl').forEach(e => { e.disabled = locked; });
  if (cushion()) {
    [0, 1].forEach(t => { const b = $('#buzz' + t); b.disabled = c.turn != null || c.locked[t] || !c.shown; if (c.locked[t]) b.firstChild.textContent = `💤 ${S.teams[t]} 쉬어요`; else b.firstChild.textContent = `🟡 ${S.teams[t]} 방석!`; });
    flagEl.hidden = c.turn == null;
    if (c.turn != null) { flagEl.className = 'teamflag t' + c.turn; flagEl.textContent = `${S.teams[c.turn]} 차례!`; }
    $('#timer').hidden = c.turn == null;
  }
}
function fb(msg, cls = '') {
  const e = $('#fb'); if (!e) return;
  e.className = 'fb ' + cls; e.textContent = msg;
}

function renderDone() {
  const c = cur, r = c.result, it = c.item;
  let lead;
  if (!r.ok) lead = '정답은…';
  else if (cushion()) lead = `🎉 ${esc(S.teams[r.team])} 정답! +${r.pts}점`;
  else lead = `🎉 특징 ${c.shown}개를 듣고 맞혔어요!`;
  panel.innerHTML = `
    <p class="center lead" style="margin-bottom:0">${lead}</p>
    <div class="answer">${esc(it.name)}</div>
    ${r.ok && !cushion() ? `<div class="stars" aria-label="별 ${r.pts}개">${'⭐'.repeat(r.pts)}${'☆'.repeat(3 - r.pts)}</div>` : ''}
    <p class="center mini">3차원 ${esc(josa(it.name, '을', '를'))} 끌어서 돌려 보세요.</p>
    <div class="stack" style="margin:12px 0">
      <button class="btn big gold" data-act="next">${c.from === 'make' ? '✏️ 다른 물건 넣기' : '다음 문제 ▶'}</button>
      <button class="btn ghost" data-act="home">처음으로</button>
    </div>
    <div class="card">
      <h3 style="margin-top:0">${esc(it.name)}의 특징 ${it.f.length}개</h3>
      <ol class="flist">${it.f.map((t, i) => `<li><span class="n">${i + 1}</span><span class="tx">${esc(t)}</span>
        <button class="icon" data-act="resay-all" data-i="${i}" aria-label="듣기">🔊</button></li>`).join('')}</ol>
      ${c.from === 'shared' ? '' : adderHTML(it.name)}
    </div>`;
}

function renderShared() {
  stage.setCushionMode(false); stage.setMode('box');
  bubble('비밀상자가 도착했어요!');
  panel.innerHTML = `
    <h1>🎁 비밀상자가 도착했어요!</h1>
    <p class="lead">누군가 상자에 물건을 넣어 보냈어요. 특징 ${shared.f.length}개를 듣고 무엇인지 맞혀 보세요.</p>
    <div class="stack">
      <button class="btn big gold" data-act="shared-start">상자 열어 보기 ▶</button>
      <button class="btn ghost" data-act="home">다른 문제 풀기</button>
    </div>`;
}

// ───────── 놀이 ─────────
function randomItem() {
  const all = S.cats.includes('all');
  let pool = CATALOG.filter(c => all || S.cats.includes(c.cat)).map(catItem);
  if (all || S.cats.includes('custom')) pool = pool.concat(store.custom.filter(c => c.f.length >= 5).map(customItem));
  if (!pool.length) pool = CATALOG.map(catItem);
  let fresh = pool.filter(i => !used.has(i.id));
  if (!fresh.length) { pool.forEach(i => used.delete(i.id)); fresh = pool; }
  return fresh[Math.floor(Math.random() * fresh.length)];
}
function makeChoices(item) {
  const same = CATALOG.filter(c => c.cat === item.cat && c.id !== item.id).map(c => c.name);
  const rest = CATALOG.filter(c => c.cat !== item.cat && c.id !== item.id).map(c => c.name);
  const others = shuffle(same).concat(shuffle(rest)).filter(n => norm(n) !== norm(item.name)).slice(0, 3);
  return shuffle([item.name, ...others]);
}
function startPlay(item, from) {
  clearTimers();
  used.add(item.id);
  cur = { item, from, feats: pickFeats(item.f, S.max), shown: 0, done: false, tries: 0, turn: null, locked: [false, false], choices: makeChoices(item), result: null };
  stage.setTeams(S.teams);
  stage.setCushionMode(cushion());
  stage.setObject(item.model);
  stage.setMode('box');
  view = 'play';
  render();
  bubble('잘 들어 보세요!', cushion() ? 'MC 유재석' : '');
  later(nextHint, 700);
}
function later(fn, ms) {
  const c = cur;
  clearTimeout(pending);
  pending = setTimeout(() => { pending = null; if (cur === c && !c.done && view === 'play') fn(); }, ms);
}
function sayHint(i) {
  const tx = cur.feats[i];
  bubble(tx, cushion() ? `MC 유재석 · 특징 ${i + 1}` : `특징 ${i + 1}`);
  speak(tx);
  stage.hop();
}
function nextHint() {
  const c = cur;
  if (!c || c.done || c.shown >= c.feats.length || (cushion() && c.turn != null)) return;
  c.shown++;
  c.locked = [false, false];
  updateHints(true);
  updateTurn();
  sfx('hint');
  sayHint(c.shown - 1);
  fb(cushion() ? '아는 팀은 방석을 잡아요!' : '');
}
function isRight(ans) {
  const raw = norm(ans), a = raw.replace(/(입니다|이에요|예요|이요|이다|요)$/, '');
  return [cur.item.name, ...cur.item.alias].map(norm).filter(Boolean)
    .some(n => raw === n || a === n || (n.length >= 2 && a.includes(n)));
}
function submit(ans) {
  const c = cur;
  if (!c || c.done) return;
  if (cushion() && c.turn == null) return fb('방석을 먼저 잡아요!', 'no');
  if (!norm(ans)) return fb('이름을 말하거나 써 주세요.');
  isRight(ans) ? finish(true) : wrong(ans);
}
function wrong(ans) {
  const c = cur;
  if (!c || c.done) return;
  c.tries++;
  stage.shake(); sfx('no');
  const more = c.shown < c.feats.length;
  const said = ans ? `‘${ans}’ — ` : '';
  if (!cushion()) {
    fb(said + (more ? '아쉬워요! 특징을 하나 더 들어 봐요.' : '아쉬워요! 다시 생각해 봐요.'), 'no');
    speak('아쉬워요. 다시 생각해 봐요.');
    const i = $('#ans'); if (i) { i.value = ''; }
    if (more) later(nextHint, 2200);
    return;
  }
  const tm = c.turn;
  if (tm == null) return;
  c.locked[tm] = true;
  endTurn();
  const other = 1 - tm;
  if (!c.locked[other]) {
    fb(`${said}땡! ${josa(S.teams[tm], '은', '는')} 쉬어요. ${S.teams[other]}에게 기회!`, 'no');
    speak(`땡! ${S.teams[other]}에게 기회가 있어요.`);
  } else if (more) {
    fb(`${said}두 팀 모두 땡! 다음 특징을 들어요.`, 'no');
    speak('땡! 다음 특징을 들어 보세요.');
    later(nextHint, 2400);
  } else {
    fb('두 팀 모두 땡! 정답을 알려 줄게요.', 'no');
    later(() => finish(false), 1500);
  }
}
function endTurn() {
  clearInterval(turnTimer); turnTimer = null;
  cur.turn = null;
  stage.cushionHome();
  const i = $('#ans'); if (i) i.value = '';
  updateTurn();
}
function grab(team) {
  const c = cur;
  if (view !== 'play' || !cushion() || !c || c.done || c.turn != null || c.locked[team] || !c.shown) return;
  clearTimeout(pending); pending = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  c.turn = team;
  stage.cushionGrab(team); sfx('grab');
  fb(`${S.teams[team]}! 정답을 말해요.`, 'ok');
  updateTurn();
  const bar = $('#timer i'), total = 15000, t0 = performance.now();
  bar.style.width = '100%';
  turnTimer = setInterval(() => {
    const left = 1 - (performance.now() - t0) / total;
    bar.style.width = Math.max(0, left * 100) + '%';
    if (left <= 0) { fb('시간이 다 됐어요!', 'no'); wrong(''); }
  }, 100);
  const i = $('#ans'); if (i && matchMedia('(pointer:fine)').matches) i.focus();
}
function finish(ok) {
  const c = cur;
  if (!c || c.done) return;
  const team = c.turn;
  clearTimers();
  c.done = true;
  const pts = c.shown <= 3 ? 3 : c.shown <= 6 ? 2 : 1;
  score.total++;
  if (ok) { if (cushion()) score.team[team] += pts; else { score.ok++; score.stars += pts; } }
  c.result = { ok, pts, team };
  stage.setMode('open');
  bubble('');
  if (ok) {
    sfx('ok'); stage.cheer();
    if (window.confetti) {
      window.confetti({ particleCount: 140, spread: 90, origin: { y: 0.55 } });
      setTimeout(() => window.confetti({ particleCount: 80, spread: 120, origin: { y: 0.4 } }), 500);
    }
    speak(cushion() ? `정답! ${c.item.name}. ${S.teams[team]} ${pts}점!` : `정답! ${c.item.name}.`);
  } else speak(`정답은 ${c.item.name}.`);
  view = 'done';
  render();
  panel.scrollTop = 0;
}

// 말로 답하기 (음성 인식)
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
function listen() {
  if (!SR) return fb('이 브라우저는 말하기를 쓸 수 없어요. 글자로 써 주세요. (크롬·엣지 추천)', 'no');
  if (rec) { rec.stop(); return; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const c = cur, btn = $('#micBtn');
  rec = new SR();
  rec.lang = 'ko-KR'; rec.maxAlternatives = 5; rec.interimResults = false;
  rec.onresult = e => {
    if (cur !== c || c.done) return;
    const alts = Array.from(e.results[0]).map(a => a.transcript.trim());
    const hit = alts.find(a => isRight(a)) || alts[0];
    const i = $('#ans'); if (i) i.value = hit;
    submit(hit);
  };
  rec.onerror = e => { if (cur === c) fb(e.error === 'not-allowed' ? '마이크를 쓸 수 있게 허락해 주세요.' : '잘 못 들었어요. 다시 말해 주세요.', 'no'); };
  rec.onend = () => { rec = null; if (btn) { btn.classList.remove('on'); btn.textContent = '🎤 말하기'; } };
  try { rec.start(); btn.classList.add('on'); btn.textContent = '👂 듣는 중…'; fb('물건 이름을 크게 말해요!'); } catch { rec = null; }
}

// ───────── 특징 추가 ─────────
function addFeature() {
  const inp = $('#newf'), msg = $('#adderMsg');
  const text = inp.value.trim().replace(/\s+/g, ' ');
  const item = view === 'make' ? mk.item : cur.item;
  if (!text) { msg.textContent = '특징을 써 주세요.'; return; }
  if (text.includes('○')) { msg.textContent = '○○ 자리를 알맞은 말로 바꿔 주세요.'; return; }
  const nm = norm(item.name);
  if (nm.length >= 2 && norm(text).includes(nm)) { msg.textContent = '특징에 물건 이름이 들어 있어요. 이름은 빼고 써 주세요.'; return; }
  if (item.f.includes(text)) { msg.textContent = '이미 있는 특징이에요.'; return; }
  if (item.f.length >= 30) { msg.textContent = '특징은 30개까지 넣을 수 있어요.'; return; }
  item.f.push(text);
  persist(item);
  if (view === 'play') {
    // 방금 넣은 특징을 바로 다음 차례로 들려준다
    cur.feats.splice(cur.shown, 0, text);
    inp.value = ''; msg.textContent = '추가했어요!';
    clearTimeout(pending); pending = null;
    if (cushion() && cur.turn != null) { updateHints(); updateTurn(); } else nextHint();
  } else {
    const top = panel.scrollTop;
    render();
    panel.scrollTop = top;
    const n = $('#newf'); if (n) n.focus();
  }
}

// ───────── 문제 만들기 ─────────
function mkBuild(name) {
  name = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 20);
  if (!name) { const i = $('#mkname'); if (i) i.focus(); return; }
  const found = findByName(name);
  mk = { item: found || { id: 'u' + Date.now().toString(36), name, alias: [], cat: 'custom', model: { t: 'shape', s: 'sphere', c: '#fb8c00' }, f: [] } };
  render();
}
const b64e = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
function shareLink(item) {
  return location.origin + location.pathname + '#q=' + b64e(JSON.stringify({ n: item.name, a: item.alias, m: item.model, f: item.f }));
}
function readShared() {
  const m = location.hash.match(/^#q=([\w-]+)$/);
  if (!m) return null;
  try {
    const d = JSON.parse(b64d(m[1]));
    const str = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
    const name = str(d.n, 20);
    const f = (Array.isArray(d.f) ? d.f : []).map(x => str(x, 100)).filter(Boolean).slice(0, 30);
    if (!name || !f.length) return null;
    const mm = d.m || {};
    const model = mm.t === 'parts' && cleanParts(mm.p).length ? { t: 'parts', p: cleanParts(mm.p) } : mm.t === 'cat' && hasModel(mm.id) ? { t: 'cat', id: mm.id }
      : { t: 'shape', s: SHAPES.some(s => s.id === mm.s) ? mm.s : 'sphere', c: /^#[0-9a-f]{6}$/i.test(mm.c || '') ? mm.c : '#fb8c00' };
    return { id: 'shared', name, alias: (Array.isArray(d.a) ? d.a : []).map(x => str(x, 20)).filter(Boolean).slice(0, 10), cat: 'shared', model, f };
  } catch { return null; }
}

// ───────── 입력 처리 ─────────
const ACT = {
  home() { mk = null; go('home'); },
  voice() { S.voice = !S.voice; save(); if (!S.voice && 'speechSynthesis' in window) speechSynthesis.cancel(); renderScore(); },
  start() { startPlay(randomItem(), 'random'); },
  make() { mk = null; go('make'); },
  game(v) { S.game = v; save(); render(); },
  max(v) { S.max = +v; save(); render(); },
  mode(v) { S.mode = v; save(); render(); },
  cat(v) {
    if (v === 'all') S.cats = ['all'];
    else {
      let c = S.cats.filter(x => x !== 'all');
      c = c.includes(v) ? c.filter(x => x !== v) : c.concat(v);
      S.cats = c.length ? c : ['all'];
    }
    save(); render();
  },
  'reset-score'() { score.ok = score.total = score.stars = 0; score.team = [0, 0]; render(); },
  hint() { clearTimeout(pending); pending = null; nextHint(); },
  resay(_, el) { sayHint(+el.dataset.i); },
  'resay-all'(_, el) { speak(cur.item.f[+el.dataset.i]); },
  'adder-toggle'() { const c = $('#adderCard'); c.hidden = !c.hidden; if (!c.hidden) $('#newf').focus(); },
  tpl(v) { const i = $('#newf'); i.value = v; i.focus(); const p = v.indexOf('○○'); if (p >= 0) i.setSelectionRange(p, p + 2); },
  'auto-len'() { $('#newf').value = autoHint('len', (view === 'make' ? mk.item : cur.item).name); $('#newf').focus(); },
  'auto-cho'() { $('#newf').value = autoHint('cho', (view === 'make' ? mk.item : cur.item).name); $('#newf').focus(); },
  addf() { addFeature(); },
  grab(v) { grab(+v); },
  mic() { listen(); },
  submit() { submit($('#ans').value); },
  choose(v) { submit(v); },
  't-ok'() { if (cushion() && cur.turn == null) return fb('어느 팀이 맞혔나요? 먼저 그 팀의 방석 버튼을 눌러 주세요.', 'no'); finish(true); },
  't-no'() { if (cushion() && cur.turn == null) return fb('방석을 잡은 팀이 없어요.', 'no'); wrong(''); },
  reveal() { cur.turn = null; finish(false); },
  next() { cur.from === 'make' ? (mk = null, go('make')) : startPlay(randomItem(), 'random'); },
  'shared-start'() { startPlay({ ...shared, f: shared.f.slice() }, 'shared'); },
  'mk-build'() { mkBuild($('#mkname').value); },
  'mk-load'(v) { mkBuild(v); },
  async 'ph-paste'() {
    const msg = $('#phMsg');
    try {
      const items = await navigator.clipboard.read();
      for (const it of items) { const t = it.types.find(t => t.startsWith('image/')); if (t) return usePhoto(await it.getType(t)); }
      msg.textContent = '복사된 사진이 없어요. 사진에서 오른쪽 버튼 → 이미지 복사를 해 주세요.';
    } catch { msg.textContent = '여기서는 버튼으로 붙여넣을 수 없어요. Ctrl+V를 눌러 주세요.'; }
  },
  'ph-cut'(v) { if (mk.raw) applyPhoto(v === '1'); },
  'ph-form'(v) { const it = mk.item; if (it.model.t !== 'photo') return; it.model.form = v; persist(it); keepScroll(); },
  'mk-tab'(v) {
    const it = mk.item;
    mk.tab = v;
    if (v === 'parts' && it.model.t !== 'parts') { it.model = { t: 'parts', p: cleanParts(TEMPLATES[0].p) }; mk.sel = 0; persistIfSaved(it); }
    if (v === 'shape' && it.model.t !== 'shape') { it.model = { t: 'shape', s: 'sphere', c: '#fb8c00' }; persistIfSaved(it); }
    keepScroll();
  },
  'pt-tpl'(v) { const t = TEMPLATES.find(t => t.id === v); if (!t) return; mk.item.model = { t: 'parts', p: cleanParts(t.p) }; mk.sel = 0; partsChanged(); },
  'pt-add'(v) {
    const ps = mk.item.model.p; if (ps.length >= MAX_PARTS) return;
    ps.push(cleanPart({ s: v, c: ps[mk.sel] ? ps[mk.sel].c : '#fb8c00' })); mk.sel = ps.length - 1; partsChanged();
  },
  'pt-sel'(v) { mk.sel = +v; keepScroll(); },
  'pt-dup'() { const ps = mk.item.model.p; if (ps.length >= MAX_PARTS) return; ps.push(cleanPart({ ...ps[mk.sel], x: ps[mk.sel].x + 0.3 })); mk.sel = ps.length - 1; partsChanged(); },
  'pt-del'() { const ps = mk.item.model.p; if (ps.length <= 1) return; ps.splice(mk.sel, 1); mk.sel = Math.max(0, mk.sel - 1); partsChanged(); },
  'pt-color'(v) { mk.item.model.p[mk.sel].c = v; partsChanged(); },
  'pt-scale'(v) { const ps = mk.item.model.p, p = ps[mk.sel]; ps[mk.sel] = cleanPart({ ...p, w: p.w * v, h: p.h * v, d: p.d * v }); partsChanged(); },
  'pt-reset'() { const ps = mk.item.model.p, p = ps[mk.sel]; ps[mk.sel] = cleanPart({ s: p.s, c: p.c }); partsChanged(); },
  'mk-shape'(v) { const it = mk.item; it.model = { t: 'shape', s: v, c: it.model.c || '#fb8c00' }; persistIfSaved(it); render(); },
  'mk-color'(v) { const it = mk.item; it.model = { t: 'shape', s: it.model.s || 'sphere', c: v }; persistIfSaved(it); render(); },
  'f-up'(_, el) { const f = mk.item.f, i = +el.dataset.i; [f[i - 1], f[i]] = [f[i], f[i - 1]]; persist(mk.item); keepScroll(); },
  'f-down'(_, el) { const f = mk.item.f, i = +el.dataset.i; [f[i + 1], f[i]] = [f[i], f[i + 1]]; persist(mk.item); keepScroll(); },
  'f-del'(_, el) { mk.item.f.splice(+el.dataset.i, 1); persist(mk.item); keepScroll(); },
  'f-reset'() { delete store.ov[mk.item.id]; save(); mkBuild(mk.item.name); },
  'mk-start'() { persist(mk.item); const it = mk.item; startPlay({ ...it, f: it.f.slice() }, 'make'); },
  'mk-del'() { store.custom = store.custom.filter(c => c.id !== mk.item.id); save(); mk = null; render(); },
  async 'mk-link'() {
    const msg = $('#mkMsg');
    if (mk.item.model.t === 'photo') { msg.textContent = '사진으로 만든 모형은 링크로 보낼 수 없어요. 이 기기에서 바로 게임을 시작해 주세요.'; return; }
    const url = shareLink(mk.item);
    try { await navigator.clipboard.writeText(url); msg.textContent = '링크를 복사했어요. 친구에게 보내면 이 문제를 바로 풀 수 있어요.'; }
    catch { msg.innerHTML = `아래 주소를 복사해 보내세요.<br><input type="text" readonly value="${esc(url)}" onfocus="this.select()">`; }
  },
};
function persistIfSaved(it) { if (it.f.length || store.custom.some(c => c.id === it.id)) persist(it); }
function keepScroll() { const top = panel.scrollTop; render(); panel.scrollTop = top; }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = ACT[el.dataset.act];
  if (fn) fn(el.dataset.v, el);
});
document.addEventListener('toggle', e => { if (e.target.id === 'opts') { S.optOpen = e.target.open; save(); } }, true);
const photoTabOpen = () => view === 'make' && mk && mk.item && !mk.item.builtin && !!$('#drop');
document.addEventListener('paste', e => {
  if (!photoTabOpen()) return;
  const f = Array.from((e.clipboardData && e.clipboardData.files) || []).find(f => f.type.startsWith('image/'));
  if (f) { e.preventDefault(); usePhoto(f); }
});
document.addEventListener('dragover', e => { if (photoTabOpen()) e.preventDefault(); });
document.addEventListener('drop', e => {
  if (!photoTabOpen()) return;
  e.preventDefault();
  const f = Array.from((e.dataTransfer && e.dataTransfer.files) || []).find(f => f.type.startsWith('image/'));
  if (f) usePhoto(f); else { const m = $('#phMsg'); if (m) m.textContent = '사진 파일을 놓아 주세요. 안 되면 이미지 복사 → Ctrl+V 로 해 보세요.'; }
});
document.addEventListener('input', e => {
  const t = e.target, k = t.dataset && t.dataset.pk;
  if (!mk || !mk.item || mk.item.model.t !== 'parts') return;
  const p = mk.item.model.p[mk.sel];
  if (k) { p[k] = +t.value; t.nextElementSibling.textContent = fmtVal(k, p[k]); }
  else if (t.id === 'ptcolor') p.c = t.value;
  else return;
  stage.setObject(mk.item.model, { edit: true, sel: mk.sel });
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'photofile') { if (t.files && t.files[0]) usePhoto(t.files[0]); return; }
  if (mk && mk.item && ((t.dataset && t.dataset.pk) || t.id === 'ptcolor')) { persistIfSaved(mk.item); if (t.id === 'ptcolor') keepScroll(); return; }
  if (t.id === 'team0' || t.id === 'team1') { S.teams[+t.id.slice(4)] = t.value.trim().slice(0, 8) || (t.id === 'team0' ? '청팀' : '홍팀'); save(); renderScore(); stage.setTeams(S.teams); }
  if (t.id === 'mksim' && mk) { const it = mk.item; it.model = t.value ? { t: 'cat', id: t.value } : { t: 'shape', s: 'sphere', c: '#fb8c00' }; mk.tab = 'cat'; persistIfSaved(it); keepScroll(); }
  if (t.id === 'mkalias' && mk) { mk.item.alias = t.value.split(/[,，、]/).map(s => s.trim()).filter(Boolean).slice(0, 10); persistIfSaved(mk.item); }
});
document.addEventListener('keydown', e => {
  const t = e.target, typing = t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA';
  if (e.key === 'Enter' && !e.isComposing && typing) {
    if (t.id === 'ans') { e.preventDefault(); submit(t.value); }
    if (t.id === 'newf') { e.preventDefault(); addFeature(); }
    if (t.id === 'mkname') { e.preventDefault(); mkBuild(t.value); }
    return;
  }
  if (typing || e.ctrlKey || e.metaKey || e.altKey || view !== 'play') return;
  if (e.code === 'KeyA') { e.preventDefault(); grab(0); }
  else if (e.code === 'KeyL') { e.preventDefault(); grab(1); }
  else if (e.code === 'KeyN') { e.preventDefault(); ACT.hint(); }
});

// ───────── 시작 ─────────
stage.init($('#c'), $('#stage'));
shared = readShared();
view = shared ? 'shared' : 'home';
render();
window.addEventListener('hashchange', () => { const s = readShared(); if (s) { shared = s; go('shared'); } });
