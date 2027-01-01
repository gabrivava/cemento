"""Le superfici dipinte: cemento, muro di mattoni con le vernici, legno, box, manual pad, curva, grafica della tavola. Niente scritte: nollie e switch si vedono allo specchio."""
import numpy as np, os, math
from PIL import Image, ImageDraw, ImageFilter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); os.makedirs(D, exist_ok=True); R = np.random.default_rng(7)
COL = dict(F=(242, 118, 43), R=(79, 130, 255), B=(255, 84, 116), M=(34, 189, 143), V=(150, 96, 240), G=(255, 205, 60), W=(247, 243, 234), K=(20, 18, 21))


def frattale(w, h, o=6, b=4):
    a = np.zeros((h, w)); p = 1.; t = 0
    for i in range(o): n = b * 2 ** i; k = Image.fromarray((R.random((max(2, n * h // w), n)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC); a += np.asarray(k) / 255 * p; t += p; p *= .55
    return a / t


def grana(im, f=9): a = np.asarray(im).astype(float); a += R.normal(0, f, a.shape[:2])[..., None]; return Image.fromarray(a.clip(0, 255).astype('uint8'))
def macchia(im, forza=.35, b=4): a = np.asarray(im).astype(float); n = frattale(im.width, im.height, 6, b); a *= (1 + (n[..., None] - .5) * 2 * forza); return Image.fromarray(a.clip(0, 255).astype('uint8'))


def nuvola(im, x, y, r, c, n=5000, op=235):
    l = Image.new('RGBA', im.size, (*c, 0)); d = ImageDraw.Draw(l); q = R.normal(0, r * .45, (n, 2)); s = R.random(n) ** 3 * 3.2 + .7
    for (a, b), k in zip(q, s): d.ellipse((x + a - k, y + b - k, x + a + k, y + b + k), fill=(*c, op))
    c2 = Image.new('RGBA', im.size, (*c, 0)); ImageDraw.Draw(c2).ellipse((x - r * .55, y - r * .55, x + r * .55, y + r * .55), fill=(*c, 150)); l = Image.alpha_composite(c2.filter(ImageFilter.GaussianBlur(r * .28)), l); im.paste(l, (0, 0), l)


def freccia(im, x, y, s, c, ang=0, bordo=True):
    P = [(-1, .32), (-.7, -.2), (-.1, -.42), (.35, -.22), (.52, -.52), (1, .18), (.18, .32), (.32, .02), (-.1, -.12), (-.55, .06), (-.72, .4)]; k, z = math.cos(ang), math.sin(ang); f = lambda e: [(x + (a * k - b * z) * s * e, y + (a * z + b * k) * s * e) for a, b in P]; d = ImageDraw.Draw(im)
    if bordo:
        for w, col in ((s * .34, COL['K']), (s * .19, COL['W'])): p = f(1); d.line(p + p[:2], fill=col, width=int(w), joint='curve'); [d.ellipse((a - w / 2, b - w / 2, a + w / 2, b + w / 2), fill=col) for a, b in p]
    d.polygon(f(1), fill=c)
def corona(im, x, y, s, c): d = ImageDraw.Draw(im); p = [(-.8, .5), (-.95, -.35), (-.4, .05), (0, -.6), (.4, .05), (.95, -.35), (.8, .5)]; p = [(x + a * s, y + b * s) for a, b in p]; d.line(p + p[:2], fill=c, width=int(s * .13), joint='curve')
def cola(im, x, y, w, l, c): d = ImageDraw.Draw(im); d.line([(x, y), (x, y + l)], fill=c, width=int(w)); d.ellipse((x - w * .75, y + l - w * .75, x + w * .75, y + l + w * .75), fill=c)
def graffi(im, n, lung, op=(235, 232, 225), dir=0): d = ImageDraw.Draw(im); [(lambda x, y, l, s: d.line([(x, y), (x + (l if not dir else s), y + (s if not dir else l))], fill=op, width=int(1 + R.random() * 2)))(R.random() * im.width, R.random() * im.height, lung * (.3 + R.random()), (R.random() - .5) * lung * .1) for _ in range(n)]


# cemento liscio, con giunti e macchie: 6 metri ripetibili
w = 2048; n = frattale(w, w, 7, 4); a = np.stack([150 + (n - .5) * 95] * 3, -1) * [1, .975, .93]; im = Image.fromarray(a.clip(0, 255).astype('uint8')); d = ImageDraw.Draw(im)
im2 = im.filter(ImageFilter.GaussianBlur(1)); d = ImageDraw.Draw(im2)
for p in (0, 1024): d.line([(p, 0), (p, w)], fill=(70, 67, 63), width=6); d.line([(0, p), (w, p)], fill=(70, 67, 63), width=6)
for i in range(5):
    x, y = R.random(2) * w; q = [(x, y)]
    for _ in range(26): x += R.random() * 26; y += (R.random() - .5) * 30; q.append((x, y))
    d.line(q, fill=(88, 84, 80), width=2)
for i in range(46): x, y = R.random(2) * w; s = R.random() * 9 + 3; d.ellipse((x - s, y - s * .8, x + s, y + s * .8), fill=(112, 108, 103))
graffi(im2, 60, 150, (176, 172, 164)); grana(im2, 7).save(f'{D}/cemento.png')
# muro: 18 x 2,4 m
w, h = 4096, 640; im = Image.new('RGB', (w, h), (118, 104, 94)); d = ImageDraw.Draw(im); a, b = 57, 21
for r in range(h // b + 1):
    for c in range(-1, w // a + 1): k = R.random(); col = np.array([146, 74, 54]) * (1 - .35 * k) + np.array([176, 104, 76]) * .35 * R.random(); x = c * a + (r % 2) * a / 2; d.rectangle((x + 2, r * b + 2, x + a - 2, r * b + b - 2), fill=tuple(int(v) for v in col.clip(0, 255)))
im = macchia(im, .4, 6)
for i in range(30): nuvola(im, R.random() * w, h * (.35 + R.random() * .5), 90 + R.random() * 90, [COL['R'], COL['V'], COL['M'], COL['B'], COL['G']][i % 5], 2600)
for i, (x, c) in enumerate([(500, 'G'), (1150, 'B'), (1800, 'F'), (2350, 'R'), (2950, 'M'), (3600, 'V')]):
    y = h * .55; s = 150 + R.random() * 50; pts = [(x + math.cos(t) * s * (1.5 + .35 * math.sin(3 * t + i)), y + math.sin(t) * s * (.8 + .22 * math.cos(4 * t + i))) for t in np.linspace(0, 2 * PI if False else 2 * math.pi, 40)]; d = ImageDraw.Draw(im); d.polygon([(p + 14, q + 14) for p, q in pts], fill=COL['K']); d.line(pts + pts[:2], fill=COL['K'], width=44, joint='curve'); d.line(pts + pts[:2], fill=COL['W'], width=20, joint='curve'); d.polygon(pts, fill=COL[c]); nuvola(im, x, y - s * .3, s * .7, tuple(int(v * .5 + 127) for v in COL[c]), 2500); [cola(im, x + (j - 2) * s * .5, y + s * .55, 13, 40 + R.random() * 90, COL[c]) for j in range(5)]; (freccia if i % 2 else lambda *q: corona(*q[:4], COL['W']))(im, x, y, s * .6, COL['K'])
grana(im, 8).save(f'{D}/muro.png')


def venature(w, h, c, k=.3):
    n = np.asarray(Image.fromarray((frattale(w, max(8, h // 1), 6, 3) * 255).astype('uint8')).resize((w, h))) / 255; y = np.linspace(0, 22, h)[:, None]; v = .5 + .5 * np.sin((y + n * 9) * 6); return Image.fromarray((np.array(c)[None, None] * (1 - k * v[..., None] * .6 - k * (n[..., None] - .5))).clip(0, 255).astype('uint8'))


def pannelli(im, nx, ny, vx=6, bordo=(36, 28, 40)):
    d = ImageDraw.Draw(im); W, H = im.size
    for i in range(1, nx): d.line([(W * i / nx, 0), (W * i / nx, H)], fill=bordo, width=5)
    for j in range(1, ny): d.line([(0, H * j / ny), (W, H * j / ny)], fill=bordo, width=5)
    for i in range(nx + 1):
        for j in range(vx * ny):
            for s in (-16, 16): x, y = W * i / nx + s, H * (j + .5) / (vx * ny); d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(50, 44, 50))
# curva: 10,4 x 2,8 m (u in orizzontale, v dal coping in giu')
w, h = 3600, 980; im = Image.new('RGB', (w, h), (126, 92, 205)); im = macchia(im, .16, 5)
for i in range(34): nuvola(im, R.random() * w, R.random() * h, 120 + R.random() * 90, [(180, 150, 245), (92, 62, 180), COL['B'], (92, 200, 242)][i % 4], 3200, 200)
pannelli(im, 9, 2)
for x, y, s, c, g in ((560, 640, 150, 'G', .2), (1460, 700, 130, 'B', math.pi), (2300, 640, 150, 'R', -.1), (3100, 700, 130, 'M', math.pi)): freccia(im, x, y, s, COL[c], g)
corona(im, 1000, 520, 70, COL['W']); corona(im, 2700, 500, 70, COL['W']); graffi(im, 260, 130, (214, 200, 238), 1); im = im.transpose(Image.FLIP_TOP_BOTTOM); grana(im, 6).save(f'{D}/curva.png')
im = venature(3000, 440, (190, 146, 94)); pannelli(im, 8, 1, 4, (70, 48, 30)); [nuvola(im, R.random() * 3000, R.random() * 440, 70, COL['V'], 1200, 170) for _ in range(7)]; graffi(im, 80, 90, (222, 196, 152), 1); grana(im, 7).save(f'{D}/pedana.png')
# box e pad: una sola immagine per tutte le facce
im = macchia(Image.new('RGB', (1800, 700), (226, 84, 104)), .2, 5); [nuvola(im, R.random() * 1800, R.random() * 700, 100, [(250, 150, 165), (170, 40, 66), COL['G']][i % 3], 2600, 200) for i in range(22)]; freccia(im, 480, 330, 150, COL['G'], 0); freccia(im, 1330, 350, 150, COL['G'], math.pi); corona(im, 900, 330, 95, COL['W']); graffi(im, 200, 260, (246, 190, 196)); grana(im, 6).save(f'{D}/box.png')
im = macchia(Image.new('RGB', (1600, 1500), (62, 172, 134)), .2, 5); [nuvola(im, R.random() * 1600, R.random() * 1500, 130, [(140, 226, 196), (24, 112, 86), COL['G']][i % 3], 3400, 190) for i in range(24)]; corona(im, 1200, 1050, 130, COL['W']); freccia(im, 420, 420, 170, COL['G'], .3); graffi(im, 160, 260, (176, 230, 210)); grana(im, 6).save(f'{D}/pad.png')
# grafica sotto la tavola: uguale girata di 180, cosi' nose e tail sono intercambiabili
w, h = 2048, 520; im = Image.new('RGB', (w, h), (236, 72, 38)); d = ImageDraw.Draw(im)
for i in range(-14, 30): x = i * 150; d.polygon([(x, 0), (x + 62, 0), (x + 62 - 260, h), (x - 260, h)], fill=(250, 190, 40))
d.polygon([(w * .5 - 330, h / 2), (w * .5, h * .06), (w * .5 + 330, h / 2), (w * .5, h * .94)], fill=COL['K']); d.polygon([(w * .5 - 285, h / 2), (w * .5, h * .13), (w * .5 + 285, h / 2), (w * .5, h * .87)], fill=COL['W']); d.ellipse((w * .5 - 105, h / 2 - 105, w * .5 + 105, h / 2 + 105), fill=COL['K']); d.ellipse((w * .5 - 62, h / 2 - 62, w * .5 + 62, h / 2 + 62), fill=(242, 118, 43)); d.ellipse((w * .5 - 24, h / 2 - 24, w * .5 + 24, h / 2 + 24), fill=COL['W'])
for s in (0, 1): e = im.crop((0, 0, 330, h));
d.rectangle((0, 0, 300, h), fill=(28, 26, 34)); d.rectangle((w - 300, 0, w, h), fill=(28, 26, 34)); [d.ellipse((x - 34, y - 34, x + 34, y + 34), fill=COL['W']) for x in (90, 200, w - 200, w - 90) for y in (150, 260, 370)]; graffi(im, 70, 120, (245, 214, 180), 1); graffi(im, 40, 200, (120, 70, 50)); grana(im, 4).save(f'{D}/grafica.png'); print('ok')
