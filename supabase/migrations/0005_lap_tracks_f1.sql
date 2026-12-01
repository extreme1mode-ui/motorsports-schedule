-- Gantry: '한 바퀴' 서킷 11곳 더하기(F1 2026 캘린더 나머지 · 취소된 제다 포함, src/lap/circuits)
-- 실행: Supabase SQL Editor에서 0003_lap.sql 다음에 한 번. 다시 실행해도 된다(같은 결과). 0004(토스 기록)가 있어도 없어도 된다.
-- 이 파일은 lap_tracks에 줄만 더한다. 0003을 다시 실행하지 않아도 된다(0003을 다시 실행해도 이 줄들은 지워지지 않는다).
-- 값은 0003과 같은 방법: 게임 엔진으로 계산한 '이탈 없이 낼 수 있는 가장 빠른 기록'의 95%(100ms 아래 버림)와 준비된 트랙 길이(m).
insert into public.lap_tracks (track_id, min_ms, len_m) values
  ('aus26', 81400, 5259.4),
  ('chn26', 91000, 5434.5),
  ('sau26', 91600, 6169),
  ('mia26', 86500, 5414.4),
  ('bcn26', 73600, 4652.8),
  ('aut26', 67200, 4298),
  ('hun26', 77900, 4364.7),
  ('ned26', 73000, 4246.8),
  ('mad26', 93100, 5414.9),
  ('aze26', 99700, 5976.3),
  ('mys26', 93300, 5544.5)
on conflict (track_id) do update set min_ms = excluded.min_ms, len_m = excluded.len_m;
