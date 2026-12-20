// The view from above. The 2D button holds the 3D camera straight over the circuit, north up, and the product's own
// live circuit map (src/map2d/map-core.js: sheet, tabs, pins, ticket, plan, search, layers, my location, walking times)
// runs on top of the 3D picture instead of on its drawn SVG map. The map keeps its 2D view {k, tx, ty}; the camera
// follows it every frame, so a pin sits on the same ground point the 3D scene shows there.
import { GantryMap } from './map2d/map-core.js';
import { mapMarkup } from './map2d/map-markup.js';
import BASE from './map2d/base-lite.json';
import VN from './venue-sgp26.js';
import CSS_TOKENS from './map2d/tokens-scoped.css';
import CSS_MAP from './map2d/circuit-map.css';
import CSS_BASE from './map2d/basemap.css';
import CSS_OVER from './map2d/over3d.css';
import CSS_SCENE from './map2d/scene-tokens.css';
import { FLAT, ORBIT_FOV } from './camera.js';
import { clamp } from './glx.js';

export function createFlat({ cam, state, ui, setTime, canvas, embed, ownBack, backLabel, post, autoOrbit, hostInit, appClock, themeUi = true }) {
  // a shadow tree keeps the map's styles (written for the app's page) and this page's styles apart
  const outer = document.getElementById('cmroot'), appEl = document.getElementById('app');
  const shadow = outer.attachShadow({ mode: 'open' });
  shadow.innerHTML = '<style></style><div id="cmhost"><div id="cm"></div></div>';
  shadow.firstChild.textContent = CSS_TOKENS + CSS_MAP + CSS_BASE + CSS_OVER + CSS_SCENE;
  const host = shadow.getElementById('cmhost'), root = shadow.getElementById('cm');
  const DAY0 = Date.UTC(VN.day0[0], VN.day0[1], VN.day0[2]) - VN.tz.off * 36e5;   // first day, 00:00 at the circuit
  let api = null, on = false, sync = false, saved = null, timer = 0, runs = 0, lastMin = -1;
  // the clock: the 3D light and the map's "now" are one moment. The map can also move it (clock sheet, presets, real time)
  const clock = { ms: 0, speed: 0, demo: true }, subs = new Set();
  const viewerMs = () => DAY0 + state.day * 864e5 + state.min * 6e4;
  const tell = () => subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
  function lightFrom(ms) {   // the 3D scene covers Fri–Sun 12:00–24:00: other moments take the nearest light it has
    const d = Math.floor((ms - DAY0) / 864e5), m = (ms - DAY0 - d * 864e5) / 6e4;
    if (d < 0) setTime(0, 12 * 60); else if (d > 2) setTime(2, 24 * 60 - 1); else setTime(d, m < 6 * 60 ? 24 * 60 - 1 : m);
  }
  // ticket, seat, saved sessions, layers, my location. Alone, they last for this visit; inside the app the host hands over what it
  // has saved (cmd init) and hears every change (ev store), so the app's own storage stays the one place they live
  const mem = {};
  const store = { get: (k, d) => (Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : d), set: (k, v) => { mem[k] = v; post('store', { op: 'set', key: k, value: v }); }, del: k => { delete mem[k]; post('store', { op: 'del', key: k }); } };
  const theme = () => { const t = document.documentElement.dataset.theme; return t === 'light' || t === 'dark' ? t : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); };
  const applyTheme = () => { host.dataset.theme = theme(); };
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

  // clock=app: the map's "now" is the app's clock (real time, or the app's demo clock), as on the 2D map. The 3D light follows it
  // only while that moment is inside the weekend the scene can show; otherwise the light stays where the time bar left it.
  // During that weekend the 3D view also opens at "now" (a seat or time given in the address still wins: main.js applies it afterwards)
  const app = { base: 0, at: 0, speed: 1, demo: false };
  const takeAppClock = () => { const c = hostInit && hostInit.clock; if (c && isFinite(c.now)) { app.base = c.now; app.at = Date.now(); app.speed = c.speed == null ? 1 : c.speed; app.demo = !!c.demo; } else { app.base = Date.now(); app.at = app.base; app.speed = 1; app.demo = false; } };
  const appNow = () => app.base + (Date.now() - app.at) * app.speed;
  const inWeekend = ms => ms >= DAY0 + 12 * 36e5 && ms < DAY0 + 3 * 864e5;
  const appLight = () => { const t = appNow(); if (inWeekend(t)) lightFrom(t); };
  if (appClock) { takeAppClock(); appLight(); hostInit.onClock = () => { takeAppClock(); if (on) appLight(); tell(); }; }
  const HOST = {
    store, root,
    CK: appClock ? { get demo() { return app.demo; }, get speed() { return app.speed; } } : { get demo() { return clock.demo; }, get speed() { return clock.speed; } },
    now: () => (appClock ? appNow() : clock.ms),
    setClock: (t, speed) => { if (appClock) { post('clock', { t, speed: speed == null ? 1 : speed }); return; } clock.ms = t; clock.speed = speed == null ? 1 : speed; clock.demo = true; lightFrom(t); tell(); },
    setReal: () => { if (appClock) { post('clock', { real: true }); return; } clock.ms = Date.now(); clock.speed = 1; clock.demo = false; lightFrom(clock.ms); tell(); },
    onClock: fn => { subs.add(fn); return () => subs.delete(fn); },
    active: () => on,
    exit: () => { if (embed) post('close', {}); else leave(); },
    exitLabel: () => backLabel || '3D로 보기',
    exitAria: () => (backLabel ? backLabel + '로 돌아가기' : '3D로 보기'),
    theme,
    setTheme: v => { if (v === 'light' || v === 'dark') document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme; applyTheme(); post('theme', { theme: v }); },
    onTicket: info => post('ticket', info || {}),
    seatView: id => { if (!id) return; leave(true); ui.enterSeat(id, 'mid'); },
    onView: V => { if (sync) follow(V); },
  };
  // camera pose for a map view: the world point under the canvas centre, and the height that gives k px per metre
  // The map draws inside its own box (#map): the whole canvas on a phone, the part beside the sheet on a wide screen.
  // Its view {k, tx, ty} is measured from that box, so the box's place on the canvas goes into every conversion.
  const pane = { x: 0, y: 0 };
  function measurePane() {
    const m = root.querySelector('#map'); if (!m) return;
    const a = m.getBoundingClientRect(), b = canvas.getBoundingClientRect();
    if (a.width > 0 && a.height > 0) { pane.x = a.left - b.left; pane.y = a.top - b.top; }
  }
  addEventListener('resize', () => { if (!on) return; measurePane(); if (sync) follow(api.V); });
  function poseFor(V) {
    const cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1;
    return { tx: (cw / 2 - pane.x - V.tx) / V.k, tz: (ch / 2 - pane.y - V.ty) / V.k, dist: cam.flatDist(V.k, ch, cw / ch), yaw: FLAT.yaw, pitch: FLAT.pitch, fov: FLAT.fov };
  }
  function follow(V) { cam.snap(poseFor(V)); }

  function init() {
    if (hostInit && hostInit.store) Object.assign(mem, hostInit.store);   // the map reads its saved choices as it starts
    root.innerHTML = mapMarkup(VN);
    applyTheme();
    api = GantryMap(HOST, BASE, VN);
    // the way back to the tilted view sits with the map's own controls
    const g = document.createElement('div'); g.className = 'cgrp glass g3d';
    g.innerHTML = '<button type="button" id="b-3d" aria-label="3D로 보기">3D</button>';
    root.querySelector('#ctrl').appendChild(g);   // last: the map lines its layer list up with the first group
    g.firstChild.addEventListener('click', () => leave());
    // on a phone the sheet can cover that column, so the same button also sits in the top bar, where the 2D button was
    const m = document.createElement('button'); m.type = 'button'; m.className = 'rbtn glass'; m.id = 'b-3d-m'; m.setAttribute('aria-label', '3D로 보기'); m.textContent = '3D';
    const tbar = root.querySelector('.tbar'); tbar.insertBefore(m, tbar.firstChild);
    m.addEventListener('click', () => leave());
    if (!ownBack) host.classList.add('noexit');   // a host with its own back control (Toss navigation bar)
    // a host with one fixed theme (Toss is light only): the map's information sheet must not offer a theme switch
    if (!themeUi) new MutationObserver(() => { for (const b of root.querySelectorAll('[data-th]')) { const seg = b.parentElement, h = seg && seg.previousElementSibling; if (seg && seg.style.display !== 'none') { seg.style.display = 'none'; if (h && h.classList.contains('sh')) h.style.display = 'none'; } } }).observe(root, { childList: true, subtree: true });
    setInterval(() => { if (!on) return; if (appClock) { if (Math.floor(appNow() / 6e4) !== lastMin) { lastMin = Math.floor(appNow() / 6e4); appLight(); } } else if (clock.speed > 0) { clock.ms += 1000 * clock.speed; lightFrom(clock.ms); tell(); } }, 1000);
  }

  function enter() {
    if (on || state.seat) return;
    on = true; sync = false; clearTimeout(timer);
    saved = { yaw: cam.cur.yaw, pitch: cam.cur.pitch };
    if (appClock) appLight(); else { clock.ms = viewerMs(); clock.speed = 0; clock.demo = true; }
    outer.hidden = false; outer.classList.remove('show');
    if (!api) init();
    api.enter(); tell();
    // start from what the tilted camera was looking at, at about the same size on screen
    const V = api.V, cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1;
    const k = clamp((ch / 2) / (Math.tan(camFovy(cw / ch) / 2) * cam.cur.dist) * 1.15, V.kMin, V.kMax);
    measurePane();
    // what the tilted camera was looking at goes to the middle of the map's own box (beside the sheet on a wide screen)
    const mb = root.querySelector('#map'), pw = (mb && mb.clientWidth) || cw, ph = (mb && mb.clientHeight) || ch;
    api.go({ k, tx: pw / 2 - cam.cur.tx * k, ty: ph / 2 - cam.cur.tz * k }, false);
    const sp = state.sel && Object.keys(api.STAND_OF).find(s => api.STAND_OF[s] === state.sel);
    if (sp) api.select('spot', sp, { fly: false });
    cam.setFlat(true); cam.setAuto(false);
    const dur = state.reduce ? 0.01 : 1.0;
    cam.flyTo(poseFor(api.V), dur);
    appEl.classList.add('flat');
    // the map takes the camera over when the move has finished (counted in frames drawn, so a slow device does not cut it short)
    const run = ++runs;
    const arrive = () => { if (!on || run !== runs) return; if (cam.flying()) { requestAnimationFrame(arrive); return; } sync = true; measurePane(); follow(api.V); outer.classList.add('show'); api.layout(); measurePane(); follow(api.V); };
    requestAnimationFrame(arrive);
    post('mode', { mode: 'top' });
  }
  const camFovy = aspect => { let f = ORBIT_FOV * Math.PI / 180; if (aspect < 1) f = 2 * Math.atan(Math.tan(f / 2) / Math.max(aspect, 0.45) * 0.72); return f; };

  function leave(quiet) {
    if (!on) return;
    on = false; sync = false; clearTimeout(timer); runs++;
    api.closeOverlays();
    outer.classList.remove('show'); timer = setTimeout(() => { if (!on) outer.hidden = true; }, 260);
    appEl.classList.remove('flat');
    const sel = api.S.sel && api.S.sel.type === 'spot' ? api.STAND_OF[api.S.sel.id] : null;
    if (sel && !quiet) ui.select(sel, false);
    cam.setFlat(false);
    // tilt back up over the same ground, a little closer, facing the way the camera faced before
    const c = cam.cur, cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1;
    const k = (ch / 2) / (Math.tan(camFovy(cw / ch) / 2));   // px per metre × distance for the orbit lens
    const dist = clamp(k / (api.V.k * 1.15), 160, 3000);
    if (!quiet) cam.flyTo({ tx: c.tx, tz: c.tz, dist, yaw: saved ? saved.yaw : 2.15, pitch: saved ? clamp(saved.pitch, 0.3, 0.9) : 0.6, fov: ORBIT_FOV }, state.reduce ? 0.01 : 1.0);
    else { cam.goal.fov = cam.cur.fov = ORBIT_FOV; }
    autoOrbit();
    post('mode', { mode: '3d' });
  }
  // labels on the map follow the light of the 3D scene
  let sceneNight = null;
  function scene(night) { if (!api || night === sceneNight) return; sceneNight = night; root.querySelector('#mapwrap').dataset.scene = night ? 'night' : 'day'; }
  return { enter, leave, scene, toggle: () => (on ? leave() : enter()), isOn: () => on, api: () => api, clock };
}
