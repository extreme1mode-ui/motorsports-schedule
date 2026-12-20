import { m4, clamp } from './glx.js';
import { rayFrom } from './camera.js';
import { computeEnv } from './env.js';
import { sunPos, sunsetMin } from './sun.js';

const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.round(m) % 60).padStart(2, '0');
const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const LAT = 1.2914, LON = 103.864;

export function initUI(api) {
  const { meta, cam, state, VENUE, R } = api;
  const standIds = Object.keys(meta.stands);
  const stands = standIds.map((id, i) => {
    const s = meta.stands[id], sp = VENUE.spotOfStand[id];
    return { id, i, ...s, zone: sp ? sp.zone : null, desc: sp ? sp.desc : '', turnsNear: null };
  });
  // nearest corner number for each stand (from the track distance of its closest point)
  const turnS = meta.turns.map(t => [t.n, t.s]);
  for (const s of stands) {
    let best = null, bd = 1e9;
    for (const [n, ts] of turnS) { let d = Math.abs(ts - s.ts); d = Math.min(d, meta.trackLen - d); if (d < bd) { bd = d; best = n; } }
    s.turn = bd < 160 ? best : null;
    // otherwise: the two corners it sits between
    const sorted = turnS.slice().sort((a, b) => a[1] - b[1]);
    const nx = sorted.find(t => t[1] > s.ts) || sorted[0], pv = sorted.slice().reverse().find(t => t[1] <= s.ts) || sorted[sorted.length - 1];
    s.where = s.turn ? `${s.turn}번 코너 근처` : `${pv[0]}번과 ${nx[0]}번 코너 사이`;
  }
  const sessions = VENUE.sessions.map(r => ({ day: r[0], a: toMin(r[1]), b: toMin(r[2]), series: r[3], ko: r[5], note: r[6] }));
  const [y0, mo0, d0] = VENUE.day0;
  const sunset = [0, 1, 2].map(d => sunsetMin(y0, mo0 + 1, d0 + d, VENUE.tz, LAT, LON));

  // ── stand list ──
  const list = $('standlist'); const rows = {};
  $('standcount').textContent = String(stands.length);
  const order = stands.slice().sort((a, b) => (a.zone || 9) - (b.zone || 9) || a.ts - b.ts);
  for (const s of order) {
    const li = el('li'); li.dataset.id = s.id;
    const b = el('button', 'srow'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
    const l = el('span'); l.append(el('b', null, s.name), el('small', null, s.where));
    b.append(l); if (s.zone) b.append(el('span', 'zb', 'Zone ' + s.zone));
    const body = el('div', 'sbody');
    if (s.desc) body.append(el('p', null, s.desc));
    const facts = el('div', 'sfacts');
    facts.innerHTML = `<span>길이 <b>${Math.round(s.len)}m</b></span><span>트랙까지 <b>${Math.round(s.td)}m</b></span>`;
    body.append(facts);
    const go = el('button', 'btn', '자리에서 보기'); go.type = 'button';
    go.addEventListener('click', () => enterSeat(s.id));
    body.append(go);
    b.addEventListener('click', () => select(state.sel === s.id ? null : s.id, true));
    li.append(b, body); list.append(li); rows[s.id] = { li, b };
  }
  function syncList() {
    for (const s of stands) {
      const r = rows[s.id]; const on = state.sel === s.id;
      r.li.classList.toggle('on', on); r.b.setAttribute('aria-expanded', on ? 'true' : 'false');
      r.li.hidden = !!(state.zone && s.zone !== state.zone);
    }
  }
  function select(id, fly) {
    state.sel = id; syncList(); markDirty();
    if (!id) return;
    const s = meta.stands[id];
    rows[id].li.scrollIntoView({ block: 'nearest', behavior: state.reduce ? 'auto' : 'smooth' });
    if (fly) {
      const vx = s.look[0] - s.c[0], vz = s.look[1] - s.c[1];
      const span = Math.max(s.len, 60);
      cam.flyTo({ tx: (s.c[0] + s.look[0]) / 2, tz: (s.c[1] + s.look[1]) / 2, dist: clamp(span * 3.0, 220, 520), yaw: Math.atan2(vx, vz) + 0.5, pitch: 0.52 }, 1.5);
    }
  }
  $('zoneseg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.zone = b.dataset.z ? +b.dataset.z : null;
    for (const x of $('zoneseg').children) x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    if (state.sel && state.zone && stands.find(s => s.id === state.sel).zone !== state.zone) state.sel = null;
    syncList(); markDirty();
  });

  // ── seat view ──
  // the eye sits in a real seat of that row: the nearest one to the middle of the stand
  function seatEye(id, row) {
    const st = meta.stands[id], r = st.rows[row], sn = api.crowd.seatNear(id, r[0], r[2]);
    if (!sn) return r;
    // open looking up the track, but never more than 26 degrees away from straight ahead
    const e = sn.eye, fa = Math.atan2(-st.dn[0], -st.dn[1]); let da = Math.atan2(r[3] - e[0], r[4] - e[2]) - fa;
    da = Math.atan2(Math.sin(da), Math.cos(da)); da = clamp(da, -0.45, 0.45);
    const dist = Math.max(18, Math.hypot(r[3] - e[0], r[4] - e[2]));
    return [e[0], e[1], e[2], e[0] + Math.sin(fa + da) * dist, e[2] + Math.cos(fa + da) * dist];
  }
  function enterSeat(id, row) {
    const s = meta.stands[id]; state.sel = id; state.seat = id; if (row) state.row = row;
    const eye = seatEye(id, state.row);
    cam.enterSeat(eye.slice(0, 3), [eye[3], 0.9, eye[4]], state.reduce ? 0.01 : 1.6);
    $('seatname').textContent = s.name + ' 관람석';
    const st = stands.find(x => x.id === id);
    $('seatsub').textContent = st.where + ` · 눈높이 ${eye[1].toFixed(1)}m`;
    for (const x of $('rowseg').children) x.setAttribute('aria-pressed', x.dataset.r === state.row ? 'true' : 'false');
    $('seathud').hidden = false; $('top').hidden = true; $('panel').classList.remove('open');
    hint(true, matchMedia('(pointer: coarse)').matches ? '끌어서 둘러보고, 두 손가락으로 당겨 보세요' : '끌어서 둘러보고, 휠로 당겨 보세요');
    syncList(); markDirty();
  }
  function leaveSeat() {
    if (!state.seat) return;
    const id = state.seat, s = meta.stands[id]; state.seat = null;
    const vx = s.look[0] - s.c[0], vz = s.look[1] - s.c[1];
    cam.leaveSeat({ tx: (s.c[0] + s.look[0]) / 2, tz: (s.c[1] + s.look[1]) / 2, dist: clamp(Math.max(s.len, 60) * 3.0, 220, 520), yaw: Math.atan2(vx, vz) + 0.5, pitch: 0.52 });
    $('seathud').hidden = true; $('top').hidden = false; hint(false); markDirty();
  }
  $('seatback').addEventListener('click', leaveSeat);
  $('rowseg').addEventListener('click', e => { const b = e.target.closest('button'); if (b && state.seat) { state.row = b.dataset.r; enterSeatRow(); } });
  function enterSeatRow() {
    const eye = seatEye(state.seat, state.row);
    const keep = { yaw: cam.seat.gyaw, pitch: cam.seat.gpitch, fov: cam.seat.gfov };
    cam.enterSeat(eye.slice(0, 3), [eye[3], 0.9, eye[4]], state.reduce ? 0.01 : 0.6);
    cam.seat.yaw = cam.seat.gyaw = keep.yaw; cam.seat.pitch = cam.seat.gpitch = keep.pitch; cam.seat.fov = cam.seat.gfov = keep.fov;
    const st = stands.find(x => x.id === state.seat);
    $('seatsub').textContent = st.where + ` · 눈높이 ${eye[1].toFixed(1)}m`;
    for (const x of $('rowseg').children) x.setAttribute('aria-pressed', x.dataset.r === state.row ? 'true' : 'false');
  }

  // ── time bar ──
  const dayseg = $('dayseg');
  VENUE.days.forEach((d, i) => { const b = el('button', null, d.w); b.type = 'button'; b.dataset.d = i; b.setAttribute('aria-label', `${d.d.replace('.', '월 ')}일 ${d.w}요일`); dayseg.append(b); });
  dayseg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) api.setTime(+b.dataset.d, state.min); });
  const slider = $('tslider'); const [T0, T1] = VENUE.range;
  slider.min = T0; slider.max = T1;
  slider.addEventListener('input', () => api.setTime(state.day, +slider.value));
  const pct = m => (m - T0) / (T1 - T0) * 100;
  let liveCache = null, crowdK = 0.12; const sigV = [0, 0];
  function buildDay() {
    // sky strip: the real sky colour for that minute on that date
    const stops = [];
    const tone = v => Math.round(255 * Math.pow(clamp(v * (2.51 * v + 0.03) / (v * (2.43 * v + 0.59) + 0.14), 0, 1), 1 / 2.2));
    for (let m = T0; m <= T1; m += 15) {
      const ms = Date.UTC(y0, mo0, d0 + state.day, 0, 0) - VENUE.tz * 3600000 + m * 60000;
      const sp = sunPos(ms, LAT, LON), e = computeEnv(sp.alt, sp.az);
      const c = [0, 1, 2].map(i => tone(e.skyHor[i] * 0.55 + e.skyZen[i] * 0.45));
      stops.push(`rgb(${c[0]},${c[1]},${c[2]}) ${pct(m).toFixed(1)}%`);
    }
    $('tbsky').style.background = `linear-gradient(90deg, ${stops.join(',')})`;
    const box = $('tbsess'); box.textContent = '';
    for (const s of sessions) if (s.day === state.day) {
      const sp = el('span', s.series === 'f1' ? '' : 'o'); sp.style.left = pct(s.a) + '%'; sp.style.width = Math.max(0.6, pct(s.b) - pct(s.a)) + '%'; box.append(sp);
    }
    const ss = sunset[state.day]; $('tbsun').style.left = pct(ss) + '%'; $('tbsun').firstElementChild.textContent = '해넘이 ' + hhmm(ss);
    const chips = $('tbchips'); chips.textContent = '';
    for (const s of sessions) if (s.day === state.day) {
      const b = el('button', 'chip', `${s.ko} ${hhmm(s.a)}`); b.type = 'button'; b.dataset.a = s.a; b.dataset.b = s.b;
      b.addEventListener('click', () => api.setTime(state.day, Math.min(s.a + Math.min(10, (s.b - s.a) / 2), s.b - 1)));
      chips.append(b);
    }
    for (const x of dayseg.children) x.setAttribute('aria-pressed', +x.dataset.d === state.day ? 'true' : 'false');
  }
  let builtDay = -1;
  function time() {
    if (builtDay !== state.day) { buildDay(); builtDay = state.day; }
    slider.value = Math.round(state.min); slider.setAttribute('aria-valuetext', `${VENUE.days[state.day].w}요일 ${hhmm(state.min)}`);
    $('tbtime').textContent = hhmm(state.min);
    const today = sessions.filter(s => s.day === state.day);
    const live = today.find(s => state.min >= s.a && state.min < s.b);
    const next = today.filter(s => s.a > state.min).sort((a, b) => a.a - b.a)[0];
    const st = $('tbstate'); let txt;
    if (live) txt = `${live.ko} 진행 중`;
    else if (next) { const d = Math.round(next.a - state.min); txt = `${next.ko} ${d >= 60 ? Math.floor(d / 60) + '시간' + (d % 60 ? ' ' + (d % 60) + '분' : '') : d + '분'} 뒤`; }
    else txt = '오늘 트랙 일정이 끝났어요';
    st.classList.toggle('live', !!live); st.lastElementChild.textContent = txt;
    liveCache = live && live.series === 'f1' ? { ...live, cars: 22 } : null;
    // the five red lights come on in the last minutes before a Formula 1 session; the marshal panels are green while cars are out
    sigV[0] = next && next.series === 'f1' && !live && next.a - state.min <= 5 ? 1 : 0; sigV[1] = live ? 1 : 0;
    crowdK = live ? (live.series === 'f1' ? 1 : 0.55) : (next && next.a - state.min < 60 ? 0.5 : 0.12);
    for (const c of $('tbchips').children) c.setAttribute('aria-pressed', state.min >= +c.dataset.a && state.min < +c.dataset.b ? 'true' : 'false');
    markDirty();
  }

  // ── popovers ──
  const pops = { btnset: $('popset'), btninfo: $('popinfo') };
  for (const [bid, pop] of Object.entries(pops)) $(bid).addEventListener('click', () => {
    const open = pop.hidden;
    for (const [b2, p2] of Object.entries(pops)) { p2.hidden = true; $(b2).setAttribute('aria-pressed', 'false'); }
    pop.hidden = !open; $(bid).setAttribute('aria-pressed', open ? 'true' : 'false'); markDirty();
  });
  $('popset').addEventListener('click', e => {
    const o = e.target.closest('.opt'); if (o) { const k = o.dataset.layer; state.layers[k] = !state.layers[k]; o.setAttribute('aria-pressed', state.layers[k] ? 'true' : 'false'); markDirty(); return; }
    const q = e.target.closest('#qseg button'); if (q) { state.quality = q.dataset.q; state.scale = 1; state.degrade = 0; for (const x of $('qseg').children) x.setAttribute('aria-pressed', x === q ? 'true' : 'false'); }
  });
  const src = [
    ['건물', `OpenStreetMap에 올라온 건물과 건물 부분 ${meta.counts.buildings.toLocaleString('ko-KR')}개의 윤곽과 높이를 그대로 세웠어요. 창문 불빛과 1층 상점은 그림이에요.`],
    ['트랙', '앱의 서킷 맵과 같은 실측 좌표예요. 폭은 공식 범위 10~15m 안에서 11m로 그렸어요.'],
    ['관람석', '공식 서킷 파크 맵 2026년 9월 10일판의 자리를 옮겼어요. 안내도에 축척이 없어 위치에 오차가 있고, 높이와 기울기는 추정이에요.'],
    ['조명', '2008년 공식 계획의 높이 10m, 기둥 간격 32m, 투광기 간격 4m를 따랐어요. 트랙의 어느 쪽에 서 있는지는 추정이에요.'],
    ['고가도로와 대관람차', '지도에 높이가 없는 고가도로는 20m까지 올렸어요. 싱가포르 플라이어는 지도에 있는 자리와 크기 그대로, 지름 150m에 꼭대기 165m인 고리로 그렸어요.'],
    ['해와 하늘', '싱가포르의 그 날짜와 시각으로 해의 위치를 계산했어요. 구름은 그림이고, 날씨와 달은 넣지 않았어요.'],
    ['세션 시각', 'Formula 1 공식 타임테이블의 싱가포르 시간이에요. 바뀔 수 있어요.'],
    ['스크린, 매점, 무대, 게이트', '공식 서킷 파크 맵에 표시된 자리에 세웠어요. 모양과 크기, 향하는 쪽은 그림이에요. 무대 조명은 공식 라인업의 공연 시간에 켜져요.'],
    ['차 모형', 'F1 2026 concept · polygon model · 만든 이 Qvist_designs · CC BY 4.0 · sketchfab.com/3d-models/ea3bde709b1e4dc9b0ec8557d106ed42 · 부품 나누기 filan214 · 줄이기 BadCodes · Gantry에서 좌표와 도색을 바꾸고 먼 차용으로 더 줄였어요.'],
    ['차, 관중, 나무', '달리는 차의 움직임과 관중, 걸어 다니는 사람, 나무와 가로등, 트랙 옆 광고판과 깃발은 그림이에요. 실제 기록이나 위치가 아니에요. 광고판과 전광판에는 Gantry 로고와 문구를 넣었어요.'],
    ['지도 자료', '© OpenStreetMap 기여자 · OpenFreeMap 2026년 9월 27일판'],
  ];
  for (const [k, v] of src) { const li = el('li'); li.append(el('b', null, k), document.createTextNode(v)); $('srclist').append(li); }
  // mobile sheet
  $('mtoggle').addEventListener('click', () => { $('panel').classList.toggle('open'); setTimeout(markDirty, 300); });
  $('pclose').addEventListener('click', () => { $('panel').classList.remove('open'); setTimeout(markDirty, 300); });
  // closes what lies on top of the 3D view, one thing at a call: a popover (view settings, map information), then the stand sheet of a narrow screen. Says whether it closed anything
  function closeTop() {
    for (const [b2, p2] of Object.entries(pops)) if (!p2.hidden) { p2.hidden = true; $(b2).setAttribute('aria-pressed', 'false'); return true; }
    if (innerWidth < 860 && $('panel').classList.contains('open')) { $('panel').classList.remove('open'); setTimeout(markDirty, 300); return true; }
    return false;
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (state.seat) leaveSeat(); for (const [b2, p2] of Object.entries(pops)) { p2.hidden = true; $(b2).setAttribute('aria-pressed', 'false'); } $('panel').classList.remove('open'); } });
  // keyboard on the canvas
  $('gl').addEventListener('keydown', e => {
    const k = e.key; let used = true;
    if (state.seat) { if (k === 'ArrowLeft') cam.seat.gyaw += 0.12; else if (k === 'ArrowRight') cam.seat.gyaw -= 0.12; else if (k === 'ArrowUp') cam.seat.gpitch += 0.08; else if (k === 'ArrowDown') cam.seat.gpitch -= 0.08; else used = false; }
    else if (k === 'ArrowLeft') cam.goal.yaw += 0.15; else if (k === 'ArrowRight') cam.goal.yaw -= 0.15; else if (k === 'ArrowUp') cam.goal.pitch += 0.08; else if (k === 'ArrowDown') cam.goal.pitch -= 0.08;
    else if (k === '+' || k === '=') cam.goal.dist *= 0.85; else if (k === '-') cam.goal.dist *= 1.18; else used = false;
    if (used) { e.preventDefault(); cam.goal.pitch = clamp(cam.goal.pitch, 0.14, 1.5); cam.goal.dist = clamp(cam.goal.dist, 45, 3600); cam.poke(); }
  });

  // ── hint ──
  let hintT = 0;
  function hint(on, txt) { const h = $('hint'); if (on) { h.textContent = txt; h.classList.remove('off'); clearTimeout(hintT); hintT = setTimeout(() => h.classList.add('off'), 5200); } else h.classList.add('off'); }

  // ── labels ──
  const layer = $('labels'); const labels = [];
  const add = (kind, x, y, z, node, pri, w, extra = {}) => { node.classList.add('lb', kind); node.hidden = true; layer.append(node); labels.push({ kind, x, y, z, node, pri, w, h: kind === 'stand' ? 28 : 22, shown: false, ...extra }); };
  for (const s of stands) {
    const d = el('div'); const b = el('button'); b.type = 'button'; b.tabIndex = -1; b.append(el('i'), document.createTextNode(s.name));
    b.addEventListener('click', () => { if ($('panel').classList.contains('open') === false && innerWidth < 860) $('panel').classList.add('open'); select(s.id, true); });
    d.append(b); add('stand', s.c[0], s.top + 5, s.c[1], d, 20 + (s.len > 80 ? 5 : 0), s.name.length * 7.4 + 34, { id: s.id, zone: s.zone });
  }
  for (const t of meta.turns) add('turn', t.x, 2.5, t.z, el('div', null, String(t.n)), 10, 22, { cx: t.cx, cz: t.cz });
  for (const l of VENUE.landmarks) { const d = el('div', l.w ? 'w' : null, l.t); add('place', l.xy[0], (meta.placeH && meta.placeH[l.t]) || 4, l.xy[1], d, l.r === 1 ? 30 : l.r === 2 ? 8 : 4, l.t.length * 13 + 4, { r: l.r }); }
  for (const g of meta.gates) add('gate', g.xy[0], 6, g.xy[1], el('div', null, '게이트 ' + g.n), 6, 52);
  let dirty = true, cards = null; const markDirty = () => { dirty = true; cards = null; };
  const HG = R.heights;
  const [hx0, hz0] = meta.bbox;
  function hidden(eye, x, y, z) {
    const dx = x - eye[0], dy = y - eye[1], dz = z - eye[2]; const len = Math.hypot(dx, dz); const n = Math.min(900, Math.ceil(len / 5));
    for (let i = 2; i < n; i++) {
      const t = i / n; if (len * (1 - t) < 40) break;
      const gx = Math.floor((eye[0] + dx * t - hx0) / HG.cell), gz = Math.floor((eye[2] + dz * t - hz0) / HG.cell);
      if (gx < 0 || gz < 0 || gx >= HG.w || gz >= HG.h) continue;
      if (HG.d[gz * HG.w + gx] * HG.step > eye[1] + dy * t + 1.5) return true;
    }
    return false;
  }
  function layout(c, cw, ch) {
    const placed = []; const vp = c.vp; const L = state.layers;
    if (!cards) {   // card rectangles only change with the UI, not with the camera
      cards = []; const cr = canvasRect();
      for (const n of [$('top'), $('timebar'), $('seathud'), $('popset'), $('popinfo'), document.querySelector('.tools'), $('panel')]) { if (!n || n.hidden) continue; const r = n.getBoundingClientRect(); if (r.width && r.top < cr.bottom) cards.push([r.left - cr.left, r.top - cr.top, r.right - cr.left, r.bottom - cr.top]); }
    }
    for (const q of cards) placed.push(q);
    const far = cam.cur.dist > 1500 && !c.seat;
    const distCam = Math.hypot(c.eye[0] - cam.cur.tx, c.eye[1], c.eye[2] - cam.cur.tz);
    const cand = [];
    for (const l of labels) {
      let on = true;
      if (l.kind === 'stand') on = L.stands && !c.seat; else if (l.kind === 'turn') on = L.turns; else if (l.kind === 'place') on = L.places; else if (l.kind === 'gate') on = L.gates && !c.seat;
      if (on && !c.seat && l.kind === 'turn' && distCam > 2600) on = false;
      if (on && !c.seat && l.kind === 'place' && l.r === 3 && distCam > 1700) on = false;
      if (on && !c.seat && l.kind === 'place' && l.r === 2 && distCam > 3600) on = false;
      if (on) {
        const p = m4.proj(vp, l.x, l.y, l.z);
        if (p[3] <= 0.5) on = false;
        else {
          l.sx = (p[0] / p[3] * 0.5 + 0.5) * cw; l.sy = (0.5 - p[1] / p[3] * 0.5) * ch; l.d = p[3];
          if (l.sx < -40 || l.sx > cw + 40 || l.sy < -20 || l.sy > ch + 20) on = false;
          if (c.seat && l.kind === 'turn' && l.d > 420) on = false;
          if (c.seat && l.kind === 'place' && l.d > 2600) on = false;
          if (on && !c.seat && l.kind === 'turn' && l.d > Math.max(700, cam.cur.dist * 2.4)) on = false;
          if (on && (c.seat || c.eye[1] < 420) && (l.kind === 'place' || l.kind === 'turn') && hidden(c.eye, l.x, l.y, l.z)) on = false;
        }
      }
      if (on) cand.push(l); else if (l.shown) { l.node.hidden = true; l.shown = false; }
    }
    cand.sort((a, b) => (b.pri + (b.id === state.sel ? 100 : 0)) - (a.pri + (a.id === state.sel ? 100 : 0)) || a.d - b.d);
    for (const l of cand) {
      const mini = l.kind === 'stand' && far && l.id !== state.sel; const lw = mini ? 16 : l.w, lh = mini ? 16 : l.h;
      const x0 = l.sx - lw / 2, y0 = l.sy - lh, x1 = x0 + lw, y1 = l.sy;
      let hit = x0 < 4 || x1 > cw - 4 || y0 < 4;
      if (!hit) for (const q of placed) if (x0 < q[2] + 4 && x1 > q[0] - 4 && y0 < q[3] + 3 && y1 > q[1] - 3) { hit = true; break; }
      if (hit) { if (l.shown) { l.node.hidden = true; l.shown = false; } continue; }
      placed.push([x0, y0, x1, y1]);
      l.node.style.transform = `translate3d(${Math.round(x0)}px,${Math.round(y0)}px,0)`;
      if (!l.shown) { l.node.hidden = false; l.shown = true; }
      if (l.kind === 'stand') { l.node.classList.toggle('mini', mini); l.node.classList.toggle('sel', l.id === state.sel); l.node.classList.toggle('dim', !!(state.zone && l.zone !== state.zone)); }
    }
  }

  function tap(x, y, dbl) {
    if (state.seat) return;
    const c = api.frame; if (!c) return;
    const r = canvasRect(); const ray = rayFrom(c.invVp, x - r.left, y - r.top, r.width, r.height);
    if (ray.d[1] >= -1e-4) return;
    // stands: test the ray against each stand at half its height
    let best = null;
    for (const s of stands) {
      if (state.zone && s.zone !== state.zone) continue;
      const t = (s.top * 0.5 - ray.o[1]) / ray.d[1]; if (t <= 0) continue;
      const px = ray.o[0] + ray.d[0] * t, pz = ray.o[2] + ray.d[2] * t;
      if (inPoly(px, pz, s.ring, 4) && (!best || t < best.t)) best = { id: s.id, t };
    }
    if (best) { select(best.id, true); if (innerWidth < 860) $('panel').classList.add('open'); return; }
    if (dbl) { const t = -ray.o[1] / ray.d[1]; cam.flyTo({ tx: ray.o[0] + ray.d[0] * t, tz: ray.o[2] + ray.d[2] * t, dist: Math.max(cam.cur.dist * 0.55, 120) }, 0.9); }
  }
  function inPoly(x, z, ring, pad) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, zi] = ring[i], [xj, zj] = ring[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
    }
    if (inside || !pad) return inside;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [x1, z1] = ring[i], [x2, z2] = ring[j]; const dx = x2 - x1, dz = z2 - z1; const t = clamp(((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1), 0, 1);
      if (Math.hypot(x - x1 - dx * t, z - z1 - dz * t) < pad) return true;
    }
    return false;
  }
  let rectC = null; const canvasRect = () => rectC || (rectC = $('gl').getBoundingClientRect());
  addEventListener('resize', () => { rectC = null; markDirty(); });

  let meterT = 0;
  function frame(c, cw, ch) {
    if (c.moving || dirty) { layout(c, cw, ch); dirty = false; }
    const now = performance.now();
    if (!$('popset').hidden && now - meterT > 500) {
      meterT = now; const i = R.info();
      const tier = state.tier === 'high' ? 'PC' : '모바일 · 토스';
      $('meter').textContent = `지금 ${tier} 품질 · ${i.w}×${i.h}` + (state.ms ? ` · 프레임 ${state.ms.toFixed(0)}ms` : '') + ` · 삼각형 ${Math.round(i.tris / 10000)}만 개`;
    }
  }
  // where the cards are, as a shift of the picture centre (clip units)
  function offset(cw, ch) {
    if (state.seat) return { x: 0, y: 0 };
    if (cw >= 860) return { x: Math.min(0.30, 372 / cw), y: Math.min(0.2, 110 / ch) };
    const tb = $('timebar').offsetHeight || 190;
    return { x: 0, y: Math.min(0.3, (tb - 60) / ch) };
  }
  function ready() {
    time(); syncList();
    hint(true, matchMedia('(pointer: coarse)').matches ? '끌어서 돌리고, 두 손가락으로 옮기거나 당겨 보세요' : '끌어서 돌리고, 휠로 당겨 보세요');
  }
  return { tap, hint, time, frame, ready, offset, closeTop, dirtyKey: () => (state.sel || '') + '|' + (state.zone || '') + '|' + (state.seat || '') + '|' + state.row + '|' + JSON.stringify(state.layers), crowd: () => crowdK, sig: (o) => { o[0] = sigV[0]; o[1] = sigV[1]; return o; }, liveSession: () => liveCache, standState: i => { const s = stands[i]; if (state.seat) return 0; if (state.zone && s.zone !== state.zone) return 2; return s.id === state.sel ? 1 : 0; }, select, enterSeat, leaveSeat };
}
