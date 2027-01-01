"""Gira i video: python gira.py <scena F|r|b|M|V> <cartella dei movimenti .json> <uscita> [--foto] [--soglia n] chiave...
Il fondale si rende una volta sola, largo e pulito; per ogni fotogramma si rende solo la zona della tavola con la sua ombra e la si
appoggia sul fondale, spostato come se la camera girasse sul cavalletto. Cosi' un video costa minuti e non ore."""
import sys, os, json, math, time, subprocess, bpy, cv2, numpy as np
from mathutils import Vector, Quaternion, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import scena as S
B = S.B; LATO = int(os.environ.get('LATO', '720')); DIAF = 19.  # stesso diametro per fondale e zona, o la sfocatura non combacia: diametro del diaframma in millimetri
CAM = dict(F=((.35, .47, 3.05), .52), V=((3.0, 2.45, 2.75), .62)); CAM.update(r=CAM['F'], b=((.35, .68, 3.05), .62), M=((.35, .58, 3.35), .62))


PEZZI = ('tav', 'tf', 'tr', 'fr', 're', 'sf', 'sr', 'cf', 'cr', 'bu', 'of', 'or', 'avp', 'omp', 'ava', 'oma')
LONTANI = {'collina', 'erbaP_', 'palazzo', 'cornicione', 'serbatoio', 'gambaT', 'scala', 'ant'} # gia' dipinti nel fondale, non si vedono dietro le gambe


def camera(sc, pos):
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); sc.collection.objects.link(o); sc.camera = o; o.location = B(pos); c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.dof.use_dof = True; c.dof.aperture_fstop = 1.0; o.rotation_mode = 'QUATERNION'; return o


def verso(o, t): d = (B(t) - o.location).normalized(); o.rotation_quaternion = d.to_track_quat('-Z', 'Y')
def fuoco_px(fov, n): return n / 2 / math.tan(fov / 2)
def rot(o): return np.array(o.rotation_quaternion.to_matrix())  # colonne = assi della camera


def imposta(sc, n):
    r = sc.render; r.engine = 'CYCLES'; c = sc.cycles; c.samples = n; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'FAST'; c.denoising_quality = os.environ.get('DEN', 'BALANCED'); c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 0; c.caustics_reflective = c.caustics_refractive = False; r.use_persistent_data = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'; r.image_settings.compression = 5
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .06; r.threads_mode = 'FIXED'; r.threads = int(os.environ.get('FILI', '4'))


def metti(mob, q):
    def p(o, d):
        o.location = d['p']; x, y, z, w = d['q']; o.rotation_quaternion = (w, x, y, z)
        if o in (mob['fr'], mob['re']):
            for c in o.children:
                if c.type == 'MESH': c.data.shape_keys.key_blocks['piega'].value = d.get('f', 0) / 40
        for n_, x in (('sf', 'F'), ('sr', 'R')):
            if o is mob[n_]: bpy.data.objects['gamba' + x].data.shape_keys.key_blocks['flesso'].value = d.get('f', 0)
    p(mob['tav'], q['tav']); p(mob['tf'], q['tf']); p(mob['tr'], q['tr']); p(mob['fr'], q['fr']); p(mob['re'], q['re']); [p(mob[n], q[n]) for n in ('sf', 'sr', 'cf', 'cr', 'bu', 'of', 'or')]
    for t in ('avp', 'omp', 'ava', 'oma'):
        m = q.get(t); o = mob[t]
        if m: p(o, m); o.scale = [max(.001, m['s'])] * 3
        else: o.location = (0, -50, 0); o.scale = [.001] * 3
    for t in ('presa', 'appoggio'):
        m = next((h for h in q['mani'] if h['tipo'] == t and not h.get('ferma')), None)
        for l in 'DS':
            if t + l not in mob: continue
            for o, d in ((mob[t + l], m), (mob['pa' + t[0] + l], q.get('pa' + t[0]))):
                if m and d and bool(m.get('dx')) == (l == 'D'): p(o, d); o.scale = (1, 1, 1)
                else: o.location = (0, -50, 0)


def chiave(mob, f):
    for o in mob.values(): o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f); o.keyframe_insert('scale', frame=f)
    for o in (mob['fr'], mob['re']):
        for c in o.children:
            if c.type == 'MESH': c.data.shape_keys.key_blocks['piega'].keyframe_insert('value', frame=f)
    for x in 'FR': bpy.data.objects['gamba' + x].data.shape_keys.key_blocks['flesso'].keyframe_insert('value', frame=f)


