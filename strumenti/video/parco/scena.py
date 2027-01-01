"""La scena in Blender: tavola, scarpe, mani, strutture e luce. Coordinate come in moto.js (metri, y in alto):
tutto sta sotto un oggetto RADICE ruotato, cosi' x,y,z di moto.js diventano x,-z,y di Blender."""
import bpy, bmesh, math, random, os
from mathutils import Vector, Quaternion, Matrix
import numpy as np

PI = math.pi
TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
def trova(n): f = os.path.join(TEX, n); return f if os.path.exists(f) else f[:-3] + 'webp'
B = lambda v: Vector((v[0], -v[2], v[1]))  # da moto.js a Blender


def svuota():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def materiale(nome, base=(.8, .8, .8), rough=.6, metal=0., bump=0., scala=60., var=0., img=None, coat=0., sheen=0., spec=.5, uv=False, alt=None, dist=.01, ao=.55, aod=.035, fibra=0., pori=0.):
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links.new
    b.inputs['Base Color'].default_value = (*base, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Specular IOR Level'].default_value = spec
    c = t.nodes.new('ShaderNodeTexCoord'); co = c.outputs['UV'] if uv else c.outputs['Object']
    if img:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(trova(img), check_existing=True); i.interpolation = 'Cubic'; L(c.outputs['UV'], i.inputs[0]); src = i.outputs[0]
    else: src = None
    if var:
        n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scala * .12; n.inputs['Detail'].default_value = 8; L(co, n.inputs['Vector'])
        r = t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = .3; r.inputs[2].default_value = .7; r.inputs[3].default_value = 1 - var; r.inputs[4].default_value = 1 + var * .5; L(n.outputs[0], r.inputs[0])
        h = t.nodes.new('ShaderNodeHueSaturation'); h.inputs['Color'].default_value = (*base, 1); L(r.outputs[0], h.inputs['Value'])
        if src: L(src, h.inputs['Color'])
        src = h.outputs[0]
        q = t.nodes.new('ShaderNodeMapRange'); q.inputs[3].default_value = max(0, rough - .14); q.inputs[4].default_value = min(1, rough + .12); L(n.outputs[0], q.inputs[0]); L(q.outputs[0], b.inputs['Roughness'])
    if pori: # granelli e buchini del cemento
        vo = t.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 210; L(c.outputs['Object'], vo.inputs['Vector']); sp = t.nodes.new('ShaderNodeSeparateColor'); L(vo.outputs['Color'], sp.inputs[0]); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .0; mr.inputs[2].default_value = 1.; mr.inputs[3].default_value = 1 - pori; mr.inputs[4].default_value = 1 + pori * .7; L(sp.outputs[0], mr.inputs[0]); hh = t.nodes.new('ShaderNodeHueSaturation'); hh.inputs['Color'].default_value = (*base, 1); L(mr.outputs[0], hh.inputs['Value'])
        if src: L(src, hh.inputs['Color'])
        src = hh.outputs[0]
    if ao: # lo sporco si ferma dove la luce arriva poco
        A = t.nodes.new('ShaderNodeAmbientOcclusion'); A.samples = 1; A.inputs['Distance'].default_value = aod; g = t.nodes.new('ShaderNodeMapRange'); g.inputs[1].default_value = .25; g.inputs[2].default_value = .92; g.inputs[3].default_value = 1 - ao; g.inputs[4].default_value = 1.; L(A.outputs['AO'], g.inputs[0]); mm = t.nodes.new('ShaderNodeHueSaturation'); mm.inputs['Color'].default_value = (*base, 1); L(g.outputs[0], mm.inputs['Value'])
        if src: L(src, mm.inputs['Color'])
        src = mm.outputs[0]
    if src: L(src, b.inputs['Base Color'])
    giu = None
    if alt:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(trova(alt), check_existing=True); i.image.colorspace_settings.name = 'Non-Color'; i.interpolation = 'Cubic'; L(c.outputs['UV'], i.inputs[0]); u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = 1.; u.inputs['Distance'].default_value = dist; L(i.outputs[0], u.inputs['Height']); L(u.outputs[0], b.inputs['Normal']); giu = u.outputs[0]
    if fibra: # pelo scamosciato: fili corti in una direzione
        mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, .35, 1); L(c.outputs['Object'], mp.inputs[0]); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1500; n.inputs['Detail'].default_value = 3; L(mp.outputs[0], n.inputs['Vector']); u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = fibra; u.inputs['Distance'].default_value = .0008; L(n.outputs[0], u.inputs['Height'])
        if giu: L(giu, u.inputs['Normal'])
        L(u.outputs[0], b.inputs['Normal']); giu = u.outputs[0]
    if bump:
        n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scala; n.inputs['Detail'].default_value = 5; L(co, n.inputs['Vector']); u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .004; L(n.outputs[0], u.inputs['Height']); L(u.outputs[0], b.inputs['Normal'])
        if giu: L(giu, u.inputs['Normal'])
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
    brilla(grip); strati(legno); spigolo(legno)
    d = oggetto('deck', v, f, [grip, graf, legno], g, idx, uv=lambda p, pol: (p[0] / (2 * L) + .5, p[2] / (2 * W) + .5));
    for p in d.data.polygons:
        if p.material_index == 2:
            for li, vi in zip(p.loop_indices, p.vertices): d.data.uv_layers[0].data[li].uv = (d.data.vertices[vi].co.x * 3 + d.data.vertices[vi].co.z * 3, 1. if vi < n else 0.)
    met = materiale('metallo', (.62, .63, .65), .3, 1., var=.25, scala=250); gom = materiale('gomma', (.8, .12, .05), .5); ruo = materiale('ruota', (.86, .83, .74), .42, var=.12, scala=120); vite = materiale('vite', (.75, .75, .77), .25, 1.); cus = materiale('cuscinetto', (.05, .05, .06), .4, .4)
    for s in (-1, 1):
        scatola('base', .082, .011, .055, met, s * .196, -.0175, 0, g, .003); tubo('perno', [(s * .172, -.016, 0), (s * .180, -.05, 0)], .0046, vite, g, seg=10)
        for a in (-.027, .027):
            for z in (-.021, .021): tubo('vite', [(s * .196 + a, .0058, z), (s * .196 + a, .0072, z)], .0042, vite, g, seg=10)
    return g


def brilla(m): # carta abrasiva: granelli che luccicano, polvere e consumo dove stanno i piedi
    t = m.node_tree; L = t.links.new; b = t.nodes['Principled BSDF']; c = t.nodes.new('ShaderNodeTexCoord').outputs['Object']; vo = t.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 1500; L(c, vo.inputs['Vector']); sp = t.nodes.new('ShaderNodeSeparateColor'); L(vo.outputs['Color'], sp.inputs[0]); gt = t.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = .985; L(sp.outputs[0], gt.inputs[0])
    n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 16; n.inputs['Detail'].default_value = 9; n.inputs['Roughness'].default_value = .72; L(c, n.inputs['Vector']); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .5; mr.inputs[2].default_value = .82; mr.inputs[4].default_value = .55; L(n.outputs[0], mr.inputs[0]); mx = t.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[7].default_value = (.21, .185, .155, 1); old = b.inputs['Base Color'].links[0].from_socket; L(old, mx.inputs[6]); L(mr.outputs[0], mx.inputs[0]); m2 = t.nodes.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.inputs[7].default_value = (.4, .4, .43, 1); L(mx.outputs[2], m2.inputs[6]); L(gt.outputs[0], m2.inputs[0]); L(m2.outputs[2], b.inputs['Base Color'])


def strati(m): # sette fogli di acero, uno tinto
    t = m.node_tree; L = t.links.new; b = t.nodes['Principled BSDF']; u = t.nodes.new('ShaderNodeSeparateXYZ'); L(t.nodes.new('ShaderNodeTexCoord').outputs['UV'], u.inputs[0]); cr = t.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'; e = cr.color_ramp.elements; F = [(.60, .36, .17), (.42, .22, .09), (.64, .40, .20), (.62, .05, .03), (.62, .38, .18), (.40, .21, .09), (.63, .39, .19)]
    while len(e) < 7: e.new(.5)
    for i, f in enumerate(F): e[i].position = i / 7; e[i].color = (*f, 1)
    L(u.outputs[1], cr.inputs[0]); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 420; mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value = .7; mr.inputs[4].default_value = 1.2; L(n.outputs[0], mr.inputs[0]); h = t.nodes.new('ShaderNodeHueSaturation'); L(cr.outputs[0], h.inputs['Color']); L(mr.outputs[0], h.inputs['Value']); L(h.outputs[0], b.inputs['Base Color'])


def spigolo(m, r=.0025):
    t = m.node_tree; b = t.nodes['Principled BSDF']; w = t.nodes.new('ShaderNodeBevel'); w.samples = 2; w.inputs['Radius'].default_value = r; l = b.inputs['Normal'].links
    if l: t.links.new(w.outputs[0], l[0].from_node.inputs['Normal'])
    else: t.links.new(w.outputs[0], b.inputs['Normal'])


def tornio(nome, prof, c, lato, m, padre, seg=40, liscio=True): # pezzo tornito attorno all'assale: prof = [(distanza verso l'esterno, raggio)], c = centro (x, y, z)
    v, f = [], []; n = len(prof)
    for a, r in prof: v += [(c[0] + math.cos(2 * PI * k / seg) * r, c[1] + math.sin(2 * PI * k / seg) * r, c[2] + lato * a) for k in range(seg)]
    for i in range(n - 1):
        for k in range(seg): k2 = (k + 1) % seg; q = (i * seg + k, i * seg + k2, (i + 1) * seg + k2, (i + 1) * seg + k); f.append(q if lato > 0 else q[::-1])
    return oggetto(nome, v, f, m, padre, liscio=liscio)


def truck(rad, nome):
    """la parte che si muove: gancio, assale, ruote e gommini, attorno al perno (0,0,0). x verso la punta della tavola"""
    g = vuoto(nome, rad); Y = -.0605 + .042; met = materiale('metallo', (.62, .63, .65), .3, 1., var=.25, scala=250); gom = materiale('gomma', (.8, .12, .05), .5); ruo = materiale('ruota', (.86, .83, .74), .42, var=.12, scala=120); vite = materiale('vite', (.75, .75, .77), .25, 1.); cus = materiale('cuscinetto', (.05, .05, .06), .4, .4)
    stampa = materiale('stampa', (.85, .22, .03), .5); ruo = materiale('ruota2', (.84, .80, .70), .5, var=.4, scala=90, bump=.15); tubo('dadoP', [(-.0085, -.016, 0), (-.0068, -.0225, 0)], .0075, vite, g, seg=6)
    Hp = [(-.066, 0, .0085), (-.058, 0, .0094), (-.050, .0006, .0098), (-.034, .0030, .0122), (-.022, .0052, .0142), (-.010, .0082, .0178), (0, .0090, .0186), (.010, .0082, .0178), (.022, .0052, .0142), (.034, .0030, .0122), (.050, .0006, .0098), (.058, 0, .0094), (.066, 0, .0085)]; zz = np.linspace(-.066, .066, 41); tubo('hanger', [(0, Y + float(np.interp(z, [h[0] for h in Hp], [h[1] for h in Hp])), float(z)) for z in zz], .01, met, g, raggi=[float(np.interp(z, [h[0] for h in Hp], [h[2] for h in Hp])) for z in zz], seg=32); tubo('asse', [(0, Y, -.100), (0, Y, .100)], .0036, vite, g)
    tubo('punta', [(.002 + .014 * t, Y + .012 + (-Y) * t, 0) for t in np.linspace(0, 1, 9)], .006, met, g, raggi=[.0112 - .0055 * t for t in np.linspace(0, 1, 9)], seg=24)
    botte = lambda a, b, r0, r1, nm: tubo(nm, [tuple(Vector(a).lerp(Vector(b), t)) for t in np.linspace(0, 1, 11)], 0, gom, g, raggi=[(r0 + (r1 - r0) * t + .0016 * math.sin(PI * t)) * (.90 if t in (0, 1) else 1) for t in np.linspace(0, 1, 11)], seg=32)
    botte((-.0165, .013, 0), (-.0115, -.006, 0), .0100, .0106, 'gommino'); botte((-.0105, -.0085, 0), (-.0085, -.016, 0), .0104, .0082, 'gommino2'); tubo('tazza', [(-.0169, .0145, 0), (-.0163, .0122, 0)], .0112, vite, g, seg=32); tubo('tazza2', [(-.0086, -.0158, 0), (-.0082, -.0172, 0)], .0088, vite, g, seg=32)
    anello = materiale('anello', (.72, .73, .75), .16, 1., var=.12, scala=300); tappo = materiale('tappo', (.86, .10, .03), .38, coat=.3); dado = materiale('dadoR', (.66, .67, .70), .24, 1., bump=.1, scala=400); nylon = materiale('nylon', (.03, .16, .72), .45); filo = materiale('filetto', (.42, .42, .44), .3, 1.); mozzo = materiale('mozzo', (.80, .76, .66), .55)
    for z in (-1, 1):
        r = .0275; C = (0, Y, z * .0895)
        # la ruota: battistrada, spalla tonda, faccia un po' scavata e sede del cuscinetto
        tornio('ruota', [(-.0128, .0113), (-.0150, .0120), (-.0161, .0140), (-.0166, .0185), (-.0160, .0225), (-.0138, .0258), (-.0100, .0273), (-.0060, r), (.0060, r), (.0100, .0273), (.0138, .0258), (.0160, .0225), (.0166, .0185), (.0161, .0140), (.0150, .0120), (.0128, .0113), (.0090, .0112)], C, z, ruo, g, 56)
        tornio('stampa', [(.01662, .0204), (.01668, .0199), (.01668, .0190), (.01664, .0185)], C, z, stampa, g, 56)
        for l, c in ((z, .0124), (-z, .0124)): # un cuscinetto per parte: anello fuori, schermo di gomma, anello dentro
            tornio('cusF', [(c - .0060, .0112), (c - .0003, .0112), (c, .0109), (c, .0099), (c - .0004, .0096)], C, l, anello, g, 48); tornio('cusS', [(c - .0005, .0097), (c - .0002, .0090), (c - .0002, .0066), (c - .0005, .0059)], C, l, tappo, g, 48); tornio('cusD', [(c - .0004, .0060), (c, .0057), (c, .0044), (c - .0005, .0040)], C, l, anello, g, 40)
        c = .0124; tornio('rondella', [(c, .0062), (c + .0009, .0062), (c + .0011, .0059), (c + .0011, .0038)], C, z, anello, g, 32)
        tornio('dado', [(c + .0011, .0068), (c + .0016, .0073), (c + .0058, .0073), (c + .0064, .0068)], C, z, dado, g, 6, False); tornio('dadoT', [(c + .0064, .0068), (c + .0066, .0060), (c + .0074, .0056), (c + .0075, .0050)], C, z, dado, g, 30); tornio('nylon', [(c + .0074, .0051), (c + .0076, .0047), (c + .0073, .0038)], C, z, nylon, g, 30)
        q = [(c + .0040 + i * .00045, .0040 if i % 2 else .0036) for i in range(15)]; tornio('filetto', q + [(q[-1][0] + .0005, .0031), (q[-1][0] + .0006, .0001)], C, z, filo, g, 24)
    return g


