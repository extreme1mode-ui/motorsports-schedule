# '한 바퀴' 서킷 맵 없는 서킷 데이터 만들기 → src/lap/circuits/<id>.json · src/lap/elev.json의 그 서킷 줄. 사용법은 README.md
#   중심선: bacinger/f1-circuits (MIT) — 서킷 맵과 같은 원본 · 같은 투영(x = (lon-lon0)·cos(kxLat)·111320, y = (lat0-lat)·110574)
#   방향 · 출발선 · 코너 · 고저차: F1 위치 데이터(FastF1, TracingInsights/<year> 저장소의 예선 가장 빠른 바퀴들)
#     1) 그 바퀴들의 x · y(1/10 m)를 중심선에 닮음 변환(회전 · 크기 · 이동, 필요하면 뒤집기)으로 맞춘다
#     2) 방향 = 그 바퀴가 달린 방향, 출발선 = 바퀴 거리 0(타이밍 라인)인 자리
#     3) 코너 = corners.json(MultiViewer 코너 표시 자리)을 같은 변환으로 옮겨 중심선에 내린 자리 → 30 m 안 굽음 꼭짓점에 붙임(서킷 맵 코너와 같은 규칙)
#     4) 고저차 = 그 바퀴들의 z(1/10 m)를 중심선 거리에 모아 고르게 편 값
# usage: python3 tools/lap-circuits/build.py <id> [--write]   (설정은 circuits.json, 입력은 LAP_IN 또는 tools/lap-circuits/in/)
import json, math, sys, os, glob
import numpy as np
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
REPO = os.path.dirname(os.path.dirname(HERE.rstrip('/'))) + '/'
ROOT = os.environ.get('LAP_WORK', HERE).rstrip('/') + '/'
IN = os.environ.get('LAP_IN', HERE + 'in').rstrip('/') + '/'
CFG = json.load(open(HERE + 'circuits.json'))


def cumlen(P):
    d = np.hypot(*np.diff(P, axis=0).T)
    return np.concatenate([[0], np.cumsum(d)])


def at(P, C, s):
    s = s % C[-1]
    i = int(np.searchsorted(C, s))
    i = max(1, min(len(C) - 1, i))
    a, b = P[i - 1], P[i]
    t = (s - C[i - 1]) / max(1e-9, C[i] - C[i - 1])
    return a + t * (b - a)


def resample_closed(P, n):
    C = cumlen(P)
    return np.array([at(P, C, C[-1] * j / n) for j in range(n)])


def umeyama(src, dst):
    ms, md = src.mean(0), dst.mean(0)
    A, B = src - ms, dst - md
    U, S, Vt = np.linalg.svd(B.T @ A / len(src))
    D = np.eye(2)
    if np.linalg.det(U @ Vt) < 0:
        D[1, 1] = -1
    R = U @ D @ Vt
    s = (S * np.diag(D)).sum() / ((A ** 2).sum() / len(src))
    return s, R, md - s * R @ ms


class Circuit:
    def __init__(s, cid):
        s.id = cid
        s.c = CFG[cid]
        G = json.load(open(IN + 'bacinger/circuits/' + s.c['bacinger'] + '.geojson'))
        f = G['features'][0] if 'features' in G else G
        s.props = f['properties']
        g = f['geometry']
        co = g['coordinates'] if g['type'] == 'LineString' else g['coordinates'][0]
        s.ll = np.array(co, float)[:, :2]
        p = s.c.get('proj')
        if not p:   # 서킷 맵과 같은 규칙: 서쪽 · 북쪽 끝을 바깥으로 반올림, kxLat = 점들의 평균 위도
            p = {'lon0': math.floor(s.ll[:, 0].min() * 1e4) / 1e4, 'lat0': math.ceil(s.ll[:, 1].max() * 1e4) / 1e4,
                 'kxLat': round(float(s.ll[:, 1].mean()), 4)}
        s.proj = p
        s.KX = math.cos(math.radians(p['kxLat'])) * 111320.0
        s.KY = 110574.0
        P = np.c_[(s.ll[:, 0] - p['lon0']) * s.KX, (p['lat0'] - s.ll[:, 1]) * s.KY]
        if math.dist(P[0], P[-1]) > 0.5:
            P = np.vstack([P, P[:1]])
        s.src = P   # 원본 순서, 닫힌 꺾은선

    def inv(s, x, y):
        return (x / s.KX + s.proj['lon0'], s.proj['lat0'] - y / s.KY)

    # ---- F1 위치 데이터
    def laps(s):
        out = []
        for path in s.c['tel']:
            d = json.load(open(IN + path))
            t = d['tel'] if 'tel' in d else d
            arr = {k: np.array([np.nan if v in (None, 'None') else v for v in t[k]], float) for k in ('x', 'y', 'z', 'distance')}
            ok = np.isfinite(arr['x']) & np.isfinite(arr['y']) & np.isfinite(arr['distance'])
            out.append({k: v[ok] for k, v in arr.items()} | {'path': path})
        return out

    def corners(s):
        path = s.c.get('corners')
        if not path:
            return None
        d = json.load(open(IN + path))
        lab = d.get('CornerLabel') or [str(n) for n in d['CornerNumber']]
        return [{'n': str(l), 'x': x / 10.0, 'y': y / 10.0, 'D': D, 'mv': (d.get('MVDistance') or [None] * 99)[i]}
                for i, (l, x, y, D) in enumerate(zip(lab, d['X'], d['Y'], d['Distance']))]


