"""I muri delle stagioni: python stagioni.py <cartella img>. Per ogni stagione: s- il muro finito, f- solo il colore e r- solo la luce dei mattoni (nel menu la luce sta sopra le scritte),
d- le decorazioni dello schermo (edera, foglie, ombre, neve), o- quelle appoggiate sui riquadri. Il muro viola (notte) nasce da m-muro e m-rilievo di strumenti/menu."""
import sys, numpy as np, cv2
from PIL import Image
OUT = sys.argv[1]; g = lambda a, s, t=None: cv2.GaussianBlur(np.asarray(a, np.float32), (0, 0), sigmaX=s, sigmaY=t or s)
li = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def esa(h): return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32)
def muro(nome, base, base2, malta, seme=4, extra=None, luce=1.):
    R = np.random.default_rng(seme); bw, bh, c, r = 156, 66, 4, 8; W, H = bw * c, bh * r
    def per(a, s): return g(np.tile(a, (3, 3)), s)[H:2 * H, W:2 * W]
    def n(s): a = per(R.random((H, W)), s); return np.clip((a - a.mean()) / (a.std() * 3.2) * .5 + .5, 0, 1)
    fin, med, gra, lar, me2 = n(.9), n(3.2), n(9), n(60), n(4); yy, xx = np.mgrid[:H, :W].astype(np.float32); sx, sy = (med - .5) * 7 + (gra - .5) * 5, (me2 - .5) * 6
    riga = np.floor((yy + sy) / bh); fx = xx + sx + np.where(riga % 2 == 1, bw / 2, 0); colo = np.floor(fx / bw) % c; u, v = np.mod(fx, bw), np.mod(yy + sy, bh); d = np.minimum.reduce([u, bw - u, v, bh - v]); corpo = li(d, 2.6, 8.5); q, q2 = R.random((r + 2, c)), R.random((r + 2, c)); k = (riga.astype(int) % r, colo.astype(int)); tono, t2 = q[k], q2[k]
    alt = corpo * (.78 + .22 * t2) * 9 + (gra - .5) * 2.6 * corpo + (med - .5) * 2.4 + (fin - .5) * 1.2 - li(n(2.2), .8, .9) * corpo * 3.5
    col = esa(malta) + (esa(base) * (1 - t2[..., None]) + esa(base2) * t2[..., None] - esa(malta)) * corpo[..., None]; col = col * (.8 + .4 * tono[..., None] * corpo[..., None] + .1 * (1 - corpo[..., None])) * (.93 + .14 * med[..., None]); neve = None
    if extra: col, alt, neve = extra(col, alt, dict(u=u, v=v, d=d, corpo=corpo, n=n, bw=bw, bh=bh, R=R, t2=t2))
    big = np.pad(alt, 8, mode='wrap').astype(np.float32); gx, gy = (cv2.Sobel(big, cv2.CV_32F, *a, ksize=3)[8:-8, 8:-8] / 8 for a in ((1, 0), (0, 1))); L = 1 + np.clip((gx * .55 + gy * .8) * .5, -.55, .42); occ = per(corpo, 5); om = .66 + .34 * np.clip(corpo * .6 + occ * .5, 0, 1); L *= (om if neve is None else om + (1 - om) * neve) * (.94 + .12 * lar) * luce
    Image.fromarray((col * L[..., None]).clip(0, 255).astype(np.uint8)).save(f'{OUT}/s-{nome}.webp', quality=58, method=6); Image.fromarray(col.clip(0, 255).astype(np.uint8)).save(f'{OUT}/f-{nome}.webp', quality=50, method=6)
    sc, ch = np.clip(1 - L, 0, 1), np.clip(L - 1, 0, 1); A = np.where(sc > ch, sc * .92, ch * .42); rgb = np.where((sc > ch)[..., None], np.array([10, 8, 13]), np.array([255, 250, 240])); Image.fromarray(np.dstack([rgb, g(A, .6) * 255]).clip(0, 255).astype(np.uint8), 'RGBA').resize((int(W * .7), int(H * .7)), Image.LANCZOS).save(f'{OUT}/r-{nome}.webp', quality=40, alpha_quality=36, method=6)
def muschio(col, alt, e): # verde nelle fughe, di piu' in basso al mattone
    m = li(e['n'](7) + (1 - e['corpo']) * .42 - .12 * li(e['v'], 20, 50), .62, .86); verde = np.array([104, 142, 62], np.float32) * (.6 + .8 * e['n'](1.4)[..., None]); return col * (1 - .88 * m[..., None]) + verde * .88 * m[..., None], alt + m * 3 * (.5 + e['n'](1.5)), None
