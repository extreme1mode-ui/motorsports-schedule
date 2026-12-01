# 서킷 맵 없는 '한 바퀴' 서킷

`<id>.json` = `{ raceId, src, track: { pts, L, W, H, turns } }`. `track`은 서킷 맵 `base.json`의 `track`과 같은 모양이다(좌표 m, 북쪽이 위, 첫 점이 출발선, 코너는 출발선에서 m).
`src`에 원본과 만든 방법을 적었다. `tools/lap-circuits/build.py`가 만든다. 손으로 고치지 않는다.
