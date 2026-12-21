import LOOK from 'map3d-look';
// GLSL ES 3.00 sources. COMMON is prepended to every scene shader (vertex and fragment).
export const COMMON = `
uniform mat4 uVP;
uniform vec3 uCam;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uAmbSky;
uniform vec3 uAmbGnd;
uniform vec3 uFogCol;
uniform float uFogDen;
uniform float uFogFar;
uniform float uNight;
uniform float uFlood;
uniform float uTime;
uniform float uMirY;
uniform sampler2D uLight;
uniform vec4 uBox;
uniform sampler2DShadow uShadow;
uniform mat4 uShadowMat;
uniform vec2 uShadowP;
uniform vec3 uSkyZen;
uniform vec3 uSkyHor;
uniform vec3 uSkyHor2;
uniform vec3 uSunGlow;

const vec3 FLOODC = vec3(1.0, 0.975, 0.93);
const vec3 STREETC = vec3(1.0, 0.83, 0.62);

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 toLin(vec3 c){ return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }

// x: flood, y: street glow, z: ground AO, w: inside-the-map mask
vec4 lightField(vec2 xz){
  vec2 uv = (xz - uBox.xy) * uBox.zw;
  vec2 e = smoothstep(vec2(0.0), vec2(0.04), uv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - uv);
  float m = e.x * e.y;
  vec4 t = texture(uLight, uv);
  return vec4(t.r * m, t.g * m, mix(1.0, t.b, m), m);
}
float shadowAt(vec3 wp, vec3 n){
  if (uShadowP.x < 0.5) return 1.0;
  vec4 sp = uShadowMat * vec4(wp + n * uShadowP.y * 1.6, 1.0);
  vec3 s = sp.xyz * 0.5 + 0.5;
  if (s.x < 0.002 || s.x > 0.998 || s.y < 0.002 || s.y > 0.998 || s.z > 1.0) return 1.0;
  s.z -= 0.00035;
  float t = uShadowP.x > 1.5 ? 0.7 / 4096.0 : 0.7 / 2048.0;
#ifdef HQ
  float r = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) r += texture(uShadow, vec3(s.xy + vec2(float(x), float(y)) * t, s.z));
  return r / 9.0;
#else
  return 0.25 * (texture(uShadow, vec3(s.xy + vec2(-t, -t), s.z)) + texture(uShadow, vec3(s.xy + vec2(t, -t), s.z)) + texture(uShadow, vec3(s.xy + vec2(-t, t), s.z)) + texture(uShadow, vec3(s.xy + vec2(t, t), s.z)));
#endif
}
// horizon colour: warm toward the sun, cool on the far side
vec3 horAt(vec3 d){
  vec2 a = normalize(d.xz + vec2(1e-5)), b = normalize(uSunDir.xz + vec2(1e-5));
  float s = max(dot(a, b), 0.0);
  return mix(uSkyHor2, uSkyHor, s * s);
}
vec3 skyColor(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(horAt(d), uSkyZen, 1.0 - exp(-h * 3.2));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunGlow * (pow(sd, 6.0) * 0.22 + pow(sd, 48.0) * 0.55);
  c += vec3(0.30, 0.19, 0.11) * uNight * exp(-h * 7.0) * 0.10;
  return c;
}
vec3 fog(vec3 c, vec3 wp){
  float d = distance(wp, uCam);
  float f = max(1.0 - exp(-d * uFogDen), smoothstep(7000.0 * uFogFar, 13000.0 * uFogFar, d));   // uFogFar > 1 when the camera looks down from far above
  return mix(c, mix(horAt(wp - uCam), uSkyZen, 0.20), f);
}
`;

export const SOLID_VS = `
layout(location=0) in vec4 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in float aKind;
layout(location=3) in vec4 aCol;
out vec3 vW; out vec3 vN; out vec3 vC; out float vU; out vec2 vRaw;
flat out float vKind; flat out float vSeed;
invariant gl_Position;
void main(){
  vec3 p = aPos.xyz * 0.1;
  p.y *= uMirY;
  vW = p; vN = vec3(aNrm.x, aNrm.y * uMirY, aNrm.z); vC = toLin(aCol.rgb); vU = aPos.w * 0.1; vRaw = aCol.rg;
  vKind = aKind; vSeed = aCol.a;
  gl_Position = uVP * vec4(p, 1.0);
}`;