def fit(C, laps):
    """F1 좌표(m) → 중심선 좌표. 원본 방향과 거꾸로, 뒤집기 있음 · 없음을 모두 해 보고 가장 잘 맞는 것."""
    N = 720
    line_f = resample_closed(C.src, N)
    best = None
    ref = laps[0]
    T = np.c_[ref['x'], ref['y']] / 10.0
    tc = cumlen(T)
    src = np.array([at(np.vstack([T, T[:1]]), cumlen(np.vstack([T, T[:1]])), tc[-1] * j / N) for j in range(N)])
    for rev in (False, True):
        line = line_f[::-1] if rev else line_f
        for refl in (False, True):
            S0 = src * ([1, -1] if refl else [1, 1])
            for k in range(0, N, 2):
                dst = np.roll(line, -k, axis=0)
                sc, R, t = umeyama(S0, dst)
                r = np.sqrt((((S0 @ R.T) * sc + t - dst) ** 2).sum(1).mean())
                if best is None or r < best[0]:
                    best = (r, rev, refl, k, sc, R, t)
    r0, rev, refl, k, sc, R, t = best
    # 다듬기: 모든 바퀴 점을 중심선의 가장 가까운 점(앞뒤 순서를 지키는 창 안)에 맞춰 닮음 변환을 다시 구한다
    P = C.src[::-1].copy() if rev else C.src.copy()
    dense = resample_closed(P, int(cumlen(P)[-1] / 1.0))
    L = cumlen(P)[-1]
    ds = L / len(dense)
    tree = cKDTree(dense)
    F = np.array([1, -1] if refl else [1, 1])
    allp = [np.c_[lp['x'], lp['y']] / 10.0 * F for lp in laps]
    for it in range(12):
        srcs, dsts = [], []
        for Q in allp:
            Qt = (Q @ R.T) * sc + t
            _, idx = tree.query(Qt, k=8)
            # 바퀴 안에서 거리가 앞으로만 가게(교차로 · 붙은 두 구간에서 엉뚱한 쪽에 붙지 않게)
            prev = None
            pick = []
            for j in range(len(Qt)):
                cand = idx[j]
                if prev is None:
                    c = cand[0]
                else:
                    dd = ((cand - prev) % len(dense))
                    good = [c for c, d_ in zip(cand, dd) if d_ < 80 / ds]
                    c = good[0] if good else cand[0]
                pick.append(c)
                prev = c
            srcs.append(Q)
            dsts.append(dense[pick])
        S1, D1 = np.vstack(srcs), np.vstack(dsts)
        sc, R, t = umeyama(S1, D1)
    res = np.hypot(*(((S1 @ R.T) * sc + t) - D1).T)
    return {'rev': rev, 'refl': refl, 'sc': sc, 'R': R, 't': t, 'rms0': r0, 'rms': float(np.sqrt((res ** 2).mean())), 'p95': float(np.percentile(res, 95)),
            'F': F, 'line': P, 'dense': dense, 'ds': ds, 'L': L}


