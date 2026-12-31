"""La scena in Blender: tavola, scarpe, mani, strutture e luce. Coordinate come in moto.js (metri, y in alto):
tutto sta sotto un oggetto RADICE ruotato, cosi' x,y,z di moto.js diventano x,-z,y di Blender."""
import bpy, bmesh, math, random, os
from mathutils import Vector, Quaternion, Matrix
import numpy as np

PI = math.pi
TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
B = lambda v: Vector((v[0], -v[2], v[1]))  # da moto.js a Blender


def svuota():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def materiale(nome, base=(.8, .8, .8), rough=.6, metal=0., bump=0., scala=60., var=0., img=None, coat=0., sheen=0., spec=.5, uv=False):
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links.new
    b.inputs['Base Color'].default_value = (*base, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Specular IOR Level'].default_value = spec
    c = t.nodes.new('ShaderNodeTexCoord'); co = c.outputs['UV'] if uv else c.outputs['Object']
    if img:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(TEX, img), check_existing=True); i.interpolation = 'Cubic'; L(c.outputs['UV'], i.inputs[0]); src = i.outputs[0]
    else: src = None
    if var:
        n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scala * .12; n.inputs['Detail'].default_value = 8; L(co, n.inputs['Vector'])
        r = t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = .3; r.inputs[2].default_value = .7; r.inputs[3].default_value = 1 - var; r.inputs[4].default_value = 1 + var * .5; L(n.outputs[0], r.inputs[0])
        h = t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Color'].default_value = (*base, 1); L(r.outputs[0], h.inputs['Value'])
        if src: L(src, h.inputs['Color'])
        src = h.outputs[0]
        q = t.nodes.new('ShaderNodeMapRange'); q.inputs[3].default_value = max(0, rough - .14); q.inputs[4].default_value = min(1, rough + .12); L(n.outputs[0], q.inputs[0]); L(q.outputs[0], b.inputs['Roughness'])
    if src: L(src, b.inputs['Base Color'])
    if bump:
        n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scala; n.inputs['Detail'].default_value = 5; L(co, n.inputs['Vector']); u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .004; L(n.outputs[0], u.inputs['Height']); L(u.outputs[0], b.inputs['Normal'])
    return m


def oggetto(nome, verts, facce, mats, padre, idx=None, uv=None, liscio=True, sub=0, smusso=0):
    me = bpy.data.meshes.new(nome); me.from_pydata([tuple(v) for v in verts], [], facce); me.validate(); me.update()
    for m in (mats if isinstance(mats, list) else [mats]): me.materials.append(m)
    if idx: me.polygons.foreach_set('material_index', idx)
    if uv:
        l = me.uv_layers.new(name='UV')
        for p in me.polygons:
            for li, vi in zip(p.loop_indices, p.vertices): l.data[li].uv = uv(verts[vi], p)
    o = bpy.data.objects.new(nome, me); bpy.context.scene.collection.objects.link(o); o.parent = padre
    if liscio: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if smusso: b = o.modifiers.new('b', 'BEVEL'); b.width = smusso; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = .6
    if sub: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    return o


