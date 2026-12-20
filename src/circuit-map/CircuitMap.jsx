// 라이브 서킷 맵 — 한 경기의 전체 화면 모드. 탭이 아니다.
//   진입: 경기 상세의 '현장' 카드, 홈 히어로 아래 현장 줄('현장에 가요'를 켠 경기, 주말 동안만), 홈의 3D 구좌(home/Map3DPromo.jsx).
//   나가기: 뒤로 버튼(모바일 캡슐 왼쪽 / 데스크톱 패널 맨 위) · Esc(지도 안 레이어가 없을 때) · 브라우저 뒤로.
//   나오면 들어오기 직전 화면 그대로(상세·스크롤 유지), 포커스는 누른 버튼으로.
// 시계·테마는 앱 것 하나를 같이 쓴다. 지도 상태는 storage.circuitMap(레지스트리)에만 저장한다.
//
// 지도 코어·데이터·CSS는 이 파일에 없다. 처음 열 때(또는 미리 불러오기로) map-chunk.js를 import()한다.
// 첫 화면 청크에는 진입점과 Provider만 남는다.
//
// 3D: venues/index.js에 map3d가 있는 경기는 같은 레이어에 3D 뷰어(map3d-host.js → public/map3d/<경기>/)를 띄운다.
// 이 기기가 못 그리거나(WebGL2 없음) 뷰어를 못 받으면 그 자리에서 2D 지도로 연다. 3D는 닫을 때마다 없앤다.
//
// 토스(IS_TOSS): 3D만 연다(2D 지도 없음 — 못 그리면 진입점이 없고, 열다가 실패하면 지도를 닫는다).
//   화면 안 뒤로 버튼 · 웹 주소 줄 · 테마 고르기를 빼고, 히스토리를 쓰지 않는다 — 뒤로는 App.jsx의 시스템 뒤로가 backMap()으로 맡는다.
//   자리 화면의 공유는 토스 공유(platform.shareSeat).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './entry.css';
import { CircuitMapCtx, useCircuitMap, hasMap, mapStoreFor } from './context.js';
import { loadMapChunk, loadMap3DHost, preloadMapChunk } from './load-chunk.js';
import { VENUES, venueOfRace, venueById } from './venues/index.js';
import { storage } from '../storage/index.js';
import { demoClock } from '../demo/clock.js';
import { useT } from '../i18n/index.js';
import { useFormat } from '../use-format.js';
import { track } from '../analytics.js';
import { IS_TOSS, shareSeat } from '../platform.js';
import { racePathId } from '../share-link.js';