def tf(X, M):
    X = np.atleast_2d(np.asarray(X, float)) * M['F']
    return (X @ M['R'].T) * M['sc'] + M['t']


def proj_s(P, C, q, guess=None, win=None):
    a, b = P[:-1], P[1:]
    ab = b - a
    L2 = (ab ** 2).sum(1)
    tt = np.clip(((q - a) * ab).sum(1) / np.maximum(L2, 1e-12), 0, 1)
    pp = a + tt[:, None] * ab
    d = np.hypot(*(pp - q).T)
    sAll = C[:-1] + tt * np.sqrt(L2)
    if guess is not None:
        L = C[-1]
        dd = np.abs(((sAll - guess + L / 2) % L) - L / 2)
        d = np.where(dd <= win, d, 1e9)
    i = int(np.argmin(d))
    return float(sAll[i]), float(d[i])


def rotate(P, s0):
    C = cumlen(P)
    s0 = s0 % C[-1]
    i = int(np.searchsorted(C, s0))
    p0 = at(P, C, s0)
    body = list(P[i:-1]) + list(P[:i])
    if math.dist(body[0], p0) < 0.05:
        body = body[1:]
    return np.array([p0] + body + [p0], float)


def curv_peaks(TR):
    C = cumlen(TR)
    L = C[-1]
    step = 2.0
    S = np.arange(0, L, step)
    P = np.array([at(TR, C, s) for s in S])
    h = int(15 / step)

    def heading(i):
        a = P[(i - h) % len(P)]
        b = P[(i + h) % len(P)]
        return math.atan2(b[1] - a[1], b[0] - a[0])
    hd = np.array([heading(i) for i in range(len(P))])
    k = np.array([np.angle(np.exp(1j * (hd[(i + h) % len(P)] - hd[(i - h) % len(P)]))) for i in range(len(P))])
    ks = np.convolve(np.r_[k[-5:], k, k[:5]], np.ones(5) / 5, 'same')[5:-5]
    w = int(25 / step)
    pk = []
    for i in range(len(ks)):
        seg = [ks[(i + j) % len(ks)] for j in range(-w, w + 1)]
        if abs(ks[i]) >= max(abs(x) for x in seg) and abs(ks[i]) > 0.12:
            pk.append((S[i], float(np.degrees(ks[i]))))
    return pk


