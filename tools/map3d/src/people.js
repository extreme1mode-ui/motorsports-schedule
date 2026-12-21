// Seats, seated spectators and people on foot. Local space: +z is where the person faces, y is up,
// the origin is on the floor under the seat (or under the feet). Vertex: x, y, z, nx, ny, nz, part, shade.
const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function builder() {
  const out = [];
  let AO = 1, GRP = 0;   // GRP: 0 body, 1 left arm, 2 right arm, 3 head and neck (stored as a quarter step on the part number)
  // counter-clockwise seen from outside, whatever order the caller used
  const tri = (a, b, c, na, nb, nc, part) => {
    const g = cross(sub(b, a), sub(c, a)); const s = g[0] * (na[0] + nb[0] + nc[0]) + g[1] * (na[1] + nb[1] + nc[1]) + g[2] * (na[2] + nb[2] + nc[2]);
    const pt = part + GRP * 0.25;
    if (s < 0) out.push(...a, ...na, pt, AO, ...c, ...nc, pt, AO, ...b, ...nb, pt, AO); else out.push(...a, ...na, pt, AO, ...b, ...nb, pt, AO, ...c, ...nc, pt, AO);
  };
  const flat = (a, b, c, part) => { const n = nrm(cross(sub(b, a), sub(c, a))); tri(a, b, c, n, n, n, part); };
  const quad = (a, b, c, d, part) => { flat(a, b, c, part); flat(a, c, d, part); };
  // axis-aligned box; skip = faces to leave out ('x+','x-','y+','y-','z+','z-')
  const box = (c, h, part, skip = '') => {
    const P = (sx, sy, sz) => [c[0] + sx * h[0], c[1] + sy * h[1], c[2] + sz * h[2]];
    const F = { 'x+': [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], 'x-': [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]], 'y+': [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
      'y-': [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]], 'z+': [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], 'z-': [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] };
    for (const k in F) { if (skip.includes(k)) continue; const q = F[k].map(s => P(...s)); quad(q[0], q[1], q[2], q[3], part); }
  };
  // a limb: prism with n sides from a to b, smooth normals, radius ra → rb, no caps
  const limb = (a, b, ra, rb, part, n = 4) => {
    const ax = nrm(sub(b, a)); const ref = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = nrm(cross(ax, ref)), v = cross(ax, u);
    const ring = (c, r) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, d = [u[0] * Math.cos(t) + v[0] * Math.sin(t), u[1] * Math.cos(t) + v[1] * Math.sin(t), u[2] * Math.cos(t) + v[2] * Math.sin(t)]; return [[c[0] + d[0] * r, c[1] + d[1] * r, c[2] + d[2] * r], d]; });
    const A = ring(a, ra), B = ring(b, rb);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(A[i][0], B[i][0], B[j][0], A[i][1], B[i][1], B[j][1], part); tri(A[i][0], B[j][0], A[j][0], A[i][1], B[j][1], A[j][1], part); }
  };
  // ellipsoid: octahedron subdivided `level` times (1 → 32 triangles, 2 → 128), smooth normals; keep(dir) can drop faces
  const ball = (c, r, part, level = 1, keep = null) => {
    const v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    let faces = [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]].map(f => f.map(i => v[i]));
    const mid = (a, b) => nrm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
    for (let l = 0; l < level; l++) { const nf = []; for (const [A, B, C] of faces) { const ab = mid(A, B), bc = mid(B, C), ca = mid(C, A); nf.push([A, ab, ca], [ab, B, bc], [ca, bc, C], [ab, bc, ca]); } faces = nf; }
    const put = (p) => [c[0] + p[0] * r[0], c[1] + p[1] * r[1], c[2] + p[2] * r[2]];
    const nn = (p) => nrm([p[0] / r[0], p[1] / r[1], p[2] / r[2]]);
    for (const t of faces) {
      if (keep && !keep(nrm([t[0][0] + t[1][0] + t[2][0], t[0][1] + t[1][1] + t[2][1], t[0][2] + t[1][2] + t[2][2]]))) continue;
      tri(put(t[0]), put(t[1]), put(t[2]), nn(t[0]), nn(t[1]), nn(t[2]), part);
    }
  };
  // torso (lo): 8-sided, tapered, with a sloping shoulder cap up to the neck
  const torso = (y0, y1, z0, lean, r0, r1, part, n = 8) => {
    const ring = (y, z, r) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return [[Math.cos(t) * r[0], y, z + Math.sin(t) * r[1]], nrm([Math.cos(t) / r[0], 0, Math.sin(t) / r[1]])]; });
    const A = ring(y0, z0, r0), B = ring(y1, z0 + lean, r1); const top = [0, y1 + 0.075, z0 + lean];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      tri(A[i][0], B[j][0], B[i][0], A[i][1], B[j][1], B[i][1], part); tri(A[i][0], A[j][0], B[j][0], A[i][1], A[j][1], B[j][1], part);
      const nu = nrm([B[i][1][0] * 0.5, 0.86, B[i][1][2] * 0.5]), nv = nrm([B[j][1][0] * 0.5, 0.86, B[j][1][2] * 0.5]);
      tri(B[i][0], B[j][0], top, nu, nv, [0, 1, 0], part);
    }
  };
  // a turned shape around the vertical: rings of [y, z, rx, rz], smooth normals that follow the profile
  const lathe = (rings, n, part, aos) => {
    const R = rings.map((g, k) => {
      const p = rings[Math.max(0, k - 1)], q = rings[Math.min(rings.length - 1, k + 1)];
      const slope = -((q[2] + q[3]) - (p[2] + p[3])) * 0.5 / Math.max(q[0] - p[0], 1e-4);
      return Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return [[Math.cos(t) * g[2], g[0], g[1] + Math.sin(t) * g[3]], nrm([Math.cos(t) / g[2] * g[3], slope, Math.sin(t)])]; });
    });
    for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, A = R[k], B = R[k + 1]; const keepAO = AO; if (aos) AO = (aos[k] + aos[k + 1]) / 2;
      tri(A[i][0], B[j][0], B[i][0], A[i][1], B[j][1], B[i][1], part); tri(A[i][0], A[j][0], B[j][0], A[i][1], A[j][1], B[j][1], part); AO = keepAO;
    }
  };
  return { out, box, limb, ball, torso, lathe, quad, ao: (v) => { AO = v; }, grp: (g) => { GRP = g; } };
}
const STRIDE = 8;
function seatParts(b) {
  b.ao(0.78);
  b.box([0, 0.435, 0.01], [0.215, 0.022, 0.20], 0);                       // pan
  b.box([0, 0.640, -0.215], [0.215, 0.20, 0.020], 0, 'y-');                // back
  b.ao(0.6);
  b.box([0, 0.37, -0.12], [0.26, 0.028, 0.028], 5, 'x+x-');                // the rail the row of seats is bolted to
  b.box([0.2, 0.185, -0.12], [0.022, 0.185, 0.022], 5, 'y+y-');            // its foot
  b.ao(1);
}