def scatola(nome, w, h, d, m, x, y, z, padre, smusso=.004, uvs=1.):
    v = [(x + sx * w / 2, y + sy * h, z + sz * d / 2) for sx in (-1, 1) for sy in (0, 1) for sz in (-1, 1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    def uv(p, pol):
        n = pol.normal; a = max(range(3), key=lambda i: abs(n[i]))
        return ((p[0] - x) / w + .5, (p[2] - z) / d + .5) if a == 1 else ((p[0] - x) / w + .5, (p[1] - y) / h) if a == 2 else ((p[2] - z) / d + .5, (p[1] - y) / h)
    return oggetto(nome, v, f, m, padre, uv=uv, liscio=False, smusso=smusso)


def tubo(nome, punti, r, m, padre, chiuso=True, seg=20, raggi=None):
    v, f = [], []; P = [Vector(p) for p in punti]
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); a = d.orthogonal().normalized(); b = d.cross(a); R = raggi[i] if raggi else r
        if i: # evita che l'anello giri su se stesso
            a = (pa - d * pa.dot(d)).normalized(); b = d.cross(a)
        pa = a
        for k in range(seg): t = 2 * PI * k / seg; v.append(p + a * math.cos(t) * R + b * math.sin(t) * R)
    for i in range(len(P) - 1):
        for k in range(seg): k2 = (k + 1) % seg; f.append((i * seg + k, i * seg + k2, (i + 1) * seg + k2, (i + 1) * seg + k))
    if chiuso: f += [tuple(range(seg))[::-1], tuple((len(P) - 1) * seg + k for k in range(seg))]
    return oggetto(nome, v, f, m, padre)


def vuoto(nome, padre=None):
    o = bpy.data.objects.new(nome, None); bpy.context.scene.collection.objects.link(o); o.parent = padre; return o


def tavola(rad):
    g = vuoto('TAV', rad); NX, NZ = 64, 14; L, W = .405, .103
    def forma(x):  # mezza larghezza lungo la tavola
        a = abs(x); e = .30
        return W if a < e else W * math.sqrt(max(0, 1 - ((a - e) / (L - e)) ** 2.5)) if a < L else 0
    def quota(x, u):
        a = abs(x) - .235; k = 0 if a <= 0 else .36 * a * a / .07 if a < .035 * 1 else .36 * (a - .0175); return k + .0065 * u * u * (1 - min(1, max(0, a) / .08))
    xs = [-L * math.cos(PI * i / NX) if i in (0, NX) else math.copysign(1, i - NX / 2) * L * abs(math.sin(PI * (i / NX - .5))) if i != NX // 2 else 0 for i in range(NX + 1)]
    v, f, idx = [], [], []; sp = .0058
    for lato in (1, -1):
        for x in xs:
            w = max(forma(x), .012)
            for j in range(NZ + 1): u = -1 + 2 * j / NZ; v.append((x, quota(x, u) + lato * sp, u * w))
    n = (NX + 1) * (NZ + 1); q = lambda i, j: i * (NZ + 1) + j
    for i in range(NX):
        for j in range(NZ): f.append((q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j))); idx.append(0); f.append((n + q(i, j), n + q(i + 1, j), n + q(i + 1, j + 1), n + q(i, j + 1))); idx.append(1)
    bordo = [q(i, 0) for i in range(NX + 1)] + [q(NX, j) for j in range(1, NZ + 1)] + [q(i, NZ) for i in range(NX - 1, -1, -1)] + [q(0, j) for j in range(NZ - 1, 0, -1)]
    for a, b in zip(bordo, bordo[1:] + bordo[:1]): f.append((a, b, n + b, n + a)); idx.append(2)
    grip = materiale('grip', (.022, .021, .023), .93, bump=1., scala=900, spec=.35, var=.35); graf = materiale('grafica', rough=.3, img='grafica.png', coat=.5, uv=True, var=.12, scala=80); legno = materiale('legno', (.52, .29, .13), .55, bump=.2, scala=300, var=.3)
    d = oggetto('deck', v, f, [grip, graf, legno], g, idx, uv=lambda p, pol: (p[0] / (2 * L) + .5, p[2] / (2 * W) + .5));
    for p in d.data.polygons:
        if p.material_index == 2: p.use_smooth = False
    met = materiale('metallo', (.62, .63, .65), .3, 1., var=.25, scala=250); gom = materiale('gomma', (.8, .12, .05), .5); ruo = materiale('ruota', (.86, .83, .74), .42, var=.12, scala=120); vite = materiale('vite', (.75, .75, .77), .25, 1.); cus = materiale('cuscinetto', (.05, .05, .06), .4, .4)
    for s in (-1, 1):
        scatola('base', .082, .011, .055, met, s * .196, -.0175, 0, g, .003); tubo('perno', [(s * .172, -.016, 0), (s * .180, -.05, 0)], .0046, vite, g, seg=10)
        for a in (-.027, .027):
            for z in (-.021, .021): tubo('vite', [(s * .196 + a, .0058, z), (s * .196 + a, .0072, z)], .0042, vite, g, seg=10)
    return g


def truck(rad, nome):
    """la parte che si muove: gancio, assale, ruote e gommini, attorno al perno (0,0,0). x verso la punta della tavola"""
    g = vuoto(nome, rad); Y = -.0605 + .042; met = materiale('metallo', (.62, .63, .65), .3, 1., var=.25, scala=250); gom = materiale('gomma', (.8, .12, .05), .5); ruo = materiale('ruota', (.86, .83, .74), .42, var=.12, scala=120); vite = materiale('vite', (.75, .75, .77), .25, 1.); cus = materiale('cuscinetto', (.05, .05, .06), .4, .4)
    tubo('hanger', [(0, Y, -.066), (0, Y, -.05), (0, Y + .0045, -.022), (0, Y + .0085, 0), (0, Y + .0045, .022), (0, Y, .05), (0, Y, .066)], .01, met, g, raggi=[.0085, .0095, .013, .018, .013, .0095, .0085]); tubo('asse', [(0, Y, -.112), (0, Y, .112)], .0036, vite, g)
    tubo('punta', [(.002, Y + .012, 0), (.016, .012, 0)], .006, met, g, raggi=[.011, .0055], seg=14); tubo('gommino', [(-.0165, .013, 0), (-.0145, .004, 0), (-.0115, -.006, 0)], .011, gom, g, raggi=[.0095, .0118, .0095]); tubo('gommino2', [(-.0105, -.0085, 0), (-.0085, -.016, 0)], .01, gom, g, raggi=[.0105, .0075])
    for z in (-1, 1):
        r = .0275; prof = [(-.0166, .012), (-.0164, .0205), (-.0145, .0255), (-.0095, r), (.0095, r), (.0145, .0255), (.0164, .0205), (.0166, .012), (.0168, .0105)]
        tubo('ruota', [(0, Y, z * .0895 + a) for a, _ in prof], 0, ruo, g, raggi=[b for _, b in prof], seg=36); tubo('cus', [(0, Y, z * .0895 - .0135), (0, Y, z * .0895 + .0135)], .0112, cus, g); tubo('dado', [(0, Y, z * .107), (0, Y, z * .112)], .0058, vite, g, seg=6)
    return g


def scarpa(rad, nome, colore, suola=(.86, .84, .78), striscia=(.9, .88, .82)):
    g = vuoto(nome, rad); L = .148
    # pianta del piede: mezza larghezza, spostamento, altezza della tomaia, dal tallone alla punta
    S = [(-1, .010, 0, .030), (-.97, .022, 0, .055), (-.86, .031, 0, .078), (-.62, .0345, 0, .086), (-.36, .034, .001, .088), (-.12, .0365, .002, .080), (.14, .0415, .003, .064), (.40, .0455, .003, .052), (.64, .0455, .002, .045), (.84, .037, 0, .039), (.95, .024, -.001, .032), (1, .010, -.002, .024)]
    n = 24; v, f, idx = [], [], []; b0 = .022
    for z, w, dx, h in S:
        for k in range(n):
            t = 2 * PI * k / n; c, s = math.cos(t), math.sin(t); e = .62; X = math.copysign(abs(c) ** e, c) * w; Y = (s * .5 + .5); y = b0 + (h - b0) * (math.sin(min(1, max(0, Y)) * PI / 2) ** .8); X *= 1 - .42 * max(0, s) ** 2 * (1 if z < .3 else .6); v.append((X + dx, y, z * L))
    for i in range(len(S) - 1):
        for k in range(n): k2 = (k + 1) % n; f.append((i * n + k, (i + 1) * n + k, (i + 1) * n + k2, i * n + k2)); idx.append(1 if i >= 8 and 2 < k < 10 else 0)
    f += [tuple(range(n)), tuple((len(S) - 1) * n + k for k in range(n))[::-1]]; idx += [0, 0]
    pelle = materiale(nome + 'p', colore, .92, bump=.5, scala=420, var=.28, sheen=.12); punta = materiale(nome + 'q', tuple(c * .8 for c in colore), .92, bump=.55, scala=500, var=.25, sheen=.12); gomma = materiale(nome + 's', suola, .62, bump=.12, scala=200, var=.14); bian = materiale(nome + 'b', striscia, .6, var=.1); buio = materiale(nome + 'n', (.03, .028, .03), .95, bump=.4, scala=300); calza = materiale(nome + 'c', (.78, .77, .74), .95, bump=.8, scala=260, sheen=.6)
    oggetto('tomaia', v, f, [pelle, punta], g, idx, sub=2)
    # suola: contorno estruso, con il bordo leggermente bombato
    m = 56; v, f = [], []; larg = lambda z: float(np.interp(z, [s[0] for s in S], [s[1] for s in S])) + .0065
    cont = []
    for k in range(m): t = 2 * PI * k / m; z = math.sin(t); zz = math.copysign(abs(z) ** .9, z); lz = .034 + .013 * max(0, min(1, (zz + .1) / .55)); cont.append((math.copysign(abs(math.cos(t)) ** .55, math.cos(t)) * lz, zz * (L + .006)))
    for y, sc in ((0, .95), (.004, 1), (.022, 1.0), (.027, .965)): v += [(a * sc, y, b * sc) for a, b in cont]
    for r in range(3):
        for k in range(m): k2 = (k + 1) % m; f.append((r * m + k, (r + 1) * m + k, (r + 1) * m + k2, r * m + k2))
    f += [tuple(range(m)), tuple(3 * m + k for k in range(m))[::-1]]; oggetto('suola', v, f, gomma, g)
    v = [];
    for y in (.0135, .0165): v += [(a * 1.004, y, b * 1.003) for a, b in cont]
    oggetto('filetto', v, [(k, m + k, m + (k + 1) % m, (k + 1) % m) for k in range(m)], materiale(nome + 'f', tuple(c * .9 for c in colore), .6), g)
    # collo della scarpa, calza e apertura scura
    ov = lambda y, a, b, z0, k=24: [(math.cos(2 * PI * i / k) * a, y + .012 * math.sin(2 * PI * i / k) * -1 * .6, z0 + math.sin(2 * PI * i / k) * b) for i in range(k)]
    col = ov(.088, .029, .046, -.078); tubo('collo', col + col[:2], .0085, punta, g, chiuso=False, seg=10)
    v = ov(.078, .027, .044, -.078) + ov(.105, .027, .041, -.08) + ov(.135, .028, .038, -.084) + ov(.158, .0285, .037, -.086) + ov(.160, .0265, .035, -.086) + ov(.135, .025, .034, -.084) + ov(.1, .024, .034, -.082); q = 24; f = [(r * q + k, r * q + (k + 1) % q, (r + 1) * q + (k + 1) % q, (r + 1) * q + k) for r in range(6) for k in range(q)]
    oggetto('calza', v, f + [tuple(6 * q + k for k in range(q))], [calza, buio], g, [0] * (4 * q) + [1] * (2 * q) + [1], sub=1)
    for y in (.143, .149): c = ov(y, .0295, .0388, -.085); tubo('righina', c + c[:2], .0016, pelle, g, chiuso=False, seg=8)
    # lingua e lacci
    v = [(x, y + .004 * (1 - (x / .02) ** 2), z) for z, y in ((-.052, .104), (-.035, .096), (-.01, .083), (.02, .068), (.045, .058)) for x in (-.02, -.01, 0, .01, .02)]; oggetto('lingua', v, [(r * 5 + c, r * 5 + c + 1, (r + 1) * 5 + c + 1, (r + 1) * 5 + c) for r in range(4) for c in range(4)], punta, g, sub=1).modifiers.new('sp', 'SOLIDIFY').thickness = .006
    for i in range(6): z = -.032 + i * .0135; y = float(np.interp(z, [-.05, .05], [.098, .0585])); tubo('laccio', [(-.024, y - .006, z), (-.013, y + .0045, z + .001), (0, y + .0062, z + .0015), (.013, y + .0045, z + .001), (.024, y - .006, z)], .0026, bian, g, seg=8)
    for s in (-1, 1): # striscia sul fianco
        pt = [(s * .0385, .03, .035), (s * .0385, .046, .01), (s * .036, .056, -.02), (s * .0345, .05, -.055), (s * .034, .04, -.085)]; tubo('onda', pt, .0045, bian, g, seg=8, raggi=[.002, .0045, .0055, .0045, .002])
    return g


def mano(rad, nome, tipo):
    """guanto a maglia: dita e palmo fusi in una sola superficie"""
    g = vuoto(nome, rad); mb = bpy.data.metaballs.new(nome); mb.resolution = mb.render_resolution = .0055; mb.threshold = .08; o = bpy.data.objects.new(nome + 'm', mb); bpy.context.scene.collection.objects.link(o)
    def palla(p, r): e = mb.elements.new(type='BALL'); e.co = p; e.radius = r * 1.9; e.stiffness = 1.6
    def cap(a, b, r0, r1): d = (Vector(b) - Vector(a)).length; n = max(2, int(d / .007)); [palla(Vector(a).lerp(Vector(b), i / n), r0 + (r1 - r0) * i / n) for i in range(n + 1)]
    if tipo == 'presa':  # il bordo della tavola passa in (0,0,0): dita sotto, pollice sopra, polso in fuori
        for i, x in enumerate((-.03, -.01, .01, .03)): l = (0, .006, .008, -.002)[i]; cap((x, .012, .052), (x, -.016, .036), .0095, .0092); cap((x, -.016, .036), (x, -.019, -.004 - l), .0092, .0082)
        cap((-.028, .022, .066), (.028, .022, .066), .016, .016); cap((-.022, .03, .09), (.022, .03, .09), .016, .016); cap((.036, .026, .072), (.03, .018, .035), .011, .0095); cap((.03, .018, .035), (.014, .0165, .004), .0095, .0085); polso, giu = Vector((0, .04, .108)), Vector((0, .125, .15))
    else:  # mano aperta sul coping
        for i, x in enumerate((-.033, -.011, .011, .033)): cap((x, .016, -.03), (x * 1.18, .012, -.066), .0095, .009); cap((x * 1.18, .012, -.066), (x * 1.25, -.006 + .004, -.086 - (0, .006, .006, -.004)[i]), .009, .0078)
        cap((-.03, .016, -.02), (.03, .016, -.02), .0145, .0145); cap((-.026, .019, .01), (.026, .019, .01), .0165, .0165); cap((.038, .018, .008), (.062, .012, -.03), .0115, .009); polso, giu = Vector((0, .045, .022)), Vector((0, .16, .03))
    cap(polso - Vector((0, .012, .006)), polso + (giu - polso) * .3, .02, .02)
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(materiale(nome + 'g', (.022, .022, .025), .95, bump=1., scala=330, var=.3, sheen=.7)); h = bpy.data.objects.new(nome + 'g', me); bpy.context.scene.collection.objects.link(h); h.parent = g; me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    fel = materiale(nome + 'f', (.20, .21, .23), .95, bump=.8, scala=240, var=.3, sheen=.3); buio = materiale(nome + 'n', (.02, .02, .02), 1.); d = giu - polso; pts = [polso + d * t for t in (.16, .2, .34, .38, .6, .85, 1.15, 1.17)]; tubo('manica', pts, 0, fel, g, chiuso=False, raggi=[.026, .029, .029, .034, .038, .040, .043, .039], seg=28); tubo('dentro', [pts[5], pts[5] + d * .02], .039, buio, g)
    return g


def rumore_piano(): pass


def luce(sc, sole=(-.55, .62, .56)):
    w = bpy.data.worlds.new('cielo'); sc.world = w; w.use_nodes = True; t = w.node_tree; n = t.nodes.new('ShaderNodeTexSky'); n.sky_type = 'MULTIPLE_SCATTERING'; n.sun_disc = False; d = B(sole).normalized(); n.sun_elevation = math.asin(d.z); n.sun_rotation = math.atan2(d.x, d.y); n.altitude = 200
    t.links.new(n.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = .1
    l = bpy.data.lights.new('sole', 'SUN'); l.energy = 9.5; l.angle = .025; l.color = (1, .84, .64); o = bpy.data.objects.new('sole', l); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y')


def piazza(rad):
    cem = materiale('cemento', rough=.62, img='cemento.png', bump=.35, scala=160, uv=True)
    oggetto('terra', [(-9, 0, -4), (9, 0, -4), (9, 0, 9), (-9, 0, 9)], [(0, 3, 2, 1)], cem, rad, uv=lambda p, q: (p[0] / 6, p[2] / 6), liscio=False)
    scatola('muro', 18, 2.4, .3, materiale('muro', rough=.85, img='muro.png', bump=.7, scala=90, uv=True), 0, 0, -3.6, rad, .01); scatola('cimasa', 18, .1, .42, materiale('cim', (.42, .4, .38), .8, bump=.4, var=.2), 0, 2.4, -3.6, rad, .01)
    gradino = materiale('gradino', (.45, .44, .42), .7, bump=.35, var=.25, scala=50)
    scatola('muretto', 5.2, .45, .7, gradino, -4.6, 0, -2.6, rad, .015); scatola('muretto2', 4.2, .3, .9, gradino, 4.9, 0, -2.4, rad, .015)
    alberi(rad)


def alberi(rad, z=-7.5):
    random.seed(4); fog = materiale('foglie', (.075, .13, .035), .8, var=.5, scala=20); tr = materiale('tronco', (.12, .08, .05), .9)
    for x in (-7.5, -4.4, -1.2, 2.3, 5.2, 8.4):
        zz = z - random.random() * 2; h = 3.4 + random.random() * 1.3; tubo('tr', [(x, 0, zz), (x + .1, h, zz)], .11, tr, rad, seg=10)
        v, f = [], []
        for i in range(2600):
            a = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized() * (random.random() ** .4) * 1.55; c = Vector((x, h + .6, zz)) + Vector((a.x, a.y * .8, a.z)); n = Vector((random.random() - .5, random.random() - .5, random.random() - .5)).normalized(); u = n.orthogonal().normalized() * .1; w = n.cross(u); k = len(v); v += [c - u, c - w * .6, c + u, c + w * .6]; f.append((k, k + 1, k + 2, k + 3))
        oggetto('chioma', v, f, fog, rad, liscio=False)


def acciaio(): return materiale('acciaio', (.6, .6, .61), .32, 1., var=.3, scala=120)


def rail(rad):
    m = materiale('blu', (.03, .12, .62), .32, .0, var=.18, scala=60, coat=.6); lu = materiale('lucido', (.62, .63, .66), .22, 1., var=.35, scala=200)
    tubo('tubo', [(-1.2, .39, 0), (1.2, .39, 0)], .03, m, rad, seg=40); tubo('consumo', [(-1.15, .3915, 0), (1.15, .3915, 0)], .0292, lu, rad, seg=40)
    for x in (-.95, 0, .95): scatola('gamba', .045, .37, .045, m, x, 0, 0, rad); scatola('piede', .09, .014, .5, m, x, 0, 0, rad); [tubo('bullone', [(x, .014, z), (x, .024, z)], .011, lu, rad, seg=6) for z in (-.21, .21)]


def cassa(rad):
    scatola('box', 1.9, .398, .8, materiale('box', rough=.6, img='box.png', bump=.3, scala=120, uv=True), 0, 0, -.4, rad, .003); a = acciaio()
    scatola('ang1', 1.9, .006, .05, a, 0, .3955, -.0235, rad, .001); scatola('ang2', 1.9, .05, .006, a, 0, .351, .0005, rad, .001); scatola('ang3', 1.9, .006, .05, a, 0, .3955, -.7765, rad, .001)


def pad(rad):
    scatola('pad', 1.84, .178, 1.7, materiale('pad', rough=.6, img='pad.png', bump=.3, scala=120, uv=True), 0, 0, 0, rad, .004); a = acciaio()
    for s in (-1, 1): scatola('a', .05, .006, 1.7, a, s * .896, .1755, 0, rad, .001); scatola('b', .006, .05, 1.7, a, s * .92, .131, 0, rad, .001)
    scatola('c', 1.84, .006, .05, a, 0, .1755, .826, rad, .001); scatola('d', 1.84, .05, .006, a, 0, .131, .85, rad, .001)


def quarter(rad):
    R, H = 2.2, 1.6; A = math.acos(1 - H / R); n = 48; W = 5.2; v, f = [], []
    for i in range(n + 1): a = A * (1 - i / n); y, z = R * (1 - math.cos(a)), R * (math.sin(A) - math.sin(a)); v += [(-W, y, z), (W, y, z)]
    f = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)]; zf = R * math.sin(A)
    oggetto('curva', v, f, materiale('curva', rough=.38, img='curva.png', bump=.12, scala=60, uv=True, coat=.15), rad, uv=lambda p, q: (p[0] / (2 * W) + .5, 1 - math.asin(max(-1, min(1, (zf - p[2]) / R))) / A if True else 0))
    leg = materiale('pedana', rough=.6, img='pedana.png', bump=.25, scala=80, uv=True); scatola('pedana', 2 * W, .04, 1.5, leg, 0, H - .04, -.75, rad, .002); tubo('coping', [(-W, 1.6, -.004), (W, 1.6, -.004)], .026, acciaio(), rad, seg=36)
    fer = materiale('ringhiera', (.05, .05, .055), .4, .8);
    for y in (2.15, 2.65): tubo('r', [(-W, y, -1.46), (W, y, -1.46)], .02, fer, rad)
    for x in np.arange(-W, W + .1, 1.3): tubo('p', [(x, 1.6, -1.46), (x, 2.65, -1.46)], .02, fer, rad)
    cem = materiale('cemento', rough=.62, img='cemento.png', bump=.35, scala=160, uv=True); oggetto('terra', [(-14, 0, -12), (14, 0, -12), (14, 0, 12), (-14, 0, 12)], [(0, 3, 2, 1)], cem, rad, uv=lambda p, q: (p[0] / 6, p[2] / 6), liscio=False)
    scatola('muro', 18, 3.4, .3, materiale('muro', rough=.85, img='muro.png', bump=.7, scala=90, uv=True), -1, 0, -4.2, rad, .01); alberi(rad, -6.4)


def costruisci(scena):
    svuota(); sc = bpy.context.scene; rad = vuoto('RADICE'); rad.rotation_euler = (PI / 2, 0, 0)
    if scena == 'V': quarter(rad); luce(sc, (.42, .6, .62))
    else: piazza(rad); {'r': rail, 'b': cassa, 'M': pad, 'F': lambda r: None}[scena](rad); luce(sc)
    mob = dict(tav=tavola(rad), tf=truck(rad, 'TF'), tr=truck(rad, 'TR'), fr=scarpa(rad, 'FR', (.47, .05, .008)), re=scarpa(rad, 'RE', (.47, .05, .008)), presa=mano(rad, 'PRESA', 'presa'), appoggio=mano(rad, 'APPOGGIO', 'appoggio'))
    for o in mob.values(): o.rotation_mode = 'QUATERNION'
    return sc, rad, mob
