import { m4, program, tex, fbo, clamp } from './glx.js';
import * as S from './shaders.js';
import { seatedMesh, seatedMeshHi, seatedMeshFar, standingMesh, standingMeshFar, treeMeshHi, treeMeshLo, palmMeshHi, palmMeshLo } from './people.js';
import LOOK from 'map3d-look';

// ── small procedural meshes ──
function carMesh() {
  // a single-seater in plain shapes. x forward, y up, z across. Vertex: pos, normal, part
  // part: 0 paint · 1 tyre · 2 rear light · 3 carbon (floor, wings, arms, halo) · 4 wheel face · 5 helmet
  const out = [];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const tri = (a, b, c, n, part) => { const g = cross(sub(b, a), sub(c, a)); const f = g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0; for (const p of f ? [a, c, b] : [a, b, c]) out.push(p[0], p[1], p[2], n[0], n[1], n[2], part); };
  // a block between two cross-sections: at x0 [y0, y1, zc, hz] and at x1 the same four numbers
  const block = (x0, s0, x1, s1, part) => {
    const P = (x, s, sy, sz) => [x, sy ? s[1] : s[0], s[2] + sz * s[3]];
    const c = [(x0 + x1) / 2, (s0[0] + s0[1] + s1[0] + s1[1]) / 4, (s0[2] + s1[2]) / 2];
    const q = (a, b, cc, d) => { const n0 = nrm(cross(sub(b, a), sub(cc, a))); const m = [(a[0] + cc[0]) / 2 - c[0], (a[1] + cc[1]) / 2 - c[1], (a[2] + cc[2]) / 2 - c[2]]; const n = n0[0] * m[0] + n0[1] * m[1] + n0[2] * m[2] < 0 ? [-n0[0], -n0[1], -n0[2]] : n0; tri(a, b, cc, n, part); tri(a, cc, d, n, part); };
    const A = [P(x0, s0, 0, -1), P(x0, s0, 0, 1), P(x0, s0, 1, 1), P(x0, s0, 1, -1)], B = [P(x1, s1, 0, -1), P(x1, s1, 0, 1), P(x1, s1, 1, 1), P(x1, s1, 1, -1)];
    q(A[0], A[1], A[2], A[3]); q(B[0], B[1], B[2], B[3]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q(A[i], A[j], B[j], B[i]); }
  };
  const wheel = (x, z, r, w) => {
    const n = 14, s = Math.sign(z);
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      const p = (a, zz) => [x + Math.cos(a) * r, 0.02 + r + Math.sin(a) * r, zz], nn = a => [Math.cos(a), Math.sin(a), 0];
      const z0 = z - w / 2, z1 = z + w / 2;
      for (const [u, v, t] of [[p(a0, z0), p(a1, z0), p(a1, z1)], [p(a0, z0), p(a1, z1), p(a0, z1)]]) { const na = nn((a0 + a1) / 2); tri(u, v, t, na, 1); }
      const zo = s > 0 ? z1 : z0, c = [x, 0.02 + r, zo];
      tri(c, p(a0, zo), p(a1, zo), [0, 0, s], 1);
      const pr = (a) => [x + Math.cos(a) * r * 0.62, 0.02 + r + Math.sin(a) * r * 0.62, zo + s * 0.012];
      tri([x, 0.02 + r, zo + s * 0.012], pr(a0), pr(a1), [0, 0, s], 4);
    }
  };
  block(-2.25, [0.09, 0.14, 0, 0.72], 1.45, [0.09, 0.14, 0, 0.42], 3);                    // floor
  block(0.35, [0.16, 0.60, 0, 0.30], 2.62, [0.20, 0.33, 0, 0.09], 0);                     // nose
  block(-2.05, [0.18, 0.48, 0, 0.13], 0.35, [0.16, 0.62, 0, 0.33], 0);                    // tub and engine cover
  block(-1.35, [0.46, 0.60, 0, 0.07], -0.25, [0.60, 0.98, 0, 0.12], 0);                   // airbox and fin
  for (const s of [-1, 1]) {
    block(-1.75, [0.14, 0.32, s * 0.40, 0.14], 0.30, [0.14, 0.52, s * 0.55, 0.21], 0);    // side pod
    block(0.30, [0.14, 0.50, s * 0.55, 0.21], 0.55, [0.20, 0.44, s * 0.50, 0.14], 3);     // its inlet
    block(-0.25, [0.66, 0.70, s * 0.26, 0.022], 0.62, [0.60, 0.64, s * 0.10, 0.022], 3);  // halo
    block(2.22, [0.07, 0.30, s * 0.93, 0.015], 2.78, [0.07, 0.20, s * 0.93, 0.015], 0);   // front wing end plate
    block(-2.72, [0.34, 0.98, s * 0.50, 0.015], -2.22, [0.34, 0.98, s * 0.50, 0.015], 0); // rear wing end plate
    for (const [x, zz] of [[1.72, 0.80], [-1.70, 0.80]]) {
      block(x - 0.28, [0.30, 0.33, s * 0.50, 0.30], x - 0.20, [0.30, 0.33, s * 0.50, 0.30], 3);   // suspension arms
      block(x + 0.12, [0.40, 0.43, s * 0.50, 0.30], x + 0.20, [0.40, 0.43, s * 0.50, 0.30], 3);
    }
    wheel(1.72, s * 0.82, 0.345, 0.33); wheel(-1.70, s * 0.80, 0.345, 0.40);
  }
  block(0.50, [0.60, 0.64, 0, 0.022], 0.68, [0.42, 0.46, 0, 0.022], 3);                   // halo centre post
  block(2.28, [0.085, 0.115, 0, 0.93], 2.78, [0.085, 0.115, 0, 0.93], 0);                 // front wing
  block(2.24, [0.15, 0.20, 0, 0.90], 2.52, [0.13, 0.17, 0, 0.90], 3);
  block(-2.70, [0.86, 0.90, 0, 0.50], -2.30, [0.80, 0.84, 0, 0.50], 3);                   // rear wing
  block(-2.66, [0.94, 0.98, 0, 0.50], -2.42, [0.91, 0.95, 0, 0.50], 0);
  block(-2.60, [0.38, 0.42, 0, 0.50], -2.34, [0.36, 0.40, 0, 0.50], 3);                   // beam wing
  block(-2.52, [0.40, 0.82, 0, 0.025], -2.36, [0.40, 0.82, 0, 0.025], 3);
  block(-2.76, [0.36, 0.48, 0, 0.07], -2.72, [0.36, 0.48, 0, 0.07], 2);                   // rain light
  // helmet
  { const c = [0.02, 0.70, 0], r = 0.125, v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    const f = [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]];
    const mid = (a, b) => nrm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
    for (const [a, b, cc] of f) { const A = v[a], B = v[b], C = v[cc], ab = mid(A, B), bc = mid(B, C), ca = mid(C, A);
      for (const t of [[A, ab, ca], [ab, B, bc], [ca, bc, C], [ab, bc, ca]]) { const pts = t.map(p => [c[0] + p[0] * r, c[1] + p[1] * r, c[2] + p[2] * r]); const g = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); const flip = g[0] * t[0][0] + g[1] * t[0][1] + g[2] * t[0][2] < 0; const ord = flip ? [0, 2, 1] : [0, 1, 2]; for (const k of ord) out.push(pts[k][0], pts[k][1], pts[k][2], t[k][0], t[k][1], t[k][2], 5); } } }
  return new Float32Array(out);
}

export const CAR_TINTS = [[0.85, 0.06, 0.05], [0.02, 0.35, 0.33], [0.95, 0.45, 0.02], [0.05, 0.12, 0.45], [0.02, 0.28, 0.16], [0.80, 0.80, 0.82], [0.05, 0.25, 0.75], [0.90, 0.25, 0.45], [0.10, 0.10, 0.11], [0.55, 0.75, 0.10], [0.95, 0.95, 0.92]];

