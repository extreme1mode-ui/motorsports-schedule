import { createRenderer, CAR_TINTS } from './render.js';
import { createCamera, rayFrom, FLAT, ORBIT_FOV } from './camera.js';
import { createFlat } from './flat.js';
import { computeEnv } from './env.js';
import { sunPos, sunsetMin } from './sun.js';
import { m4, clamp, lerp } from './glx.js';
import { VENUE } from './venue.js';
import { initUI } from './ui.js';
import { createCrowd } from './crowd.js';
import { drawAds, loadAdFont } from './ads.js';
import LOOK from 'map3d-look';

const NO_OFF = { x: 0, y: 0 };
const LAT = LOOK.lat, LON = LOOK.lon;   // where the sun is worked out for: the pit straight
const canvas = document.getElementById('gl');
const params = new URLSearchParams(location.search);
// embed contract: the host page passes #embed=1&seat=<id>&row=<front|mid|back>&day=<0-2>&t=<minutes>&theme=<light|dark>&back=<label, or 0 for none>&eb=<eyebrow>&share=0&sel=<id>&clock=app&strict=1
// and hears { type: 'gantry3d', ev: hello | progress | ready | fail | seat | share | close | mode | slow | ticket | theme | store | clock } through postMessage
const hp = new URLSearchParams(location.hash.replace(/^#/, ''));
const embed = hp.get('embed') === '1';
if (hp.get('theme') === 'light' || hp.get('theme') === 'dark') document.documentElement.dataset.theme = hp.get('theme');
const strict = hp.get('strict') === '1';   // the app embeds this page from its own origin: talk to that origin only
const post = (ev, d) => { if (!embed || parent === window) return; try { parent.postMessage({ type: 'gantry3d', ev, ...d }, strict ? location.origin : '*'); } catch (e) { /* the host is gone */ } };
// what the host sends before anything is opened: the map's saved choices and the app's clock (see flat.js)
const hostInit = { store: null, clock: null, waiters: [] };
if (embed) addEventListener('message', e => { const m = e.data; if (e.source !== parent || (strict && e.origin !== location.origin) || !m || m.type !== 'gantry3d') return;
  if (m.cmd === 'init') { hostInit.store = m.store || {}; hostInit.clock = m.clock || null; hostInit.waiters.splice(0).forEach(f => f()); }
  else if (m.cmd === 'clock') { hostInit.clock = m.clock || null; hostInit.onClock && hostInit.onClock(); } });
post('hello', {});
const t0 = performance.now();
const ownBack = !embed || hp.get('back') !== '0';   // a host with its own back control (the Toss navigation bar) must not show a second one
const state = {
  day: LOOK.start.day, min: LOOK.start.min, quality: 'auto', tier: 'high', scale: 1, sel: null, seat: null, row: 'mid', ticket: 'none',
  layers: { stands: true, turns: true, places: true, gates: false }, live: null, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
};
const TIERS = {
  high: { dpr: 2, maxPx: 2.8e6, dprOut: 2, maxOut: 6.2e6, msaa: 4, shadow: 4096, hq: true, refl: true, bloom: 6, trees: 1, fence: true, ao: true, seats: 2800, seatHi: 220, seatMid: 900, walkers: 2000, walkNear: 420, treeHi: 260, carNear: 8, carReach: 140 },
  lite: { dpr: 1.6, maxPx: 1.1e6, dprOut: 3, maxOut: 3.3e6, msaa: 4, shadow: 2048, hq: false, refl: false, bloom: 4, trees: 0.5, fence: true, seats: 900, seatHi: 60, seatMid: 240, walkers: 500, walkNear: 100, treeHi: 80, carNear: 3, carReach: 70 },
};
function pickTier() {
  if (state.quality !== 'auto') return state.quality;
  if (state.forceLite) return 'lite';
  const coarse = matchMedia('(pointer: coarse)').matches, small = Math.min(innerWidth, innerHeight) < 700;
  const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
  return (coarse || small || mem <= 4 || cores <= 4) ? 'lite' : 'high';
}

async function boot() {
  const loadEl = document.getElementById('load'), barEl = document.getElementById('loadbar'), msgEl = document.getElementById('loadmsg');
  let R; const fontReady = loadAdFont();
  try {
    R = await createRenderer(canvas, '', (n, total) => { const mb = (n / 1048576).toFixed(1); post('progress', { n, total: total || 0 }); barEl.style.transform = `scaleX(${total ? n / total : Math.min(0.95, n / 2.5e6)})`; msgEl.textContent = `지도를 받는 중이에요 · ${mb}MB`; });
  } catch (e) {
    msgEl.textContent = e.message === 'nowebgl2' ? '이 브라우저에서는 3D 지도를 그릴 수 없어요. 최신 브라우저에서 다시 열어 주세요.' : '지도를 불러오지 못했어요. 페이지를 새로 고쳐 주세요.';
    barEl.parentElement.hidden = true; console.error(e); post('fail', { reason: e.message === 'nowebgl2' ? 'nowebgl2' : 'load' }); return;
  }
  const adCanvas = document.createElement('canvas');
  fontReady.then(() => R.setAds(drawAds(adCanvas)));
  const meta = R.meta, TL = meta.trackLen, STEP = meta.trackStep, line = R.trackline, NS = line.length / 4;
  const cam = createCamera(canvas, meta.bbox, { onTap: (x, y, dbl) => ui.tap(x, y, dbl), onInput: () => ui.hint(false) });

  // ── cars: a drawing of a session in progress (speeds from corner radius; not timing data) ──
  const vmax = 86, alat = 36, acc = 10, brk = 34;
  const kap = new Float32Array(NS);
  for (let i = 0; i < NS; i++) {
    const a = (i + NS - 3) % NS, b = (i + 3) % NS;
    const cr = line[a * 4 + 2] * line[b * 4 + 3] - line[a * 4 + 3] * line[b * 4 + 2];
    kap[i] = Math.abs(Math.asin(clamp(cr, -1, 1))) / (6 * STEP);
  }
  const vs = new Float32Array(NS);
  for (let i = 0; i < NS; i++) vs[i] = Math.min(vmax, Math.sqrt(alat / Math.max(kap[i], 1e-4)));
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < NS * 2; i++) { const a = i % NS, b = (i + 1) % NS; vs[b] = Math.min(vs[b], Math.sqrt(vs[a] * vs[a] + 2 * acc * STEP)); }
    for (let i = NS * 2; i > 0; i--) { const a = i % NS, b = (i - 1 + NS) % NS; vs[b] = Math.min(vs[b], Math.sqrt(vs[a] * vs[a] + 2 * brk * STEP)); }
  }
  let lap = 0; for (let i = 0; i < NS; i++) lap += STEP / vs[i];
  const NC = 22, cars = [];
  for (let i = 0; i < NC; i++) cars.push({ s: (TL * (i * 0.6180339) % TL), pace: 0.955 + 0.045 * ((i * 7) % NC) / NC, lat: ((i * 5) % 7 - 3) * 0.35, tint: CAR_TINTS[i >> 1] });
  const carData = new Float32Array(24 * 7); const TRN = R.TR_N; const trail = new Float32Array(24 * (TRN + 1) * 8);
  const at = (sm, lat, out, o, t, hw) => { const f = (((sm % TL) + TL) % TL) / STEP, i0 = Math.floor(f) % NS, i1 = (i0 + 1) % NS, u = f - Math.floor(f);
    const x = lerp(line[i0 * 4], line[i1 * 4], u), z = lerp(line[i0 * 4 + 1], line[i1 * 4 + 1], u); let tx = lerp(line[i0 * 4 + 2], line[i1 * 4 + 2], u), tz = lerp(line[i0 * 4 + 3], line[i1 * 4 + 3], u); const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    out[o] = x - tz * (lat + hw); out[o + 1] = 0.42; out[o + 2] = z + tx * (lat + hw); out[o + 3] = t; out[o + 4] = x - tz * (lat - hw); out[o + 5] = 0.42; out[o + 6] = z + tx * (lat - hw); out[o + 7] = t; };
  function stepCars(dt, n) {
    for (let i = 0; i < n; i++) {
      const c = cars[i]; const k = Math.floor(c.s / STEP) % NS;
      c.s = ((c.s + vs[k] * c.pace * dt) % TL + TL) % TL;   // always inside the lap
      const f = c.s / STEP, i0 = Math.floor(f) % NS, i1 = (i0 + 1) % NS, t = f - Math.floor(f);
      const x = lerp(line[i0 * 4], line[i1 * 4], t), z = lerp(line[i0 * 4 + 1], line[i1 * 4 + 1], t);
      let tx = lerp(line[i0 * 4 + 2], line[i1 * 4 + 2], t), tz = lerp(line[i0 * 4 + 3], line[i1 * 4 + 3], t); const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
      const len = vs[k] * c.pace * 0.34;
      for (let j = 0; j <= TRN; j++) at(c.s - 2.6 - len * j / TRN, c.lat, trail, (i * (TRN + 1) + j) * 8, 1 - j / TRN, 0.42);
      const o = i * 7; carData[o] = x - tz * c.lat; carData[o + 1] = z + tx * c.lat; carData[o + 2] = tx; carData[o + 3] = tz; carData[o + 4] = c.tint[0]; carData[o + 5] = c.tint[1]; carData[o + 6] = c.tint[2];
    }
  }

  const crowd = createCrowd(R, meta);
  const api = { R, meta, cam, state, lapSec: lap, project: null, frame: null, setTime, VENUE, crowd };
  const ui = initUI(api);

  // ── stages: which ones have an act on right now (from the official line-up times), and their light beams ──
  const STG = meta.stageMeta || []; const stageOn = new Float32Array(7), sig = new Float32Array(2);
  const hm = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const acts = (VENUE.raw.acts || []).map(a => ({ day: a[0], stage: a[1], a: hm(a[3]), b: hm(a[4]) }));
  const beamData = new Float32Array(R.MAXBEAM * 6 * 8);
  const hue = (h) => [0, 2 / 3, 1 / 3].map(o => clamp(Math.abs(((h + o) % 1 + 1) % 1 * 6 - 3) - 1, 0, 1));
  function stagesNow() { for (let i = 0; i < 7; i++) { const st = STG[i]; stageOn[i] = st && acts.some(a => a.day === state.day && a.stage === st.id && state.min >= a.a && state.min < a.b) ? 1 : 0; } }
  function buildBeams(c, e, t) {
    if (e.night < 0.3) return 0;
    let nv = 0; const put = (x, y, z, col, u, v) => { const o = nv * 8; beamData[o] = x; beamData[o + 1] = y; beamData[o + 2] = z; beamData[o + 3] = col[0]; beamData[o + 4] = col[1]; beamData[o + 5] = col[2]; beamData[o + 6] = u; beamData[o + 7] = v; nv++; };
    for (let si = 0; si < STG.length && si < 7; si++) {
      if (!stageOn[si]) continue; const s = STG[si];
      if (Math.hypot(s.x - c.eye[0], s.z - c.eye[2]) > 2200) continue;
      const nb = s.w > 20 ? 8 : 5;
      for (let b = 0; b < nb && nv + 6 <= R.MAXBEAM * 6; b++) {
        const u = (b + 0.5) / nb - 0.5;
        const ox = s.x - s.fz * u * (s.w - 2) + s.fx * (s.d / 2 - 0.4), oz = s.z + s.fx * u * (s.w - 2) + s.fz * (s.d / 2 - 0.4), oy = s.h - 0.2;
        const sw = Math.sin(t * 0.8 + b * 1.3 + si) * 0.6 + u * 1.2, tilt = 0.62 + 0.34 * Math.sin(t * 0.55 + b * 2.1 + si * 0.7);
        let dx = s.fx * Math.cos(tilt) - s.fz * sw * 0.6, dz = s.fz * Math.cos(tilt) + s.fx * sw * 0.6, dy = Math.sin(tilt); const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
        const ex = c.eye[0] - ox, ey = c.eye[1] - oy, ez = c.eye[2] - oz;
        let sx = dy * ez - dz * ey, sy = dz * ex - dx * ez, sz = dx * ey - dy * ex; const sl = Math.hypot(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;
        const L = 34 + s.h * 2.2, w0 = 0.3, w1 = 3.4, hcol = hue(t * 0.045 + si * 0.31 + (b % 2) * 0.45), k = 0.20 * e.night; const col = [0.25 * k + hcol[0] * k, 0.25 * k + hcol[1] * k, 0.25 * k + hcol[2] * k];
        const ax = ox - sx * w0, ay = oy - sy * w0, az = oz - sz * w0, bx = ox + sx * w0, by = oy + sy * w0, bz = oz + sz * w0;
        const tx = ox + dx * L, ty = oy + dy * L, tz = oz + dz * L;
        const cx = tx + sx * w1, cy = ty + sy * w1, cz = tz + sz * w1, ddx = tx - sx * w1, ddy = ty - sy * w1, ddz = tz - sz * w1;
        put(ax, ay, az, col, -1, 0); put(bx, by, bz, col, 1, 0); put(cx, cy, cz, col, 1, 1); put(ax, ay, az, col, -1, 0); put(cx, cy, cz, col, 1, 1); put(ddx, ddy, ddz, col, -1, 1);
      }
    }
    return nv;
  }

  let env = null, envKey = '';
  function setTime(day, min) { state.day = day; state.min = clamp(min, VENUE.range[0], VENUE.range[1]); ui.time(); }
  function envNow() {
    const key = state.day + ':' + state.min.toFixed(2);
    if (key !== envKey) {
      envKey = key;
      const [y, mo, d] = VENUE.day0; const ms = Date.UTC(y, mo, d + state.day, 0, 0) - VENUE.tz * 3600000 + state.min * 60000;
      const sp = sunPos(ms, LAT, LON); env = computeEnv(sp.alt, sp.az);
    }
    return env;
  }

  // which way the camera faces from a seat, and how wide it sees: the renderer skips the people outside that fan
  function sectorOf(c) {
    if (!c.settled) return null;
    const hh = Math.atan(Math.tan(c.fovy / 2) * Math.max(c.aspect, 0.3)), cp = Math.hypot(c.dir[0], c.dir[2]);
    if (cp < 0.5) return null;   // looking steeply up or down: every direction is in the picture
    return { az: Math.atan2(c.dir[0], c.dir[2]), half: hh / cp + 0.35 };
  }
  let lastT = performance.now(), simT = 0, frames = 0, slow = 0, fast = 0, lastW = 0, lastH = 0, lastTKey = -1, lastTier = '', restT = 0, rendered = false;
  const ft = []; let upLock = 0, lastUp = -1e9, backoff = 20000, slowTold = false;
  function frame(tms) {
    requestAnimationFrame(frame);
    if (document.hidden) { lastT = tms; return; }
    // the first frame's time stamp can be earlier than the clock read at start-up (a busy start): never step backwards.
    // A backward step put the car that starts at 0 m before the start of the lap, and from there its place could not be worked out: it vanished for the visit.
    const dtRaw = (tms - lastT) / 1000; lastT = tms; const dt = Math.max(0, Math.min(dtRaw, 0.1));
    simT += dt;
    state.tier = pickTier(); const tier = TIERS[state.tier];
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    // never more pixels than the tier is meant to carry (4K screens, big tablets)
    // two sizes: the canvas follows the screen's own pixels (so nothing is stretched twice), the 3D picture is drawn
    // at a size the tier can carry and is scaled up and sharpened onto the canvas in the last step
    const area = Math.max(cw * ch, 1), dp = devicePixelRatio || 1;
    const dprOut = Math.min(dp, tier.dprOut, Math.sqrt(tier.maxOut / area)), dprIn = Math.min(dprOut, tier.dpr, Math.sqrt(tier.maxPx / area));
    const W = Math.max(2, Math.round(cw * dprOut)), H = Math.max(2, Math.round(ch * dprOut));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    cam.setAuto(state.tier === 'high' && !state.noAuto);   // the slow idle turn is a desktop nicety; phones rest instead
    const c = cam.update(dt, simT, cw / Math.max(ch, 1), state.reduce, flat.isOn() ? NO_OFF : ui.offset(cw, ch));
    const e = envNow();
    const live = ui.liveSession();
    const n = live ? (live.cars || NC) : 0;
    if (n) stepCars(state.reduce ? 0 : dt, n);
    for (let i = 0; i < 17; i++) R.standState[i] = ui.standState(i);
    const tier0 = TIERS[state.tier], pk = state.degrade >= 4 ? 0.35 : state.degrade >= 3 ? 0.6 : 1;   // fewer figures before fewer frames
    crowd.update(cam, state, { seats: Math.round(tier0.seats * pk), walkers: Math.round(tier0.walkers * pk), seatHi: Math.round(tier0.seatHi * pk), seatMid: Math.round(tier0.seatMid * pk), walkNear: Math.round(tier0.walkNear * pk) });
    // nothing moving on a phone: draw one frame in four (the water still shimmers), save the battery
    const tkey = state.day * 10000 + state.min, tkey0 = tkey;
    if (tkey0 !== lastTKey) stagesNow();
    const busy = c.moving || n > 0 || tkey !== lastTKey || W !== lastW || H !== lastH || state.tier !== lastTier || state.selKey !== ui.dirtyKey();
    lastTKey = tkey; lastW = W; lastH = H; lastTier = state.tier; state.selKey = ui.dirtyKey();
    if (busy) restT = 0; else restT += dt;
    // boards, people and water keep moving, so every frame is drawn; only with reduced motion (nothing moves) does a resting phone skip frames
    const skip = state.tier === 'lite' && state.reduce && restT > 1.2 && (frames % 4) !== 0 && !state.noRest;
    if (skip) { frames++; rendered = false; return; }
    const q = { ...tier, scale: state.scale * dprIn / dprOut };
    if (dprIn * state.scale >= 1.5) q.msaa = Math.min(q.msaa, 2);   // on dense pixels two samples smooth an edge as well as four
    // steps taken when frames run long: effects go before sharpness (see the frame budget control below)
    const dg = state.degrade || 0;
    if (dg >= 1) q.msaa = Math.min(q.msaa, 2);
    if (dg >= 2) { q.ao = false; q.refl = false; }
    if (dg >= 3) { q.bloom = Math.min(q.bloom, 3); q.treeHi *= 0.5; }
    if (dg >= 4) { q.trees *= 0.5; q.shadow = Math.min(q.shadow, 2048); }
    if (state.qOver) Object.assign(q, state.qOver);   // for measurements
    // from far above, the haze that suits a horizon would wash the whole picture out: thin it as the lens narrows towards the flat view
    if (flat.isOn()) flat.scene(e.night > 0.5);
    const fw = c.seat ? 0 : clamp((ORBIT_FOV - cam.cur.fov) / (ORBIT_FOV - FLAT.fov), 0, 1);
    const eR = fw > 0.001 ? { ...e, fogDen: e.fogDen * lerp(1, clamp(1500 / cam.cur.dist, 0.06, 1), fw), fogFar: lerp(1, Math.max(1, cam.cur.dist / 2500), fw) } : e;
    R.render({ width: W, height: H, vp: c.vp, invVp: c.invVp, eye: c.eye, near: c.near, far: c.far, proj: c.proj, dof: c.seat ? 1 : 0, sector: state.noCull ? null : sectorOf(c), noCull: !!state.noCull, env: eR, time: (state.reduce ? 0 : simT) + (state.tOff || 0), crowd: ui.crowd(), cars: { n, data: carData, trail }, vignette: c.seat ? 0.5 : 0.38,
      stage: stageOn, sig: ui.sig(sig), beams: { data: beamData, n: buildBeams(c, e, (state.reduce ? 0 : simT) + (state.tOff || 0)) } }, q);
    api.frame = c; ui.frame(c, cw, ch, e);
    // frame budget control. Too slow: take effects away first (fewer samples, then shade and reflection, then glow and
    // far detail), and only then resolution. Smooth for a while: give back resolution first, then effects, one step
    // at a time, waiting longer each time a step back up turns out to be too much.
    const wasRendered = rendered; rendered = true;
    if (state.adapt !== false && frames > 45 && dtRaw < 0.25 && wasRendered) {
      ft.push(dtRaw * 1000); if (ft.length > 24) ft.shift();
      if (ft.length === 24 && frames % 12 === 0) {
        const s = ft.slice().sort((a, b) => a - b), med = s[12];
        state.ms = med;
        if (med > 19) {
          fast = 0;
          if (++slow >= (med > 28 ? 1 : 2)) {
            slow = 0; ft.length = 0;
            backoff = tms - lastUp < 8000 ? Math.min(backoff * 2, 160000) : 20000; upLock = tms + backoff;
            const k = clamp(Math.sqrt(16.5 / med), 0.7, 0.92);
            for (let n = med > 34 ? 2 : 1; n > 0; n--) {
              const d = state.degrade || 0;
              if (d < 3) state.degrade = d + 1;
              else if (state.scale > 0.81) state.scale = Math.max(0.8, state.scale * k);
              else if (d < 4) state.degrade = 4;
              else if (state.scale > 0.63) state.scale = Math.max(0.62, state.scale * k);
              else if (state.tier === 'high' && state.quality === 'auto') { state.forceLite = true; state.scale = 1; state.degrade = 0; }
              else if (!slowTold) { slowTold = true; post('slow', { ms: Math.round(med) }); }   // nothing left to lower: the host may offer the flat map
            }
          }
        } else if (med < 18.2) {
          slow = 0;
          if (++fast >= 10 && tms > upLock && (state.degrade || state.scale < 1)) {
            fast = 0; lastUp = tms; ft.length = 0;
            if (state.scale < 1) state.scale = Math.min(1, state.scale / 0.9);
            else state.degrade--;
          }
        } else { slow = 0; fast = 0; }
      }
    }
    frames++;
  }
  // opening view: each circuit's own (look-<id>.js), one for an upright screen and one for a wide one
  const portrait = canvas.clientWidth < canvas.clientHeight;
  const hero = { ...(portrait ? LOOK.hero.tall : LOOK.hero.wide) };
  api.hero = hero;
  if (state.reduce) cam.snap(hero);
  else { cam.snap({ ...hero, dist: hero.dist * 1.8, yaw: hero.yaw - 0.5, pitch: 0.74 }); cam.flyTo(hero, 2.8); }
  ui.ready();
  try { R.warm(TIERS[pickTier()].hq); } catch (e) { console.error(e); }
  loadEl.classList.add('done'); setTimeout(() => { loadEl.hidden = true; }, 600);
  requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); loadEl.hidden = false; loadEl.classList.remove('done'); msgEl.textContent = '화면을 다시 준비하는 중이에요'; });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  // ── the view from above: the 2D button holds the camera over the circuit and brings the circuit map's own tools ──
  const flat = createFlat({ cam, state, ui, setTime, canvas, embed, ownBack, backLabel: embed && ownBack ? hp.get('back') || '' : '', post, hostInit, appClock: embed && hp.get('clock') === 'app', themeUi: hp.get('themeui') !== '0',
    autoOrbit: () => cam.setAuto(state.tier === 'high' && !state.noAuto) });
  document.getElementById('btn2d').addEventListener('click', () => flat.enter());
  // ── embed: deep link in, events out ──
  {
    const rows = ['front', 'mid', 'back'];
    const goSeat = (id, row) => { if (meta.stands[id]) ui.enterSeat(id, rows.includes(row) ? row : 'mid'); };
    const d = hp.get('day'), t = hp.get('t');
    if (d !== null || t !== null) setTime(d !== null ? clamp(+d | 0, 0, 2) : state.day, t !== null && isFinite(+t) ? +t : state.min);
    if (hp.get('seat')) goSeat(hp.get('seat'), hp.get('row'));
    else if (hp.get('sel') && meta.stands[hp.get('sel')]) ui.select(hp.get('sel'), true);
    if (embed) {
      const eb = document.getElementById('embedback'), sh = document.getElementById('seatshare');
      if (ownBack && hp.get('back')) document.getElementById('embedbackt').textContent = hp.get('back');
      if (hp.get('eb')) document.querySelector('.eyebrow span:last-child').textContent = hp.get('eb');
      // a host's own back control (the Toss navigation bar) stands in for the map's exit button only. 'Back to the circuit' on the seat card is a step inside the map: it stays, or a seat would have no way out on the screen
      eb.hidden = !ownBack; sh.hidden = hp.get('share') === '0';

      eb.addEventListener('click', () => post('close', {}));
      // Esc with nothing open in the 3D view leaves the map, as it does in the product's 2D map (in the top view the map core decides)
      addEventListener('keydown', e => {
        if (e.key !== 'Escape' || flat.isOn()) return;
        if (!(state.seat || document.querySelector('.pop:not([hidden])') || document.getElementById('panel').classList.contains('open'))) post('close', {});
      }, true);
      sh.addEventListener('click', () => post('share', { seat: state.seat, row: state.row, day: state.day, min: Math.round(state.min) }));
      let last = '';
      setInterval(() => { const k = (state.seat || '') + '|' + state.row; if (k !== last) { last = k; post('seat', { seat: state.seat, row: state.row }); } }, 250);
      addEventListener('message', e => {
        const m = e.data; if (e.source !== parent || (strict && e.origin !== location.origin) || !m || m.type !== 'gantry3d') return;
        if (m.cmd === 'seat') goSeat(m.seat, m.row);
        else if (m.cmd === 'leave') ui.leaveSeat();
        else if (m.cmd === 'flat') { if (m.on) flat.enter(); else flat.leave(); }
        // one step back, as a system back button means it: whatever lies on top closes first (in the top view the map's own sheet or dialog, in the 3D view a popover or the stand sheet), then the seat, then the whole map
        else if (m.cmd === 'back') { if (flat.isOn()) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); else if (!ui.closeTop()) { if (state.seat) ui.leaveSeat(); else post('close', {}); } }
        else if (m.cmd === 'time') setTime(clamp(+m.day | 0, 0, 2), +m.min);
        else if (m.cmd === 'theme' && (m.theme === 'light' || m.theme === 'dark')) document.documentElement.dataset.theme = m.theme;
      });
      post('ready', { ms: Math.round(performance.now() - t0), tier: pickTier() });
    }
  }
  // hooks for automated checks
  window.__gantry3d = { api, ui, cam, state, setTime, crowd, stageOn, carData, flat, render: () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))) };
}
boot();