def bagnato(col, alt, e): m = li(e['n'](34), .45, .7); return col * (1 - .3 * m[..., None]), alt, None
def neve(col, alt, e): # si posa sul bordo alto di ogni mattone e riempie le fughe
    s = 1 - li(e['v'] - 1 - 15 * e['t2'] * (.4 + e['n'](9)) - 5 * e['n'](3), 0, 6); s = np.maximum(s, (1 - e['corpo']) * li(e['n'](8), .3, .6) * .92); s = np.maximum(s, li(e['n'](1.1), .86, .95) * .6); bianco = np.array([232, 240, 250], np.float32) * (.93 + .1 * e['n'](3)[..., None]); return col * (1 - s[..., None]) + bianco * s[..., None], alt * (1 - s) + s * (11 + 4 * e['n'](6)), s
muro('primavera', '9C6A58', 'B08468', '8A7F70', 4, muschio, 1.0); muro('estate', 'C0623A', 'D68A52', 'D9BE94', 5, None, 1.05); muro('autunno', '6E3F2C', '8A5636', '4A3A30', 6, bagnato, .95); muro('inverno', '56647C', '6F7C92', '8B97A8', 7, neve, 1.0); m = Image.open(f'{OUT}/m-muro.webp').convert('RGBA'); m.alpha_composite(Image.open(f'{OUT}/m-rilievo.webp').convert('RGBA').resize(m.size, Image.LANCZOS)); m.convert('RGB').save(f'{OUT}/s-notte.webp', quality=60, method=6)
# --- foglie, edera e fiori, disegnati grandi e con ombra
class Tela:
    def __init__(s, W, H): s.W, s.H = W, H; s.c = np.zeros((H, W, 3), np.float32); s.a = np.zeros((H, W), np.float32)
    def mano(s, c, a): a = np.clip(a, 0, 1); n = a + s.a * (1 - a); m = n > 1e-4; s.c[m] = ((np.broadcast_to(c, s.c.shape) * a[..., None] + s.c * (s.a * (1 - a))[..., None]) / np.maximum(n, 1e-4)[..., None])[m]; s.a = n
    def poli(s, p): m = np.zeros((s.H, s.W), np.float32); cv2.fillPoly(m, [np.int32(np.array(p) * 8)], 1., cv2.LINE_AA, 3); return m
    def salva(s, nome, q=74, k=1.): im = Image.fromarray(np.dstack([s.c, s.a * 255]).clip(0, 255).astype(np.uint8), 'RGBA'); im.resize((int(s.W * k), int(s.H * k)), Image.LANCZOS).save(f'{OUT}/{nome}.webp', quality=q, alpha_quality=60, method=6)
def sagoma(tipo, n=90):
    t = np.linspace(-np.pi, np.pi, n)
    if tipo == 'acero': punte = [(0, 1.), (.72, .86), (-.72, .86), (1.55, .62), (-1.55, .62), (2.4, .4), (-2.4, .4)]; r = .3 + sum(f * np.exp(-(np.abs(np.angle(np.exp(1j * (t - a)))) / .17) ** 1.25) for a, f in punte) * .8 + .035 * np.sign(np.sin(t * 23)) * (np.abs(t) < 2.6)
    elif tipo == 'edera': punte = [(0, .95), (1.05, .62), (-1.05, .62), (2.2, .42), (-2.2, .42)]; r = .36 + sum(f * np.exp(-(np.angle(np.exp(1j * (t - a))) / .42) ** 2) for a, f in punte) * .62
    elif tipo == 'petalo': r = .5 + .5 * np.cos(t / 2) ** 2
    else: return np.stack([np.sin(t) * .42 * (1 - .25 * np.cos(t)), -np.cos(t) * 1.], 1) * np.array([1, 1])
    return np.stack([np.sin(t) * r, -np.cos(t) * r], 1)