export async function createRenderer(canvas, base, onProgress) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  if (!gl) throw new Error('nowebgl2');
  const hdrExt = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const HDR = !!hdrExt;
  const maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 0;

  // ── data ──
  const fetchBin = async (url) => {
    const r = await fetch(url); if (!r.ok) throw new Error('load ' + url);
    const total = +r.headers.get('Content-Length') || 0;
    if (!r.body || !r.body.getReader) return new Uint8Array(await r.arrayBuffer());
    const rd = r.body.getReader(); const chunks = []; let n = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); n += value.length; onProgress && onProgress(n, total); }
    const out = new Uint8Array(n); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  };
  // The buffers arrive inside a greyscale PNG (see build.py). Inflate the IDAT ourselves; if the browser has no
  // DecompressionStream, let the image decoder do it through a canvas instead.
  const unpack = async (u8, want) => {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength); let p = 8, w = 0, h = 0; const idat = [];
    while (p < u8.length) {
      const len = dv.getUint32(p), type = String.fromCharCode(u8[p + 4], u8[p + 5], u8[p + 6], u8[p + 7]);
      if (type === 'IHDR') { w = dv.getUint32(p + 8); h = dv.getUint32(p + 12); } else if (type === 'IDAT') idat.push(u8.subarray(p + 8, p + 8 + len)); else if (type === 'IEND') break;
      p += 12 + len;
    }
    const check = (d) => { if (!want) return true; if (d.length < want.len) return false; let sum = 0; for (let i = 0; i < want.len; i++) sum = (sum + d[i]) >>> 0; return sum === want.sum; };
    if (typeof DecompressionStream !== 'undefined' && new Blob([]).stream) {
      try {
        const raw = new Uint8Array(await new Response(new Blob(idat).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
        const out = new Uint8Array(w * h);
        for (let r = 0; r < h; r++) out.set(raw.subarray(r * (w + 1) + 1, (r + 1) * (w + 1)), r * w);
        if (check(out)) return out;
      } catch (e) { /* fall through to the canvas path */ }
    }
    const url = URL.createObjectURL(new Blob([u8], { type: 'image/png' }));
    try {
      const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('scene image')); i.src = url; });
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
      const px = cx.getImageData(0, 0, w, h).data; const out = new Uint8Array(w * h);
      for (let i = 0; i < w * h; i++) out[i] = px[i * 4];
      if (!check(out)) throw new Error('scene data');
      return out;
    } finally { URL.revokeObjectURL(url); }
  };
  const [meta, packed, lightImg] = await Promise.all([
    fetch(base + 'scene.json').then(r => r.json()),
    fetchBin(base + 'scene.png'),
    new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('light')); im.src = base + 'light.jpg'; }),
  ]);
  const binU8 = (await unpack(packed, meta.bin)).subarray(0, meta.bin.len);
  const bin = binU8.buffer.slice(binU8.byteOffset, binU8.byteOffset + binU8.byteLength);
  const sec = meta.sections;
  const view = (name) => new Uint8Array(bin, sec[name].off, sec[name].len);

  const buf = (data, target = gl.ARRAY_BUFFER, usage = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, usage); return b; };
  const vao = (fn) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); fn(); gl.bindVertexArray(null); return v; };

  const solidVAO = vao(() => {
    buf(view('solid_v'));
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.SHORT, false, 16, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 16, 8);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, false, 16, 11);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 16, 12);
    buf(view('solid_i'), gl.ELEMENT_ARRAY_BUFFER);
  });
  const flatVAO = (v, i) => vao(() => {
    buf(view(v));
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.SHORT, false, 8, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 8, 4);
    buf(view(i), gl.ELEMENT_ARRAY_BUFFER);
  });
  const g1VAO = flatVAO('g1_v', 'g1_i'), g2VAO = flatVAO('g2_v', 'g2_i');
  const waterVAO = vao(() => { buf(view('water_v')); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.SHORT, false, 4, 0); buf(view('water_i'), gl.ELEMENT_ARRAY_BUFFER); });
  const trackVAO = vao(() => {
    buf(view('track_v'));
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.SHORT, false, 12, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.UNSIGNED_SHORT, false, 12, 4);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.BYTE, false, 12, 6);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.UNSIGNED_BYTE, false, 12, 8);
    buf(view('track_i'), gl.ELEMENT_ARRAY_BUFFER);
  });
  // fence: quads -> indices
  const fenceCount = sec.fence_v.count;
  const fenceIdx = new Uint32Array(fenceCount / 4 * 6);
  for (let q = 0, k = 0; q < fenceCount / 4; q++) { const b = q * 4; fenceIdx[k++] = b; fenceIdx[k++] = b + 1; fenceIdx[k++] = b + 2; fenceIdx[k++] = b; fenceIdx[k++] = b + 2; fenceIdx[k++] = b + 3; }
  const fenceVAO = vao(() => {
    buf(view('fence_v'));
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, false, 12, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.UNSIGNED_SHORT, false, 12, 6);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, false, 12, 8);
    buf(fenceIdx, gl.ELEMENT_ARRAY_BUFFER);
  });
  const G = 30000;
  const groundVAO = vao(() => { buf(new Float32Array([-G, -G, G, -G, G, G, -G, -G, G, G, -G, G])); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); });
  const quadCorners = new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]);
  const lampCount = sec.lamps.count;
  const lampVAO = vao(() => {
    buf(quadCorners); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
    buf(view('lamps'));
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 20, 12); gl.vertexAttribDivisor(2, 1);
  });
  const vlampCount = sec.vlamps ? sec.vlamps.count : 0;
  const vlampVAO = vlampCount ? vao(() => {
    buf(quadCorners); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
    buf(view('vlamps'));
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 20, 12); gl.vertexAttribDivisor(2, 1);
  }) : null;
  // solids are stored cell by cell: only the cells that can be on screen are sent to the GPU
  const chunks = meta.solidChunks || [{ o: 0, n: sec.solid_i.count, b: [-1e5, 0, -1e5, 1e5, 500, 1e5] }];
  const boxIn = (vp, b, mir) => {
    const y0 = mir ? -b[4] : b[1], y1 = mir ? -b[1] : b[4]; let l = 0, r = 0, d = 0, u = 0, k = 0;
    for (let i = 0; i < 8; i++) {
      const x = i & 1 ? b[3] : b[0], y = i & 2 ? y1 : y0, z = i & 4 ? b[5] : b[2];
      const cx = vp[0] * x + vp[4] * y + vp[8] * z + vp[12], cy = vp[1] * x + vp[5] * y + vp[9] * z + vp[13], cw = vp[3] * x + vp[7] * y + vp[11] * z + vp[15];
      if (cx < -cw) l++; if (cx > cw) r++; if (cy < -cw) d++; if (cy > cw) u++; if (cw <= 0) k++;
    }
    return !(l === 8 || r === 8 || d === 8 || u === 8 || k === 8);
  };
  const visMain = [], visMirror = [];
  function pickChunks(vp, mir, out) {
    out.length = 0;
    for (const c of chunks) if (boxIn(vp, c.b, mir)) { const n = out.length; if (n && out[n - 2] + out[n - 1] === c.o) out[n - 1] += c.n; else out.push(c.o, c.n); }
    return out;
  }
  function drawChunks(list, count = true) {
    gl.bindVertexArray(solidVAO);
    for (let i = 0; i < list.length; i += 2) { gl.drawElements(gl.TRIANGLES, list[i + 1], gl.UNSIGNED_INT, list[i] * 4); stats.draws++; if (count) stats.tris += list[i + 1] / 3; }
  }
  // points spread over the water: if none of them is in view there is nothing to mirror, and the mirror pass is skipped
  const waterPts = (() => {
    const v = new Int16Array(bin.slice(sec.water_v.off, sec.water_v.off + sec.water_v.count * 4)), ix = new Uint32Array(bin.slice(sec.water_i.off, sec.water_i.off + sec.water_i.count * 4)), out = [];
    for (let t = 0; t < ix.length; t += 3) {
      const ax = v[ix[t] * 2] * 0.1, az = v[ix[t] * 2 + 1] * 0.1, bx = v[ix[t + 1] * 2] * 0.1, bz = v[ix[t + 1] * 2 + 1] * 0.1, cx = v[ix[t + 2] * 2] * 0.1, cz = v[ix[t + 2] * 2 + 1] * 0.1;
      const area = Math.abs((bx - ax) * (cz - az) - (cx - ax) * (bz - az)) / 2, n = Math.min(40, Math.max(1, Math.round(area / 1500)));
      for (let k = 0; k < n; k++) { let p = ((k * 0.61803 + 0.21) % 1), q = ((k * 0.75487 + 0.37) % 1); if (p + q > 1) { p = 1 - p; q = 1 - q; } out.push(ax + (bx - ax) * p + (cx - ax) * q, az + (bz - az) * p + (cz - az) * q); }
    }
    return new Float32Array(out);
  })();
  function waterInView(vp) {
    for (let i = 0; i < waterPts.length; i += 2) {
      const x = waterPts[i], z = waterPts[i + 1], cw = vp[3] * x + vp[11] * z + vp[15]; if (cw <= 0.5 || cw > 6000) continue;
      const cx = vp[0] * x + vp[8] * z + vp[12], cy = vp[1] * x + vp[9] * z + vp[13];
      if (Math.abs(cx) < cw * 1.08 && Math.abs(cy) < cw * 1.08) return true;
    }
    return false;
  }
  // trees: two meshes over one instance buffer, drawn cell by cell (full crown close by, a plain one far away)
  const treeCount = sec.trees.count, treeCells = meta.treeCells || [{ off: 0, n: treeCount, x: 0, z: 0, r: 1e6 }];
  const treeInstBuf = buf(view('trees'));
  const mkTree = (mesh) => vao(() => {
    buf(mesh); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 32, 16);
    gl.bindBuffer(gl.ARRAY_BUFFER, treeInstBuf); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(2, 1);
  });
  const palm = meta.treeKind === 'palm'; const treeHiM = palm ? palmMeshHi() : treeMeshHi(), treeLoM = palm ? palmMeshLo() : treeMeshLo(), treeHiVerts = treeHiM.length / 8, treeLoVerts = treeLoM.length / 8;
  const treeHiVAO = mkTree(treeHiM), treeLoVAO = mkTree(treeLoM);
  // a ground-level sphere against the view volume (generous, so nothing pops at the edge)
  const sphereIn = (vp, x, z, r) => {
    const cx = vp[0] * x + vp[8] * z + vp[12], cy = vp[1] * x + vp[9] * z + vp[13], cw = vp[3] * x + vp[11] * z + vp[15];
    const rx = Math.hypot(vp[0], vp[4], vp[8]) * r, ry = Math.hypot(vp[1], vp[5], vp[9]) * r, rw = Math.hypot(vp[3], vp[7], vp[11]) * r;
    if (cw < -rw) return false;
    if (cx - rx > cw + rw || cx + rx < -(cw + rw)) return false;
    if (cy - ry > cw + rw || cy + ry < -(cw + rw)) return false;
    return true;
  };
  // vp = null draws every cell (shadow map); hiDist = how far the full crowns reach
  function drawTreeCells(vp, eye, frac, hiDist) {
    const lo = [], hi = [];
    for (const c of treeCells) {
      const n = Math.min(c.n, Math.max(1, Math.round(c.n * frac))); if (!n) continue;
      if (vp && !noCullNow && !sphereIn(vp, c.x, c.z, c.r + 14)) continue;
      const d = eye ? Math.hypot(c.x - eye[0], c.z - eye[2], eye[1]) - c.r : 1e9;
      (d < hiDist ? hi : lo).push(c.off, n);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, treeInstBuf);
    for (const [list, v, verts] of [[hi, treeHiVAO, treeHiVerts], [lo, treeLoVAO, treeLoVerts]]) {
      if (!list.length) continue;
      gl.bindVertexArray(v);
      for (let i = 0; i < list.length; i += 2) {
        gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 16, list[i] * 16);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, verts, list[i + 1]); stats.draws++; stats.tris += verts / 3 * list[i + 1];
      }
    }
  }
  // people: seats with spectators near the viewer, and people on foot (both chosen by the page, see main.js)
  const seatM = seatedMesh(), seatHiM = seatedMeshHi(), seatFarM = seatedMeshFar(), standM = standingMesh(), standFarM = standingMeshFar(); const MAXSEAT = 3200, MAXWALK = 2200;
  const seatInst = new Float32Array(MAXSEAT * 6), walkInst = new Float32Array(MAXWALK * 6); let nSeat = 0, nSeatHi = 0, nSeatMid = 0, nWalk = 0, nWalkNear = 0; const nearSeats = new Float32Array(4);
  const seatBuf = buf(seatInst, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), walkBuf = buf(walkInst, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  const mkPeople = (mesh, instBuf) => vao(() => {
    buf(mesh.v);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
    gl.bindBuffer(gl.ARRAY_BUFFER, instBuf);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 24, 16); gl.vertexAttribDivisor(4, 1);
  });
  const seatVAO = mkPeople(seatM, seatBuf), seatHiVAO = mkPeople(seatHiM, seatBuf), seatFarVAO = mkPeople(seatFarM, seatBuf), walkVAO = mkPeople(standM, walkBuf), walkFarVAO = mkPeople(standFarM, walkBuf);
  let seatSect = null, walkSect = null;   // per detail level: 14 offsets (bucket 0 = right beside the viewer, 1-12 = 30 degree sectors around them)
  const sectVis = new Uint8Array(12);
  // seats arrive nearest first: the first `hi` get the rounded figure, the next `mid` the plain one, the rest the far one
  function setSeats(data, n, near, hi = 0, mid = 1e9, sect = null) { seatSect = sect; nSeat = Math.min(n, MAXSEAT); nSeatHi = Math.min(hi, nSeat); nSeatMid = Math.min(mid, nSeat - nSeatHi); nearSeats.set(near); if (nSeat) { gl.bindBuffer(gl.ARRAY_BUFFER, seatBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, nSeat * 6); } }
  function setWalkers(data, n, nearN = 1e9, sect = null) { walkSect = sect; nWalk = Math.min(n, MAXWALK); nWalkNear = Math.min(nearN, nWalk); if (nWalk) { gl.bindBuffer(gl.ARRAY_BUFFER, walkBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, nWalk * 6); } }
  // stage light beams (a few camera-facing strips, rebuilt by the page while an act is on)
  const MAXBEAM = 64; let beamBuf, nBeamV = 0;
  const beamVAO = vao(() => {
    beamBuf = buf(new Float32Array(MAXBEAM * 6 * 8), gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
  });
  const carV = carMesh(); const carVerts = carV.length / 7; const MAXCARS = 24;
  const carInst = new Float32Array(MAXCARS * 7); let carInstBuf;
  const carVAO = vao(() => {
    buf(carV);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
    carInstBuf = buf(carInst, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 3, gl.FLOAT, false, 28, 16); gl.vertexAttribDivisor(4, 1);
  });
  // the car model that travels with the scene (sections car_* and carf_*: the full shape for cars near the camera, a light copy for the rest)
  const carModel = sec.car_v && sec.carf_v ? {} : null;
  if (carModel) {
    const mk = (vn, inn) => {
      const o = { inst: new Float32Array(MAXCARS * 7), n: 0, count: sec[inn].count };
      o.vao = vao(() => {
        o.vbuf = buf(new Float32Array(bin.slice(sec[vn].off, sec[vn].off + sec[vn].len)));
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
        gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
        gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
        o.buf = buf(o.inst, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(3, 1);
        gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 3, gl.FLOAT, false, 28, 16); gl.vertexAttribDivisor(4, 1);
        o.ibuf = buf(new Uint16Array(bin.slice(sec[inn].off, sec[inn].off + sec[inn].len)), gl.ELEMENT_ARRAY_BUFFER);
      });
      return o;
    };
    carModel.near = mk('car_v', 'car_i'); carModel.far = mk('carf_v', 'carf_i'); carModel.frame = null;
    // the light copy at every car's place: what the water reflects
    carModel.all = { count: carModel.far.count, vao: vao(() => {
      gl.bindBuffer(gl.ARRAY_BUFFER, carModel.far.vbuf);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
      gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
      gl.bindBuffer(gl.ARRAY_BUFFER, carInstBuf);
      gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(3, 1);
      gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 3, gl.FLOAT, false, 28, 16); gl.vertexAttribDivisor(4, 1);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, carModel.far.ibuf);
    }) };
  }
  // which cars get the full shape this frame: the ones within reach of the eye, nearest first
  function splitCars(f, maxNear, reach) {
    if (carModel.frame === f) return; carModel.frame = f;
    const d = f.cars.data, n = f.cars.n, order = [];
    for (let i = 0; i < n; i++) { const dx = d[i * 7] - f.eye[0], dz = d[i * 7 + 1] - f.eye[2]; order.push([Math.sqrt(dx * dx + f.eye[1] * f.eye[1] + dz * dz), i]); }
    order.sort((a, b) => a[0] - b[0]);
    const N = carModel.near, F = carModel.far; N.n = 0; F.n = 0;
    for (const [dist, i] of order) { const t = dist < reach && N.n < maxNear ? N : F; t.inst.set(d.subarray(i * 7, i * 7 + 7), t.n * 7); t.n++; }
    for (const t of [N, F]) if (t.n) { gl.bindBuffer(gl.ARRAY_BUFFER, t.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, t.inst, 0, t.n * 7); }
  }
  // light trails behind the cars (dynamic strip per car)
  const TR_N = 8, trailV = new Float32Array(MAXCARS * (TR_N + 1) * 2 * 4); let trailBuf;
  const trailIdx = new Uint16Array(MAXCARS * TR_N * 6);
  for (let c = 0, k = 0; c < MAXCARS; c++) for (let j = 0; j < TR_N; j++) { const b = c * (TR_N + 1) * 2 + j * 2; trailIdx[k++] = b; trailIdx[k++] = b + 1; trailIdx[k++] = b + 2; trailIdx[k++] = b + 1; trailIdx[k++] = b + 3; trailIdx[k++] = b + 2; }
  const trailVAO = vao(() => { trailBuf = buf(trailV, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0); buf(trailIdx, gl.ELEMENT_ARRAY_BUFFER); });
  function drawTrails(f, mirY) {
    if (!f.cars || !f.cars.n || !f.cars.trail) return;
    const pr = P('trail', S.TRAIL_VS, S.TRAIL_FS); setCommon(pr, f, mirY);
    gl.uniform1f(pr.u.uK, (LOOK.dayTrail ? 0.25 : 0.0) + 1.6 * f.env.night);   // a circuit raced in daylight shows no glowing trail by day
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE); gl.depthMask(false);
    gl.bindVertexArray(trailVAO); gl.drawElements(gl.TRIANGLES, f.cars.n * TR_N * 6, gl.UNSIGNED_SHORT, 0); stats.draws++;
    gl.disable(gl.BLEND); gl.depthMask(true);
  }
  const emptyVAO = gl.createVertexArray();

  // light field texture
  const lightTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, lightTex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, lightImg);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  // Gantry board texture (drawn by the page on a canvas once the font is in)
  const adsTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, adsTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([11, 12, 14, 255]));
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  function setAds(cv) {
    gl.bindTexture(gl.TEXTURE_2D, adsTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }
  // ── programs (compiled per quality tier on demand) ──
  const progs = {};
  const P = (name, vs, fs, def = '') => {
    const key = name + '|' + def;
    if (!progs[key]) progs[key] = program(gl, S.COMMON + vs, S.COMMON + fs, def);
    return progs[key];
  };
  const PQ = (name, fs) => { if (!progs[name]) progs[name] = program(gl, S.QUAD_VS, fs); return progs[name]; };
  const depthSolid = program(gl, S.DEPTH_SOLID_VS, S.DEPTH_FS), depthTree = program(gl, S.DEPTH_TREE_VS, S.DEPTH_FS), depthGround = program(gl, S.DEPTH_GROUND_VS, S.DEPTH_FS);
  // contact patches under people on foot and under cars
  const blobWalkVAO = vao(() => { buf(quadCorners); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); gl.bindBuffer(gl.ARRAY_BUFFER, walkBuf); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribDivisor(1, 1); });
  const blobCarVAO = vao(() => { buf(quadCorners); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); gl.bindBuffer(gl.ARRAY_BUFFER, carInstBuf); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(1, 1); });
  // ambient occlusion: the depth buffer copied to a texture, then a half-size shade map
  const AO = { w: 0, h: 0, ok: true };
  function ensureAO(w, h) {
    if (!AO.ok) return false;
    if (AO.w === w && AO.h === h) return true;
    if (AO.depthTex) { gl.deleteTexture(AO.depthTex); gl.deleteFramebuffer(AO.depthFbo); gl.deleteTexture(AO.tex); gl.deleteFramebuffer(AO.fbo); }
    AO.w = w; AO.h = h; AO.hw = Math.max(2, w >> 1); AO.hh = Math.max(2, h >> 1);
    AO.depthTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, AO.depthTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    AO.depthFbo = fbo(gl, null, AO.depthTex); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    let ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    AO.tex = tex(gl, AO.hw, AO.hh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); AO.fbo = fbo(gl, AO.tex);
    for (const k of ['bA', 'bB']) if (AO[k]) { gl.deleteTexture(AO[k].t); gl.deleteFramebuffer(AO[k].f); }
    AO.bA = { w: AO.hw, h: AO.hh }; AO.bB = { w: Math.max(2, AO.hw >> 1), h: Math.max(2, AO.hh >> 1) };
    for (const b of [AO.bA, AO.bB]) { b.t = tex(gl, b.w, b.h, CF, CB, CT, gl.LINEAR); b.f = fbo(gl, b.t); }
    ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); AO.ok = ok; AO.checked = false;
    return ok;
  }

  // ── targets ──
  const T = { w: 0, h: 0, samples: 0 };
  const caps = { hdr: HDR, msaa: maxSamples, r11: HDR && !!gl.getExtension('EXT_color_buffer_float') };
  // colour of the main picture: packed 32-bit float (R11F_G11F_B10F) where the GPU can render to it, half the memory
  // traffic of RGBA16F; the mirror keeps RGBA16F because it needs the alpha
  let CF, CB, CT, RF, RT;
  const pickFormats = () => {
    RF = caps.hdr ? gl.RGBA16F : gl.RGBA8; RT = caps.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    if (caps.hdr && caps.r11) { CF = gl.R11F_G11F_B10F; CB = gl.RGB; CT = gl.UNSIGNED_INT_10F_11F_11F_REV; }
    else { CF = RF; CB = gl.RGBA; CT = RT; }
  };
  pickFormats();
  function del() {
    for (const k of ['msFbo', 'resFbo', 'reflFbo', 'ldrFbo']) if (T[k]) gl.deleteFramebuffer(T[k]);
    for (const k of ['msColor', 'msDepth', 'reflDepth']) if (T[k]) gl.deleteRenderbuffer(T[k]);
    for (const k of ['resTex', 'reflTex', 'ldrTex']) if (T[k]) gl.deleteTexture(T[k]);
    if (T.bloom) for (const b of T.bloom) { gl.deleteFramebuffer(b.f); gl.deleteTexture(b.t); }
  }
  function buildTargets(w, h, samples, refl, bloomLevels) {
    del(); Object.assign(T, { w, h, samples, refl, bl: bloomLevels });
    T.msFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, T.msFbo);
    T.msColor = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msColor);
    if (samples > 1) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, CF, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, CF, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, T.msColor);
    T.msDepth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msDepth);
    if (samples > 1) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, T.msDepth);
    let ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    T.resTex = tex(gl, w, h, CF, CB, CT, gl.LINEAR); T.resFbo = fbo(gl, T.resTex);
    ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    if (refl) {
      const rw = Math.max(2, w >> 1), rh = Math.max(2, h >> 1);
      T.reflTex = tex(gl, rw, rh, RF, gl.RGBA, RT, gl.LINEAR); T.reflFbo = fbo(gl, T.reflTex);
      T.reflDepth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.reflDepth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, rw, rh);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, T.reflDepth);
      T.rw = rw; T.rh = rh;
    } else { T.reflTex = T.reflFbo = T.reflDepth = null; }
    T.ldrTex = tex(gl, w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR); T.ldrFbo = fbo(gl, T.ldrTex);   // the finished picture, before it goes to the screen's pixel grid
    T.bloom = [];
    let bw = w, bh = h;
    for (let i = 0; i < bloomLevels; i++) {
      bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1);
      const t = tex(gl, bw, bh, CF, CB, CT, gl.LINEAR); T.bloom.push({ t, f: fbo(gl, t), w: bw, h: bh });
      ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return ok;
  }
  function resizeTargets(w, h, samples, refl, bloomLevels) {
    samples = Math.min(samples, caps.msaa);
    if (T.w === w && T.h === h && T.samples === samples && T.refl === refl && T.bl === bloomLevels) return;
    // some GPUs cannot multisample float targets, a few cannot render to float at all: step down until it works
    const want = samples;
    for (let tries = 0; tries < 6; tries++) {
      if (buildTargets(w, h, samples, refl, bloomLevels)) return;
      if (caps.r11) { caps.r11 = false; pickFormats(); }
      else if (samples > 1 && caps.hdr && !caps.triedNoMs) { caps.triedNoMs = true; caps.msaa = 0; samples = 0; }
      else if (caps.hdr) { caps.hdr = false; pickFormats(); caps.msaa = maxSamples; samples = Math.min(want, maxSamples); }
      else { caps.msaa = 0; samples = 0; }
    }
  }
  // shadow map
  const SH = { size: 0, tex: null, fbo: null, mat: m4.ident(), key: '' };
  function ensureShadow(size) {
    if (SH.size === size) return;
    if (SH.tex) { gl.deleteTexture(SH.tex); gl.deleteFramebuffer(SH.fbo); }
    SH.size = size; SH.key = '';
    SH.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, SH.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    SH.fbo = fbo(gl, null, SH.tex); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  const [bx0, bz0, bx1, bz1] = meta.bbox;
  function renderShadow(sunDir, treeN) {
    const key = sunDir.map(v => v.toFixed(4)).join(',') + '|' + treeN.toFixed(3) + '|' + SH.size;
    if (key === SH.key) return;
    // while the time slider is being dragged the sun moves every frame: redraw the shadow map at most 12 times a second
    const nowT = performance.now(); if (SH.key && nowT - (SH.t || 0) < 80) return; SH.t = nowT;
    SH.key = key;
    const c = [(bx0 + bx1) / 2, 0, (bz0 + bz1) / 2];
    const eye = [c[0] + sunDir[0] * 4000, c[1] + sunDir[1] * 4000, c[2] + sunDir[2] * 4000];
    const V = m4.lookAt(eye, c, Math.abs(sunDir[1]) > 0.99 ? [0, 0, -1] : [0, 1, 0]);
    let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (const x of [bx0, bx1]) for (const y of [0, 300]) for (const z of [bz0, bz1]) {
      const p = m4.proj(V, x, y, z);
      for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); }
    }
    const Pm = m4.ortho(mn[0], mx[0], mn[1], mx[1], -mx[2] - 10, -mn[2] + 10);
    SH.mat = m4.mul(Pm, V);
    SH.texel = Math.max((mx[0] - mn[0]), (mx[1] - mn[1])) / SH.size;
    gl.bindFramebuffer(gl.FRAMEBUFFER, SH.fbo); gl.viewport(0, 0, SH.size, SH.size);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.colorMask(false, false, false, false);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2.0);
    gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    gl.useProgram(depthSolid.p); gl.uniformMatrix4fv(depthSolid.u.uLVP, false, SH.mat);
    gl.bindVertexArray(solidVAO); gl.drawElements(gl.TRIANGLES, sec.solid_i.count, gl.UNSIGNED_INT, 0);
    if (treeN > 0) {
      gl.useProgram(depthTree.p); gl.uniformMatrix4fv(depthTree.u.uLVP, false, SH.mat);
      drawTreeCells(null, null, treeN, -1);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  const stats = { draws: 0, tris: 0 };
  const standState = new Float32Array(17);
  let lastFrameInfo = {};

  function setCommon(pr, f, mirY) {
    const u = pr.u, e = f.env;
    gl.useProgram(pr.p);
    if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, f.vp);
    if (u.uCam) gl.uniform3fv(u.uCam, f.eye);
    if (u.uSunDir) gl.uniform3fv(u.uSunDir, e.sunDir);
    if (u.uSunCol) gl.uniform3fv(u.uSunCol, e.sunCol);
    if (u.uAmbSky) gl.uniform3fv(u.uAmbSky, e.ambSky);
    if (u.uAmbGnd) gl.uniform3fv(u.uAmbGnd, e.ambGnd);
    if (u.uFogCol) gl.uniform3fv(u.uFogCol, e.fogCol);
    if (u.uFogDen) gl.uniform1f(u.uFogDen, e.fogDen);
    if (u.uFogFar) gl.uniform1f(u.uFogFar, e.fogFar || 1);
    if (u.uNight) gl.uniform1f(u.uNight, e.night);
    if (u.uFlood) gl.uniform1f(u.uFlood, e.flood);
    if (u.uTime) gl.uniform1f(u.uTime, f.time);
    if (u.uMirY) gl.uniform1f(u.uMirY, mirY);
    if (u.uPreExp) gl.uniform1f(u.uPreExp, HDR ? 1 : e.exposure);
    if (u.uSkyZen) gl.uniform3fv(u.uSkyZen, e.skyZen);
    if (u.uSkyHor) gl.uniform3fv(u.uSkyHor, e.skyHor);
    if (u.uSkyHor2) gl.uniform3fv(u.uSkyHor2, e.skyHor2);
    if (u.uSunGlow) gl.uniform3fv(u.uSunGlow, e.sunGlow);
    if (u.uBox) gl.uniform4f(u.uBox, bx0, bz0, 1 / (bx1 - bx0), 1 / (bz1 - bz0));
    if (u.uLight) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, lightTex); gl.uniform1i(u.uLight, 0); }
    if (u.uShadow) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, SH.tex); gl.uniform1i(u.uShadow, 1); }
    if (u.uShadowMat) gl.uniformMatrix4fv(u.uShadowMat, false, SH.mat);
    if (u.uShadowP) gl.uniform2f(u.uShadowP, f.shadowOn ? (SH.size > 2048 ? 2 : 1) : 0, SH.texel || 1);
  }
  const drawEl = (v, n) => { gl.bindVertexArray(v); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); stats.draws++; stats.tris += n / 3; };

  const zero4 = new Float32Array(4), stageOn = new Float32Array(7), sig = new Float32Array(2);
  const stageL = new Float32Array(28); (meta.stageMeta || []).slice(0, 7).forEach((st, i) => { stageL[i * 4] = st.x + st.fx * st.d * 0.5; stageL[i * 4 + 1] = st.z + st.fz * st.d * 0.5; stageL[i * 4 + 3] = i * 0.31; });
  const rowH = new Float32Array(17).fill(0.4); Object.values(meta.stands).forEach((st, i) => { if (i < 17) rowH[i] = Math.max(st.rr, 0.05); });
  function drawObjects(f, q, mirY, def) {
    // opaque 3D things, shared by the main and mirror passes
    let pr = P('solid', S.SOLID_VS, S.SOLID_FS, def); setCommon(pr, f, mirY);
    gl.uniform1f(pr.u.uCrowd, f.crowd); gl.uniform1fv(pr.u.uStand, standState);
    if (pr.u.uNear) gl.uniform4fv(pr.u.uNear, nSeat ? nearSeats : zero4);
    if (pr.u.uStage) gl.uniform1fv(pr.u.uStage, f.stage || stageOn);
    if (pr.u.uSig) gl.uniform2fv(pr.u.uSig, f.sig || sig);
    if (pr.u.uAds) { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, adsTex); gl.uniform1i(pr.u.uAds, 3); }
    if (pr.u.uRowH) gl.uniform1fv(pr.u.uRowH, rowH);
    // in the main pass the depth is already there: with writes off, two walls in the same plane cannot fight pixel by pixel
    if (mirY > 0) gl.depthMask(false);
    drawChunks(mirY > 0 ? visMain : visMirror);
    gl.depthMask(true);
    if (mirY > 0 && (nSeat || nWalk)) {
      pr = P('people', S.PEOPLE_VS, S.PEOPLE_FS, def); setCommon(pr, f, mirY);
      gl.uniform1f(pr.u.uOcc, 0.10 + 0.80 * f.crowd); if (pr.u.uLive) gl.uniform1f(pr.u.uLive, f.sig ? f.sig[1] : 0);
      if (pr.u.uStageL) { const on = f.stage || stageOn; for (let i = 0; i < 7; i++) stageL[i * 4 + 2] = on[i]; gl.uniform4fv(pr.u.uStageL, stageL); }
      const k = q.people == null ? 1 : q.people;
      const ns = Math.floor(nSeat * k), nw = Math.floor(nWalk * k), nh = Math.min(nSeatHi, ns);
      const inst = (v, mesh, b, off, cnt) => {
        if (cnt <= 0) return;
        gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 24, off * 24); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 24, off * 24 + 16);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, mesh.verts, cnt); stats.draws++; stats.tris += mesh.verts / 3 * cnt;
      };
      const nm = Math.min(nSeatMid, ns - nh), wn = Math.min(nWalkNear, nw);
      // from a seat only the sectors the camera faces are drawn; the people behind the viewer cost nothing
      const sv = f.sector; let useS = false;
      if (sv && sv.half < 3.0) { useS = true; for (let k = 0; k < 12; k++) { let d = (-Math.PI + (k + 0.5) * Math.PI / 6) - sv.az; d = Math.atan2(Math.sin(d), Math.cos(d)); sectVis[k] = Math.abs(d) <= sv.half + Math.PI / 12 ? 1 : 0; } }
      const group = (v, mesh, b, start, cnt, o) => {
        if (cnt <= 0) return;
        if (!useS || !o) return inst(v, mesh, b, start, cnt);
        let rs = -1, re = -1;
        for (let k = 0; k < 13; k++) {
          if (k === 0 || sectVis[k - 1]) { if (rs < 0) rs = o[k]; re = o[k + 1]; }
          else if (rs >= 0) { inst(v, mesh, b, rs, re - rs); rs = -1; }
        }
        if (rs >= 0) inst(v, mesh, b, rs, re - rs);
      };
      const ss = seatSect && ns === nSeat ? seatSect : null, ws = walkSect && nw === nWalk ? walkSect : null;
      group(seatHiVAO, seatHiM, seatBuf, 0, nh, ss && ss[0]); group(seatVAO, seatM, seatBuf, nh, nm, ss && ss[1]); group(seatFarVAO, seatFarM, seatBuf, nh + nm, ns - nh - nm, ss && ss[2]);
      group(walkVAO, standM, walkBuf, 0, wn, ws && ws[0]); group(walkFarVAO, standFarM, walkBuf, wn, nw - wn, ws && ws[1]);
    }
    if (q.trees > 0) {
      pr = P('tree', S.TREE_VS, S.TREE_FS, def); setCommon(pr, f, mirY);
      drawTreeCells(f.vp, f.eye, q.trees, mirY > 0 ? (q.treeHi || 0) : -1);
    }
    if (f.cars && f.cars.n) {
      pr = P('car', S.CAR_VS, S.CAR_FS, def); setCommon(pr, f, mirY);
      if (carModel && mirY < 0) {   // the reflection does without the full shape
        const t = carModel.all; gl.bindVertexArray(t.vao); gl.drawElementsInstanced(gl.TRIANGLES, t.count, gl.UNSIGNED_SHORT, 0, f.cars.n); stats.draws++; stats.tris += t.count / 3 * f.cars.n;
      } else if (carModel) {
        splitCars(f, q.carNear || 4, q.carReach || 90);
        for (const t of [carModel.near, carModel.far]) if (t.n) { gl.bindVertexArray(t.vao); gl.drawElementsInstanced(gl.TRIANGLES, t.count, gl.UNSIGNED_SHORT, 0, t.n); stats.draws++; stats.tris += t.count / 3 * t.n; }
      } else { gl.bindVertexArray(carVAO); gl.drawArraysInstanced(gl.TRIANGLES, 0, carVerts, f.cars.n); stats.draws++; stats.tris += carVerts / 3 * f.cars.n; }
    }
  }
  function drawBeams(f) {
    if (!nBeamV) return;
    const pr = P('beam', S.BEAM_VS, S.BEAM_FS); setCommon(pr, f, 1);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE); gl.depthMask(false);
    gl.bindVertexArray(beamVAO); gl.drawArrays(gl.TRIANGLES, 0, nBeamV); stats.draws++;
    gl.disable(gl.BLEND); gl.depthMask(true);
  }
  function drawLamps(f, mirY, w, h) {
    const pr = P('lamp', S.LAMP_VS, S.LAMP_FS); setCommon(pr, f, mirY);
    gl.uniform2f(pr.u.uPx, w, h); gl.uniform1f(pr.u.uSize, 0.45); gl.uniform1f(pr.u.uMinPx, 1.25);
    const k = f.env.flood * 5.0; gl.uniform3f(pr.u.uColor, 1.0 * k, 0.97 * k, 0.90 * k);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE); gl.depthMask(false);
    gl.bindVertexArray(lampVAO); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, lampCount); stats.draws++;
    if (vlampVAO) { const k2 = f.env.night * 3.2; gl.uniform3f(pr.u.uColor, 1.0 * k2, 0.86 * k2, 0.62 * k2); gl.uniform1f(pr.u.uSize, 0.6); gl.bindVertexArray(vlampVAO); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, vlampCount); stats.draws++; }
    gl.disable(gl.BLEND); gl.depthMask(true);
  }

  let noCullNow = false;
  function render(f, q) {
    noCullNow = !!f.noCull;
    stats.draws = 0; stats.tris = 0;
    const w = Math.max(2, Math.round(f.width * q.scale)), h = Math.max(2, Math.round(f.height * q.scale));
    resizeTargets(w, h, q.msaa, !!q.refl, q.bloom);
    const def = (q.hq ? '#define HQ\n' : '') + '#define X 1\n';
    // car instances
    if (f.cars && f.cars.n) {
      carInst.set(f.cars.data.subarray(0, f.cars.n * 7)); gl.bindBuffer(gl.ARRAY_BUFFER, carInstBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, carInst, 0, f.cars.n * 7);
      if (f.cars.trail) { gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, f.cars.trail, 0, f.cars.n * (TR_N + 1) * 8); }
    }
    nBeamV = 0;
    if (f.beams && f.beams.n) { nBeamV = Math.min(f.beams.n, MAXBEAM * 6); gl.bindBuffer(gl.ARRAY_BUFFER, beamBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, f.beams.data, 0, nBeamV * 8); }
    // shadows (only re-rendered when the sun moves)
    f.shadowOn = q.shadow > 0 && f.env.sunDir[1] > 0.035 && f.env.sunK > 0.02;
    if (f.shadowOn) { ensureShadow(q.shadow); renderShadow(f.env.sunDir, q.trees); }
    else if (!SH.tex) ensureShadow(16);

    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND);
    if (f.noCull) { visMain.length = 0; visMain.push(0, sec.solid_i.count); } else pickChunks(f.vp, false, visMain);   // noCull: for checking that culling changes nothing
    // mirror pass for the water (only while some water is in view)
    const mirrorOn = q.refl && T.reflFbo && (f.noCull || waterInView(f.vp));
    if (mirrorOn) {
      if (f.noCull) { visMirror.length = 0; visMirror.push(0, sec.solid_i.count); } else pickChunks(f.vp, true, visMirror);
      gl.bindFramebuffer(gl.FRAMEBUFFER, T.reflFbo); gl.viewport(0, 0, T.rw, T.rh);
      gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.CULL_FACE);
      drawObjects(f, q, -1, '#define X 1\n');   // the reflection does without the close-up detail
      if (f.env.flood > 0.01) drawLamps(f, -1, T.rw, T.rh);
      drawTrails(f, -1);
    }
    // main pass
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.msFbo); gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // depth first (buildings, stands, the ground plane): everything after is shaded only where it will be seen
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    gl.colorMask(false, false, false, false);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(2.0, 6.0);   // the ground as depth too, so the shade pass knows where things stand
    // Here the ground goes in 0.6 m low. Everything painted flat on the ground (land, roads, water, track) lies exactly in the ground plane,
    // and two flat things at the same depth cannot be told apart by a depth offset when the camera looks down from close:
    // on some graphics chips they flickered through each other. The true ground depth is written after the flat layers.
    gl.disable(gl.CULL_FACE); gl.useProgram(depthGround.p); gl.uniformMatrix4fv(depthGround.u.uLVP, false, f.vp); gl.uniform1f(depthGround.u.uY, -0.6);
    gl.bindVertexArray(groundVAO); gl.drawArrays(gl.TRIANGLES, 0, 6); stats.draws++; gl.enable(gl.CULL_FACE);
    gl.polygonOffset(1.0, 2.0);   // a hair behind, so the colour pass always passes
    gl.useProgram(depthSolid.p); gl.uniformMatrix4fv(depthSolid.u.uLVP, false, f.vp);
    drawChunks(visMain, false);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.colorMask(true, true, true, true);
    // sky and the flat layers: no depth writes, painter's order among themselves, but hidden wherever a building stands in front
    gl.depthMask(false); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE);
    let pr = P('sky', S.SKY_VS, S.SKY_FS, def); setCommon(pr, f, 1); gl.uniformMatrix4fv(pr.u.uInvVP, false, f.invVp);
    gl.bindVertexArray(emptyVAO); gl.drawArrays(gl.TRIANGLES, 0, 3); stats.draws++;
    pr = P('ground', S.GROUND_VS, S.FLAT_FS, def); setCommon(pr, f, 1); gl.uniform3fv(pr.u.uLand, f.env.land); gl.uniform3fv(pr.u.uOut, f.env.outCol);
    gl.bindVertexArray(groundVAO); gl.drawArrays(gl.TRIANGLES, 0, 6); stats.draws++;
    pr = P('flat', S.FLAT_VS, S.FLAT_FS, def); setCommon(pr, f, 1); gl.uniform1f(pr.u.uY, 0); gl.uniform3fv(pr.u.uOut, f.env.outCol);
    drawEl(g1VAO, sec.g1_i.count);
    const wdef = def + (q.refl ? '#define REFL\n' : '');
    pr = P('water', S.WATER_VS, S.WATER_FS, wdef); setCommon(pr, f, 1); gl.uniform3fv(pr.u.uOut, f.env.outCol);
    if (pr.u.uInvRes) gl.uniform2f(pr.u.uInvRes, 1 / w, 1 / h);
    if (pr.u.uRefl) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.reflTex); gl.uniform1i(pr.u.uRefl, 2); }
    drawEl(waterVAO, sec.water_i.count);
    pr = P('flat', S.FLAT_VS, S.FLAT_FS, def); setCommon(pr, f, 1);
    drawEl(g2VAO, sec.g2_i.count);
    pr = P('track', S.TRACK_VS, S.TRACK_FS, def); setCommon(pr, f, 1);
    gl.uniform3f(pr.u.uMarks, meta.marks.start, meta.marks.finish, meta.trackLen);
    drawEl(trackVAO, sec.track_i.count);
    // contact patches on the ground (still painter's order)
    if ((nWalk || (f.cars && f.cars.n)) && q.blobs !== false) {
      pr = P('blob', S.BLOB_VS, S.BLOB_FS); setCommon(pr, f, 1);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      if (nWalk) { gl.uniform1f(pr.u.uCar, 0); gl.uniform1f(pr.u.uK, 0.40); gl.bindVertexArray(blobWalkVAO); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, nWalk); stats.draws++; }
      if (f.cars && f.cars.n) { gl.uniform1f(pr.u.uCar, 1); gl.uniform1f(pr.u.uK, 0.55); gl.bindVertexArray(blobCarVAO); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, f.cars.n); stats.draws++; }
      gl.disable(gl.BLEND);
    }
    // the ground's true depth, now that the flat layers are painted: what stands on it (and the shade pass) meets it at y = 0
    gl.colorMask(false, false, false, false); gl.depthMask(true); gl.depthFunc(gl.LESS); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.0, 6.0);
    gl.useProgram(depthGround.p); gl.uniformMatrix4fv(depthGround.u.uLVP, false, f.vp); gl.uniform1f(depthGround.u.uY, 0.0);
    gl.bindVertexArray(groundVAO); gl.drawArrays(gl.TRIANGLES, 0, 6); stats.draws++;
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true); gl.depthFunc(gl.LEQUAL);
    // the 3D things: depth is already there, colour goes only where it shows
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    drawObjects(f, q, 1, def);
    gl.disable(gl.CULL_FACE);
    if (q.fence) {
      pr = P('fence', S.FENCE_VS, S.FENCE_FS, def); setCommon(pr, f, 1);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); gl.depthMask(false);
      drawEl(fenceVAO, fenceIdx.length);
      gl.disable(gl.BLEND); gl.depthMask(true);
    }
    if (f.env.flood > 0.01) drawLamps(f, 1, w, h);
    drawBeams(f);
    drawTrails(f, 1);
    // resolve
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.resFbo);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    let aoOn = false;
    if (q.ao && f.proj && ensureAO(w, h)) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, AO.depthFbo);
      if (!AO.checked) { for (let i = 0; i < 8 && gl.getError() !== gl.NO_ERROR; i++); }   // start from a clean slate, then see whether this copy is allowed here
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
      if (!AO.checked) { AO.checked = true; const er = gl.getError(); if (er !== gl.NO_ERROR) { AO.ok = false; AO.err = er; } }
      aoOn = AO.ok;
    }
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    gl.bindVertexArray(emptyVAO);
    if (aoOn) {
      const ap = PQ('ao', S.AO_FS); gl.useProgram(ap.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, AO.fbo); gl.viewport(0, 0, AO.hw, AO.hh);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, AO.depthTex); gl.uniform1i(ap.u.uDepth, 0);
      gl.uniform4f(ap.u.uProj, f.proj[0], f.proj[5], f.proj[8], f.proj[9]); gl.uniform2f(ap.u.uNF, f.near, f.far); gl.uniform2f(ap.u.uRes, AO.hw, AO.hh);
      gl.drawArrays(gl.TRIANGLES, 0, 3); stats.draws++;
    }
    const expo = 1;
    // two soft copies of the picture for the out-of-focus foreground (seat view only)
    const dofOn = aoOn && f.dof > 0;
    if (dofOn) {
      const dn = PQ('down', S.DOWN_FS); gl.useProgram(dn.p); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(dn.u.uTex, 0); gl.uniform1f(dn.u.uFirst, 0); gl.uniform1f(dn.u.uExposure, 1); gl.uniform1f(dn.u.uKnee, 1);
      let src = T.resTex, sw = w, sh = h;
      for (const b of [AO.bA, AO.bB]) { gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.viewport(0, 0, b.w, b.h); gl.bindTexture(gl.TEXTURE_2D, src); gl.uniform2f(dn.u.uTexel, 1 / sw, 1 / sh); gl.drawArrays(gl.TRIANGLES, 0, 3); src = b.t; sw = b.w; sh = b.h; }
    }
    // bloom
    if (T.bloom.length) {
      const dn = PQ('down', S.DOWN_FS), up = PQ('up', S.UP_FS);
      gl.useProgram(dn.p); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(dn.u.uTex, 0); gl.uniform1f(dn.u.uExposure, expo); gl.uniform1f(dn.u.uKnee, caps.hdr ? 1.0 : 0.78);
      let src = T.resTex, sw = w, sh = h;
      for (let i = 0; i < T.bloom.length; i++) {
        const b = T.bloom[i];
        gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.viewport(0, 0, b.w, b.h);
        gl.bindTexture(gl.TEXTURE_2D, src); gl.uniform2f(dn.u.uTexel, 1 / sw, 1 / sh); gl.uniform1f(dn.u.uFirst, i === 0 ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3); src = b.t; sw = b.w; sh = b.h;
      }
      gl.useProgram(up.p); gl.uniform1i(up.u.uTex, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = T.bloom.length - 1; i > 0; i--) {
        const s = T.bloom[i], d = T.bloom[i - 1];
        gl.bindFramebuffer(gl.FRAMEBUFFER, d.f); gl.viewport(0, 0, d.w, d.h);
        gl.bindTexture(gl.TEXTURE_2D, s.t); gl.uniform2f(up.u.uTexel, 1 / s.w, 1 / s.h);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.disable(gl.BLEND);
    }
    // put the picture together at the size it was drawn
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.ldrFbo); gl.viewport(0, 0, w, h);
    const cp = PQ('comp', S.COMP_FS); gl.useProgram(cp.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.resTex); gl.uniform1i(cp.u.uTex, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.bloom.length ? T.bloom[0].t : T.resTex); gl.uniform1i(cp.u.uBloom, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, aoOn ? AO.tex : T.resTex); gl.uniform1i(cp.u.uAo, 2);
    gl.uniform1f(cp.u.uAoK, aoOn ? 0.9 : 0); if (aoOn) gl.uniform2f(cp.u.uAoT, 1 / AO.hw, 1 / AO.hh);
    gl.uniform3f(cp.u.uDof, dofOn ? f.dof : 0, f.near || 1, f.far || 14000);
    if (dofOn) {
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, AO.bA.t); gl.uniform1i(cp.u.uBlurA, 3);
      gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, AO.bB.t); gl.uniform1i(cp.u.uBlurB, 4);
      gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, AO.depthTex); gl.uniform1i(cp.u.uDepthC, 5);
    } else { gl.uniform1i(cp.u.uBlurA, 0); gl.uniform1i(cp.u.uBlurB, 0); gl.uniform1i(cp.u.uDepthC, 0); }
    gl.uniform1f(cp.u.uExposure, expo); gl.uniform1f(cp.u.uBloomK, T.bloom.length ? f.env.bloomK / Math.max(1, T.bloom.length * 0.55) : 0); gl.uniform1f(cp.u.uVig, f.vignette);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // then onto the canvas: scaled to the screen's own pixels and sharpened
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
    const sp = PQ('sharp', S.SHARP_FS); gl.useProgram(sp.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.ldrTex); gl.uniform1i(sp.u.uTex, 0);
    gl.uniform2f(sp.u.uTexel, 1 / w, 1 / h); gl.uniform1f(sp.u.uSharp, clamp(0.30 + (canvas.width / w - 1) * 1.1, 0.30, 0.9));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    lastFrameInfo = { ao: aoOn, dof: dofOn, r11: caps.r11, out: canvas.width + 'x' + canvas.height, mirror: !!mirrorOn, chunks: visMain.length / 2, w, h, samples: T.samples, hdr: caps.hdr, draws: stats.draws, tris: Math.round(stats.tris),
      carShapes: carModel ? (f.cars && f.cars.n ? [carModel.near.n, carModel.far.n] : [0, 0]) : null };   // cars drawn with the full shape and with the light copy (null: no car model in the scene)
  }

  // build the shader programs a view from a seat needs while the loading screen is still up, not at the first tap
  function warm(hq) {
    const def = (hq ? '#define HQ\n' : '') + '#define X 1\n';
    P('solid', S.SOLID_VS, S.SOLID_FS, def); P('people', S.PEOPLE_VS, S.PEOPLE_FS, def); P('tree', S.TREE_VS, S.TREE_FS, def); P('car', S.CAR_VS, S.CAR_FS, def);
    P('blob', S.BLOB_VS, S.BLOB_FS); P('beam', S.BEAM_VS, S.BEAM_FS); P('trail', S.TRAIL_VS, S.TRAIL_FS); P('lamp', S.LAMP_VS, S.LAMP_FS); P('fence', S.FENCE_VS, S.FENCE_FS, def);
    if (hq) { PQ('ao', S.AO_FS); P('solid', S.SOLID_VS, S.SOLID_FS, '#define X 1\n'); P('tree', S.TREE_VS, S.TREE_FS, '#define X 1\n'); }
  }
  return { gl, meta, HDR, maxSamples, render, warm, standState, TR_N, setSeats, setWalkers, setAds, MAXSEAT, MAXWALK, MAXBEAM, walkers: new Float32Array(bin.slice(sec.walkers.off, sec.walkers.off + sec.walkers.count * 16)), heights: { d: new Uint8Array(bin, sec.heights.off, sec.heights.len), w: sec.heights.w, h: sec.heights.h, cell: sec.heights.cell, step: sec.heights.step }, info: () => lastFrameInfo, trackline: new Float32Array(bin, sec.trackline.off, sec.trackline.count * 4), binBytes: binU8.length };
}
