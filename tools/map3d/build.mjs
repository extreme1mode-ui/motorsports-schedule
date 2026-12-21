// 3D 서킷 맵 뷰어를 만든다 → public/map3d/<경기>/{index.html, app.js} (아래 VENUES의 경기마다 하나씩)
//   node tools/map3d/build.mjs
// 뷰어는 앱과 따로 도는 한 장짜리 페이지다(앱은 src/circuit-map/map3d-host.js로 iframe에 띄운다).
// 위에서 보기의 지도 기능은 제품의 서킷 맵 코드를 그대로 쓴다: 이 스크립트가 src/circuit-map/의 파일을 읽어
// [3D] 패치 9곳만 넣은 사본을 tools/map3d/src/map2d/에 다시 만든다. 그래서 지도 코드를 고치면 이 빌드를 다시 돌려야 뷰어에도 반영된다.
// 패치 자리를 못 찾으면(지도 코드가 바뀌어서) 어느 패치인지 말하고 멈춘다. 그때는 아래 PATCHES의 찾는 글을 새 코드에 맞춘다.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..');
// 3D 뷰어가 있는 경기. 경기를 더하려면 세 가지가 있어야 한다:
//   src/circuit-map/venues/<id>/  앱의 지도 데이터(venue.js · base.json). 관람석 · 세션 · 구역은 여기서 온다
//   tools/map3d/src/look-<id>.js  3D에서만 쓰는 설정(해 · 첫 화면 · 땅의 칠 · 페이지 글자 · 지도 정보 줄)
//   public/map3d/<id>/            장면 파일(scene.png · scene.json · light.jpg)과 글꼴, 받는 동안 보이는 그림. 장면은 이 저장소 밖에서 만든다
// 뷰어 코드는 경기와 무관하고, 경기별 파일은 묶을 때 이름(map3d-venue · map3d-look · map3d-base)으로 바꿔 끼운다.
const VENUES = ['sgp26', 'bhr27'];
const cm = join(root, 'src', 'circuit-map'), gen = join(here, 'src', 'map2d');
const read = p => readFileSync(p, 'utf8'), write = (p, s) => writeFileSync(p, s);
mkdirSync(gen, { recursive: true });

// ── 1. 지도 코어: 사본 + 패치 9곳 ──
const PATCHES = [
  ['조회 범위', `const $ = (s, el) => (el || document).querySelector(s);\nconst $$ = (s, el) => Array.from((el || document).querySelectorAll(s));`,
    `const ROOT = HOST.root || document.getElementById('cm');   /* [3D] the map shares its page with the 3D viewer and lives in its own shadow tree: look only inside #cm */\nconst $ = (s, el) => (el || ROOT).querySelector(s);\nconst $$ = (s, el) => Array.from((el || ROOT).querySelectorAll(s));`],
  ['루트 id', `$('#app')`, `$('#cmapp')`, 2],   // [3D] the viewer's root is #app
  ['시계', `function now(){ return Date.now(); }`, `function now(){ return HOST.now ? HOST.now() : Date.now(); }   /* [3D] one clock with the 3D light */`],
  ['시점 알림', `  draw._k = V.k;\n}`, `  draw._k = V.k;\n  if(HOST.onView) HOST.onView(V);   /* [3D] the 3D camera follows this view */\n}`],
  ['자리에서 보기 버튼', `  h += accLine(sp.zone, '이 구역에 입장');\n  h += \`<div class="pc-map">`,
    `  if(HOST.seatView && STAND_OF[sp.id]) h += \`<button class="btn pri" style="width:100%;margin-top:10px" data-act="seatview" data-id="\${sp.id}">자리에서 보기</button>\`;   /* [3D] */\n  h += accLine(sp.zone, '이 구역에 입장');\n  h += \`<div class="pc-map">`],
  ['자리에서 보기 동작', `    case 'demo': openDemo(); break;`, `    case 'demo': openDemo(); break;\n    case 'seatview': HOST.seatView(STAND_OF[id]); break;   /* [3D] */`],
  ['테마 읽기', `  const th = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';`,
    `  const th = (HOST.theme ? HOST.theme() : document.documentElement.dataset.theme) === 'light' ? 'light' : 'dark';   /* [3D] */`],
  ['섀도 트리 pointerdown', `onG(document, 'pointerdown', e => { if($('#layerpop').classList.contains('on') && !e.target.closest('#layerpop,#b-layers')) closeLayers(); });`,
    `onG(document, 'pointerdown', e => { const t = e.composedPath ? e.composedPath()[0] : e.target;   /* [3D] inside a shadow tree the document sees the host as the target */\n  if($('#layerpop').classList.contains('on') && !(t.closest && t.closest('#layerpop,#b-layers'))) closeLayers(); });`],
  ['바깥 API', `const API = {enter, closeOverlays(){ closeLayers(); closeModal(); }, destroy, S, tk, id: VN.id};`,
    `const API = {enter, closeOverlays(){ closeLayers(); closeModal(); }, destroy, S, tk, id: VN.id, V, go, fit, select, clearSel, layout, w2s, s2w, setSheet, STAND_OF};   /* [3D] view and selection for the mode switch */`],
];
let core = read(join(cm, 'map-core.js'));
for (const [name, find, put, times = 1] of PATCHES) {
  const n = core.split(find).length - 1;
  if (n !== times) throw new Error(`[map3d] map-core.js 패치 자리를 못 찾았어요: ${name} (${n}곳, ${times}곳이어야 함). tools/map3d/build.mjs의 PATCHES를 새 코드에 맞춰 주세요.`);
  core = core.split(find).join(put);
}
write(join(gen, 'map-core.js'), '// [3D] 만든 파일. 고치지 말 것 — src/circuit-map/map-core.js에 tools/map3d/build.mjs가 [3D] 패치를 넣은 사본.\n' + core);
let markup = read(join(cm, 'map-markup.js'));
if (markup.split('id=\\"app\\"').length !== 2) throw new Error('[map3d] map-markup.js에서 id="app"을 못 찾았어요');
write(join(gen, 'map-markup.js'), '// [3D] 만든 파일. 고치지 말 것.\n' + markup.replace('id=\\"app\\"', 'id=\\"cmapp\\"'));
copyFileSync(join(cm, 'circuit-map.css'), join(gen, 'circuit-map.css'));
copyFileSync(join(cm, 'basemap.css'), join(gen, 'basemap.css'));
for (const VENUE of VENUES) copyFileSync(join(cm, 'venues', VENUE, 'venue.js'), join(here, 'src', `venue-${VENUE}.js`));

