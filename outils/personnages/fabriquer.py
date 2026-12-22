# Fabrique les coureurs du jeu (src/coureurs.json) à partir des modèles libres MakeHuman (licence CC0).
# Le corps est posé exactement sur le squelette du jeu (BODY_REST de src/jeu.html) : les gestes ne changent pas.
# Mode d'emploi : voir LISEZMOI.md dans ce dossier.
import sys, os, json, gzip, struct, base64, io, subprocess, tempfile, numpy as np
from collections import Counter
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import cKDTree
from scipy import sparse
A = os.path.join(sys.argv[1], '') if len(sys.argv) > 1 else sys.exit('Donne le dossier « assets » du paquet ara3d-data')
SORTIE = sys.argv[2]
ICI = os.path.dirname(os.path.abspath(__file__))
TEX = A + 'textures/'

# ---------- Lecture des modèles ----------
TYPES = {'Uint32Array': '<u4', 'Float32Array': '<f4', 'Uint16Array': '<u2', 'Uint8Array': 'u1', 'Int16Array': '<i2', 'Int32Array': '<i4'}
def pack(f):
    b = gzip.decompress(open(A + f, 'rb').read()); n = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + n])
    return h['meta'], {a['name']: np.frombuffer(b, TYPES[a['type']], a['length'], 8 + n + a['offset']) for a in h['arrays']}
BM, B = pack('base.pack'); TM, T = pack('targets.pack'); TG = TM['targets']
NV = 13380                                   # points du corps (les suivants servent aux articulations et aux habits)
def target(name):
    s, n, sc = TG[name][:3]; i = np.cumsum(T['idx'][s:s + n].astype(np.int64)); ok = i < len(B['positions']) // 3
    d = np.stack([(np.cumsum(T[a + 'lo'][s:s + n].astype(np.int64) | (T[a + 'hi'][s:s + n].astype(np.int64) << 8)) & 65535).astype(np.uint16).view(np.int16) for a in 'xyz'], 1) * sc
    return i[ok], d[ok]
def morph(w):
    V = B['positions'].reshape(-1, 3).astype(np.float64).copy()
    for k, x in w.items():
        i, d = target(k); np.add.at(V, i, d * x)
    return V
def joint(V, n): return V[BM['joints'][n]].mean(0)
def proxy(V, f):
    m, P = pack(f); r = P['refs'].reshape(-1, 3); w = P['weights'].reshape(-1, 3); o = P['offsets'].reshape(-1, 3)
    s = np.array([abs(V[a][i] - V[b][i]) / d for i, (a, b, d) in enumerate([x[:3] for x in m['scale']])])
    return P, (V[r] * w[..., None]).sum(1) + o * s
def mac(sexe, race, mus, poids, enfant=0, prop=.6, plus=None):
    m = {}
    for age, wa in (('young', 1 - enfant), ('child', enfant)):
        if not wa: continue
        for r, x in race.items(): m[f'macrodetails/{r}-{sexe}-{age}'] = x * wa
        for mu, x in mus.items():
            for we, z in poids.items():
                m[f'macrodetails/universal-{sexe}-{age}-{mu}-{we}'] = x * z * wa
                k = f'macrodetails/proportions/{sexe}-{age}-{mu}-{we}-idealproportions'
                if k in TG: m[k] = x * z * wa * prop
    m.update(plus or {}); return m

# ---------- Le squelette du jeu ----------
OS = ['hips', 'torso', 'head', 'thigh1', 'thigh-1', 'shin1', 'shin-1', 'foot1', 'foot-1', 'upper1', 'upper-1', 'fore1', 'fore-1', 'hand1', 'hand-1']
ID = {n: i for i, n in enumerate(OS)}
HC = np.array([0, 1.54, .03])                # centre de l'os de la tête
ANG = .45                                    # bras écartés au repos
def bonemap(n):
    s = '1' if n.endswith('.L') else '-1'; b = n.split('.')[0]
    if b in ('root', 'pelvis'): return {'hips': 1}
    if b == 'spine05': return {'hips': .6, 'torso': .4}
    if b.startswith('spine') or b in ('breast', 'clavicle'): return {'torso': 1}
    if b == 'shoulder01': return {'torso': .65, 'upper' + s: .35}
    for debut, os_ in (('upperarm', 'upper'), ('lowerarm', 'fore'), ('wrist', 'hand'), ('metacarpal', 'hand'), ('finger', 'hand'), ('upperleg', 'thigh'), ('lowerleg', 'shin'), ('foot', 'foot'), ('toe', 'foot')):
        if b.startswith(debut): return {os_ + s: 1}
    if b == 'neck01': return {'torso': .85, 'head': .15}
    if b == 'neck02': return {'torso': .45, 'head': .55}
    return {'head': 1}
def rot(a, b):
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def seg(a, b, ga, gb, perp):                 # un os du modèle [a, b] posé sur l'os du jeu [ga, gb]
    d = (b - a) / np.linalg.norm(b - a); L = np.linalg.norm(gb - ga) / np.linalg.norm(b - a)
    M = rot(b - a, gb - ga) @ (perp * np.eye(3) + (L - perp) * np.outer(d, d)); return M, ga - M @ a
off = B['wOff']; vi = np.repeat(np.arange(len(off) - 1), np.diff(off).astype(int)); MB = np.zeros((len(BM['bones']), 15))
for i, b in enumerate(BM['bones']):
    for k, x in bonemap(b['name']).items(): MB[i, ID[k]] = x
