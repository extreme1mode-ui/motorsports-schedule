// 3D 서킷 맵을 지도 레이어(#cm) 안에 띄우고 앱과 잇는다. React를 모른다 — CircuitMap.jsx가 열 때 mount, 닫을 때 destroy를 부른다.
// 뷰어는 따로 도는 한 장짜리 페이지(public/map3d/<venue>/index.html, tools/map3d가 만든다)이고 iframe으로 띄운다.
// 3D 엔진의 CSS · WebGL 문맥 · 메모리가 앱과 섞이지 않는다. 둘 사이에는 postMessage만 오간다(같은 origin만).
//
// 뷰어 → 앱 { type: 'gantry3d', ev }
//   hello                    뷰어가 떴다 → 앱이 init을 보낸다
//   progress {n,total}       장면을 받는 중(바이트)
//   ready {ms,tier}          첫 화면을 그렸다
//   fail {reason}            nowebgl2 | load
//   seat {seat,row}          자리에서 보기에 들어감(나오면 seat: null)
//   mode {mode}              top(위에서 보기) | 3d
//   ticket {id,name,zl}      티켓을 고름(없음이면 id 없음)
//   theme {theme}            지도 정보 시트에서 테마를 바꿈
//   store {op,key,value}     지도가 저장하려는 값(티켓 · 자리 · 내 위치 · 담은 일정 · 표시 항목)
//   clock {t,speed} | {real} 데모 시계를 옮겨 달라(데모 빌드에서만 의미가 있다)
//   share {seat,row,day,min} 자리 화면의 공유
//   slow {ms}                품질을 끝까지 낮췄는데도 느리다(한 번)
//   close                    뒤로 가기
// 앱 → 뷰어 { type: 'gantry3d', cmd }
//   init {store,clock}  ·  clock {clock}  ·  theme {theme}  ·  back(한 단계 뒤로: 열린 시트 · 대화상자 · 팝오버 → 자리 → close 요청)

import './map3d-host.css';

export { canDraw3D } from './map3d-can.js';   // 이 기기가 3D를 그릴 수 있나. 못 그리면 부르는 쪽이 지금의 2D 지도를 연다

const STORE_KEYS = ['ticket', 'seat', 'me', 'saved', 'layers'];
const NONE = {};

/**
 * el    지도 레이어(#cm). 비어 있어야 한다(2D 지도가 들어 있었다면 부르는 쪽이 먼저 치운다).
 * o.src           뷰어 주소(예: '/map3d/sgp26/index.html')
 * o.poster        받는 동안 보이는 그림(가로), o.posterTall(세로)
 * o.title         iframe 이름(스크린리더)
 * o.loadingText   '지도를 받는 중이에요'
 * o.backLabel     뷰어 안 뒤로 가기 글자('경기 상세'). null이면 뷰어가 지도를 나가는 뒤로 버튼을 그리지 않는다(토스). 자리 화면의 '서킷으로 돌아가기'는 그대로 보인다
 * o.share         자리 화면에 공유 버튼을 보일지
 * o.siteLine      false면 3D 광고판에서 웹 주소 줄을 뺀다(토스)
 * o.themeSwitch   false면 지도 정보 시트의 화면 테마 고르기를 뺀다(테마가 하나뿐인 곳, 토스)
 * o.seat, o.row   처음부터 이 자리에서 열기(없으면 서킷 전체)
 * o.store         { get(key, fallback), set(key, value), del(key) } — mapStoreFor(venueId)
 * o.clock         { now(), demo, speed, set(t, speed), real(), subscribe(fn) → off } — 앱의 시계
 * o.onClose()  o.onFail(reason)  o.onEvent(name, props)  o.onTicket(info|null)  o.onTheme(v)  o.onShare({seat,row,day,min})
 */
