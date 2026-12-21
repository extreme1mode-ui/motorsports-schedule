# 라이브 서킷 맵 (`src/circuit-map/`)

2026 싱가포르 GP(R17) 하나에만 붙는 전체 화면 지도다. 탭이 아니라 한 경기의 '모드'로 열리고, 나오면 들어오기 직전 화면으로 돌아간다.

## 파일

| 파일 | 하는 일 |
|---|---|
| `CircuitMap.jsx` | React 쪽 전부. `CircuitMapProvider`(열림 상태·히스토리·포커스·`현장에 가요`), 전체 화면 레이어(포털 `#cm`), 진입점 두 개(`MapEntryButton` — 상세 현장 줄, `HeroSiteRow`), `hasMap(race)` |
| `map-core.js` | 지도 코어 `GantryMap(HOST, D)`. 프레임워크 없는 DOM/SVG 코드. 팬·줌, 레이어, 핀, 시트(지금·일정·관람·내 계획), 검색, 티켓 대화상자 |
| `map-markup.js` | 코어가 처음 열릴 때 `#cm`에 넣는 마크업과 아이콘 심볼 |
| `base.json` | 지도 데이터(약 360KB). `track` 트랙, `bm` 바탕 지도(OSM), `evt` 행사 배치(공식 맵), `roadlab` 도로 이름. `tools/circuit-map-data/run.sh`가 만든다. 손으로 고치지 않는다 |
| `circuit-map.css` | 지도 안 부품. 모두 `#cm` 아래로 한정 |
| `basemap.css` | 바탕 지도 재료(`--bm-*`), 도로·건물·구역 스타일, 표시 단계(LOD) 규칙 |
| `entry.css` | 홈 현장 줄(`.home .hero2-site`)과 레이어 전환 애니메이션 |

데모 시계는 `src/demo/`에 있다(아래 참고).

## 앱과 붙는 곳

| 위치 | 내용 |
|---|---|
| `App.jsx` | `CircuitMapProvider`로 모바일·웹 셸을 감싼다. 창 크기로 셸이 바뀌어도 지도 상태가 유지된다. `DemoClockSheet`도 여기 |
| `screens2/Detail.jsx` › `Venue` | '현장' 섹션의 '라이브 서킷 맵' 줄 = `<MapEntryButton>`(지도 열기·청크 미리 받기), '현장에 가요' 스위치 → `toggleAttend` (UX v2) |
| `web.jsx` › `DetailDrawer` | 같은 `Venue` 섹션. 서랍의 Esc는 지도가 열려 있으면(`html.cm-open`) 무시한다 |
| `home/Home.jsx` | 히어로 안 `<HeroSiteRow race={hero.race} now={now} />`, 데모 빌드에서만 시계 칩이 데모 시계를 연다 |
| `storage/records.js` | `attend`(현장에 가요 경기 id 집합), `circuitMap`(티켓·자리·담은 세션·레이어), `demoClock`(데모 전용) |
| `schedule/useSchedule.js` | `gantry:clock` 이벤트를 받으면 상태(LIVE·NEXT)를 다시 계산한다. 기본 빌드에서는 이 이벤트가 오지 않는다 |
| `i18n/ko.js`, `en.js` | `cm.*`(진입점·나가기), `demo.*`(데모 시계) |
| `main.jsx` | `./demo/clock.js`를 가장 먼저 import한다 |

## 동작

**진입점**

- 경기 상세의 `현장 · ON SITE` 카드: `hasMap(race)`인 경기만 보인다. 취소된 경기에는 없다.
- 홈 히어로 아래 현장 줄은 세 조건을 모두 만족할 때만 보인다.
  - 히어로가 지도 있는 경기다.
  - `현장에 가요`를 켰다.
  - 지금이 주말 시작 하루 전 00:00부터 주말 마지막 날 23:59(사용자 시간대) 사이다.

**나가기**

- 뒤로 버튼: 모바일은 상단 캡슐 왼쪽 `‹`, 데스크톱은 패널 맨 위 `‹ 경기 상세` / `‹ 홈`.
- Esc: 지도 안 레이어·대화상자부터 닫고, 남은 게 없으면 나간다.
- 브라우저/OS 뒤로: 지도는 히스토리 한 칸(`history.state.gantryMap`)이다.

**포커스와 접근성**

- 열려 있는 동안 `#root`는 `inert`다.
- 들어가면 포커스가 뒤로 버튼으로 가고, 나오면 누른 버튼으로 돌아온다.
- 처음 열 때만 티켓을 묻는다. 고른 티켓은 상세 카드와 현장 줄에 `내 티켓 · {name} · {zone}`으로 나온다.

**앱과 같이 쓰는 것**

- 테마: 지도 정보 시트에서 바꿔도 앱 전체에 반영된다(`HOST.setTheme`).
- 시계: 앱과 하나를 쓴다.
- 세션 종료 시각: 서비스 데이터에는 시작 시각만 있다. 지도 안의 LIVE 판정은 `map-core.js`의 `TRACK_RAW`(행사 공식 타임테이블. 서포트 레이스 포함, SGT 시작·종료 시각)를 쓴다.

