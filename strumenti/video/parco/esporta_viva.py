"""Modelli leggeri per l'animazione in diretta: python esporta_viva.py <cartella>. Ogni pezzo = parti [materiale, vertici, indici, uv] + eventuale seconda forma (piega) e pesi delle ossa"""
import sys, os, json, math, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import scena as S
out = sys.argv[1]; os.makedirs(out, exist_ok=True); S.svuota(); rad = S.vuoto('R'); buf = b''; ind = {}
# la suola ha bisogno di qualche riga di punti in piu' per curvarsi
import bmesh; piega_ = S.piega
def piega(g, z0=.045, z1=.085, gradi=40):
    for o in g.children:
        if o.type != 'MESH': continue
        bm = bmesh.new(); bm.from_mesh(o.data)
        if max((len([e for e in v.link_edges]) for v in bm.verts), default=0) > 24 or max((len(f.verts) for f in bm.faces), default=0) > 12:
            for z in (z0, .058, .072, z1): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1))
            bm.to_mesh(o.data)
        bm.free()
    piega_(g, z0, z1, gradi)
S.piega = piega
def metti(x):
    global buf
    buf += b'\0' * (-len(buf) % 4); p = len(buf); buf += x.tobytes(); return p
def scrivi(nome, parti): # parti: {materiale: (col, ruv, met, V[n,3], N[n,3], UV[n,2], I[k], V2|None, W|None)}
    L = []
    for m, (c, r, me, V, N, U, I, V2, W) in parti.items():
        assert len(V) < 65536, (nome, m, len(V)); q = dict(n=m, v=len(V), i=len(I), c=[round(float(x), 4) for x in c], r=round(float(r), 2), m=round(float(me), 2)); i16 = lambda A: np.concatenate([np.round(A * 30000).astype(np.int16), np.zeros((len(A), 1), np.int16)], 1); q['p'] = metti(i16(V)); q['no'] = metti(np.concatenate([np.round(N * 127).astype(np.int8), np.zeros((len(N), 1), np.int8)], 1)); q['uv'] = metti(np.round(U.clip(0, 1) * 65535).astype(np.uint16)); q['ix'] = metti(np.asarray(I, np.uint16))
        if V2 is not None: q['p2'] = metti(i16(V2))
        if W is not None: q['w'] = metti(np.round(W * 255).astype(np.uint8))
        L.append(q)
    ind[nome] = L; print(nome, sum(x['i'] // 3 for x in L), 'triangoli', sum(x['v'] for x in L), 'vertici')
def leggi(o, dg): # triangoli con normali e uv, per materiale
    e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); uv = me.uv_layers.active; nl = me.corner_normals; R = {}
    for t in me.loop_triangles: R.setdefault(t.material_index, []).extend((*me.vertices[me.loops[l].vertex_index].co, *nl[l].vector, *(uv.data[l].uv if uv else (0, 0))) for l in t.loops)
    e.to_mesh_clear(); return {k: np.array(v, np.float64) for k, v in R.items()}
def pezzo(nome, g, salta=(), chiave=None, legg={}):
    P = {}
    ogg = [o for o in g.children_recursive if o.type == 'MESH' and not o.name.split('.')[0].startswith(tuple(salta) or ('\0',))]
    for o in ogg:
        for m in o.modifiers:
            if m.type == 'SUBSURF': m.levels = m.render_levels = min(m.levels, 1)
        b = o.name.split('.')[0]
        if b in legg: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = legg[b]
    if chiave:
        for o in ogg: o.data.shape_keys.key_blocks[chiave].value = 0
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); A = [leggi(o, dg) for o in ogg]; B = None
    if chiave:
        B = []
        for o, a_ in zip(ogg, A):
            K0 = np.array([q.co for q in o.data.shape_keys.key_blocks['Basis'].data]); K1 = np.array([q.co for q in o.data.shape_keys.key_blocks[chiave].data]) - K0; r_ = {}
            for mi, x in a_.items():
                D = ((x[:, None, :3] - K0[None]) ** 2).sum(2); n4 = np.argsort(D, 1)[:, :4]; w = 1 / (np.take_along_axis(D, n4, 1) + 1e-9); w /= w.sum(1, keepdims=True); y = x.copy(); y[:, :3] += (K1[n4] * w[..., None]).sum(1); r_[mi] = y
            B.append(r_)
        for o in ogg: o.data.shape_keys.key_blocks[chiave].value = 0
    for k, o in enumerate(ogg):
        for mi, a in A[k].items():
            m = o.data.materials[mi] if o.data.materials else None; n = m.name.split('.')[0] if m else '-'; q = P.setdefault(n, dict(m=m, a=[], b=[])); q['a'].append(a); q['b'].append(B[k][mi] if B else a)
    out_ = {}
    for n, q in P.items():
        a = np.concatenate(q['a']); b2 = np.concatenate(q['b']); K_ = np.concatenate([np.round(a[:, :3] * 30000), np.round(a[:, 3:6] * 40), np.round(a[:, 6:] * 4000), np.round(b2[:, :3] * 30000)], 1).astype(np.int32); u, i1, inv = np.unique(K_, axis=0, return_index=True, return_inverse=True); b = q['m'].node_tree.nodes['Principled BSDF'].inputs
        out_[n] = (b['Base Color'].default_value[:3], b['Roughness'].default_value, b['Metallic'].default_value, a[i1, :3], a[i1, 3:6], a[i1, 6:], inv.reshape(-1), b2[i1, :3] if chiave else None, None)
    scrivi(nome, out_)
