"""Gira tutti i video che mancano, quattro alla volta: python coda.py <movimenti> <uscita> <file con le chiavi, una per riga: scena chiave>. Si puo' fermare e rilanciare."""
import sys, os, subprocess, threading, time
mov, usc, el = sys.argv[1:4]; Q = [r.split() for r in open(el) if r.strip()]; lk = threading.Lock(); G = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gira.py')
def prendi():
    with lk:
        while Q and os.path.exists(f'{usc}/{Q[0][1]}.mp4'): Q.pop(0)
        if not Q: return None
        s = Q[0][0]; b = []; i = 0; tanti = max(1, min(5, len(Q) // 4)) # verso la fine gruppi piccoli, cosi' nessuno resta fermo
        while i < len(Q) and len(b) < tanti:
            if Q[i][0] == s:
                k = Q.pop(i)[1]
                if not os.path.exists(f'{usc}/{k}.mp4'): b.append(k)
            else: i += 1
        return s, b
def lavora():
    while (p := prendi()):
        r = subprocess.run([sys.executable, G, p[0], mov, usc, *p[1]], env={**os.environ, 'FILI': '1'}, capture_output=True, text=True); print('\n'.join(x for x in (r.stdout + r.stderr).split('\n') if x.startswith('FATTO') or 'VISTA' in x or 'Error' in x and 'CUEW' not in x), flush=True)
T = [threading.Thread(target=lavora) for _ in range(int(os.environ.get('INSIEME', '4')))]; [t.start() for t in T]; [t.join() for t in T]; print('CODA FINITA')