**계측**: `circuit_map_opened {race_id, source}`(`source`: `detail` · `home` · `home_promo` · `home_promo_seat`), `attend_on` / `attend_off {race_id}`.

## 3D 뷰어 (싱가포르 · 바레인)

`venues/index.js`에 `map3d`가 있는 경기는 같은 레이어(`#cm`)에 3D 뷰어가 뜬다. 지금은 싱가포르(`sgp26`)와 2027 바레인(`bhr27`) 둘이다.

| 파일 | 하는 일 |
|---|---|
| `map3d-host.js`, `map3d-host.css` | 뷰어를 `#cm` 안 iframe에 띄우고 앱과 잇는다(`mountMap3D`). 받는 동안 그림과 진행 막대를 보여 준다. 열 때 따로 받는 작은 청크다 |
| `map3d-can.js` | 이 기기가 3D를 그릴 수 있나(`canDraw3D`, WebGL2) |
| `public/map3d/<경기 id>/` | 뷰어 한 장(`index.html`, `app.js`)과 장면(`scene.png`, `scene.json`, `light.jpg`), 글꼴, 받는 동안 보이는 그림. **만든 파일이다**: `tools/map3d/README.md` |

- 뷰어는 앱과 따로 도는 페이지다. 둘 사이에는 같은 origin의 `postMessage`만 오간다(이벤트와 명령 목록은 `map3d-host.js` 맨 위).
- 뷰어의 `2D` 버튼(위에서 보기)은 이 폴더의 `map-core.js`를 3D 그림 위에서 그대로 돌린다. **`map-core.js`, `map-markup.js`, 지도 CSS, 3D가 있는 경기의 `venues/<id>/`, `styles/tokens.css`를 고치면 `npm run build:map3d`를 다시 돌려야** 뷰어에도 반영된다.
- 티켓 · 자리 · 내 위치 · 담은 일정 · 표시 항목은 2D와 같은 저장소(`mapStoreFor`)에 남는다. 시계와 테마도 앱 것을 쓴다. 위켄드 동안에는 3D의 빛도 지금 시각을 따른다.
- 2D로 여는 때: 기기가 WebGL2를 못 쓴다, 뷰어나 장면을 못 받았다, 20초 동안 소식이 없다. 그 방문 동안은 계속 2D로 연다.
- 3D는 나갈 때마다 없앤다(WebGL 문맥 · 메모리). 다시 열면 장면은 브라우저 캐시에서 온다.
- 나가기는 2D와 같다: 뷰어 안 뒤로 버튼, Esc(열린 것부터 닫고 남은 게 없으면 나간다), 브라우저 뒤로.

**계측**: `map3d_loaded {ms, tier, race_id}`, `map_view_changed {to: top | 3d, race_id}`, `map3d_seat_viewed {stand, row, race_id}`, `map3d_slow {ms, race_id}`(품질을 끝까지 낮춰도 느린 기기, 한 번), `map3d_fallback {reason: nowebgl2 | load | timeout, race_id}`.

### 홈 구좌 (`src/home/Map3DPromo.jsx`, `map3d-promo.css`)

홈에서 3D 서킷 맵으로 들어가는 큰 구좌다. 밤의 서킷 그림(받는 동안 보이는 그림과 같은 파일), 한 줄, 버튼, 그리고 `자리에서 보기` 줄(관람석 17곳).

- 보이는 조건: 지도 Provider가 있다(토스에는 없다) · 일정에 `map3d.seats`가 있는 경기가 있다 · 이 기기가 3D를 그릴 수 있다(`canDraw3D`). 못 그리는 기기에는 구좌째 없다.
- 올라오는 경기: 앱 일정(그 해 시즌만 들고 있다)에서 `map3d.seats`가 있는 첫 경기. `map3d.promo: false`인 경기는 건너뛴다(바레인: 지도는 열리고 홈에는 아직 안 올린다. 올릴 때 그 줄을 지운다). 지금은 싱가포르뿐이라 2027 시즌으로 넘어가면(1월 1일) 구좌가 없다.
- 자리: 다가오는 경기가 없을 때(시즌 사이)는 제목 바로 아래, 있을 때는 카드 덱 아래.
- 홈에서는 3D를 돌리지 않는다. 그림 · 버튼 → `openMap(race, 'home', { source: 'home_promo' })`, 자리 → `openMap(race, 'home', { source: 'home_promo_seat', seat, row: 'mid' })`. 뒤로 = 홈.
- `openMap`의 세 번째 인자: `seat` · `row`는 3D를 그 자리에 앉은 채로 열고, `source`는 계측에 남는 진입점 이름이다(없으면 `from`).
- 자리 목록은 `venues/index.js`의 `map3d.seats`(`[관람석 id, 이름, 가까운 코너 | [앞, 뒤]]`), 그림은 `public/map3d/<경기 id>/seats/<id>.webp`(352×198). 이름과 코너는 뷰어가 그 자리에서 보여 주는 값과 같아야 한다.
- 문구는 `home.map3d.*`(ko · en). 구좌를 내리려면 `Home.jsx`의 `<Map3DPromo …>` 네 줄(모바일 · 데스크톱 각각 제목 아래 · 덱 아래)을 뺀다.

