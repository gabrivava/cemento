"""Porta nell'app i modelli di Blender per l'animazione in diretta: python esporta.py -> video/modelli.bin (geometria) e modelli.json (indice)"""
import sys, os, json, bpy, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import scena as S
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'video'); os.makedirs(R, exist_ok=True)
sc, rad, mob = S.costruisci('F'); dg = bpy.context.evaluated_depsgraph_get(); buf = b''; ind = {}
# le parti troppo fitte si alleggeriscono: sul telefono contano i triangoli
for n, g in mob.items():
    if n in ('re', 'tr'): continue
    pz = {}
    for o in g.children_recursive:
        if o.type != 'MESH': continue
        for m in o.modifiers:
            if m.type == 'SUBSURF': m.levels = min(m.levels, 1)
        if len(o.data.polygons) > 4000: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = 3000 / len(o.data.polygons)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    for o in g.children_recursive:
        if o.type != 'MESH': continue
        me = o.evaluated_get(dg).to_mesh(); me.calc_loop_triangles(); uv = me.uv_layers.active; nl = me.corner_normals
        for t in me.loop_triangles:
            m = o.data.materials[t.material_index] if o.data.materials else None; q = pz.setdefault(m.name if m else '-', dict(m=m, v=[])); q['v'] += [(*me.vertices[me.loops[l].vertex_index].co, *nl[l].vector, *(uv.data[l].uv if uv else (0, 0))) for l in t.loops]
        o.evaluated_get(dg).to_mesh_clear()
    L = []
    for nome, q in pz.items():
        a = np.array(q['v'], np.float64); a[:, :3] = np.round(a[:, :3] * 60000); a[:, 3:6] = np.round(a[:, 3:6] * 127); a[:, 6:] = np.round(a[:, 6:].clip(0, 1) * 65535); a = a.astype(np.int32); u, inv = np.unique(a, axis=0, return_inverse=True); inv = inv.reshape(-1); assert len(u) < 65536 and abs(u[:, :3]).max() < 32768, (n, nome, len(u), abs(u[:, :3]).max())
        def metti(x):
            global buf
            buf += b'\0' * (-len(buf) % 4); p = len(buf); buf += x.tobytes(); return p
        nn = np.concatenate([u[:, 3:6], np.zeros((len(u), 1), np.int32)], 1); b = q['m'].node_tree.nodes['Principled BSDF'].inputs
        L.append(dict(n=nome.split('.')[0], v=len(u), i=len(inv), p=metti(np.concatenate([u[:, :3], np.zeros((len(u), 1), np.int32)], 1).astype(np.int16)), no=metti(nn.astype(np.int8)), uv=metti(u[:, 6:].astype(np.uint16)), ix=metti(inv.astype(np.uint16)), c=[round(x, 4) for x in b['Base Color'].default_value[:3]], r=round(b['Roughness'].default_value, 2), m=round(b['Metallic'].default_value, 2)))
    ind[n] = L; print(n, sum(x['i'] // 3 for x in L), 'triangoli')
open(os.path.join(R, 'modelli.bin'), 'wb').write(buf); json.dump(ind, open(os.path.join(R, 'modelli.json'), 'w'), separators=(',', ':')); print(len(buf) // 1024, 'KB')
