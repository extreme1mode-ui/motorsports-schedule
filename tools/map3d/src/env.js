import { lerp, clamp } from './glx.js';
import LOOK from 'map3d-look';
// Sky / light keyframes by sun altitude (degrees). All colours are display-linear; `art` is how visible
// artificial light is at that sky brightness (the lamps themselves do not change, the eye's exposure does).
const K = [
  // alt, zenith,              horizon,            sun colour,        sunI, ambient sky,        art,  fog
  [-90, [0.006, 0.009, 0.028], [0.050, 0.044, 0.066], [1.0, 0.4, 0.2], 0.00, [0.034, 0.040, 0.066], 1.00, 0.00015],
  [-14, [0.006, 0.009, 0.028], [0.050, 0.044, 0.066], [1.0, 0.4, 0.2], 0.00, [0.034, 0.040, 0.066], 1.00, 0.00015],
  [-8, [0.018, 0.028, 0.085], [0.150, 0.110, 0.160], [1.0, 0.4, 0.2], 0.00, [0.052, 0.060, 0.105], 0.90, 0.00015],
  [-4, [0.045, 0.070, 0.190], [0.480, 0.270, 0.250], [1.0, 0.4, 0.2], 0.00, [0.105, 0.115, 0.190], 0.68, 0.00015],
  [0, [0.090, 0.130, 0.300], [0.860, 0.440, 0.260], [1.0, 0.36, 0.14], 0.28, [0.185, 0.185, 0.265], 0.40, 0.00014],
  [4, [0.120, 0.190, 0.400], [0.920, 0.560, 0.320], [1.0, 0.52, 0.24], 0.80, [0.190, 0.205, 0.290], 0.22, 0.00012],
  [10, [0.130, 0.240, 0.500], [0.800, 0.660, 0.500], [1.0, 0.74, 0.48], 1.02, [0.225, 0.255, 0.350], 0.11, 0.00010],
  [25, [0.110, 0.250, 0.580], [0.600, 0.700, 0.860], [1.0, 0.90, 0.76], 1.15, [0.255, 0.315, 0.440], 0.05, 0.00008],
  [60, [0.100, 0.240, 0.600], [0.520, 0.680, 0.900], [1.0, 0.95, 0.86], 1.20, [0.260, 0.335, 0.470], 0.03, 0.00007],
  [90, [0.100, 0.240, 0.600], [0.520, 0.680, 0.900], [1.0, 0.95, 0.86], 1.20, [0.260, 0.335, 0.470], 0.03, 0.00007],
];
// horizon on the side away from the sun
const H2 = [[-90, null], [-14, null], [-8, [0.060, 0.062, 0.115]], [-4, [0.150, 0.150, 0.260]], [0, [0.330, 0.300, 0.400]], [4, [0.520, 0.480, 0.520]], [10, [0.640, 0.640, 0.680]], [25, null], [60, null], [90, null]];
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export function computeEnv(alt, az) {
  let i = 0; while (i < K.length - 2 && alt > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], t = clamp((alt - a[0]) / (b[0] - a[0]), 0, 1);
  const zen = mix3(a[1], b[1], t), hor = mix3(a[2], b[2], t), sc = mix3(a[3], b[3], t), sunI = lerp(a[4], b[4], t), amb = mix3(a[5], b[5], t), art = lerp(a[6], b[6], t), fogDen = lerp(a[7], b[7], t);
  const h2a = H2[i][1] || a[2], h2b = H2[i + 1][1] || b[2], hor2 = mix3(h2a, h2b, t);
  const r = Math.PI / 180, ca = Math.cos(alt * r);
  // x east, y up, z south
  const sunDir = [Math.sin(az * r) * ca, Math.sin(alt * r), -Math.cos(az * r) * ca];
  const sunCol = [sc[0] * sunI, sc[1] * sunI, sc[2] * sunI];
  const land = LOOK.land;
  const up = Math.max(sunDir[1], 0);
  const landLit = [land[0] * (sunCol[0] * up + amb[0]), land[1] * (sunCol[1] * up + amb[1]), land[2] * (sunCol[2] * up + amb[2])];
  const fogCol = mix3(mix3(hor2, hor, 0.3), zen, 0.20);
  return {
    alt, az, sunDir: new Float32Array(sunDir), sunCol: new Float32Array(sunCol), sunK: sunI,
    ambSky: new Float32Array(amb), ambGnd: new Float32Array([amb[0] * 0.55 + 0.02 * sunI, amb[1] * 0.52 + 0.02 * sunI, amb[2] * 0.48 + 0.02 * sunI]),
    skyZen: new Float32Array(zen), skyHor: new Float32Array(hor), skyHor2: new Float32Array(hor2), sunGlow: new Float32Array([sc[0] * sunI * 0.9, sc[1] * sunI * 0.8, sc[2] * sunI * 0.7]),
    fogCol: new Float32Array(fogCol), fogDen, night: art, flood: art, exposure: 1.0,
    land: new Float32Array(land), outCol: new Float32Array(mix3(landLit, fogCol, 0.6)), bloomK: lerp(0.05, 0.55, art),
  };
}