W = np.stack([np.bincount(vi, B['wVal'] * MB[B['wBone'], j], len(off) - 1) for j in range(15)], 1); W /= np.maximum(W.sum(1, keepdims=True), 1e-9); W = W[:NV]
def posed(V, tete):
    J = lambda n: joint(V, n + '____head'); X = {}
    s = 1.655 / np.ptp(V[:NV, 1]); hip, sho = J('upperleg01.L'), J('upperarm01.L')
    ys = (1.29 - .87) / (sho[1] - hip[1]); zm = (hip[2] + sho[2]) / 2
    for n, sx in (('torso', .15 / sho[0]), ('hips', .105 / hip[0])):
        M = np.diag([sx, ys, s * .97]); X[n] = (M, np.array([0, .87 - ys * hip[1], -M[2, 2] * zm]))
    eye = (J('eye.L') + J('eye.R')) / 2; X['head'] = (np.eye(3) * tete, np.array([0, 1.5495, .098]) - tete * eye)
    sole = V[:NV, 1].min()
    for S, l in ((1, '.L'), (-1, '.R')):
        h, k, a = J('upperleg01' + l), J('lowerleg01' + l), J('foot' + l).copy(); a[1] = sole + .023 / s
        gh, gk, ga = np.array([.105 * S, .87, 0]), np.array([.105 * S, .44, 0]), np.array([.105 * S, 0, 0])
        X[f'thigh{S}'] = seg(k, h, gk, gh, s); X[f'shin{S}'] = seg(a, k, ga, gk, s)
        f = joint(V, 'foot' + l + '____tail') - a; w = -np.arctan2(f[0], f[2]) * .85
        R = np.array([[np.cos(w), 0, np.sin(w)], [0, 1, 0], [-np.sin(w), 0, np.cos(w)]]) * s; X[f'foot{S}'] = (R, ga - R @ a)
        d = np.array([S * np.sin(ANG), -np.cos(ANG), 0]); g0 = np.array([.15 * S, 1.29, 0]); g1 = g0 + d * .27; g2 = g1 + d * .23
        u, e, w = J('upperarm01' + l), J('lowerarm01' + l), J('wrist' + l)
        X[f'upper{S}'] = seg(u, e, g0, g1, s); X[f'fore{S}'] = seg(e, w, g1, g2, s)
        U, _, Vt = np.linalg.svd(X[f'fore{S}'][0]); R = (U @ Vt) * s; R = rot(R @ (joint(V, 'finger3-1' + l + '____head') - w), d) @ R
        X[f'hand{S}'] = (R, g2 - R @ w)      # la main prolonge l'avant-bras
    P = np.zeros((NV, 3))
    for n, (M, t) in X.items(): P += W[:, [ID[n]]] * (V[:NV] @ M.T + t)
    return P, X['head']

# ---------- Outils de maillage ----------
F = B['faceVerts'].reshape(-1, 4).astype(int); FU = B['faceUVs'].reshape(-1, 4).astype(int); UV = B['uvs'].reshape(-1, 2).astype(float)
TRI = np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]); TRU = np.concatenate([FU[:, [0, 1, 2]], FU[:, [0, 2, 3]]])
E_ = np.unique(np.sort(np.concatenate([F[:, [i, (i + 1) % 4]] for i in range(4)]), 1), axis=0)
Ad = sparse.coo_matrix((np.ones(len(E_) * 2), (np.r_[E_[:, 0], E_[:, 1]], np.r_[E_[:, 1], E_[:, 0]])), (NV, NV)).tocsr(); dg = np.maximum(np.asarray(Ad.sum(1)).ravel(), 1)
def smooth(Q, n):
    for _ in range(n): Q = Ad @ Q / dg[:, None]
    return Q
def normals(Q, tri):
    n = np.zeros_like(Q); f = np.cross(Q[tri[:, 1]] - Q[tri[:, 0]], Q[tri[:, 2]] - Q[tri[:, 0]])
    for i in range(3): np.add.at(n, tri[:, i], f)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def clip(vals):                              # garde la zone où vals > 0, coupée net ; renvoie la recette des points et les triangles
    out = []; vmap = {}; vs = []
    def vert(a, ua, b, ub, t):
        k = (a, ua, b, ub)
        if k not in vmap: vmap[k] = len(vs); vs.append((a, ua, b, ub, t))
        return vmap[k]
    v = vals[TRI]; al = (v > 0).all(1)
    for i in np.where((v > 0).any(1))[0]:
        t = TRI[i]; u = TRU[i]
        if al[i]: out.append([vert(t[j], u[j], t[j], u[j], 0) for j in range(3)]); continue
        poly = []
        for j in range(3):
            a, b, ua, ub = t[j], t[(j + 1) % 3], u[j], u[(j + 1) % 3]; va, vb = vals[a], vals[b]
            if va > 0: poly.append(vert(a, ua, a, ua, 0))
            if (va > 0) != (vb > 0): poly.append(vert(a, ua, b, ub, va / (va - vb)) if a < b else vert(b, ub, a, ua, vb / (vb - va)))
        for j in range(1, len(poly) - 1): out.append([poly[0], poly[j], poly[j + 1]])
    a, ua, b, ub, t = [np.array(x) for x in zip(*vs)]; t = t[:, None].astype(float)
    return (lambda Z: Z[a] * (1 - t) + Z[b] * t), UV[ua] * (1 - t) + UV[ub] * t, np.array(out)