def rete(o):  # tutti i vertici d'ingombro (scatole) in coordinate del pezzo
    if 'box' in o: b = list(o['box']); return [Vector((x, y, z)) for x in (b[0], b[3]) for y in (b[1], b[4]) for z in (b[2], b[5])]
    out = []
    for c in o.children_recursive:
        if c.type == 'MESH': out += [c.matrix_local @ Vector(b) for b in c.bound_box]
    lo = [min(v[i] for v in out) for i in range(3)]; hi = [max(v[i] for v in out) for i in range(3)]; return [Vector((a, b, c)) for a in (lo[0], hi[0]) for b in (lo[1], hi[1]) for c in (lo[2], hi[2])]


def liscia(a, s): k = np.exp(-.5 * (np.arange(-3 * s, 3 * s + 1) / s) ** 2); k /= k.sum(); p = np.pad(a, ((3 * s, 3 * s), (0, 0)), 'edge'); return np.stack([np.convolve(p[:, i], k, 'valid') for i in range(a.shape[1])], 1)


def main():
    a = sys.argv[1:]; foto = '--foto' in a; a = [x for x in a if x != '--foto']; sp = 6
    if '--campioni' in a: i = a.index('--campioni'); sp = int(a[i + 1]); del a[i:i + 2]
    sce, mov, usc, *K = a; os.makedirs(usc, exist_ok=True); sc, rad, mob = S.costruisci(sce, any(q['mani'] for k in K for q in json.load(open(os.path.join(mov, k + '.json')))['f'])); pos, fov = CAM[sce]; cam = camera(sc, pos); imposta(sc, sp); box = {k: rete(o) for k, o in mob.items()}
    sole = next(o for o in sc.objects if o.name == 'sole'); ds = -(sole.rotation_quaternion @ Vector((0, 0, 1))); tmp = os.path.join(usc, f'_{os.getpid()}'); os.makedirs(tmp, exist_ok=True)
    # fondale largo
    cen = (-1, .1, 0) if sce == 'V' else (.1, .6, 0) if sce == 'r' else (0, .42, 0); largo = 1.46 if sce == 'F' else 1.5 if sce == 'M' else 1.7 if sce == 'r' else 1.62; N = int(fuoco_px(largo, 2) and LATO / 2 / math.tan(fov * .82 / 2) * 2 * math.tan(largo / 2)); fd = os.path.join(usc, f'fondale-{sce}.png'); verso(cam, cen); Rb = rot(cam); fb = fuoco_px(largo, N)
    if not os.path.exists(fd):
        for o in mob.values(): o.location = (0, -50, 0)
        cam.data.angle = largo; cam.data.dof.aperture_fstop = cam.data.lens / DIAF; cam.data.dof.focus_distance = (B(cen) - cam.location).length; sc.render.resolution_x = sc.render.resolution_y = N; sc.cycles.samples = int(os.environ.get('FONDO', '72')); sc.render.use_border = False; sc.render.filepath = fd + '.tmp.png'; bpy.ops.render.render(write_still=True); os.replace(fd + '.tmp.png', fd); sc.cycles.samples = sp
    for o in list(sc.objects):
        if o.name.split('.')[0] in LONTANI: o.hide_render = True # gli alberi sono gia' nel fondale
    fondo = cv2.imread(fd).astype(np.float32); sc.render.resolution_x = sc.render.resolution_y = LATO; sc.render.use_border = True; sc.render.use_crop_to_border = True; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .17; sc.render.motion_blur_position = 'START'
    ed = lambda q: np.array(q['tav']['p'])
    for k in K:
        out = os.path.join(usc, k + '.mp4')
        if os.path.exists(out) and not foto: continue
        t0 = time.time(); m = json.load(open(os.path.join(mov, k + '.json'))); F = m['f']; n = len(F); P = np.array([ed(q) for q in F])
        # la camera segue la tavola con calma, e stringe un po' quando la tavola e' lontana
        c = liscia(P, 5);
        if sce == 'V': tgt = c + np.array([0, .10, 0])
        else: tgt = np.stack([c[:, 0], .19 + (c[:, 1] - .1) * .54, c[:, 2] * .4], 1)
        tgt = liscia(tgt, 3); dist = np.linalg.norm(tgt - np.array(pos), axis=1); zoom = (1.10 if sce == 'F' else 1.16 if sce != 'V' else 1.22); FV = 2 * np.arctan(zoom / 2 / dist); FV = liscia(FV[:, None], 6)[:, 0]
        # il cavallo dei pantaloni non entra mai nel quadro: se serve l'inquadratura scende
        CV = np.array([tuple(Vector(q['bu']['p']) + Quaternion((q['bu']['q'][3], *q['bu']['q'][:3])) @ Vector((0, -.165, 0))) for q in F]); cp = np.array(pos)
        def cav(j): verso(cam, tgt[j]); R_ = rot(cam); E_ = np.array(tuple(B(CV[j]) - cam.location)) @ R_; k_ = -E_[2] * math.tan(FV[j] / 2); return (E_[0] / k_, E_[1] / k_, R_) if E_[2] < -.05 else (9, 9, R_)
        # esce dall'alto o di lato: per tutto il trick si sceglie la via piu' corta
        pr = [cav(j) for j in range(n)]; serve = lambda a, b: sum(max(0, 1.05 - a_[a]) if b > 0 else max(0, 1.05 + a_[a]) for a_ in pr if max(abs(a_[0]), abs(a_[1])) < 1.05); asse_, verso_ = min(((1, 1), (0, 1), (0, -1)), key=lambda q_: serve(*q_) * (1 if q_[0] else 1.15 if sce == 'V' else 9))
        if sce == 'V': # in rampa il lato da cui escono le gambe cambia durante il trick, e i piedi restano nel quadro
            VIE = ((1, 1), (1, -1), (0, 1), (0, -1)); C_ = np.zeros((n, 4))
            for j in range(n):
                a_ = pr[j]; q = F[j]; PP = []
                for x_ in ('fr', 're'): w_ = np.array(tuple(B(Vector(q[x_]['p']) + Quaternion((q[x_]['q'][3], *q[x_]['q'][:3])) @ Vector((0, .04, 0))) - cam.location)) @ a_[2]; k_ = -w_[2] * math.tan(FV[j] / 2); PP.append((w_[0] / k_, w_[1] / k_))
                for w, (a, b) in enumerate(VIE): m_ = 0 if max(abs(a_[0]), abs(a_[1])) > 1.04 else max(0, 1.05 - a_[a] * b); C_[j, w] = m_ * m_ + 60 * max(0, max((p_[a] + b * m_) * b - .82 for p_ in PP)) ** 2
            T_ = C_[0].copy(); da = []
            for j in range(1, n): m_ = T_[:, None] + (1 - np.eye(4)); da.append(m_.argmin(0)); T_ = m_.min(0) + C_[j]
            via = [int(T_.argmin())]
            for q_ in reversed(da): via.append(int(q_[via[-1]]))
            via = via[::-1]
            for giro in range(16):
                A_ = [cav(j) for j in range(n)]; dy = np.array([0 if max(abs(a_[0]), abs(a_[1])) > 1.04 else max(0, 1.05 - a_[VIE[v][0]] * VIE[v][1]) for a_, v in zip(A_, via)])
                if dy.max() < .005: break
                for w, (a, b) in enumerate(VIE):
                    y_ = np.where(np.array(via) == w, dy, 0); d2 = liscia(np.array([y_[max(0, j - 3):j + 4].max() for j in range(n)])[:, None], 3)[:, 0]
                    for j in range(n): v_ = A_[j][2][:, a] * b * d2[j] * dist[j] * math.tan(FV[j] / 2); tgt[j] -= np.array([v_[0], v_[2], -v_[1]])
            for giro in range(10): # i piedi hanno la precedenza: se restano fuori, l'inquadratura torna verso di loro
                O_ = np.zeros((n, 2)); R2 = []
                for j in range(n):
                    a_ = cav(j); q = F[j]; R2.append(a_[2])
                    for x_ in ('fr', 're'):
                        w_ = np.array(tuple(B(Vector(q[x_]['p']) + Quaternion((q[x_]['q'][3], *q[x_]['q'][:3])) @ Vector((0, .04, 0))) - cam.location)) @ a_[2]; k_ = -w_[2] * math.tan(FV[j] / 2)
                        for c_ in (0, 1):
                            e_ = w_[c_] / k_; o_ = e_ - math.copysign(.88, e_) if abs(e_) > .9 else 0
                            if abs(o_) > abs(O_[j, c_]): O_[j, c_] = o_
                if np.abs(O_).max() < .03: break
                D_ = liscia(np.array([[max(O_[max(0, j - 3):j + 4, c_], key=abs) for c_ in (0, 1)] for j in range(n)]), 2)
                for j in range(n): v_ = (R2[j][:, 0] * D_[j, 0] + R2[j][:, 1] * D_[j, 1]) * dist[j] * math.tan(FV[j] / 2); tgt[j] += np.array([v_[0], v_[2], -v_[1]])
        for giro in range(0 if sce == 'V' else 12):
            dy = np.zeros(n); Rq = []
            for j in range(n): a_ = cav(j); Rq.append(a_[2][:, asse_]); dy[j] = 0 if max(abs(a_[0]), abs(a_[1])) > 1.04 else max(0, 1.05 - a_[asse_] * verso_)
            if dy.max() < .005: break
            w_ = 7; d2 = np.array([dy[max(0, j - w_):j + w_ + 1].max() for j in range(n)]); d2 = liscia(d2[:, None], 3)[:, 0]
            for j in range(n): v_ = Rq[j] * verso_ * d2[j] * dist[j] * math.tan(FV[j] / 2); tgt[j] -= np.array([v_[0], v_[2], -v_[1]]) # da Blender a moto
        for giro in range(0 if sce == 'V' else 10): # anche in strada i piedi hanno la precedenza sul resto
            O_ = np.zeros((n, 2)); R2 = []
            for j in range(n):
                a_ = cav(j); q = F[j]; R2.append(a_[2])
                for x_ in ('fr', 're'):
                    w_ = np.array(tuple(B(Vector(q[x_]['p']) + Quaternion((q[x_]['q'][3], *q[x_]['q'][:3])) @ Vector((0, .06, 0))) - cam.location)) @ a_[2]; k_ = -w_[2] * math.tan(FV[j] / 2)
                    for c_ in (0, 1):
                        e_ = w_[c_] / k_; o_ = e_ - math.copysign(.78, e_) if abs(e_) > .8 else 0
                        if abs(o_) > abs(O_[j, c_]): O_[j, c_] = o_
            if np.abs(O_).max() < .03: break
            D_ = liscia(np.array([[max(O_[max(0, j - 3):j + 4, c_], key=abs) for c_ in (0, 1)] for j in range(n)]), 2)
            for j in range(n): v_ = (R2[j][:, 0] * D_[j, 0] + R2[j][:, 1] * D_[j, 1]) * dist[j] * math.tan(FV[j] / 2); tgt[j] += np.array([v_[0], v_[2], -v_[1]])
        print('CAVALLO', k, 'fuori quadro' if dy.max() < .02 else f'IN VISTA {dy.max():.2f}', flush=True)
        for o in list(mob.values()) + [cam]: o.animation_data_clear()
        prev = {}
        for i, q in enumerate(F):
            for d in [q[x] for x in PEZZI if x in q] + q['mani']: # stesso segno dei quaternioni, sennò la sfocatura gira al contrario
                key = d.get('tipo') or next(x for x in PEZZI if d is q.get(x)); l = prev.get(key)
                if l and sum(x * y for x, y in zip(l, d['q'])) < 0: d['q'] = [-x for x in d['q']]
                prev[key] = d['q']
            metti(mob, q); chiave(mob, i + 1)
        for o in mob.values():
            an = o.animation_data.action
            for lay in an.layers:
                for st in lay.strips:
                    for cb in st.channelbags:
                        for fc in cb.fcurves:
                            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
        def cam_a(j): j = min(max(j, 0), n - 1); a0 = int(j); a1 = min(a0 + 1, n - 1); f = j - a0; verso(cam, tgt[a0] * (1 - f) + tgt[a1] * f); return FV[a0] * (1 - f) + FV[a1] * f
        quali = [int(n * x) for x in (.12, .3, .42, .52, .66, .82)] if foto else range(n)
        FE = os.environ.get('FETTA')
        if FE: quali = list(range(n))[int(FE[0])::int(FE[2])]
        vid = None if foto or FE else subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{LATO}x{LATO}', '-r', str(m['fps']), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-threads', '1', out + '.tmp.mp4'], stdin=subprocess.PIPE); st = []
        for j in quali:
            sc.frame_set(j + 1); fv = cam_a(j); cam.data.angle = fv; cam.data.dof.aperture_fstop = cam.data.lens / DIAF;  cam.data.dof.focus_distance = (B(P[j]) - cam.location).length; Rc = rot(cam); f = fuoco_px(fv, LATO); bpy.context.view_layer.update()
            # zona da rendere: pezzi in movimento (con il fotogramma dopo) e la loro ombra
            pts = []
            for jj in (j, min(j + 1, n - 1)):
                for nm, d in [(x, F[jj][x]) for x in PEZZI if x in F[jj]] + [(h['tipo'] + ('D' if h.get('dx') else 'S'), h) for h in F[jj]['mani']]:
                    x, y, z, w = d['q']; q = Quaternion((w, x, y, z)); pts += [B(q @ v + Vector(d['p'])) for v in box[nm]]
            al = list(pts)
            for v in pts:
                if sce == 'V': # l'ombra cade sulla curva: si prova lungo il raggio
                    for s in np.linspace(.05, 4, 40):
                        w = v + ds * s; y, z = w.z, -w.y; z0 = 2.2 * math.sin(math.acos(1 - 1.6 / 2.2))
                        if (z < 0 and y <= 1.6) or y <= 0 or (0 <= z < z0 and y < 1.6 and math.hypot(z0 - z, 2.2 - y) >= 2.2): al.append(w); break
                else: al.append(v + ds * (v.z / -ds.z if ds.z < 0 else 0))
            E = (np.array([tuple(v - cam.location) for v in al]) @ Rc); E = E[E[:, 2] < -.05]; U = np.stack([LATO / 2 + f * E[:, 0] / -E[:, 2], LATO / 2 - f * E[:, 1] / -E[:, 2]], 1); g = 40; x0, y0 = np.floor(U.min(0) - g).astype(int).clip(0, LATO); x1, y1 = np.ceil(U.max(0) + g).astype(int).clip(0, LATO)
            # fondale ruotato come la camera (media su mezzo fotogramma: e' la sfocatura del movimento)
            base = np.zeros((LATO, LATO, 3), np.float32); T = 3
            for t in range(T):
                fz = cam_a(j + .17 * t / T); R1 = rot(cam); f1 = fuoco_px(fz, LATO); Kc = np.array([[f1, 0, LATO / 2], [0, -f1, LATO / 2], [0, 0, 1]]) @ np.diag([1, 1, -1]); Kb = np.array([[fb, 0, N / 2], [0, -fb, N / 2], [0, 0, 1]]) @ np.diag([1, 1, -1]); M = Kc @ R1.T @ Rb @ np.linalg.inv(Kb); base += cv2.warpPerspective(fondo, M, (LATO, LATO), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            base /= T; cam_a(j)
            if x1 - x0 > 8 and y1 - y0 > 8:
                r = sc.render; r.border_min_x = x0 / LATO; r.border_max_x = x1 / LATO; r.border_min_y = 1 - y1 / LATO; r.border_max_y = 1 - y0 / LATO; r.filepath = os.path.join(tmp, 'z.png'); bpy.ops.render.render(write_still=True); z = cv2.imread(r.filepath).astype(np.float32); hh, ww = min(z.shape[0], y1 - y0), min(z.shape[1], x1 - x0); z = z[:hh, :ww]
                a = np.ones((hh, ww), np.float32); e = 34
                for i in range(e): v = (i + .5) / e; a[i, :] = np.minimum(a[i, :], v if y0 > 0 else 1); a[hh - 1 - i, :] = np.minimum(a[hh - 1 - i, :], v if y1 < LATO else 1); a[:, i] = np.minimum(a[:, i], v if x0 > 0 else 1); a[:, ww - 1 - i] = np.minimum(a[:, ww - 1 - i], v if x1 < LATO else 1)
                a = a[..., None]; base[y0:y0 + hh, x0:x0 + ww] = base[y0:y0 + hh, x0:x0 + ww] * (1 - a) + z * a
            fr = base.clip(0, 255).astype(np.uint8)
            if FE: cv2.imwrite(os.path.join(usc, f'{k}-{j:03d}.png'), fr)
            elif foto: st.append(fr)
            else: vid.stdin.write(fr.tobytes())
        if FE: pass
        elif foto: cv2.imwrite(os.path.join(usc, k + '.jpg'), np.concatenate([np.concatenate(st[:3], 1), np.concatenate(st[3:], 1)], 0), [1, 88])
        else: vid.stdin.close(); vid.wait(); os.replace(out + '.tmp.mp4', out)
        print('FATTO', k, len(list(quali)), f'{time.time() - t0:.0f}s', flush=True)


main()
