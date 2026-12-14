// Solar position (NOAA solar calculator equations). Returns altitude/azimuth in degrees; azimuth from north, clockwise.
const R = Math.PI / 180;
export function sunPos(ms, lat, lon) {
  const JD = ms / 86400000 + 2440587.5, T = (JD - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M * R) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * R) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * R) * 0.000289;
  const om = 125.04 - 1934.136 * T;
  const lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * R);
  const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(om * R);
  const decl = Math.asin(Math.sin(eps * R) * Math.sin(lam * R));
  const y = Math.tan(eps * R / 2) ** 2;
  const eot = 4 / R * (y * Math.sin(2 * L0 * R) - 2 * e * Math.sin(M * R) + 4 * e * y * Math.sin(M * R) * Math.cos(2 * L0 * R) - 0.5 * y * y * Math.sin(4 * L0 * R) - 1.25 * e * e * Math.sin(2 * M * R));
  const utcMin = ((ms / 60000) % 1440 + 1440) % 1440;
  const tst = ((utcMin + eot + 4 * lon) % 1440 + 1440) % 1440;
  const ha = (tst / 4 - 180) * R;
  const la = lat * R;
  const cosZ = Math.sin(la) * Math.sin(decl) + Math.cos(la) * Math.cos(decl) * Math.cos(ha);
  const alt = 90 - Math.acos(Math.max(-1, Math.min(1, cosZ))) / R;
  const az = (Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(la) - Math.tan(decl) * Math.cos(la)) / R + 180 + 360) % 360;
  return { alt, az };
}
// Local sunset (sun's upper limb on the horizon, standard refraction): minutes after local midnight.
export function sunsetMin(y, mo, d, tzOff, lat, lon) {
  const base = Date.UTC(y, mo - 1, d, 0, 0) - tzOff * 3600000;
  let lo = 15 * 60, hi = 21 * 60;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (sunPos(base + m * 60000, lat, lon).alt > -0.833) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