def occlusion(pos, nor, tri, nd=72, res=.007):   # ombre douce des creux : part du ciel vue par chaque point
    bary = np.array([[1, 1, 1], [1.8, .6, .6], [.6, 1.8, .6], [.6, .6, 1.8]]) / 3
    S = np.concatenate([pos] + [(pos[tri] * b[None, :, None]).sum(1) for b in bary])
    i = np.arange(nd) + .5; ph = np.arccos(1 - 2 * i / nd); t = np.pi * (1 + 5 ** .5) * i; acc = np.zeros(len(pos)); tot = np.zeros(len(pos)); p0 = pos + nor * .004
    for d in np.stack([np.cos(t) * np.sin(ph), np.cos(ph), np.sin(t) * np.sin(ph)], 1):
        a = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); a /= np.linalg.norm(a); b = np.cross(d, a)
        g = lambda Q: (np.floor(Q @ a / res).astype(int) + 400) * 800 + np.floor(Q @ b / res).astype(int) + 400
        G = np.full(640000, -1e9); np.maximum.at(G, g(S), S @ d); w = np.maximum(0, nor @ d); acc += w * (p0 @ d > G[g(p0)] - .012); tot += w
    return np.clip(.35 + .75 * acc / np.maximum(tot, 1e-9), .35, 1)

# ---------- Un coureur : habits et peau visible ----------
def arm_of(P):
    arm = np.zeros(NV)
    for S in (1, -1):
        wa = W[:, [ID[f'{k}{S}'] for k in ('upper', 'fore', 'hand')]].sum(1); t = (P - [.15 * S, 1.29, 0]) @ [S * np.sin(ANG), -np.cos(ANG), 0]
        arm[wa > .5] = np.maximum(.001, t[wa > .5])
    return arm
def cou(P): return P[:, 1] - 1.15 * np.hypot(P[:, 0], P[:, 2] + .012) + .25 * np.maximum(P[:, 2], 0)   # encolure ronde (même formule dans le jeu)
COL = 1.315
def encolure(P): return cou(P) + .3 * np.clip(W[:, ID['head']] - .55, 0, 1)      # le dessous du menton n'est jamais pris pour le col
def bruit(Q, f, seed):
    r = np.random.default_rng(seed); o = 0
    for _ in range(7): o = o + np.sin(Q @ (r.normal(size=3) * f) + r.uniform(0, 6.28))
    return o / 2.6
def coquille(P, N0, arm, vals, sm, ep, forme=None, plis=None, ourlet=.007):   # une couche de tissu autour du corps
    Q = smooth(P, sm); n = normals(Q, TRI); d = ((Q - P) * N0).sum(1); Q = Q + n * np.maximum(0, -d)[:, None] * .9 + n * np.broadcast_to(ep, NV)[:, None]
    if forme: Q = forme(Q)
    if plis: Q = Q + n * plis(Q)[:, None]
    n = normals(Q, TRI); mix, uv, tri = clip(vals); q, nn, w, ar = mix(Q), mix(n), mix(W), mix(np.c_[arm, encolure(P)])
    key = {}; pid = np.array([key.setdefault(k, len(key)) for k in map(tuple, np.round(q, 6))]); ed = Counter()
    for t in tri:
        for j in range(3): ed[(pid[t[j]], pid[t[(j + 1) % 3]])] += 1
    qi = []; idx = {}; plus = []
    for t in tri:                            # ourlet : le bord du tissu est replié vers l'intérieur (on voit son épaisseur)
        for j in range(3):
            i0, i1 = t[j], t[(j + 1) % 3]
            if ed[(pid[i1], pid[i0])]: continue
            for i in (i0, i1):
                if i not in idx: idx[i] = len(q) + len(qi); qi.append(i)
            plus += [[i1, i0, idx[i0]], [i1, idx[i0], idx[i1]]]
    r = lambda Z, Y=None: np.r_[Z, Z[qi] if Y is None else Y]
    # Le repli s'arrête toujours SOUS la peau : s'il finit à fleur de peau, les deux surfaces se mélangent et font des dents (col, v2-51).
    haut = ((q - mix(P)) * mix(N0)).sum(1); pli = np.where(haut < .02, np.maximum(ourlet, haut + .008), ourlet)
    bord = np.zeros(len(q)); bord[qi] = 1
    return r(q, q[qi] - (nn * pli[:, None])[qi]), r(nn, nn[qi] * .2), r(uv), r(w), r(np.c_[ar, bord]), np.r_[tri, np.array(plus)]