// Seat and the person in it. The first `seatVerts` vertices are the seat alone.
// part: 0 seat · 1 shirt · 2 head with a painted hairline (lo) · 3 bare skin · 4 trousers · 5 seat frame · 6 shoe
//       7 hair · 8 cap brim · 9 long hair · 10 head (hi; the hair is its own shape)
export function seatedMesh() {
  const b = builder(); seatParts(b);
  const seatVerts = b.out.length / STRIDE;
  b.ao(0.9); b.torso(0.46, 0.97, -0.085, -0.02, [0.165, 0.105], [0.195, 0.095], 1);
  b.ao(1); b.grp(3); b.ball([0, 1.125, -0.095], [0.098, 0.118, 0.108], 2); b.grp(0);
  b.ao(0.75); b.grp(3); b.limb([0, 0.99, -0.10], [0, 1.06, -0.10], 0.05, 0.045, 3, 4); b.grp(0);         // neck
  for (const s of [-1, 1]) {
    b.ao(0.95); b.grp(s < 0 ? 1 : 2); b.limb([s * 0.215, 0.935, -0.10], [s * 0.235, 0.67, -0.03], 0.052, 0.042, 1, 5); b.grp(0);   // upper arm
    b.ao(0.9); b.grp(s < 0 ? 1 : 2); b.limb([s * 0.235, 0.67, -0.03], [s * 0.10, 0.60, 0.15], 0.040, 0.034, 3, 5); b.grp(0);      // forearm resting on the thigh
    b.ao(0.85); b.limb([s * 0.095, 0.52, -0.08], [s * 0.105, 0.535, 0.30], 0.078, 0.062, 4, 5);   // thigh
    b.ao(0.7); b.limb([s * 0.105, 0.535, 0.30], [s * 0.105, 0.06, 0.33], 0.058, 0.045, 4, 5);     // shin
    b.ao(0.6); b.box([s * 0.105, 0.035, 0.37], [0.045, 0.035, 0.10], 6, 'y-z-');                  // shoe
  }
  return { v: new Float32Array(b.out), seatVerts, verts: b.out.length / STRIDE };
}
// The same person with rounded shapes, for the few seats right around the viewer.
export function seatedMeshHi() {
  const b = builder(); seatParts(b);
  const seatVerts = b.out.length / STRIDE;
  b.lathe([[0.45, -0.07, 0.165, 0.118], [0.60, -0.082, 0.150, 0.100], [0.80, -0.092, 0.178, 0.108], [0.925, -0.096, 0.192, 0.098], [0.985, -0.096, 0.118, 0.074], [1.012, -0.096, 0.052, 0.050]], 12, 1, [0.72, 0.82, 0.95, 1, 1, 0.9]);
  b.ao(0.74); b.grp(3); b.lathe([[1.005, -0.096, 0.047, 0.047], [1.075, -0.094, 0.044, 0.046]], 8, 3); b.grp(0);
  b.ao(1); b.grp(3); b.ball([0, 1.128, -0.090], [0.094, 0.116, 0.104], 10, 2); b.grp(0);
  b.grp(3); b.ball([0, 1.112, 0.012], [0.014, 0.022, 0.020], 10, 1); b.grp(0);
  const hair = (d) => (d[1] > 0.16 || d[2] < -0.28) && !(d[2] > 0.48 && d[1] < 0.66);
  b.grp(3); b.ball([0, 1.137, -0.098], [0.101, 0.119, 0.110], 7, 2, hair); b.grp(0);
  b.ao(0.85); b.grp(3); b.ball([0, 1.035, -0.168], [0.088, 0.115, 0.046], 9, 1); b.grp(0);
  b.ao(1); b.grp(3); b.box([0, 1.168, 0.035], [0.078, 0.007, 0.062], 8); b.grp(0);
  for (const s of [-1, 1]) {
    b.ao(1); b.ball([s * 0.196, 0.926, -0.096], [0.054, 0.052, 0.054], 1, 1);
    b.ao(0.95); b.grp(s < 0 ? 1 : 2); b.limb([s * 0.212, 0.925, -0.096], [s * 0.238, 0.675, -0.03], 0.051, 0.043, 1, 8); b.grp(0);
    b.ao(0.9); b.grp(s < 0 ? 1 : 2); b.ball([s * 0.238, 0.675, -0.03], [0.043, 0.043, 0.043], 3, 1); b.grp(0);
    b.grp(s < 0 ? 1 : 2); b.limb([s * 0.238, 0.675, -0.03], [s * 0.105, 0.603, 0.145], 0.040, 0.031, 3, 8); b.grp(0);
    b.grp(s < 0 ? 1 : 2); b.ball([s * 0.085, 0.600, 0.168], [0.042, 0.024, 0.046], 3, 1); b.grp(0);
    b.ao(0.86); b.limb([s * 0.095, 0.525, -0.07], [s * 0.105, 0.535, 0.295], 0.082, 0.066, 4, 8);
    b.ball([s * 0.105, 0.535, 0.300], [0.066, 0.066, 0.066], 4, 1);
    b.ao(0.72); b.limb([s * 0.105, 0.535, 0.300], [s * 0.105, 0.075, 0.33], 0.058, 0.044, 4, 8);
    b.ao(0.62); b.ball([s * 0.105, 0.042, 0.372], [0.047, 0.042, 0.112], 6, 1);
  }
  return { v: new Float32Array(b.out), seatVerts, verts: b.out.length / STRIDE };
}
// Far versions: the same silhouettes with a fraction of the triangles, for seats and people a long way off.
export function seatedMeshFar() {
  const b = builder();
  b.ao(0.78); b.box([0, 0.435, 0.01], [0.215, 0.022, 0.20], 0, 'y-'); b.box([0, 0.640, -0.215], [0.215, 0.20, 0.020], 0, 'y-');
  const seatVerts = b.out.length / STRIDE;
  b.ao(0.9); b.torso(0.46, 0.97, -0.085, -0.02, [0.20, 0.105], [0.235, 0.095], 1, 6);
  b.ao(1); b.grp(3); b.ball([0, 1.125, -0.095], [0.098, 0.118, 0.108], 2); b.grp(0);
  b.ao(0.82); b.box([0, 0.525, 0.11], [0.165, 0.07, 0.20], 4, 'y-z-');
  b.ao(0.7); b.box([0, 0.26, 0.315], [0.155, 0.26, 0.05], 4, 'y+y-');
  return { v: new Float32Array(b.out), seatVerts, verts: b.out.length / STRIDE };
}
export function standingMeshFar() {
  const b = builder();
  b.ao(0.95); b.torso(0.88, 1.40, 0.0, 0.0, [0.21, 0.10], [0.24, 0.095], 1, 6);
  b.ao(1); b.grp(3); b.ball([0, 1.565, 0.0], [0.098, 0.118, 0.108], 2, 0); b.grp(0);
  b.ao(0.75); b.box([0, 0.45, 0.0], [0.15, 0.45, 0.07], 4, 'y+y-');
  return { v: new Float32Array(b.out), seatVerts: 0, verts: b.out.length / STRIDE };
}
export function standingMesh() {
  const b = builder();
  b.ao(0.95); b.torso(0.88, 1.40, 0.0, 0.0, [0.165, 0.10], [0.195, 0.095], 1);
  b.ao(1); b.grp(3); b.ball([0, 1.565, 0.0], [0.098, 0.118, 0.108], 2); b.grp(0);
  b.ao(0.75); b.grp(3); b.limb([0, 1.42, 0.0], [0, 1.49, 0.0], 0.05, 0.045, 3, 4); b.grp(0);
  for (const s of [-1, 1]) {
    b.ao(0.95); b.grp(s < 0 ? 1 : 2); b.limb([s * 0.215, 1.365, 0.0], [s * 0.245, 1.09, 0.01], 0.052, 0.042, 1, 5); b.grp(0);
    b.ao(0.9); b.grp(s < 0 ? 1 : 2); b.limb([s * 0.245, 1.09, 0.01], [s * 0.235, 0.84, 0.07], 0.040, 0.034, 3, 5); b.grp(0);
    b.ao(0.8); b.limb([s * 0.085, 0.90, 0.0], [s * 0.095, 0.48, 0.02], 0.082, 0.060, 4, 5);
    b.ao(0.68); b.limb([s * 0.095, 0.48, 0.02], [s * 0.095, 0.06, 0.0], 0.058, 0.045, 4, 5);
    b.ao(0.55); b.box([s * 0.095, 0.035, 0.04], [0.045, 0.035, 0.10], 6, 'y-');
  }
  return { v: new Float32Array(b.out), seatVerts: 0, verts: b.out.length / STRIDE };
}