pezzo('tav', S.tavola(rad), legg={'vite': .6}); pezzo('tf', S.truck(rad, 'TF'), salta=('cupola',), legg={'ruota': .7})
for n, k in (('fr', 'FR'), ('re', 'RE')): pezzo(n, S.scarpa(rad, k), salta=('cuciture', 'zigrino', 'occhiello', 'fodera'), chiave='piega', legg={'tomaia': .5, 'laccio': .55, 'collo': .45, 'puntale': .5, 'riga': .5})
# pantaloni: la stessa forma, meno fitta
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scena.py')).read(); i = src.index('def pantaloni('); corpo = src[i:src.index("    m = jeans(); o = tela('gamba' + nome")]
ns = dict(S.__dict__); exec(corpo + '    return A, base, fless, k_\n', ns); sm = lambda u: (lambda u: u * u * (3 - 2 * u))(max(0, min(1, u))); L_ = S.L_GAMBA
for n, k in (('gf', 'F'), ('gr', 'R')):
    A, base, fless, k_ = ns['pantaloni'](rad, None, None, None, k); m = bpy.data.materials.new('jeans' + k); U_, R_ = 30, 74; o1 = S.tela('a', A, m, rad, U=U_, seme=k_, righe=R_, pieghe=base); o2 = S.tela('b', A, m, rad, U=U_, seme=k_, righe=R_, pieghe=fless); V1 = np.array([v.co for v in o1.data.vertices]); V2 = np.array([v.co for v in o2.data.vertices]); N = np.array([v.normal for v in o1.data.vertices])
    c = V1.copy(); c[:, 1] = 0; N *= np.sign((N * c).sum(1))[:, None] # normali in fuori
    # una colonna in piu' per chiudere la trama
    ix = np.arange(len(V1)).reshape(R_ + 1, U_); ixc = np.concatenate([ix, ix[:, :1]], 1); g = ixc.reshape(-1); V1, V2, N = V1[g], V2[g], N[g]; uv = np.stack([np.tile(np.arange(U_ + 1) / U_, R_ + 1), 1 - (V1[:, 1] + .04) / .94], 1); I = []
    for r in range(R_):
        for q in range(U_): a, b = r * (U_ + 1) + q, (r + 1) * (U_ + 1) + q; I += [a, b, b + 1, a, b + 1, a + 1]
    W = []
    for y in V1[:, 1]: cc = sm((y - (L_ - .085)) / .17); bb = (1 - sm((y + .02) / .17)) * (1 - cc); W.append((bb, 1 - cc - bb, cc, 0))
    scrivi(n, {'jeans' + k: ((1, 1, 1), .93, 0, V1, N, uv, I, V2, np.array(W))})
# mani: dita ferme, palmo che segue il polso
for t in ('presa', 'appoggio'):
    for l, s in (('D', 1), ('S', -1)):
        S.mano(rad, t + l, t, s); P = {}
        for o in [x for x in bpy.data.objects if x.type == 'MESH' and x.name.startswith(t + l) and x.name.split('.')[0][len(t) + 1:] in ('g', 'u')]:
            for m in list(o.modifiers):
                if m.type in ('ARMATURE', 'SOLIDIFY'): o.modifiers.remove(m)
            if o.name.split('.')[0].endswith('g'): d = o.modifiers.new('d', 'DECIMATE'); d.ratio = 2600 / len(o.data.polygons) / 2
            bpy.context.view_layer.update(); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); me.calc_loop_triangles(); gi = o.vertex_groups['p'].index; V = np.array([v.co for v in me.vertices]); N = np.array([v.normal for v in me.vertices]); W = np.array([[1 - x, x, 0, 0] for x in [next((q.weight for q in v.groups if q.group == gi), 0) for v in me.vertices]]); I = [v for q in me.loop_triangles for v in q.vertices]; e.to_mesh_clear(); mt = o.data.materials[0]; b = mt.node_tree.nodes['Principled BSDF'].inputs; n = 'pelle' if o.name.split('.')[0].endswith('g') else 'unghia'
            if n in P: p = P[n]; P[n] = (*p[:3], np.concatenate([p[3], V]), np.concatenate([p[4], N]), np.concatenate([p[5], V[:, :2] * 0]), list(p[6]) + [x + len(p[3]) for x in I], None, np.concatenate([p[8], W]))
            else: P[n] = (b['Base Color'].default_value[:3], b['Roughness'].default_value, 0, V, N, V[:, :2] * 0, I, None, W)
        scrivi(t + l, P)
a, b = S.braccio(rad, 'P'); pezzo('av', a, legg={'av': .22, 'polsino': .3}); pezzo('om', b, legg={'om': .2})
open(f'{out}/modelli.bin', 'wb').write(buf); json.dump(ind, open(f'{out}/modelli.json', 'w'), separators=(',', ':')); print(len(buf) // 1024, 'KB')
