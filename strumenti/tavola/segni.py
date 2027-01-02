"""I segni degli slide sotto la tavola (img/segni-1..4.webp): python segni.py <cartella img>
Presi da una tavola vera consumata: ogni slide lascia un segno suo, staccato dagli altri, storto e spesso un po' curvo. Chiazze di tratti, solchi singoli, schegge, bordi mangiati, punte a legno nudo.
I quattro gradi sono la stessa tavola che va avanti: il grado dopo tiene i segni di prima e ne aggiunge."""
import sys, numpy as np, cv2
from PIL import Image
D = sys.argv[1]; L, A = 514, 1942; yy, xx = np.mgrid[:A, :L].astype(np.float32); R = np.random.default_rng(23)
forma = np.asarray(Image.open(f'{D}/tavola.webp').convert('RGBA').resize((L, A)))[..., 3].astype(np.float32) / 255
li = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1))
def rumore(sx, sy, h=2048, w=2048):
    m = int(3 * max(sx, sy)) + 2; n = cv2.GaussianBlur(np.pad(R.random((h, w)).astype(np.float32), m, mode='wrap'), (0, 0), sx, sigmaY=sy)[m:-m, m:-m] # i bordi si congiungono
    q = np.sort(n[::4, ::4].ravel()); return np.interp(n, q, np.linspace(0, 1, q.size)).astype(np.float32)
TRATTI, CHIAZZE, FINE = rumore(34, 1.1), rumore(26, 9), rumore(7, 1.3)
pesca = lambda N, u, v, o: cv2.remap(N, ((u + o[0]) % 2047).astype(np.float32), ((v + o[1]) % 2047).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
def chiazza(cx, cy, g, lung, larg, curva, pieno):
    """uno slide: una fascia di tratti paralleli lungo la direzione della strisciata, rotta e piu' rada alle estremita'"""
    a = np.deg2rad(g); dx, dy = xx - cx, yy - cy; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a) - curva * u * u / lung; o = R.random(2) * 2000
    dentro = 1 - np.maximum((np.abs(u) / (lung / 2)) ** 2.2, np.abs(v) / (larg / 2) * 1.0); t = pesca(TRATTI, u, v, o) * .62 + pesca(CHIAZZE, u, v, o[::-1]) * .38
    return li(t + dentro * .42, 1.13 - pieno * .5, 1.19 - pieno * .5) * (dentro > 0)
def solco(cx, cy, g, lung, sp, curva):
    """un solco solo: si allarga in mezzo e finisce a punta, col bordo un po' rotto"""
    a = np.deg2rad(g); dx, dy = xx - cx, yy - cy; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a) - curva * u * u / lung; k = np.clip(1 - (2 * u / lung) ** 2, 0, 1); rotto = (pesca(FINE, u, v, R.random(2) * 2000) - .5) * sp * 1.1
    return np.clip(sp / 2 * k ** .7 + rotto * k - np.abs(v) + .5, 0, 1) * (k > 0)
def scheggia(cx, cy, r, g, s=1.7):
    a = np.deg2rad(g); dx, dy = xx - cx, yy - cy; u = (dx * np.cos(a) + dy * np.sin(a)) / s; v = -dx * np.sin(a) + dy * np.cos(a); return np.clip(r - np.hypot(u, v) + (pesca(FINE, u * s, v, R.random(2) * 2000) - .5) * r * 1.3 + .5, 0, 1)
storto = lambda a=11, b=34: float(R.choice([-1, 1], p=[.38, .62]) * R.uniform(a, b)) # la tavola non scivola mai dritta: sempre un angolo suo
def appoggio(cy, mezza, g, o):
    """il punto dove la tavola appoggia sempre: tratti fitti quasi dritti, tutti li', che col tempo si uniscono. Quattro gradi"""
    a = np.deg2rad(g); dx, dy = xx - L / 2, yy - cy; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a) + 5 * np.sin(xx / 120 + o); t = pesca(TRATTI, u * .55, v, (o * 311, o * 97)) * .74 + pesca(CHIAZZE, u * .6, v, (o * 53, o * 401)) * .26; lato = .1 * (np.abs(xx / L - .5) * 2) ** 3 # i bordi toccano di piu'
    return [li(t + lato + f * np.exp(-(v / (mezza * l)) ** 2) - .2 * (np.abs(v) > mezza * l * 2.1), .93, .99) for f, l in ((.17, .62), (.3, .8), (.42, .95), (.56, 1.08))]
def sparsi(n, a, b): # altezze ben separate, in ordine mescolato
    p = np.linspace(a, b, n) + R.uniform(-.32, .32, n) * (b - a) / n; R.shuffle(p); return p
