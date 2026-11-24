# '한 바퀴' 서킷 맵 없는 서킷 만들기 (`src/lap/circuits/<id>.json`)

서킷 맵(`src/circuit-map/venues`)이 있는 13곳은 그 `base.json`의 트랙을 쓴다. 나머지 F1 캘린더 11곳은 이 도구로 만든다.
`node tools/build-lap-tracks.mjs`가 두 곳을 합쳐 `src/lap/tracks.json`을 만든다.

## 무엇을 어디서

| 값 | 원본 | 방법 |
|---|---|---|
| 중심선 | bacinger/f1-circuits (MIT), 서킷 맵과 같은 원본 | 서킷 맵과 같은 투영(x = (lon−lon0)·cos(kxLat)·111320, y = (lat0−lat)·110574). lon0 · lat0는 서쪽 · 북쪽 끝을 바깥으로 반올림, kxLat는 점들의 평균 위도 |
| 방향 · 출발선 | TracingInsights/2026(제다는 2025) 예선 가장 빠른 바퀴 4개의 위치(FastF1) | 바퀴 위치(1/10 m)를 중심선에 닮음 변환으로 맞춘다(뒤집기 포함). 그 바퀴가 달린 방향, 바퀴 거리 0(타이밍 라인) 자리 |
| 코너 번호 · 위치 | 같은 저장소 예선 `corners.json`(MultiViewer 코너 표시) | 같은 변환으로 옮겨 중심선에 내리고, 30 m 안 굽음 꼭짓점에 붙인다(서킷 맵 코너와 같은 규칙). 표시가 길에서 25 m 넘게 떨어지면 그 코너의 바퀴 거리로 |
| 고저차 | 같은 바퀴들의 z(1/10 m) | 중심선 거리 50 m마다 바퀴별로 모아 중앙값. 다른 바퀴와 3 m 넘게 다른 바퀴는 뺀다 |

- 헝가로링: MultiViewer의 1A · 12A는 공식 14개 코너에 없는 표시라 뺀다(`dropCorners`).
- 마드링 · 세팡: MultiViewer 코너 자료가 없다. `circuits.json`의 `turnsS`(출발선에서 m)와 `turnsNote`에 정한 근거를 적었다. 공식 트랙 맵으로 확인이 필요하다.
- 방법 확인(2026-11-24): 서킷 맵이 있는 라스베이거스 · 스즈카 · 스파에 같은 방법을 써 보니 축척 0.994–0.999, 코너는 대부분 지금 값과 ±2 m(출발선 차이 7–18 m를 빼고), 완만한 꺾임 몇 곳만 30–180 m 달랐다. 라스베이거스 고저차는 USGS 3DEP 값(`elev.json` lvg26)과 상관 0.98, 높낮이 16.1 m 대 16.3 m.

## 실행

```bash
# 입력(저장소에 넣지 않는다): tools/lap-circuits/in/ 또는 LAP_IN
git clone --depth 1 https://github.com/bacinger/f1-circuits.git in/bacinger
git clone --depth 1 --filter=blob:none --no-checkout https://github.com/TracingInsights/2026.git in/ti26   # 2025는 in/ti25
#   필요한 파일만 받는다: circuits.json의 tel · corners 경로(in/ 기준)를 git -C in/ti26 checkout HEAD -- <경로>
pip install numpy scipy
python3 tools/lap-circuits/build.py aus26 --write   # → src/lap/circuits/aus26.json, src/lap/elev.json의 aus26 줄
node tools/build-lap-tracks.mjs && node tools/lap-sim.mjs
```

같은 입력이면 같은 파일이 나온다(바이트 단위로 확인함). 서킷 맵이 있는 13곳은 여기서 만들지 않는다(id가 겹치면 `build-lap-tracks.mjs`가 멈춘다).
