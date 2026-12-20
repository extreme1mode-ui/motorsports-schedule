// Chooses which seats and which people on foot are drawn as real 3D figures: the ones nearest to where the viewer is.
// Seat grid: 0.52 m per seat along the stand, one row per step, an aisle two seats wide every 18 seats.
// The stand shader draws the same grid flat beyond the radius reported here, so the two meet without a gap.
const SEATW = 0.52;
export const isAisle = (j) => (((j + 9) % 18) + 18) % 18 < 2;
const rnd3 = (a, b, c) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
function inRing(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function createCrowd(R, meta) {
  const ST = Object.keys(meta.stands).map((id, i) => {
    const s = meta.stands[id]; let rad = 0;
    for (const [x, z] of s.ring) rad = Math.max(rad, Math.hypot(x - s.cc[0], z - s.cc[1]));
    return { id, i, cc: s.cc, ax: s.ax, dn: s.dn, d0: s.d0, dr: s.dr, rr: s.rr, frontH: s.frontH, rowsN: s.rowsN, ring: s.ring, rad, yaw: Math.atan2(-s.dn[0], -s.dn[1]) };
  });
  const byId = Object.fromEntries(ST.map(s => [s.id, s]));
  const seatXYZ = (s, k, j, out) => {
    const depth = s.d0 + (k + 0.66) * s.dr, u = (j + 0.5) * SEATW;
    out[0] = s.cc[0] + s.dn[0] * depth + s.ax[0] * u; out[1] = s.frontH + k * s.rr; out[2] = s.cc[1] + s.dn[1] * depth + s.ax[1] * u; return out;
  };
  const seatOk = (s, k, j) => {
    if (k < 0 || k >= s.rowsN || isAisle(j)) return false;
    const p = seatXYZ(s, k, j, [0, 0, 0]);
    return inRing(p[0] + s.ax[0] * 0.24, p[2] + s.ax[1] * 0.24, s.ring) && inRing(p[0] - s.ax[0] * 0.24, p[2] - s.ax[1] * 0.24, s.ring)
      && inRing(p[0] - s.dn[0] * 0.30, p[2] - s.dn[1] * 0.30, s.ring) && inRing(p[0] + s.dn[0] * 0.10, p[2] + s.dn[1] * 0.10, s.ring);
  };
  // the seat nearest to a point of a stand, and where a head is when someone sits in it
  function seatNear(id, x, z) {
    const s = byId[id];
    const k0 = Math.round(((x - s.cc[0]) * s.dn[0] + (z - s.cc[1]) * s.dn[1] - s.d0) / s.dr - 0.66), j0 = Math.floor(((x - s.cc[0]) * s.ax[0] + (z - s.cc[1]) * s.ax[1]) / SEATW);
    for (let ring = 0; ring < 40; ring++) for (let dk = -Math.min(ring, 3); dk <= Math.min(ring, 3); dk++) for (const dj of ring ? [-ring, ring] : [0]) {
      const k = Math.min(s.rowsN - 1, Math.max(0, k0 + dk)), j = j0 + dj;
      if (seatOk(s, k, j)) { const p = seatXYZ(s, k, j, [0, 0, 0]); return { s, k, j, eye: [p[0] + s.dn[0] * 0.03, p[1] + 1.16, p[2] + s.dn[1] * 0.03] }; }
    }
    return null;
  }

  const seatOut = new Float32Array(R.MAXSEAT * 6), walkOut = new Float32Array(R.MAXWALK * 6);
  const W = R.walkers, NW = W.length / 4;
  const RM = 72;
  // Within each detail level, order the figures by the direction they lie in from the viewer (12 sectors of 30 degrees,
  // plus one bucket for those right beside the viewer). The renderer then draws only the sectors the camera faces.
  const tmp = new Float32Array(Math.max(R.MAXSEAT, R.MAXWALK) * 6);
  function sectorise(buf, bounds, fx, fz) {
    const res = [];
    for (let g = 0; g < bounds.length - 1; g++) {
      const s0 = bounds[g], s1 = bounds[g + 1], cnt = new Uint32Array(14), bk = new Uint8Array(Math.max(0, s1 - s0));
      for (let i = s0; i < s1; i++) {
        const dx = buf[i * 6] - fx, dz = buf[i * 6 + 2] - fz;
        const b = dx * dx + dz * dz < 2.6 ? 0 : 1 + Math.min(11, Math.max(0, Math.floor((Math.atan2(dx, dz) + Math.PI) / (Math.PI / 6))));
        bk[i - s0] = b; cnt[b + 1]++;
      }
      for (let k = 1; k < 14; k++) cnt[k] += cnt[k - 1];
      const off = Array.from(cnt, v => v + s0), cur = cnt.slice(0, 13);
      tmp.set(buf.subarray(s0 * 6, s1 * 6));
      for (let i = 0; i < s1 - s0; i++) buf.set(tmp.subarray(i * 6, i * 6 + 6), (s0 + cur[bk[i]]++) * 6);
      res.push(off);
    }
    return res;
  }
  function fillSeats(fx, fy, fz, N, own, hi, mid) {
    const cd = [], cs = [], ck = [], cj = [];
    for (const s of ST) {
      if (Math.hypot(fx - s.cc[0], fz - s.cc[1]) > s.rad + RM) continue;
      const du = (fx - s.cc[0]) * s.ax[0] + (fz - s.cc[1]) * s.ax[1], dd = (fx - s.cc[0]) * s.dn[0] + (fz - s.cc[1]) * s.dn[1] - s.d0;
      const k0 = Math.max(0, Math.floor((dd - RM) / s.dr)), k1 = Math.min(s.rowsN - 1, Math.ceil((dd + RM) / s.dr));
      const j0 = Math.floor((du - RM) / SEATW), j1 = Math.ceil((du + RM) / SEATW);
      for (let k = k0; k <= k1; k++) {
        const y = s.frontH + k * s.rr, depth = s.d0 + (k + 0.66) * s.dr, bx = s.cc[0] + s.dn[0] * depth, bz = s.cc[1] + s.dn[1] * depth, dy2 = (y - fy) * (y - fy);
        for (let j = j0; j <= j1; j++) {
          if (isAisle(j)) continue;
          const u = (j + 0.5) * SEATW, x = bx + s.ax[0] * u, z = bz + s.ax[1] * u, d2 = (x - fx) * (x - fx) + dy2 + (z - fz) * (z - fz);
          if (d2 > RM * RM) continue;
          cd.push(d2); cs.push(s.i); ck.push(k); cj.push(j);
        }
      }
    }
    const order = Uint32Array.from(cd.keys()).sort((a, b) => cd[a] - cd[b]);
    let n = 0, radius = RM; const p = [0, 0, 0];
    for (const i of order) {
      if (n >= N) { radius = Math.sqrt(cd[i]); break; }
      const s = ST[cs[i]], k = ck[i], j = cj[i];
      if (!seatOk(s, k, j)) continue;
      seatXYZ(s, k, j, p);
      let flag = 0;
      // the viewer's own seat stays empty; so do the seats either side and the two straight ahead, so that what
      // fills the picture is the view from the seat and not a neighbour's shoulder
      if (own && own.s === s) {
        if (j === own.j && k === own.k) flag = 3;
        else if (k === own.k && Math.abs(j - own.j) === 1) flag = 1;
        else if (k < own.k && k >= own.k - 3) {
          const vx = p[0] - fx, vz = p[2] - fz, vl = Math.hypot(vx, vz) || 1;
          if (vl < 3.4 && (vx * own.dir[0] + vz * own.dir[1]) / vl > 0.93) flag = 1;
        }
      }
      const o = n * 6; seatOut[o] = p[0]; seatOut[o + 1] = p[1]; seatOut[o + 2] = p[2]; seatOut[o + 3] = s.yaw; seatOut[o + 4] = rnd3(j, k, s.i); seatOut[o + 5] = flag; n++;
    }
    const h = Math.min(hi, n), m = Math.min(mid, n - h);
    const sect = own && n ? sectorise(seatOut, [0, h, h + m, n], fx, fz) : null;
    R.setSeats(seatOut, n, [fx, fy, fz, n ? radius : 0], hi, mid, sect);
    return n;
  }
  const wd = new Float32Array(NW), wi = new Uint32Array(NW);
  function fillWalkers(fx, fz, M, reach, nearN, fromSeat) {
    let c = 0;
    for (let i = 0; i < NW; i++) { const dx = W[i * 4] - fx, dz = W[i * 4 + 1] - fz, d2 = dx * dx + dz * dz; if (d2 < reach * reach) { wd[i] = d2; wi[c++] = i; } }
    const idx = wi.subarray(0, c).slice().sort((a, b) => wd[a] - wd[b]);
    const n = Math.min(M, c);
    for (let q = 0; q < n; q++) { const i = idx[q], o = q * 6; walkOut[o] = W[i * 4]; walkOut[o + 1] = 0; walkOut[o + 2] = W[i * 4 + 1]; walkOut[o + 3] = W[i * 4 + 2]; walkOut[o + 4] = W[i * 4 + 3]; walkOut[o + 5] = 2; }
    const nn = Math.min(nearN, n);
    R.setWalkers(walkOut, n, nearN, fromSeat && n ? sectorise(walkOut, [0, nn, n], fx, fz) : null);
    return n;
  }

  let last = { key: '', x: 1e9, y: 0, z: 1e9 }, counts = { seats: 0, walkers: 0 };
  // called every frame; does work only when the viewer has moved to a new place
  function update(cam, state, budget) {
    const seat = state.seat ? byId[state.seat] : null;
    let fx, fy, fz, key, own = null;
    if (seat) { [fx, fy, fz] = cam.seat.eye; key = 's' + state.seat; }
    else {
      const near = cam.cur.dist < (last.key === 'o' ? 600 : 520);
      key = near ? 'o' : 'f'; fx = cam.cur.tx; fy = 0; fz = cam.cur.tz;
    }
    key += '|' + budget.seats + '|' + budget.walkers + '|' + budget.seatHi;
    const moved = Math.hypot(fx - last.x, fy - last.y, fz - last.z);
    if (key === last.fullKey && (key[0] === 'f' || moved < (seat ? 0.05 : 12))) return counts;
    last = { key: key[0], fullKey: key, x: fx, y: fy, z: fz };
    if (key[0] === 'f') { R.setSeats(seatOut, 0, [0, 0, 0, 0]); R.setWalkers(walkOut, 0); counts = { seats: 0, walkers: 0 }; return counts; }
    if (seat) { const sn = seatNear(state.seat, fx, fz); if (sn) own = { ...sn, dir: [-Math.sin(cam.seat.gyaw), -Math.cos(cam.seat.gyaw)] }; }
    // seats become 3D figures only when sitting in a stand; from the air the whole stand keeps one look
    counts = { seats: fillSeats(fx, fy, fz, seat ? budget.seats : 0, own, seat ? budget.seatHi : 0, budget.seatMid), walkers: fillWalkers(fx, fz, budget.walkers, seat ? 420 : 700, seat ? budget.walkNear : Math.round(budget.walkNear * 0.5), !!seat) };
    return counts;
  }
  return { update, seatNear, counts: () => counts };
}