def corps(P, combi, lisse):
    arm = arm_of(P); y = P[:, 1]; bras = arm > 0; N0 = normals(P, TRI); enc = encolure(P); parts = []
    if combi:
        vals = np.where(bras, .485 - arm, np.minimum(y - .06, COL + .02 - enc))
        parts.append((3, *coquille(P, N0, arm, vals, lisse, .0035, plis=lambda Q: .0011 * bruit(Q, np.array([22, 55, 22]), 5), ourlet=.005)))
        peau = np.where(bras, arm - .465, np.maximum(.085 - y, enc - COL))
    else:
        vals = np.where(bras, .155 - arm, np.minimum(y - .955, COL - enc))
        ep = .004 + .004 * np.exp(-((y - .97) / .05) ** 2) + .004 * np.clip((arm - .05) / .1, 0, 1)
        plisT = lambda Q: .0015 * bruit(Q, np.array([14, 48, 14]), 9) * (1 + 1.8 * np.exp(-((Q[:, 1] - 1.0) / .05) ** 2))
        parts.append((1, *coquille(P, N0, arm, vals, lisse, ep, plis=plisT)))
        def ample(Q):                        # short de bain : plus large vers le bas
            Q = Q.copy()
            for S in (1, -1):
                k = np.clip((.86 - Q[:, 1]) / .32, 0, 1) * W[:, ID[f'thigh{S}']]; c = np.array([.105 * S, 0]); Q[:, [0, 2]] = c + (Q[:, [0, 2]] - c) * (1 + .17 * k)[:, None]
            return Q
        def plisS(Q):
            k = np.clip((.93 - Q[:, 1]) / .3, 0, 1); an = np.arctan2(Q[:, 2], Q[:, 0] - .105 * np.sign(Q[:, 0]))
            return .0045 * k * (np.sin(an * 5 + Q[:, 1] * 9) + np.sin(an * 3 - Q[:, 1] * 21 + 1)) * .6 + .004 * np.exp(-((Q[:, 1] - .80) / .05) ** 2) * np.sin(Q[:, 1] * 95 + Q[:, 0] * 30) * (Q[:, 2] > 0) + .001 * bruit(Q, 20, 4)
        parts.append((2, *coquille(P, N0, arm, np.where(bras, -1., np.minimum(y - .535, .985 - y)), 14, .006 - .007 * np.clip((y - .935) / .02, 0, 1), forme=ample, plis=plisS, ourlet=.009)))
        peau = np.where(bras, arm - .140, np.maximum(.553 - y, enc - COL + .012))
    mix, uv, tri = clip(peau); parts.append((0, mix(P), mix(N0), uv, mix(W), np.c_[mix(np.c_[arm, enc]), np.zeros(len(uv))], tri))
    o = np.cumsum([0] + [len(p[1]) for p in parts]); g = dict(tri=np.concatenate([p[6] + o[i] for i, p in enumerate(parts)]), sorte=np.concatenate([np.full(len(p[1]), p[0]) for p in parts]))
    for i, k in enumerate(('pos', 'nor', 'uv', 'w', 'arm')): g[k] = np.concatenate([p[i + 1] for p in parts])
    g['nor'] = g['nor'] / np.maximum(np.linalg.norm(g['nor'], axis=1, keepdims=True), 1e-9); g['ao'] = occlusion(g['pos'], g['nor'], g['tri'])
    g['bord'] = g['arm'][:, 2]; g['cou'] = g['arm'][:, 1]; g['arm'] = g['arm'][:, 0]; g['peau0'] = o[-2]; g['mix'] = mix; return g

# ---------- Tête : yeux, sourcils, cils, cheveux, casque ----------
def accessoire(V, tete, f):
    P, v = proxy(V, f); q = v @ tete[0].T + tete[1] - HC; uv = P['uvs'].reshape(-1, 2); tr = []; tu = []
    for s, n in zip(np.r_[0, np.cumsum(P['faceSizes'])[:-1]].astype(int), P['faceSizes']):
        for j in range(1, n - 1): tr.append(P['faceVerts'][[s, s + j, s + j + 1]]); tu.append(P['faceUVs'][[s, s + j, s + j + 1]])
    tr = np.array(tr, int); tu = np.array(tu, int); n = normals(q, tr); k, inv = np.unique(np.stack([tr.ravel(), tu.ravel()], 1), axis=0, return_inverse=True)
    return dict(pos=q[k[:, 0]], nor=n[k[:, 0]], uv=uv[k[:, 1]].astype(float), tri=inv.reshape(-1, 3))
C0 = np.array([0, .03, -.012])
class Casque:                                # casque de sports nautiques : suit le crâne, descend sur les oreilles et la nuque
    def __init__(self, P):
        hv = P[(W[:, ID['head']] > .9) & (P[:, 1] > 1.45)] - HC; d = hv - C0; r = np.linalg.norm(d, axis=1)
        k = ~((np.abs(hv[:, 0]) > .07) & (hv[:, 1] < .02) & (np.abs(hv[:, 2] + .005) < .05)) & ~((hv[:, 2] > .08) & (hv[:, 1] < .03)); self.kt = cKDTree(d[k] / r[k, None]); self.r = r[k]
    def rayon(self, D): d, i = self.kt.query(D, k=40); w = np.exp(-(d / .2) ** 2) + 1e-9; return (w * self.r[i]).sum(1) / w.sum(1)
    @staticmethod
    def bord(a): c = np.cos(a); return .064 * np.clip(c, 0, 1) ** .6 - .040 * np.abs(np.sin(a)) ** 5 - .052 * np.clip(-c, 0, 1) ** .8
    def maille(self, na=48, nt=16):
        az = np.linspace(0, 2 * np.pi, na, endpoint=False)
        def rang(k, dedans):
            t = k * np.arccos(np.clip((self.bord(az) - C0[1]) / .112, -.95, .95)); D = np.stack([np.sin(t) * np.sin(az), np.cos(t), np.sin(t) * np.cos(az)], 1); r = np.maximum(self.rayon(D), .086) + .0125 - dedans
            if not dedans: r = r + (.0035 * np.exp(-((np.abs(D[:, 0]) - .38) / .08) ** 2) + .0025 * np.exp(-(D[:, 0] / .1) ** 2)) * (D[:, 1] > -.1) * (1 - k ** 8) + .006 * np.clip((k - .86) / .1, 0, 1) * np.clip(np.cos(az), 0, 1) ** 2
            return C0 + D * r[:, None]
        ks = np.r_[.0001, np.linspace(.08, 1, nt - 1)]; R = [rang(k, 0) for k in ks] + [rang(1., .003) - [0, .003, 0]] + [rang(k, .009) for k in (1., .8, .55)]
        p = np.concatenate(R); j = np.arange(na); j1 = (j + 1) % na; tr = np.concatenate([np.concatenate([np.stack([i * na + j, i * na + na + j, i * na + j1], 1), np.stack([i * na + j1, i * na + na + j, i * na + na + j1], 1)]) for i in range(len(R) - 1)])
        teinte = np.repeat(np.r_[ks, 1.1, 1.3, 1.3, 1.3], na)      # 0 sommet, 1 bord, > 1 dedans (mousse noire)
        return p, normals(p, tr), teinte, tr
    def jugulaire(self, P, n=32):
        sv = P[W[:, ID['head']] > .5] - HC; pts = []; no = []; o = np.array([0, -.01, .005])
        for t in np.linspace(-1, 1, n):
            D = np.array([np.sin(t * 2.05), -np.cos(t * 2.05), .32 - .36 * abs(t) ** 1.5]); D /= np.linalg.norm(D); q = sv - o; r = np.linalg.norm(q, axis=1); m = (q @ D) / r > .985
            pts.append(o + D * ((np.percentile(r[m], 85) if m.any() else .1) + .0025)); no.append(D)
        s = np.array(pts)
        for _ in range(4): s[1:-1] = .5 * s[1:-1] + .25 * (s[2:] + s[:-2])
        i = np.arange(n - 1); return np.r_[s + [0, 0, .007], s - [0, 0, .007]], np.array(no + no), np.concatenate([np.stack([i, i + n, i + 1], 1), np.stack([i + 1, i + n, i + n + 1], 1)])