def morbida(P, n=24): # linea spezzata -> curva
    P = [Vector(p) for p in P]; out = []
    for i in range(n):
        x = i / (n - 1) * (len(P) - 1); j = min(int(x), len(P) - 2); t = x - j; a, b, c, d = P[max(0, j - 1)], P[j], P[j + 1], P[min(len(P) - 1, j + 2)]; out.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out


OCRA, PANNA, GOMMA_, CARB = (.62, .30, .035), (.80, .74, .62), (.40, .19, .07), (.030, .028, .032) # la tavolozza di chi skata: la stessa della tavola e dell'app


def scarpa(rad, nome, colore=OCRA, suola=PANNA, striscia=CARB):
    """scarpa da skate bassa: tomaia scamosciata, puntale e riporti cuciti, linguetta imbottita, suola piatta incollata. y = 0 sotto la suola, punta verso +z"""
    from mathutils.bvhtree import BVHTree
    g = vuoto(nome, rad); I = lambda x, X, Y: float(np.interp(x, X, Y))
    # forma vista dall'alto (interno e esterno diversi, come un piede vero) e profilo
    Z = [-.148, -.144, -.134, -.115, -.085, -.05, -.01, .03, .065, .095, .118, .134, .144, .149]
    ES = [.0135, .0205, .0270, .0325, .0345, .0345, .0375, .0435, .0480, .0480, .0425, .0325, .0205, .003]; IN = [.0135, .0205, .0270, .0315, .0325, .0310, .0315, .0365, .0420, .0425, .0370, .0275, .0165, .003]
    if nome.startswith('RE'): ES, IN = IN, ES # sinistro davanti, destro dietro
    TOP = [.052, .072, .083, .087, .087, .0865, .078, .0665, .057, .0505, .0465, .042, .036, .030]; b0 = .021; NZ, K = 84, 34
    zs = [-.148 + .297 * (.5 - .5 * math.cos(PI * i / (NZ - 1))) for i in range(NZ)]
    liscia = lambda Y: (lambda y: np.convolve(np.pad(y, 2, 'edge'), [.1, .22, .36, .22, .1], 'valid'))(np.interp(np.linspace(-.148, .149, 200), Z, Y))
    tab = {n_: liscia(Y) for n_, Y in (('e', ES), ('i', IN), ('t', TOP))}; q = lambda n_, z: float(np.interp(z, np.linspace(-.148, .149, 200), tab[n_])); molla = lambda z: .010 * max(0, (z - .07) / .079) ** 2 # la punta si alza un filo
    def sez(z, k): # k = 0..K-1 da un fianco all'altro passando sopra
        t = PI * k / (K - 1); c, s_ = math.cos(t), math.sin(t); w = q('e', z) if c > 0 else q('i', z); h = q('t', z) - b0; e = 2.5 if z > .03 else 2.9 - .6 * max(0, (z + .02) / .05)
        x = math.copysign(abs(c) ** (2 / e), c) * w; y = b0 + h * abs(s_) ** (2 / 2.1); x *= 1 - .34 * (max(0, y - b0) / h) ** 2.2 * (1 if z < .02 else .75); gr = sum(-.0013 * math.exp(-((z - c_ - .006 * (x / .04) ** 2) / .0032) ** 2) + .0008 * math.exp(-((z - c_ - .006 - .006 * (x / .04) ** 2) / .003) ** 2) for c_ in (.040, .053)) * max(0, s_) ** .5; return (x, y + molla(z) + gr, z)
    v, f = [sez(z, k) for z in zs for k in range(K)], [(a * K + k, a * K + k + 1, (a + 1) * K + k + 1, (a + 1) * K + k) for a in range(NZ - 1) for k in range(K - 1)] + [tuple(range(K))[::-1], tuple((NZ - 1) * K + k for k in range(K))]
    scuro = tuple(c * .62 for c in colore); pelle = materiale(nome + 'p', colore, .96, bump=.22, scala=150, var=.38, sheen=.3, fibra=.55, ao=.5); ripor = materiale(nome + 'q', scuro, .96, bump=.25, scala=170, var=.38, sheen=.3, fibra=.6, ao=.5); nero = materiale(nome + 'd', striscia, .8, bump=.3, scala=420, var=.3, ao=.4); fod = materiale(nome + 'n', (.055, .05, .05), .97, bump=.5, scala=900, sheen=.4)
    gomma = materiale(nome + 's', suola, .6, bump=.10, scala=500, var=.22, ao=.6); filo = materiale(nome + 'filo', PANNA, .7, ao=.25); trama = materiale(nome + 'l', PANNA, .85, bump=.8, scala=1300, var=.12, sheen=.25)
    tom = oggetto('tomaia', v, f, pelle, g)
    consumo(pelle, 1 if nome.startswith('FR') else -1, .55 if nome.startswith('FR') else .22); consumo(ripor, 1 if nome.startswith('FR') else -1, .9 if nome.startswith('FR') else .35); sporco(gomma)
    bvh = BVHTree.FromPolygons([Vector(p) for p in v], f)
    def su_pelle(p, d): h = bvh.ray_cast(Vector(p), Vector(d).normalized()); return (h[0], h[1] if h[1].dot(Vector(d)) < 0 else -h[1]) if h[0] else None
    fianco = lambda s_, z, y: su_pelle((s_ * .2, y, z), (-s_, 0, 0)); sopra = lambda x, z: su_pelle((x, .25, z), (0, -1, 0))
    def toppa(nome_, G_, mat, sp=.0013): # griglia di punti sulla pelle -> pezzo cucito sopra, con il suo spessore
        R_, C_ = len(G_), len(G_[0]); u = G_[0][0]
        for r in range(R_):
            for c in range(C_): u = G_[r][c] = G_[r][c] or u
        a = [tuple(p + n_ * sp) for r in G_ for p, n_ in r] + [tuple(p - n_ * .001) for r in G_ for p, n_ in r]; N_ = R_ * C_; ff = [(r * C_ + c, r * C_ + c + 1, (r + 1) * C_ + c + 1, (r + 1) * C_ + c) for r in range(R_ - 1) for c in range(C_ - 1)]
        giro = [c for c in range(C_)] + [r * C_ + C_ - 1 for r in range(1, R_)] + [(R_ - 1) * C_ + c for c in range(C_ - 2, -1, -1)] + [r * C_ for r in range(R_ - 2, 0, -1)]; o = oggetto(nome_, a, ff + [(p, p2, N_ + p2, N_ + p) for p, p2 in zip(giro, giro[1:] + giro[:1])], mat, g); return o
    pv, pf_ = [], []
    def cuci(pts, passo=.0036, lung=.0025, rr=.00048, alto=.0013):
        P_ = [q_ for q_ in pts if q_]; d = [0.]
        for a, b in zip(P_, P_[1:]): d.append(d[-1] + (b[0] - a[0]).length)
        def at(x): i_ = max(0, min(len(P_) - 2, int(np.searchsorted(d, x)) - 1)); k = (x - d[i_]) / max(1e-9, d[i_ + 1] - d[i_]); return P_[i_][0].lerp(P_[i_ + 1][0], k), P_[i_][1].lerp(P_[i_ + 1][1], k).normalized()
        x = 0.
        while x + lung < d[-1]:
            (a, na), (b, nb) = at(x), at(x + lung); t = (b - a).normalized(); s_ = t.cross(na).normalized(); k = len(pv)
            for q_, nn, z_ in ((a, na, alto - .0004), ((a + b) / 2, na, alto + rr * 1.1), (b, nb, alto - .0004)):
                for j_ in range(6): w = 2 * PI * j_ / 6; pv.append(tuple(q_ + nn * (z_ + math.sin(w) * rr) + s_ * math.cos(w) * rr))
            for r_ in range(2):
                for j_ in range(6): pf_.append((k + r_ * 6 + j_, k + r_ * 6 + (j_ + 1) % 6, k + r_ * 6 + 6 + (j_ + 1) % 6, k + r_ * 6 + 6 + j_))
            x += passo
    # puntale: un arco pulito da un fianco all'altro. bz(k) = dove comincia
    inizio = lambda t: .083 - .030 * (abs(t) ** 2.2); T_ = np.linspace(-1, 1, 30)
    def pel(t, z): a = PI / 2 - t * PI / 2 * .985; w = .2; return su_pelle((math.cos(a) * w, .03 + molla(z) + math.sin(a) * w * .8, z), (-math.cos(a), -math.sin(a) * .8, 0))
    toppa('puntale', [[pel(t, inizio(t) + (.1390 - inizio(t)) * r / 13) for t in T_] for r in range(14)], ripor)
    for off in (.003, .0062): cuci([pel(t, inizio(t) + off) for t in np.linspace(-.97, .97, 60)])
    # riporto sul tallone, fascia laterale e mascherina dei lacci
    for s_ in (-1, 1):
        toppa('tallone', [[fianco(s_, z, .0225 + (min(.080, q('t', z) - .006) - .0225) * u) for u in np.linspace(0, 1, 9)] for z in np.linspace(-.143, -.093 , 9)], ripor)
        for off in (.0028, .006): cuci([fianco(s_, -.093 - off, y) for y in np.linspace(.024, .078, 22)])
        # la nostra striscia: un fulmine piatto, cucito
        su = lambda t: .036 + .030 * t; pt_ = [(-.088, .030, .044), (-.055, .036, .052), (-.030, .044, .060), (-.024, .032, .049), (.004, .040, .0535), (.034, .0285, .0355)]
        toppa('striscia', [[fianco(s_, I(x_, range(6), [p[0] for p in pt_]), I(x_, range(6), [p[1] for p in pt_]) + (I(x_, range(6), [p[2] for p in pt_]) - I(x_, range(6), [p[1] for p in pt_])) * u) for u in np.linspace(0, 1, 5)] for x_ in np.linspace(0, 5, 34)], nero, .0011)
        toppa('lacciera', [[sopra(s_ * (.0135 + .0135 * u + .004 * r / 11), -.043 + .088 * r / 11) for u in np.linspace(0, 1, 5)] for r in range(12)], ripor, .0016); cuci([sopra(s_ * (.0255 + .004 * r / 29), -.041 + .084 * r / 29) for r in range(30)], alto=.0016); cuci([sopra(s_ * (.0150 + .004 * r / 29), -.041 + .084 * r / 29) for r in range(30)], alto=.0016)
    # linguetta sul tallone: chiude il dietro
    toppa('linguettaT', [[su_pelle((x_ * (1 - .25 * u), .0215 + .0585 * u, -.3), (0, 0, 1)) or su_pelle((0, .03, -.3), (0, 0, 1)) for x_ in np.linspace(-.0165, .0165, 9)] for u in np.linspace(0, 1, 12)], nero, .0024)
    for q_ in (-.0135, .0135): cuci([su_pelle((q_ * (1 - .25 * u), .025 + .052 * u, -.3), (0, 0, 1)) for u in np.linspace(0, 1, 22)], alto=.0024)
    oggetto('cuciture', pv, pf_, filo, g)
    # suola: contorno del piede piu' un bordo, fianco dritto, spigolo smussato, sotto a scacchi di para
    M = 90; cont = []
    for k in range(M):
        t = 2 * PI * k / M; z = math.sin(t) * .1475; w = (q('e', z) if math.cos(t) > 0 else q('i', z)); cont.append((math.copysign(max(w, .002) + .0052 * min(1, abs(math.cos(t)) * 3), math.cos(t)) if abs(math.cos(t)) > 1e-6 else 0, z + math.copysign(.0055 * abs(math.sin(t)) ** 3, z)))
    liv = [(0, .955), (.0022, .988), (.0045, 1), (.0245, 1), (.0265, .990), (.0272, .965)]; v = [(a * sc, y + molla(b), b * (1 - (1 - sc) * .5)) for y, sc in liv for a, b in cont]; f = [(r * M + k, r * M + (k + 1) % M, (r + 1) * M + (k + 1) % M, (r + 1) * M + k) for r in range(5) for k in range(M)]; c0 = len(v); v.append((0, 0, 0)); v.append((0, .0272, 0))
    f += [(c0, (k + 1) % M, k) for k in range(M)] + [(c0 + 1, 5 * M + k, 5 * M + (k + 1) % M) for k in range(M)]; caram = materiale(nome + 'k', GOMMA_, .7, var=.25, scala=90, bump=.35); so = oggetto('suola', v, f, [gomma, caram], g, [1] * M + [0] * (4 * M) + [1] * M + [0] * M)
    def giro(y, r_, mat, sc=1.0005, da=0, a=M, nm='riga'): c_ = [(p[0] * sc, y + molla(p[1]), p[1] * sc) for p in (cont + cont)[da:da + a + 2]]; tubo(nm, c_, r_, mat, g, chiuso=a < M, seg=6)
    giro(.0205, .0009, nero); giro(.0062, .0007, caram)
    for y in (.0098, .0126, .0154): giro(y, .0006, gomma, 1.0008, 12, 21, 'zigrino')
    # interno, bordo imbottito, linguetta
    n_ = 40; collo = []
    for i_ in range(n_ + 1): t = 2 * PI * i_ / n_; s_, c = math.sin(t), math.cos(t); collo.append((c * .0275, .0835 + .009 * max(0, -s_) ** 2 + .004 * max(0, s_) ** 2 - .0035 * abs(c) ** 3, -.083 + s_ * .043))
    tubo('collo', collo + collo[1:2], .0074, ripor, g, chiuso=False, seg=14); c2 = [(x * .80, y - .004, -.083 + (z + .083) * .84) for x, y, z in collo]; tubo('fodera', c2 + c2[1:2], .0068, fod, g, chiuso=False, seg=12); oggetto('dentro', [(x * .8, .076, -.083 + (z + .083) * .84) for x, y, z in collo[:-1]] , [tuple(range(n_))], fod, g)
    lg = []
    for r in range(12):
        z = .040 - .092 * r / 11; y = q('t', z) + .0002 if z > -.04 else q('t', -.04) + .0002 + (-.04 - z) * 1.9
        for c in range(7): x = (-1 + c / 3) * (.0195 + .002 * r / 11); lg.append((x, y - .0045 * (x / .02) ** 2 + .0022 * math.cos(x / .02 * 1.4), z))
    l_ = oggetto('lingua', lg, [(r * 7 + c, r * 7 + c + 1, (r + 1) * 7 + c + 1, (r + 1) * 7 + c) for r in range(11) for c in range(6)], pelle, g, sub=1); m_ = l_.modifiers.new('sp', 'SOLIDIFY'); m_.thickness = .0045; m_.offset = 1
    ott = materiale(nome + 'o', (.55, .52, .47), .35, 1.)
    for i_ in range(7): # lacci piatti, incrociati a coppie
        z = -.034 + i_ * .0118; ye = q('t', z); xe = .0205 + .0022 * i_ / 6
        for s_ in (-1, 1):
            h = sopra(s_ * xe, z)
            if h: tubo('occhiello', [tuple(h[0] + h[1] * .0018 + Vector((math.cos(w) * .0030, 0, math.sin(w) * .0030))) for w in [2 * PI * j_ / 12 for j_ in range(14)]], .0009, ott, g, chiuso=False, seg=6)
        nastro('laccio', morbida([(-xe, ye - .0025, z), (-.013, ye + .0078, z + .001), (0, ye + .0092, z + .002), (.013, ye + .0078, z + .001), (xe, ye - .0025, z)], 18), .0052, .0016, trama, g)
    piega(g); return g