// Trees. Vertex: x, y, z, part (0 canopy, 1 trunk), lobe centre x, y, z (for the normal), lobe shade.
export function treeMeshHi() {
  const out = [];
  const v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const f = [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]];
  const mid = (a, b) => nrm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const lobe = (c, r, shade) => {
    for (const [a, b, cc] of f) {
      const A = v[a], B = v[b], C = v[cc], ab = mid(A, B), bc = mid(B, C), ca = mid(C, A);
      for (const t of [[A, ab, ca], [ab, B, bc], [ca, bc, C], [ab, bc, ca]]) for (const p of t) {
        const k = 1 + 0.16 * Math.sin(p[0] * 7.1 + p[1] * 5.3 + p[2] * 6.7 + c[0]);
        // the underside of a crown is flatter than the top
        const py = p[1] < 0 ? p[1] * 0.55 : p[1];
        out.push(c[0] + p[0] * r[0] * k, c[1] + py * r[1] * k, c[2] + p[2] * r[2] * k, 0, c[0], c[1] - r[1] * 0.3, c[2], shade);
      }
    }
  };
  // a broad crown: one big lobe and five around it, like the rain trees along Singapore's roads
  lobe([0, 7.0, 0], [2.1, 1.9, 2.1], 1.0);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.4, d = 1.45 + rnd() * 0.35; lobe([Math.cos(a) * d, 5.7 + rnd() * 0.9, Math.sin(a) * d], [1.4 + rnd() * 0.3, 1.25 + rnd() * 0.3, 1.4 + rnd() * 0.3], 0.80 + rnd() * 0.25); }
  const prism = (a, b, ra, rb) => {
    const n = 5; const ax = nrm(sub(b, a)); const ref = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; const u = nrm(cross(ax, ref)), w = cross(ax, u);
    const P = (c, r, i) => { const t = i / n * Math.PI * 2; return [c[0] + (u[0] * Math.cos(t) + w[0] * Math.sin(t)) * r, c[1] + (u[1] * Math.cos(t) + w[1] * Math.sin(t)) * r, c[2] + (u[2] * Math.cos(t) + w[2] * Math.sin(t)) * r]; };
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n; let T = [P(a, ra, i), P(b, rb, i), P(b, rb, j), P(a, ra, i), P(b, rb, j), P(a, ra, j)];
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      for (let q = 0; q < 6; q += 3) {
        const g = cross(sub(T[q + 1], T[q]), sub(T[q + 2], T[q])), o = sub(T[q], m), o2 = sub(o, [ax[0] * (o[0] * ax[0] + o[1] * ax[1] + o[2] * ax[2]), ax[1] * (o[0] * ax[0] + o[1] * ax[1] + o[2] * ax[2]), ax[2] * (o[0] * ax[0] + o[1] * ax[1] + o[2] * ax[2])]);
        const tri3 = g[0] * o2[0] + g[1] * o2[1] + g[2] * o2[2] < 0 ? [T[q], T[q + 2], T[q + 1]] : [T[q], T[q + 1], T[q + 2]];
        for (const p of tri3) { const along = (p[0] - a[0]) * ax[0] + (p[1] - a[1]) * ax[1] + (p[2] - a[2]) * ax[2]; out.push(p[0], p[1], p[2], 1, a[0] + ax[0] * along, a[1] + ax[1] * along, a[2] + ax[2] * along, 1); }
      }
    }
  };
  prism([0, 0, 0], [0, 4.3, 0], 0.30, 0.20);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 1.1; prism([0, 3.9, 0], [Math.cos(a) * 1.4, 5.7, Math.sin(a) * 1.4], 0.15, 0.07); }
  return new Float32Array(out);
}
export function treeMeshLo() {
  const out = [];
  const v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const f = [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]];
  const mid = (a, b) => nrm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
  for (const [a, b, c] of f) {
    const A = v[a], B = v[b], C = v[c], ab = mid(A, B), bc = mid(B, C), ca = mid(C, A);
    for (const t of [[A, ab, ca], [ab, B, bc], [ca, bc, C], [ab, bc, ca]]) for (const p of t) out.push(p[0] * 3.0, (p[1] < 0 ? p[1] * 1.5 : p[1] * 2.6) + 6.3, p[2] * 3.0, 0, 0, 5.6, 0, 0.92);
  }
  const r = 0.28, h = 4.4, c = [[r, r], [-r, r], [-r, -r], [r, -r]];
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; for (const p of [[a[0], 0, a[1]], [b[0], h, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]], [a[0], h, a[1]], [b[0], h, b[1]]]) out.push(p[0], p[1], p[2], 1, 0, p[1], 0, 1); }
  return new Float32Array(out);
}