def foglia(T, x, y, k, ang, tipo, col, R):
    p = sagoma(tipo) * k; c, s = np.cos(ang), np.sin(ang); p = p @ np.array([[c, s], [-s, c]]) + (x, y); b = int(k * 1.6 + 16); x0, x1, y0, y1 = max(0, int(x - b)), min(T.W, int(x + b)), max(0, int(y - b)), min(T.H, int(y + b))
    if x1 - x0 < 4 or y1 - y0 < 4: return
    S = Tela(x1 - x0, y1 - y0); q = p - (x0, y0); m = S.poli(q); om = g(np.roll(m, (int(k * .13) + 2, int(k * .08) + 1), (0, 1)), k * .07 + 1); S.mano(np.zeros(3), om * .5); yy, xx = np.mgrid[:S.H, :S.W].astype(np.float32); lu = 1 + np.clip(((xx - (x - x0)) * -.5 + (yy - (y - y0)) * -.8) / k, -1, 1) * .2; gr = g(R.random((S.H, S.W)), 1.6); gr = (gr - gr.mean()) / (gr.std() + 1e-6) * .05; bor = m - g(m, 1.6); S.mano((col * (lu + gr + bor * .25)[..., None]).clip(0, 255), m)
    ve = np.zeros((S.H, S.W), np.float32); ce = np.array([x - x0, y - y0]); rot = lambda a, f: ce + k * f * np.array([np.sin(a + ang), -np.cos(a + ang)])
    for a, f in {'acero': [(0, 1.05), (.72, .85), (-.72, .85), (1.55, .6), (-1.55, .6)], 'edera': [(0, .95), (1.05, .62), (-1.05, .62)], 'petalo': [], 'ovale': [(0, .92), (.5, .5), (-.5, .5), (2.6, .5), (-2.6, .5)]}[tipo]: cv2.line(ve, tuple(np.int32(rot(np.pi, .25) * 8)), tuple(np.int32(rot(a, f) * 8)), 1., max(1, int(k * .035)), cv2.LINE_AA, 3)
    if tipo != 'petalo': cv2.line(ve, tuple(np.int32(ce * 8)), tuple(np.int32(rot(np.pi + .12, 1.25 if tipo == 'acero' else .8) * 8)), 1., max(1, int(k * .06)), cv2.LINE_AA, 3)
    S.mano((col * .55 if tipo != 'edera' else col * .6 + 70), ve * .75)
    a = S.a; A = T.a[y0:y1, x0:x1]; C = T.c[y0:y1, x0:x1]; n_ = a + A * (1 - a); z = n_ > 1e-4; C[z] = ((S.c * a[..., None] + C * (A * (1 - a))[..., None]) / np.maximum(n_, 1e-4)[..., None])[z]; T.a[y0:y1, x0:x1] = n_
def fiore(T, x, y, k, col, R):
    a0 = R.uniform(0, 6)
    for i in range(5): a = a0 + i * 2 * np.pi / 5; foglia(T, x + np.sin(a) * k * .55, y - np.cos(a) * k * .55, k * .58, a, 'petalo', col * R.uniform(.93, 1.05), R)
    foglia(T, x, y, k * .24, 0, 'petalo', esa('F2BD2C'), R)