def build(cid, verbose=True):
    C = Circuit(cid)
    laps = C.laps()
    M = fit(C, laps)
    P, L = M['line'], M['L']
    CP = cumlen(P)
    # 출발선: 바퀴 거리 0인 자리(바퀴마다) → 중심선에 내린 거리의 원형 평균
    s_starts = []
    for lp in laps:
        d = lp['distance']
        j = int(np.searchsorted(d, 0.0))
        j = max(1, min(len(d) - 1, j))
        u = (0 - d[j - 1]) / max(1e-9, d[j] - d[j - 1])
        q = np.array([lp['x'][j - 1] + u * (lp['x'][j] - lp['x'][j - 1]), lp['y'][j - 1] + u * (lp['y'][j] - lp['y'][j - 1])]) / 10.0
        s_starts.append(proj_s(P, CP, tf(q, M)[0])[0])
    ang = np.array(s_starts) / L * 2 * np.pi
    sf = (math.atan2(np.sin(ang).mean(), np.cos(ang).mean()) / (2 * np.pi) * L) % L
    spread = max(abs(((s - sf + L / 2) % L) - L / 2) for s in s_starts)
    if C.c.get('sf') is not None:
        sf = C.c['sf']
    TR = rotate(P, sf)
    CT = cumlen(TR)
    LT = CT[-1]
    # 바퀴 점마다 중심선 거리(앞으로만)
    lapS = []
    for lp in laps:
        Q = tf(np.c_[lp['x'], lp['y']] / 10.0, M)
        ss = []
        g = None
        for q in Q:
            s, _ = proj_s(TR, CT, q, g, 90) if g is not None else proj_s(TR, CT, q, 0.0, 120)
            ss.append(s)
            g = s
        lapS.append(np.array(ss))
    # 코너
    turns = {}
    rep = []
    cs = C.corners()
    pk = curv_peaks(TR)
    pks = np.array([p[0] for p in pk]) if pk else np.array([])
    llap = float(np.median([lp['distance'][-1] for lp in laps]))
    drop = set(C.c.get('dropCorners', []))
    if cs:
        raw = []
        for c in cs:
            if c['n'] in drop:
                rep.append((c['n'], 'dropped'))
                continue
            guess = c['D'] / llap * LT
            s, dist = proj_s(TR, CT, tf([c['x'], c['y']], M)[0], guess, 250)
            how = 'xy'
            if dist > 25:   # 표시 자리가 길에서 멀면(자료 오류) 그 코너의 바퀴 거리(가장 빠른 바퀴 기준)를 길이 비율로 옮긴 자리
                s, how = guess, 'dist'
            raw.append([c['n'], s, dist, guess, how])
        # 30 m 안 굽음 꼭짓점에 붙인다. 한 꼭짓점을 두 코너가 원하면 더 가까운 코너만 붙인다
        want = {}
        for r in raw:
            if r[0] in C.c.get('nosnap', []) or not len(pks):
                continue
            d = np.abs(((pks - r[1] + LT / 2) % LT) - LT / 2)
            j = int(np.argmin(d))
            if d[j] <= C.c.get('snap', 30):
                if j not in want or d[j] < want[j][1]:
                    want[j] = (r[0], d[j])
        snapTo = {n: float(pks[j]) for j, (n, _) in want.items()}
        for n, s, dist, guess, how in raw:
            sn = C.c.get('fix', {}).get(n, snapTo.get(n, s))
            turns[n] = round(float(sn), 1)
            rep.append((n, round(s), round(sn), round(dist, 1), round(guess), how))
    else:   # 코너 표시 자료가 없는 서킷: circuits.json의 turnsS(중심선 거리, 출발선 기준 m)
        for n, sv in C.c.get('turnsS', {}).items():
            turns[n] = round(float(sv), 1)
    # 고저차: 모든 바퀴의 z를 중심선 거리 칸(L/m)에 가우스 가중 평균
    m = int(round(LT / C.c.get('elevStep', 50.0)))
    stp = LT / m
    zs = []
    for lp, ss in zip(laps, lapS):
        z = lp['z'] / 10.0
        ok = np.isfinite(z)
        zs.append((ss[ok], z[ok]))
    allS = np.concatenate([a for a, _ in zs])
    allZ = np.concatenate([b for _, b in zs])
    # 바퀴마다 높이 기준이 같은지: 바퀴별 평균 차이
    offs = []
    grid = np.arange(m) * stp
    prof = []
    for a, b in zs:
        pr = []
        for g_ in grid:
            dd = np.abs(((a - g_ + LT / 2) % LT) - LT / 2)
            w = np.exp(-0.5 * (dd / 15.0) ** 2)
            pr.append((w * b).sum() / max(w.sum(), 1e-9))
        prof.append(np.array(pr))
    prof = np.array(prof)
    zprof = np.median(prof, axis=0)
    keep = [i for i, p in enumerate(prof) if np.sqrt(((p - zprof) ** 2).mean()) < 3.0]   # 높이가 크게 다른 바퀴(자료 오류)는 뺀다
    zprof = np.median(prof[keep], axis=0) if len(keep) >= 2 else zprof
    lapdev = [float(np.sqrt(((p - zprof) ** 2).mean())) for p in prof]
    out = {
        'id': cid, 'L': round(float(LT), 1), 'props_len': C.props.get('length'), 'proj': C.proj, 'rev': bool(M['rev']), 'refl': bool(M['refl']),
        'scale': float(M['sc']), 'fit_rms0': float(M['rms0']), 'fit_rms': M['rms'], 'fit_p95': M['p95'], 'sf': round(float(sf), 1),
        'sf_spread': float(spread), 'turns': turns, 'turn_rep': rep, 'peaks': [(round(a), round(b)) for a, b in pk],
        'z': [round(float(v), 2) for v in zprof], 'z_range': float(zprof.max() - zprof.min()), 'z_lapdev': lapdev, 'z_laps_used': len(keep), 'llap': llap,
        'pts': [[round(float(x), 1), round(float(y), 1)] for x, y in TR], 'W': round(float(TR[:, 0].max() - TR[:, 0].min())),
        'H': round(float(TR[:, 1].max() - TR[:, 1].min())), 'lapS': [a.tolist() for a in lapS],
    }
    return out