def _macchia(t, c, scala, a, b, det=9): n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scala; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = .7; t.links.new(c, n.inputs['Vector']); m = t.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value = a; m.inputs[2].default_value = b; t.links.new(n.outputs[0], m.inputs[0]); return m.outputs[0]


def _sopra(m, fatt, col): # stende un colore sopra quello che c'e'
    t = m.node_tree; b = t.nodes['Principled BSDF']; x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[7].default_value = (*col, 1); t.links.new(b.inputs['Base Color'].links[0].from_socket, x.inputs[6]); t.links.new(fatt, x.inputs[0]); t.links.new(x.outputs[2], b.inputs['Base Color'])


def consumo(m, lato, forza): # il grip mangia lo scamosciato sul lato delle dita
    t = m.node_tree; L = t.links.new; c = t.nodes.new('ShaderNodeTexCoord').outputs['Object']; s = t.nodes.new('ShaderNodeSeparateXYZ'); L(c, s.inputs[0]); fz = t.nodes.new('ShaderNodeMapRange'); fz.inputs[1].default_value = .035; fz.inputs[2].default_value = .085; L(s.outputs[2], fz.inputs[0]); fx = t.nodes.new('ShaderNodeMapRange'); fx.inputs[1].default_value = .008 * lato; fx.inputs[2].default_value = .036 * lato; L(s.outputs[0], fx.inputs[0]); a = t.nodes.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; L(fz.outputs[0], a.inputs[0]); L(fx.outputs[0], a.inputs[1]); d = t.nodes.new('ShaderNodeMath'); d.operation = 'MULTIPLY'; L(a.outputs[0], d.inputs[0]); L(_macchia(t, c, 130, .38, .66), d.inputs[1]); e = t.nodes.new('ShaderNodeMath'); e.operation = 'MULTIPLY'; e.inputs[1].default_value = forza; L(d.outputs[0], e.inputs[0]); _sopra(m, e.outputs[0], (.20, .13, .075))


def sporco(m): # gomma segnata: grigio in basso e strisciate
    t = m.node_tree; L = t.links.new; c = t.nodes.new('ShaderNodeTexCoord').outputs['Object']; s = t.nodes.new('ShaderNodeSeparateXYZ'); L(c, s.inputs[0]); y = t.nodes.new('ShaderNodeMapRange'); y.inputs[1].default_value = .020; y.inputs[2].default_value = .002; L(s.outputs[1], y.inputs[0]); a = t.nodes.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; L(y.outputs[0], a.inputs[0]); L(_macchia(t, c, 60, .35, .72), a.inputs[1]); _sopra(m, a.outputs[0], (.16, .14, .12)); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 5, 1); L(c, mp.inputs[0]); b = t.nodes.new('ShaderNodeMath'); b.operation = 'MULTIPLY'; b.inputs[1].default_value = .7; L(_macchia(t, mp.outputs[0], 70, .60, .70, 4), b.inputs[0]); _sopra(m, b.outputs[0], (.10, .09, .085))


def nastro(nome, P, w, h, m, padre): # laccio piatto: sezione ovale larga w e alta h, sdraiata
    v, f = [], []; S_ = 10
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); lato = t.cross(Vector((0, 1, 0))); lato = lato.normalized() if lato.length > .05 else Vector((0, 0, 1)); su = lato.cross(t).normalized()
        for k in range(S_): a = 2 * PI * k / S_; v.append(p + lato * math.copysign(abs(math.cos(a)) ** .6, math.cos(a)) * w / 2 + su * math.sin(a) * h / 2)
    f = [(i * S_ + k, i * S_ + (k + 1) % S_, (i + 1) * S_ + (k + 1) % S_, (i + 1) * S_ + k) for i in range(len(P) - 1) for k in range(S_)] + [tuple(range(S_))[::-1], tuple((len(P) - 1) * S_ + k for k in range(S_))]; return oggetto(nome, v, f, m, padre)


