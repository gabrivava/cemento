"""Il menu: le sette scritte a bomboletta e il muro di mattoni. python scritte.py <protest-revolution.ttf> <uscita>   (vuole numpy, pillow e opencv)
Le scritte sono vernice su fondo trasparente, con colature, rilievo e spruzzo attorno. Il muro e' diviso in due: il colore (muro) e la luce dei mattoni (rilievo),
che nell'app sta SOPRA le scritte, allineata al muro: cosi' fughe e grana si vedono anche sotto la vernice."""
import sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
TTF, OUT = sys.argv[1:3]; FP = 250; PAD = 150; SOTTO = 168
VOCI = [('home', 'B98CFF'), ('trick', 'F2762B'), ('combo', 'F2BD2C'), ('sfide', 'FF6F8A'), ('spot', '35BE9B'), ('crew', '6C97FF'), ('tavola', '4FD0E0')]
g = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
def rum(R, h, w, s, n=1): # rumore morbido tra 0 e 1
    a = g(R.random((h, w)).astype(np.float32), s); return np.clip((a - a.mean()) / (a.std() * 3.2) * .5 + .5, 0, 1)
liscia = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def scritta(nome, hexc, seme, destra=False):
    R = np.random.default_rng(seme); C = np.array([int(hexc[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255; f = ImageFont.truetype(TTF, FP); T = nome.upper()
    passi = [f.getlength(c) for c in T]; W = int(sum(passi) * 1.05 + PAD * 2 + 20); cap = f.getbbox('H'); alto = cap[3] - cap[1]; H = alto + PAD + SOTTO
    M = Image.new('L', (W, H)); x = PAD; inizi = []
    for i, c in enumerate(T): # ogni lettera un po' per conto suo, come a mano
        q = Image.new('L', (W, H)); ImageDraw.Draw(q).text((x, PAD - cap[1] + R.uniform(-5, 5)), c, 255, font=f, stroke_width=4); q = q.rotate(R.uniform(-2.5, 2.5), Image.BICUBIC, center=(x + passi[i] / 2, PAD + alto / 2)); M = Image.fromarray(np.maximum(np.asarray(M), np.asarray(q))); inizi.append((x, x + passi[i])); x += passi[i] * 1.05
    M = np.asarray(M, np.float32) / 255; yy, xx = np.mgrid[:H, :W].astype(np.float32); fine = rum(R, H, W, 1.3); medio = rum(R, H, W, 7); largo = rum(R, H, W, 30)
    pieno = cv2.morphologyEx(M, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))) # il pennello secco del carattere resta solo come velatura
    Mi = np.clip(.72 * pieno + .28 * M, 0, 1); dist = cv2.distanceTransform((pieno < .5).astype(np.uint8), cv2.DIST_L2, 5); bordo = dist + (fine - .5) * 3.2 + (medio - .5) * 2.5
    nero = 1 - liscia(bordo, 6.5, 9)
    # spessore: il fianco grigio delle lettere, che va in basso a destra e scurisce verso il fondo
    PROF = 30; fondo = np.full_like(nero, 99)
    for k in range(PROF, 0, -1): fondo = np.where(cv2.warpAffine(nero, np.float32([[1, 0, k * .72], [0, 1, k * .86]]), (W, H)) > .5, k, fondo)
    blocco = g((fondo < 99).astype(np.float32), .8); giro = 1 - liscia(cv2.distanceTransform((np.maximum(blocco, nero) < .5).astype(np.uint8), cv2.DIST_L2, 5) + (fine - .5) * 1.6, 2.4, 4.6)
    # colature: partono dal bordo basso delle lettere, si assottigliano e finiscono con la goccia
    giu = np.where(pieno.any(0), H - 1 - np.argmax(pieno[::-1] > .5, 0), 0); cand = [q for q in range(PAD + 12, W - PAD - 12) if giu[q] > PAD + alto * .8 and giu[q] >= giu[max(0, q - 7):q + 8].max() - 7]; col = np.zeros((H, W), np.float32); luce = np.zeros_like(col); corsa = np.zeros_like(col); presi = []; gocce = []
    # quante per lettera lo decide il caso: alcune niente, altre ne perdono tante e vicine
    quante = R.permutation(([0, 1, 4, 2, 0, 3, 1, 5] * 2)[int(R.integers(0, 4)):][:len(T)]); quante[R.integers(0, len(T))] += 2
    for (a0, a1), tante in zip(inizi, quante):
        posti = [q for q in cand if a0 + 4 < q < a1 - 4]
        for _ in range(int(tante) * 6):
            if tante <= 0 or not posti: break
            q = int(R.choice(posti))
            if any(abs(q - p) < R.uniform(8, 34) for p in presi): continue
            tipo = R.choice(4, p=[.34, .30, .22, .14]); r0, L = [(R.uniform(1.5, 2.6), R.uniform(30, 125)), (R.uniform(3, 5), R.lognormal(3.6, .6)), (R.uniform(6.5, 10), R.uniform(26, 84)), (R.uniform(7, 12), R.uniform(3, 14))][tipo] # filo, colata, colata grassa, rigonfiamento che non e' ancora sceso
            tante -= 1; presi.append(q); gocce.append((q, float(np.clip(L, 3, 130)), float(r0)))
            if tipo == 2 and R.random() < .6: gocce.append((q + int(R.choice([-1, 1]) * R.uniform(7, 12)), float(L * R.uniform(.35, .7)), float(r0 * R.uniform(.4, .65)))) # una vicina che ci si fonde
    for q, L, r0 in gocce:
        q = min(max(q, 0), W - 1); y0 = giu[q] - 22; y1 = min(H - 9 - r0, y0 + 24 + L + r0); cx = float(q); dx = 0.; onda = rum(R, int(y1 - y0) * 2 + 4, 1, 14)[:, 0]; magra = R.uniform(.34, .62); perla = R.uniform(.35, .8)
        for y in np.arange(y0, y1, .5):
            t = (y - y0) / (y1 - y0); dx = dx * .985 + R.normal(0, .0032); cx += dx; k_ = min(int((y - y0) * 2), len(onda) - 1); r = r0 * (1 + .55 * np.exp(-((y - y0 - 18) / 12) ** 2)) * (1 - magra * liscia(t, .1, .85)) * (.84 + .32 * onda[k_]) + r0 * perla * np.exp(-((y - y1 + r0 * .9) / (r0 * 1.25)) ** 2); r *= np.sqrt(np.clip((y1 - y) / (r0 * 1.1), 0, 1)) # in fondo la goccia, tonda
            a, b = int(y), slice(max(0, int(cx - 34)), min(W, int(cx + 35))); u = np.arange(b.start, b.stop) - cx; col[a, b] = np.maximum(col[a, b], (1 - liscia(np.abs(u), r - .9, r + .7)) * liscia(y - y0, 0, 15)); corsa[a, b] = np.where(np.abs(u) < r + 2, t, corsa[a, b]); luce[a, b] = np.where(np.abs(u) < r, -u / r, luce[a, b])
    # colore del riempimento: sfumato dall'alto, a passate, con puntini di bomboletta
    v = np.clip((yy - PAD) / alto, 0, 1); chiaro = C + (1 - C) * .5; scuro = C * np.array([.62, .55, .62], np.float32); F = np.where(v[..., None] < .45, chiaro + (C - chiaro) * (v[..., None] / .45), C + (scuro - C) * ((v[..., None] - .45) / .55))
    F = F * (.93 + .14 * largo[..., None]) + (medio[..., None] - .5) * .07; F *= (.86 + .14 * M[..., None]); punti = (g((R.random((H, W)) > .9975).astype(np.float32), .9) * 4).clip(0, 1); F += punti[..., None] * (1 - F) * .75 * (v[..., None] < .6)
    # rilievo: la vernice ha uno spessore, la luce arriva da in alto a sinistra
    alt = g(pieno, 2.2) * 1.0 + g(pieno, 7) * 1.1 + (fine - .5) * .035; gx, gy = cv2.Sobel(alt, cv2.CV_32F, 1, 0, ksize=3) / 8, cv2.Sobel(alt, cv2.CV_32F, 0, 1, ksize=3) / 8; lum = (gx * .62 + gy * .78); F = F * (1 + np.clip(lum, -.2, .2)[..., None] * 3.1); lucido = liscia(lum, .075, .15) * liscia(g(M, 1), .5, .9); F = F + (1 - F) * lucido[..., None] * .62
    ombra = np.array([.045, .038, .052], np.float32); rgb = np.zeros((H, W, 3), np.float32); al = np.zeros((H, W), np.float32)
    def sopra(c, a): # una mano di vernice sopra l'altra
        a = np.clip(a, 0, 1); n = a + al * (1 - a); m = n > 1e-4; A = a[..., None]; rgb[m] = ((np.broadcast_to(c, rgb.shape) * A + rgb * (al * (1 - a))[..., None]) / np.maximum(n, 1e-4)[..., None])[m]; al[:] = n
    # spruzzo attorno: nebbia fine piu' goccioline, sempre meno lontano
    lontano = cv2.distanceTransform((nero < .5).astype(np.uint8), cv2.DIST_L2, 5); marg = np.minimum.reduce([xx, W - 1 - xx, yy, H - 1 - yy]) / 46; marg = liscia(marg, 0, 1); sopra(C * .9, np.exp(-lontano / 30) * .46 * (.55 + .9 * medio) * marg); got = np.zeros((H, W), np.float32)
    # goccioline che scappano dalla bomboletta: fini, poche, e ogni parola ha i suoi punti di partenza
    got = np.zeros((H, W), np.float32)
    for _ in range(int(R.integers(3, 6))):
        ox, oy = R.uniform(PAD * .6, W - PAD * .6), PAD + alto * R.uniform(-.15, 1.1); verso = R.uniform(0, 2 * np.pi); largo_ = R.uniform(.25, 1.3); lungo = R.uniform(14, 46)
        for _ in range(int(R.lognormal(3., .55))):
            ang = R.normal(verso, largo_); rag = 8 + R.gamma(1.5, lungo); px, py = ox + np.cos(ang) * rag, oy + np.sin(ang) * rag
            if not (5 < px < W - 5 and 5 < py < H - 5): continue
            gr = float(np.clip(R.lognormal(-.12, .5), .45, 3.4)); al_ = 1 + R.exponential(.35); cv2.ellipse(got, (int(px * 16), int(py * 16)), (max(7, int(gr * al_ * 16)), max(7, int(gr * 16))), float(np.degrees(ang)), 0, 360, float(R.uniform(.55, 1)), -1, cv2.LINE_AA, 4)
    gl = g(got, 1.1); lg = (cv2.Sobel(gl, cv2.CV_32F, 1, 0, ksize=3) + cv2.Sobel(gl, cv2.CV_32F, 0, 1, ksize=3)) / 8; orlo = liscia(np.minimum.reduce([xx, W - 1 - xx, yy, H - 1 - yy]), 2, 12)
    sopra((np.broadcast_to(C * .96, rgb.shape) * (1 + np.clip(lg, -.2, .25)[..., None] * 1.7)).clip(0, 1).astype(np.float32), got.clip(0, 1) * .94 * orlo); tutto = np.maximum(giro, nero); sopra(np.zeros(3, np.float32), np.clip(g(cv2.warpAffine(tutto, np.float32([[1, 0, 9], [0, 1, 13]]), (W, H)), 8), 0, 1) * .62) # ombra morbida sul muro
    sopra(ombra, giro); gri = (.66 - .36 * np.clip(fondo / PROF, 0, 1)) * (.82 + .2 * medio + .18 * fine); fgx = g(blocco, 2.5); gri *= 1 + np.clip(cv2.Sobel(fgx, cv2.CV_32F, 1, 0, ksize=3) / 8, -.1, .1) * 2.2; sopra(np.dstack([gri * .985, gri * .98, gri * 1.03]).astype(np.float32), blocco)
    sopra(ombra * (.8 + .6 * medio[..., None]), nero); sopra(F.clip(0, 1), g(Mi, .7)); omb = cv2.warpAffine(col, np.float32([[1, 0, 2.6], [0, 1, 2]]), (W, H)); sopra(np.zeros(3, np.float32), g(omb, 1.5) * .5 * (1 - pieno))
    nasce = scuro * .97; Cc = (nasce + (C * .97 - nasce) * liscia(corsa, .05, .6)[..., None]) * (1 + luce[..., None] * .36); Cc = Cc + (1 - Cc) * (liscia(luce, .28, .5) * (1 - liscia(luce, .55, .8)) * liscia(corsa, .12, .3))[..., None] * .6; sopra(Cc.clip(0, 1).astype(np.float32), col)
    o = np.dstack([rgb, al]); im = Image.fromarray((o * 255).clip(0, 255).astype(np.uint8), 'RGBA'); im.resize((round(W * .84), round(H * .84)), Image.LANCZOS).save(f'{OUT}/m-{nome}.webp', quality=72, alpha_quality=70, method=6); return W, H
def muro(seme=4): # tessera 2x: mattoni a file sfalsate, spigoli consumati, fuga incavata
    R = np.random.default_rng(seme); bw, bh, c, r = 156, 66, 4, 8; W, H = bw * c, bh * r; alt = np.zeros((H, W), np.float32); tono = np.zeros((H, W), np.float32)
    def per(a, s): b = np.tile(a, (3, 3)); return g(b, s)[H:2 * H, W:2 * W]
    def n(s): a = per(R.random((H, W)).astype(np.float32), s); return np.clip((a - a.mean()) / (a.std() * 3.2) * .5 + .5, 0, 1)
    fin, med, gra, lar = n(.9), n(3.2), n(9), n(60); yy, xx = np.mgrid[:H, :W].astype(np.float32); sx, sy = (med - .5) * 7 + (gra - .5) * 5, (n(4) - .5) * 6
    riga = np.floor((yy + sy) / bh); fx = (xx + sx + np.where(riga % 2 == 1, bw / 2, 0)); colo = np.floor(fx / bw) % c; u, v = np.mod(fx, bw), np.mod(yy + sy, bh); d = np.minimum.reduce([u, bw - u, v, bh - v]); corpo = liscia(d, 2.6, 8.5); q = R.random((r + 2, c)); q2 = R.random((r + 2, c)); id_ = (riga.astype(int) % r, colo.astype(int)); tono = q[id_]; alt = corpo * (.78 + .22 * q2[id_]) * 9 + (gra - .5) * 2.6 * corpo + (med - .5) * 2.4 + (fin - .5) * 1.1
    buchi = liscia(n(2.2), .80, .9) * corpo; alt -= buchi * 3.5; big = np.pad(alt, 8, mode='wrap').astype(np.float32); gx, gy = cv2.Sobel(big, cv2.CV_32F, 1, 0, ksize=3)[8:-8, 8:-8] / 8, cv2.Sobel(big, cv2.CV_32F, 0, 1, ksize=3)[8:-8, 8:-8] / 8
    L = 1 + np.clip((gx * .55 + gy * .8) * .56, -.56, .4); occ = per(corpo, 5); L *= .62 + .38 * np.clip(corpo * .6 + occ * .5, 0, 1); L *= .94 + .12 * lar
    base = np.array([72, 64, 82], np.float32) * (.80 + .42 * tono[..., None]) + np.array([9, -2, -6], np.float32) * (q2[id_][..., None] - .5) * 2; malta = np.array([58, 53, 62], np.float32); col = malta + (base - malta) * corpo[..., None]; col *= .94 + .12 * med[..., None]
    Image.fromarray(col.clip(0, 255).astype(np.uint8)).save(f'{OUT}/m-muro.webp', quality=58, method=6)
    sc = np.clip(1 - L, 0, 1); ch = np.clip(L - 1, 0, 1); A = np.where(sc > ch, sc * .92, ch * .42); rgb = np.where((sc > ch)[..., None], np.array([10, 8, 13]), np.array([255, 250, 240])); Image.fromarray(np.dstack([rgb, g(A.astype(np.float32), .6) * 255]).clip(0, 255).astype(np.uint8), 'RGBA').resize((int(W * .75), int(H * .75)), Image.LANCZOS).save(f'{OUT}/m-rilievo.webp', quality=40, alpha_quality=40, method=6); return W, H
def strada(seme=12): # goccioline sul muro, sotto le scritte: getti brevi di direzione, forza e colore ogni volta diversi, e qualche goccia sola
    R = np.random.default_rng(seme); W, H = 780, 1688; im = np.zeros((H, W, 4), np.float32); P = [[int(h[i:i + 2], 16) for i in (0, 2, 4)] for h in ('F2762B', 'F2BD2C', 'FF6F8A', '35BE9B', '6C97FF', 'B98CFF', '4FD0E0', 'F7F3EA')]
    def goccia(x, y, r, c, ang=0, al=1., op=.9):
        cv2.ellipse(im, (int(x * 16), int(y * 16)), (max(6, int(r * al * 16)), max(6, int(r * 16))), float(ang), 0, 360, (*c, 255 * op), -1, cv2.LINE_AA, 4)
    for _ in range(26):
        c = P[R.integers(0, 8)]; x, y = R.uniform(0, W), R.uniform(0, H); v = R.uniform(0, 2 * np.pi); ap = R.choice([.08, .2, .5, 1.6]); L = R.uniform(18, 120)
        for _ in range(int(np.clip(R.lognormal(2.4, .8), 3, 60))):
            t = R.normal(v, ap); d = R.gamma(1.4, L * .6); goccia(x + np.cos(t) * d, y + np.sin(t) * d, float(np.clip(R.lognormal(-.05, .55), .5, 4.2)), c, np.degrees(t), 1 + R.exponential(.4), R.uniform(.5, .95))
    for _ in range(170): goccia(R.uniform(0, W), R.uniform(0, H), float(np.clip(R.lognormal(-.25, .5), .45, 2.6)), P[R.integers(0, 8)], op=R.uniform(.35, .8))
    Image.fromarray(im.clip(0, 255).astype(np.uint8), 'RGBA').save(f'{OUT}/m-strada.webp', quality=70, alpha_quality=75, method=6)
def schizzo(): # lo scoppio del getto che parte: solo la sagoma, il colore lo mette l'app
    R = np.random.default_rng(9); N = 420; a = np.zeros((N, N), np.float32)
    for _ in range(130):
        ang = R.uniform(0, 2 * np.pi); rag = 6 + R.gamma(1.7, 40); px, py = N / 2 + np.cos(ang) * rag, N / 2 + np.sin(ang) * rag; gr = float(np.clip(R.lognormal(0, .5), .6, 3.6))
        if rag < N / 2 - 14: cv2.ellipse(a, (int(px * 16), int(py * 16)), (int(gr * (1 + R.exponential(.5)) * 16), int(gr * 16)), float(np.degrees(ang)), 0, 360, 1., -1, cv2.LINE_AA, 4)
    Image.fromarray(np.dstack([np.full((N, N, 3), 255.), a.clip(0, 1) * 255]).astype(np.uint8), 'RGBA').save(f'{OUT}/m-schizzo.webp', quality=60, alpha_quality=60, method=6)
if __name__ == '__main__':
    schizzo(); strada()
    print('muro', muro()); [print(n, scritta(n, c, 23 + i, i % 2 == 1)) for i, (n, c) in enumerate(VOCI)]