**계측**: `home_promo_shown {race_id}`(반 넘게 보였을 때, 한 번 들어와서 한 번), `circuit_map_opened`의 `source`에 `home_promo` · `home_promo_seat`.

## 데모 시계 (`src/demo/`)

`VITE_DEMO_CLOCK=1`로 빌드할 때만 켜진다. 기본 빌드에서는 `Date`를 건드리지 않고 시계 칩도 일반 칩이다.

- 켜지면 앱 전체의 `Date`를 원하는 순간으로 옮긴다.
- 프리셋: 출국 전날, 스프린트 20분 전(기본), 결승 30분 전, 결승 진행 중, 위켄드가 끝난 뒤.
- 라이브 상태를 QA하려면 `VITE_DEMO_CLOCK=1 npm run dev`로 띄운다.

## 지도 구성

| 단계 | 배율 k (px/m) | 보이는 것 |
|---|---|---|
| 0 전체 | < 0.42 | 주요 도로, 건물 면 |
| 1 구역 | 0.42–1.05 | 서비스 도로, 건물 윤곽선, 도로 이름 |
| 2 거리 | ≥ 1.05 | 보행로, MRT 출구, 편의시설, 플랫폼 |

**레이어 순서(아래 → 위)**

1. `#mbg` 점 격자
2. `#bmap` 바탕 지도: 별도 `<svg>`
3. `#map` 트랙·관람석·피트
4. `#ov` 화면 좌표 오버레이: 셰브런, 출발/결승선, 육교, 도로 이름
5. `#pins`

**성능**

- 바탕은 꼭짓점이 약 3만 개라 매 프레임 다시 그리지 않는다.
- 움직이는 동안에는 CSS transform으로 합성만 한다. 멈추고 140ms 뒤에 화면과 여백 40%만 다시 그린다.
- 트랙·핀만 매 프레임 갱신하며, 모바일·데스크톱 모두 프레임 중앙값은 16.7ms다.

## 데이터와 출처

| 무엇 | 출처 | 의무 |
|---|---|---|
| 건물·도로·물·공원·다리·부두·피트레인·MRT 출구·랜드마크 | © OpenStreetMap 기여자, ODbL (OpenFreeMap 2026-09-27판 z14) | **지도 오른쪽 아래 `© OpenStreetMap 기여자`와 정보 시트의 출처 줄을 지우지 않는다** |
| 관람석·게이트·구역·무대·빌리지·플랫폼·육교·출발/결승선·편의시설 | 싱가포르 GP 공식 Circuit Park Map (2026-09-10판 PDF) | 위치만 읽었다. 이미지는 쓰지 않는다 |
| 트랙 형상 | bacinger/f1-circuits (MIT) | — |

**정확도**

- 트랙 중심선과 OSM 도로 중심선의 차이: 중앙값 0.6m, 95% 7.9m.
- 공식 맵은 축척이 없는 안내도다. 그래서 코너 T1–T19 사이 호 길이와 앵커 두 곳으로 thin-plate spline 변환을 만들어 옮겼다.
- 트랙에서 멀수록 수십 m까지 어긋날 수 있다.
- 손 보정 다섯 곳(Gate 8, Gate 1, Wharf, Zone 1 빌리지, DBS 야외극장)의 이유는 `tools/circuit-map-data/gen_base.py`에 있다.

**다시 만들기**: `tools/circuit-map-data/README.md`를 따른다. 같은 입력이면 바이트 단위로 같은 `base.json`이 나온다.

## 알려진 한계 · 결정이 필요한 것

- 지도 안 문구(`map-core.js`, `map-markup.js`)는 한국어로 고정돼 있다. 앱 언어를 따르지 않는다.
- 2026 공식 맵에 없는 `Orange @ Empress` 관람석은 이전 위치와 모양을 유지했다.
- 가이드의 `Padang`은 `Padang B`에 대응시켰다.
- 공식 맵에만 있는 관람석 다섯 곳(Padang A, Turn 2, Raffles, Promenade, Skyline)은 지도에 윤곽과 이름만 있다.
- 게이트는 공식 9곳(1, 2, 3A, 3B, 4, 5, 6, 7, 8)이다. 2026 맵에 없는 Singapore Flyer 게이트는 뺐다.
- 출발선과 결승선은 공식 맵대로 두 선으로 그린다.
- 무대·육교·화면처럼 행사 때만 생기는 시설은 OSM에 없다. 위치는 공식 맵에서 옮긴 값뿐이다.