ATLAS = 512                                  # yeux, sourcils et cils dans une seule petite image
def visage(V, tete, sp):
    y = accessoire(V, tete, 'proxies/eyes_low-poly.pack'); s = accessoire(V, tete, f"proxies/eyebrows_{sp['sourcils']}.pack"); c = accessoire(V, tete, 'proxies/eyelashes_eyelashes01.pack')
    s['pos'] = s['pos'] + s['nor'] * .0004; im = Image.new('RGBA', (ATLAS, ATLAS), (0, 0, 0, 0)); L = []
    for k, (a, f, x, yy, w) in enumerate(((y, 'eyes_' + sp['yeux'], 0, 0, 256), (s, 'eyebrows_' + sp['sourcils'], 256, 0, 256), (c, 'eyelashes_eyelashes01', 0, 256, 256))):
        t = Image.open(TEX + f + '.png').convert('RGBA').resize((w, w), Image.LANCZOS)
        if k: z = np.asarray(t).copy(); z[..., :3] = 255; t = Image.fromarray(z)      # sourcils et cils : la couleur vient du jeu
        im.paste(t, (x, yy)); uv = a['uv'].copy(); uv[:, 0] = (x + uv[:, 0] * w) / ATLAS; uv[:, 1] = 1 - (yy + (1 - uv[:, 1]) * w) / ATLAS; L.append((a['pos'], a['nor'], uv, np.full(len(uv), k), a['tri']))
    o = np.cumsum([0] + [len(l[0]) for l in L]); g = [np.concatenate([l[i] for l in L]) for i in range(4)]; return dict(pos=g[0], nor=g[1], uv=g[2], sorte=g[3], tri=np.concatenate([l[4] + o[i] for i, l in enumerate(L)])), im

# ---------- Écriture ----------
def b64(a, t): return base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
qp = lambda p, m=2.: b64(np.round(np.clip(p / m, -1, 1) * 32767), '<i2')
qn = lambda n: b64(np.round(np.clip(n, -1, 1) * 127), 'i1')
q8 = lambda x: b64(np.round(np.clip(x, 0, 1) * 255), 'u1')
quv = lambda u: b64(np.round(np.clip(u, 0, 1) * 65535), '<u2')
def img(im, q): f = io.BytesIO(); im.save(f, 'WEBP', quality=q, method=6); return 'data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode()
def simplifie(pos, tri, att, poids, niveaux, fixe=None):
    with tempfile.TemporaryDirectory() as d:
        json.dump(dict(pos=pos.ravel().tolist(), tri=tri.ravel().tolist(), att=att.ravel().tolist(), poids=poids, niveaux=niveaux, fixe=None if fixe is None else fixe.astype(int).tolist()), open(d + '/a', 'w')); subprocess.run(['node', ICI + '/simplifier.mjs', d + '/a', d + '/b'], check=True); return [np.array(x['tri']).reshape(-1, 3) for x in json.load(open(d + '/b'))]
# Îlot du visage dans l'image de peau : agrandi (on regarde surtout le visage), le reste est réduit.
def ilot_tete():
    pere = np.arange(len(UV))
    def f(i):
        while pere[i] != i: pere[i] = pere[pere[i]]; i = pere[i]
        return i
    for a, b, c, d in FU:
        for z in (b, c, d): pere[f(z)] = f(a)
    r = np.array([f(i) for i in range(len(UV))]); V = B['positions'].reshape(-1, 3); nez = np.argmax(np.where((V[:NV, 1] > 6.3) & (np.abs(V[:NV, 0]) < .05), V[:NV, 2], -9)); u = FU[np.where((F == nez).any(1))[0][0]][0]
    m = r == r[u]; return m, UV[m].min(0) - .004, UV[m].max(0) + .004
TETE_UV, LO, HI = ilot_tete(); PW, PH = 1024, 768      # image finale : corps à gauche (512 × 512), tête à droite (512 × 768)
def uv_final(uv):
    t = ((uv >= LO) & (uv <= HI)).all(1); o = np.empty_like(uv)
    o[:, 0] = np.where(t, (514 + (uv[:, 0] - LO[0]) / (HI[0] - LO[0]) * 508) / PW, uv[:, 0] * 512 / PW); o[:, 1] = np.where(t, 1 - (2 + (HI[1] - uv[:, 1]) / (HI[1] - LO[1]) * 764) / PH, 1 - (1 - uv[:, 1]) * 512 / PH); return o
