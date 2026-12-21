# 3D 서킷 맵 뷰어 만들기 (`tools/map3d/`)

3D 서킷 맵의 뷰어를 만든다. 결과는 경기마다 `public/map3d/<경기 id>/`의 `index.html`과 `app.js` 두 파일이다. 지금은 싱가포르(`sgp26`)와 바레인(`bhr27`) 둘이다.
뷰어 코드는 하나고, 경기마다 다른 것은 세 가지뿐이다: 앱의 지도 데이터(`src/circuit-map/venues/<id>/`), 3D 설정(`tools/map3d/src/look-<id>.js`), 장면 파일(`public/map3d/<id>/`).
앱은 이 뷰어를 `src/circuit-map/map3d-host.js`로 지도 레이어 안 iframe에 띄운다(`src/circuit-map/README.md`의 '3D 뷰어').

```
npm run build:map3d      # = node tools/map3d/build.mjs
```

## 언제 다시 돌리나

- `tools/map3d/src/`(뷰어 소스)를 고쳤을 때
- 아래 제품 파일을 고쳤을 때. 뷰어의 `2D`(위에서 보기)는 제품의 지도 코드를 그대로 쓴다
  - `src/circuit-map/map-core.js`, `map-markup.js`, `circuit-map.css`, `basemap.css`
  - `src/circuit-map/venues/<id>/venue.js`, `base.json`(3D가 있는 경기)
  - `src/styles/tokens.css`

돌린 뒤 바뀐 `public/map3d/<id>/app.js`, `index.html`, `tools/map3d/src/map2d/*`, `tools/map3d/src/venue-<id>.js`를 같이 커밋한다. 뷰어 소스를 고치면 모든 경기의 `app.js`가 바뀐다.
`npm run build`(배포)는 이 빌드를 돌리지 않는다. 커밋된 파일이 그대로 나간다.

## 빌드가 하는 일

1. `map-core.js`를 읽어 `[3D]` 패치 9곳을 넣은 사본을 `src/map2d/`에 만든다(조회 범위를 뷰어 안 지도로 한정, 시계 · 테마를 뷰어에서 받기, 시점을 3D 카메라에 알리기, 관람석 카드의 `자리에서 보기`).
   패치 자리를 못 찾으면 어느 패치인지 말하고 멈춘다. 그때는 `build.mjs`의 `PATCHES`에서 찾는 글을 새 코드에 맞춘다. `map-core.js` 쪽을 뷰어에 맞추지 않는다.
2. `tokens.css`를 지도 범위로 옮기고, 지도 위 글자 · 핀이 3D 장면의 낮 · 밤을 따르게 하는 토큰을 만든다.
3. 경기마다 `base.json`에서 그리던 바탕(건물 · 도로 · 녹지)을 뺀다(`src/map2d/base-lite-<id>.json`). 3D가 대신한다.
4. 경기마다 esbuild로 `src/main.js`를 한 파일로 묶는다. 뷰어 소스는 경기별 파일을 `map3d-venue` · `map3d-look` · `map3d-base`라는 이름으로 부르고, 빌드가 그 이름을 그 경기의 파일로 바꿔 끼운다.
5. `src/index.html`의 `{{title}}` 같은 자리에 `look-<id>.js`의 `page` 글자를 넣는다.

## 경기를 더하려면

1. `src/circuit-map/venues/<id>/`에 지도 데이터(`venue.js`, `base.json`, `chunk.js`)를 두고 `venues/index.js`에 `map3d`와 함께 올린다. 관람석 id는 장면의 관람석 id와 같아야 한다.
2. `tools/map3d/src/look-<id>.js`를 만든다(위도 · 경도, 처음 보여 줄 시각과 시점, 땅의 칠, 페이지 글자, 지도 정보의 출처 줄). `look-sgp26.js`가 보기다.
3. `public/map3d/<id>/`에 장면(`scene.png`, `scene.json`, `light.jpg`), 글꼴, 받는 동안 보이는 그림(`hero.jpg`, `hero-p.jpg`), 자리 그림(`seats/<관람석 id>.webp`)을 둔다.
4. `build.mjs`의 `VENUES`에 id를 더하고 빌드를 돌린다.

## 손으로 고치지 않는 파일