L_GAMBA = .43
def jeans():
    m = materiale('jeans', (.030, .055, .125), .9, bump=.0, var=.0, sheen=.35, ao=.6, aod=.05); t = m.node_tree; L = t.links.new; b = t.nodes['Principled BSDF']; c = t.nodes.new('ShaderNodeTexCoord').outputs['UV']; hue = next(n for n in t.nodes if n.type == 'HUE_SAT')
    w = t.nodes.new('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'DIAGONAL'; w.inputs['Scale'].default_value = 330; w.inputs['Distortion'].default_value = 1.2; L(c, w.inputs['Vector']); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 9; n.inputs['Detail'].default_value = 8; L(c, n.inputs['Vector']); g = t.nodes.new('ShaderNodeAttribute'); g.attribute_name = 'usura'
    ad = t.nodes.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = .55; L(n.outputs[0], ad.inputs[0]); L(g.outputs['Fac'], ad.inputs[2]); cr = t.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; e[0].position = .12; e[0].color = (.012, .022, .055, 1); e[1].position = 1.; e[1].color = (.30, .40, .55, 1); k = e.new(.45); k.color = (.035, .065, .145, 1); L(ad.outputs[0], cr.inputs[0]); mx = t.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .28; L(cr.outputs[0], mx.inputs[6]); L(w.outputs[0], mx.inputs[7]); fi = t.nodes.new('ShaderNodeMapping'); fi.inputs['Scale'].default_value = (1, .12, 1); L(c, fi.inputs[0]); fn = t.nodes.new('ShaderNodeTexNoise'); fn.inputs['Scale'].default_value = 420; fn.inputs['Detail'].default_value = 4; L(fi.outputs[0], fn.inputs['Vector']); fm = t.nodes.new('ShaderNodeMapRange'); fm.inputs[1].default_value = .3; fm.inputs[2].default_value = .7; fm.inputs[3].default_value = .50; fm.inputs[4].default_value = 1.55; L(fn.outputs[0], fm.inputs[0]) # il filo bianco che spunta fra i blu
    f2 = t.nodes.new('ShaderNodeTexNoise'); f2.inputs['Scale'].default_value = 34; f2.inputs['Detail'].default_value = 9; f2.inputs['Roughness'].default_value = .75; L(c, f2.inputs['Vector']); g2 = t.nodes.new('ShaderNodeMapRange'); g2.inputs[1].default_value = .32; g2.inputs[2].default_value = .68; g2.inputs[3].default_value = .66; g2.inputs[4].default_value = 1.38; L(f2.outputs[0], g2.inputs[0]); mo = t.nodes.new('ShaderNodeMath'); mo.operation = 'MULTIPLY'; L(fm.outputs[0], mo.inputs[0]); L(g2.outputs[0], mo.inputs[1]); hs = t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = .82; L(mx.outputs[2], hs.inputs['Color']); L(mo.outputs[0], hs.inputs['Value']); L(hs.outputs[0], hue.inputs['Color'])
    u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .35; u.inputs['Distance'].default_value = .0006; L(w.outputs[0], u.inputs['Height']); L(u.outputs[0], b.inputs['Normal']); return m


def tela(nome, anelli, m, padre, U=64, seme=0, pieghe=(), righe=70): # tubo di stoffa: anelli = [y, raggio x, raggio z, spost. x, spost. z]; pieghe = [y, forza, quante, giro]
    R_ = random.Random(seme); v, f, us = [], [], []; N_ = righe; Y_ = [a[0] for a in anelli]; ig = lambda y, i: float(np.interp(y, Y_, [a[i] for a in anelli])); fasi = [R_.uniform(0, 6.28) for _ in range(12)]
    for i in range(N_ + 1):
        y = Y_[0] + (Y_[-1] - Y_[0]) * i / N_; rx, rz, ox, oz = (ig(y, j) for j in (1, 2, 3, 4))
        for k in range(U):
            a = 2 * PI * k / U; d = .0012 * math.sin(3 * a + fasi[0] + y * 9) + .0010 * math.sin(5 * a + fasi[1] - y * 14); rilievo = 0
            for j, (py, forza, passo, giro) in enumerate(pieghe): # pieghe orizzontali che si spengono girando attorno alla gamba
                x = (y - py - .012 * math.sin(a * 2 + fasi[j % 12])) / passo; val = math.exp(-x * x) * (.35 + .65 * max(0, math.cos(a - giro))); rilievo += forza * 1.45 * val
            d += rilievo; v.append((math.cos(a) * (rx + d) + ox, y, math.sin(a) * (rz + d) + oz)); us.append(max(0, rilievo) * 48 + .10 * math.sin(a * 2 + fasi[3]) * 1.)
    f = [(i * U + k, (i + 1) * U + k, (i + 1) * U + (k + 1) % U, i * U + (k + 1) % U) for i in range(N_) for k in range(U)]
    o = oggetto(nome, v, f, m, padre); l = o.data.uv_layers.new(name='UV')
    for p in o.data.polygons:
        for li, vi in zip(p.loop_indices, p.vertices): r, k = divmod(vi, U); u = k / U; u = u + 1 if u == 0 and any(q % U > U / 2 for q in p.vertices) else u; l.data[li].uv = (u * .45, v[vi][1])
    at = o.data.attributes.new('usura', 'FLOAT', 'POINT'); at.data.foreach_set('value', us); sd = o.modifiers.new('sp', 'SOLIDIFY'); sd.thickness = .0028; sd.offset = -1; return o


def stinco(rad, nome): # osso dalla caviglia (0,0,0) al ginocchio (0, L, 0); +z = verso le punte
    g = vuoto(nome, rad); calza = materiale('calza', PANNA, .95, bump=.5, scala=900, sheen=.4); tubo('caviglia', [(0, -.022, .0), (0, .03, -.002), (0, .12, -.004)], 0, calza, g, raggi=[.029, .028, .034], seg=24); g['box'] = [-.075, -.04, -.085, .075, L_GAMBA + .06, .09]; return g


def coscia(rad, nome): g = vuoto(nome, rad); g['box'] = [-.1, -.09, -.11, .1, L_GAMBA + .02, .1]; return g # dal ginocchio all'anca


def pantaloni(rad, sf, cf, of, nome):
    """la stoffa segue le ossa: orlo (in ritardo sulla caviglia), stinco, coscia. La chiave 'flesso' mette le grinze dietro il ginocchio e tira la stoffa davanti"""
    L_ = L_GAMBA; k_ = 1 if nome == 'F' else 2; A = [(-.040, .0600, .0715, 0, .004), (-.022, .0600, .0720, 0, .004), (-.012, .0585, .070, 0, .003), (.05, .0560, .067, 0, -.003), (.14, .0590, .070, 0, -.009), (.25, .0650, .0775, 0, -.011), (.34, .0655, .0750, 0, -.004), (L_, .0680, .0765, 0, .004), (L_ + .06, .0710, .0800, 0, .004), (L_ + .16, .0780, .0870, 0, .004), (L_ + .30, .0880, .0960, 0, -.002), (L_ * 2 + .03, .0960, .1040, 0, -.008)]
    base = [(.002, .0085, .0095, PI / 2), (.024, .0095, .010, 2.4), (.047, .0085, .010, .7), (.071, .0070, .011, 2.7), (.099, .0060, .013, .5), (.135, .0045, .016, 1.9), (.30, .003, .02, -PI / 2), (.385, .0045, .013, -1.9), (.415, .0045, .012, -1.2), (.447, .0045, .012, -1.9), (.55, .003, .02, .9), (.76, .005, .018, 1.2), (.80, .005, .018, 2.)]
    fless = [(.002, .0085, .0095, PI / 2), (.024, .0095, .010, 2.4), (.047, .0085, .010, .7), (.071, .0070, .011, 2.7), (.099, .0060, .013, .5), (.135, .0045, .016, 1.9), (.30, .004, .02, -PI / 2), (.375, .0075, .0105, -1.8), (.400, .0080, .0100, -1.35), (.424, .0085, .0100, -1.75), (.449, .0080, .0100, -1.4), (.474, .0070, .0110, -1.8), (.55, .004, .02, .9), (.745, .011, .012, 1.3), (.78, .013, .012, 1.8), (.812, .011, .012, 1.3)]
    m = jeans(); o = tela('gamba' + nome, A, m, rad, U=84, seme=k_, righe=190, pieghe=base); o2 = tela('tmp', A, m, rad, U=84, seme=k_, righe=190, pieghe=fless); sag = lambda a, b: a if a > 0 else b
    o.shape_key_add(name='Basis', from_mix=False); fk = o.shape_key_add(name='flesso', from_mix=False)
    for q, p in zip(fk.data, o2.data.vertices): q.co = p.co
    bpy.data.objects.remove(o2)
    ar = bpy.data.armatures.new('ossa' + nome); ao_ = bpy.data.objects.new('ossa' + nome, ar); bpy.context.scene.collection.objects.link(ao_); ao_.parent = rad; bpy.context.view_layer.objects.active = ao_; bpy.ops.object.mode_set(mode='EDIT')
    for n_, y in (('o', 0), ('s', 0), ('c', L_)): e = ar.edit_bones.new(n_); e.head = (0, y, 0); e.tail = (0, y + .2, 0); e.roll = 0
    bpy.ops.object.mode_set(mode='OBJECT')
    for n_, t in (('o', of), ('s', sf), ('c', cf)): c = ao_.pose.bones[n_].constraints.new('COPY_TRANSFORMS'); c.target = t
    sm = lambda u: (lambda u: u * u * (3 - 2 * u))(max(0, min(1, u)))
    def lega(ob):
        G_ = {n_: ob.vertex_groups.new(name=n_) for n_ in 'osc'}
        for v in ob.data.vertices:
            y = v.co.y; c = sm((y - (L_ - .085)) / .17); b = (1 - sm((y + .02) / .17)) * (1 - c)
            for n_, w in (('o', b), ('s', 1 - c - b), ('c', c)):
                if w > .001: G_[n_].add([v.index], w, 'REPLACE')
        md = ob.modifiers.new('ossa', 'ARMATURE'); md.object = ao_; md.use_deform_preserve_volume = True; ob.modifiers.move(len(ob.modifiers) - 1, 0)
    # cuciture: due file sul fianco esterno, una dentro, due giri sull'orlo. Seguono le pieghe della stoffa
    from mathutils.bvhtree import BVHTree
    U_ = 84; bv = BVHTree.FromPolygons([v.co.copy() for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons]); pv, pf = [], []
    def punto(y, a, oz=0): h = bv.ray_cast(Vector((math.cos(a) * .3, y, math.sin(a) * .3 + oz)), Vector((-math.cos(a), 0, -math.sin(a)))); return h[0] + Vector((math.cos(a), 0, math.sin(a))) * .0007 if h[0] else None
    def fila(P, passo=.0052, lung=.0036, rr=.00062):
        P = [p for p in P if p is not None]; d = [0.]
        for a, b in zip(P, P[1:]): d.append(d[-1] + (b - a).length)
        at = lambda x: (lambda i: P[i].lerp(P[i + 1], (x - d[i]) / max(1e-9, d[i + 1] - d[i])))(max(0, min(len(P) - 2, int(np.searchsorted(d, x)) - 1))); x = 0.
        while x + lung < d[-1]:
            a, b = at(x), at(x + lung); t = (b - a).normalized(); u = t.orthogonal().normalized(); w = t.cross(u); k = len(pv)
            for q in (a, b): pv.extend(tuple(q + u * math.cos(2 * PI * j / 5) * rr + w * math.sin(2 * PI * j / 5) * rr) for j in range(5))
            pf.extend((k + j, k + (j + 1) % 5, k + 5 + (j + 1) % 5, k + 5 + j) for j in range(5)); x += passo
    fuori_ = 0 if nome == 'F' else PI; ys = np.linspace(-.036, L_ * 2, 260)
    for da in (-.055, .055): fila([punto(y, fuori_ + da) for y in ys])
    fila([punto(y, fuori_ + PI + .05) for y in ys])
    for y in (-.0265, -.0215): fila([punto(y, 2 * PI * k / 120) for k in range(121)])
    cu = oggetto('cuc' + nome, pv, pf, materiale('impuntura', (.62, .30, .06), .7, ao=.2), rad); lega(cu); lega(o); o.name = 'gamba' + nome; ao_.hide_render = True; return o


def busto(rad, nome='BU'): # solo il bacino: chiude le gambe in alto, il resto e' fuori dall'inquadratura
    g = vuoto(nome, rad); tela('bacino', [(-.115, .075, .080, 0, -.012), (-.07, .150, .116, 0, -.014), (0, .176, .128, 0, -.014), (.07, .172, .122, 0, -.010), (.14, .164, .114, 0, -.002), (.20, .162, .112, 0, 0)], jeans(), g, seme=9, U=90, pieghe=[(-.05, .006, .016, 1.1), (-.02, .006, .018, 2.1), (.03, .004, .02, 1.), (-.03, .005, .02, -PI / 2)])
    g['box'] = [-.19, -.13, -.15, .19, .21, .13]; return g


def piega(g, z0=.045, z1=.085, gradi=40): # la scarpa si flette alla base delle dita: una forma chiave, comandata dal movimento
    A = math.radians(gradi)
    for o in g.children:
        if o.type != 'MESH': continue
        o.shape_key_add(name='Basis', from_mix=False); k = o.shape_key_add(name='piega', from_mix=False); k.slider_max = 1.5
        for i, q in enumerate(o.data.vertices):
            x, y, z = q.co; h = y - .002
            if z <= z0: continue
            u = min(1, (z - z0) / (z1 - z0)); a = A * u; R_ = (z1 - z0) / A; c = Vector((x, .002 + R_ * (1 - math.cos(a)), z0 + R_ * math.sin(a))) # arco, poi dritto
            t = Vector((0, math.sin(a), math.cos(a))); nn = Vector((0, math.cos(a), -math.sin(a))); k.data[i].co = c + nn * h + t * max(0, z - z1)


def mano(rad, nome, tipo, lato):
    """mano vera: ossa, polpastrelli, nocche, unghie. Le dita stanno ferme sull'appoggio, il palmo ruota col polso. lato = 1 destra, -1 sinistra"""
    from mathutils import noise
    g, pal = vuoto(nome, rad), vuoto(nome + 'pal', rad); v, f = [], []; S_ = lambda p: Vector((p[0] * lato, p[1], p[2])); unghie = []
    def cap(P, R_, piatto=1., seg=14): # catena di sfere e coni: un dito
        P = [S_(p) for p in P]; Q = []; rr = []
        for a, b, r0, r1 in zip(P, P[1:], R_, R_[1:]): n = 7; Q += [a.lerp(b, k / n) for k in range(n)]; rr += [r0 + (r1 - r0) * k / n for k in range(n)]
        Q.append(P[-1]); rr.append(R_[-1]); t0, t1 = (Q[0] - Q[1]).normalized(), (Q[-1] - Q[-2]).normalized(); Q = [Q[0] + t0 * rr[0] * .95, Q[0] + t0 * rr[0] * .6] + Q + [Q[-1] + t1 * rr[-1] * .55, Q[-1] + t1 * rr[-1] * .85, Q[-1] + t1 * rr[-1] * .98]; rr = [rr[0] * .2, rr[0] * .8] + rr + [rr[-1] * .84, rr[-1] * .5, rr[-1] * .12]; k0 = len(v); pa = None
        for q_, p in enumerate(Q):
            d = (Q[min(q_ + 1, len(Q) - 1)] - Q[max(q_ - 1, 0)]).normalized(); a = (d.orthogonal() if pa is None else pa - d * pa.dot(d)).normalized(); pa = a; b = d.cross(a)
            for k in range(seg): w = 2 * PI * k / seg; v.append(p + (a * math.cos(w) + b * math.sin(w)) * rr[q_])
        f.extend((k0 + q_ * seg + k, k0 + q_ * seg + (k + 1) % seg, k0 + (q_ + 1) * seg + (k + 1) % seg, k0 + (q_ + 1) * seg + k) for q_ in range(len(Q) - 1) for k in range(seg)); f.append(tuple(k0 + k for k in range(seg))[::-1]); f.append(tuple(k0 + (len(Q) - 1) * seg + k for k in range(seg)))
    if tipo == 'presa': # il bordo della tavola e' in (0,0,0) e la tavola sta verso -z: dita sotto che stringono, pollice sopra
        D = [(.0315, .92, .0082), (.0105, 1.03, .0087), (-.0105, .97, .0084), (-.0305, .80, .0074)] # indice, medio, anulare, mignolo
        for x, L_, r_ in D:
            m = (x, .0005 - abs(x) * .06, .034); cap([(x * .72, .040, .094), (x * .92, .020, .062), m], [.0125, .0118, r_ * 1.32]); p1 = (x * 1.03, -.0185, .034 - .036 * L_); p2 = (x * 1.03, -.0215, .034 - .064 * L_); p3 = (x * 1.0, -.0165, .034 - .085 * L_); cap([m, p1, p2, p3], [r_ * 1.28, r_ * 1.12, r_ * 1.0, r_ * .86])
        cap([(.026, .040, .086), (.0415, .0315, .060), (.0400, .0225, .030), (.0310, .0150, .002), (.0265, .0135, -.012)], [.0165, .0150, .0118, .0112, .0095]); cap([(.018, .034, .080), (.026, .020, .052)], [.017, .012]) # pollice e monte del pollice
        cap([(-.020, .036, .086), (-.027, .018, .055)], [.0155, .0115]); cap([(0, .036, .086), (0, .014, .050)], [.0165, .0125]); cap([(0, .046, .098), (0, .062, .124), (0, .076, .146)], [.0215, .0215, .0235]); cap([(.010, .046, .098), (.008, .062, .126)], [.018, .018]); cap([(-.010, .046, .098), (-.008, .062, .126)], [.018, .018])
        un = [((.0268, .0206, -.0115), (0, 1, -.10), (-.25, 0, -1), .0060, .0080)]; piano_, giu0 = .034, .066; asse_z = lambda p: p.z
    else: # mano aperta che spinge sul coping (il tubo passa in 0,0,0 lungo x)
        D = [(.032, .95, .0082, .30), (.0108, 1.05, .0087, .08), (-.0108, .98, .0084, -.10), (-.031, .80, .0074, -.32)]
        for x, L_, r_, ap in D:
            m = (x, .0185, -.028); cap([(x * .72, .022, .032), (x * .92, .021, .002), m], [.0128, .0120, r_ * 1.32]); s_ = math.sin(ap); p1 = (x + s_ * .036, .0165, -.028 - .036 * L_); p2 = (x + s_ * .058, .0045, -.028 - .058 * L_); p3 = (x + s_ * .070, -.0125, -.028 - .070 * L_); cap([m, p1, p2, p3], [r_ * 1.28, r_ * 1.12, r_ * 1.0, r_ * .86])
        cap([(.024, .022, .026), (.046, .020, .006), (.064, .0165, -.020), (.074, .0115, -.044)], [.0165, .0145, .0112, .0092]); cap([(0, .022, .030), (0, .020, -.006)], [.0175, .0135]); cap([(-.020, .022, .026), (-.026, .020, -.004)], [.0160, .0120]); cap([(0, .026, .030), (0, .052, .034), (0, .086, .036)], [.0225, .0220, .0240]); cap([(.010, .026, .032), (.008, .056, .034)], [.018, .018]); cap([(-.010, .026, .032), (-.008, .056, .034)], [.018, .018]); un = [((.0735, .0205, -.0455), (0, 1, .1), (.4, -.3, -1), .0060, .0082)] + [(tuple(((x + math.sin(ap) * .066), -.0040 + .0040, -.028 - .0715 * L_)), (0, .72, -.7), (math.sin(ap), -.7, -.7), .0050, .0068) for x, L_, r_, ap in D]; piano_, giu0 = -.028, .010
    ca, ro = (.52, .285, .165), (.60, .24, .17); pl = materiale(nome + 'pelle', ca, .52, var=.16, scala=70, ao=.45, aod=.02); b_ = pl.node_tree.nodes['Principled BSDF']; b_.inputs['Subsurface Weight'].default_value = .09; b_.inputs['Subsurface Radius'].default_value = (.010, .0035, .0018); b_.inputs['Subsurface Scale'].default_value = .5
    me = bpy.data.meshes.new(nome); me.from_pydata([tuple(p) for p in v], [], f); o = bpy.data.objects.new(nome + 'm', me); bpy.context.scene.collection.objects.link(o)
    rm = o.modifiers.new('r', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = .0017; sm_ = o.modifiers.new('s', 'SMOOTH'); sm_.factor = .5; sm_.iterations = 7; dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    n_ = len(m2.vertices); nr = [q.normal.copy() for q in m2.vertices]
    for q, no in zip(m2.vertices, nr): # rughe sottili sulle nocche e tendini
        p = q.co; q.co = p + no * (.00045 * noise.noise(p * 260) - .00035 * abs(math.sin(p.z * 900 + 3 * noise.noise(p * 80))) * math.exp(-((p.z - (.034 - .036)) / .006) ** 2 - ((p.z - piano_) / .5) ** 2))
    m2.materials.clear(); m2.materials.append(pl); m2.polygons.foreach_set('use_smooth', [True] * len(m2.polygons)); h = bpy.data.objects.new(nome + 'g', m2); bpy.context.scene.collection.objects.link(h); h.parent = rad
    un_m = materiale(nome + 'ung', (.72, .46, .36), .28, ao=.2); uo = []
    for c, su, dr, w, l_ in un: # unghia: scudetto bombato
        c = S_(c); su = S_(su).normalized(); dr = S_(dr); dr = (dr - su * dr.dot(su)).normalized(); la = su.cross(dr); vv, ff = [], []; N_ = 8
        for a in range(N_ + 1):
            for b in range(N_ + 1): x, y = 2 * a / N_ - 1, 2 * b / N_ - 1; r_ = max(abs(x), abs(y)); q_ = math.hypot(x, y) or 1; x, y = x * r_ / q_, y * r_ / q_; vv.append(c + la * x * w + dr * y * l_ - su * (.0022 * x * x + .0010 * max(0, y) ** 2))
        ff = [(a * (N_ + 1) + b, a * (N_ + 1) + b + 1, (a + 1) * (N_ + 1) + b + 1, (a + 1) * (N_ + 1) + b) for a in range(N_) for b in range(N_)]; k = oggetto(nome + 'u', vv, ff, un_m, rad); k.modifiers.new('sp', 'SOLIDIFY').thickness = .0008; uo.append(k)
    ar = bpy.data.armatures.new('ossa' + nome); ao_ = bpy.data.objects.new('ossa' + nome, ar); bpy.context.scene.collection.objects.link(ao_); ao_.parent = rad; bpy.context.view_layer.objects.active = ao_; bpy.ops.object.mode_set(mode='EDIT'); piv = (0, -.002, .034) if tipo == 'presa' else (0, .018, -.028)
    for b, q in (('d', (0, 0, 0)), ('p', piv)): e = ar.edit_bones.new(b); e.head = q; e.tail = (q[0], q[1] + .05, q[2]); e.roll = 0
    bpy.ops.object.mode_set(mode='OBJECT')
    for b, t in (('d', g), ('p', pal)): c = ao_.pose.bones[b].constraints.new('COPY_TRANSFORMS'); c.target = t
    for ob in [h] + uo:
        A, B2 = ob.vertex_groups.new(name='d'), ob.vertex_groups.new(name='p')
        for q in ob.data.vertices:
            x = q.co; pol = x.x * lato > .036 and tipo == 'presa'; u = max(0, min(1, (x.z - (piano_ - .004 + (.012 if pol else 0))) / .030)); u = u * u * (3 - 2 * u); A.add([q.index], 1 - u, 'REPLACE'); B2.add([q.index], u, 'REPLACE')
        md = ob.modifiers.new('ossa', 'ARMATURE'); md.object = ao_; md.use_deform_preserve_volume = True; ob.modifiers.move(len(ob.modifiers) - 1, 0)
    ao_.hide_render = True; g['box'] = [-.06, -.04, -.10, .06, .06, .06]; pal['box'] = [-.05, -.02, -.02, .05, .10, .12]; return g, pal


def rumore_piano(): pass


def luce(sc, sole=(-.55, .62, .56)):
    w = bpy.data.worlds.new('cielo'); sc.world = w; w.use_nodes = True; t = w.node_tree; n = t.nodes.new('ShaderNodeTexSky'); n.sky_type = 'MULTIPLE_SCATTERING'; n.sun_disc = False; d = B(sole).normalized(); n.sun_elevation = math.asin(d.z); n.sun_rotation = math.atan2(d.x, d.y); n.altitude = 200
    c = t.nodes.new('ShaderNodeTexCoord').outputs['Generated']; mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.6, 1.6, 5.5); t.links.new(c, mp.inputs[0]); nu = t.nodes.new('ShaderNodeTexNoise'); nu.inputs['Scale'].default_value = 1.9; nu.inputs['Detail'].default_value = 9; nu.inputs['Roughness'].default_value = .58; t.links.new(mp.outputs[0], nu.inputs['Vector']); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .52; mr.inputs[2].default_value = .74; mr.inputs[4].default_value = .85; t.links.new(nu.outputs[0], mr.inputs[0]); mi = t.nodes.new('ShaderNodeMix'); mi.data_type = 'RGBA'; mi.inputs[7].default_value = (15, 14.2, 13.4, 1); t.links.new(mr.outputs[0], mi.inputs[0]); t.links.new(n.outputs[0], mi.inputs[6]); t.links.new(mi.outputs[2], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = .078
    l = bpy.data.lights.new('sole', 'SUN'); l.energy = 10.5; l.angle = .025; l.color = (1, .84, .64); o = bpy.data.objects.new('sole', l); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y')


def piazza(rad):
    cem = materiale('cemento', rough=.7, img='cemento.png', bump=.3, scala=260, uv=True, alt='cemento_h.png', dist=.012, pori=.32, aod=.05, ao=.75)
    oggetto('terra', [(-9, 0, -4), (9, 0, -4), (9, 0, 9), (-9, 0, 9)], [(0, 3, 2, 1)], cem, rad, uv=lambda p, q: (p[0] / 6, p[2] / 6), liscio=False)
    scatola('muro', 18, 2.4, .3, materiale('muro', rough=.88, img='muro.png', bump=.5, scala=70, uv=True, alt='muro_h.png', dist=.022, ao=.6), 0, 0, -3.6, rad, .01); scatola('cimasa', 18, .1, .42, materiale('cim', (.42, .4, .38), .8, bump=.4, var=.2), 0, 2.4, -3.6, rad, .01)
    gradino = materiale('gradino', (.45, .44, .42), .7, bump=.35, var=.25, scala=50)
    scatola('muretto', 5.2, .45, .7, gradino, -4.6, 0, -2.6, rad, .015); scatola('muretto2', 4.2, .3, .9, gradino, 4.9, 0, -2.4, rad, .015)
    sassi(rad); alberi(rad); arredo(rad)


def foglie_(nome, palle, n, lato, m, rad, seme): # chiome e siepi: migliaia di foglie su gruppi di palle
    g = np.random.default_rng(seme); P = np.array(palle, float); pesi = P[:, 3] ** 2; q = g.choice(len(P), n, p=pesi / pesi.sum()); d = g.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; r = P[q, 3] * (g.random(n) ** .28); c = P[q, :3] + d * r[:, None] * np.array([1, .86, 1]); c[:, 1] = np.maximum(c[:, 1], .02)
    nn = d * .7 + g.normal(size=(n, 3)) * .55 + np.array([0, .45, 0]); nn /= np.linalg.norm(nn, axis=1)[:, None]; u = np.cross(nn, g.normal(size=(n, 3))); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(nn, u); L = lato * g.uniform(.6, 1.25, n)[:, None]; u *= L; w *= L * .58; V = np.stack([c - u, c - w, c + u, c + w], 1).reshape(-1, 3)
    me = bpy.data.meshes.new(nome); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(4 * n); me.loops.foreach_set('vertex_index', np.arange(4 * n)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, 4 * n, 4)); me.materials.append(m); me.update(); o = bpy.data.objects.new(nome, me); bpy.context.scene.collection.objects.link(o); o.parent = rad; return o


def fogliame(nome, col, luce=(.20, .34, .05)): # foglia vera: lucida sopra, chiara in controluce, ogni zona di un verde diverso
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .5; L = t.links.new; c = t.nodes.new('ShaderNodeTexCoord'); mix = None
    n1 = t.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 1.1; n1.inputs['Detail'].default_value = 3; L(c.outputs['Object'], n1.inputs['Vector']); n2 = t.nodes.new('ShaderNodeTexWhiteNoise'); v = t.nodes.new('ShaderNodeVectorMath'); v.operation = 'SNAP'; v.inputs[1].default_value = (.05, .05, .05); L(c.outputs['Object'], v.inputs[0]); L(v.outputs[0], n2.inputs[0])
    a = t.nodes.new('ShaderNodeMix'); a.data_type = 'RGBA'; a.inputs[6].default_value = (*col, 1); a.inputs[7].default_value = (*luce, 1); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .35; mr.inputs[2].default_value = .68; L(n1.outputs[0], mr.inputs[0]); L(mr.outputs[0], a.inputs[0]); h = t.nodes.new('ShaderNodeHueSaturation'); q = t.nodes.new('ShaderNodeMapRange'); q.inputs[3].default_value = .55; q.inputs[4].default_value = 1.5; L(n2.outputs[0], q.inputs[0]); L(q.outputs[0], h.inputs['Value']); L(a.outputs[2], h.inputs['Color']); L(h.outputs[0], b.inputs['Base Color'])
    tr = t.nodes.new('ShaderNodeBsdfTranslucent'); L(h.outputs[0], tr.inputs[0]); ms = t.nodes.new('ShaderNodeMixShader'); ms.inputs[0].default_value = .38; L(b.outputs[0], ms.inputs[1]); L(tr.outputs[0], ms.inputs[2]); L(ms.outputs[0], t.nodes['Material Output'].inputs[0]); return m


def albero(rad, x, y, z, h, r, m, tr, seme, n=9000, lato=.085): # tronco, rami e chioma a nuvole
    R_ = random.Random(seme); inc = R_.uniform(-.25, .25); cima = (x + inc, y + h, z); tubo('tronco', morbida([(x, y - .1, z), (x + inc * .2, y + h * .35, z), (x + inc * .7, y + h * .75, z), cima], 14), 0, tr, rad, raggi=[.17 * r / 1.6 * (1 - .62 * i / 13) for i in range(14)], seg=12); P = [(cima[0], cima[1] + r * .35, z, r * .78)]
    for i in range(R_.randint(7, 9)):
        a = i * 2.4 + R_.uniform(-.4, .4); d = r * R_.uniform(.55, .98); q = (cima[0] + math.cos(a) * d, cima[1] + R_.uniform(-.38, .75) * r, z + math.sin(a) * d * .85); P.append((*q, r * R_.uniform(.36, .58))); b = R_.uniform(.45, .8); tubo('ramo', morbida([(x + inc * b, y + h * b, z), ((x + q[0]) / 2, y + h * b + r * .25, (z + q[2]) / 2), q], 8), 0, tr, rad, raggi=[.055 * r / 1.6 * (1 - .8 * j / 7) for j in range(8)], seg=7)
    foglie_('chioma', P, n, lato, m, rad, seme)


def prato(rad, f, x0, x1, z0, z1, m, n, h=.07, seme=5): # erba tagliata ma viva, su un terreno di altezza f(x, z)
    g = np.random.default_rng(seme); x = g.uniform(x0, x1, n); z = z1 - (z1 - z0) * g.random(n) ** 1.7; y = np.array([f(a, b) for a, b in zip(x, z)]); a = g.uniform(0, 6.28, n); H = h * g.uniform(.5, 1.3, n); w = .0045 + .0012 * (z1 - z); p = H * g.uniform(.1, .8, n); dx, dz = np.cos(a), np.sin(a)
    V = np.stack([np.stack([x - dz * w, y, z + dx * w], 1), np.stack([x + dz * w, y, z - dx * w], 1), np.stack([x + dx * p * .4 + dz * w * .7, y + H * .6, z + dz * p * .4 - dx * w * .7], 1), np.stack([x + dx * p, y + H, z + dz * p], 1)], 1).reshape(-1, 3); me = bpy.data.meshes.new('erbaP'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(4 * n); me.loops.foreach_set('vertex_index', np.arange(4 * n)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, 4 * n, 4)); me.materials.append(m); me.update(); o = bpy.data.objects.new('erbaP', me); bpy.context.scene.collection.objects.link(o); o.parent = rad


def fiori(rad, posti, seme=2, k=1.): # margherite e fiori di campo nelle aiuole
    R_ = random.Random(seme); st = materiale('gambo', (.10, .22, .04), .7, ao=0)
    for x, y, z in posti: c = R_.choice(((.95, .9, .8), (.95, .62, .05), (.85, .16, .30), (.55, .30, .85))); h = R_.uniform(.10, .22) * k; m = materiale('petalo', c, .6, ao=0); tubo('gamboF', [(x, y, z), (x + .01, y + h, z)], .0022, st, rad, seg=5); tubo('fiore', [(x + .01, y + h, z), (x + .012, y + h + .012, z + .006)], 0, m, rad, raggi=[.004, R_.uniform(.016, .024) * (.55 + .45 * k)], seg=8)


def parco(rad, rampa=False):
    """skatepark nel verde della citta': cemento liscio, muro coi graffiti, rampa col murale, aiuole, prato in salita, alberi grandi, palazzi dietro le chiome"""
    cem = materiale('cemento', rough=.5, img='terra20.png', bump=.12, scala=260, uv=True, alt='cemento_h.png', dist=.005, pori=.16, aod=.05, ao=.7, coat=.06); ZM = -4.55
    oggetto('terra', [(-16, 0, ZM), (16, 0, ZM), (16, 0, 12), (-16, 0, 12)], [(0, 3, 2, 1)], cem, rad, uv=lambda p, q: (p[0] / 7 + .5, p[2] / 7), liscio=False)
    bor = materiale('bordo', (.52, .50, .46), .62, bump=.3, var=.22, scala=50); mu = materiale('muro', rough=.72, img='graffiti.png', bump=.18, scala=90, uv=True, ao=.5)
    # il muro coi graffiti sta in fondo al prato, in tre tratti che prendono la luce in modo diverso
    def tratto(x0, z0, x1, z1, u0, u1, h=1.75, y0=.1): A, C = Vector((x0, 0, z0)), Vector((x1, 0, z1)); n = (C - A).normalized().cross(Vector((0, 1, 0))) * -.28; oggetto('muro', [(x0, y0, z0), (x1, y0, z1), (x1, y0 + h, z1), (x0, y0 + h, z0), (x0 + n.x, y0, z0 + n.z), (x1 + n.x, y0, z1 + n.z), (x1 + n.x, y0 + h, z1 + n.z), (x0 + n.x, y0 + h, z0 + n.z)], [(0, 1, 2, 3), (5, 4, 7, 6), (3, 2, 6, 7), (1, 5, 6, 2), (4, 0, 3, 7)], mu, rad, uv=lambda p, q: (u0 + (u1 - u0) * (Vector((p[0] - x0, 0, p[2] - z0)).length / (C - A).length), (p[1] - y0) / h), liscio=False); tubo('cimasa', [(x0, y0 + h + .03, z0 + n.z / 2), (x1, y0 + h + .03, z1 + n.z / 2)], .05, bor, rad, seg=12)
    ZW = -8.2; tratto(-15, -7.1, -6.2, ZW, .0, .41); tratto(-6.2, ZW, 2.6, ZW, .24, .66); tratto(2.6, ZW, 13, -7.0, .50, 1.0)
    # rampa col murale a sinistra e muretto con scalini a destra
    ra = materiale('rampaM', rough=.6, img='rampa.png', bump=.15, scala=90, uv=True, ao=.6); n = 20; R, h = 1.9, 1.05; A_ = math.acos(1 - h / R); v, f = [], []; Z0, XA, XB = -2.35, -7.2, -2.55
    for i in range(n + 1): a = A_ * i / n; v += [(XA, R * (1 - math.cos(a)), Z0 - R * math.sin(a)), (XB, R * (1 - math.cos(a)), Z0 - R * math.sin(a))]
    f = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)]; zt = Z0 - R * math.sin(A_); oggetto('banca', v, f, ra, rad, uv=lambda p, q: ((p[0] - XA) / (XB - XA), math.acos(max(-1, min(1, 1 - p[1] / R))) / A_)); k = [(XB, R * (1 - math.cos(A_ * i / n)), Z0 - R * math.sin(A_ * i / n)) for i in range(n + 1)] + [(XB, h, zt - .55), (XB, 0, zt - .55)]; k = [(a + .004, b, c) for a, b, c in k]; oggetto('fianco', k, [tuple(range(len(k)))], bor, rad, liscio=False); scatola('pianoR', XB - XA - .02, h, .6, bor, (XA + XB) / 2 - .01, 0, zt - .29, rad, .01); tubo('copingR', [(XA, h + .005, zt), (XB, h + .005, zt)], .028, acciaio(), rad, seg=20)
    # aiuola in mezzo, con un alberello, cespugli e fiori
    ver = fogliame('foglieA', (.035, .085, .014)); ver2 = fogliame('foglieB', (.05, .11, .018), (.30, .40, .06)); ver3 = fogliame('foglieC', (.022, .065, .018), (.10, .22, .045)); tr = materiale('corteccia', (.15, .105, .07), .92, bump=.9, scala=28, var=.5, ao=.4); te = materiale('terriccio', (.06, .04, .025), .95, bump=.8, scala=40, ao=0); er = fogliame('erbaM', (.055, .13, .018), (.20, .33, .05))
    X0, X1, ZA, ZB = .75, 3.55, -3.95, -2.95; scatola('aiuola', X1 - X0, .42, ZB - ZA, materiale('aiuola', rough=.62, img='aiuola.png', bump=.2, scala=90, uv=True, ao=.6), (X0 + X1) / 2, 0, (ZA + ZB) / 2, rad, .02); scatola('terraA', X1 - X0 - .2, .03, ZB - ZA - .2, te, (X0 + X1) / 2, .405, (ZA + ZB) / 2, rad, .01)
    R_ = random.Random(6); foglie_('cespuglio', [(X0 + .3 + i * .36, .56 + R_.uniform(-.04, .08), (ZA + ZB) / 2 + R_.uniform(-.14, .14), R_.uniform(.20, .30)) for i in range(7)], 9000, .034, ver2, rad, 31); albero(rad, 2.75, .42, -3.5, 1.9, .95, ver, tr, 7, 9000, .055); prato(rad, lambda x, z: .43, X0 + .1, X1 - .1, ZA + .1, ZB - .1, er, 2600, .12, 8); fiori(rad, [(R_.uniform(X0 + .15, X1 - .15), .43, ZB - R_.uniform(.10, .26)) for _ in range(34)])
    # prato che comincia dove finisce il cemento, con sentiero, cespugli e alberi grandi
    alt = lambda x, z: .02 + .035 * max(0, -3.9 - z) + .05 * math.sin(x * .7 + 1) * min(1, max(0, (-4.3 - z) * .6)) + (.13 * (-8.6 - z) if z < -8.6 else 0); ZP = -3.95
    gx, gz = np.linspace(-20, 20, 61), np.linspace(ZP, -20, 40); v = [(float(a), alt(a, b), float(b)) for b in gz for a in gx]; f = [(j * 61 + i, j * 61 + i + 1, (j + 1) * 61 + i + 1, (j + 1) * 61 + i) for j in range(39) for i in range(60)]; oggetto('pratoB', v, f, materiale('pratoB', (.06, .125, .022), .9, var=.5, scala=14, bump=.8, ao=0), rad); scatola('cordolo', 32, .07, .10, bor, 0, 0, ZP + .03, rad, .012)
    dentro_ = lambda x, z: X0 - .05 < x < X1 + .05 and z > ZA - .1 or XA - .1 < x < XB + .1 and z > zt - .7
    prato(rad, lambda x, z: -1 if dentro_(x, z) else alt(x, z), -12, 12, -8.1, ZP - .02, er, 130000, .15, 9); prato(rad, alt, -14, 14, -15, -8.5, er, 40000, .22, 10)
    sen = [(-9 + i * 1.1, alt(-9 + i * 1.1, -6.35 + .35 * math.sin(i * .6)) + .012, -6.35 + .35 * math.sin(i * .6)) for i in range(18)]; oggetto('sentiero', [q for a, b, c in sen for q in ((a, b, c - .34), (a, b, c + .34))], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(17)], materiale('ghiaino', (.42, .36, .27), .9, bump=.9, scala=160, var=.4, ao=0), rad, liscio=False)
    for x, z, q, m in ((-1.9, -4.75, .36, ver2), (-.9, -5.1, .28, ver), (.25, -4.7, .26, ver3), (4.3, -4.7, .42, ver), (5.3, -5.2, .5, ver2), (-2.9, -7.6, .45, ver3), (1.2, -7.7, .4, ver2), (3.4, -7.6, .5, ver3), (-5.6, -7.5, .5, ver), (7.2, -6.2, .55, ver3)): foglie_('cespuglio', [(x + R_.uniform(-.6, .6) * q, alt(x, z) + q * R_.uniform(.35, .75), z + R_.uniform(-.4, .4) * q, q * R_.uniform(.45, .8)) for _ in range(6)], int(15000 * q), .036, m, rad, int(900 + x * 10))
    fiori(rad, [(x, alt(x, z), z) for x, z in ((R_.uniform(-2.4, 4.6), R_.uniform(-5.6, -4.1)) for _ in range(70)) if not dentro_(x, z)], 3)
    foglie_('siepe', [(x + R_.uniform(-.2, .2), alt(x, -9.3) + .9, -9.3 + R_.uniform(-.25, .25), R_.uniform(.7, 1.1)) for x in np.arange(-14, 14.1, .8)], 46000, .065, ver3, rad, 32)
    for i, (x, z, h_, r_, m) in enumerate(((-5.3, -6.9, 4.5, 1.7, ver2), (-.25, -6.9, 4.7, 1.75, ver), (5.8, -6.9, 4.5, 1.7, ver3), (-11.5, -10.2, 3.6, 2.4, ver), (11.8, -10.2, 3.4, 2.3, ver2))): albero(rad, x, alt(x, z), z, h_, r_, m, tr, 40 + i, 16000, .095)
    foglie_('edera', [(x + R_.uniform(-.25, .25), 1.84 - R_.random() ** 2 * .6, ZW + .04 + R_.uniform(0, .05), R_.uniform(.1, .24)) for x in list(np.arange(-5.4, -3.9, .18)) + list(np.arange(.9, 2.5, .18)) for _ in range(3)], 6000, .05, ver, rad, 33)
    erba(rad, [(R_.uniform(-3.2, 4.6), ZP + .10 + R_.uniform(0, .05), R_.randint(12, 30), R_.uniform(.04, .11)) for _ in range(40)] + [(R_.uniform(X0, X1), ZB + .03, R_.randint(10, 22), R_.uniform(.04, .09)) for _ in range(16)] + [(XB + .03, R_.uniform(zt, Z0), 14, .08) for _ in range(6)]); sassi(rad)
    # in primo piano, sotto l'inquadratura delle ruote: una striscia di prato col cordolo
    al_ = lambda x, z: .01 if z < 1.50 else .012; oggetto('pratoC', [(-6, .008, 1.42), (6, .008, 1.42), (6, .008, 2.75), (-6, .008, 2.75)], [(0, 3, 2, 1)], te, rad, liscio=False); scatola('cordolo2', 12, .035, .07, bor, 0, 0, 1.40, rad, .01); prato(rad, al_, -4.5, 4.5, 1.45, 2.6, er, 30000, .07, 12)
    fiori(rad, [(R_.uniform(-3, 3.4), .01, R_.uniform(1.5, 1.95)) for _ in range(11)], 5, .5)
    panchina(rad, -1.25, -3.45, .06); zaino(rad, -.82, .465, -3.5, .2); cassa_audio(rad, -1.75, .465, -3.42, .2); lampione(rad, .22, -3.75); cestino(rad, 4.0, -3.45); cono(rad, 4.3, -2.2, .5); piccione(rad, -.35, 0, -2.45, .9, True); piccione(rad, .12, 0, -2.8, 2.2); piccione(rad, 1.15, .42, -3.0, -.5)
    g = gruppo_(rad, .78, .40, -2.86); t = tavola(g); t.name = 'TAV2'; tk = truck(g, 'TF2'); tk.location = (.19, -.042, 0); t2 = truck(g, 'TR2'); t2.location = (-.19, -.042, 0); t2.rotation_mode = 'XYZ'; t2.rotation_euler = (0, PI, 0); g.rotation_mode = 'QUATERNION'; g.rotation_quaternion = Quaternion((1, 0, 0), -.16) @ Matrix(((0, 0, -1), (1, 0, 0), (0, -1, 0))).to_quaternion()
    chi = fogliame('foglieD', (.075, .15, .025), (.24, .36, .06)); chi2 = fogliame('foglieE', (.10, .17, .03), (.36, .42, .08)); foglie_('bosco', [(x + R_.uniform(-.5, .5), R_.uniform(1.2, 3.3), -12.6 + R_.uniform(-1.2, 1.2), R_.uniform(1.3, 2.1)) for x in np.arange(-19, 19.1, .95)], 70000, .12, chi, rad, 35); foglie_('bosco', [(x + R_.uniform(-.5, .5), R_.uniform(.9, 2.3), -10.9 + R_.uniform(-.5, .5), R_.uniform(.7, 1.2)) for x in np.arange(-18, 18.1, 1.3)], 40000, .09, chi2, rad, 36)
    palazzi(rad, -27)
    # fronde sopra la camera: macchie d'ombra sul cemento lontano dalla corsia
    foglie_('frasca', [(-5.2 + R_.uniform(-1.1, 1.1), 5.2 + R_.uniform(-.3, .3), 2.6 + R_.uniform(-.9, .9), R_.uniform(.25, .6)) for _ in range(9)] + [(-1.2 + R_.uniform(-.9, .9), 6.2, .9 + R_.uniform(-.5, .5), R_.uniform(.2, .42)) for _ in range(5)], 5200, .11, ver, rad, 34)


