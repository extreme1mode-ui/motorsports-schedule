// '한 바퀴'용 트랙 데이터: 트랙(중심선 좌표 · 길이 · 코너 위치)만 뽑아 가벼운 파일 하나로 만든다.
//   node tools/build-lap-tracks.mjs → src/lap/tracks.json
// 두 곳에서 읽는다.
//   1) 서킷 맵이 있는 경기: src/circuit-map/venues/<id>/base.json의 track(경기 이름은 venue.js의 raceId)
//   2) 서킷 맵 없이 게임만 있는 경기: src/lap/circuits/<id>.json의 track(raceId는 그 파일). 만든 방법은 src/lap/circuits/README.md
// 값은 원본 그대로다(좌표는 미터, 북쪽이 위). 첫 점에서 출발해 점 순서대로 달린다. 손으로 고치지 않는다.
// 순서는 경기 날짜 순(라운드 순과 같다. 취소돼 라운드가 없는 경기도 날짜 자리에).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const season = JSON.parse(fs.readFileSync(path.join(root, 'src/schedule/season-2026.json'), 'utf8'));
const out = [];
const add = (id, raceId, track) => {
  const race = season.find((r) => r.id === raceId);
  if (!track || !Array.isArray(track.pts) || !race) { console.warn('skip', id); return; }
  if (out.some((t) => t.id === id)) throw new Error(`same id twice: ${id}`);
  out.push({ id, raceId, round: race.round ?? null, pts: track.pts, L: track.L, turns: track.turns || {}, at: race.raceKstIso || race.weekendStart });
};
const vdir = path.join(root, 'src/circuit-map/venues');
for (const id of fs.readdirSync(vdir).filter((d) => fs.existsSync(path.join(vdir, d, 'base.json')))) {
  const base = JSON.parse(fs.readFileSync(path.join(vdir, id, 'base.json'), 'utf8'));
  const venue = fs.readFileSync(path.join(vdir, id, 'venue.js'), 'utf8');
  add(id, (venue.match(/raceId:\s*'([^']+)'/) || [])[1] || null, base.track);
}
const cdir = path.join(root, 'src/lap/circuits');
for (const f of (fs.existsSync(cdir) ? fs.readdirSync(cdir) : []).filter((n) => n.endsWith('.json')).sort()) {
  const c = JSON.parse(fs.readFileSync(path.join(cdir, f), 'utf8'));
  add(path.basename(f, '.json'), c.raceId, c.track);
}
out.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
const rows = out.map(({ at, ...t }) => { void at; return t; });
fs.writeFileSync(path.join(root, 'src/lap/tracks.json'), `${JSON.stringify(rows)}\n`);
console.log(rows.map((t) => `${t.id} R${t.round ?? '-'} ${t.pts.length}pts ${t.L}m T${Object.keys(t.turns).length} T1@${t.turns['1']}`).join('\n'));