export const SOLID_FS = `
in vec3 vW; in vec3 vN; in vec3 vC; in float vU; in vec2 vRaw;
flat in float vKind; flat in float vSeed;
uniform float uCrowd;
uniform float uStand[17];
uniform float uRowH[17];
uniform vec4 uNear;        // xyz: where the 3D seats are centred, w: their radius (0 = none)
uniform float uStage[7];   // 1 while an act is on that stage
uniform vec2 uSig;         // x: start lights on, y: track is live (marshal lights green)
uniform sampler2D uAds;    // Gantry boards: 8 rows, each 12 m x 0.9 m
out vec4 o;
vec3 adTex(float row, float u, float v){ return toLin(texture(uAds, vec2(u, (row + 1.0 - clamp(v, 0.035, 0.965)) / 8.0)).rgb); }
float aaStep(float e, float x){ float w = fwidth(x) * 0.7 + 1e-5; return smoothstep(e - w, e + w, x); }
float bandf(float a, float b, float x){ return aaStep(a, x) * (1.0 - aaStep(b, x)); }
vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
void main(){
  vec3 N = normalize(vN);
  float y = abs(vW.y);
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC; vec3 emis = vec3(0.0); vec3 specW = vec3(0.0);
  float ao = mix(lf.z, 1.0, clamp(y / 24.0, 0.0, 1.0));
  float floodK = 1.0;
  if (vKind < 0.5) {
    float seed = vSeed;
    vec2 wuv = vec2(vU / 3.0, y / 3.6);
    float flr = floor(wuv.y); vec2 f = fract(wuv);
    float fwx = fwidth(wuv.x), fwy = fwidth(wuv.y);
    float d1 = 1.0 - smoothstep(0.14, 0.42, max(fwx, fwy));
    float dB = 1.0 - smoothstep(0.30, 0.85, fwy);
    float wmask = smoothstep(0.10, 0.17, f.x) * smoothstep(0.90, 0.83, f.x);
    float band = smoothstep(0.24, 0.32, f.y) * smoothstep(0.88, 0.80, f.y);
    float gl = mix(0.34, mix(0.66, wmask, d1) * band, dB);
    alb = mix(alb, alb * vec3(0.40, 0.48, 0.58), gl * 0.7);
    // night: runs of lit rooms along each floor (long runs = offices, single bays = flats)
    float office = step(0.45, fract(seed * 7.31));
    float segLen = mix(1.0, 5.0, office);
    float sg = floor((floor(wuv.x) + floor(hash(vec2(flr, seed * 19.3)) * 16.0)) / segLen);   // whole windows: a run of lit rooms never cuts a pane in two
    float r = hash(vec2(sg, flr) + seed * 91.7);
    float floorOn = mix(1.0, step(0.38, hash(vec2(flr * 1.37, seed * 57.3))), office);
    float litFrac = mix(0.20, 0.50, fract(seed * 3.17));
    float lit = step(1.0 - litFrac, r) * floorOn;
    float eMean = litFrac * mix(1.0, 0.62, office) * 0.52 * 0.72;
    float eFine = lit * band * mix(0.72, wmask, d1);
    float dS = 1.0 - smoothstep(0.35, 1.0, fwx / segLen);
    // far away: no flat fill, a slow patchwork instead (still far below pixel size when it fades out)
    float dM = 1.0 - smoothstep(0.08, 0.40, fwy);
    float patchK = 0.45 + 1.1 * hash(floor(vec2(wuv.x / 9.0, wuv.y / 5.0)) + seed * 41.0);
    float e = mix(eMean * mix(0.85, patchK, dM), eFine, dB * dS);
    vec3 wc = mix(vec3(1.0, 0.80, 0.56), vec3(0.80, 0.90, 1.0), step(0.6, fract(seed * 13.7)));
    wc = mix(wc, vec3(1.0, 0.70, 0.40), step(0.85, fract(r * 5.3)) * 0.6);
#ifdef HQ
    // rooms behind the lit windows (a box per window, seen through the glass), and the sky in the dark panes
    vec3 Vd = normalize(vW - uCam); vec3 Tw = normalize(vec3(N.z, 0.0, -N.x));
    vec3 dr = vec3(dot(Vd, Tw) / 3.0, Vd.y * uMirY / 3.6, max(-dot(Vd, N), 0.02) / 4.5);
    vec2 tx = (step(0.0, dr.xy) - f) / (dr.xy + sign(dr.xy) * 1e-4 + 1e-5);
    float tr = min(min(tx.x, tx.y), 1.0 / dr.z);
    vec3 hp = vec3(f + dr.xy * tr, dr.z * tr);
    float back = step(0.999, hp.z), ceilK = step(0.999, hp.y) * (1.0 - back), floorK = step(hp.y, 0.001) * (1.0 - back);
    float rh = hash(vec2(floor(wuv.x), flr) + seed * 3.0);
    vec3 room = mix(vec3(0.82, 0.78, 0.70), vec3(0.60, 0.66, 0.74), step(0.5, rh));   // walls
    room *= mix(0.55, 1.0, back) * (1.0 - 0.35 * hp.z) * mix(0.42, 1.0, smoothstep(0.0, 0.85, hp.y));
    room *= mix(1.0, 0.55, step(0.72, fract(rh * 13.0)) * step(hp.x, 0.5 + 0.3 * (fract(rh * 29.0) - 0.5)));   // a blind half down, a dark corner
    room = mix(room, vec3(1.25), ceilK * (1.0 - smoothstep(0.15, 0.45, abs(hp.x - 0.5))) * smoothstep(0.15, 0.3, hp.z) * (1.0 - smoothstep(0.6, 0.8, hp.z)));   // ceiling light
    room = mix(room, room * 0.45, floorK);
    room = mix(room, room * 0.62, back * step(hp.y, 0.38) * step(0.5, fract(rh * 7.0)));   // furniture along the back wall
    float roomK = d1 * dB * (1.0 - smoothstep(0.02, 0.10, max(fwx, fwy))) * (1.0 - smoothstep(0.55, 0.85, abs(dot(Vd, Tw))));
    emis = mix(emis, wc * room * lit * band * wmask * uNight * (0.55 + 0.6 * fract(r * 7.7)) * 0.85, roomK);
    float fresW = 0.04 + 0.96 * pow(clamp(1.0 - dot(-Vd, N), 0.0, 1.0), 5.0);   // clamped: two unit vectors can multiply to a hair over 1, and pow of a negative number is not a number
    vec3 Rw = reflect(Vd, N); Rw.y = abs(Rw.y);
    specW = skyColor(Rw) * fresW * gl * (1.0 - lit * uNight * 0.7) * 0.85;
#endif
    float pitB = step(0.99, vSeed);   // the pit building: dark cladding, a lit band of suites on every floor, garages open below
    emis = wc * e * uNight * (0.55 + 0.6 * fract(r * 7.7));
    if (pitB > 0.5) {
      float mul = smoothstep(0.015, 0.045, f.x) * smoothstep(0.985, 0.955, f.x);
      float strip = smoothstep(0.30, 0.36, f.y) * smoothstep(0.84, 0.78, f.y);
      float suite = 0.42 + 0.50 * hash(vec2(floor(wuv.x / 2.0), flr + 3.0));
      alb = mix(vec3(0.15, 0.16, 0.18), vec3(0.05, 0.07, 0.10), mix(0.5, strip * mix(0.9, mul, d1), dB));
      emis = vec3(1.0, 0.84, 0.62) * suite * mix(0.40, strip * mix(0.9, mul, d1), dB) * uNight * 0.85;
    }
    ao *= mix(0.78, 1.0, smoothstep(0.0, 9.0, y));
    // street level: shop fronts under a fascia, some bays plain wall (a drawing, like the window lights)
    float bay = vU / 5.2, bfw = fwidth(bay);
    if (y < 4.6 && bfw < 0.6) {
      float bf = fract(bay), bi = floor(bay);
      float sl = (1.0 - smoothstep(0.25, 0.6, bfw)) * (1.0 - smoothstep(4.2, 4.5, y));
      float open = max(step(0.38, hash(vec2(bi, seed * 31.0))), pitB);
      float glass = bandf(0.07, 0.93, bf) * smoothstep(0.35, 0.55, y) * (1.0 - smoothstep(3.25, 3.40, y)) * open;
      float mull = 1.0 - 0.6 * bandf(0.48, 0.52, fract(bf * 3.0));
      vec3 shop = mix(mix(vec3(1.0, 0.80, 0.55), vec3(0.78, 0.90, 1.0), step(0.72, hash(vec2(bi, seed * 77.0)))), vec3(0.95, 0.93, 0.88), pitB);
      alb = mix(alb, mix(alb, vec3(0.045, 0.055, 0.065), glass * 0.85), sl);
      float fascia = smoothstep(3.42, 3.50, y) * (1.0 - smoothstep(4.02, 4.10, y)) * open;
      alb = mix(alb, mix(alb, hue(hash(vec2(bi, seed * 5.0))) * mix(0.22, 0.45, pitB) + 0.04, fascia * 0.8${LOOK.fascia === 'pit' ? ' * pitB), sl);   // coloured fronts on the pit garages only: this is not a shopping street' : '), sl);'}
      emis = mix(emis, shop * glass * mix(mull, 1.0, pitB) * uNight * 0.50 * mix(0.55 + 0.45 * hash(vec2(bi * 3.0, seed)), 1.0, pitB), sl);
    }
  } else if (vKind < 1.5) {
    ao = mix(lf.z, 1.0, 0.7);
    float rl = 1.0 - smoothstep(0.10, 0.45, fwidth(vW.x / 3.0));
    alb *= 0.92 + 0.10 * vnoise(vW.xz * 0.21) + 0.05 * rl * (hash(floor(vW.xz / 3.0)) - 0.5);
  } else if (vKind < 2.5) {
    ao = 0.5;
  } else if (vKind < 4.5) {
    int si = int(vSeed * 255.0 + 0.5);
    float st = uStand[si];
    if (vKind < 3.5) {
      vec3 seatCol = vec3(0.035, 0.050, 0.085), deckCol = vec3(0.30, 0.31, 0.33);
      float nearK = uNear.w > 0.5 ? smoothstep(uNear.w - 1.2, uNear.w + 1.2, distance(vW, uNear.xyz)) : 1.0;
      float su = vU / 0.52, sf = fract(su), sid = floor(su);
      float rowI = floor(vRaw.y * 255.0 + 0.5);   // whole number: a hash of an interpolated value would flicker
      float aisle = step(mod(sid + 9.0, 18.0), 1.5);
      if (N.y * uMirY > 0.5) {
        float t = vRaw.x;
        float dS = 1.0 - smoothstep(0.30, 0.90, fwidth(su));
        float seat = smoothstep(0.10, 0.16, t) * smoothstep(0.99, 0.95, t) * mix(0.86, smoothstep(0.06, 0.12, sf) * smoothstep(0.94, 0.88, sf), dS);
        seat *= (1.0 - aisle) * nearK;
        // worn concrete deck with a painted nosing on every step, brighter in the aisles
        float grain = hash(vec2(floor(vU * 6.0), rowI));
        deckCol *= 0.93 + 0.12 * grain;
        float nose = (1.0 - smoothstep(0.05, 0.09, t)) * (1.0 - smoothstep(0.03, 0.12, fwidth(t)));
        deckCol = mix(deckCol, mix(vec3(0.46, 0.47, 0.48), vec3(0.80, 0.80, 0.78), aisle), nose * mix(0.35, 0.9, aisle) * mix(1.0, aisle, nearK));
        alb = mix(deckCol, seatCol, seat);
        float h = hash(vec2(sid, rowI + float(si) * 13.0));
        float occ = step(1.0 - mix(0.10, 0.90, uCrowd), h);
        vec3 shirt = mix(vec3(0.42, 0.07, 0.06), vec3(0.62, 0.62, 0.66), step(0.35, fract(h * 7.0)));
        shirt = mix(shirt, vec3(0.05, 0.10, 0.30), step(0.70, fract(h * 13.0)));
        shirt = mix(shirt, vec3(0.62, 0.36, 0.05), step(0.90, fract(h * 29.0)));
        float person = occ * smoothstep(0.22, 0.30, t) * smoothstep(0.98, 0.92, t) * mix(0.84, smoothstep(0.10, 0.18, sf) * smoothstep(0.90, 0.82, sf), dS);
        shirt = mix(shirt, vec3(0.05, 0.035, 0.03), smoothstep(0.66, 0.72, t) * (1.0 - smoothstep(0.90, 0.96, t)) * 0.75 * dS);   // heads
        float farK = uNear.w > 0.5 ? nearK : smoothstep(14.0, 40.0, distance(vW, uCam));
        float calm = smoothstep(0.45, 1.6, fwidth(su));
        shirt = mix(shirt, vec3(0.30, 0.20, 0.20) * (0.8 + 0.4 * hash(vec2(floor(sid / 5.0), floor(rowI / 3.0)))), calm * 0.75);
        alb = mix(alb, shirt, mix(person, occ * 0.62, calm) * farK * (1.0 - aisle) * 0.92);
      } else {
        // riser: seat backs seen from the front once the 3D seats end, bare concrete in the aisles and up close
        alb = mix(deckCol * 0.72, seatCol * 0.8, (1.0 - aisle) * nearK);
        float h = hash(vec2(sid, rowI + float(si) * 13.0));
        float occ = step(1.0 - mix(0.10, 0.90, uCrowd), h);
        vec3 shirt = mix(vec3(0.42, 0.07, 0.06), vec3(0.62, 0.62, 0.66), step(0.35, fract(h * 7.0)));
        shirt = mix(shirt, vec3(0.05, 0.10, 0.30), step(0.70, fract(h * 13.0)));
        shirt = mix(shirt, vec3(0.62, 0.36, 0.05), step(0.90, fract(h * 29.0)));
        float dS = 1.0 - smoothstep(0.30, 0.90, fwidth(su));
        float calm = smoothstep(0.45, 1.6, fwidth(su));
        shirt = mix(shirt, vec3(0.30, 0.20, 0.20) * (0.8 + 0.4 * hash(vec2(floor(sid / 5.0), floor(rowI / 3.0)))), calm * 0.75);
        // seen from the front: a body below, a head above, the seat back showing between people
        float rv = fract((y - 1.6) / uRowH[si]);
        float isHead = step(0.64, rv);
        vec3 pc = mix(shirt * (0.50 + 0.50 * rv / 0.64), mix(vec3(0.030, 0.024, 0.020), vec3(0.20, 0.13, 0.10), step(0.6, fract(h * 53.0))), isHead);
        float pm = mix(smoothstep(0.10, 0.18, sf) * smoothstep(0.90, 0.82, sf), smoothstep(0.28, 0.36, sf) * smoothstep(0.72, 0.64, sf), isHead);
        alb = mix(alb, mix(pc, shirt * 0.8, calm), mix(occ, occ * 0.62, calm) * (1.0 - aisle) * nearK * mix(0.80, pm, dS) * 0.92);
      }
      ao = 1.0;
    }
    if (vKind > 3.5) {
      // back and side walls: cladding panels over the scaffold, a darker band under the top row
      vec2 q = vec2(vU / 2.4, y / 2.0); vec2 g = abs(fract(q) - 0.5); float fw = max(fwidth(q.x), fwidth(q.y));
      float lod = 1.0 - smoothstep(0.05, 0.35, fw);
      alb *= 1.0 - lod * (0.30 * smoothstep(0.47 - fw, 0.49, max(g.x, g.y)) - 0.10 * (hash(floor(q) + float(si)) - 0.5));
      alb = mix(alb, vec3(0.045, 0.065, 0.12), 0.72 * smoothstep(1.2, 1.5, y));
      alb = mix(alb, vec3(0.30, 0.31, 0.33), step(y, 1.2) * 0.5);
    }
    if (st > 1.5) alb *= 0.45;
    else if (st > 0.5) { alb = mix(alb, vec3(1.0, 0.80, 0.36), 0.45); emis += vec3(1.0, 0.80, 0.42) * (0.06 + 0.16 * uNight); }
    floodK = 1.1;
  } else if (vKind < 5.5) {
    // concrete blocks: a joint every 4 m, dirt creeping up from the road, scuffs
    float bl = 1.0 - smoothstep(0.10, 0.5, fwidth(vU));
    alb *= 0.92 + 0.08 * step(0.5, fract(vU / 8.0));
    alb *= 1.0 - bl * 0.45 * bandf(0.0, 0.012, fract(vU / 4.0));
    alb *= mix(0.70, 1.0, smoothstep(0.0, 0.35, y)) * (0.90 + 0.14 * vnoise(vec2(vU * 0.9, y * 5.0)));
    alb = mix(alb, vec3(0.03), bl * 0.35 * smoothstep(0.62, 0.70, vnoise(vec2(vU * 0.35, 3.0))) * bandf(0.25, 0.55, y));
    floodK = 1.3;
  } else if (vKind < 6.5) {
    floodK = 0.9;
  } else if (vKind < 7.5) {
    // the wheel: rim and capsules carry their own lights
    float rim = step(vSeed, 0.002) + 0.5 * step(0.002, vSeed) * step(vSeed, 0.006);
    emis = vec3(0.55, 0.72, 1.0) * uNight * rim * 1.6;
    floodK = 0.0; ao = 1.0;
  } else if (vKind < 8.5) {
    float lane = 1.0 - smoothstep(0.0, 0.25, abs(fract(vU / 9.0) - 0.5) - 0.44);
    alb *= 0.96 + 0.04 * lane;
    emis = alb * vec3(1.0, 0.90, 0.74) * uNight * 0.85;
    floodK = 0.0; ao = 1.0;
  } else if (vKind < 9.5) {
    floodK = 0.4; ao = mix(0.6, 1.0, clamp(N.y + 1.0, 0.0, 1.0));
  } else if (vKind < 10.5) {
    // printed trackside board: Gantry lock-up and lines (12 m per panel group)
    float sty = floor(vSeed * 255.0 + 0.5);
    float v = clamp((y - vRaw.x * 25.5) / max(vRaw.y * 25.5, 0.1), 0.0, 1.0);   // colour.r/g carry the board's base height and height
    alb = adTex(sty, fract(vU / 12.0), v) * 0.92 + 0.012;
    float lod = 1.0 - smoothstep(0.10, 0.45, fwidth(vU / 2.4));
    alb *= 1.0 - 0.35 * bandf(0.0, 0.012, fract(vU / 4.0)) * lod;   // panel joints
    floodK = 1.25; ao = 1.0;
  } else if (vKind < 11.5) {
    float sd = floor(vSeed * 255.0 + 0.5);
    alb = vec3(0.012);
    vec3 led;
    if (sd < 6.5) {
      // LED perimeter board: every board shows the same Gantry spot, drifting slowly; a new one wipes up every 7 s
      float tt = uTime / 7.0 + 0.3, ci = mod(floor(tt), 6.0), ph = fract(tt);
      float v = clamp((y - 1.0) / 0.9, 0.0, 1.0), u = fract(vU / 12.0 - uTime * 0.012);
      vec3 cur = adTex(ci, u, v), prev = adTex(mod(ci + 5.0, 6.0), u, v);
      led = mix(prev, cur, 1.0 - aaStep(smoothstep(0.0, 0.09, ph) * 1.04, v)) * 0.80 + 0.004;
    } else if (sd < 7.5) {
      // big screen: a picture area and a timing tower, shapes only
      float u = vU / 10.0, v = clamp((y - 4.2) / 5.6, 0.0, 1.0);
      float t = uTime * 0.07;
      // the picture: sky, a stand, the track with a kerb, a car going past
      vec3 pic = mix(vec3(0.42, 0.52, 0.66), vec3(0.16, 0.30, 0.58), smoothstep(0.55, 1.0, v));
      pic = mix(pic, vec3(0.16, 0.17, 0.20) + 0.10 * hash(floor(vec2(u * 60.0 + t * 30.0, v * 40.0))), bandf(0.44, 0.60, v));
      pic = mix(pic, vec3(0.075, 0.078, 0.085), 1.0 - aaStep(0.44, v));
      pic = mix(pic, mix(vec3(0.70, 0.07, 0.05), vec3(0.80), step(0.5, fract(u * 14.0 + t * 30.0))), bandf(0.40, 0.44, v));
      float cx = fract(t * 1.7) * 1.5 - 0.25, cu = (u - cx) * 4.2, cv = (v - 0.27) * 9.0;
      float car = (1.0 - smoothstep(0.80, 0.95, max(abs(cu), abs(cv) * 2.2))) + (1.0 - smoothstep(0.20, 0.28, length(vec2(abs(cu) - 0.55, cv + 0.42))));
      pic = mix(pic, mix(vec3(0.72, 0.06, 0.05), vec3(0.02), step(cv, -0.36)), clamp(car, 0.0, 1.0) * step(0.22, u));
      float rowv = fract(v * 12.0), ri = floor(v * 12.0);
      vec3 tower = vec3(0.02, 0.025, 0.035);
      tower = mix(tower, hue(hash(vec2(ri, 5.0))) * 0.7, bandf(0.035, 0.055, u) * bandf(0.2, 0.8, rowv));
      tower = mix(tower, vec3(0.60), bandf(0.07, 0.07 + 0.10 * (0.5 + 0.5 * hash(vec2(ri, 9.0))), u) * bandf(0.35, 0.65, rowv));
      led = mix(pic, tower, step(u, 0.22) * bandf(0.08, 0.92, v)) * mix(0.55, 1.0, uSig.y);
      // between pictures: the Gantry spot (lock-up, then a line of copy under it)
      float st = uTime / 8.0, sp = step(2.0, mod(floor(st), 3.0));
      if (sp > 0.5 || uSig.y < 0.5) {
        vec3 spot = vec3(0.0013);
        float lu = (u - 0.5) / 0.86 * 0.56 + 0.5, lv = (v - 0.50) / 0.20;
        if (lv > 0.0 && lv < 1.0 && lu > 0.22 && lu < 0.78) spot = adTex(0.0, lu, lv);
        float cu = (u - 0.5) / 0.92 * 0.80 + 0.5, cv2 = (v - 0.27) / 0.13;
        float which = mod(floor(st / 3.0), 2.0) < 0.5 ? 2.0 : 3.0;
        if (cv2 > 0.0 && cv2 < 1.0 && cu > 0.10 && cu < 0.90) spot = max(spot, adTex(which, cu, cv2) * 0.8);
        led = spot;
      }
    } else {
      // stage wall: off between acts, a moving wash of colour while one is on
      int ix = int(clamp(sd - 8.0, 0.0, 6.0));
      float on = uStage[ix];
      float t = uTime * 0.25 + float(ix) * 1.7;
      float bars = 0.5 + 0.5 * sin(vU * 0.9 + sin(t * 2.0 + y * 0.35) * 2.2);
      vec3 wash = mix(hue(t * 0.21 + 0.55), hue(t * 0.21 + 0.92), bars) * (0.55 + 0.45 * sin(y * 0.8 - t * 5.0));
      led = mix(vec3(0.010, 0.014, 0.030), wash * 1.25, on);
    }
    float px = 1.0 - smoothstep(0.25, 0.6, fwidth(vU * 6.0));
    led *= mix(1.0, 0.78 + 0.22 * step(0.25, fract(vU * 6.0)) * step(0.25, fract(y * 6.0)), px);
    emis = led * (0.9 + 0.35 * uNight);
    floodK = 0.15; ao = 1.0;
  } else if (vKind < 12.5) {
    // tent roof: daylight on the outside, the stall lights glow through it at night
    float inner = step(0.002, vSeed);
    alb *= mix(1.0, 0.82, inner);
    emis = vec3(1.0, 0.86, 0.64) * uNight * mix(0.16, 0.50, inner);
    floodK = 0.8; ao = 1.0;
  } else if (vKind < 13.5) {
    emis = alb * STREETC * uNight * 0.55 * smoothstep(4.5, 0.5, y);
    floodK = 0.9; ao = mix(0.75, 1.0, clamp(y / 2.5, 0.0, 1.0));
  } else if (vKind < 14.5) {
    float rp = sin(dot(vW.xz, vec2(5.1, 4.3)) + y * 2.2 - uTime * 5.5 + vSeed * 900.0);
    alb *= 0.80 + 0.20 * rp;
    floodK = 1.2; ao = 1.0;
  } else {
    float sd = floor(vSeed * 255.0 + 0.5);
    alb = vec3(0.02);
    if (sd < 0.5) {
      float v = fract((y - 5.65) / 0.85 * 2.0);
      emis = vec3(1.0, 0.045, 0.02) * (0.03 + 3.2 * uSig.x) * smoothstep(0.46, 0.34, abs(v - 0.5));
    } else {
      emis = mix(vec3(0.02), vec3(0.08, 1.0, 0.25) * 2.4, uSig.y);
    }
    floodK = 0.0; ao = 1.0;
  }
  float ndl = max(dot(N, uSunDir), 0.0);
  float sh = ndl > 0.0 ? shadowAt(vW, N) : 1.0;
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * sh + hemi * ao * mix(0.82, 1.0, sh));
  float fl = lf.x * uFlood * exp(-max(y - 3.0, 0.0) / 15.0) * (0.50 + 0.50 * max(N.y, 0.0)) * floodK;
  col += alb * FLOODC * fl * 2.6;
  float stl = lf.y * uNight * exp(-y / 11.0) * (0.55 + 0.45 * max(N.y, 0.0));
  col += alb * STREETC * stl * 0.55;
  col += emis + specW;
  o = vec4(fog(col, vW), 1.0);
}`;