def sassi(rad): # ghiaia e foglie secche, fuori dalla corsia delle ruote
    random.seed(9); m = materiale('sasso', (.30, .28, .26), .85, var=.5, scala=40); fo = materiale('fogliaS', (.34, .17, .05), .8, var=.6, scala=30); v, f = [], []; vv, ff = [], []
    for i in range(420):
        x = random.uniform(-2.6, 2.6); z = random.choice((-1, 1)) * random.uniform(.16, 1.5) if random.random() < .5 else -random.uniform(.5, 2.2); r_ = random.uniform(.0012, .0045); k = len(v)
        for a in range(6): v.append((x + math.cos(a * PI / 3) * r_ * random.uniform(.7, 1.2), 0, z + math.sin(a * PI / 3) * r_ * random.uniform(.7, 1.2)))
        v.append((x, r_ * random.uniform(.7, 1.2), z)); f += [(k + a, k + 6, k + (a + 1) % 6) for a in range(6)]
    for i in range(26):
        x = random.uniform(-2.6, 2.6); z = random.uniform(-2.1, -.45); a = random.uniform(0, 6.28); L_ = random.uniform(.018, .034); k = len(vv); c, s = math.cos(a), math.sin(a)
        for u_, w_, h_ in ((-1, 0, .003), (-.3, .42, .007), (.5, .32, .005), (1, 0, .009), (.5, -.32, .006), (-.3, -.42, .008), (0, 0, .002)): vv.append((x + (u_ * c - w_ * s) * L_, h_, z + (u_ * s + w_ * c) * L_))
        ff += [(k + j, k + 6, k + (j + 1) % 6) for j in range(6)]
    oggetto('ghiaia', v, f, m, rad, liscio=False); oggetto('secche', vv, ff, fo, rad, liscio=False)


