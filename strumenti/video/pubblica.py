"""Mette nell'app quello che Blender ha finito: python pubblica.py <uscita di gira.py>. Copia filmati e fondali in video/ e aggiorna FILMATI in dati.js."""
import sys, os, re, glob, shutil
from PIL import Image
usc = sys.argv[1]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); V = os.path.join(R, 'video')
for f in glob.glob(f'{usc}/fondale-?.png'):
    o = os.path.join(V, os.path.basename(f)[:-3] + 'webp')
    if not os.path.exists(o): i = Image.open(f); i.thumbnail((2048, 2048), Image.LANCZOS); i.save(o, quality=80, method=6)
for f in glob.glob(f'{usc}/*.mp4'):
    if not f.endswith('.tmp.mp4'): shutil.copy(f, V)
K = sorted(os.path.basename(f)[:-4] for f in glob.glob(f'{V}/*.mp4')); d = os.path.join(R, 'dati.js'); s = open(d).read(); s, n = re.subn(r'const FILMATI = .*;', "const FILMATI = '" + ' '.join(K) + "'.split(' ');", s); assert n == 1; open(d, 'w').write(s)
# dati.js sta nella cache dell'app: con una versione nuova i telefoni lo riscaricano
w = os.path.join(R, 'sw.js'); q = open(w).read(); open(w, 'w').write(re.sub(r'cemento-(\d+)', lambda m: f'cemento-{int(m[1]) + 1}', q, count=1))
print(len(K), 'filmati,', sum(os.path.getsize(os.path.join(V, k + '.mp4')) for k in K) // 1024, 'KB')