// ── 2. 제품 토큰: 지도 호스트 범위로, 그리고 지도 위 글자용(장면의 낮/밤) ──
const tokens = read(join(root, 'src', 'styles', 'tokens.css'));
write(join(gen, 'tokens-scoped.css'), '/* 만든 파일: src/styles/tokens.css를 지도 호스트 범위로 */\n' + tokens
  .replace(':root,[data-theme="dark"]{', '#cmhost,#cmhost[data-theme="dark"]{').replace('[data-theme="light"]{', '#cmhost[data-theme="light"]{').split(':root{').join('#cmhost{'));
const props = (css, selector) => {
  const i = css.indexOf(selector); if (i < 0) throw new Error(`[map3d] 토큰 블록을 못 찾았어요: ${selector}`);
  const a = css.indexOf('{', i), b = css.indexOf('}', a);
  return css.slice(a + 1, b).replace(/\/\*[\s\S]*?\*\//g, '').split(';').map(s => s.trim()).filter(s => s.startsWith('--'));
};
const cmCss = read(join(cm, 'circuit-map.css')), bmCss = read(join(cm, 'basemap.css'));
const skip = /^--(font|safe-t|safe-b|gut|mono|heroscrim|tabbar|cal-)/;
const dark = [...props(tokens, ':root,[data-theme="dark"]'), ...props(cmCss, '#cm{'), ...props(bmCss, '#cm{')].filter(p => !skip.test(p));
const light = [...props(tokens, '[data-theme="light"]{'), ...props(cmCss, '[data-theme="light"] #cm{'), ...props(bmCss.slice(bmCss.search(/\[data-theme="light"\]\s*#cm\s*\{/)), '#cm')].filter(p => !skip.test(p));
write(join(gen, 'scene-tokens.css'), `/* 만든 파일: 지도 위 글자와 핀은 앱 테마가 아니라 3D 장면의 낮/밤을 따른다 */\n#cm #mapwrap[data-scene="night"]{${dark.join(';')}}\n#cm #mapwrap[data-scene="day"]{${dark.join(';')};${light.join(';')}}\n`);

// ── 3 · 4. 경기마다: 지도 데이터를 줄이고(그리던 바탕 = 건물 · 도로 · 녹지는 3D가 대신한다) 묶는다 ──
const page = read(join(here, 'src', 'index.html'));
for (const VENUE of VENUES) {
  const out = join(root, 'public', 'map3d', VENUE); mkdirSync(out, { recursive: true });
  const base = JSON.parse(read(join(cm, 'venues', VENUE, 'base.json'))), bm = base.bm || {};
  base.bm = { water: bm.water || '', pit: bm.pit, exits: bm.exits || [], shore: '', green: '', pier: '', deck: '', b0: '', b1: '', b2: '', roads: {}, rbridge: {} };
  write(join(gen, `base-lite-${VENUE}.json`), JSON.stringify(base));
  const alias = { 'map3d-venue': join(here, 'src', `venue-${VENUE}.js`), 'map3d-look': join(here, 'src', `look-${VENUE}.js`), 'map3d-base': join(gen, `base-lite-${VENUE}.json`) };
  await build({ entryPoints: [join(here, 'src', 'main.js')], bundle: true, format: 'iife', target: 'es2020', minify: true, loader: { '.css': 'text' }, alias, outfile: join(out, 'app.js'), logLevel: 'warning' });
  // 페이지의 글자는 look-<id>.js의 page에서 온다
  const words = (await import(pathToFileURL(alias['map3d-look']).href)).default.page;
  const body = page.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (typeof words[k] !== 'string') throw new Error(`[map3d] look-${VENUE}.js의 page에 ${k}가 없어요`); return words[k]; });
  write(join(out, 'index.html'), '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex"><style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}[hidden]{display:none!important}</style></head><body>' + body + '</body></html>\n');
  console.log(`[map3d] ${VENUE}: public/map3d/${VENUE}/app.js, index.html`);
}