GP_NAME = lambda c: c['tel'][0].split('/')[1]
REPO_NAME = lambda c: 'TracingInsights/' + {'ti26': '2026', 'ti25': '2025'}[c['tel'][0].split('/')[0]]


def write(cid, o):
    """src/lap/circuits/<id>.json과 src/lap/elev.json의 그 서킷 줄(같은 모양으로 바꾸거나 더함)"""
    c = CFG[cid]
    gp, repo = GP_NAME(c), REPO_NAME(c)
    drv = ', '.join(p.split('/')[-2] + ' ' + p.split('/')[-1].split('_')[0] + '랩' for p in c['tel'])
    if c.get('corners'):
        tsrc = f"MultiViewer 코너 표시 자리({repo} '{gp}' 예선 corners.json)를 같은 변환으로 옮겨 중심선에 내린 뒤 30 m 안 굽음 꼭짓점에 붙임"
        if c.get('dropCorners'):
            tsrc += f". MultiViewer의 {'·'.join(c['dropCorners'])}는 공식 14개 코너에 없는 표시라 뺌"
    else:
        tsrc = c['turnsNote']
    src = {'line': f"bacinger/f1-circuits {c['bacinger']} (MIT)", 'proj': o['proj'],
           'fit': f"{repo} '{gp}' 예선 가장 빠른 바퀴 {len(c['tel'])}개({drv})의 위치(x · y, 1/10 m)를 닮음 변환으로 맞춤. 평균 어긋남 {o['fit_rms']:.1f} m(레이싱 라인과 중심선 차이 포함), 축척 {o['scale']:.4f}",
           'start': f"그 바퀴들의 거리 0(타이밍 라인) 자리, 바퀴끼리 최대 {o['sf_spread']:.0f} m 차이", 'turns': tsrc}
    out = {'raceId': c['race'], 'src': src, 'track': {'pts': o['pts'], 'L': o['L'], 'W': o['W'], 'H': o['H'], 'turns': o['turns']}}
    open(REPO + 'src/lap/circuits/' + cid + '.json', 'w').write(json.dumps(out, separators=(',', ':'), ensure_ascii=False) + '\n')
    # elev.json: 한 서킷이 두 줄({ "src" ... "sigma" ...,\n    "z": [...] }). 있으면 그 두 줄만 바꾸고, 없으면 끝에 더한다
    ep = REPO + 'src/lap/elev.json'
    txt = open(ep).read()
    z = ','.join(('%.2f' % x).rstrip('0').rstrip('.') for x in o['z'])
    ev_src = f"F1 위치 데이터 z({repo} '{gp}' 예선 가장 빠른 바퀴 {o['z_laps_used']}개의 중앙값, FastF1)"
    entry = f'  "{cid}": {{ "src": {json.dumps(ev_src, ensure_ascii=False)}, "sigma": 50,\n    "z": [{z}] }}'
    lines = txt.rstrip().split('\n')
    key = f'  "{cid}": '
    if any(l.startswith(key) for l in lines):
        i = next(k for k, l in enumerate(lines) if l.startswith(key))
        tail = ',' if lines[i + 1].endswith(',') else ''
        lines[i:i + 2] = (entry + tail).split('\n')
        txt = '\n'.join(lines) + '\n'
    else:
        body = txt.rstrip()[:-1].rstrip()
        txt = body + ',\n' + entry + '\n}\n'
    json.loads(txt)
    open(ep, 'w').write(txt)


if __name__ == '__main__':
    cid = sys.argv[1]
    o = build(cid)
    os.makedirs(ROOT + 'work/' + cid, exist_ok=True)
    json.dump(o, open(ROOT + 'work/' + cid + '/build.json', 'w'))
    print(json.dumps({k: v for k, v in o.items() if k not in ('pts', 'z', 'lapS', 'peaks', 'turn_rep')}, ensure_ascii=False))
    for r in o['turn_rep']:
        print('  turn', r)
    print('  z', round(o['z_range'], 1), [round(x, 2) for x in o['z_lapdev']])
    if '--write' in sys.argv:
        write(cid, o)
        print('  wrote src/lap/circuits/' + cid + '.json, src/lap/elev.json')