| 파일 | 까닭 |
|---|---|
| `public/map3d/<id>/app.js`, `index.html` | 이 빌드가 만든다 |
| `tools/map3d/src/map2d/` 가운데 `over3d.css`를 뺀 전부, `src/venue-<id>.js` | 이 빌드가 제품 파일에서 만든다 |
| `public/map3d/<id>/scene.png`, `scene.json`, `light.jpg` | 장면(건물 · 도로 · 관람석 · 빛 · 차 모형). 이 저장소 밖에서 만든 결과물이다. 바꾸려면 장면부터 다시 만들어야 한다 |
| `public/map3d/<id>/Pretendard-subset.woff` | 뷰어에 나오는 글자만 담은 글꼴. 뷰어에 새 글자가 생기면 그 글자는 기기 글꼴로 나온다 |

## 뷰어 주소의 해시

앱은 `map3d-host.js`가 붙인다. 직접 열어 볼 때만 쓴다(`npm run dev` 뒤 `/map3d/sgp26/index.html#...`).

| 값 | 뜻 |
|---|---|
| (없음) | 혼자 도는 뷰어. 시간은 뷰어의 시간 막대가 정한다 |
| `embed=1` | 앱 안. 뒤로 버튼이 보이고 일이 생기면 부모 창에 알린다 |
| `strict=1` | 같은 origin의 부모하고만 말한다 |
| `clock=app` | 위에서 보기의 '지금'을 앱 시계에서 받는다 |
| `theme=light` · `dark` | 앱 테마 |
| `back=<글자>` · `back=0` | 뒤로 버튼 글자. `0`이면 지도를 나가는 뒤로 버튼을 그리지 않는다(자체 내비게이션 바가 있는 곳). 자리 화면의 `서킷으로 돌아가기`는 지도 안의 한 단계라 그대로 보인다 |
| `share=0` | 자리 화면의 공유 버튼을 숨긴다 |
| `site=0` | 3D 광고판에서 웹 주소 줄을 뺀다 |
| `themeui=0` | 위에서 보기의 지도 정보 시트에서 화면 테마 고르기를 뺀다 |
| `seat=<관람석 id>&row=front` · `mid` · `back` | 그 자리에서 연다 |
| `sel=<관람석 id>` | 그 관람석을 고른 채로 연다 |
| `day=0` · `1` · `2`, `t=<분>` | 금 · 토 · 일, 그날 0시부터 센 분 |

## 출처

싱가포르: 장면의 건물 · 도로 · 물 · 녹지는 © OpenStreetMap 기여자(ODbL), 트랙은 bacinger/f1-circuits(MIT), 관람석 위치는 싱가포르 GP 공식 Circuit Park Map에서 읽었다.
바레인: 건물 · 도로 · 풀밭 · 관람석 윤곽 · 조명탑 · 나무 자리는 © OpenStreetMap 기여자(ODbL), 트랙은 bacinger/f1-circuits(MIT)와 TracingInsights 2025. 건물 높이, 관람석 좌석 모양, 런오프는 추정이고 고저차는 넣지 않았다. 추정인 것은 `scene.json`의 `assumed`와 뷰어 정보 카드에 적혀 있다.
뷰어 정보 카드의 출처 줄(`look-<id>.js`의 `sources`)을 지우지 않는다.

달리는 차의 모형은 Qvist_designs의 `F1 2026 concept (polygon model)`이다. 라이선스는 CC BY 4.0, 원본은 https://sketchfab.com/3d-models/ea3bde709b1e4dc9b0ec8557d106ed42 다(부품 나누기 filan214, 줄이기 BadCodes).
Gantry에서 바꾼 것: 좌표축과 부품 번호, 헬멧과 후미등 추가, 먼 차용으로 더 줄인 사본, 도색. `scene.png`의 `car_*`(가까운 차) · `carf_*`(먼 차) 구역에 들어 있고 `scene.json`의 `car`에 같은 내용이 적혀 있다.
CC BY 4.0은 저작자 표시가 조건이다. 뷰어 정보 카드의 `차 모형` 줄이 그 표시이므로 지우지 않는다. 이 모형을 다른 화면(관람석 페이지, 공유 그림, 토스)에 쓸 때도 같은 표시를 넣는다.
