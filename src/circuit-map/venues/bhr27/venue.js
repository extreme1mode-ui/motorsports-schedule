// 바레인 GP 2027 (바레인 인터내셔널 서킷, 사키르) — 라이브 서킷 맵 경기 데이터.
// 코어(map-core.js)는 경기와 무관하다. 경기마다 달라지는 값은 모두 여기 있다. 위치(xy)는 base.json(evt)이 있으면 그 값으로 덮인다.
// 값이 없는 항목은 비워 둔다: 2027 관람 안내도가 아직 없어 구역 · 게이트 · 무대 · 교통 · 편의시설 · 티켓 구성이 없다.
// 출처: 트랙 · 코너 · 피트레인은 실측 좌표(base.json의 src), 세션 시간은 formula1.com 2027 경기 페이지. 관람석은 OpenStreetMap 건물 윤곽과 이름이고,
// 표에 쓰는 이름은 2025 경기 티켓 이름이다(Turn 1 Grandstand, Beyon Grandstand. OpenStreetMap 표기는 First Turn Grandstand, Batelco).
export default {
  id: 'bhr27',
  raceId: 'f1-2027-1-bahraingrandprix',
  round: 'R1',
  /* projection (metres, north-up): x = (lon-lon0)·cos(kxLat)·111320, y = (lat0-lat)·110574 */
  proj: { lon0: 50.5102, lat0: 26.0369, kxLat: 26.0322 },
  tz: { off: 3, abbr: 'AST', name: '바레인 시간', utc: 'UTC+3' },
  day0: [2027, 2, 12],
  days: [{d:'03.12',w:'금',en:'FRI'},{d:'03.13',w:'토',en:'SAT'},{d:'03.14',w:'일',en:'SUN'}],
  title: '바레인 그랑프리',
  heroEn: 'Formula 1 Gulf Air Bahrain Grand Prix 2027',
  markup: { aria: '바레인 인터내셔널 서킷 지도', circuit: '바레인 인터내셔널 서킷', dates: '03.12–14' },
  overtake: [],
  geoBox: [-492, 1319, -498, 1696],
  /* no zone model: 2027 ticketing is not published */
  zones: null,
  /* grandstands: OpenStreetMap building outlines. xy is overwritten by base.json (evt.stands) */
  spots: [
    {id:'main',name:'Main Grandstand',zone:null,xy:[-6.2,534.7],R:250,L:347,tags:['start','podium'],desc:'메인 직선 서쪽, 피트 빌딩 맞은편이에요. 출발선과 결승선, 피트레인이 앞에 있어요.'},
    {id:'t1',name:'Turn 1 Grandstand',zone:null,xy:[8.9,96.2],R:220,L:203,tags:[],desc:'메인 직선 끝, 1번 코너로 들어가는 자리예요.'},
    {id:'univ1',name:'University Grandstand 1',zone:null,xy:[184.7,-28.8],R:200,L:70,tags:[],desc:'2번과 3번 코너 사이 북쪽이에요.'},
    {id:'univ2',name:'University Grandstand 2',zone:null,xy:[266.5,-25.7],R:200,L:69,tags:[],desc:'3번 코너 북쪽이에요.'},
    {id:'univ3',name:'University Grandstand 3',zone:null,xy:[345.2,-23.1],R:200,L:69,tags:[],desc:'3번 코너를 나와 4번 코너로 가는 직선 옆이에요.'},
    {id:'beyon',name:'Beyon Grandstand',zone:null,xy:[163.8,481.5],R:260,L:243,tags:[],desc:'패독 동쪽이에요. 10번 코너를 지나 11번 코너로 가는 직선을 마주 봐요.'},
    {id:'victory1',name:'Victory Grandstand 1',zone:null,xy:[239.7,1153.9],R:200,L:68,tags:[],desc:'13번 코너에서 14번 코너로 가는 직선 옆이에요.'},
    {id:'victory2',name:'Victory Grandstand 2',zone:null,xy:[97.5,1229.1],R:200,L:70,tags:[],desc:'14번 코너 바로 앞 직선 옆이에요.'}
  ],
  standOf: {main:'main',t1:'t1',univ1:'univ1',univ2:'univ2',univ3:'univ3',beyon:'beyon',victory1:'victory1',victory2:'victory2'},
  extraStands: [],
  stages: [],
  gates: [],
  gateDesc: () => '',
  transit: { items: [], xy: {}, layer: '교통', kicker: '교통', short: '교통', near: '교통과 가까운', suffix: '', aria: ' ', note: '', icon: 'bus' },
  village: { items: [], label: '팬 존', desc: '' },
  /* landmarks — OpenStreetMap positions (metres). r: 1 always · 2 from k .4 · 3 from k .75 */
  landmarks: [
    {t:'사키르 타워',xy:[134,159],r:1},
    {t:'피트 빌딩',xy:[64,637],r:2},
    {t:'패독',xy:[112,470],r:3},
    {t:'드래그 스트립',xy:[214,900],r:3},
    {t:'카팅 서킷',xy:[-330,1110],r:3}
  ],
  /* schedule (local time AST): formula1.com 2027 race page, UTC → local. Race end is not published: 18:00 + 120-minute limit */
  track: [
    [0,'14:30','15:30','f1','Formula 1 · Practice 1','F1 연습 주행 1',''],
    [0,'18:30','19:14','f1','Formula 1 · Sprint Qualifying','F1 스프린트 예선',''],
    [1,'15:00','16:00','f1','Formula 1 · Sprint','F1 스프린트',''],
    [1,'19:00','20:00','f1','Formula 1 · Qualifying','F1 예선',''],
    [2,'18:00','20:00','f1','Formula 1 · Grand Prix','F1 그랑프리 결승','끝나는 시각 미발표 · 최대 2시간 기준',1]
  ],
  acts: [],
  tba: [],
  quietTitles: [],
  series: {f1:{code:'F1', cls:'f1'}},
  /* seats to mark on the map. 2027 tickets are not on sale: these are the grandstands that stand at the circuit */
  tickets: [
    {id:'main',name:'Main Grandstand',zl:'',zones:null,seat:'main',sub:'메인 직선 · 출발선과 피트 맞은편'},
    {id:'t1',name:'Turn 1 Grandstand',zl:'',zones:null,seat:'t1',sub:'메인 직선 끝 · 1번 코너'},
    {id:'univ1',name:'University Grandstand 1',zl:'',zones:null,seat:'univ1',sub:'2~3번 코너'},
    {id:'univ2',name:'University Grandstand 2',zl:'',zones:null,seat:'univ2',sub:'3번 코너'},
    {id:'univ3',name:'University Grandstand 3',zl:'',zones:null,seat:'univ3',sub:'3번 코너 뒤 직선'},
    {id:'beyon',name:'Beyon Grandstand',zl:'',zones:null,seat:'beyon',sub:'10~11번 코너 사이 직선'},
    {id:'victory1',name:'Victory Grandstand 1',zl:'',zones:null,seat:'victory1',sub:'13~14번 코너 사이 직선'},
    {id:'victory2',name:'Victory Grandstand 2',zl:'',zones:null,seat:'victory2',sub:'14번 코너 앞'},
    {id:'none',name:'티켓 없음 · 둘러보기',zl:'',zones:null,seat:null,sub:'입장 제한 없이 모든 장소를 같은 방식으로 보여줘요'}
  ],
  ticketSub: '내 자리를 지도에 표시해요. 언제든 바꿀 수 있어요.',
  ticketNote: '2027 티켓 안내는 아직 나오지 않았어요. 지금 서킷에 있는 관람석을 보여 주고, 이름은 2025 경기 기준이에요.',
  tl: { from: 13*60, to: 21*60, rows: [], names: {}, trackTag: '<span class="stag f1">F1</span>' },
  turnEmpty: '이 코너 가까이에 표시된 관람석이 없어요.',
  searchPh: '관람석, 세션, 코너 번호',
  quick: ['Main Grandstand','Turn 1 Grandstand','Beyon Grandstand','결승','스프린트','1번 코너'],
  presets: [
    {d:0,t:'14:20',l:'연습 주행 1 · 10분 전'},
    {d:1,t:'15:20',l:'스프린트 진행 중'}, {d:1,t:'18:50',l:'예선 · 10분 전'},
    {d:2,t:'17:30',l:'결승 · 30분 전'}, {d:2,t:'18:50',l:'결승 진행 중'}
  ],
  demoRange: [12*60, 24*60-1],
  amen: {},
  amenLegend: [],
  info: {
    title: '바레인 그랑프리 서킷 맵',
    sub: '바레인 인터내셔널 서킷 · 5.412km · 15개 코너 · 시계 방향',
    src: [
      ['트랙 형상', 'bacinger/f1-circuits 좌표를 실측 비율 그대로 써요 · MIT 라이선스. 달리는 방향과 결승선은 F1 위치 데이터로 맞췄어요 · FastF1, TracingInsights 2025 바레인 GP 예선 가장 빠른 바퀴 4개'],
      ['코너 번호', 'F1 위치 데이터의 코너 표시 · MultiViewer 기준이에요'],
      ['피트레인', '같은 예선의 인랩 · 아웃랩 위치를 모아 그렸어요. 진입로와 출구로 끝은 실제와 몇십 m 다를 수 있어요'],
      ['결승선 · 출발선', '결승선은 F1 랩 타이밍 라인 자리예요. 출발선은 FIA가 발표한 결승 거리 308.238km와 57바퀴 × 5.412km의 차이 246m만큼 앞에 그렸어요'],
      ['세션 시간', 'formula1.com 2027 경기 페이지 시간표 기준이에요. UTC로 나온 시각을 현지 시간으로 바꿨어요 · 결승 끝 시각은 발표되지 않아 최대 2시간으로 표시해요 · 바뀔 수 있어요'],
      ['관람석', 'OpenStreetMap에 올라온 건물 윤곽과 자리예요. 이름은 2025 경기 티켓 기준이고, 2027 관람 안내도가 나오면 다시 맞춰요'],
      ['게이트 · 편의시설 · 교통', '아직 없어요. 공식 관람 안내도를 받으면 더해요'],
      ['바탕 지도', '© OpenStreetMap 기여자 · ODbL'],
      ['알림', '이 화면을 열어 두었을 때 담은 일정 시작 30분 전에 떠요']
    ]
  }
};