def alberi(rad, z=-7.5):
    random.seed(4); fog = materiale('foglie', (.075, .13, .035), .8, var=.5, scala=20); tr = materiale('tronco', (.12, .08, .05), .9)
    for x in (-7.5, -4.4, -1.2, 2.3, 5.2, 8.4):
        zz = z - random.random() * 2; h = 3.4 + random.random() * 1.3; tubo('tr', [(x, 0, zz), (x + .1, h, zz)], .11, tr, rad, seg=10)
        v, f = [], []
        for i in range(2600):
            a = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized() * (random.random() ** .4) * 1.55; c = Vector((x, h + .6, zz)) + Vector((a.x, a.y * .8, a.z)); n = Vector((random.random() - .5, random.random() - .5, random.random() - .5)).normalized(); u = n.orthogonal().normalized() * .1; w = n.cross(u); k = len(v); v += [c - u, c - w * .6, c + u, c + w * .6]; f.append((k, k + 1, k + 2, k + 3))
        oggetto('chioma', v, f, fog, rad, liscio=False)


def gruppo_(rad, x, y, z, giro=0, incl=(0, 0)): # un gruppo appoggiato da qualche parte
    g = vuoto('G', rad); g.location = (x, y, z); g.rotation_mode = 'YXZ'; g.rotation_euler = (incl[0], giro, incl[1]); return g


def cono(rad, x, z, giro=0, giu=False):
    g = gruppo_(rad, x, .0 if not giu else .125, z, giro, (0, 0) if not giu else (0, PI / 2 - .32)); a = materiale('cono', (.86, .13, .01), .55, var=.35, scala=40, bump=.15); b = materiale('conoB', (.8, .78, .74), .5, var=.3, scala=60)
    scatola('piede', .27, .02, .27, a, 0, 0, 0, g, .008); P = [(0, .018, .098), (0, .12, .078), (0, .1201, .0785), (0, .20, .0625), (0, .2001, .062), (0, .27, .048), (0, .2701, .0485), (0, .33, .0365), (0, .3301, .036), (0, .42, .019), (0, .425, .012)]
    tubo('cono', [(0, y, 0) for _, y, _ in P], 0, a, g, raggi=[c for *_, c in P], seg=36)
    for y0, y1 in ((.13, .195), (.275, .325)): tubo('fascia', [(0, y0, 0), (0, y1, 0)], 0, b, g, raggi=[.0775 - (y0 - .12) * .2 + .0012, .0775 - (y1 - .12) * .2 + .0012], seg=36, chiuso=False)


def panchina(rad, x, z, giro=0):
    g = gruppo_(rad, x, 0, z, giro); l = materiale('doghe', (.36, .17, .06), .55, var=.5, scala=60, bump=.5, coat=.15); f = materiale('ghisa', (.03, .035, .035), .5, .7, bump=.2, scala=200)
    for i in range(4): scatola('doga', 1.5, .035, .085, l, 0, .43, -.16 + i * .105, g, .006)
    for i in range(3): scatola('dogaS', 1.5, .085, .03, l, 0, .56 + i * .105, -.255 - i * .022, g, .006)
    for s_ in (-.62, .62): scatola('gamba', .05, .43, .05, f, s_, 0, .12, g, .006); scatola('gamba', .05, .43, .05, f, s_, 0, -.18, g, .006); scatola('trav', .05, .03, .38, f, s_, .40, -.02, g, .004); tubo('schiena', [(s_, .40, -.21), (s_, .62, -.268), (s_, .86, -.322)], .017, f, g, seg=10); tubo('bracc', morbida([(s_, .43, .14), (s_, .62, .17), (s_, .655, .08), (s_, .64, -.10), (s_, .63, -.26)], 18), .014, f, g, seg=10)


def lampione(rad, x, z):
    f = materiale('palo', (.02, .055, .045), .45, .6, var=.3, scala=40, bump=.15); lu = materiale('vetroL', (.9, .85, .7), .2); g = gruppo_(rad, x, 0, z); tubo('palo', [(0, 0, 0), (0, .10, 0), (0, .101, 0), (0, .5, 0), (0, .501, 0), (0, 3.6, 0)], 0, f, g, raggi=[.12, .11, .075, .068, .05, .038], seg=24); tubo('braccio', morbida([(0, 3.5, 0), (.05, 3.85, 0), (.35, 4.0, .1), (.7, 3.93, .2)], 16), .025, f, g, seg=12); tubo('testa', [(.7, 3.95, .2), (.7, 3.86, .2), (.7, 3.80, .2)], 0, f, g, raggi=[.05, .17, .19], seg=24); tubo('lampada', [(.7, 3.80, .2), (.7, 3.75, .2)], 0, lu, g, raggi=[.15, .08], seg=20)
    for y, w, h, c, a in ((1.02, .11, .08, (.95, .72, .03), .1), (1.16, .08, .08, (.10, .28, .9), -.15), (1.30, .10, .06, (.85, .82, .75), .06), (.88, .07, .07, (.85, .06, .12), .2)): adesivo(g, w, h, c, (0, y, .0485), a)


def adesivo(g, w, h, c, p, a=0): o = scatola('ades', w, h, .0012, materiale('ades', c, .4, var=.35, scala=90, ao=.2), 0, -h / 2, 0, g, .0); o.location = p; o.rotation_euler = (0, 0, a); return o