def ramo(T, p, R, foglie, col, verso=1): # edera: un ramo che pende con le foglie ai lati
    q = [np.array(p, np.float32)]; a = np.pi / 2
    for _ in range(foglie * 5): a += R.normal(0, .12) + (np.pi / 2 - a) * .04; q.append(q[-1] + 9 * np.array([np.cos(a), np.sin(a)]))
    m = np.zeros((T.H, T.W), np.float32); cv2.polylines(m, [np.int32(np.array(q) * 8)], False, 1., 5, cv2.LINE_AA, 3); T.mano(np.zeros(3), g(np.roll(m, (6, 3), (0, 1)), 3) * .5); T.mano(esa('4E3B28'), m)
    for i in range(2, len(q), 4): l = 1 if (i // 4) % 2 else -1; foglia(T, *(q[i] + (l * R.uniform(12, 24), R.uniform(-5, 9))), R.uniform(19, 32) * (1 - .35 * i / len(q)), np.pi - l * R.uniform(.5, 1.2), 'edera', col * R.uniform(.75, 1.2), R)
W, H = 780, 1688
R = np.random.default_rng(3); T = Tela(W, H)
for x, n in ((18, 13), (70, 7), (742, 16), (690, 8), (640, 4), (770, 9)): ramo(T, (x, -14), R, n, esa(R.choice(['5E8C3A', '6FA045', '4C7A34'])))
for x, y in ((40, 210), (735, 300), (96, 90), (700, 120), (752, 520), (20, 420)): fiore(T, x, y, R.uniform(17, 25), esa(R.choice(['F7D5E2', 'FFB3CC', 'FFFFFF'])), R)
for _ in range(34): foglia(T, R.uniform(0, W), R.uniform(0, H), R.uniform(6, 11), R.uniform(0, 6), 'petalo', esa(R.choice(['FFC4D8', 'FFE3EC', 'FFFFFF'])), R)
T.salva('d-primavera')
T = Tela(W, H) # estate: ombra di foglie di palma e luce calda
m = np.zeros((H, W), np.float32)
for cx, cy, a0 in ((-60, -40, .75), (860, 560, 2.5), (-90, 1180, .2)):
    for i in range(7):
        a = a0 + (i - 3) * .3; L = R.uniform(430, 600); pt = [np.array([cx + np.cos(a) * L * t, cy + np.sin(a) * L * t + 150 * t * t]) for t in np.linspace(0, 1, 26)]; cv2.polylines(m, [np.int32(np.array(pt) * 8)], False, 1., 6, cv2.LINE_AA, 3)
        for j in range(3, 26):
            di = pt[j] - pt[j - 1]; an = np.arctan2(di[1], di[0]); l = 120 * np.sin(np.pi * j / 27) + 14
            for s in (-1, 1): e = pt[j] + l * np.array([np.cos(an + s * .8), np.sin(an + s * .8)]); nn = np.array([-np.sin(an + s * .8), np.cos(an + s * .8)]) * 6; cv2.fillPoly(m, [np.int32(np.array([pt[j] - nn, e, pt[j] + nn]) * 8)], 1., cv2.LINE_AA, 3)
T.mano(esa('3A1E22'), g(m, 5) * .5); yy, xx = np.mgrid[:H, :W].astype(np.float32); T.mano(esa('FFD98A'), np.exp(-(np.hypot(xx - 700, yy - 40) / 520) ** 2) * .32 * (1 - g(m, 5) * .8)); T.salva('d-estate', 40, .4)
T = Tela(W, H); K = ['D9591E', 'F2A12C', 'B8341F', 'E8C23A', '9C4A1E', 'F2762B']
for _ in range(64): foglia(T, R.choice([R.uniform(-10, 90), R.uniform(W - 90, W + 10), R.uniform(0, W)], p=[.38, .38, .24]), R.uniform(0, H), R.uniform(15, 38), R.uniform(0, 6.28), R.choice(['acero', 'ovale'], p=[.62, .38]), esa(R.choice(K)) * R.uniform(.85, 1.1), R)
T.salva('d-autunno')
T = Tela(W, H)
f = np.zeros((H, W), np.float32)
for _ in range(330): r_ = float(np.clip(R.lognormal(.7, .6), .8, 7)); cv2.circle(f, (int(R.uniform(0, W) * 8), int(R.uniform(0, H) * 8)), int(r_ * 8), float(R.uniform(.45, .95)), -1, cv2.LINE_AA, 3)
T.mano(esa('FFFFFF'), g(f, .9)); T.salva('d-inverno')
# --- decorazioni dei riquadri
T = Tela(300, 230); R = np.random.default_rng(12)
for x, y, k, a in ((120, 60, 34, 2.4), (160, 90, 40, 3.3), (205, 62, 36, 4.0), (235, 110, 32, 3.0), (90, 92, 28, 2.2), (255, 160, 26, 3.2)): foglia(T, x, y, k, a, 'edera', esa('5E8C3A') * R.uniform(.8, 1.2), R)
fiore(T, 178, 70, 27, esa('FFB3CC'), R); fiore(T, 232, 128, 22, esa('FFFFFF'), R); fiore(T, 126, 84, 18, esa('F7D5E2'), R); T.salva('o-primavera')
T = Tela(300, 230)
for x, y, k, a, t, c in ((190, 92, 58, .5, 'acero', 'F2762B'), (118, 84, 40, -.7, 'ovale', 'E8C23A'), (238, 150, 42, 2.1, 'acero', 'B8341F')): foglia(T, x, y, k, a, t, esa(c), R)
T.salva('o-autunno')
NW, NH = 900, 120; yy, xx = np.mgrid[:NH, :NW].astype(np.float32); R = np.random.default_rng(5); o = lambda s: (lambda a: (a - a.mean()) / (a.std() + 1e-6))(g(np.tile(R.random(NW), 3)[None], s, .01)[0, NW:2 * NW]); su = 26 + o(40) * 6 + o(11) * 2; gi = 62 + o(30) * 7 + o(9) * 5; gh = np.zeros(NW) # neve sul bordo, con qualche ghiacciolo
for x in R.uniform(20, NW - 20, 13): gh = np.maximum(gh, R.uniform(12, 46) * np.clip(1 - np.abs(np.arange(NW) - x) / R.uniform(4, 8), 0, 1) ** .8)
nv = li(yy - su, -1.5, 1.5) * li(gi - yy, -1.5, 2); ic = li(gi + gh - yy, -1, 2) * li(yy - gi + 6, 0, 3) * (gh > 1); h = np.clip((yy - su) / (gi - su), 0, 1); c = esa('FFFFFF') * (1 - h[..., None] ** 2 * .2) - np.array([26, 14, 0]) * h[..., None] ** 2; gr = g(R.random((NH, NW)), 1.2); c = c * (1 + ((gr - .5) * .35)[..., None]); T = Tela(NW, NH); T.mano(np.zeros(3), g(np.roll(np.maximum(nv, ic), 7, 0), 5) * .45); T.mano(np.array([190, 220, 245.]) * (.85 + .3 * li(np.sin(xx * .9), 0, 1))[..., None], ic * .85); T.mano(c.clip(0, 255), nv); T.salva('o-inverno')
print('ok')
