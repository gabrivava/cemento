"""Il park della Home: uno skatepark vero (quarter, rail, ledge, manual pad, scalini con handrail e hubba) nel verde dei filmati, visto dall alto.
Va lanciato accanto a scena.py e gira.py di strumenti/video/parco: CAM="15.4,15,17.8;.1,.2,.7" FOV=.655 python park.py <uscita> 1296 48, poi di nuovo con 1080 16 --masch, poi taglia.py. WET = il carattere rubik-wet-paint in ttf."""
import bpy, sys, os, math, random, json, numpy as np
import scena as S
from scena import *
from PIL import Image, ImageDraw, ImageFilter
PI = math.pi; usc = sys.argv[1]; W = int(sys.argv[2]) if len(sys.argv) > 2 else 540; CAMP = int(sys.argv[3]) if len(sys.argv) > 3 else 12; HH = round(W * 1000 / 1080); os.makedirs(usc, exist_ok=True)

def cerchio(f): # il flat: un cerchio a spruzzo con due frecce
    n = 1200; R_ = np.random.default_rng(3); a = np.zeros((n, n, 4), np.float32); im = Image.new('L', (n, n), 0); d = ImageDraw.Draw(im); d.ellipse((150, 150, 1050, 1050), outline=255, width=92); d.polygon([(905, 330), (1120, 330), (1012, 520)], fill=255); d.polygon([(80, 870), (295, 870), (188, 680)], fill=255)
    m = np.asarray(im.filter(ImageFilter.GaussianBlur(13)), np.float32) / 255; lar = np.asarray(im.filter(ImageFilter.GaussianBlur(46)), np.float32) / 255; g = np.asarray(Image.fromarray((R_.random((n // 3, n // 3)) * 255).astype(np.uint8)).resize((n, n)), np.float32) / 255
    al = np.clip((m * 1.5 - .25), 0, 1) * (g > .08) + (lar * .9 > g * 1.25) * .8; a[..., :3] = (244, 110, 30); a[..., 3] = np.clip(al, 0, 1) * 235; Image.fromarray(a.astype(np.uint8), 'RGBA').save(f)

def scritta(f): # il nome dell'app sul muro
    from PIL import ImageFont
    im = Image.new('RGBA', (1800, 560), (0, 0, 0, 0)); R_ = np.random.default_rng(5); d = ImageDraw.Draw(im); F = ImageFont.truetype(os.environ.get('WET', 'wet.ttf'), 300)
    for _ in range(46): x, y, r_ = R_.uniform(150, 1650), R_.uniform(130, 420), R_.uniform(70, 150); d.ellipse((x - r_, y - r_ * .8, x + r_, y + r_ * .8), fill=(38, 178, 142, 255))
    b = d.textbbox((0, 0), 'SKATE CREW', font=F); k = 1560 / (b[2] - b[0]); F = ImageFont.truetype(os.environ.get('WET', 'wet.ttf'), int(300 * k)); b = d.textbbox((0, 0), 'SKATE CREW', font=F); p = (900 - (b[0] + b[2]) / 2, 270 - (b[1] + b[3]) / 2)
    d.text((p[0] + 12, p[1] + 14), 'SKATE CREW', font=F, fill=(22, 20, 18, 255), stroke_width=20, stroke_fill=(22, 20, 18, 255)); d.text(p, 'SKATE CREW', font=F, fill=(242, 118, 43, 255), stroke_width=13, stroke_fill=(255, 250, 240, 255)); d.text(p, 'SKATE CREW', font=F, fill=(247, 190, 50, 255)); im.save(f)
def vernice(nome, img=None, col=None, forza=1.): # colore steso sopra, trasparente dove non c'e'
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; N_ = t.nodes; p = N_['Principled BSDF']; p.inputs['Roughness'].default_value = .6; tra = N_.new('ShaderNodeBsdfTransparent'); mix = N_.new('ShaderNodeMixShader'); out = N_['Material Output']; t.links.new(tra.outputs[0], mix.inputs[1]); t.links.new(p.outputs[0], mix.inputs[2]); t.links.new(mix.outputs[0], out.inputs[0])
    if img: i = N_.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(img)); t.links.new(i.outputs[0], p.inputs['Base Color']); t.links.new(i.outputs[1], mix.inputs[0])
    else: p.inputs['Base Color'].default_value = (*col, 1); n = N_.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 5; n.inputs['Detail'].default_value = 8; r_ = N_.new('ShaderNodeMapRange'); r_.inputs[1].default_value = .30; r_.inputs[2].default_value = .46; r_.inputs[3].default_value = forza * .45; r_.inputs[4].default_value = forza; t.links.new(n.outputs[0], r_.inputs[0]); t.links.new(r_.outputs[0], mix.inputs[0])
    return m
svuota(); sc = bpy.context.scene; rad = vuoto('RADICE'); rad.rotation_euler = (PI / 2, 0, 0); S.parco(rad)
VIA = ('banca', 'fianco', 'pianoR', 'copingR', 'pratoC', 'cordolo2', 'frasca', 'ghiaia', 'secche', 'bosco')
for o in list(sc.objects):
    n = o.name.split('.')[0]; via = n in VIA
    if o.type == 'MESH' and len(o.data.vertices) and not via:
        z = [o.data.vertices[i].co.z for i in range(0, len(o.data.vertices), max(1, len(o.data.vertices) // 50))]; via = min(z) > 1.2 # la striscia d'erba davanti alle ruote
    if via: bpy.data.objects.remove(o, do_unlink=True)
pezzi = {}
def gruppo(k, x, z, giro=0, sc_=(1, 1, 1)): g = gruppo_(rad, x, 0, z, giro); g.scale = sc_; pezzi[k] = g; return g
# rampa lilla, come quella dei filmati
def rampa(g, L=4.3, R=2.0, H=1.35, x0=0, P=.95, u0=.5):
    A = math.acos(1 - H / R); n = 40; w = L / 2; zt = -R * math.sin(A); v = [(x, R * (1 - math.cos(A * i / n)), -R * math.sin(A * i / n)) for i in range(n + 1) for x in (x0 - w, x0 + w)]; f = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)]
    oggetto('curva', v, f, materiale('curva', rough=.42, img='curva.png', bump=.15, scala=90, uv=True, coat=.12, alt='curva.png', dist=.0028, ao=.6), g, uv=lambda p, q: ((p[0] - x0) / 10.4 + u0, math.acos(max(-1, min(1, 1 - p[1] / R))) / A))
    bor = materiale('bordo', (.52, .50, .46), .62, bump=.3, var=.22, scala=50)
    for s in (-1, 1): k = [(x0 + s * w, y, z) for x, y, z in v[::2]] + [(x0 + s * w, H, zt - P), (x0 + s * w, 0, zt - P)]; oggetto('fiancoV', k, [tuple(range(len(k)))], bor, g, liscio=False)
    scatola('pedana', L, .05, P, materiale('pedana', rough=.62, img='pedana.png', bump=.3, scala=120, uv=True, alt='pedana.png', dist=.002, ao=.6), x0, H - .04, zt - P / 2, g, .004); tubo('coping', [(x0 - w, H, zt - .004), (x0 + w, H, zt - .004)], .034, acciaio(), g, seg=28)
    fer = materiale('ringhiera', (.05, .05, .055), .4, .8); yb = H
    for y in (yb + .38, yb + .76): tubo('r', [(x0 - w, y, zt - P + .03), (x0 + w, y, zt - P + .03)], .022, fer, g)
    for x in np.linspace(x0 - w, x0 + w, 5): tubo('p', [(x, yb, zt - P + .03), (x, yb + .76, zt - P + .03)], .022, fer, g)

piano = lambda nome, x, y, z, m, g: oggetto(nome, [(-x, y, -z), (x, y, -z), (x, y, z), (-x, y, z)], [(0, 3, 2, 1)], m, g, liscio=False)
acc = acciaio(); bor = bpy.data.materials.get('bordo') or materiale('bordo', (.52, .50, .46), .62, bump=.3, var=.22, scala=50); cemC = materiale('cemC', (.55, .53, .50), .6, bump=.3, var=.3, scala=40, ao=.6); blu = materiale('blu', (.03, .12, .62), .32, .0, var=.18, scala=60, coat=.6); luc = materiale('lucido', (.62, .63, .66), .22, 1., var=.35, scala=200); rosa = materiale('rosaC', (.72, .10, .19), .55, bump=.25, var=.35, scala=60, ao=.6); acqua = materiale('acquaC', (.03, .40, .30), .55, bump=.25, var=.30, scala=50, ao=.6)
# --- la rampa: quarter lungo in fondo alla corsa, con un pezzo piu' alto
V = gruppo('V', -5.7, 1.1, PI / 2); rampa(V, 5.4, 2.2, 1.5, -1.55, 1.3, .35); rampa(V, 3.0, 2.2, 2.0, 2.65, 1.3, .80)
for i in range(5): scatola('scalaV', .9, .30 * (i + 1), .30, cemC, -4.75, 0, -3.35 + (4 - i) * .30 - .3, V, .01)
# --- il flat rail, lungo quattro metri
def railV(g, L, h=.42):
    tubo('tubo', [(-L / 2, h, 0), (L / 2, h, 0)], .032, blu, g, seg=28); tubo('consumo', [(-L / 2 + .1, h + .002, 0), (L / 2 - .1, h + .002, 0)], .031, luc, g, seg=28)
    for x in np.linspace(-L / 2 + .35, L / 2 - .35, 4): scatola('gamba', .05, h - .02, .05, blu, x, 0, 0, g); scatola('piede', .1, .016, .5, blu, x, 0, 0, g)
R = gruppo('R', .55, 1.35); railV(R, 4.2)
# --- il ledge: quattro metri e mezzo, spigoli d'acciaio consumati dal wax
def ledge(g, L, H=.42, P=.62):
    scatola('box', L, H - .006, P, rosa, 0, 0, 0, g, .004); scatola('sopra', L - .12, .004, P - .12, cemC, 0, H - .006, 0, g, .001)
    for s in (-1, 1): scatola('ang', L, .007, .055, acc, 0, H - .004, s * (P / 2 - .027), g, .001); scatola('ang', L, .055, .007, acc, 0, H - .055, s * (P / 2 + .001), g, .001)
Bx = gruppo('B', .95, -1.45); ledge(Bx, 4.6)
# --- il manual pad
M_ = gruppo('M', 1.5, 4.25); scatola('pad', 4.4, .20, 2.1, acqua, 0, 0, 0, M_, .004); scatola('sopraM', 4.16, .004, 1.86, materiale('padT', rough=.62, img='pad.png', bump=.2, scala=120, uv=True, ao=.6), 0, .198, 0, M_, .001); piano('verM', 2.08, .2045, .93, vernice('acqua2', col=(.02, .46, .33), forza=.72), M_)
for s in (-1, 1): scatola('a', 4.4, .007, .055, acc, 0, .197, s * 1.022, M_, .001); scatola('a', .055, .007, 2.1, acc, s * 2.172, .197, 0, M_, .001)
# --- la piazza rialzata: bank, quattro scalini, handrail e hubba
H2 = .72; XP = 6.7; Zb0, Zb1, Zs0, Zs1 = -2.6, .9, 1.35, 4.75; pz = gruppo_(rad, 0, 0, 0)
scatola('piazza', 4.2, H2, 8.1, cemC, XP + 2.1, 0, 1.25, pz, .01); oggetto('bank', [(XP - 1.75, .004, Zb0), (XP - 1.75, .004, Zb1), (XP, H2, Zb1), (XP, H2, Zb0), (XP, 0, Zb0), (XP, 0, Zb1)], [(0, 1, 2, 3), (1, 5, 2), (0, 3, 4)], materiale('bankC', (.62, .59, .55), .5, bump=.2, var=.25, scala=30, ao=.6), pz, liscio=False); tubo('filoB', [(XP, H2 + .002, Zb0), (XP, H2 + .002, Zb1)], .018, acc, pz, seg=10)
for i in range(4): scatola('gradino', .36 * (4 - i), H2 / 4 * (i + 1) - .0005 * i, Zs1 - Zs0, cemC, XP - .36 * (4 - i) / 2, 0, (Zs0 + Zs1) / 2, pz, .008); scatola('filoG', .03, .008, Zs1 - Zs0, materiale('giallo', (.80, .52, .03), .6, var=.3), XP - .36 * (4 - i) + .02, H2 / 4 * (i + 1) - .004, (Zs0 + Zs1) / 2, pz, .001)
RH = gruppo('R2', 0, 0); zc = (Zs0 + Zs1) / 2; P_ = [(XP + .75, H2 + .62, zc), (XP + .1, H2 + .62, zc), (XP - 1.5, .62, zc), (XP - 2.05, .62, zc)]; tubo('handrail', P_, .030, blu, RH, seg=20); [tubo('palo', [(x, y0, zc), (x, y1, zc)], .024, blu, RH, seg=14) for x, y0, y1 in ((XP + .6, H2, H2 + .62), (XP - .7, H2 / 2 - .1, H2 + .62 - .8 * H2 / 1.6), (XP - 1.95, 0, .62))]
BH = gruppo('B2', 0, 0)
for z in (Zs0 - .22, Zs1 + .22): # le hubba ai lati degli scalini
    v = [(XP + .9, H2, z), (XP + .9, H2 + .36, z), (XP + .05, H2 + .36, z), (XP - 1.65, .36, z), (XP - 1.95, .36, z), (XP - 1.95, 0, z), (XP, 0, z)]; n = len(v); W_ = .20; vv = [(x, y, z_ + s * W_) for s in (-1, 1) for x, y, z_ in v]; oggetto('hubba', vv, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], rosa, BH, liscio=False); [tubo('filoH', [(x, y + .002, z_ + s * W_) for x, y, z_ in v[1:5]], .014, acc, BH, seg=8) for s in (-1, 1)]
# --- il flat: spazio libero, con il cerchio a spruzzo
cerchio('cerchio.png'); gf = gruppo('F', -2.9, 4.2); q = 1.4; CE = oggetto('cerchio', [(-q, .07, -q), (q, .07, -q), (q, .07, q), (-q, .07, q)], [(0, 3, 2, 1)], vernice('cerchioF', 'cerchio.png'), gf, uv=lambda p, _: ((p[0] + q) / (2 * q), 1 - (p[2] + q) / (2 * q)), liscio=False)
CE.visible_shadow = False; scritta('scritta.png'); LM = 5.6; X_ = -5.9; oggetto('nome', [(X_, .14, -8.165), (X_ + LM, .14, -8.165), (X_ + LM, .14 + LM * 560 / 1800, -8.165), (X_, .14 + LM * 560 / 1800, -8.165)], [(0, 1, 2, 3)], vernice('nomeM', 'scritta.png'), rad, uv=lambda p, _: ((p[0] - X_) / LM, (p[1] - .14) / (LM * 560 / 1800)), liscio=False)
# --- i giunti del cemento e il verde attorno: la lastra ha gli angoli tondi
gt = materiale('giunto', (.20, .19, .18), .9, ao=0); [scatola('giunto', .022, .0022, 10.6, gt, x, 0, 1.35, rad, .0) for x in (-5.2, -2.1, 1.0, 4.1)]; [scatola('giunto', 16.5, .0022, .022, gt, .2, 0, z, rad, .0) for z in (-.1, 2.9)]
er = bpy.data.materials.get('erbaM'); pb = bpy.data.materials.get('pratoB'); ver = bpy.data.materials.get('foglieA'); ver2 = bpy.data.materials.get('foglieB'); ver3 = bpy.data.materials.get('foglieC'); tr = bpy.data.materials.get('corteccia'); R_ = random.Random(4); SX, DX, GIU, RG = -9.6, 11.3, 6.5, 1.8
def fuori(x, z): # >0 se e' prato
    dx = max(SX + RG - x, x - (DX - RG), 0); dz = max(z - (GIU - RG), 0); return math.hypot(dx, dz) - RG
def prati(nome, x0, x1, z0, z1, n): prato(rad, lambda x, z: .03 if fuori(x, z) > .06 else -1, x0, x1, z0, z1, er, n, .15, len(nome))
prati('a', -16, 16, 4.6, 12, 190000); prati('bb', -16.5, -8.6, -4, 4.8, 90000); prati('ccc', 9.9, 17, -4, 4.8, 90000)
con = [(SX, -3.95)] + [(SX, z) for z in np.linspace(-3.5, GIU - RG, 8)] + [(SX + RG - RG * math.cos(a), GIU - RG + RG * math.sin(a)) for a in np.linspace(.1, PI / 2, 9)] + [(x, GIU) for x in np.linspace(SX + RG + .5, DX - RG, 14)] + [(DX - RG + RG * math.sin(a), GIU - RG + RG * math.cos(a)) for a in np.linspace(.1, PI / 2, 9)] + [(DX, z) for z in np.linspace(GIU - RG - .4, -3.95, 8)]
tubo('cordoloP', [(x, .03, z) for x, z in con], .07, bor, rad, seg=8)
v, f = [], [] # il terreno verde: una griglia, tolta la lastra
for i, x in enumerate(np.arange(-30, 24, .3)):
    for j, z in enumerate(np.arange(-4.2, 20, .3)):
        if fuori(x + .15, z + .15) > -.12: k = len(v); v += [(x, .016, z), (x + .3, .016, z), (x + .3, .016, z + .3), (x, .016, z + .3)]; f.append((k, k + 3, k + 2, k + 1))
oggetto('pratoP', v, f, pb, rad, liscio=False)
for x, z, q_, m in ((-11.9, 5.2, .7, ver2), (-12.3, -2.6, .75, ver), (-12.1, 1.6, .6, ver3), (13.2, -2.0, .7, ver), (-7.4, 8.2, .6, ver2), (13.4, 5.6, .6, ver3), (5.4, 8.1, .55, ver), (-1.2, 8.3, .5, ver3)): foglie_('cespuglio', [(x + R_.uniform(-.7, .7) * q_, .05 + q_ * R_.uniform(.35, .8), z + R_.uniform(-.5, .5) * q_, q_ * R_.uniform(.45, .8)) for _ in range(7)], int(13000 * q_), .05, m, rad, int(700 + x * 10 + z))
fiori(rad, [(x, .03, z) for x, z in ((R_.uniform(-12, 12), R_.uniform(6.8, 9.4)) for _ in range(260)) if fuori(x, z) > .15], 3, 2.2)
for i, (x, z, h, r, m) in enumerate(((-13.6, -3.4, 3.4, 2.0, ver), (-13.9, 3.2, 3.2, 1.9, ver2), (-16.5, .2, 3.6, 2.3, ver3), (14.4, -4.6, 3.4, 2.0, ver2), (-16.8, 6.4, 3.4, 2.2, ver))): albero(rad, x, .03, z, h, r, m, tr, 80 + i, 14000, .10)
foglie_('siepe', [(-18.4 + R_.uniform(-.5, .5), R_.uniform(.6, 2.4), z + R_.uniform(-.3, .3), R_.uniform(.8, 1.3)) for z in np.arange(-9, 12, .7)], 50000, .10, ver3, rad, 38)
cono(rad, 5.2, -3.1, .4); panchina(rad, 5.6, -3.5, .0); zaino(rad, 5.2, .465, -3.5, .3); panchina(rad, -4.9, 6.15, PI); zaino(rad, -4.5, .465, 6.2, .9); cassa_audio(rad, -5.35, .465, 6.2, PI - .3); piccione(rad, -.4, 0, 2.9, .9, True); piccione(rad, .1, 0, 3.05, 2.0); piccione(rad, 8.6, .72, -2.0, 1.0)
panchina(rad, 9.6, -1.9, .0); g = gruppo_(rad, 9.6, .72, -1.9); [o.__setattr__('location', (o.location[0], .72, o.location[2])) for o in rad.children if abs(o.location[0] - 9.6) < .01 and abs(o.location[2] + 1.9) < .01]; cestino(rad, 10.7, -2.0)
for o in rad.children:
    if abs(o.location[0] - 10.7) < .01 and abs(o.location[2] + 2.0) < .01: o.location = (10.7, .72, -2.0)
fe = materiale('ringhiera', (.05, .05, .055), .4, .8); ZF = 5.22
for y in (.72 + .45, .72 + .9): tubo('r', [(7.4 + .1, y, ZF), (11.35, y, ZF), (11.35, y, -2.7)], .022, fe, rad)
for x, z in [(x, ZF) for x in (7.5, 8.8, 10.1, 11.35)] + [(11.35, z) for z in (3.9, 2.6, 1.3, 0, -1.3, -2.7)]: tubo('p', [(x, .72, z), (x, 1.62, z)], .022, fe, rad)
for x, z, g_ in ((-2.6, 1.0, .5), (3.9, 2.7, -.25)): # due tavole lasciate a terra
    g = gruppo_(rad, x, .095, z, g_); g.scale = (1.25, 1.25, 1.25); tavola(g).name = 'TAVq'; tk = truck(g, 'TFq'); tk.location = (.19, -.042, 0); t2 = truck(g, 'TRq'); t2.location = (-.19, -.042, 0); t2.rotation_mode = 'XYZ'; t2.rotation_euler = (0, PI, 0)
S.luce(sc, (.38, .68, .62))
# la camera: dall'alto, di tre quarti
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; OCC, MIRA = [B(tuple(map(float, q_.split(',')))) for q_ in os.environ.get('CAM', '11,14.5,21;.2,.3,.6').split(';')]; cam.location = OCC; cam.rotation_mode = 'QUATERNION'; cam.rotation_quaternion = (MIRA - OCC).to_track_quat('-Z', 'Y'); cd.angle = float(os.environ.get('FOV', '.6'))
import gira; gira.imposta(sc, CAMP); r = sc.render; r.resolution_x, r.resolution_y = W, HH; r.filepath = os.path.join(usc, 'tutto.png'); bpy.context.view_layer.update()
if '--masch' not in sys.argv: bpy.ops.render.render(write_still=True)
if '--masch' in sys.argv or '--tutto' in sys.argv: # maschere: il pezzo visibile, tutto il resto buca
    from bpy_extras.object_utils import world_to_camera_view as wv
    r.film_transparent = True; r.image_settings.color_mode = 'RGBA'; sc.cycles.samples = 16; sc.cycles.use_denoising = False; P = {}
    for k in 'VRBMF':
        mie = set(o for n_, g in pezzi.items() if n_[0] == k for o in g.children_recursive)
        for o in sc.objects:
            if o.type == 'MESH': o.is_holdout = o not in mie
        r.filepath = os.path.join(usc, f'm-{k}.png'); bpy.ops.render.render(write_still=True); pts = [wv(sc, cam, o.matrix_world @ Vector(b)) for o in mie if o.type == 'MESH' for b in o.bound_box]; P[k] = [round(f(p[i] if i == 0 else 1 - p[i] for p in pts) * 100, 1) for i in (0, 1) for f in (min, max)]
    json.dump(P, open(os.path.join(usc, 'punti.json'), 'w')); print(P)
print('FATTO')