def cestino(rad, x, z):
    g = gruppo_(rad, x, 0, z); f = materiale('lamiera', (.045, .16, .13), .45, .5, var=.4, scala=30, bump=.2); s_ = materiale('sacco', (.03, .03, .035), .35, bump=.6, scala=30)
    for i in range(30): a = 2 * PI * i / 30; tubo('stecca', [(math.cos(a) * .19, .05, math.sin(a) * .19), (math.cos(a) * .215, .72, math.sin(a) * .215)], .0062, f, g, seg=6)
    for y, q in ((.05, .19), (.38, .203), (.72, .217)): tubo('cerchio', [(math.cos(2 * PI * k / 40) * q, y, math.sin(2 * PI * k / 40) * q) for k in range(42)], .012, f, g, chiuso=False, seg=8)
    tubo('sacco', [(0, .06, 0), (0, .70, 0), (0, .75, 0), (0, .735, 0)], 0, s_, g, raggi=[.17, .19, .205, .19], seg=26)


def cassa_audio(rad, x, y, z, giro=0):
    g = gruppo_(rad, x, y, z, giro); n = materiale('plastica', (.035, .035, .04), .5, var=.2, scala=80); a = materiale('mett', (.6, .58, .55), .3, 1.); r_ = materiale('membr', (.08, .08, .085), .7, bump=.8, scala=700); o = materiale('arancio', (.88, .20, .02), .45)
    scatola('corpo', .46, .23, .15, n, 0, .012, 0, g, .022)
    for s_ in (-1, 1): tubo('cassa', [(s_ * .14, .125, .073), (s_ * .14, .125, .082)], 0, r_, g, raggi=[.082, .078], seg=36); tubo('anello', [(s_ * .14 + math.cos(2 * PI * k / 40) * .083, .125 + math.sin(2 * PI * k / 40) * .083, .077) for k in range(42)], .0055, o, g, chiuso=False, seg=8); tubo('cupola', [(s_ * .14, .125, .080), (s_ * .14, .125, .092)], 0, a, g, raggi=[.03, .012], seg=24)
    scatola('display', .075, .05, .01, materiale('vetroD', (.02, .10, .10), .15), 0, .15, .075, g, .003); [tubo('manopola', [(-.024 + .024 * i, .085, .075), (-.024 + .024 * i, .085, .088)], .0085, a, g, seg=16) for i in range(3)]; tubo('manico', morbida([(-.17, .24, 0), (-.165, .30, 0), (0, .315, 0), (.165, .30, 0), (.17, .24, 0)], 24), .011, n, g, seg=10); tubo('antenna', [(.19, .24, -.05), (.29, .52, -.06)], .0022, a, g, seg=6)


def zaino(rad, x, y, z, giro=0):
    g = gruppo_(rad, x, y, z, giro, (-.12, 0)); t = materiale('zaino', (.035, .20, .17), .92, bump=.4, scala=500, var=.35, sheen=.3, ao=.6); s_ = materiale('zainoS', (.62, .30, .035), .9, bump=.4, scala=500, var=.3); c = materiale('cinghia', (.03, .03, .035), .85, bump=.6, scala=700)
    for nome, w, h, d, yy, zz, m in (('corpo', .30, .40, .15, 0, 0, t), ('tasca', .24, .17, .06, .035, .085, t), ('fondo', .305, .09, .155, 0, 0, s_)): o = scatola(nome, w, h, d, m, 0, yy, zz, g, .045 if nome != 'fondo' else .03); o.modifiers['b'].segments = 6; o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
    tubo('zip', morbida([(-.135, .20, .078), (-.13, .35, .07), (0, .395, .06), (.13, .35, .07), (.135, .20, .078)], 24), .0035, c, g, seg=8); tubo('manico', morbida([(-.04, .395, -.04), (-.035, .435, -.04), (.035, .435, -.04), (.04, .395, -.04)], 14), .0065, c, g, seg=8)
    for q in (-1, 1): nastro('bretella', morbida([(q * .07, .37, -.075), (q * .10, .25, -.12), (q * .11, .10, -.10), (q * .12, .02, -.07)], 20), .035, .008, c, g)


def piccione(rad, x, y, z, giro=0, becca=False):
    g = gruppo_(rad, x, y, z, giro); a = materiale('piuma', (.20, .23, .27), .75, var=.5, scala=60, bump=.3, sheen=.3); b = materiale('collo', (.03, .16, .13), .35, var=.5, scala=90, coat=.5); n = materiale('ala', (.10, .11, .13), .75, var=.4, scala=80, bump=.4); k = materiale('zampa', (.55, .12, .08), .6)
    tubo('corpo', morbida([(0, .10, -.10), (0, .105, -.05), (0, .11, .0), (0, .125, .045), (0, .15, .068)], 14), 0, a, g, raggi=[.012 + .040 * math.sin(PI * min(1, .12 + i / 13 * .80)) for i in range(14)], seg=20)
    T_ = [(0, .15, .062), (0, .185, .075), (0, .215, .080)] if not becca else [(0, .14, .07), (0, .11, .11), (0, .075, .125)]; tubo('collo', morbida(T_, 8), 0, b, g, raggi=[.030 - .0013 * i for i in range(8)], seg=16); q = Vector(T_[-1]); d = Vector((0, .1, 1)).normalized() if not becca else Vector((0, -1, .35)).normalized()
    tubo('testa', [q - d * .018, q - d * .010, q, q + d * .012, q + d * .021], 0, a, g, raggi=[.008, .018, .021, .017, .007], seg=16); tubo('becco', [q + d * .018, q + d * .040], 0, materiale('becco', (.05, .045, .04), .5), g, raggi=[.006, .0015], seg=8)
    for s_ in (-1, 1):
        tubo('ala', morbida([(s_ * .036, .135, .035), (s_ * .047, .125, -.02), (s_ * .034, .112, -.08), (s_ * .014, .102, -.135)], 12), 0, n, g, raggi=[.012, .02, .025, .027, .027, .025, .022, .019, .015, .011, .007, .003], seg=12); tubo('occhio', [q + Vector((s_ * .0165, .004, .006)), q + Vector((s_ * .0205, .004, .006))], .0038, materiale('occhio', (.8, .22, .02), .2), g, seg=10); tubo('zampa', [(s_ * .018, .075, 0), (s_ * .02, .004, .008)], .003, k, g, seg=6)
        for w in (-.5, 0, .5): tubo('dito', [(s_ * .02, .003, .008), (s_ * .02 + math.sin(w) * .024, .002, .008 + math.cos(w) * .024)], .0022, k, g, seg=5)
    tubo('coda', [(0, .104, -.09), (0, .094, -.175)], 0, n, g, raggi=[.017, .013], seg=10)


def erba(rad, posti, seme=3): # ciuffi nelle crepe e ai piedi del muro
    R_ = random.Random(seme); m = materiale('erba', (.10, .19, .035), .7, var=.6, scala=30, ao=.4); v, f = [], []
    for x, z, n, h in posti:
        for i in range(n):
            a = R_.uniform(0, 6.28); r_ = R_.random() ** .7 * .055; px, pz = x + math.cos(a) * r_, z + math.sin(a) * r_ * .6; H = h * R_.uniform(.45, 1.1); pg = R_.uniform(.1, .7) * H; w = R_.uniform(.0016, .0032); b = R_.uniform(0, 6.28); k = len(v)
            for j in range(4): t = j / 3; ww = w * (1 - t) ** .7; cx, cz = px + math.cos(a) * pg * t * t, pz + math.sin(a) * pg * t * t; v += [(cx - math.cos(b) * ww, H * t * (1 - .15 * t), cz - math.sin(b) * ww), (cx + math.cos(b) * ww, H * t * (1 - .15 * t), cz + math.sin(b) * ww)]
            f += [(k + 2 * j, k + 2 * j + 1, k + 2 * j + 3, k + 2 * j + 2) for j in range(3)]
    oggetto('erba', v, f, m, rad, liscio=False)


def palazzi(rad, z=-15): # il quartiere dietro gli alberi
    R_ = random.Random(12); x = -17.
    for i, (w, h, img) in enumerate(((5.5, 9.5, 'facciata0.png'), (4.2, 12.5, 'facciata1.png'), (6., 8., 'facciata2.png'), (4.5, 14., 'facciata0.png'), (5.2, 10.5, 'facciata1.png'), (6., 12., 'facciata2.png'), (4.5, 8.8, 'facciata0.png'))):
        zz = z - R_.uniform(0, 4); scatola('palazzo', w, h, 5, materiale('facciata', rough=.8, img=img, uv=True, var=.1, ao=0), x + w / 2, 0, zz, rad, .0); c = materiale('tetto', (.25, .23, .22), .8, var=.3, ao=0); scatola('cornicione', w + .25, .25, 5.2, c, x + w / 2, h, zz, rad, .02)
        if i % 2: tubo('serbatoio', [(x + w * .6, h + .9, zz), (x + w * .6, h + 2.3, zz), (x + w * .6, h + 2.9, zz)], 0, materiale('legnoT', (.22, .12, .07), .9, bump=.6, scala=8, ao=0), rad, raggi=[.8, .8, .05], seg=20); [tubo('gambaT', [(x + w * .6 + a, h, zz + b), (x + w * .6 + a, h + .95, zz + b)], .06, c, rad, seg=6) for a in (-.6, .6) for b in (-.6, .6)]
        else: scatola('scala', 1.1, 1.5, 1.4, c, x + w * .4, h, zz, rad, .02); tubo('ant', [(x + w * .8, h, zz), (x + w * .8, h + 2.2, zz)], .025, c, rad, seg=6)
        x += w + R_.uniform(-.1, .5)


def rete_muro(rad, y=2.5, z=-3.6, h=1.0, x0=-9, x1=9): # la rete sopra il muro
    f = materiale('rete', (.32, .34, .34), .45, .8, ao=0); p = .085; v, q = [], []; n = int((x1 - x0) / p)
    for d in (1, -1):
        for i in range(-int(h / p), n + int(h / p)):
            a = x0 + i * p; b = a + h; ya, yb = (y, y + h) if d > 0 else (y + h, y)
            if a < x0: ya += (x0 - a) * d; a = x0
            if b > x1: yb -= (b - x1) * d; b = x1
            if b <= a: continue
            k = len(v); t = .0022; v += [(a, ya - t, z), (a, ya + t, z), (b, yb + t, z), (b, yb - t, z)]; q.append((k, k + 1, k + 2, k + 3))
    oggetto('maglia', v, q, f, rad, liscio=False)
    for yy in (y + .02, y + h): tubo('corr', [(x0, yy, z), (x1, yy, z)], .018, f, rad, seg=10)
    for x in np.arange(x0, x1 + .1, 2.): tubo('paletto', [(x, y, z), (x, y + h + .05, z)], .024, f, rad, seg=12)


def cavo(rad, A, B_, giu=.35): # il filo della luce, con un paio di scarpe appese
    m = materiale('cavo', (.02, .02, .02), .7, ao=0); A, B_ = Vector(A), Vector(B_); P = [A.lerp(B_, i / 24) - Vector((0, giu * 4 * (i / 24) * (1 - i / 24), 0)) for i in range(25)]; tubo('cavo', P, .009, m, rad, seg=8); return P


def arredo(rad):
    cono(rad, 1.62, -1.75, .4); cono(rad, 2.02, -2.15, 1.1); cono(rad, -1.55, -1.72, 2.4, True)
    panchina(rad, 1.15, -3.02); cestino(rad, 2.32, -3.08); lampione(rad, -1.72, -3.12)
    cassa_audio(rad, -2.62, .45, -2.5, .25); zaino(rad, -3.18, .45, -2.55, -.3); zaino(rad, 1.62, .465, -3.08, .2)
    bot = materiale('borraccia', (.70, .10, .05), .3, .3, var=.2, scala=60); tubo('borr', [(.62, .465, -3.02), (.62, .47, -3.02), (.62, .60, -3.02), (.62, .625, -3.02), (.62, .626, -3.02), (.62, .655, -3.02)], 0, bot, rad, raggi=[.030, .033, .033, .022, .018, .018], seg=20)
    piccione(rad, -2.18, .45, -2.45, .9); piccione(rad, .35, 0, -2.35, -.7, True); piccione(rad, .02, 0, -2.62, 1.9); piccione(rad, 3.25, .30, -2.3, -.5)
    # una tavola di scorta appoggiata al muro
    g = gruppo_(rad, -.62, .40, -3.33); t = tavola(g); t.name = 'TAV2'; tk = truck(g, 'TF2'); tk.location = (.19, -.042, 0); t2 = truck(g, 'TR2'); t2.location = (-.19, -.042, 0); t2.rotation_mode = 'XYZ'; t2.rotation_euler = (0, PI, 0); g.rotation_mode = 'QUATERNION'; g.rotation_quaternion = Quaternion((1, 0, 0), -.16) @ Matrix(((0, 0, -1), (1, 0, 0), (0, -1, 0))).to_quaternion()
    # a terra: tombino, riga gialla consumata, pozzanghera
    tm = materiale('tombino', (.30, .27, .24), .62, .35, var=.5, scala=30, bump=.6); tubo('tombino', [(-.55, .0005, -1.45), (-.55, .006, -1.45)], .30, tm, rad, seg=48).data.polygons.foreach_set('use_smooth', [False] * 50); [scatola('griglia', .40 - abs(i) * .035, .004, .014, tm, -.55, .006, -1.45 + i * .045, rad, .001) for i in range(-5, 6)]
    gi = materiale('riga', rough=.75, img='riga.png', uv=True, alt='cemento_h.png', dist=.006, ao=.3); n = gi.node_tree; tx = next(q for q in n.nodes if q.type == 'TEX_IMAGE' and q.image.name.startswith('riga')); n.links.new(tx.outputs['Alpha'], n.nodes['Principled BSDF'].inputs['Alpha']); oggetto('riga', [(-5, .0012, -1.97), (6, .0012, -1.97), (6, .0012, -1.87), (-5, .0012, -1.87)], [(0, 3, 2, 1)], gi, rad, uv=lambda p, q: ((p[0] + 5) / 11, (p[2] + 1.97) / .1), liscio=False)
    ac = materiale('acqua', (.045, .045, .05), .03, spec=.9, ao=0); po = [(math.cos(a) * (.34 + .07 * math.sin(3 * a) + .05 * math.sin(5 * a + 1)) + 2.55, .0016, math.sin(a) * (.13 + .03 * math.sin(2 * a + 2)) - 1.15) for a in np.linspace(0, 2 * PI, 60, endpoint=False)]; oggetto('pozza', po, [tuple(range(60))[::-1]], ac, rad, liscio=False)
    R_ = random.Random(8); erba(rad, [(R_.uniform(-5, 6), -3.42 + R_.uniform(-.02, .05), R_.randint(12, 40), R_.uniform(.05, .17)) for _ in range(46)] + [(-2.02, -2.22, 26, .11), (-2.0, -2.9, 30, .15), (2.8, -1.95, 24, .10), (-1.6, -3.1, 18, .08), (2.2, -2.85, 16, .09)])
    P = cavo(rad, (-7, 3.9, -3.9), (8, 4.25, -3.9), .55); q = P[13]
    for s_, dx, dy in (('FRx', -.05, -.40), ('REx', .06, -.47)): sc_ = scarpa(rad, s_); sc_.rotation_mode = 'XYZ'; sc_.location = (q.x + dx, q.y + dy, q.z); sc_.rotation_euler = (-1.25, .5 if dx < 0 else -.7, 0); tubo('stringa', [tuple(q), (q.x + dx * .8, q.y + dy + .13, q.z + .02)], .0022, materiale('str', PANNA, .8), rad, seg=6)
    rete_muro(rad); palazzi(rad)


