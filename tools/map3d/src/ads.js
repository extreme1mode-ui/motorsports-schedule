// Gantry advertising for the boards and screens. The symbol and wordmark are the product's own vectors
// (public/gantry/gantry-wordmark-chalk.svg and src/Brand.jsx in the app repo); the lines are the product's own copy
// (index.html title, description and og:title). Drawn once into a texture: 8 rows, each one 12 m x 0.9 m board.
const WORDMARK_D = "M200,0h300c154.5,0 197.1,37.3 199.9,184h-144.9c-4.7,-48.9 -26.1,-62 -86.9,-62h-236c-70.4,0 -88,17.6 -88,88v280c0,70.4 17.6,88 88,88h236c70.4,0 88,-17.6 88,-88v-39h-206v-122h350v171c0,160 -40,200 -200,200h-300c-160,0 -200,-40 -200,-200v-300c0,-160 40,-200 200,-200zM764,700l235,-700h300l235,700h-146.9l-53,-158h-370.2l-53,158zM1004.9,420h288.2l-100,-298h-88.2zM1618,700v-700h187.2l339,481.6l17.4,33.3l-7.6,-36.4v-478.5h144v700h-187.2l-339,-481.6l-17.4,-33.3l7.6,36.4v478.5zM2451,0h528c48.8,0 61,12.2 61,61c0,48.8 -12.2,61 -61,61l-192,0v578h-144v-578h-192c-48.8,0 -61,-12.2 -61,-61c0,-48.8 12.2,-61 61,-61zM3128,700v-700h470c147.2,0 184,36.8 184,184v74.5c0,113.4 -27.9,143.1 -138.8,144l164.8,297.5h-175.7l-164.8,-297.5h-195.6v297.5zM3585.2,280.5c42.2,0 52.8,-10.6 52.8,-52.8v-26.5c0,-63.4 -15.8,-79.2 -79.2,-79.2h-286.8v158.5zM3816,0h181.4l187.7,227.1l9.2,33.5l12.5,-33.5l187.7,-227.1h181.4l-308,372.6v327.4h-144v-327.4z";
const WORD_W = 4576, INK = '#0b0c0e', CHALK = '#F2F4F7';
// site=0 in the address hash leaves the web address off the boards (the Toss mini-app must not point people at another service)
const AD_URL = /(?:^#?|&)site=0(?:&|$)/.test(location.hash) ? '' : 'gantryracing.com';
export const AD_COPY = ['Know when it’s lights out.', 'F1 · WEC · WRC · IMSA 경기 일정, 한국 시간으로', '세션 시각, 카운트다운, 중계 정보까지 한곳에서', AD_URL];
const FONT = '"Pretendard Variable", "Pretendard", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const W = 2048, H = 1024, RH = 128, SX = 1.2;   // 2048 px carry 12 m, 128 px carry 0.9 m: glyphs are drawn 1.2x wide to come out true

function symbol(ctx, x, y, h, col) {   // start gantry: one beam, five columns of two lamps (1330 x 708 units)
  const k = h / 700; ctx.save(); ctx.translate(x, y); ctx.scale(k * SX, k); ctx.fillStyle = col;
  ctx.beginPath(); const r = 61; ctx.moveTo(r, 0); ctx.lineTo(1330 - r, 0); ctx.arc(1330 - r, r, r, -Math.PI / 2, Math.PI / 2); ctx.lineTo(r, 122); ctx.arc(r, r, r, Math.PI / 2, Math.PI * 1.5); ctx.fill();
  for (let i = 0; i < 5; i++) for (const cy of [330, 610]) { ctx.beginPath(); ctx.arc(105 + i * 280, cy, 98, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); return 1330 * k * SX;
}
function wordmark(ctx, x, y, h, col) {
  const k = h / 700; ctx.save(); ctx.translate(x, y); ctx.scale(k * SX, k); ctx.fillStyle = col; ctx.fill(new Path2D(WORDMARK_D)); ctx.restore(); return WORD_W * k * SX;
}
function lockup(ctx, cx, cy, h, col) {
  const k = h / 700 * SX, w = (1330 + 420 + WORD_W) * k, x = cx - w / 2, y = cy - h / 2;
  symbol(ctx, x, y, h, col); wordmark(ctx, x + (1330 + 420) * k, y, h, col);
}
function line(ctx, cx, cy, txt, px, col, weight = 700, sym = 0) {
  ctx.save(); ctx.font = `${weight} ${px}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  const tw = ctx.measureText(txt).width * SX, sw = sym ? 1330 * sym / 700 * SX + sym * 0.7 * SX : 0; let x = cx - (tw + sw) / 2;
  if (sym) { symbol(ctx, x, cy - sym / 2, sym, col); x += sw; }
  ctx.translate(x, cy + px * 0.04); ctx.scale(SX, 1); ctx.fillText(txt, 0, 0); ctx.restore();
}
export function drawAds(cv) {
  cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  const row = (i, bg) => { ctx.fillStyle = bg; ctx.fillRect(0, i * RH, W, RH); return i * RH + RH / 2; };
  let y;
  y = row(0, INK); lockup(ctx, W / 2, y, 74, CHALK);
  y = row(1, CHALK); lockup(ctx, W / 2, y, 74, INK);
  y = row(2, INK); line(ctx, W / 2, y, AD_COPY[0], 64, CHALK, 700, 56);
  y = row(3, INK); line(ctx, W / 2, y, AD_COPY[1], 56, CHALK, 700);
  y = row(4, CHALK); if (AD_COPY[3]) line(ctx, W / 2, y, AD_COPY[3], 62, INK, 700, 56); else lockup(ctx, W / 2, y, 74, INK);
  y = row(5, INK); line(ctx, W / 2, y, AD_COPY[2], 56, CHALK, 600);
  // rows 6-7: the same lock-up twice per board, for long runs seen from far away
  y = row(6, INK); lockup(ctx, W * 0.25, y, 60, CHALK); lockup(ctx, W * 0.75, y, 60, CHALK);
  y = row(7, CHALK); lockup(ctx, W * 0.25, y, 60, INK); lockup(ctx, W * 0.75, y, 60, INK);
  return cv;
}
export async function loadAdFont() {
  try { if (document.fonts && document.fonts.load) await Promise.race([Promise.all([document.fonts.load(`700 56px ${FONT}`, AD_COPY.join('')), document.fonts.load(`600 56px ${FONT}`, AD_COPY[2])]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* draw with whatever font is there */ }
}
