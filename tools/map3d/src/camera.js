import { m4, clamp, lerp } from './glx.js';

const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Two modes. orbit: target on the ground + distance/yaw/pitch. seat: fixed eye, free look.
// flat: the orbit camera held straight above its target, north up, with a narrow lens (the view from above).
export const FLAT = { pitch: 1.5693, fov: 20, yaw: 0 };   // 0.086° short of vertical: lookAt keeps a well-defined up; ground error stays under half a pixel
export const ORBIT_FOV = 34;
export function createCamera(el, bbox, hooks) {
  const [bx0, bz0, bx1, bz1] = bbox;
  const cur = { tx: 1150, tz: 720, dist: 1560, yaw: 2.15, pitch: 0.30, fov: 34 };
  const goal = { ...cur };
  const seat = { on: false, eye: [0, 0, 0], yaw: 0, pitch: 0, fov: 62, gyaw: 0, gpitch: 0, gfov: 62 };
  let tween = null, lastInput = -1e9, autoOrbit = true, now = 0, flat = false;
  const limits = () => {
    goal.pitch = clamp(goal.pitch, 0.14, flat ? FLAT.pitch : 1.50); goal.dist = clamp(goal.dist, 45, flat ? 16000 : 3600);
    goal.tx = clamp(goal.tx, bx0 + 100, bx1 - 100); goal.tz = clamp(goal.tz, bz0 + 100, bz1 - 100);
    seat.gpitch = clamp(seat.gpitch, -0.9, 0.7); seat.gfov = clamp(seat.gfov, 28, 80);
  };
  const touch = () => { lastInput = now; tween = null; hooks.onInput && hooks.onInput(); };

  // ── pointer input ──
  const pts = new Map(); let moved = 0, downAt = 0, pinch = null, lastTap = 0;
  el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('pointerdown', e => {
    el.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button, shift: e.shiftKey });
    moved = 0; downAt = performance.now(); pinch = null; touch();
  });
  el.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    const h = el.clientHeight || 1;
    if (pts.size === 1) {
      // in the seat the picture follows the finger both ways, as it does when the whole circuit is turned: drag right and what you see moves right
      // (you look left), drag down and it moves down (you look up). Before, sideways went the other way round while up and down followed the finger.
      if (seat.on) { const k = seat.fov / 62 * 0.0042; seat.gyaw += dx * k; seat.gpitch += dy * k; }
      else if (p.b === 2 || p.b === 1 || p.shift) pan(dx, dy, h);
      else { goal.yaw -= dx * 0.0055; goal.pitch += dy * 0.0045; }
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      if (pinch) {
        const s = pinch.d / Math.max(d, 1);
        if (seat.on) seat.gfov *= s; else { goal.dist *= s; pan((cx - pinch.cx), (cy - pinch.cy), h); }
      }
      pinch = { d, cx, cy };
    }
    limits(); touch();
  });
  const up = e => {
    const p = pts.get(e.pointerId); pts.delete(e.pointerId); pinch = null;
    if (!p) return;
    if (moved < 6 && performance.now() - downAt < 350 && pts.size === 0) {
      const t = performance.now(); const dbl = t - lastTap < 320; lastTap = t;
      hooks.onTap && hooks.onTap(e.clientX, e.clientY, dbl);
    }
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => {
    e.preventDefault();
    const k = Math.exp(clamp(e.deltaY, -240, 240) * (e.ctrlKey ? 0.006 : 0.0016));
    if (seat.on) seat.gfov *= k; else goal.dist *= k;
    limits(); touch();
  }, { passive: false });
  function pan(dx, dy, h) {
    const k = goal.dist * 2 * Math.tan(cur.fov * Math.PI / 360) / h;
    const sy = Math.sin(cur.yaw), cy = Math.cos(cur.yaw);
    // screen right = (cos yaw, 0, -sin yaw); screen up projected on ground = (-sin yaw, 0, -cos yaw)
    const f = k / Math.max(Math.sin(cur.pitch), 0.35);
    goal.tx += -dx * k * cy - dy * f * sy;
    goal.tz += dx * k * sy - dy * f * cy;
  }

  function flyTo(g, dur = 1.5) {
    seat.on = false;
    const from = { ...cur }; const to = { ...goal, ...g };
    to.yaw = from.yaw + wrap(to.yaw - from.yaw);
    Object.assign(goal, to); limits(); Object.assign(to, goal);
    tween = { from, to, t: 0, dur }; lastInput = now;
  }
  function enterSeat(eye, look, dur = 1.6) {
    const dx = look[0] - eye[0], dy = look[1] - eye[1], dz = look[2] - eye[2];
    const yaw = Math.atan2(-dx, -dz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
    const st = pose();
    seat.tw = { fromEye: st.eye.slice(), fromDir: st.dir.slice(), fromFov: st.fov, t: 0, dur };
    seat.on = true; seat.eye = eye.slice(); seat.yaw = seat.gyaw = yaw; seat.pitch = seat.gpitch = pitch; seat.fov = seat.gfov = 62;
    lastInput = now;
  }
  function leaveSeat(g) { if (!seat.on) return; const st = pose(); seat.on = false; seat.tw = null; exitTw = { fromEye: st.eye.slice(), fromDir: st.dir.slice(), fromFov: st.fov, t: 0, dur: 1.3 }; if (g) { Object.assign(goal, g); limits(); Object.assign(cur, goal); } }
  let exitTw = null;

  function orbitPose(c) {
    const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    const eye = [c.tx + c.dist * cp * Math.sin(c.yaw), c.dist * sp, c.tz + c.dist * cp * Math.cos(c.yaw)];
    const d = [c.tx - eye[0], -eye[1], c.tz - eye[2]]; const l = Math.hypot(...d);
    return { eye, dir: [d[0] / l, d[1] / l, d[2] / l], fov: c.fov };
  }
  function seatPose() {
    const cp = Math.cos(seat.pitch);
    return { eye: seat.eye, dir: [-Math.sin(seat.yaw) * cp, Math.sin(seat.pitch), -Math.cos(seat.yaw) * cp], fov: seat.fov };
  }
  let last = { eye: [0, 1000, 1000], dir: [0, -0.7, -0.7], fov: 34 };
  function pose() { return last; }
  const mixPose = (a, b, k) => {
    const d = [lerp(a.dir[0], b.dir[0], k), lerp(a.dir[1], b.dir[1], k), lerp(a.dir[2], b.dir[2], k)]; const l = Math.hypot(...d) || 1;
    return { eye: [lerp(a.eye[0], b.eye[0], k), lerp(a.eye[1], b.eye[1], k), lerp(a.eye[2], b.eye[2], k)], dir: [d[0] / l, d[1] / l, d[2] / l], fov: lerp(a.fov, b.fov, k) };
  };

  const off = { x: 0, y: 0 };
  function update(dt, t, aspect, reduceMotion, offGoal) {
    now = t;
    let moving = false;
    if (tween) {
      tween.t += dt / tween.dur; const k = ease(clamp(tween.t, 0, 1));
      for (const key of ['tx', 'tz', 'yaw', 'pitch', 'fov']) cur[key] = lerp(tween.from[key], tween.to[key], k);
      cur.dist = Math.exp(lerp(Math.log(tween.from.dist), Math.log(tween.to.dist), k));
      if (tween.t >= 1) tween = null;
      moving = true;
    } else {
      if (!seat.on && !flat && autoOrbit && !reduceMotion && t - lastInput > 6 && pts.size === 0) { goal.yaw += dt * 0.018; }
      const a = 1 - Math.exp(-dt * 9);
      for (const key of ['tx', 'tz', 'pitch', 'fov']) { const d = goal[key] - cur[key]; if (Math.abs(d) > 1e-4) moving = true; cur[key] += d * a; }
      const dy = goal.yaw - cur.yaw; if (Math.abs(dy) > 1e-5) moving = true; cur.yaw += dy * a;
      const dl = Math.log(goal.dist / cur.dist); if (Math.abs(dl) > 1e-4) moving = true; cur.dist *= Math.exp(dl * a);
    }
    let p;
    if (seat.on) {
      const a = 1 - Math.exp(-dt * 12);
      seat.yaw += (seat.gyaw - seat.yaw) * a; seat.pitch += (seat.gpitch - seat.pitch) * a; seat.fov += (seat.gfov - seat.fov) * a;
      p = seatPose();
      if (seat.tw) {
        seat.tw.t += dt / seat.tw.dur; const k = ease(clamp(seat.tw.t, 0, 1));
        p = mixPose({ eye: seat.tw.fromEye, dir: seat.tw.fromDir, fov: seat.tw.fromFov }, p, k);
        if (seat.tw.t >= 1) seat.tw = null;
      }
      moving = true;
    } else {
      p = orbitPose(cur);
      if (exitTw) {
        exitTw.t += dt / exitTw.dur; const k = ease(clamp(exitTw.t, 0, 1));
        p = mixPose({ eye: exitTw.fromEye, dir: exitTw.fromDir, fov: exitTw.fromFov }, p, k);
        if (exitTw.t >= 1) exitTw = null;
        moving = true;
      }
    }
    last = p;
    const hgt = Math.max(p.eye[1], 1);
    const near = seat.on && !seat.tw ? 0.45 : clamp(hgt * 0.04, 0.6, 60);
    const far = Math.max(14000, hgt * 2.4);   // from far above the ground must still be inside the far plane
    const view = m4.lookAt(p.eye, [p.eye[0] + p.dir[0], p.eye[1] + p.dir[1], p.eye[2] + p.dir[2]], [0, 1, 0]);
    // keep the horizontal field of view sane on tall phone screens
    const fovy = fovyFor(p.fov, aspect);
    const proj = m4.persp(fovy, aspect, near, far);
    // keep the subject clear of the cards: shift the picture's centre (in clip units)
    const og = offGoal || { x: 0, y: 0 }; const oa = 1 - Math.exp(-dt * 5);
    if (Math.abs(og.x - off.x) + Math.abs(og.y - off.y) > 1e-4) { off.x += (og.x - off.x) * oa; off.y += (og.y - off.y) * oa; moving = true; }
    proj[8] = -off.x; proj[9] = -off.y;
    const vp = m4.mul(proj, view);
    return { eye: new Float32Array(p.eye), dir: p.dir, vp, invVp: m4.invert(vp), moving, fovy, aspect, seat: seat.on, settled: seat.on && !seat.tw, near, far, proj };
  }
  // metres of camera distance that show the ground at k CSS px per metre on a canvas h px tall (flat view)
  const flatDist = (k, h, aspect) => (h / 2) / (Math.tan(fovyFor(FLAT.fov, aspect) / 2) * k);
  return { cur, goal, seat, flatDist, setFlat: v => { flat = !!v; }, isFlat: () => flat, flying: () => !!tween, flyTo, enterSeat, leaveSeat, update, snap: g => { Object.assign(goal, g); limits(); Object.assign(cur, goal); tween = null; }, setAuto: v => { autoOrbit = v; }, poke: () => { lastInput = now; } };
}

// vertical field of view in radians; tall phone screens get a wider one so the sides stay sane
export function fovyFor(fovDeg, aspect) {
  let fovy = fovDeg * Math.PI / 180;
  if (aspect < 1) fovy = 2 * Math.atan(Math.tan(fovy / 2) / Math.max(aspect, 0.45) * 0.72);
  return fovy;
}

// ray from a screen point (CSS px) using the inverse view-projection
export function rayFrom(invVp, x, y, w, h) {
  const nx = x / w * 2 - 1, ny = 1 - y / h * 2;
  const a = m4.proj(invVp, nx, ny, -1), b = m4.proj(invVp, nx, ny, 1);
  const o = [a[0] / a[3], a[1] / a[3], a[2] / a[3]], e = [b[0] / b[3], b[1] / b[3], b[2] / b[3]];
  const d = [e[0] - o[0], e[1] - o[1], e[2] - o[2]]; const l = Math.hypot(...d);
  return { o, d: [d[0] / l, d[1] / l, d[2] / l] };
}