export function mountMap3D(el, o) {
  const theme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const wrap = document.createElement('div'); wrap.className = 'm3d';
  const tall = window.innerHeight > window.innerWidth;   // 레이어는 이때 아직 숨겨져 있을 수 있어 창 크기로 잰다
  wrap.innerHTML = '<iframe allow="fullscreen"></iframe><div class="m3d-cover"><img alt=""><button type="button" class="m3d-back" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><span></span></button><div class="m3d-load"><b></b><span></span><div class="m3d-bar"><i></i></div></div></div>';
  const frame = wrap.firstChild, cover = wrap.lastChild, bar = cover.querySelector('.m3d-bar i'), msg = cover.querySelector('.m3d-load span'), backBtn = cover.querySelector('.m3d-back');
  frame.title = o.title || ''; cover.querySelector('b').textContent = o.title || ''; msg.textContent = o.loadingText || '';
  // 받는 동안에도 나갈 수 있어야 한다(뷰어의 뒤로 버튼은 그림 아래에 있다). 자체 내비게이션 바가 있는 곳(backLabel 없음)은 그리지 않는다
  if (o.backLabel) { backBtn.hidden = false; backBtn.lastChild.textContent = o.backLabel; backBtn.addEventListener('click', () => { if (o.onClose) o.onClose(); }); }
  cover.querySelector('img').src = (tall && o.posterTall) || o.poster || '';
  const q = ['embed=1', 'strict=1', 'clock=app', 'theme=' + theme(), 'back=' + (o.backLabel ? encodeURIComponent(o.backLabel) : '0')];
  if (!o.share) q.push('share=0');
  if (o.siteLine === false) q.push('site=0');
  if (o.themeSwitch === false) q.push('themeui=0');
  if (o.seat) q.push('seat=' + encodeURIComponent(o.seat), 'row=' + encodeURIComponent(o.row || 'mid'));
  frame.src = o.src + '#' + q.join('&');
  el.dataset.m3d = '1';   // 레이어 자리잡기(2D 지도 CSS는 이때 아직 없다). React가 className을 다시 쓰므로 클래스가 아니라 속성으로 둔다
  el.appendChild(wrap);

  let alive = true, heard = performance.now(), live = false; const t0 = heard;
  const tell = m => { try { if (alive && frame.contentWindow) frame.contentWindow.postMessage({ type: 'gantry3d', ...m }, location.origin); } catch { /* 뷰어가 사라졌다 */ } };
  const clockNow = () => ({ now: o.clock.now(), demo: !!o.clock.demo, speed: o.clock.speed == null ? 1 : o.clock.speed });
  const fail = reason => { if (alive) o.onFail && o.onFail(reason); };
  const onMsg = e => {
    if (!alive || e.source !== frame.contentWindow || e.origin !== location.origin) return;
    const m = e.data; if (!m || m.type !== 'gantry3d') return;
    heard = performance.now();
    switch (m.ev) {
      case 'hello': {
        const store = {};
        for (const k of STORE_KEYS) { const v = o.store.get(k, NONE); if (v !== NONE) store[k] = v; }
        tell({ cmd: 'init', store, clock: clockNow() }); break;
      }
      case 'progress': bar.style.transform = `scaleX(${Math.min(1, m.n / (m.total || 3.1e6))})`; msg.textContent = `${o.loadingText || ''} · ${(m.n / 1048576).toFixed(1)}MB`; break;
      case 'ready':
        live = true; clearInterval(timer); bar.style.transform = 'scaleX(1)';
        setTimeout(() => {
          if (!alive) return;
          wrap.classList.add('is-live'); try { frame.focus({ preventScroll: true }); } catch { /* 포커스를 못 줘도 된다 */ }
          setTimeout(() => cover.remove(), 700);   // 걷힌 그림과 그 위 뒤로 버튼은 치운다(안 보이는 버튼에 포커스가 가지 않게)
        }, 400);
        o.onEvent && o.onEvent('map3d_loaded', { ms: Math.round(performance.now() - t0), tier: m.tier }); break;
      case 'fail': fail(m.reason === 'nowebgl2' ? 'nowebgl2' : 'load'); break;
      case 'seat': if (m.seat) o.onEvent && o.onEvent('map3d_seat_viewed', { stand: m.seat, row: m.row }); break;
      case 'mode': o.onEvent && o.onEvent('map_view_changed', { to: m.mode === 'top' ? 'top' : '3d' }); break;
      case 'slow': o.onEvent && o.onEvent('map3d_slow', { ms: m.ms }); break;
      case 'ticket': o.onTicket && o.onTicket(m.id ? { id: m.id, name: m.name, zl: m.zl } : null); break;
      case 'theme': o.onTheme && o.onTheme(m.theme); break;
      case 'store': if (STORE_KEYS.includes(m.key)) { if (m.op === 'del') o.store.del(m.key); else o.store.set(m.key, m.value); } break;
      case 'clock': if (m.real) o.clock.real(); else if (isFinite(m.t)) o.clock.set(m.t, m.speed == null ? 1 : m.speed); break;
      case 'share': o.onShare && o.onShare({ seat: m.seat, row: m.row, day: m.day, min: m.min }); break;
      case 'close': o.onClose && o.onClose(); break;
      default:
    }
  };
  window.addEventListener('message', onMsg);
  // 첫 화면이 뜨기 전에 20초 동안 소식이 없으면(페이지를 못 받았다, 스크립트가 죽었다, 받다가 멈췄다) 2D로 넘어가게 알린다
  const timer = setInterval(() => { if (!live && performance.now() - heard > 20000) { clearInterval(timer); fail('timeout'); } }, 2000);
  const offClock = o.clock.subscribe ? o.clock.subscribe(() => tell({ cmd: 'clock', clock: clockNow() })) : null;
  const mo = new MutationObserver(() => tell({ cmd: 'theme', theme: theme() }));
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  return {
    isLive: () => live,
    // 시스템 뒤로 · Esc: 뷰어가 한 단계 물러나고, 더 물러날 데가 없으면 close를 보낸다. 아직 안 떴으면 바로 닫는다
    back() { if (live) tell({ cmd: 'back' }); else o.onClose && o.onClose(); },
    destroy() {
      if (!alive) return; alive = false;
      clearInterval(timer); window.removeEventListener('message', onMsg); mo.disconnect(); if (typeof offClock === 'function') offClock();
      frame.src = 'about:blank'; wrap.remove(); delete el.dataset.m3d;
    },
  };
}