// ── date palms (Sakhir): a slim trunk and a crown of arching fronds. Same vertex layout as the trees above:
// x, y, z, part (0 crown / 1 trunk), centre the shading normal is measured from (x, y, z), shade
function palmMesh(nFrond, nSeg, trunkSides) {
  const out = [];
  const H = 6.6, lean = [0.22, 0.10];
  const top = [lean[0], H, lean[1]];
  // trunk: a tapering prism that leans a little
  for (let i = 0; i < trunkSides; i++) {
    const a0 = i / trunkSides * Math.PI * 2, a1 = (i + 1) / trunkSides * Math.PI * 2;
    const P = (a, y) => { const r = 0.24 - 0.09 * (y / H); const k = y / H; return [lean[0] * k * k + Math.cos(a) * r, y, lean[1] * k * k + Math.sin(a) * r]; };
    const q = [P(a0, 0), P(a1, 0), P(a1, H), P(a0, 0), P(a1, H), P(a0, H)];
    for (const p of [q[0], q[2], q[1], q[3], q[5], q[4]]) { const k = p[1] / H; out.push(p[0], p[1], p[2], 1, lean[0] * k * k, p[1], lean[1] * k * k, 1); }
  }
  // fronds: each a strip that rises from the head, arches out and droops; drawn on both faces
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let f = 0; f < nFrond; f++) {
    const a = f / nFrond * Math.PI * 2 + rnd() * 0.5, up = f % 3 === 0 ? 1.15 : f % 3 === 1 ? 0.55 : 0.05, len = 2.7 + rnd() * 0.7, shade = 0.78 + rnd() * 0.34;
    const dx = Math.cos(a), dz = Math.sin(a), sx = -dz, sz = dx;
    const pt = t => { const r = len * t, y = H + 0.25 + up * len * 0.55 * t - (0.75 + 0.35 * up) * len * t * t; return [top[0] + dx * r, y, top[2] + dz * r]; };
    for (let s = 0; s < nSeg; s++) {
      const t0 = s / nSeg, t1 = (s + 1) / nSeg, w0 = 0.42 * Math.sin(Math.PI * (0.12 + 0.88 * t0)) + 0.04, w1 = s + 1 === nSeg ? 0.02 : 0.42 * Math.sin(Math.PI * (0.12 + 0.88 * t1)) + 0.04;
      const c0 = pt(t0), c1 = pt(t1);
      const A = [c0[0] - sx * w0, c0[1] - 0.10 * w0, c0[2] - sz * w0], B = [c0[0] + sx * w0, c0[1] - 0.10 * w0, c0[2] + sz * w0];
      const C = [c1[0] + sx * w1, c1[1] - 0.10 * w1, c1[2] + sz * w1], D = [c1[0] - sx * w1, c1[1] - 0.10 * w1, c1[2] - sz * w1];
      for (const tri of [[A, B, C], [A, C, D], [A, C, B], [A, D, C]]) for (const p of tri) out.push(p[0], p[1], p[2], 0, p[0] - dx * 0.25, p[1] - 1.0, p[2] - dz * 0.25, shade);
    }
  }
  return new Float32Array(out);
}
export function palmMeshHi() { return palmMesh(13, 4, 6); }
export function palmMeshLo() { return palmMesh(7, 2, 3); }