def zona(a, b, quanti, punta):
    """maschere dei quattro gradi per una zona fra le altezze a e b"""
    f = [np.zeros((A, L), np.float32) for _ in range(4)]; fili = [np.zeros((A, L), np.float32) for _ in range(4)]; Y = sparsi(sum(quanti), a, b); n = 0
    for grado, q in enumerate(quanti):
        for j in range(q):
            y = Y[n]; n += 1; x = R.uniform(70, L - 70); tipo = R.random(); M = []
            if tipo < .66: M.append(chiazza(x, y, storto(), R.uniform(120, 330) + grado * 35, R.uniform(26, 58) + grado * 9, R.uniform(-.16, .16), R.uniform(.38, .66) + grado * .07))
            elif tipo < .86: M.append(solco(x, y, storto(14, 52), R.uniform(80, 250), R.uniform(3.5, 9), R.uniform(-.3, .3)))
            else: M += [solco(x + k * R.uniform(8, 16), y + k * R.uniform(7, 12), g0 + R.uniform(-5, 5), R.uniform(50, 120), R.uniform(2, 4.5), 0) for g0 in [storto(20, 60)] for k in range(R.integers(3, 6))]
            M += [scheggia(x + R.uniform(-90, 90), y + R.uniform(-50, 50), R.uniform(1.5, 4.5), storto(5, 50), R.uniform(1.6, 3.6)) for _ in range(R.integers(1, 4))]
            if R.random() < .6: lato = R.choice([2, L - 3]); M.append(scheggia(lato, y + R.uniform(-60, 60), R.uniform(4, 9) + grado * 2, 90, R.uniform(4, 9))) # il bordo tocca per primo
            m = np.max(M, 0); filo = solco(R.uniform(60, L - 60), y + R.uniform(-60, 60), storto(6, 48), R.uniform(160, 460), 1.5, R.uniform(-.2, .2)) * R.uniform(.35, .8)
            for k in range(grado, 4): f[k] = np.maximum(f[k], m); fili[k] = np.maximum(fili[k], filo)
    if punta: # naso e coda: il legno nudo parte dalla punta e sale
        d = (yy if punta < 0 else A - yy) + 46 * (np.abs(xx / L - .5) * 2) ** 2 * -1; base = pesca(CHIAZZE, xx * np.cos(.35) + yy * np.sin(.35), -xx * np.sin(.35) + yy * np.cos(.35), (300, 900)) * .55 + pesca(TRATTI, xx * np.cos(.45) + yy * np.sin(.45), -xx * np.sin(.45) + yy * np.cos(.45), (90, 40)) * .45
        for k, lim in enumerate((6, 40, 105, 185)): f[k] = np.maximum(f[k], li(base + (lim - d) / 190, .62, .68))
    w = li(yy, a - 75, a - 30) * (1 - li(yy, b + 30, b + 75)) if not punta else ((1 - li(yy, b + 10, b + 55)) if punta < 0 else li(yy, a - 55, a - 10)); return [x * w for x in f], [x * w for x in fili]
APPOGGI = [np.max(k, 0) for k in zip(appoggio(205, 62, 2.5, 3), appoggio(962, 118, -2, 7), appoggio(1738, 62, -3, 11))]
Z = [zona(40, 318, (2, 2, 3, 3), -1), zona(470, 1472, (4, 6, 8, 13), 0), zona(1624, 1902, (2, 2, 3, 3), 1)]
vena = rumore(.9, 60)[:A, :L] * .6 + rumore(7, 240)[:A, :L] * .4; sporco = pesca(CHIAZZE, yy, xx, (77, 501))
for k in range(4):
    m = np.maximum(np.max([z[0][k] for z in Z], 0), APPOGGI[k]); fi = np.max([z[1][k] for z in Z], 0); m = cv2.GaussianBlur(m, (0, 0), .6)
    rgb = np.array([205, 168, 120], np.float32) * (.93 + .13 * vena)[..., None]; rgb *= (1 - .2 * li(sporco, .45, 1) * (k + 1) / 4)[..., None]
    # la vernice ha uno spessore: in alto fa ombra sul legno, in basso prende luce
    ombra = np.clip(m - np.roll(cv2.GaussianBlur(m, (0, 0), 1), 2, 0), 0, 1); luce = np.clip(m - np.roll(cv2.GaussianBlur(m, (0, 0), 1), -2, 0), 0, 1); rgb = rgb * (1 - .36 * ombra)[..., None] + 22 * luce[..., None]
    filo = fi * (1 - m); al = np.clip(m + filo * .75, 0, 1) * forma; rgb = rgb * (1 - filo * .0)[..., None]; chiaro = filo[..., None]; rgb = rgb * (1 - chiaro) + np.array([226, 205, 172], np.float32) * chiaro
    Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * 255]).astype(np.uint8)).save(f'{D}/segni-{k + 1}.webp', quality=78, alpha_quality=80, method=6); print(k + 1, f'{(al * (yy > 390) * (yy < 1554)).sum() / ((yy > 390) & (yy < 1554)).sum():.0%} del centro')