def image_peau(nom, uv, tri):
    im = Image.open(TEX + f'skin_{nom}.jpg').convert('RGB'); Z = im.size[0]; mk = Image.new('L', im.size, 0); d = ImageDraw.Draw(mk); p = uv * [Z, -Z] + [0, Z]
    for t in tri: d.polygon([tuple(p[i]) for i in t], fill=255, outline=255)
    m = np.asarray(mk.filter(ImageFilter.MaxFilter(9))) > 0; a = np.asarray(im).astype(np.float32); ref = np.median((a[m] / 255) ** 2.2, 0)
    im = Image.fromarray(np.where(m[..., None], a, ref ** (1 / 2.2) * 255).astype(np.uint8))      # seule la peau visible est gardée
    o = Image.new('RGB', (PW, PH), tuple(int(x) for x in ref ** (1 / 2.2) * 255)); o.paste(im.resize((512, 512), Image.LANCZOS), (0, 0))
    o.paste(im.crop((int(LO[0] * Z), int((1 - HI[1]) * Z), int(HI[0] * Z), int((1 - LO[1]) * Z))).resize((508, 764), Image.LANCZOS), (514, 2)); return o, ref
def image_cheveux(nom):
    z = np.asarray(Image.open(TEX + f'hair_{nom}.png').convert('RGBA').resize((512, 512), Image.LANCZOS)).astype(np.float32); g = z[..., :3].mean(2); g = np.clip(g / np.median(g[z[..., 3] > 200]) * 128, 0, 255); z[..., :3] = g[..., None]; return Image.fromarray(z.astype(np.uint8))

# ---------- Le public : les mêmes corps, très allégés, bras le long du corps, couleurs par point ----------
def Rx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def Ry(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def Rz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def coude(a, c, l1, l2, pole):               # articulation du milieu d'un membre (genou, coude), pliée du côté « pole »
    d = c - a; D = min(np.linalg.norm(d), (l1 + l2) * .998); d = d / np.linalg.norm(d); x = (l1 * l1 - l2 * l2 + D * D) / (2 * D); p = pole - d * (pole @ d); return a + d * x + p / np.linalg.norm(p) * np.sqrt(max(0, l1 * l1 - x * x)), a + d * D
def attitude(q, n, w, H, Rb, Rt, Rh, chevilles, poignets, genou, coudes, Rf):   # personnage immobile (bateaux) : bassin, buste, tête, chevilles, poignets
    H = np.array(H, float); X = {}; h0 = np.array([0, .87, 0]); X['hips'] = (Rb, h0, H); X['torso'] = (Rt, h0, H); X['head'] = (Rh, np.array([0, 1.40, -.01]), H + Rt @ (np.array([0, 1.40, -.01]) - h0))
    for i, S in enumerate((1, -1)):
        a0, k0, f0 = np.array([.105 * S, .87, 0]), np.array([.105 * S, .44, 0]), np.array([.105 * S, 0, 0]); a = H + Rb @ (a0 - h0); k, f = coude(a, np.array(chevilles[i], float), .43, .44, np.array(genou, float))
        X[f'thigh{S}'] = (rot(k0 - a0, k - a), a0, a); X[f'shin{S}'] = (rot(f0 - k0, f - k), k0, k); X[f'foot{S}'] = (Rf, f0, f)
        d = np.array([S * np.sin(ANG), -np.cos(ANG), 0]); s0 = np.array([.15 * S, 1.29, 0]); e0 = s0 + d * .27; p0 = e0 + d * .23; s = H + Rt @ (s0 - h0); e, p = coude(s, np.array(poignets[i], float), .27, .23, np.array(coudes[i], float))
        X[f'upper{S}'] = (rot(d, e - s), s0, s); X[f'fore{S}'] = (rot(d, p - e), e0, e); X[f'hand{S}'] = (rot(d, p - e), p0, p)
    Q = np.zeros_like(q); N = np.zeros_like(n)
    for b, (R, o, t) in X.items(): Q += w[:, [ID[b]]] * ((q - o) @ R.T + t); N += w[:, [ID[b]]] * (n @ R.T)
    return Q, N, X['head']
I3 = np.eye(3)
POSES = {   # pieds sur le pont (debout) ou fesses sur le siège (assis) à y = 0 ; ils regardent vers +z
    'pilote': dict(H=(0, .89, 0), Rb=I3, Rt=Rx(.06), Rh=Rx(-.02), chevilles=((.13, .023, .02), (-.13, .023, -.03)), poignets=((.17, 1.04, .33), (-.17, 1.04, .33)), genou=(0, 0, 1), coudes=((.5, -1, -.4), (-.5, -1, -.4)), Rf=I3),
    'assis': dict(H=(0, .10, 0), Rb=Rx(-.12), Rt=Rx(-.05), Rh=Rx(.02), chevilles=((.12, -.40, .40), (-.13, -.40, .36)), poignets=((.14, .22, .30), (-.13, .21, .27)), genou=(0, 1, .6), coudes=((.8, -1, -.6), (-.8, -1, -.6)), Rf=I3),
    'skieur': dict(H=(-.10, .84, -.05), Rb=Rz(.16) @ Ry(.40), Rt=Rz(.24) @ Ry(.55), Rh=Rz(.05) @ Ry(1.15), chevilles=((.30, .083, 0), (-.30, .083, 0)), poignets=((.24, 1.02, .07), (.20, 1.02, -.03)), genou=(0, 0, 1), coudes=((0, -1, .3), (0, -1, -.3)), Rf=I3)}
def spectateur(sp, g, V, tete, P, pose=None):
    q, n, w, uv, so = g['pos'].copy(), g['nor'].copy(), g['w'], g['uv'], g['sorte']; q[g['peau0']:] = g['mix'](P); n[g['peau0']:] = g['mix'](normals(P, TRI))
    bras = np.zeros(len(q)); T = (I3, np.zeros(3), np.zeros(3))
    tri = g['tri']; nb0 = 1100
    if pose:                                 # vus de plus près que le public : tee-shirt un peu décollé à la taille, sans le short caché dessous (il ressortait), bords gardés nets (v2-51)
        y0 = g['pos'][:, 1]; q += n * (.006 * (so == 1) * (g['arm'] <= 0) * np.clip((1.06 - y0) / .06, 0, 1))[:, None]
        tri = tri[~((so[tri] == 2) & (y0[tri] > .962)).all(1)]; nb0 = 2300; q, n, T = attitude(q, n, w, **POSES[pose])
    else:
     for S in (1, -1):                       # bras baissés (27° -> 7°), coude un peu plié vers l'avant
        k = w[:, [ID[f'{o}{S}'] for o in ('upper', 'fore', 'hand')]].sum(1); a = -S * .33 * k; c, s = np.cos(a), np.sin(a); d = q - [.15 * S, 1.29, 0]
        q[:, 0] = .15 * S + c * d[:, 0] - s * d[:, 1]; q[:, 1] = 1.29 + s * d[:, 0] + c * d[:, 1]; n[:, 0], n[:, 1] = c * n[:, 0] - s * n[:, 1], s * n[:, 0] + c * n[:, 1]
        k2 = w[:, [ID[f'{o}{S}'] for o in ('fore', 'hand')]].sum(1); q[:, 2] += k2 * np.clip(1.03 - q[:, 1], 0, 1) * .45; bras += S * k
    im = np.asarray(Image.open(TEX + f"skin_{sp['peau']}.jpg").convert('L').filter(ImageFilter.GaussianBlur(5))).astype(float) / 255; Z = len(im)
    lum = im[np.clip(((1 - uv[:, 1]) * Z).astype(int), 0, Z - 1), np.clip((uv[:, 0] * Z).astype(int), 0, Z - 1)] ** 2.2; lum = np.where(so == 0, np.clip(lum / np.median(lum[so == 0]), .25, 1.3), 1) * g['ao']
    v, _ = visage(V, tete, sp); h = accessoire(V, tete, f"proxies/hair_{sp['cheveux']}.pack"); parts = [(q, n, so.astype(float), bras, lum, tri)]
    m = v['sorte'] == 0; vt = v['tri'][m[v['tri']].all(1)]; parts.append((v['pos'] + HC, v['nor'], np.full(len(m), 4.), np.zeros(len(m)), np.ones(len(m)), vt))
    parts.append((h['pos'] + HC, h['nor'], np.full(len(h['pos']), 3.), np.zeros(len(h['pos'])), np.ones(len(h['pos'])), h['tri']))
    parts[1:] = [((p - T[1]) @ T[0].T + T[2], m @ T[0].T, *x) for p, m, *x in parts[1:]]      # yeux et cheveux suivent la tête
    out = [[], [], [], [], [], []]; o = 0
    for (p, nn, pa, br, lu, tr), nb, er in zip(parts, (nb0, 24, 200), (.05, .2, .2)):
        tr = simplifie(p, tr, np.c_[nn, pa == 0, lu], [.3, .3, .3, 2, .5], [dict(triangles=min(nb, len(tr)), erreur=er)], g['bord'] if pose and nb == nb0 else None)[0]; use = np.unique(tr); re = np.full(len(p), -1); re[use] = np.arange(len(use)) + o; o += len(use)
        for l, x in zip(out, (p[use], nn[use], pa[use], br[use], lu[use], re[tr])): l.append(x)
    p, nn, pa, br, lu, tr = [np.concatenate(x) for x in out]; print('public', len(p), 'points', len(tr), 'triangles')
    return dict(pos=qp(p), nor=qn(nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)), sorte=b64(pa, 'u1'), bras=b64(np.round(br * 127), 'i1'), lum=q8(lu / 1.3), tri=b64(tr, '<u2'))