export function CircuitMapProvider({ setTheme, children }) {
  const [open, setOpen] = useState(null);            // { raceId, venue, from: 'detail' | 'home', seat, row } | null
  const [attend, setAttend] = useState(() => storage.attend.read());
  // 경기마다 고른 티켓(카드·현장 줄에 표시). 지도 코어가 HOST.onTicket으로 알려 준다.
  const [tickets, setTickets] = useState(() => Object.fromEntries(VENUES.map((v) => [v.id, mapStoreFor(v.id).get('ticketInfo', null)])));
  const openerRef = useRef(null);
  const pushedRef = useRef(false);
  const host3dRef = useRef(null);                     // 레이어가 알려 준 '지금 떠 있는 3D 뷰어' 읽기 함수. backMap이 한 단계 뒤로를 맡긴다

  useEffect(() => { storage.attend.write(attend); }, [attend]);

  // opts.seat · opts.row: 3D를 그 자리에 앉은 채로 연다(3D가 없는 경기 · 2D로 넘어간 때는 쓰이지 않는다).
  // opts.source: 계측에 남길 진입점 이름(없으면 from). from은 돌아갈 곳('detail' | 'home')이라 뒤로 버튼의 글자를 정한다.
  const openMap = useCallback((race, from, opts) => {
    openerRef.current = document.activeElement;
    track('circuit_map_opened', { race_id: race.id, source: (opts && opts.source) || from });
    setOpen({ raceId: race.id, race, venue: venueOfRace(race).id, from, seat: (opts && opts.seat) || null, row: (opts && opts.row) || null });
    // 지도는 히스토리 한 칸: 브라우저/OS 뒤로 = 나가기. 토스는 히스토리를 쓰지 않는다(시스템 뒤로가 backMap을 부른다).
    if (IS_TOSS) { pushedRef.current = false; return; }
    try { history.pushState({ ...(history.state || {}), gantryMap: race.id }, ''); pushedRef.current = true; } catch { pushedRef.current = false; }
  }, []);
  const closeMap = useCallback(() => {
    if (pushedRef.current && history.state?.gantryMap) { history.back(); return; }   // popstate가 닫는다
    pushedRef.current = false;
    setOpen(null);
  }, []);
  // 시스템 뒤로(토스): 3D가 떠 있으면 뷰어가 한 단계 물러나고(시트 · 대화상자 → 자리 → 닫기), 아니면 바로 닫는다.
  const registerHost3D = useCallback((get) => { host3dRef.current = get; }, []);
  const backMap = useCallback(() => { const h = host3dRef.current && host3dRef.current(); if (h) h.back(); else closeMap(); }, [closeMap]);
  useEffect(() => {
    if (IS_TOSS) return undefined;
    const onPop = () => { if (!history.state?.gantryMap) { pushedRef.current = false; setOpen(null); } };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const toggleAttend = useCallback((race) => {
    setAttend((prev) => {
      const next = new Set(prev);
      if (next.has(race.id)) next.delete(race.id); else next.add(race.id);
      track(next.has(race.id) ? 'attend_on' : 'attend_off', { race_id: race.id });
      return next;
    });
  }, []);

  const onTicket = useCallback((venue, info) => { mapStoreFor(venue).set('ticketInfo', info); setTickets((p) => ({ ...p, [venue]: info })); }, []);
  const ticketOf = useCallback((race) => { const v = venueOfRace(race); return v ? tickets[v.id] || null : null; }, [tickets]);

  // 포커스 복귀용 opener는 Provider가 소유한다. 레이어는 이 함수로 한 번 꺼내 쓰고 비운다
  // (컨텍스트 값을 밖에서 고치지 않는다).
  const takeOpener = useCallback(() => { const el = openerRef.current; openerRef.current = null; return el; }, []);

  const value = useMemo(() => ({ open, openMap, closeMap, backMap, registerHost3D, attend, toggleAttend, ticketOf, onTicket, takeOpener, setTheme }),
    [open, openMap, closeMap, backMap, registerHost3D, attend, toggleAttend, ticketOf, onTicket, takeOpener, setTheme]);
  return (
    <CircuitMapCtx.Provider value={value}>
      {children}
      <CircuitMapLayer />
    </CircuitMapCtx.Provider>
  );
}

// ---------- 전체 화면 레이어 (body에 포털). 같은 경기는 만든 지도를 계속 재사용하고, 다른 경기를 열면 바꿔 단다 ----------
function CircuitMapLayer() {
  const ctx = useCircuitMap();
  const tr = useT();
  const fmt = useFormat();
  const elRef = useRef(null);
  const apiRef = useRef(null);
  const h3Ref = useRef(null);                         // 3D 뷰어(mountMap3D가 돌려준 것). 닫으면 없앤다
  const [no3d, setNo3d] = useState(false);            // 이번 방문에 3D를 못 띄웠다 → 2D로 연다(웹만)
  const live = useRef({ ctx, tr, fmt });
  // 최신 값은 렌더 중이 아니라 커밋 뒤에 넣는다. 아래 열기 effect보다 먼저 선언해 순서를 보장한다.
  useLayoutEffect(() => { live.current = { ctx, tr, fmt }; });
  // Provider의 backMap(토스 시스템 뒤로)이 지금 떠 있는 3D 뷰어를 찾을 수 있게 알려 둔다
  const registerHost3D = ctx.registerHost3D;
  useEffect(() => { registerHost3D(() => h3Ref.current); return () => registerHost3D(null); }, [registerHost3D]);
  const isOpen = !!ctx.open;
  const [phase, setPhase] = useState('closed');       // 'in' | 'open' | 'out' | 'closed'
  const [prevOpen, setPrevOpen] = useState(isOpen);
  if (isOpen !== prevOpen) { setPrevOpen(isOpen); setPhase(isOpen ? 'in' : (phase === 'closed' ? 'closed' : 'out')); }

  const HOST = useMemo(() => ({
    CK: { get demo() { return demoClock.active; }, get speed() { return demoClock.speed; } },
    setClock: (t, speed) => demoClock.set(t, speed ?? 1),
    setReal: () => demoClock.real(),
    onClock: (fn) => demoClock.subscribe(fn),
    active: () => !!live.current.ctx.open,
    exit: () => live.current.ctx.closeMap(),
    exitLabel: () => live.current.tr(live.current.ctx.open?.from === 'home' ? 'cm.back.home' : 'cm.back.detail'),
    exitAria: () => { const { tr: t, ctx: c } = live.current; return t('cm.backAria', { to: t(c.open?.from === 'home' ? 'cm.back.home' : 'cm.back.detail') }); },
    setTheme: (v) => live.current.ctx.setTheme?.(v),
    onTicket: (info) => { const o = live.current.ctx.open; if (o) live.current.ctx.onTicket(o.venue, info); },
    // 자리 화면의 공유(토스). 글: '{경기 이름} {관람석 이름}에서 본 모습'. 관람석 이름을 못 읽으면 경기 이름만.
    shareSeat: ({ seat, row }) => {
      const { ctx: c, tr: t, fmt: f } = live.current; const o = c.open;
      if (!o || !o.race || !seat) return;
      const name = f.race(o.race).name;
      const stand = (venueById(o.venue)?.map3d?.seats || []).find((s) => s[0] === seat)?.[1];
      shareSeat({ id: racePathId(o.race), seat, row, title: stand ? t('cm.3d.shareText', { race: name, stand }) : name })
        .then((ok) => { if (ok) track('map3d_seat_shared', { stand: seat, row, race_id: o.raceId, method: 'toss' }); });
    },
  }), []);

  // 열기: 청크를 기다림 → (처음 한 번) 마크업·코어 생성 → 보이게 → enter → 포커스.
  // 기다리는 사이에 닫거나 다시 열 수 있으므로 cancelled로 늦게 온 결과를 버린다.
  // 지도 CSS가 이 청크에 있어서, 받기 전에 hidden을 풀면 화면이 깨진다.
  const venue = ctx.open ? ctx.open.venue : null;
  const m3 = (venue && !no3d && venueById(venue)?.map3d) || null;
  useLayoutEffect(() => {
    if (!isOpen || !venue) return undefined;
    let cancelled = false;
    const show = (el) => {
      el.hidden = false;
      document.documentElement.classList.add('cm-open');
      const root = document.getElementById('root'); if (root) root.inert = true;
    };
    const drop3d = () => { if (h3Ref.current) { h3Ref.current.destroy(); h3Ref.current = null; } };
    // 3D를 못 그리거나 못 받았다 → 같은 자리에서 2D 지도로(no3d가 켜지면 이 effect가 2D 쪽으로 다시 돈다)
    // 토스는 2D 지도가 없다 → 기록만 남기고 지도를 닫는다(새 문구는 만들지 않는다)
    const to2d = (reason) => {
      drop3d();
      track('map3d_fallback', { race_id: live.current.ctx.open?.raceId, reason });
      if (IS_TOSS) live.current.ctx.closeMap();
      else setNo3d(true);
    };
    if (m3) {
      loadMap3DHost().then(({ canDraw3D, mountMap3D }) => {
        const el = elRef.current;
        if (cancelled || !el) return;
        if (!canDraw3D()) { to2d('nowebgl2'); return; }
        drop3d();
        if (apiRef.current) { apiRef.current.destroy(); apiRef.current = null; }
        el.innerHTML = '';
        const { ctx: c, tr: t } = live.current;
        const raceId = c.open?.raceId;
        h3Ref.current = mountMap3D(el, {
          src: m3.src, poster: m3.poster, posterTall: m3.posterTall,
          title: t('cm.title'), loadingText: t('cm.3d.loading'),
          // 토스: 화면 안 뒤로 버튼 없음(내비게이션 바) · 웹 주소 줄 없음 · 테마 하나 · 자리 공유는 토스 공유
          backLabel: IS_TOSS ? null : HOST.exitLabel(),
          ...(IS_TOSS ? { siteLine: false, themeSwitch: false, share: true, onShare: HOST.shareSeat } : { share: false }),   // 웹: 자리 공유는 관람석 페이지가 생긴 뒤에 켠다
          seat: c.open?.seat || undefined, row: c.open?.row || undefined,   // 홈 구좌의 자리에서 열었으면 그 자리에서
          store: mapStoreFor(venue),
          clock: {
            now: () => demoClock.now(), get demo() { return demoClock.active; }, get speed() { return demoClock.speed; },
            set: HOST.setClock, real: HOST.setReal, subscribe: HOST.onClock,
          },
          onClose: HOST.exit, onTheme: IS_TOSS ? undefined : HOST.setTheme,
          onTicket: (info) => live.current.ctx.onTicket(venue, info),
          onEvent: (name, props) => track(name, { ...props, race_id: raceId }),
          onFail: (reason) => { if (!cancelled) to2d(reason); },
        });
        show(el);
      }).catch((err) => {
        console.error('[circuit-map] 3D 모듈을 불러오지 못했습니다', err);
        if (!cancelled) to2d('load');
      });
      return () => { cancelled = true; };
    }
    if (IS_TOSS) { live.current.ctx.closeMap(); return undefined; }   // 토스에는 2D 지도가 없다(hasMap이 막아 여기 오지 않는다)
    loadMapChunk(venue).then(({ GantryMap, mapMarkup, VN, BASE }) => {
      const el = elRef.current;
      if (cancelled || !el) return;
      drop3d();
      if (apiRef.current && apiRef.current.id !== VN.id) { apiRef.current.destroy(); apiRef.current = null; }
      if (!apiRef.current) { el.innerHTML = mapMarkup(VN); apiRef.current = GantryMap({ ...HOST, store: mapStoreFor(VN.id) }, BASE, VN); }
      show(el);
      apiRef.current.enter();
      const b = window.matchMedia('(min-width:900px)').matches ? el.querySelector('#b-exit-d') : el.querySelector('#b-exit');
      b?.focus({ preventScroll: true });
    }).catch((err) => {
      console.error('[circuit-map] 지도 모듈을 불러오지 못했습니다', err);
      if (!cancelled) live.current.ctx.closeMap();   // 레이어를 열지 않는다 (새 문구는 만들지 않는다)
    });
    return () => { cancelled = true; };
  }, [isOpen, venue, m3, HOST]);

  // 3D가 떠 있는 동안 Esc: 포커스가 뷰어 밖(받는 중 등)에 있을 때. 뷰어 안에서는 뷰어가 직접 받는다.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape' && h3Ref.current) { e.preventDefault(); h3Ref.current.back(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // 닫기: 지도 안 오버레이 정리 → 퇴장 애니메이션 → 숨김 → 포커스를 누른 버튼으로
  useEffect(() => {
    if (isOpen) return;
    apiRef.current?.closeOverlays();
    const root = document.getElementById('root'); if (root) root.inert = false;
    document.documentElement.classList.remove('cm-open');
    const op = live.current.ctx.takeOpener();
    if (op && op.isConnected && typeof op.focus === 'function') op.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (phase !== 'out') return undefined;
    const t = setTimeout(() => setPhase('closed'), 600);   // animationend가 안 오는 환경 폴백
    return () => clearTimeout(t);
  }, [phase]);
  useEffect(() => {
    if (phase !== 'closed') return;
    if (elRef.current) elRef.current.hidden = true;
    if (h3Ref.current) { h3Ref.current.destroy(); h3Ref.current = null; }   // 3D는 나갈 때마다 없앤다(WebGL 문맥 · 메모리)
  }, [phase]);

  const onAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (phase === 'in') setPhase('open');
    else if (phase === 'out') setPhase('closed');
  };

  return createPortal(
    <div id="cm" ref={elRef} hidden role="dialog" aria-modal="true" aria-label={tr('cm.title')}
      className={phase === 'in' ? 'cm-in' : phase === 'out' ? 'cm-out' : undefined} onAnimationEnd={onAnimationEnd} />,
    document.body,
  );
}

// 진입점이 화면에 나타나면 idle 시간에 지도 청크를 미리 받아 둔다.
// 훅이라 조건부 return보다 먼저 호출해야 한다(show가 false여도 호출 자체는 한다).
function useMapPreload(show, venueId) {
  useEffect(() => {
    if (!show || !venueId) return undefined;
    const preload = () => preloadMapChunk(venueId);
    let idle = 0; let alive = true;
    // 첫 로드가 끝난 뒤에 받는다. 로드 중에 끼어들면 첫 화면 자원과 대역을 다툰다.
    const schedule = () => {
      if (!alive) return;
      const ric = window.requestIdleCallback;
      if (ric) idle = ric(preload, { timeout: 3000 });
      else idle = setTimeout(preload, 600);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      alive = false;
      window.removeEventListener('load', schedule);
      if (idle) (window.cancelIdleCallback || clearTimeout)(idle);
    };
  }, [show, venueId]);
}

// 버튼에 포인터·포커스가 닿는 순간에도 받는다 — 누를 때는 대개 이미 와 있다.
const preloadOn = (venueId) => ({ onPointerEnter: () => preloadMapChunk(venueId), onFocus: () => preloadMapChunk(venueId) });

// ---------- 진입점 1: 경기 상세 › 현장의 '라이브 서킷 맵' 줄(UX v2 screens2/Detail.jsx) ----------
// 줄의 모양은 상세가 정하고(children·className), 여기서는 지도 열기와 청크 미리 받기(보이면 idle에, 닿으면 바로)만 맡는다.
export function MapEntryButton({ race, className, children }) {
  const ctx = useCircuitMap();
  const v = venueOfRace(race);
  const show = !!ctx && hasMap(race) && race.status !== 'cancelled';
  useMapPreload(show, v && v.id);
  if (!show) return null;
  return <button type="button" className={className} {...preloadOn(v.id)} onClick={() => ctx.openMap(race, 'detail')}>{children}</button>;
}

// ---------- 진입점 2: 홈 히어로 아래 현장 줄 ----------
// 보이는 조건: 히어로가 지도 있는 경기 · '현장에 가요' 켬 · 주말 시작 하루 전 00:00 ~ 주말 마지막 날 23:59(사용자 시간대).
const shiftKey = (key, days) => { const d = new Date(`${key}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10); };

export function HeroSiteRow({ race, now }) {
  const ctx = useCircuitMap();
  const tr = useT();
  const fmt = useFormat();
  const at = now instanceof Date ? now : new Date();
  const v = venueOfRace(race);
  const show = !!ctx && hasMap(race) && !!ctx.attend.has(race.id)
    && race.status !== 'cancelled' && !!race.weekendStart && !!race.weekendEnd
    && fmt.dateKey(at) >= shiftKey(race.weekendStart, -1) && fmt.dateKey(at) <= race.weekendEnd;
  useMapPreload(show, v && v.id);
  if (!show) return null;

  // 다음 세션 카운트다운은 히어로 이유 줄이 이미 보여준다 — 여기서는 현장 정보(내 티켓)만.
  const tk = ctx.ticketOf(race);
  const status = tk ? tr(tk.zl ? 'cm.ticket' : 'cm.ticketNoZone', { name: tk.name, zone: tk.zl }) : tr('cm.row.preview');
  return (
    <button type="button" className="hero2-site" {...preloadOn(v.id)} onClick={() => ctx.openMap(race, 'home')}>
      <span className="hs-l"><MapIcon /><span className="hs-lbl">{tr('cm.row.label')}</span></span>
      <span className="hs-st">{status}</span>
      <svg className="hs-ch" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
    </button>
  );
}

function MapIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" /><path d="M9 4v14M15 6v14" />
    </svg>
  );
}
