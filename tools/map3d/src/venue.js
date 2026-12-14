// Race data comes from the app's own venue file, unchanged. Only the shape is adapted for this page.
import VN from './venue-sgp26.js';
const spotOfStand = {};
for (const [spot, stand] of Object.entries(VN.standOf)) spotOfStand[stand] = VN.spots.find(s => s.id === spot);
export const VENUE = {
  raw: VN, day0: VN.day0, tz: VN.tz.off, tzAbbr: VN.tz.abbr, days: VN.days, sessions: VN.track, spotOfStand,
  landmarks: VN.landmarks, stages: VN.stages, gates: VN.gates, transit: VN.transit, range: [12 * 60, 24 * 60 - 1], info: VN.info,
};