HOMME = ({'averagemuscle': .5, 'maxmuscle': .5}, {'averageweight': .8, 'minweight': .2}); FEMME = ({'averagemuscle': .75, 'maxmuscle': .25}, {'averageweight': .75, 'minweight': .25})
def sourire(x, r='caucasian'): return {f'expression/units/{r}/mouth-corner-puller': x}
# Allures : base (corps entier) ou variante (même corps, autre tête). « enfant » : part du modèle de 12 ans dans le modèle adulte.
MODELES = {
    'g': dict(morph=mac('male', {'caucasian': 1}, *HOMME, .33, plus=sourire(.45)), peau='young_caucasian_male', sourcils='eyebrow001', cheveux='short02', yeux='brownlight', tete=.0965, lisse=8),
    'f': dict(morph=mac('female', {'caucasian': 1}, *FEMME, .30, plus=sourire(.4)), peau='young_caucasian_female', sourcils='eyebrow010', cheveux='ponytail01', yeux='darkbrown', tete=.0955, lisse=16),
    'tom': dict(base='g', morph=mac('male', {'caucasian': 1}, *HOMME, 0, plus={**sourire(.7), 'chin/chin-width-incr': .5, 'chin/chin-prominent-incr': .4}), peau='young_caucasian_male2', sourcils='eyebrow001', cheveux='short02', yeux='green', tete=.0965),
    'leo': dict(base='g', morph=mac('male', {'caucasian': .45, 'asian': .55}, *HOMME, .1, plus=sourire(.6)), peau='young_asian_male', sourcils='eyebrow001', cheveux='short04', yeux='darkbrown', tete=.0965),
    'max': dict(base='g', morph=mac('male', {'african': .7, 'caucasian': .3}, *HOMME, 0, plus=sourire(.3)), peau='young_african_male', sourcils='eyebrow001', cheveux='short01', yeux='darkbrown', tete=.0965),
    'nina': dict(base='f', morph=mac('female', {'caucasian': 1}, *FEMME, 0, plus=sourire(.6)), peau='young_caucasian_female', sourcils='eyebrow010', cheveux='ponytail01', yeux='blue', tete=.0955),
}
if __name__ == '__main__':
    out = dict(corps={}, tetes={}, cheveux={}, peaux={}, public=[], bateau={}); bases = {}; meches = {}
    for k, sp in MODELES.items():
        V = morph(sp['morph']); P, tete = posed(V, sp['tete'])
        if 'base' in sp:                     # variante : seuls la tête et le haut du cou changent
            Pg = bases[sp['base']]['P']; m = np.clip((W[:, ID['head']] - .3) / .6, 0, 1)[:, None]; P = Pg + m * m * (3 - 2 * m) * (P - Pg)
        else: bases[k] = dict(P=P)
        t = out['tetes'][k] = dict(corps=sp.get('base', k), cheveux=sp['cheveux'], peau=sp['peau'])
        for tenue, combi in (('', False), ('c', True)):
            b = sp.get('base', k) + tenue
            if 'base' not in sp:
                g = corps(P, combi, sp['lisse']); uv = uv_final(g['uv'])
                att = np.c_[g['nor'], uv * 4, g['ao'][:, None], (g['sorte'] == 0)[:, None]]
                hd = simplifie(g['pos'], g['tri'], att, [.5, .5, .5, 1, 1, .4, 2], [dict(triangles=12500, erreur=.003), dict(triangles=3600, erreur=.02)], g['bord'])
                use = np.unique(np.concatenate([x.ravel() for x in hd])); re = np.full(len(uv), -1); re[use] = np.arange(len(use)); bases[k][tenue] = (g, use)
                o4 = np.argsort(-g['w'], 1)[:, :4]; w4 = np.take_along_axis(g['w'], o4, 1); w4 /= w4.sum(1, keepdims=True)
                out['corps'][b] = dict(n=len(use), pos=qp(g['pos'][use]), nor=qn(g['nor'][use]), uv=quv(uv[use]), os=b64(o4[use], 'u1'), poids=q8(w4[use]), bras=q8(g['arm'][use]), cou=q8((g['cou'][use] - 1.2) / .15), sorte=b64(g['sorte'][use], 'u1'), ao=q8(g['ao'][use]), tri=b64(re[hd[0]], '<u2'), tri2=b64(re[hd[1]], '<u2'), debutPeau=int((use < g['peau0']).sum()))
                print(b, len(use), 'points', len(hd[0]), 'puis', len(hd[1]), 'triangles')
            elif not combi:                  # mêmes points et triangles que la base : on garde seulement les nouvelles positions de la peau
                g, use = bases[sp['base']][tenue]; if_ = use[use >= g['peau0']] - g['peau0']; N = normals(P, TRI); t['pos' + tenue] = qp(g['mix'](P)[if_]); n = g['mix'](N)[if_]; t['nor' + tenue] = qn(n / np.linalg.norm(n, axis=1, keepdims=True))
        g = bases[sp.get('base', k)][''][0]
        if sp['peau'] not in out['peaux']: im, ref = image_peau(sp['peau'], g['uv'], np.concatenate([g['tri'][(g['tri'] >= g['peau0']).all(1)]])); out['peaux'][sp['peau']] = dict(img=img(im, 82), ref=[round(float(x), 4) for x in ref])
        v, im = visage(V, tete, sp); t['visage'] = dict(pos=qp(v['pos'], .25), uv=quv(v['uv']), sorte=b64(v['sorte'], 'u1'), tri=b64(v['tri'], '<u2'), img=img(im, 84))
        C = Casque(bases[sp.get('base', k)]['P'])
        if 'base' not in sp: p, n, te, tr = C.maille(); jp, jn, jt = C.jugulaire(P); t['casque'] = dict(pos=qp(np.r_[p, jp], .25), teinte=q8(np.r_[te, np.full(len(jp), 2)] / 2), tri=b64(np.r_[tr, jt + len(p)], '<u2'))
        h = accessoire(V, tete, f"proxies/hair_{sp['cheveux']}.pack"); q = h['pos'] - C0; r = np.linalg.norm(q, axis=1); D = q / r[:, None]; lim = C.rayon(D) + .002
        cache = (h['pos'][:, 1] > C.bord(np.arctan2(D[:, 0], D[:, 2])) - .006) & (r > lim)      # sous le casque, les cheveux sont aplatis
        st = out['cheveux'].setdefault(sp['cheveux'], {})
        if not st:                           # une fois par coiffure : image, triangles (allégés)
            tr = simplifie(h['pos'], h['tri'], np.c_[h['uv'] * 2, h['nor'] * .3], [1, 1, 1, 1, 1], [dict(triangles=min(2600, len(h['tri'])), erreur=.004)])[0]; use = np.unique(tr); re = np.full(len(h['pos']), -1); re[use] = np.arange(len(use))
            st.update(uv=quv(h['uv'][use]), tri=b64(re[tr], '<u2'), img=img(image_cheveux(sp['cheveux']), 66)); meches[sp['cheveux']] = use
        use = meches[sp['cheveux']]; t['meches'] = dict(pos=qp(h['pos'][use], .5), pos2=qp((np.where(cache[:, None], D * lim[:, None], q) + C0)[use], .5))
        print(k, 'cheveux', len(use), 'points')
        if k in ('tom', 'nina'): 
            out['public'].append(spectateur(sp, g, V, tete, P))
            for nom, pose in ((('pilote', 'pilote'), ('homme', 'assis'), ('skieur', 'skieur')) if k == 'tom' else (('femme', 'assis'),)): out['bateau'][nom] = spectateur(sp, g, V, tete, P, pose)
    json.dump(out, open(SORTIE, 'w'), separators=(',', ':')); print({k: len(json.dumps(v)) // 1024 for k, v in out.items()}, 'Ko', os.path.getsize(SORTIE) // 1024, 'Ko au total')