def acciaio(): return materiale('acciaio', (.6, .6, .61), .32, 1., var=.3, scala=120)


def rail(rad):
    m = materiale('blu', (.03, .12, .62), .32, .0, var=.18, scala=60, coat=.6); lu = materiale('lucido', (.62, .63, .66), .22, 1., var=.35, scala=200)
    tubo('tubo', [(-1.2, .39, 0), (1.2, .39, 0)], .03, m, rad, seg=40); tubo('consumo', [(-1.15, .3915, 0), (1.15, .3915, 0)], .0292, lu, rad, seg=40)
    for x in (-.95, 0, .95): scatola('gamba', .045, .37, .045, m, x, 0, 0, rad); scatola('piede', .09, .014, .5, m, x, 0, 0, rad); [tubo('bullone', [(x, .014, z), (x, .024, z)], .011, lu, rad, seg=6) for z in (-.21, .21)]


def cassa(rad):
    scatola('box', 1.9, .398, .8, materiale('box', rough=.62, img='box.png', bump=.35, scala=160, uv=True, alt='box.png', dist=.0022, ao=.7), 0, 0, -.4, rad, .003); a = acciaio()
    scatola('ang1', 1.9, .006, .05, a, 0, .3955, -.0235, rad, .001); scatola('ang2', 1.9, .05, .006, a, 0, .351, .0005, rad, .001); scatola('ang3', 1.9, .006, .05, a, 0, .3955, -.7765, rad, .001)


def pad(rad):
    scatola('pad', 1.84, .178, 1.7, materiale('pad', rough=.62, img='pad.png', bump=.35, scala=160, uv=True, alt='pad.png', dist=.0022, ao=.7), 0, 0, 0, rad, .004); a = acciaio()
    for s in (-1, 1): scatola('a', .05, .006, 1.7, a, s * .896, .1755, 0, rad, .001); scatola('b', .006, .05, 1.7, a, s * .92, .131, 0, rad, .001)
    scatola('c', 1.84, .006, .05, a, 0, .1755, .826, rad, .001); scatola('d', 1.84, .05, .006, a, 0, .131, .85, rad, .001)


def braccio(rad, nome): # avambraccio (dal polso al gomito) e parte alta, in felpa
    fe = materiale('felpa', PANNA, .95, bump=.45, scala=520, var=.3, sheen=.4, ao=.6, aod=.05); co = materiale('costina', tuple(c * .8 for c in PANNA), .95, bump=.8, scala=700, var=.2, sheen=.3); a, b = vuoto('AV' + nome, rad), vuoto('OM' + nome, rad); L_ = .30
    tela('av', [(.038, .033, .033, 0, 0), (.062, .043, .042, 0, 0), (.12, .046, .046, 0, 0), (.24, .052, .052, 0, 0), (L_ + .02, .053, .053, 0, 0), (L_ + .05, .040, .040, 0, 0)], fe, a, U=48, seme=21, righe=80, pieghe=[(.05, .005, .008, .4), (.075, .006, .009, 2.6), (.105, .005, .010, 1.), (.25, .005, .010, -1.8), (.28, .006, .010, -1.2)]); tela('polsino', [(.012, .0275, .0265, 0, 0), (.045, .033, .032, 0, 0)], co, a, U=40, seme=22, righe=8); tubo('polsoG', [(0, -.012, 0), (0, .05, 0)], .0225, materiale('pelleP', (.52, .285, .165), .52, var=.16, scala=70), a)
    tela('om', [(-.05, .040, .040, 0, 0), (-.02, .053, .053, 0, 0), (.12, .058, .058, 0, 0), (L_, .070, .070, 0, 0), (L_ + .28, .095, .095, 0, 0)], fe, b, U=48, seme=23, righe=70, pieghe=[(.02, .006, .010, -1.6), (.05, .005, .012, -1.), (.2, .005, .02, 1.)])
    a['box'] = [-.06, -.03, -.06, .06, L_ + .06, .06]; b['box'] = [-.08, -.06, -.08, .08, L_ + .10, .08]; return a, b


def quarter(rad):
    R, H = 2.2, 1.6; A = math.acos(1 - H / R); n = 48; W = 5.2; v, f = [], []
    for i in range(n + 1): a = A * (1 - i / n); y, z = R * (1 - math.cos(a)), R * (math.sin(A) - math.sin(a)); v += [(-W, y, z), (W, y, z)]
    f = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)]; zf = R * math.sin(A)
    oggetto('curva', v, f, materiale('curva', rough=.42, img='curva.png', bump=.15, scala=90, uv=True, coat=.12, alt='curva.png', dist=.0028, ao=.6), rad, uv=lambda p, q: (p[0] / (2 * W) + .5, 1 - math.asin(max(-1, min(1, (zf - p[2]) / R))) / A if True else 0))
    leg = materiale('pedana', rough=.62, img='pedana.png', bump=.3, scala=120, uv=True, alt='pedana.png', dist=.002, ao=.6); scatola('pedana', 2 * W, .04, 1.5, leg, 0, H - .04, -.75, rad, .002); tubo('coping', [(-W, 1.6, -.004), (W, 1.6, -.004)], .026, acciaio(), rad, seg=36)
    fer = materiale('ringhiera', (.05, .05, .055), .4, .8);
    for y in (2.15, 2.65): tubo('r', [(-W, y, -1.46), (W, y, -1.46)], .02, fer, rad)
    for x in np.arange(-W, W + .1, 1.3): tubo('p', [(x, 1.6, -1.46), (x, 2.65, -1.46)], .02, fer, rad)
    # attorno alla rampa: lo stesso parco
    cem = materiale('cemento', rough=.5, img='terra20.png', bump=.12, scala=260, uv=True, alt='cemento_h.png', dist=.005, pori=.16, aod=.05, ao=.7, coat=.06); oggetto('terra', [(-26, 0, -14), (14, 0, -14), (14, 0, 14), (-26, 0, 14)], [(0, 3, 2, 1)], cem, rad, uv=lambda p, q: (p[0] / 7 + .5, p[2] / 7), liscio=False)
    bor = materiale('bordo', (.52, .50, .46), .62, bump=.3, var=.22, scala=50); ver = fogliame('foglieA', (.035, .085, .014)); ver2 = fogliame('foglieB', (.05, .11, .018), (.30, .40, .06)); ver3 = fogliame('foglieC', (.022, .065, .018), (.10, .22, .045)); chi = fogliame('foglieD', (.075, .15, .025), (.24, .36, .06)); er = fogliame('erbaM', (.055, .13, .018), (.20, .33, .05)); tr = materiale('corteccia', (.15, .105, .07), .92, bump=.9, scala=28, var=.5, ao=.4); R_ = random.Random(16)
    for s_ in (-1, 1): # i fianchi della rampa
        k = [(s_ * W, 0, zf)] + [(s_ * W, y, z) for _, y, z in v[2 * n::-2]] + [(s_ * W, H, -1.5), (s_ * W, 0, -1.5)]; oggetto('fianco', k, [tuple(range(len(k)))], bor, rad, liscio=False)
    mu = materiale('muro', rough=.72, img='graffiti.png', bump=.18, scala=90, uv=True, ao=.5); ZW = -5.2
    def tratto(x0, z0, x1, z1, u0, u1, h=2.3): A_, C_ = Vector((x0, 0, z0)), Vector((x1, 0, z1)); oggetto('muro', [(x0, 0, z0), (x1, 0, z1), (x1, h, z1), (x0, h, z0)], [(0, 1, 2, 3)], mu, rad, uv=lambda p, q: (u0 + (u1 - u0) * (Vector((p[0] - x0, 0, p[2] - z0)).length / (C_ - A_).length), p[1] / h), liscio=False); tubo('cimasa', [(x0, h + .03, z0), (x1, h + .03, z1)], .07, bor, rad, seg=12)
    tratto(-22, 5, -13.5, -3.2, .0, .40); tratto(-13.5, -3.2, -6.5, ZW, .24, .58); tratto(-6.5, ZW, 9, ZW, .24, .98)
    # prato a sinistra della rampa, con alberi, cespugli e fiori
    f_ = [(-6.3, 3.2), (-6.3, -5.1), (-13.2, -3.1), (-15.2, -1.0), (-13.5, 1.6), (-10, 3.0)]; oggetto('pratoB', [(x, .03, z) for x, z in f_], [tuple(range(len(f_)))[::-1]], materiale('pratoB', (.06, .125, .022), .9, var=.5, scala=14, bump=.8, ao=0), rad, liscio=False); tubo('cordolo', [(x, .03, z) for x, z in f_ + f_[:1]], .06, bor, rad, seg=8)
    def dentro(x, z):
        c = False
        for (x1, z1), (x2, z2) in zip(f_, f_[1:] + f_[:1]):
            if (z1 > z) != (z2 > z) and x < (x2 - x1) * (z - z1) / (z2 - z1) + x1: c = not c
        return c
    prato(rad, lambda x, z: .03 if dentro(x, z) else -1, -15.2, -6.3, -5.1, 3.2, er, 190000, .13, 9)
    for x, z, q, m in ((-7.2, -3.6, .55, ver2), (-8.6, -4.0, .6, ver), (-7.0, 1.9, .45, ver3), (-10.2, -3.4, .6, ver3), (-11.8, -2.6, .55, ver2), (-9.4, 1.9, .5, ver), (-7.1, -.9, .4, ver2), (-12.6, .2, .5, ver)): foglie_('cespuglio', [(x + R_.uniform(-.6, .6) * q, .03 + q * R_.uniform(.35, .75), z + R_.uniform(-.4, .4) * q, q * R_.uniform(.45, .8)) for _ in range(6)], int(15000 * q), .04, m, rad, int(900 + x * 10))
    fiori(rad, [q for q in ((R_.uniform(-13, -6.4), .03, R_.uniform(-4.6, 2.8)) for _ in range(150)) if dentro(q[0], q[2])], 3)
    for i, (x, z, h_, r_, m) in enumerate(((-8.3, -1.9, 2.7, 1.7, ver2), (-11.4, .6, 2.9, 1.8, ver), (-10.6, -6.8, 3.6, 2.2, ver3), (-5.5, -7.0, 3.3, 2.1, ver), (-1.2, -7.2, 3.5, 2.1, ver2), (3.4, -7.0, 3.3, 2.1, ver3), (-16.5, -5.5, 3.6, 2.4, ver2), (8, -7.4, 3.5, 2.2, ver))): albero(rad, x, .03, z, h_, r_, m, tr, 60 + i, 15000, .085)
    foglie_('siepe', [(x + R_.uniform(-.3, .3), R_.uniform(1.3, 3.0), -6.6 + R_.uniform(-.4, .4), R_.uniform(.7, 1.1)) for x in np.arange(-15, 10, .55)], 60000, .085, chi, rad, 35); foglie_('siepe', [(-14.5 - i * .5 + R_.uniform(-.3, .3), R_.uniform(1.3, 3.0), -4.2 + i * .75, R_.uniform(.8, 1.2)) for i in range(14)], 24000, .085, chi, rad, 37)
    palazzi(rad, -19); cassa_audio(rad, -1.55, H, -1.05, .25); zaino(rad, -2.15, H, -1.15, -.3); zaino(rad, 2.75, H, -1.2, .4); piccione(rad, .9, 2.67, -1.46, .5); piccione(rad, 1.12, 2.67, -1.46, -.6); piccione(rad, -3.1, 2.67, -1.46, .2); panchina(rad, -5.75, 3.55, .0); lampione(rad, -6.0, -2.4)
    for x, z, g_ in ((2.1, 3.0, .4), (-3.9, 3.3, 1.2)): cono(rad, x, z, g_)
    sassi(rad)
    g = gruppo_(rad, 1.75, H + .40, -1.36); g.rotation_mode = 'QUATERNION'; g.rotation_quaternion = Quaternion((1, 0, 0), -.16) @ Matrix(((0, 0, -1), (1, 0, 0), (0, -1, 0))).to_quaternion(); tavola(g).name = 'TAV2'; tk = truck(g, 'TF2'); tk.location = (.19, -.042, 0); t2 = truck(g, 'TR2'); t2.location = (-.19, -.042, 0); t2.rotation_mode = 'XYZ'; t2.rotation_euler = (0, PI, 0)
    R_ = random.Random(8); erba(rad, [(R_.uniform(-5.5, 6), z0_ + R_.uniform(-.02, .04), R_.randint(10, 30), R_.uniform(.04, .12)) for z0_ in (R * math.sin(A) + .02,) for _ in range(16)])


def costruisci(scena, mani=True):
    svuota(); sc = bpy.context.scene; rad = vuoto('RADICE'); rad.rotation_euler = (PI / 2, 0, 0)
    if scena == 'V': quarter(rad); luce(sc, (.42, .6, .62))
    else: parco(rad); {'r': rail, 'b': cassa, 'M': pad, 'F': lambda r: None}[scena](rad); luce(sc)
    mob = dict(tav=tavola(rad), tf=truck(rad, 'TF'), tr=truck(rad, 'TR'), fr=scarpa(rad, 'FR'), re=scarpa(rad, 'RE'), sf=stinco(rad, 'SF'), sr=stinco(rad, 'SR'), cf=coscia(rad, 'CF'), cr=coscia(rad, 'CR'), bu=busto(rad), )
    mob['of'] = vuoto('OF', rad); mob['or'] = vuoto('OR', rad)
    if mani:
        for t_, k_ in (('presa', 'p'), ('appoggio', 'a')):
            for l_, s_ in (('D', 1), ('S', -1)): mob[t_ + l_], mob['pa' + k_ + l_] = mano(rad, t_ + l_, t_, s_)
    mob['avp'], mob['omp'] = braccio(rad, 'P'); mob['ava'], mob['oma'] = braccio(rad, 'A')
    for n_ in ('of', 'or'): mob[n_]['box'] = [-.08, -.05, -.09, .08, .05, .09]
    pantaloni(rad, mob['sf'], mob['cf'], mob['of'], 'F'); pantaloni(rad, mob['sr'], mob['cr'], mob['or'], 'R')
    for o in mob.values(): o.rotation_mode = 'QUATERNION'
    return sc, rad, mob
