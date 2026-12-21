// 홈의 3D 서킷 맵 구좌: 밤의 서킷 그림 한 장, 한 줄, 버튼 하나, 그리고 앉아 볼 자리들.
//   홈에서는 3D를 돌리지 않는다(그림만). 그림 · 버튼을 누르면 서킷 맵이 3D로 열리고(받는 동안 같은 그림이 보인다),
//   자리를 누르면 그 자리에 앉은 채로 열린다. 뒤로 = 홈.
//   보이는 조건: 지도 Provider가 있고(토스에는 없다) · 일정에 3D 뷰어와 자리 목록(venues/index.js의 map3d.seats)이 있는 경기가 있고
//   · 이 기기가 3D를 그릴 수 있을 때(WebGL2). 못 그리는 기기에는 구좌째 없다(눌러서 2D 지도가 열리면 약속과 다르다).
//   자리: 다가오는 경기가 없을 때는 제목 바로 아래, 있을 때는 카드 덱 아래(Home.jsx). band는 덱 아래에 놓일 때 앞에 넣는 회색 띠다
//   (구좌가 안 보일 때 띠만 남지 않게 여기서 같이 그린다).
import { useEffect, useMemo, useRef } from 'react';
import './map3d-promo.css';
import { useCircuitMap } from '../circuit-map/context.js';
import { preloadMapChunk } from '../circuit-map/load-chunk.js';
import { canDraw3D } from '../circuit-map/map3d-can.js';
import { venueOfRace } from '../circuit-map/venues/index.js';
import { ListHeader, Band } from '../ui2/parts.jsx';
import { Icon } from '../ui2/Icon.jsx';
import { joinDot } from '../ui2/hooks.js';
import { useShell } from '../shell/context.js';
import { useFormat } from '../use-format.js';
import { useT } from '../i18n/index.js';
import { trackOnce } from './once.js';

// 구좌에 올릴 경기: 3D 뷰어와 자리 목록이 있는 첫 경기(지금은 싱가포르 하나). map3d.promo가 false인 경기는 건너뛴다(바레인)
function pickRace(races) {
  for (const race of races || []) {
    const venue = venueOfRace(race);
    if (venue && venue.map3d && venue.map3d.seats && venue.map3d.promo !== false && race.status !== 'cancelled') return { race, venue };
  }
  return null;
}

export function Map3DPromo({ races, band = false }) {
  const ctx = useCircuitMap(); const tr = useT(); const fmt = useFormat(); const shell = useShell();
  const pick = useMemo(() => pickRace(races), [races]);
  const can = !!ctx && !!pick && canDraw3D();   // WebGL2 문맥을 한 번 만들어 보고 모듈이 기억한다
  const ref = useRef(null); const strip = useRef(null);
  const raceId = pick ? pick.race.id : null;

  // 반 넘게 보였을 때 한 번
  useEffect(() => {
    const el = ref.current;
    if (!can || !el) return undefined;
    const seen = () => { trackOnce('home_promo_shown', { race_id: raceId }); };   // 한 번 들어와서 한 번만
    if (typeof IntersectionObserver === 'undefined') { seen(); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { seen(); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [can, raceId]);

  if (!can) return null;
  const { race, venue } = pick; const m3 = venue.map3d; const L = fmt.race(race);
  const warm = () => preloadMapChunk(venue.id);   // 닿는 순간 3D를 띄우는 모듈을 받아 둔다(작다)
  const open = (seat) => ctx.openMap(race, 'home', seat ? { source: 'home_promo_seat', seat, row: 'mid' } : { source: 'home_promo' });
  const where = (t) => (Array.isArray(t) ? tr('home.map3d.between', { a: t[0], b: t[1] }) : tr('home.map3d.near', { n: t }));
  const by = (dir) => { const el = strip.current; if (el) el.scrollBy({ left: dir * Math.max(160, el.clientWidth - 80), behavior: 'smooth' }); };
  // 자리 줄 안에서 ← →: 옆 자리로(브라우저가 보이는 곳으로 넘겨 준다)
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const list = [...e.currentTarget.querySelectorAll('.gx-m3p-seat')]; const i = list.indexOf(document.activeElement);
    const next = list[i + (e.key === 'ArrowRight' ? 1 : -1)];
    if (i >= 0 && next) { e.preventDefault(); next.focus(); }
  };
  return (
    <>
    {band && <Band />}
    <section className="gx-m3p" aria-labelledby="gx-m3p-h" ref={ref}>
      <ListHeader id="gx-m3p-h" title={tr('home.map3d.title')} sub={tr('home.map3d.new')} />
      <div className="gx-m3p-card" onPointerEnter={warm} onFocus={warm}>
        <button type="button" className="gx-m3p-hero" onClick={() => open(null)} aria-label={tr('home.map3d.heroAria', { race: L.name })}>
          <img className="gx-m3p-img" src={shell.desktop ? m3.poster : m3.posterTall} alt={tr('home.map3d.imgAlt', { circuit: L.circuit })} decoding="async" />
          <span className="gx-m3p-tx">
            <span className="gx-m3p-k gx-t13 gx-w600"><i aria-hidden="true" />{joinDot([race.series, L.name])}</span>
            <b className="gx-m3p-t">{tr('home.map3d.headline')}</b>
            <span className="gx-m3p-s">{tr('home.map3d.sub', { race: L.name, n: m3.seats.length })}</span>
            <span className="gx-m3p-go gx-w600">{tr('home.map3d.cta')}<Icon n="chev" s={18} /></span>
          </span>
        </button>
        <div className="gx-m3p-seats">
          <div className="gx-m3p-sh">
            <b>{tr('home.map3d.seats')}</b><span>{m3.seats.length}</span>
            <span className="gx-m3p-arrows">
              <button type="button" onClick={() => by(-1)} aria-label={tr('home.map3d.prev')}><Icon n="back" s={18} /></button>
              <button type="button" onClick={() => by(1)} aria-label={tr('home.map3d.next')}><Icon n="chev" s={18} /></button>
            </span>
          </div>
          <div className="gx-m3p-strip" role="group" aria-label={tr('home.map3d.stripAria', { n: m3.seats.length })} ref={strip} onKeyDown={onKey}>
            {m3.seats.map(([id, name, turn]) => (
              <button type="button" key={id} className="gx-m3p-seat" data-seat={id} onClick={() => open(id)} aria-label={tr('home.map3d.seatAria', { name })}>
                <span className="gx-m3p-th"><img loading="lazy" decoding="async" src={`${m3.seatImg}${id}.webp`} alt="" width="352" height="198" /></span>
                <b>{name}</b>
                <small>{where(turn)}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