export const FLAT_VS = `
layout(location=0) in vec2 aPos;
layout(location=1) in vec4 aCol;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform float uY;
void main(){
  vec3 p = vec3(aPos.x * 0.1, uY, aPos.y * 0.1);
  vW = p; vC = toLin(aCol.rgb); vKind = aCol.a * 255.0;
  gl_Position = uVP * vec4(p, 1.0);
}`;

export const GROUND_VS = `
layout(location=0) in vec2 aPos;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform vec3 uLand;
void main(){
  vec3 p = vec3(aPos.x, 0.0, aPos.y);
  vW = p; vC = uLand; vKind = 9.0;
  gl_Position = uVP * vec4(p, 1.0);
}`;

export const FLAT_FS = `
in vec3 vW; in vec3 vC; flat in float vKind;
uniform vec3 uOut;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC;
  float big = vnoise(vW.xz * 0.045);
  if (vKind < 0.5) {
    // grass: patchy at two scales
    alb *= 0.80 + 0.26 * big + 0.16 * vnoise(vW.xz * 0.6);
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 4.0));
    alb *= 1.0 + gl * 0.16 * (hash(floor(vW.xz * 4.0)) - 0.5);
${LOOK.desert ? `  } else if (vKind > 8.5 || (vKind > 3.5 && vKind < 4.5)) {
    // desert ground and sand: wind-blown patches at three scales, no joints
    float fwd = fwidth(vW.x);
    alb *= 0.84 + 0.20 * big + 0.12 * vnoise(vW.xz * 0.31);
    alb *= 1.0 + 0.07 * (vnoise(vW.xz * 1.7) - 0.5) * (1.0 - smoothstep(0.10, 0.45, fwd)) + 0.05 * (vnoise(vW.xz * 6.0) - 0.5) * (1.0 - smoothstep(0.03, 0.12, fwd));
  } else if (vKind < 1.5) {
` : `  } else if (vKind < 1.5 || vKind > 8.5) {
`}    // paving slabs (smaller on the footpaths than on the open ground)
    float sz = vKind < 1.5 ? 1.2 : 3.0;
    vec2 q = vW.xz / sz; vec2 g = abs(fract(q) - 0.5); float fw = max(fwidth(q.x), fwidth(q.y));
    float lod = 1.0 - smoothstep(0.06, 0.40, fw);
    float joint = smoothstep(0.485 - fw, 0.495, max(g.x, g.y));
    alb *= 1.0 - lod * (0.20 * joint - 0.09 * (hash(floor(q)) - 0.5));
    alb *= 0.90 + 0.16 * big;
  } else if (vKind < 2.5) {
    // asphalt: patches, and grain close up
    alb *= 0.86 + 0.22 * vnoise(vW.xz * 0.23);
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 5.0));
    alb *= 1.0 + gl * 0.14 * (hash(floor(vW.xz * 5.0)) - 0.5);
  }
  vec3 up = vec3(0.0, 1.0, 0.0);
  float ndl = pow(max(uSunDir.y, 0.0), 0.62);
  float sh = ndl > 0.0 ? shadowAt(vW, up) : 1.0;
  vec3 col = alb * (uSunCol * ndl * sh + uAmbSky * lf.z * mix(0.80, 1.0, sh));
  col += alb * FLOODC * lf.x * uFlood * (vKind < 0.5 ? 1.1 : (${LOOK.desert ? 'vKind > 8.5 || (vKind > 3.5 && vKind < 4.5)' : 'vKind > 8.5'} ? 0.6 : (vKind < 1.5 ? 0.9 : 1.4)));
  float road = step(1.5, vKind) * step(vKind, 2.5);
  col += alb * STREETC * uNight * (lf.y * 0.75 + road * 0.30);
  col = mix(uOut, col, lf.w);
  o = vec4(fog(col, vW), 1.0);
}`;

export const TRACK_VS = `
layout(location=0) in vec2 aPos;
layout(location=1) in float aS;
layout(location=2) in vec2 aAC;
layout(location=3) in float aKind;
out vec3 vW; out float vS; out float vA; out float vCurv; flat out float vKind;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p; vS = aS * 0.1; vA = aAC.x / 127.0; vCurv = aAC.y; vKind = aKind;
  gl_Position = uVP * vec4(p, 1.0);
}`;

export const TRACK_FS = `
in vec3 vW; in float vS; in float vA; in float vCurv; flat in float vKind;
uniform vec3 uMarks;   // start line s, finish line s, track length
uniform float uHalf;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  float aw = fwidth(vA) * 1.2;
  vec3 alb; float gloss = 0.0;
  if (vKind < 0.5) {
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 6.0));
    alb = vec3(0.060) * (0.88 + 0.16 * vnoise(vW.xz * 0.7) + gl * 0.10 * (vnoise(vW.xz * 9.0) - 0.5));
    // rubbered-in line through the middle
    alb *= 1.0 - 0.22 * exp(-vA * vA * 9.0);
    // white edge lines
    float lw = max(0.055, aw * 1.1);
    float edge = smoothstep(0.955 - lw - aw, 0.955 - lw, abs(vA)) * (1.0 - smoothstep(0.955, 0.955 + aw, abs(vA)));
    alb = mix(alb, vec3(0.62), edge * (1.0 - smoothstep(0.02, 0.10, aw)));
    // start/finish line and grid slots
    float ds = vS - uMarks.x; ds -= uMarks.z * floor(ds / uMarks.z + 0.5);
    float sw = fwidth(vS) * 1.2;
    float line = 1.0 - smoothstep(0.35, 0.35 + sw, abs(ds));
    alb = mix(alb, vec3(0.82), line * step(abs(vA), 0.90));
    float back = -ds;
    if (back > 6.0 && back < 190.0) {
      float k = (back - 6.0) / 8.0; float ki = floor(k); float kf = (k - ki) * 8.0;
      float sideSel = mod(ki, 2.0) < 0.5 ? 1.0 : -1.0;
      float lat = vA * sideSel;
      float box = step(0.18, lat) * step(lat, 0.72);
      float mark = box * (1.0 - smoothstep(0.30, 0.30 + sw, kf));
      float ends = (step(0.18, lat) * step(lat, 0.24) + step(0.66, lat) * step(lat, 0.72)) * step(kf, 1.6);
      alb = mix(alb, vec3(0.80), max(mark, ends) * step(ki, 21.5));
    }
    gloss = 0.25;
  } else if (vKind < 1.5) {
    alb = vec3(0.085);
    float edge = smoothstep(0.86 - aw, 0.86, abs(vA)) * (1.0 - smoothstep(0.93, 0.93 + aw, abs(vA)));
    alb = mix(alb, vec3(0.70), edge);
  } else {
    // apron: kerbs on the inside of corners, painted run-off elsewhere
    float inside = step(0.0, vA * vCurv);
    float tight = smoothstep(9.0, 16.0, abs(vCurv));
    float stripe = step(0.5, fract(vS / 3.0));
    vec3 kerb = mix(vec3(0.72, 0.06, 0.05), vec3(0.85), stripe);
    alb = mix(vec3(0.10, 0.105, 0.11), kerb, inside * tight * (1.0 - smoothstep(0.05, 0.20, aw)));
  }
  vec3 up = vec3(0.0, 1.0, 0.0);
  float ndl = pow(max(uSunDir.y, 0.0), 0.62);
  float sh = ndl > 0.0 ? shadowAt(vW, up) : 1.0;
  vec3 col = alb * (uSunCol * ndl * sh + uAmbSky * mix(lf.z, 1.0, 0.5) * mix(0.80, 1.0, sh));
  col += alb * FLOODC * (0.35 + 0.65 * lf.x) * uFlood * 2.6;
  // the floodlights' sheen on the polished racing surface: brightest looking toward the lamp rows at a low angle
  vec3 V = normalize(uCam - vW);
  vec2 dh = normalize(vW.xz - uCam.xz + vec2(1e-4));
  float acc = 0.0;
#ifdef HQ
  for (int i = 0; i < 5; i++) { float d = 4.0 + float(i) * float(i) * 5.0; acc += lightField(vW.xz + dh * d).x * (1.0 - float(i) * 0.12); }
  acc *= 0.26;
#else
  acc = (lightField(vW.xz + dh * 6.0).x + lightField(vW.xz + dh * 30.0).x) * 0.5;
#endif
  float graze = pow(clamp(1.0 - V.y, 0.0, 1.0), 4.0);
  float rough = 0.75 + 0.5 * vnoise(vW.xz * 1.3);
  col += FLOODC * uFlood * gloss * (0.05 * pow(max(1.0 - V.y, 0.0), 3.0) + acc * graze * rough * 1.1);
  col += skyColor(reflect(-V, up)) * gloss * graze * 0.35;
  o = vec4(fog(col, vW), 1.0);
}`;

export const WATER_VS = `
layout(location=0) in vec2 aPos;
out vec3 vW;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p;
  gl_Position = uVP * vec4(p, 1.0);
}`;

export const WATER_FS = `
in vec3 vW;
uniform vec3 uOut;
uniform vec2 uInvRes;
uniform sampler2D uRefl;
out vec4 o;
vec2 wave(vec2 p, vec2 d, float k, float w, float a){ return d * (a * cos(dot(d, p) * k + uTime * w)); }
void main(){
  vec3 toC = uCam - vW; float dist = length(toC); vec3 V = toC / dist;
  vec2 p = vW.xz;
  float amp = 1.0 / (1.0 + dist * 0.0030);
  vec2 g = wave(p, vec2(0.80, 0.60), 0.90, 1.1, 0.020) + wave(p, vec2(-0.55, 0.83), 1.37, 1.5, 0.018)
         + wave(p, vec2(0.25, -0.97), 2.30, 2.1, 0.014) + wave(p, vec2(-0.92, -0.39), 0.41, 0.7, 0.016)
         + wave(p, vec2(0.62, -0.78), 3.70, 2.9, 0.010) + wave(p, vec2(-0.17, 0.98), 5.90, 3.6, 0.007);
  g *= amp;
  vec3 N = normalize(vec3(g.x, 1.0, g.y));
  float fres = 0.02 + 0.98 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  vec3 refl = skyColor(R); vec3 smear = vec3(0.0);
#ifdef REFL
  vec2 suv = gl_FragCoord.xy * uInvRes + vec2(g.x * 0.10, g.y * 0.22 + abs(g.x) * 0.10);
  vec4 rt = texture(uRefl, suv);
  refl = mix(refl, rt.rgb, rt.a);
  smear = rt.rgb * rt.a * 0.9 * uNight;
  vec4 r2 = texture(uRefl, suv + vec2(g.y * 0.05, 0.035 + g.x * 0.12)), r3 = texture(uRefl, suv + vec2(-g.x * 0.05, 0.085 + g.y * 0.16));
  smear += (max(r2.rgb - 0.2, 0.0) * r2.a + max(r3.rgb - 0.2, 0.0) * r3.a * 0.7) * uNight;
#else
  // no mirror pass: stretch the glow of the shore lights toward the viewer
  vec2 dh = normalize(vW.xz - uCam.xz + vec2(1e-4));
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float d = 22.0 + float(i) * float(i) * 20.0;
    vec4 l = lightField(p + dh * d);
    acc += (STREETC * l.y * uNight * 0.9 + FLOODC * l.x * uFlood * 1.3) * (1.0 - float(i) * 0.15);
  }
  // the glow breaks up into glints on the ripples
  float glint = clamp(0.55 + (g.y + g.x) * 9.0 / max(amp, 0.05), 0.0, 1.6);
  refl += acc * 0.26 * glint;
#endif
  vec4 lf = lightField(p);
  vec3 deep = vec3(0.012, 0.045, 0.060) * (uAmbSky * 1.2 + uSunCol * max(uSunDir.y, 0.0) * 0.25);
  vec3 col = mix(deep, refl, fres) + smear * 0.22;
  float sd = max(dot(R, uSunDir), 0.0);
  col += uSunCol * pow(sd, 700.0) * 0.30 * step(0.0, uSunDir.y);
  col = mix(uOut, col, lf.w);
  o = vec4(fog(col, vW), 1.0);
}`;

export const SKY_VS = `
out vec2 vP;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  vP = p; gl_Position = vec4(p, 1.0, 1.0);   // at the far end of depth: drawn only where nothing stands in front
}`;
export const SKY_FS = `
in vec2 vP;
uniform mat4 uInvVP;
out vec4 o;
void main(){
  vec4 a = uInvVP * vec4(vP, -1.0, 1.0); vec4 b = uInvVP * vec4(vP, 1.0, 1.0);
  vec3 d = normalize(b.xyz / b.w - a.xyz / a.w);
  d.y *= uMirY;
  vec3 c = skyColor(d);
  vec3 fc = mix(horAt(d), uSkyZen, 0.20);
  c = mix(c, fc, exp(-max(d.y, 0.0) * 34.0));
  if (d.y < 0.0) c = fc;
  float sd = dot(d, uSunDir);
  c += uSunCol * smoothstep(0.99990, 0.99996, sd) * 4.0 * step(-0.02, uSunDir.y);
  // clouds: a thin broken layer, lit by the sky, the low sun and the city below (a drawing, not the weather)
  float cl = 0.0;
  if (d.y > 0.015) {
    vec2 q = d.xz / (d.y + 0.16) * 1.15 + vec2(uTime * 0.0035, 0.0);
#ifdef HQ
    float n = vnoise(q) * 0.52 + vnoise(q * 2.13 + 7.3) * 0.27 + vnoise(q * 4.37 + 1.7) * 0.14 + vnoise(q * 9.1 + 4.1) * 0.07;
#else
    float n = vnoise(q) * 0.56 + vnoise(q * 2.13 + 7.3) * 0.30 + 0.07;
#endif
    cl = smoothstep(0.55, 0.80, n) * smoothstep(0.015, 0.14, d.y);
    float thick = smoothstep(0.62, 0.90, n);
    vec2 sa = normalize(d.xz + vec2(1e-5)), sb = normalize(uSunDir.xz + vec2(1e-5));
    float toward = 0.5 + 0.5 * dot(sa, sb);
    vec3 lit = uAmbSky * mix(1.55, 1.05, thick) * mix(1.0, 0.42, uNight) + uSunCol * (0.20 + 0.55 * toward * toward) * mix(1.0, 0.55, thick) + vec3(0.016, 0.011, 0.007) * uNight;
    c = mix(c, lit, cl * mix(0.82, 0.62, uNight));
  }
  // stars: fixed cells on the sky sphere, fade in with night, hidden near the horizon haze
  vec3 q = d * 420.0; vec3 ci = floor(q);
  float h = hash(ci.xy + ci.z * 17.0);
  float st = step(0.9965, h) * smoothstep(0.75, 0.0, length(fract(q) - 0.5) * 2.0);
  c += vec3(0.8, 0.85, 1.0) * st * uNight * smoothstep(0.08, 0.35, d.y) * 0.035 * (0.4 + fract(h * 91.0)) * (1.0 - cl);
  o = vec4(c, 0.0);
}`;

export const LAMP_VS = `
layout(location=0) in vec2 aQ;
layout(location=1) in vec3 aP;
layout(location=2) in vec2 aD;
uniform vec2 uPx;       // viewport size in px
uniform float uSize;    // world radius
uniform float uMinPx;
out vec2 vQ; out float vI;
void main(){
  vec3 p = aP; p.y *= uMirY;
  vec4 c = uVP * vec4(p, 1.0);
  vec4 c2 = uVP * vec4(p + vec3(0.0, uSize, 0.0), 1.0);
  float rpx = abs(c2.y / c2.w - c.y / c.w) * 0.5 * uPx.y;
  float k = max(rpx, uMinPx);
  float dim = min(1.0, (rpx * rpx) / (uMinPx * uMinPx) + 0.25);
  vec2 toC = normalize(uCam.xz - p.xz);
  float aim = 0.30 + 0.70 * smoothstep(-0.35, 0.55, dot(toC, aD));
  vI = dim * aim;
  vQ = aQ;
  c.xy += aQ * k * 2.0 / uPx * c.w;
  gl_Position = c;
}`;
export const LAMP_FS = `
in vec2 vQ; in float vI;
uniform vec3 uColor;
out vec4 o;
void main(){
  float r2 = dot(vQ, vQ);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 9.0);
  float halo = (1.0 - r2) * (1.0 - r2) * 0.10;
  vec3 c = uColor * (core + halo) * vI;
  o = vec4(c, clamp(max(c.r, c.g), 0.0, 1.0));
}`;

export const TREE_VS = `
layout(location=0) in vec3 aPos;
layout(location=1) in float aPart;     // 0 crown, 1 trunk and branches
layout(location=2) in vec4 aInst;      // x, z, scale, rnd
layout(location=3) in vec4 aCen;       // centre of the lobe this vertex belongs to, shade
out vec3 vW; out vec3 vN; out vec3 vC; out float vH; out vec3 vL;
void main(){
  float s = aInst.z;
  float ang = aInst.w * 6.2831;
  float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape, lc = aCen.xyz * shape;
  vec3 ln = lp - lc; ln = aPart < 0.5 ? normalize(ln + vec3(0.0, 0.35 * length(ln), 0.0)) : normalize(ln + vec3(1e-4, 0.0, 0.0));
  lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  ln.xz = vec2(ln.x * cs - ln.z * sn, ln.x * sn + ln.z * cs);
  vec3 p = vec3(aInst.x, 0.0, aInst.y) + lp * s;
  p.y *= uMirY; ln.y *= uMirY;
  vW = p; vN = ln; vH = clamp((aPos.y - 4.4) / 4.2, 0.0, 1.0); vL = aPos * 1.0 + aInst.w * 31.0;
  vec3 g = mix(vec3(0.034, 0.088, 0.036), vec3(0.090, 0.155, 0.050), fract(aInst.w * 3.7)) * aCen.w;
  vC = aPart < 0.5 ? g : vec3(0.085, 0.066, 0.050);
  gl_Position = uVP * vec4(p, 1.0);
}`;
export const TREE_FS = `
in vec3 vW; in vec3 vN; in vec3 vC; in float vH; in vec3 vL;
out vec4 o;
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  // clumps of leaves: light and dark patches that hold still on the crown
  float lod = 1.0 - smoothstep(0.15, 0.7, fwidth(vL.x * 1.7));
  float n = vnoise(vL.xz * 1.7 + vL.y * 1.3) * 0.6 + vnoise(vL.xy * 4.1 + vL.z * 2.9) * 0.4;
  vec3 alb = vC * mix(1.0, 0.62 + 0.80 * n, lod);
  float ndl = max(dot(N, uSunDir) * 0.62 + 0.38, 0.0);
  float sh = uSunDir.y > 0.0 ? shadowAt(vec3(vW.x, abs(vW.y), vW.z), N) : 1.0;
  float ao = (0.34 + 0.66 * vH) * mix(1.0, 0.70 + 0.5 * n, lod);
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * mix(0.35, 1.0, sh) + hemi * ao);
  col += alb * FLOODC * lf.x * uFlood * 2.0 * (0.4 + 0.6 * vH);
  col += alb * STREETC * lf.y * uNight * 1.25 * (1.0 - 0.55 * vH) * (0.6 + 0.4 * max(-N.y, 0.0) + 0.3);
  o = vec4(fog(col, vW), 1.0);
}`;

export const PEOPLE_VS = `
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec2 aPA;       // part (+ a quarter step per group: .25 left arm, .5 right arm, .75 head and neck), shade
layout(location=3) in vec4 aI0;       // x, y, z, facing
layout(location=4) in vec2 aI1;       // rnd, 0 seat that may be taken / 1 seat kept empty / 2 on foot / 3 nothing
uniform float uOcc;
uniform float uLive;                  // 1 while cars are on track: heads follow them, some people clap
out vec3 vW; out vec3 vN; out vec3 vC; out vec3 vC2; out float vHair; out float vAO; out vec3 vL; flat out vec3 vInfo;
vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
void main(){
  float aPart = floor(aPA.x + 0.01), grp = floor(fract(aPA.x + 0.01) * 4.0 + 0.5);
  float rnd = aI1.x, h1 = fract(rnd * 57.31), h2 = fract(rnd * 113.7), h3 = fract(rnd * 331.3), h4 = fract(rnd * 719.3), h5 = fract(rnd * 1291.7);
  bool body = aPart > 0.5 && abs(aPart - 5.0) > 0.5;
  bool foot = abs(aI1.y - 2.0) < 0.5;
  bool show = body ? (foot || (aI1.y < 0.5 && rnd >= 1.0 - uOcc)) : !foot;
  if (aI1.y > 2.5) show = false;   // the viewer's own seat
  float cap = step(0.70, fract(rnd * 3571.0));
  float longHair = step(0.62, fract(rnd * 5381.0)) * (1.0 - cap);
  if (abs(aPart - 8.0) < 0.5 && cap < 0.5) show = false;
  if (abs(aPart - 9.0) < 0.5 && longHair < 0.5) show = false;
  vec3 lp = aPos, ln = aNrm; float yaw = aI0.w;
  if (body) {
    float sh = foot ? 1.365 : 0.925, nz = foot ? 0.0 : -0.096;   // shoulder height, neck line
    float pose = fract(rnd * 9973.0);
    if (grp > 0.5 && grp < 2.5) {
      // arms swing from the shoulder: a phone held up, or clapping while the cars are out
      float a = 0.0;
      if (pose < 0.10) a = -1.35 - 0.25 * h1;
      else if (pose < 0.24) a = uLive * (-1.15 + 0.22 * sin(uTime * 7.5 + rnd * 40.0)) * step(0.0, sin(uTime * 0.35 + rnd * 30.0));
      else if (foot && pose < 0.40) a = -0.35;
      if (a != 0.0) {
        vec2 q = rot(vec2(lp.y - sh, lp.z - nz), a); lp.y = sh + q.x; lp.z = nz + q.y;
        vec2 qn = rot(ln.yz, a); ln.yz = qn;
        if (pose < 0.10) lp.x *= 0.72;   // both hands on the phone
      }
    } else if (grp > 2.5) {
      // heads: everyone looks somewhere slightly different; with cars out they turn with the cars going by
      float along = dot(aI0.xz, vec2(cos(aI0.w), -sin(aI0.w)));
      float turn = (h2 - 0.5) * 0.9;
      turn = mix(turn, 0.75 * sin(uTime * 0.85 - along * 0.045) + (h2 - 0.5) * 0.3, uLive * 0.85);
      vec2 q = rot(vec2(lp.x, lp.z - nz), -turn); lp.x = q.x; lp.z = nz + q.y;
      vec2 qn = rot(ln.xz, -turn); ln.xz = qn;
    }
    if (foot) {
      lp *= 0.92 + 0.13 * h1;
      lp.x += max(lp.y - 0.1, 0.0) * 0.012 * sin(uTime * 0.7 + rnd * 60.0);   // weight shifting from foot to foot
    } else {
      // taller and shorter people, a little lean and a turn of the shoulders, breathing
      float up = max(lp.y - 0.47, 0.0);
      lp.y = min(lp.y, 0.47) + up * (0.88 + 0.14 * h1);
      lp.z += up * ((fract(rnd * 911.0) - 0.45) * 0.16 + 0.010 * sin(uTime * 0.9 + rnd * 50.0));
      yaw += (h2 - 0.5) * 0.30 * step(0.47, lp.y);
    }
  }
  float cs = cos(yaw), sn = sin(yaw);
  vec3 p = aI0.xyz + vec3(lp.x * cs + lp.z * sn, lp.y, -lp.x * sn + lp.z * cs);
  vec3 n = vec3(ln.x * cs + ln.z * sn, ln.y, -ln.x * sn + ln.z * cs);
  vec3 shirt = h3 < 0.22 ? vec3(0.50, 0.045, 0.04) : h3 < 0.40 ? vec3(0.56, 0.56, 0.58) : h3 < 0.54 ? vec3(0.03, 0.07, 0.22) : h3 < 0.66 ? vec3(0.022, 0.022, 0.026)
             : h3 < 0.76 ? vec3(0.58, 0.25, 0.03) : h3 < 0.86 ? vec3(0.02, 0.24, 0.25) : h3 < 0.93 ? vec3(0.40, 0.46, 0.58) : vec3(0.52, 0.48, 0.36);
  shirt = mix(vec3(dot(shirt, vec3(0.3, 0.5, 0.2))), shirt, 0.82) * (0.70 + 0.25 * fract(rnd * 173.0));
  vec3 skin = mix(vec3(0.60, 0.41, 0.31), vec3(0.17, 0.10, 0.065), h4 * h4);
  vec3 legs = h5 < 0.40 ? vec3(0.035, 0.055, 0.11) : h5 < 0.68 ? vec3(0.02, 0.02, 0.024) : h5 < 0.86 ? vec3(0.40, 0.34, 0.24) : vec3(0.22, 0.23, 0.25);
  vec3 hair = mix(vec3(0.012, 0.011, 0.010), vec3(0.085, 0.050, 0.028), fract(rnd * 2311.0) * fract(rnd * 2311.0));
  vec3 capCol = mix(shirt, fract(rnd * 4127.0) < 0.5 ? vec3(0.03, 0.05, 0.13) : vec3(0.42, 0.05, 0.04), step(0.45, fract(rnd * 6007.0)));
  vC = aPart < 0.5 ? vec3(0.035, 0.050, 0.085) : aPart < 1.5 ? shirt : aPart < 3.5 ? skin : aPart < 4.5 ? legs : aPart < 5.5 ? vec3(0.07, 0.075, 0.08) : aPart < 6.5 ? mix(vec3(0.03), vec3(0.6), step(0.7, h1)) : aPart < 7.5 ? hair : aPart < 8.5 ? capCol : aPart < 9.5 ? hair : skin;
  // lo head: skin with a painted hairline (or the cap); hi hair: hair with the cap painted over its top
  bool lo = abs(aPart - 2.0) < 0.5, hr = abs(aPart - 7.0) < 0.5;
  vC2 = lo ? mix(hair, capCol, cap) : capCol;
  vHair = lo ? mix(max(aNrm.y - 0.22, -aNrm.z * 1.2 - 0.30), aNrm.y - 0.30, cap) : hr ? mix(-1.0, aNrm.y - 0.42, cap) : -1.0;
  vAO = aPA.y;
  vW = p; vN = n; vL = aPos; vInfo = vec3(aPart, rnd, foot ? 1.0 : 0.0);
  gl_Position = show ? uVP * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;
export const PEOPLE_FS = `
in vec3 vW; in vec3 vN; in vec3 vC; in vec3 vC2; in float vHair; in float vAO; in vec3 vL; flat in vec3 vInfo;
uniform vec4 uStageL[7];   // x, z, 1 while an act is on, a number for its colour
out vec4 o;
vec3 hue3(float h){ return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  vec3 alb = mix(vC, vC2, smoothstep(-0.03, 0.03, vHair));
  if (abs(vInfo.x - 10.0) < 0.5) {
    // a face is only hinted: shade where the eyes sit and under the nose
    vec2 e = vec2(abs(vL.x) - 0.034, vL.y - 1.140);
    float eye = (1.0 - smoothstep(0.008, 0.026, length(e * vec2(1.0, 1.5)))) * step(-0.02, vL.z);
    float mouth = (1.0 - smoothstep(0.004, 0.012, abs(vL.y - 1.072))) * (1.0 - smoothstep(0.018, 0.030, abs(vL.x))) * step(-0.02, vL.z);
    alb *= 1.0 - 0.55 * eye - 0.30 * mouth;
  }
  if (abs(vInfo.x - 1.0) < 0.5) {
    // shirts: some carry a chest band or darker sleeves, all have a little weave so they are not flat paint
    float k = fract(vInfo.y * 811.0);
    float yb = (vL.y - mix(0.46, 0.88, vInfo.z)) / 0.52;
    if (k < 0.30) alb = mix(alb, mix(vec3(0.62), vec3(0.03), step(0.35, dot(alb, vec3(0.33)))), smoothstep(0.70, 0.73, yb) * (1.0 - smoothstep(0.84, 0.87, yb)) * 0.85);
    else if (k < 0.50) alb *= mix(1.0, 0.55, step(0.175, abs(vL.x)));
    alb *= 0.94 + 0.10 * vnoise(vL.xy * 90.0 + vL.z * 55.0);
  }
  float ndl = max(dot(N, uSunDir) * 0.75 + 0.25, 0.0);
  float sh = uSunDir.y > 0.0 ? shadowAt(vW, N) : 1.0;
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * sh + hemi * vAO * mix(0.82, 1.0, sh));
  // floodlight comes from where the light field gets brighter (the trusses over the track), from above
  float fK = lf.x * uFlood * exp(-max(vW.y - 3.0, 0.0) / 15.0);
  if (fK > 0.002) {
#ifdef HQ
    float gx = lightField(vW.xz + vec2(6.0, 0.0)).x - lightField(vW.xz - vec2(6.0, 0.0)).x;
    float gz = lightField(vW.xz + vec2(0.0, 6.0)).x - lightField(vW.xz - vec2(0.0, 6.0)).x;
    vec3 L = normalize(vec3(gx * 7.0, 0.55, gz * 7.0));
#else
    vec3 L = vec3(0.0, 1.0, 0.0);
#endif
    float fd = max(dot(N, L) * 0.62 + 0.38, 0.0);
    col += alb * FLOODC * fK * fd * mix(0.75, 1.0, vAO) * 2.5;
  }
  col += alb * STREETC * lf.y * uNight * exp(-vW.y / 11.0) * (0.55 + 0.45 * max(N.y, 0.0)) * vAO * 0.75;
  // a crowd in front of a stage catches its light
  for (int i = 0; i < 7; i++) {
    vec4 sl = uStageL[i]; if (sl.z < 0.5) continue;
    vec3 d = vec3(sl.x - vW.x, 7.0 - vW.y, sl.y - vW.z); float dl = length(d);
    if (dl > 130.0) continue;
    vec3 wash = mix(vec3(1.0, 0.92, 0.82), hue3(uTime * 0.045 + sl.w), 0.55);
    col += alb * wash * uNight * (0.35 + 0.65 * max(dot(N, d / dl), 0.0)) * 22.0 / (40.0 + dl * dl * 0.06);
  }
  vec3 V = normalize(uCam - vW);
  float rim = pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 3.0);
  col += alb * hemi * rim * 0.6;
  o = vec4(fog(col, vW), 1.0);
}`;

export const BEAM_VS = `
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aCol;
layout(location=2) in vec2 aUV;
out vec3 vC; out vec2 vUV; out vec3 vW;
void main(){ vW = aPos; vC = aCol; vUV = aUV; gl_Position = uVP * vec4(aPos, 1.0); }`;
export const BEAM_FS = `
in vec3 vC; in vec2 vUV; in vec3 vW;
out vec4 o;
void main(){
  float a = 1.0 - abs(vUV.x); a = a * a * (1.0 - vUV.y) * (1.0 - vUV.y) * smoothstep(0.0, 0.04, vUV.y);
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(vC * a * f, 0.0);
}`;

export const CAR_VS = `
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in float aPart;    // 0 paint, 1 tyre, 2 rear light, 3 carbon, 4 wheel face, 5 helmet
layout(location=3) in vec4 aInst;     // x, z, heading cos, heading sin
layout(location=4) in vec3 aTint;
out vec3 vW; out vec3 vN; out vec3 vC; out vec3 vL; flat out float vPart;
void main(){
  vec3 lp = aPos;
  vec3 p = vec3(aInst.x + lp.x * aInst.z - lp.z * aInst.w, lp.y, aInst.y + lp.x * aInst.w + lp.z * aInst.z);
  vec3 n = vec3(aNrm.x * aInst.z - aNrm.z * aInst.w, aNrm.y, aNrm.x * aInst.w + aNrm.z * aInst.z);
  p.y *= uMirY; n.y *= uMirY;
  vW = p; vN = n; vPart = aPart; vL = aPos;
  vec3 second = mix(vec3(0.75), vec3(0.03), step(0.45, dot(aTint, vec3(0.33))));
  vC = aPart < 0.5 ? aTint : aPart < 1.5 ? vec3(0.012) : aPart < 2.5 ? vec3(1.0, 0.05, 0.03) : aPart < 3.5 ? vec3(0.018, 0.019, 0.022) : aPart < 4.5 ? vec3(0.05) : mix(second, aTint, 0.35);
  gl_Position = uVP * vec4(p, 1.0);
}`;
export const CAR_FS = `
in vec3 vW; in vec3 vN; in vec3 vC; in vec3 vL; flat in float vPart;
out vec4 o;
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC; float gloss = 0.0;
  if (vPart < 0.5) {
    // livery on the real car shape: the team colour, a second colour on the wing end plates, the engine cover fin and the nose tip;
    // what faces the road and the floor edge are bare carbon
    vec3 second = mix(vec3(0.78), vec3(0.03), step(0.45, dot(vC, vec3(0.33))));
    float az = abs(vL.z);
    float wingEnd = step(2.0, vL.x) * step(0.80, az) + step(vL.x, -1.8) * step(0.47, az);
    float fin = step(vL.x, -0.2) * step(-1.95, vL.x) * (1.0 - smoothstep(0.05, 0.08, az)) * step(0.74, vL.y);
    float nose = step(2.55, vL.x) * step(az, 0.26);
    alb = mix(alb, second, clamp(wingEnd + fin + nose, 0.0, 1.0) * 0.92);
    float under = max(smoothstep(-0.25, -0.60, N.y), 1.0 - smoothstep(0.100, 0.125, vL.y));
    alb = mix(alb, vec3(0.018, 0.019, 0.022), under);
    gloss = 1.0 - 0.8 * under;
  } else if (vPart > 0.5 && vPart < 1.5) {
    // tyre: a compound ring on the outer side wall
    float r = length(vec2(vL.x - (vL.x > 0.0 ? 1.70 : -1.70), vL.y - 0.359));
    float ring = step(0.915, abs(vL.z)) * smoothstep(0.283, 0.290, r) * (1.0 - smoothstep(0.306, 0.313, r));
    alb = mix(alb, vec3(0.85, 0.66, 0.05), ring * 0.9);
  } else if (vPart > 3.5 && vPart < 4.5) {
    float r = length(vec2(vL.x - (vL.x > 0.0 ? 1.70 : -1.70), vL.y - 0.359)) / 0.236;
    alb = mix(vec3(0.03), vec3(0.15, 0.15, 0.16), smoothstep(0.50, 0.58, r) * (1.0 - smoothstep(0.88, 0.96, r)));
    gloss = 0.35;
  } else if (vPart > 4.5) gloss = 1.0;
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl + hemi);
  float fl = (0.35 + 0.65 * lf.x) * uFlood;
  col += alb * FLOODC * fl * 3.0 * (0.40 + 0.60 * max(N.y, 0.0));
  // paint shines: the sky and the lamp rows show on the surfaces that face up
  vec3 V = normalize(uCam - vW); vec3 R = reflect(-V, N); R.y = abs(R.y);
  float fres = 0.04 + 0.96 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
  col += gloss * fres * (skyColor(R) * 0.6 + FLOODC * fl * 0.9 * smoothstep(0.55, 0.95, R.y));
  col += gloss * FLOODC * fl * 0.6 * pow(max(R.y, 0.0), 24.0);
  if (vPart > 1.5 && vPart < 2.5) col += vec3(1.0, 0.06, 0.03) * (0.6 + 2.4 * uNight);
  o = vec4(fog(col, vW), 1.0);
}`;

export const TRAIL_VS = `
layout(location=0) in vec4 aPos;   // xyz, t (1 at the car, 0 at the tail)
out float vT; out vec3 vW;
void main(){ vec3 p = aPos.xyz; p.y *= uMirY; vW = p; vT = aPos.w; gl_Position = uVP * vec4(p, 1.0); }`;
export const TRAIL_FS = `
in float vT; in vec3 vW;
uniform float uK;
out vec4 o;
void main(){
  vec3 c = mix(vec3(1.0, 0.10, 0.04), vec3(1.0, 0.55, 0.30), vT * vT * vT) * vT * vT * uK;
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(c * f, 0.0);
}`;

export const FENCE_VS = `
layout(location=0) in vec3 aPos;
layout(location=1) in float aS;
layout(location=2) in float aT;
out vec3 vW; out vec2 vUV;
void main(){
  vec3 p = aPos * 0.1;
  vW = p; vUV = vec2(aS * 0.1, aT * 2.5);
  gl_Position = uVP * vec4(p, 1.0);
}`;
export const FENCE_FS = `
in vec3 vW; in vec2 vUV;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  vec2 q = vUV / 0.16;
  float fw = max(fwidth(q.x), fwidth(q.y));
  float d = 1.0 - smoothstep(0.25, 0.8, fw);
  vec2 f = abs(fract(vec2(q.x + q.y, q.x - q.y) * 0.5) - 0.5);
  float wire = 1.0 - smoothstep(0.03, 0.09, min(f.x, f.y));
  float a = mix(0.12, wire * 0.42, d);
  vec3 col = vec3(0.34, 0.35, 0.37) * (uSunCol * max(uSunDir.y, 0.0) * 0.6 + uAmbSky) + vec3(0.30) * FLOODC * lf.x * uFlood * 2.0;
  o = vec4(fog(col, vW), a);
}`;

export const DEPTH_SOLID_VS = `
layout(location=0) in vec4 aPos;
uniform mat4 uLVP;
invariant gl_Position;
void main(){ vec3 p = aPos.xyz * 0.1; gl_Position = uLVP * vec4(p, 1.0); }`;
export const DEPTH_TREE_VS = `
layout(location=0) in vec3 aPos;
layout(location=2) in vec4 aInst;
uniform mat4 uLVP;
void main(){
  float s = aInst.z; float ang = aInst.w * 6.2831; float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape; lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  gl_Position = uLVP * vec4(vec3(aInst.x, 0.0, aInst.y) + lp * s, 1.0);
}`;
export const DEPTH_FS = `void main(){}`;
export const DEPTH_GROUND_VS = `
layout(location=0) in vec2 aPos;
uniform mat4 uLVP; uniform float uY;
void main(){ gl_Position = uLVP * vec4(aPos.x, uY, aPos.y, 1.0); }`;

// soft dark patches under people and cars: what keeps them standing on the ground
export const BLOB_VS = `
layout(location=0) in vec2 aQ;
layout(location=1) in vec4 aI;
uniform float uCar;
out vec2 vQ; out vec3 vW;
void main(){
  vec2 c, ax, sz;
  if (uCar > 0.5) { c = aI.xy; ax = aI.zw; sz = vec2(3.1, 1.25); }
  else { c = aI.xz; ax = vec2(sin(aI.w), cos(aI.w)); sz = vec2(0.36, 0.44); }
  vec2 p = c + ax * aQ.x * sz.x + vec2(-ax.y, ax.x) * aQ.y * sz.y;
  vQ = aQ; vW = vec3(p.x, 0.0, p.y);
  gl_Position = uVP * vec4(vW, 1.0);
}`;
export const BLOB_FS = `
in vec2 vQ; in vec3 vW;
uniform float uCar; uniform float uK;
out vec4 o;
void main(){
  float r = uCar > 0.5 ? max(abs(vQ.x), abs(vQ.y)) : length(vQ);
  float a = (1.0 - smoothstep(uCar > 0.5 ? 0.55 : 0.15, 1.0, r)) * uK;
  a *= 1.0 - smoothstep(120.0, 260.0, distance(vW, uCam));
  o = vec4(0.0, 0.0, 0.0, a);
}`;

// ambient occlusion from the depth buffer (half resolution): creases, feet, seats and wall bases get their shade
export const AO_FS = `
in vec2 vUV;
uniform sampler2D uDepth; uniform vec4 uProj; uniform vec2 uNF; uniform vec2 uRes;
out vec4 o;
float lin(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
vec3 vpos(vec2 uv){ float z = lin(texture(uDepth, uv).r); vec2 n = uv * 2.0 - 1.0; return vec3((n.x + uProj.z) / uProj.x * z, (n.y + uProj.w) / uProj.y * z, -z); }
void main(){
  float d0 = texture(uDepth, vUV).r;
  if (d0 > 0.99999) { o = vec4(1.0); return; }
  vec3 p = vpos(vUV);
  vec2 t = 1.0 / uRes;
  vec3 px = vpos(vUV + vec2(t.x, 0.0)) - p, mx = p - vpos(vUV - vec2(t.x, 0.0));
  vec3 py = vpos(vUV + vec2(0.0, t.y)) - p, my = p - vpos(vUV - vec2(0.0, t.y));
  vec3 dx = abs(px.z) < abs(mx.z) ? px : mx, dy = abs(py.z) < abs(my.z) ? py : my;
  vec3 n = normalize(cross(dx, dy));
  vec2 c = floor(mod(gl_FragCoord.xy, 4.0));
  float ang = (c.x + c.y * 4.0) / 16.0 * 6.2832 * 2.6;
  float occ = 0.0;
  for (int i = 0; i < 10; i++) {
    float fi = (float(i) + 0.5) / 10.0;
    float rad = (i < 5 ? 0.45 : 1.5) * (0.35 + 0.65 * fi);      // two scales: contact, then wall-sized
    float a = ang + float(i) * 2.39996;
    vec2 off = vec2(cos(a), sin(a)) * min(rad * vec2(uProj.x, uProj.y) * 0.5 / -p.z, vec2(0.03));
    vec3 v = vpos(vUV + off) - p;
    float l2 = dot(v, v), R2 = (i < 5 ? 0.45 * 0.45 : 1.5 * 1.5) * 1.6;
    occ += max(dot(v, n) - 0.03 - 0.002 * -p.z, 0.0) / (l2 + 0.02) * max(1.0 - l2 / R2, 0.0) * (i < 5 ? 0.8 : 1.6);
  }
  float ao = clamp(1.0 - occ * 0.24, 0.45, 1.0);
  ao = mix(ao, 1.0, smoothstep(180.0, 420.0, -p.z));
  ao = mix(1.0, ao, smoothstep(1.0, 3.5, -p.z));   // what is right in front of the lens is out of focus anyway
  o = vec4(ao);
}`;

export const QUAD_VS = `
out vec2 vUV;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUV = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;
// first bloom step: exposure + soft knee, 13-tap downsample
export const DOWN_FS = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uFirst; uniform float uExposure; uniform float uKnee;
out vec4 o;
vec3 pre(vec3 c){
  if (!(c.r + c.g + c.b < 1.0e6)) c = vec3(0.0);   // a pixel that is not a number would spread through every blur below and black out half the picture: drop it here
  if (uFirst < 0.5) return c;
  c *= uExposure;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - uKnee, 0.0); k = k * k / (k + 0.5);
  return c * (k / max(l, 1e-4));
}
void main(){
  vec2 t = uTexel;
  vec3 a = pre(texture(uTex, vUV + t * vec2(-1.0, -1.0)).rgb), b = pre(texture(uTex, vUV + t * vec2(1.0, -1.0)).rgb);
  vec3 c = pre(texture(uTex, vUV + t * vec2(-1.0, 1.0)).rgb), d = pre(texture(uTex, vUV + t * vec2(1.0, 1.0)).rgb);
  vec3 e = pre(texture(uTex, vUV).rgb);
  o = vec4((a + b + c + d) * 0.2 + e * 0.2, 1.0);
}`;
export const UP_FS = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel;
out vec4 o;
void main(){
  vec2 t = uTexel;
  vec3 s = texture(uTex, vUV).rgb * 4.0;
  s += (texture(uTex, vUV + vec2(t.x, 0.0)).rgb + texture(uTex, vUV - vec2(t.x, 0.0)).rgb + texture(uTex, vUV + vec2(0.0, t.y)).rgb + texture(uTex, vUV - vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(uTex, vUV + t).rgb + texture(uTex, vUV - t).rgb + texture(uTex, vUV + vec2(t.x, -t.y)).rgb + texture(uTex, vUV + vec2(-t.x, t.y)).rgb;
  o = vec4(s / 16.0, 1.0);
}`;
export const COMP_FS = `
in vec2 vUV; uniform sampler2D uTex; uniform sampler2D uBloom; uniform sampler2D uAo; uniform vec2 uAoT; uniform float uAoK; uniform sampler2D uBlurA; uniform sampler2D uBlurB; uniform sampler2D uDepthC; uniform vec3 uDof; uniform float uExposure; uniform float uBloomK; uniform float uVig;
out vec4 o;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float n2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float linZ(float d){ float z = d * 2.0 - 1.0; return 2.0 * uDof.y * uDof.z / (uDof.z + uDof.y - z * (uDof.z - uDof.y)); }
void main(){
  vec3 c = texture(uTex, vUV).rgb * uExposure;
  if (uDof.x > 0.0) {
    // from a seat the lens is on the track: the heads right in front fall out of focus, as they do in a photograph
    vec2 r = uAoT * 5.0; float z = linZ(texture(uDepthC, vUV).r);
    z = min(z, min(min(linZ(texture(uDepthC, vUV + vec2(r.x, 0.0)).r), linZ(texture(uDepthC, vUV - vec2(r.x, 0.0)).r)), min(linZ(texture(uDepthC, vUV + vec2(0.0, r.y)).r), linZ(texture(uDepthC, vUV - vec2(0.0, r.y)).r))));
    float coc = (1.0 - smoothstep(0.8, 4.2, z)) * uDof.x;
    vec3 b1 = texture(uBlurA, vUV).rgb, b2 = texture(uBlurB, vUV).rgb;
    c = mix(c, mix(b1, b2, smoothstep(0.35, 0.9, coc)), smoothstep(0.0, 0.35, coc));
  }
  if (uAoK > 0.0) {
    vec2 t = uAoT * 1.5; float a = 0.0;   // nine bilinear taps: wide enough to smooth the 4 x 4 sampling pattern away
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += texture(uAo, vUV + vec2(float(x), float(y)) * t).r * (2.0 - abs(float(x))) * (2.0 - abs(float(y)));
    c *= mix(1.0, a / 16.0, uAoK);
  }
  c += texture(uBloom, vUV).rgb * uBloomK;
  vec2 q = vUV - 0.5;
  c *= 1.0 - uVig * dot(q, q) * 1.5;
  c = aces(c);
  c = pow(c, vec3(1.0 / 2.2));
  o = vec4(c, 1.0);
}`;
// last step, at the screen's own pixel grid: the finished picture is scaled up (when it was drawn smaller) and
// sharpened by local contrast, so edges stay crisp without drawing every screen pixel in 3D
export const SHARP_FS = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uSharp;
out vec4 o;
float n2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture(uTex, vUV).rgb;
  vec3 n = texture(uTex, vUV + vec2(0.0, uTexel.y)).rgb, s = texture(uTex, vUV - vec2(0.0, uTexel.y)).rgb;
  vec3 e = texture(uTex, vUV + vec2(uTexel.x, 0.0)).rgb, w = texture(uTex, vUV - vec2(uTexel.x, 0.0)).rgb;
  vec3 mn = min(c, min(min(n, s), min(e, w))), mx = max(c, max(max(n, s), max(e, w)));
  vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, vec3(1e-3)), 0.0, 1.0));
  vec3 wgt = amp * (-1.0 / mix(8.0, 5.0, uSharp));
  c = clamp((c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0, 1.0);
  c += (n2(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`;
