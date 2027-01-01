'use strict';
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const app = $('#app'), nav = $('#nav');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cap = (s) => s && s[0].toUpperCase() + s.slice(1);
const giorno = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const data = (t) => new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });
const caso = (a) => a[Math.floor(Math.random() * a.length)];

// usura: la tavola si rovina con gli slide, i truck con i grind, le ruote con tutto. Il livello preso su quella tavola la accelera.
// zona: [grind o slide che la consumano, punteggi dei quattro gradi, alto, basso (parti dell'altezza)]
const ZONE = {
  nose: [['nose', 'nb'], [1, 5, 9, 14], 0, .2], centro: [['board', 'lip'], [1, 6, 12, 18], .2, .8], tail: [['tail', 'blunt'], [1, 5, 9, 14], .8, 1],
  davanti: [['5050', 'ng', 'crook', 'over'], [1, 8, 16, 26], .13, .32], dietro: [['5050', '50', 'smith', 'feeble'], [1, 8, 16, 26], .68, .87],
};
const GRADI = { nose: 4, centro: 4, tail: 4, davanti: 4, dietro: 4, ruote: 3 }, G_RUOTE = [12, 35, 70];
/* ---------- dati salvati ---------- */
const CH = 'cemento';
const NUOVO = () => ({ v: 1, u: 0, nome: '', goofy: false, fatti: {}, prove: {}, prova: [], basi: {}, stk: {}, tav: [], sett: null, vinte: 0, giocate: 0, sk: null, extra: 0, ses: null, diario: [], lin: null, linee: 0, dado: 'so', legno: 0, grip: 0, ruote: 0, graf: 0, col: 4, scritta: '', colS: 0, fontS: 0, dimS: 1, posS: .497, latS: .5, girS: 90, foto: 0, truck: 0, nata: 0, lvn: 1, usi: {}, muro: [], crew: null, vid: {}, vic: {}, linea: 'S' });
const PEZZI = { legno: LEGNI, grip: GRIP, ruote: RUOTE, truck: TRUCK, graf: GRAFICHE, col: COLORI, colS: COLORI, fontS: CARATTERI };
// la scritta: grandezza, posizione lungo la tavola e di lato, inclinazione. [di base, minimo, massimo]
const MISURE = { dimS: [1, .3, 4], posS: [.497, .04, .96], latS: [.5, .05, .95], girS: [90, -180, 180] };
const dritta = () => Object.fromEntries(Object.entries(MISURE).map(([k, m]) => [k, m[0]]));
const okTav = (l) => (Array.isArray(l) ? l : []).filter((s) => s && (FOGLIO.includes(s.k) || typeof s.k === 'string' && s.k.startsWith('b:') && valida(s.k.slice(2))) && [s.x, s.y, s.g, s.z].every(Number.isFinite));
const okPezzi = (o, da = {}) => { for (const k in PEZZI) o[k] = Number.isInteger(da[k]) && PEZZI[k][da[k]] ? da[k] : NUOVO()[k]; for (const k in MISURE) { const [b, i, a] = MISURE[k]; o[k] = Number.isFinite(da[k]) ? Math.min(a, Math.max(i, da[k])) : b; } o.scritta = typeof da.scritta === 'string' ? da.scritta.slice(0, 14) : ''; o.foto = Number.isFinite(da.foto) ? da.foto : 0; return o; };
const pulisci = (x) => {
  const n = NUOVO(); if (!x || typeof x !== 'object') return n;
  try { x = JSON.parse(JSON.stringify(x).replace(/"v-(shove-disaster|shove-tail|varial-disaster|tre-disaster|shove-axle|varial-axle|tre-axle)/g, (_, k) => '"v-' + { 'shove-disaster': 'bigspin-disaster', 'shove-tail': 'bigspin-tail', 'varial-disaster': 'bigflip-disaster', 'tre-disaster': 'bigflip-disaster', 'shove-axle': 'bigspin-axle', 'varial-axle': 'bigflip-axle', 'tre-axle': 'bigflip-axle' }[k]).replace(/"([rfns])-(shove3?|fshove|varial|tre)-([rb][a-z0-9]+)-([fb])-/g, (t, s, i, g, l) => x.vid && Object.keys(x.vid).some((k) => k.startsWith(t.slice(1))) ? t : `"${s}-${entraG(i, g, l, s)}-${g}-${l}-`)); } catch { /* resta com'era */ } // nomi corretti
  for (const k in n) if (typeof x[k] === typeof n[k] || n[k] === null) n[k] = x[k] ?? n[k];
  for (const k in n.fatti) if (!valida(k) || !Number.isFinite(n.fatti[k])) delete n.fatti[k];
  for (const k in n.prove) if (!valida(k) || !Array.isArray(n.prove[k])) delete n.prove[k];
  n.prova = (Array.isArray(n.prova) ? n.prova : []).filter(valida); n.tav = okTav(n.tav);
  if (n.linea !== 'V') n.linea = 'S'; { const b = {}; for (const [k] of BASI) if (Number.isFinite(n.basi?.[k])) b[k] = n.basi[k]; n.basi = b; }
  for (const k in n.vic) if (!valida(k) || !Number.isFinite(n.vic[k]) || Object.hasOwn(n.fatti, k)) delete n.vic[k];
  for (const k in n.vid) if (!valida(k) || !Number.isFinite(n.vid[k])) delete n.vid[k];
  for (const k in n.stk) if (!FOGLIO.includes(k)) delete n.stk[k];
  if (n.sett && !(Array.isArray(n.sett.ks) && n.sett.ks.every(valida))) n.sett = null;
  const conti_ = (o) => o && typeof o === 'object' && !Array.isArray(o);
  for (const k of ['extra', 'linee', 'vinte', 'giocate']) if (!Number.isFinite(n[k]) || n[k] < 0) n[k] = 0;
  okPezzi(n, n); if (!Number.isFinite(n.nata) || n.nata < 0) n.nata = 0; if (!Number.isInteger(n.lvn) || n.lvn < 1) n.lvn = 1;
  const usi = {}; for (const z of [...Object.keys(ZONE), 'tot']) if (Number.isFinite(n.usi?.[z]) && n.usi[z] > 0) usi[z] = n.usi[z]; n.usi = usi;
  if (n.crew) { const c = n.crew, o = (q) => q && TIPI[q.t] && typeof q.id === 'string' && Number.isFinite(q.n) && q.n > 0 && [0, 1, 2].includes(q.q) && (q.t !== 'k' || valida(q.k)) ? { id: q.id, t: q.t, n: q.n, q: q.q, ...(q.t === 'k' ? { k: q.k } : {}), ...(Number.isInteger(q.a) && q.a > 0 ? { a: q.a } : {}) } : null; n.crew = { n: typeof c.n === 'string' && c.n.trim() ? c.n.slice(0, 18) : 'La mia crew', presi: (Array.isArray(c.presi) ? c.presi : []).filter((x) => typeof x === 'string').slice(-60), pari: Number.isFinite(c.pari) && c.pari > 0 ? c.pari : 12, duelli: (Array.isArray(c.duelli) ? c.duelli : []).filter((d) => d && Number.isFinite(d.t) && valida(d.mio) && valida(d.suo) && FINTI.some((f) => f.n.toLowerCase() === d.chi)).slice(-30).map((d) => ({ t: d.t, chi: d.chi, mio: d.mio, suo: d.suo, ...(['vinta', 'persa', 'pari'].includes(d.e) ? { e: d.e } : {}) })), ob: Object.fromEntries(['s', 'm'].map((p) => [p, { g: o(c.ob?.[p]?.g), io: o(c.ob?.[p]?.io) }])) }; }
  n.muro = (Array.isArray(n.muro) ? n.muro : []).filter((m) => m && [m.id, m.nata, m.fine].every(Number.isFinite)).map((m) => { const u = {}; for (const z in GRADI) u[z] = Number.isInteger(m.u?.[z]) ? Math.min(GRADI[z], Math.max(0, m.u[z])) : 0; return okPezzi({ id: m.id, nata: m.nata, fine: m.fine, tav: okTav(m.tav), u }, m); });
  if (n.ses && !(Array.isArray(n.ses.ks) && n.ses.ks.length === 3 && n.ses.ks.every(valida) && Number.isFinite(n.ses.t) && conti_(n.ses.l) && Array.isArray(n.ses.n))) n.ses = null;
  n.diario = (Array.isArray(n.diario) ? n.diario : []).filter((d) => d && ['t', 'min', 'ok', 'giu', 'pt'].every((k) => Number.isFinite(d[k])) && Array.isArray(d.n)).map((d) => ({ ...d, n: d.n.filter(valida) }));
  if (n.lin && !(Array.isArray(n.lin.ks) && n.lin.ks.length && n.lin.ks.every(valida) && Number.isInteger(n.lin.i) && n.lin.i >= 0 && n.lin.i <= n.lin.ks.length && Number.isInteger(n.lin.g))) n.lin = null;
  if (n.sk) { const g = n.sk.g; n.sk = Array.isArray(g) && g.length > 1 && g.every((q) => q && typeof q.n === 'string' && Number.isInteger(q.l) && q.l >= 0 && q.l < 6) ? { g: g.map((q) => ({ n: q.n, l: q.l })), st: (Array.isArray(n.sk.st) ? n.sk.st : []).filter((i) => g[i]) } : null; }
  return n;
};
const O = { u: null, crew: null, amici: [], duelli: [], rispetti: [], spot: [], chiusi: [], ritrovi: [], video: [], url: {}, stato: '' }; // account online: vedi in fondo
let PROVA = false; // prova con tutto sbloccato: finché è accesa niente viene salvato
let S, nuvola = null, timer, inCorso = false, ancora = false;
const SITO = !window.claude?.use && ONLINE.aperto; // dentro claude.ai niente account: ci pensa già lui
const leggi = () => { try { return JSON.parse(localStorage.getItem(CH)); } catch { return null; } };
function salva() {
  if (PROVA) return;
  S.u = Date.now();
  try { localStorage.setItem(CH, JSON.stringify(S)); } catch { /* memoria piena o bloccata */ }
  if (nuvola) { clearTimeout(timer); timer = setTimeout(manda, 900); }
  if (O.u) { clearTimeout(O.t); O.t = setTimeout(invia, 1500); }
}
const ricorda = (u) => { try { localStorage.setItem(CH + '-sync', u); } catch { /* niente */ } };
async function manda() {
  if (PROVA) return;
  if (inCorso) { ancora = true; return; }
  inCorso = true;
  try { const c = JSON.parse(JSON.stringify(S)); await nuvola.set(c); ricorda(c.u); } catch { avviso('Salvato solo su questo telefono'); }
  inCorso = false; if (ancora) { ancora = false; manda(); }
}
function unisci(r, mio, ult) { // r = salvato online, mio = su questo telefono, ult = ultimo allineamento
  if (!mio.u || mio.u === ult) return r; if (r.u === ult) return mio; // cambiato uno solo
  const [a, b] = r.u > mio.u ? [r, mio] : [mio, r]; // cambiati tutti e due: unisce, senza perdere trick chiusi
  return { ...a, fatti: { ...b.fatti, ...a.fatti }, stk: { ...b.stk, ...a.stk }, vid: { ...b.vid, ...a.vid }, vic: { ...b.vic, ...a.vic }, basi: { ...b.basi, ...a.basi }, prove: { ...b.prove, ...a.prove }, muro: [...b.muro.filter((m) => !a.muro.some((q) => q.id === m.id)), ...a.muro].sort((p, q) => p.id - q.id), u: Date.now() };
}
// Dentro claude.ai i progressi si salvano anche nello spazio privato di chi la usa.
async function collega() {
  if (!window.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/stato'); let snap = await doc.get();
    if (!snap.exists && snap.metadata?.fromCache) return;
    if (snap.exists) {
      const r = pulisci(JSON.parse(JSON.stringify(snap.data()))), mio = S;
      let ult = 0; try { ult = +localStorage.getItem(CH + '-sync') || 0; } catch { /* niente */ }
      if (PROVA) return; S = unisci(r, mio, ult);
    }
    if (PROVA) return; nuvola = doc;
    if (S.u) { try { localStorage.setItem(CH, JSON.stringify(S)); } catch { /* niente */ } if (!snap.exists || S.u !== snap.data().u) manda(); else ricorda(S.u); }
    sel = null; vai();
  } catch { /* resta il salvataggio sul telefono */ }
}

/* ---------- trick ---------- */
const spec = Object.fromEntries(SPECIALI.flatMap(([f, o]) => Object.entries(o).map(([k, v]) => ['sp-' + k, [...v, f]])));
const specS = Object.keys(spec); for (const k in RAMPA) spec[k] = [RAMPA[k][0], RAMPA[k][2], 'Rampa']; // la rampa ha nomi suoi, come gli speciali
const soloSp = (k) => spec[k] && !RAMPA[k], inRampa = (F = Object.keys(S.fatti)) => F.some((k) => RAMPA[k]);
const pz = (k) => { if (k.startsWith('v-')) return { s: 'v', i: k, g: '', l: '', o: '' }; const [s, i, g = '', l = '', o = ''] = k.split('-'); return { s, i, g, l, o }; };
const grd = (g) => GRIND[g.slice(1)] || MAN[g];
const gDi = (k) => RAMPA[k] ? RAMPA[k][6] || '' : pz(k).g.slice(1); // con che cosa struscia
const mondo = (k) => { if (RAMPA[k]) return 'V'; if (k.startsWith('sp-')) return 'S'; const { g } = pz(k); return !g ? 'F' : MAN[g] ? 'M' : g[0] === 'r' ? 'R' : 'B'; };
function valida(k) {
  if (typeof k !== 'string') return false; if (k.startsWith('sp-') || k.startsWith('v-')) return !!Object.hasOwn(spec, k);
  const p = k.split('-'), h = Object.hasOwn; if (!h(STANCE, p[0]) || !h(ENTRATE, p[1] || '')) return false; if (p.length === 2) return true;
  const man = h(MAN, p[2]); return p.length === 5 && h(USCITE, p[4]) && (man ? p[3] === '' : /^[rb]/.test(p[2]) && h(GRIND, p[2].slice(1)) && (p[3] === 'f' || p[3] === 'b'));
}
function nome(k) {
  if (spec[k]) return spec[k][0]; if (SOPRANNOMI[k]) return SOPRANNOMI[k];
  const { s, i: i0, g, l, o } = pz(k), i = entraG(i0, g, l, s), n = [], lato = l ? (l === 'f' ? 'frontside ' : 'backside ') : '', fuori = !g || o === 'roll' ? '' : inFakie(g, o) ? ' to fakie' : ', ' + (o !== 'bs180' && g === 'nmanual' && (s === 'r' || s === 'n') && !gira180(i, g) ? 'nollie ' : '') + USCITE[o][0].toLowerCase(); // dal nose manual si poppa di nose
  if (gira180(i, g)) return cap(((SOPRANNOMI[s + '-' + i] || (s === 'r' ? '' : STANCE[s][0] + ' ') + ENTRATE[i][0]) + ', ' + (sopraIn(s, i, g) === 's' ? 'switch ' : '') + lato + grd(g)[0]).toLowerCase() + fuori);
  if (s !== 'r') n.push(STANCE[s][0]);
  if (!g || i !== 'ollie') n.push(ENTRATE[i][0]);
  if (g) n.push(lato + grd(g)[0]);
  return cap(n.join(' ').toLowerCase() + fuori);
}
const icone = (k) => { if (RAMPA[k]) return RAMPA[k][3]; if (spec[k]) return [k.slice(3)]; const { i, g, o } = pz(k); return !g ? [i] : i === 'ollie' && o === 'roll' ? [g] : [i, g, o]; };
const combo = (k) => { if (spec[k]) return !!RAMPA[k]?.[5]; const { i, g, o } = pz(k); return !!g && (i !== 'ollie' || o !== 'roll'); };
function forza(k) {
  if (RAMPA[k]) return RAMPA[k][1]; if (spec[k]) return 5; if (PRECISI[k]) return PRECISI[k]; const { s, i, g, o } = pz(k);
  return g ? pesoCombo(s, i, g, o) : STANCE[s][1] + ENTRATE[i][1];
}
const punti = (k) => { const f = forza(k); return Math.round(f * f * 1.6 + 10); };
const diff = (k) => Math.min(10, Math.max(1, Math.round(forza(k) / 1.8)));
const serve = (l) => 10 * (l - 1) ** 2, livello = (p) => Math.floor(Math.sqrt(p / 10)) + 1;
const fatto = (k) => Object.hasOwn(S.fatti, k);
const nodoOk = (n) => n.ks.some(fatto);
const vicino = (k) => !fatto(k) && Object.hasOwn(S.vic, k), inProva = (k) => !fatto(k) && (S.prova.includes(k) || vicino(k)); // a che punto sei
const badge = (k) => fatto(k) && Object.hasOwn(S.vid, k); // il badge del trick arriva solo con il video
NODI.forEach((n) => { n.t ||= nome(n.ks[0]); });
// pezzi che servono per una combo
function manca(k, F = Object.keys(S.fatti)) {
  const { i, g, o } = pz(k), out = [];
  if (RAMPA[k]) { const h = new Set(F), pp = F.map(pz); return RAMPA[k][4].filter((p) => !h.has(p) && !(!RAMPA[p] && pp.some((q) => q.i === pz(p).i && (q.s === pz(p).s || pz(p).s === 'r') || q.o === pz(p).i))).map(nome); }
  if (!combo(k)) return out;
  const v = (kk, t) => { if (!F.some((x) => { const p = pz(x); return kk(p); })) out.push(t); };
  if (i !== 'ollie') v((p) => p.i === i || p.o === i, ENTRATE[i][0]);
  v((p) => p.g === g, grd(g)[0]);
  if (o !== 'roll' && !inFakie(g, o)) v((p) => p.i === o || p.o === o || o === 'bs180' && p.i === 'fs180', o === 'bs180' ? '180' : ENTRATE[o][0]);
  return out;
}
function conti() {
  const x = { tot: 0, combo: 0, pt: 0, st: { r: 0, f: 0, n: 0, s: 0 }, w: { F: 0, R: 0, B: 0, M: 0, V: 0, S: 0 }, alba: 0, fonda: 0, notte: 0, sett: S.sett?.vinte || 0, vinte: S.vinte, giocate: S.giocate, cadute: 0, best: null, ha: fatto };
  const g = new Set(), u = new Set(), dd = new Set(), cd = {};
  for (const k in S.fatti) {
    const t = S.fatti[k], h = new Date(t).getHours(), p = pz(k); x.tot++; x.pt += punti(k); x.w[mondo(k)]++; dd.add(giorno(t));
    if (h < 5) x.fonda++; else if (h < 8) x.alba++; if (h >= 21 || h < 5) x.notte++;
    if (RAMPA[k]) { if (GRIND[gDi(k)]) g.add(gDi(k)); if (combo(k)) { x.combo++; cd[giorno(t)] = (cd[giorno(t)] || 0) + 1; if (!x.best || punti(k) > punti(x.best)) x.best = k; } }
    if (spec[k]) continue; x.st[p.s]++;
    if (p.g && GRIND[p.g.slice(1)]) g.add(p.g.slice(1));
    if (combo(k)) { x.combo++; if (p.o !== 'roll') u.add(p.o); cd[giorno(t)] = (cd[giorno(t)] || 0) + 1; if (!x.best || punti(k) > punti(x.best)) x.best = k; }
  }
  for (const k in S.prove) { const v = S.prove[k]; x.cadute += v[1] || 0; (v[2] || []).forEach((d) => dd.add(d)); }
  x.pt += S.extra; for (const d of S.diario) dd.add(giorno(d.t));
  x.grind = g.size; x.uscite = u.size; x.giorni = dd.size; x.comboDi = Math.max(0, ...Object.values(cd)); x.sp = x.w.S; x.lv = livello(x.pt); return x;
}
const nodoDi = (k) => NODI.findIndex((n) => n.ks.includes(k));
/* ---------- quali combo sono alla tua altezza ---------- */
const GIRI = GIRA180.slice(0, 6), NELL_ALBERO = new Set(NODI.filter((n) => n.combo).flatMap((n) => n.ks));
// combinazioni che nessuno fa davvero: non si propongono (chi vuole se le costruisce)
const sensata = (i, g, o, l, s) => entraG(i, g, l, s) === i && !['fs360', 'bs360'].includes(i) && !(GIRI.includes(i) && l && l !== i[0]) && !(GIRI.includes(i) && !['5050', '50', 'ng', 'manual', 'nmanual'].includes(MAN[g] ? g : g.slice(1))) && !(['bigspin', 'bigflip'].includes(i) && !(MAN[g] || g.slice(1) === 'board' || ['nose', 'tail', 'lip'].includes(g.slice(1)))) && !(i === 'fshove' && o === 'shove') && !(i === 'shove' && o === 'fshove');
function quelloCheSai(F = Object.keys(S.fatti)) { // pezzi già chiusi, anche dentro una combo
  const t = {}, g = new Set(), semplici = [], comb = [], ram = [];
  for (const k of F) { if (RAMPA[k]) ram.push(RAMPA[k][1]); if (spec[k]) continue; const p = pz(k), f = forza(k); (t[p.s] ||= new Set()).add(p.i); if (p.g) { g.add(p.g + '-' + p.l); g.add(p.s + '-' + p.g + '-' + p.l); if (p.o !== 'roll') (t.r ||= new Set()).add(p.o); (t[p.s] ||= new Set()).add('ollie'); } (combo(k) ? comb : semplici).push(f); }
  if (t.r?.has('fs180')) t.r.add('bs180out'); if (t.r?.has('bs180')) t.r.add('bs180out');
  const media = (a, base) => { const v = [...a].sort((x, y) => y - x).slice(0, 3); while (v.length < 3) v.push(base); return (v[0] + v[1] + v[2]) / 3; };
  const solo = media(semplici, 1); return { rampa: media(ram, 1), t, g, solo, mano: Math.max(4, Math.min(solo, 5 + comb.length / 2), media(comb, 4)), n: F.length };
}
// tutte le combo fatte con pezzi che sai e non troppo sopra la tua mano: { k, f }
let ricordo = {};
function pozzo(F) {
  const id = F ? '' : Object.keys(S.fatti).join(); if (id && ricordo.id === id) return ricordo.v;
  const q = quelloCheSai(F), out = [], tetto = q.mano + 3;
  for (const s in q.t) for (const i of q.t[s]) {
    if (!ENTRATE[i]) continue; const f1 = STANCE[s][1] + (i === 'ollie' ? 0 : ENTRATE[i][1]); if (f1 >= tetto) continue;
    for (const gl of q.g) {
      const p = gl.split('-'); if (p.length === 3) continue; const [g, l] = p, f2 = f1 + (PESO[g] || MAN[g][1]); if (f2 > tetto || s !== 'r' && !q.g.has(s + '-' + gl)) continue;
      for (const o in USCITE) { if (i === 'ollie' && o === 'roll' || o !== 'roll' && !inFakie(g, o) && !q.t.r?.has(o === 'bs180' ? 'bs180out' : o) || !sensata(i, g, o, l, s)) continue; const f = pesoCombo(s, i, g, o); if (f <= tetto) out.push({ k: [s, i, g, l, o].join('-'), f }); }
    }
  }
  const v = { ...q, c: out }; if (id) ricordo = { id, v }; return v;
}
const FASCE = { facile: ['Facile', 'Per scaldarti'], giusta: ['Giusta', 'Alla tua altezza'], tosta: ['Tosta', 'Un passo oltre'] };
const fascia = (f, mano) => f <= mano ? 'facile' : f <= mano + 1.5 ? 'giusta' : f <= mano + 3 ? 'tosta' : '';
const sorte = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); h = Math.imul(h ^ h >>> 15, 2246822507); return ((h ^ h >>> 13) >>> 0) / 4294967296; }; // sempre uguale per lo stesso testo
function scegli(l, n, seme) { // le migliori, tutte diverse tra loro
  const out = [], v = l.map((c) => ({ ...c, p: pz(c.k), r: sorte(seme + c.k) + (NELL_ALBERO.has(c.k) ? .5 : 0) }));
  while (out.length < n && v.length) { let b = 0, bv = -9; v.forEach((c, i) => { const x = c.r - out.reduce((a, q) => a + (q.p.g === c.p.g ? .5 : 0) + (q.p.i === c.p.i ? .25 : 0) + (q.p.o === c.p.o ? .25 : 0), 0); if (x > bv) { bv = x; b = i; } }); out.push(v.splice(b, 1)[0]); } return out.map((c) => c.k);
}
// è adatto a te adesso? vale per trick singoli e combo
const adatto = (k, F) => { const q = F ? quelloCheSai(F) : pozzo(); if (RAMPA[k]) return !manca(k, F).length && RAMPA[k][1] <= Math.max(2.5, q.rampa + 1.8); return combo(k) ? !manca(k, F).length && forza(k) <= q.mano + 3 : forza(k) <= Math.max(3, q.solo + 2); };
function prossimi(n) {
  const out = [], q = pozzo(), add = (k) => { if (out.length < n && k && !fatto(k) && !out.includes(k)) out.push(k); };
  const V_ = inRampa() ? NODI.filter((m) => m.v && !nodoOk(m) && adatto(m.ks[0])).map((m) => m.ks[0]) : []; let giri = 0; const ogni = q.n && Object.keys(S.fatti).filter((k) => RAMPA[k]).length * 2 > q.n ? 2 : 3; // chi va anche in rampa trova un trick di rampa ogni tanto
  for (const m of NODI) if (!m.v && !nodoOk(m) && (!m.combo || !manca(m.ks[0]).length && forza(m.ks[0]) <= q.mano + 3)) { if (++giri % ogni === 0 && V_.length) add(V_.shift()); add(m.ks[0]); }
  V_.forEach(add);
  for (const m of NODI) if (nodoOk(m)) m.ks.forEach(add);
  if (out.length < n) scegli(q.c.filter((c) => !fatto(c.k)), n, giorno(Date.now())).forEach(add);
  return out;
}
function aCaso() { // combo fatta con pezzi che sai già, alla tua altezza. null se i pezzi non bastano ancora
  const q = pozzo(), v = q.c.filter((c) => !fatto(c.k)), g = v.filter((c) => c.f <= q.mano + 1.5 && c.f > q.mano - 3); return (g.length ? caso(g) : v.length ? caso(v) : { k: null }).k;
}
// cosa imparare per aprire più combo nuove
function apre() {
  const q = pozzo(), F = Object.keys(S.fatti), ho = new Set(q.c.map((c) => c.k)), v = NODI.filter((m) => !m.v && !m.combo && !nodoOk(m) && forza(m.ks[0]) <= Math.max(3, q.solo + 1.5)).slice(0, 14);
  return v.map((m) => ({ k: m.ks[0], n: pozzo([...F, m.ks[0]]).c.filter((c) => !ho.has(c.k)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n)[0];
}

/* ---------- azioni ---------- */
const coda = [];
function oggiSkato(k) { const v = S.prove[k] ||= [0, 0, []]; v[2] ||= []; const d = giorno(Date.now()); if (!v[2].includes(d)) v[2].push(d); return v; }
function chiudi(k, zitto) {
  if (fatto(k)) return; const prima = conti().lv, gPrima = GRAFICHE.map((g, i) => haGraf(i)); S.fatti[k] = Date.now(); delete S.vic[k]; if (S.ses && !S.ses.n.includes(k)) S.ses.n.push(k); S.prova = S.prova.filter((x) => x !== k);
  if (S.sett?.ks[0] === k && combo(k) && !S.sett.presa) { S.sett.presa = true; S.sett.vinte = (S.sett.vinte || 0) + 1; }
  const x = conti(); controlla(x); salva();
  const g = GRAFICHE.find((q, i) => !gPrima[i] && haGraf(i)); if (g) setTimeout(avviso, zitto ? 0 : 2700, `Grafica sbloccata: ${g[0]}`);
  if (!zitto && !badge(k) && !['albero', 'trick'].includes(dove()[0])) { coda.push({ v: k }); premio(); }
  if (!zitto) avviso(`${x.lv > prima ? `Livello ${x.lv}!` : nome(k) + ':'} +${punti(k)} punti${badge(k) ? ', adesivo sbloccato' : '. Con il video sblocchi l’adesivo'}`);
}
function riapri(k) { if (S.ses) S.ses.n = S.ses.n.filter((x) => x !== k); delete S.fatti[k]; if (S.prove[k]) S.prove[k][0] = 0; salva(); }
function segna(k, giu) { // una prova: chiusa o caduta
  if (!giu) { const g = gDi(k), u = S.usi; u.tot = (u.tot || 0) + 1; for (const z in ZONE) if (ZONE[z][0].includes(g)) u[z] = (u[z] || 0) + 1; }
  const v = oggiSkato(k); v[giu]++; if (!fatto(k) && !S.prova.includes(k)) S.prova.push(k);
  if (S.ses) (S.ses.l[k] ||= [0, 0])[giu]++; return v;
}
function controlla(x = conti()) { obiettiviFatti(); duelliFatti(); for (const k in STICKER) if (!S.stk[k] && STICKER[k][2](x)) { S.stk[k] = Date.now(); coda.push(k); } premio(); }
let tAvv; function avviso(t) { const a = $('#avviso'); a.textContent = t; a.hidden = false; clearTimeout(tAvv); tAvv = setTimeout(() => { a.hidden = true; }, 2600); }
function premio() {
  const p = $('#premio'); if (!p.hidden || !coda.length) return; const k = coda.shift(); p.classList.remove('cart'); if (k.v) { if (badge(k.v) || !fatto(k.v)) return premio(); p.innerHTML = `<h2 class="go" style="font-size:62px">Chiuso!</h2><div style="display:flex;justify-content:center">${tri(k.v, icone(k.v).length > 1 ? 104 : 180)}</div><p style="font-size:20px;font-weight:800">${nome(k.v)}</p><p style="font-size:17px;margin:8px 0 14px">Il simbolo ora è colorato. Carica il video: prende il bordo d’oro e sblocchi l’adesivo.</p>${caricaH(k.v, 'c')}<button class="b" data-a="dopo" style="width:100%;margin-top:10px">Più tardi</button>`; p.hidden = false; $('[data-a=dopo]', p).focus(); return; }
  p.innerHTML = `<h2 class="go" style="font-size:66px">${STICKER[k][0]}</h2><div style="display:flex;justify-content:center">${sk(k, 290)}</div><p style="font-size:18px;font-weight:700">${STICKER[k][1]}: fatto. Lo sticker è tuo.</p><div class="riga"><button class="b c" data-a="attacca" data-k="${k}">Attaccalo</button><button class="b" data-a="dopo">Dopo</button></div>`;
  p.hidden = false; $('.b', p).focus();
}
const caricaH = (k, c = '', t = 'Carica il video') => `<label class="b ${c}" style="width:100%;${c ? 'border-color:var(--k);' : ''}cursor:pointer">${sv(CAM, 20, 2.4)}${t}<input type="file" accept="video/*" id="carica" data-k="${k}" class="vh"></label>`;
// lo provo, ci sono vicino, chiuso
const STADI = { provo: 'Lo provo', vicino: 'Ci sono vicino' };
const stadiH = (k) => { const s = vicino(k) ? 'vicino' : inProva(k) ? 'provo' : ''; return `<div class="stadi" role="group" aria-label="A che punto sei">${Object.entries(STADI).map(([d, t]) => `<button data-a="stadio" data-k="${k}" data-d="${d}" aria-pressed="${s === d}">${t}</button>`).join('')}<button data-a="spunta" data-k="${k}" aria-pressed="false">Chiuso</button></div>`; };
const promessa = 'Carica il video: il simbolo prende il bordo d’oro e sblocchi il suo adesivo per la tavola.';
function festaBadge(k) { const p = $('#premio'); p.classList.remove('cart'); p.innerHTML = `<h2 class="go" style="font-size:60px">Masterato!</h2><div style="display:flex;justify-content:center"><span class="medaglia">${tri(k, icone(k).length > 1 ? 104 : 190)}</span></div><p style="font-size:20px;font-weight:800">${nome(k)}</p><p>Adesso è anche un adesivo per la tua tavola.</p><button class="b c" data-a="attacca" data-k="b:${k}" style="width:100%">Attaccalo alla tavola</button><div class="riga"><a class="b o" href="#raccolta" data-a="dopo">Raccolta</a><button class="b" data-a="dopo">Continua</button></div>`; p.hidden = false; $('.b', p).focus(); }
const diBadge = (k) => k.startsWith('b:') ? k.slice(2) : '', nomeSk = (k) => diBadge(k) ? nome(diBadge(k)) : STICKER[k][0];
// un'icona sola, o tre in fila per le combo
const fila = (k, z) => { const v = icone(diBadge(k)), e = v.length > 1 ? z * .62 : z; return v.map((i, n) => [ICONE.indexOf(i), e, (n - (v.length - 1) / 2) * e * .88]); };
const skB = (k, z) => `<span class="bsk" style="width:${z}px;height:${z}px">${fila(k, z).map(([i, e, dx]) => `<span class="th" style="--z:${e}px;--x:${i % 8};--y:${i >> 3};left:${z / 2 + dx - e / 2}px;top:${(z - e) / 2}px"></span>`).join('')}</span>`;
function attacca(k) { S.tav.push({ k, x: .3 + Math.random() * .4, y: .55 + Math.random() * 2.7, g: Math.round(Math.random() * 40 - 20), z: .36 }); scelto = S.tav.length - 1; salva(); }

/* ---------- pezzi di interfaccia ---------- */
const th = (k, z, c = '') => { const i = Math.max(0, ICONE.indexOf(k)); return `<span class="th ${c}" style="--z:${z}px;--x:${i % 8};--y:${i >> 3}" aria-hidden="true"></span>`; };
const sk = (k, z, c = '') => { const i = FOGLIO.indexOf(k); return `<span class="sk ${c}" style="--z:${z}px;--x:${i % 6};--y:${Math.floor(i / 6)}" aria-hidden="true"></span>`; };
const tri = (k, z) => `<span class="tri">${icone(k).map((i, n) => `<span style="margin-left:${n ? -z * .1 : 0}px">${th(i, z)}</span>`).join('')}</span>`;
const sv = (p, z = 22, w = 3) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SW = { V: '<path d="M3 4V19H21M3 9C8 9 14 13 15 19"/>', L: '<path d="M3 19H21V7"/><circle cx="20" cy="6" r="2.500" fill="currentColor"/>', G: '<path d="M3 8H21M7 8V17M17 8V17"/>', A: '<path d="M4 13L12 5L20 13M4 20L12 12L20 20"/>', P: '<path d="M12 21V11M7 12V7M12 11V4M17 12V7M7 12C7 17 17 17 17 12"/>', F: '<circle cx="12" cy="12" r="7"/>', R: '<path d="M2 9H22M6 9V18M18 9V18"/>', B: '<path d="M3 8H21V17H3Z" fill="currentColor"/>', M: '<path d="M3 15L20 6"/><circle cx="7" cy="17.500" r="2.200" fill="currentColor"/><circle cx="17" cy="12" r="2.200" fill="currentColor"/>', S: '<path d="M12 3L20 12L12 21L4 12Z"/>' };
const MIRA = '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3" fill="currentColor"/>', GIRO = '<path d="M19.500 12A7.500 7.500 0 1 1 17 6.400M17.500 2.500V7H13"/>';
const CAM = '<rect x="2" y="6" width="13" height="12" rx="2"/><path d="M15 11L22 7V17L15 13Z"/>';
const SPUNTA = '<path d="M5 13L10 18L19 7"/>', SX = '<path d="M15 5L8 12L15 19"/>', DX = '<path d="M9 5L16 12L9 19"/>';
const et = (k) => { const w = mondo(k); return `<span class="et ${w}">${sv(SW[w], 17)}${w === 'S' ? 'Speciale' : MONDI[w]}</span>`; };
const ind = (h, t) => `<a class="ind" href="#${h}">${sv(SX)}${t}</a>`;
const barra = (p, c = '#F2762B') => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, p))}%;background:${c}"></i></div>`;
function dg(tipo, l, z) { // skater visto dall'alto, va verso l'alto
  const f = l === 'f', ln = f ? '#161412' : '#fff', K = '#161412', x = f ? 101 : 19;
  const ob = tipo === 'g' ? `<rect x="${x - 7}" y="8" width="14" height="104" rx="3" fill="#B8173F" stroke="${K}" stroke-width="3"/><path d="M60 20V5M54 11L60 5L66 11" fill="none" stroke="${ln}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>` : `<g${f ? '' : ' transform="matrix(-1 0 0 1 120 0)"'}><path d="M98 78A42 42 0 1 0 34 94M34 94L20 91M34 94L36 79" fill="none" stroke="${ln}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const gam = 'M58 42Q74 40 78 50M58 80Q74 82 78 72';
  return `<svg class="dg" width="${z}" height="${z}" viewBox="0 0 120 120" aria-hidden="true" style="background:${f ? '#E9E1CF' : '#4A4641'};${S.goofy ? 'transform:scaleX(-1)' : ''}">${ob}<rect x="50" y="26" width="20" height="70" rx="10" fill="#d9ae74" stroke="${K}" stroke-width="3"/><path d="${gam}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="${gam}" fill="none" stroke="#f0b48c" stroke-width="5" stroke-linecap="round"/><ellipse cx="58" cy="61" rx="12" ry="23" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M66 52H79Q82 61 79 70H66Z" fill="#C4450C" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="61" cy="61" r="11" fill="#C4450C" stroke="${K}" stroke-width="3"/></svg>`;
}
/* ---------- la tavola, dipinta a strati ---------- */
const MT = 0.12062256809338522; // quanto sporge ai lati della tavola
const RAP = 3.7782101167315174; // proporzioni della tavola
const SLIDE = ['nose', 'centro', 'tail'], ASSI = ['davanti', 'dietro'];
function usura() {
  const u = {}, F = Object.keys(S.fatti).filter((k) => S.fatti[k] >= S.nata), g = F.map(gDi), piu = Math.max(0, conti().lv - S.lvn) / 4; // slice: senza la lettera di rail o box
  for (const z in ZONE) { const n = g.filter((q) => ZONE[z][0].includes(q)).length + (S.usi[z] || 0) / 4; u[z] = n ? ZONE[z][1].filter((q) => n + piu >= q).length : 0; }
  const n = F.length + (S.usi.tot || 0) / 4; u.ruote = G_RUOTE.filter((q) => n >= q).length; return u;
}
const pezzi = (o) => okPezzi({}, o), attuale = () => ({ ...pezzi(S), tav: S.tav, u: usura() });
const rotta = () => [usura(), ...S.muro.map((m) => m.u)].some((u) => SLIDE.some((z) => u[z] === 4));
const haGraf = (i) => !GRAFICHE[i][3] || GRAFICHE[i][3](conti(), rotta);
const imm = {}, pronta = {};
const carica = (f) => imm[f] ||= new Promise((ok, no) => { const i = new Image(), via = () => { delete imm[f]; no(new Error(f)); }; i.onload = () => { pronta[f] = i; ok(i); }; i.onerror = via; if (f.startsWith('font:')) { const c = CARATTERI[f.slice(5)], fine = () => { pronta[f] = true; ok(true); }; if (document.fonts?.load) document.fonts.load(`${c[1]} 100px ${c[2]}`).then(fine, via); else fine(); } else if (f.startsWith('foto:')) conV('readonly', (s) => s.get(+f.slice(5)), 'f').then((v) => { if (v) i.src = URL.createObjectURL(v.b); else { pronta[f] = null; ok(null); } }).catch(via); else i.src = 'img/' + f; });
function immagini(t) {
  const l = ['tavola.webp', 'sheet.webp', ...((t.tav || []).some((s) => diBadge(s.k)) ? ['th.webp'] : [])], u = t.u || {}; if (t.graf || t.scritta || t.foto) l.push('ombra.webp'); if (t.graf) l.push(`g-${GRAFICHE[t.graf][1]}.webp`); if (t.foto) l.push('foto:' + t.foto); if (t.scritta) l.push('font:' + t.fontS);
  for (const z of SLIDE) if (u[z]) l.push(`segni-${u[z]}.webp`, `segni-${Math.min(2, u[z])}.webp`);
  if (t.ruote) { l.push('ferro.webp', `ruota-${u.ruote || 0}.webp`); if (u.ruote) l.push(`sporco-${u.ruote}.webp`); if (t.truck) l.push('vern-b.webp', 'vern-c.webp'); for (const z of ASSI) if (u[z]) l.push(`${t.truck ? 'scort' : 'grind'}-${u[z]}.webp`); }
  return [...new Set(l)];
}
const tela0 = (w, h) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); return [c, c.getContext('2d')]; };
// riempie con un colore o una sfumatura scritta come nel CSS
function campitura(x, d, w, h) {
  const c = d.match(/#[0-9a-f]{6}/g); if (d[0] === '#') { x.fillStyle = d; return x.fillRect(0, 0, w, h); }
  const a = (+(d.match(/(\d+)deg/)?.[1] || 180) - 180) * Math.PI / 180, L = Math.abs(h * Math.cos(a)) + Math.abs(w * Math.sin(a)); x.save(); x.translate(w / 2, h / 2); x.rotate(a);
  if (d.startsWith('repeating')) { const p = [...d.matchAll(/#[0-9a-f]{6} (\d+)px (\d+)px/g)].map((m) => [m[1] / 184 * w, m[2] / 184 * w]), giro = p.at(-1)[1]; for (let y = -L; y < L; y += giro) p.forEach(([i, f], n) => { x.fillStyle = c[n]; x.fillRect(-L, y + i, L * 2, f - i + .6); }); }
  else { const g = x.createLinearGradient(0, -L / 2, 0, L / 2), m = d.match(/(\d+)%/g) || [], netta = c.length === 2 && m.length === 2 && m[0] === m[1]; const pos = c.map((q, i) => { const t = d.slice(d.indexOf(q) + 7).match(/^ (\d+)%/); return t ? t[1] / 100 : i / (c.length - 1); }); c.forEach((q, i) => g.addColorStop(netta ? .5 : pos[i], q)); x.fillStyle = g; x.fillRect(-L, -L, L * 2, L * 2); }
  x.restore();
}
function tinto(f, colore, w, h) { // immagine chiara tinta di un colore, con un po' di riflesso
  const i = pronta[f], [c, x] = tela0(w, h); if (!i) return c; x.drawImage(i, 0, 0, w, h); x.globalCompositeOperation = 'multiply'; x.fillStyle = colore; x.fillRect(0, 0, w, h);
  x.globalCompositeOperation = 'lighter'; x.globalAlpha = .07; x.drawImage(i, 0, 0, w, h); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0, w, h); return c;
}
const scuro = (c) => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 120; };
let metro = null; // quanto è grande la scritta su una tavola larga 1, prima di dimS: di base sta tra i due truck, o nella larghezza se è dritta
function corpoS(t, g = t.girS) { metro ||= tela0(1, 1)[1]; const [, peso, f] = CARATTERI[t.fontS], a = g * Math.PI / 180; metro.font = `${peso} 100px ${f}`; return Math.min(.8, Math.min(RAP * .365 / Math.max(.001, Math.abs(Math.sin(a))), .86 / Math.max(.001, Math.abs(Math.cos(a)))) / Math.max(1, metro.measureText(t.scritta).width) * 100); }
function strati(y, t, bw, parte) { // y ha l'origine nell'angolo della tavola
  const bh = Math.round(bw * RAP), mt = Math.round(bw * MT), u = t.u || {}, lw = bw + mt * 2, met = (i, a = 0, w = bw) => i && y.drawImage(i, a, 0, w, bh);
  const zona = (z, f, a, w) => { const i = u[z] && pronta[f]; if (!i) return; const [, , q, e] = ZONE[z]; y.drawImage(i, 0, i.height * q, i.width, i.height * (e - q), a, bh * q, w, bh * (e - q)); };
  if (parte !== 'sopra') {
    const [c, x] = tela0(bw, bh), tv = pronta['tavola.webp']; if (tv) x.drawImage(tv, 0, 0, bw, bh); const d = LEGNI[t.legno][2];
    if (d) { x.globalCompositeOperation = 'multiply'; campitura(x, d, bw, bh); x.globalCompositeOperation = 'destination-in'; if (tv) x.drawImage(tv, 0, 0, bw, bh); x.globalCompositeOperation = 'source-over'; }
    if (t.graf || t.foto || t.scritta) {
      const [g, q] = tela0(bw, bh), ft = t.foto && pronta['foto:' + t.foto], gr = t.graf && pronta[`g-${GRAFICHE[t.graf][1]}.webp`];
      if (gr) { q.drawImage(gr, 0, 0, bw, bh); q.globalCompositeOperation = 'source-in'; q.fillStyle = COLORI[t.col][1]; q.fillRect(0, 0, bw, bh); q.globalCompositeOperation = ft ? 'destination-over' : 'source-over'; }
      if (ft) { const k = Math.max(bw / ft.width, bh / ft.height); q.drawImage(ft, (bw - ft.width * k) / 2, (bh - ft.height * k) / 2, ft.width * k, ft.height * k); q.globalCompositeOperation = 'source-over'; }
      if (t.scritta) {
        const [, peso, f, orlo] = CARATTERI[t.fontS], c1 = COLORI[t.colS][1], a = t.girS * Math.PI / 180; q.save(); q.translate(bw * t.latS, bh * t.posS); q.rotate(a); const z = corpoS(t) * bw * t.dimS;
        q.font = `${peso} ${z}px ${f}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; q.lineWidth = z * orlo; q.strokeStyle = scuro(c1) ? '#f4f0e6' : '#1c1b1d'; q.strokeText(t.scritta, 0, 0); q.fillStyle = c1; q.fillText(t.scritta, 0, 0); q.restore();
      }
      q.globalCompositeOperation = 'source-atop'; if (pronta['ombra.webp']) q.drawImage(pronta['ombra.webp'], 0, 0, bw, bh); q.globalCompositeOperation = 'destination-in'; if (tv) q.drawImage(tv, 0, 0, bw, bh); x.globalAlpha = .95; x.drawImage(g, 0, 0); x.globalAlpha = 1;
    }
    y.drawImage(c, 0, 0); SLIDE.forEach((z) => zona(z, `segni-${u[z]}.webp`, 0, bw));
  }
  if (parte === 'tutto' && t.tav.length) { const [c, v] = tela0(bw, bh); t.tav.forEach((s) => { if (diBadge(s.k)) { const f = pronta['th.webp'], z = s.z * bw; if (!f) return; v.save(); v.translate(s.x * bw, s.y * bw); v.rotate(s.g * Math.PI / 180); const q = f.width / 8; fila(s.k, z).forEach(([i, e, dx]) => v.drawImage(f, i % 8 * q, (i >> 3) * q, q, q, dx - e / 2, -e / 2, e, e)); v.restore(); return; } const i = FOGLIO.indexOf(s.k), z = s.z * bw, f = pronta['sheet.webp']; if (!f) return; v.save(); v.translate(s.x * bw, s.y * bw); v.rotate(s.g * Math.PI / 180); v.drawImage(f, i % 6 * 320, Math.floor(i / 6) * 320, 320, 320, -z / 2, -z / 2, z, z); v.restore(); }); const tv = pronta['tavola.webp']; if (tv) { v.globalCompositeOperation = 'destination-in'; v.drawImage(tv, 0, 0, bw, bh); } y.drawImage(c, 0, 0); } // quello che esce dal bordo è tagliato
  if (parte !== 'sotto') {
    if (parte === 'sopra' || t.tav.length) SLIDE.forEach((z) => zona(z, `segni-${Math.min(2, u[z])}.webp`, 0, bw)); // sugli sticker solo graffi, così si riconoscono sempre
    if (t.ruote) {
      met(pronta['ferro.webp'], -mt, lw); if (t.truck) { const [, , a, b] = TRUCK[t.truck]; met(tinto('vern-b.webp', a, lw, bh), -mt, lw); met(tinto('vern-c.webp', b || a, lw, bh), -mt, lw); }
      ASSI.forEach((z) => zona(z, `${t.truck ? 'scort' : 'grind'}-${u[z]}.webp`, -mt, lw)); met(tinto(`ruota-${u.ruote || 0}.webp`, RUOTE[t.ruote][2], lw, bh), -mt, lw); if (u.ruote) met(pronta[`sporco-${u.ruote}.webp`], -mt, lw);
    }
  }
}
const fatte = new Map();
function dipinta(t, bw, parte) { // canvas pronto, tenuto da parte per non ridipingerlo ogni volta
  const k = JSON.stringify([parte, bw, pezzi(t), t.u, parte === 'sotto' ? 0 : parte === 'tutto' ? t.tav : 1]); let c = fatte.get(k); if (c) { fatte.delete(k); fatte.set(k, c); return c; }
  const mt = Math.round(bw * MT), q = tela0(bw + mt * 2, Math.round(bw * RAP)); c = q[0]; q[1].translate(mt, 0); strati(q[1], t, bw, parte); fatte.set(k, c); if (fatte.size > 30) fatte.delete(fatte.keys().next().value); return c;
}
let tele = [];
function pitture() {
  for (const c of $$('canvas[data-p]')) {
    const t = tele[c.dataset.t]?.(); if (!t) continue; const fai = () => { const w = Math.min(514, Math.round(c.dataset.w * Math.min(3, devicePixelRatio || 1))), d = dipinta(t, w, c.dataset.p); c.width = d.width; c.height = d.height; c.getContext('2d').drawImage(d, 0, 0); c.parentNode.style.background = 'none'; };
    const manca = immagini(t).filter((f) => !(f in pronta)); if (!manca.length) fai(); else Promise.allSettled(manca.map(carica)).then((e) => { if (c.isConnected) fai(); if (e.some((q) => q.status === 'rejected')) fatte.clear(); });
  }
}
document.fonts?.load('800 100px "Grenze Gotisch"').then(() => { fatte.clear(); pitture(); }).catch(() => {});
const tavola = (w, viva, t = attuale) => {
  const n = tele.push(t) - 1, tl = (p) => `<canvas data-p="${p}" data-t="${n}" data-w="${w}"></canvas>`, q = t();
  return `<div class="tav" ${viva ? 'id="tav"' : 'aria-hidden="true"'} style="width:${w}px;height:${Math.round(w * RAP)}px">${viva ? tl('sotto') + '<div class="bordo">' + q.tav.map((s, i) => { const z = s.z * w, f = FOGLIO.indexOf(s.k); if (diBadge(s.k)) return `<button class="sk bb ${i === scelto ? 'su' : ''}" data-i="${i}" aria-label="${nomeSk(s.k)}" style="width:${z}px;height:${z}px;left:${s.x * w - z / 2}px;top:${s.y * w - z / 2}px;transform:rotate(${s.g}deg)">${skB(s.k, z)}</button>`; return `<button class="sk ${i === scelto ? 'su' : ''}" data-i="${i}" aria-label="${STICKER[s.k][0]}" style="--z:${z}px;--x:${f % 6};--y:${Math.floor(f / 6)};left:${s.x * w - z / 2}px;top:${s.y * w - z / 2}px;transform:rotate(${s.g}deg)"></button>`; }).join('') + '</div>' + tl('sopra') + (q.tav[scelto] ? ((s, z) => `<i class="cornice" style="width:${z}px;height:${z}px;left:${s.x * w - z / 2}px;top:${s.y * w - z / 2}px;transform:rotate(${s.g}deg)"></i>`)(q.tav[scelto], q.tav[scelto].z * w) : '') : tl('tutto')}</div>`;
};
const NAV = [['home', 'Home', '<path d="M4 11L12 4L20 11V20H4Z"/>'], ['albero', 'Trick', '<path d="M6 21V15C6 10 18 14 18 8V3M18 21V15C18 10 6 14 6 8V3"/>'], ['combo', 'Combo', '<path d="M12 5V19M5 12H19"/>'], ['sfide', 'Sfide', '<path d="M7 4H17V10A5 5 0 0 1 7 10ZM12 15V20M8 20H16M7 6H3C3 10 5 11 7 11M17 6H21C21 10 19 11 17 11"/>'], ['spot', 'Spot', '<path d="M12 22C8 17 5 13.500 5 9.500A7 7 0 0 1 19 9.500C19 13.500 16 17 12 22Z"/><circle cx="12" cy="9.500" r="2.500"/>'], ['crew', 'Crew', '<circle cx="9" cy="8" r="3.500"/><path d="M2 20C2 15 5 13.500 9 13.500S16 15 16 20M15.500 4.800A3.500 3.500 0 0 1 15.500 11.200M18 14C20.500 15 22 17 22 20"/>'], ['tavola', 'Tavola', '<rect x="7" y="2" width="10" height="20" rx="5"/><path d="M10.500 7H13.500M10.500 17H13.500"/>']];

/* ---------- schermate ---------- */
let filtroV = 'T', latoS = 0, scelto = -1, filtro = 'T', sel = null, cerca = '', mostra = 'mano';
const V = {};
V.inizio = () => ({ c: 'grip', senza: true, h: `<div style="display:flex;justify-content:center;margin-top:3vh"><img src="img/logo-192.png" alt="" width="150" height="150" style="border-radius:23%;border:4px solid #f7f3ea;rotate:-4deg;box-shadow:0 10px 26px rgba(0,0,0,.6)"></div><h1 class="go" style="margin-top:18px;font-size:min(76px,20vw);white-space:nowrap;text-align:center">Skate Crew</h1><p style="text-align:center;font-size:18px;margin:8px 0 26px">Chiudi trick, sali di livello, riempi la tavola di sticker.</p>
<form id="via"><label for="nome" style="font-weight:700">Come ti chiami?</label><input class="campo" id="nome" name="nome" maxlength="20" autocomplete="nickname" style="margin:6px 0 20px"><fieldset style="border:0;padding:0;margin:0 0 22px"><legend style="font-weight:700;padding:0 0 6px">Quale piede sta davanti?</legend><div class="riga"><button type="button" class="b ${S.goofy ? 'o' : 'c'}" data-a="piede" data-k="0" aria-pressed="${!S.goofy}">Sinistro, regular</button><button type="button" class="b ${S.goofy ? 'c' : 'o'}" data-a="piede" data-k="1" aria-pressed="${S.goofy}">Destro, goofy</button></div></fieldset><button class="b c" style="width:100%;background:#F2762B;border-color:#F2762B">Inizia</button></form>${SITO ? '<a class="lk" href="#accesso" style="display:flex;justify-content:center">Ho già un account</a>' : ''}` });
/* ---------- il tuo park: lo skatepark dei tutorial visto dall'alto, con i numeri sulle strutture (si rifà con strumenti/park/park.py) ---------- */
// immagini già pronte in img/park-*: il park intero e ogni struttura da sola. [scritta, nome, dove sta il numero e che cosa indica, contorni da toccare], in percentuale
const PARK = {
  V: ['in rampa', 'Rampa', [19, 17, 20, 33], '42.1,33 42.1,33.8 11.1,50 0,47.2 0,31 19.8,20.2 30,16.2 31,16.2 35,21.1'],
  R: ['sul rail', 'Rail', [72, 55.5, 56, 55], '60,57 57.5,60 55,60 40,52 39.5,46.5 42,45 59.5,54.5|79,70.3 77,74.5 75,74.5 60.5,70.5 60,64.5 74,66 79,68.5'],
  B: ['sul box', 'Box', [74, 36.5, 62, 46.5], '71.9,52.2 70,53.6 69.1,53.6 50.4,44.4 50.4,41.6 53.1,40.4 71.7,49.1|85.6,66.7 84.4,68.1 83.4,68.2 69.7,65 68,64 68.1,61.4 69.5,60.2 81.1,61.6 85.9,64.1|71.2,81 69.5,82.7 62.7,83.1 53.1,76.9 52.9,73.9 54.6,72.5 66.4,75 71.4,78.1'],
  M: ['sul manual pad', 'Manual pad', [27, 76, 41, 65], '56.6,66.8 47.9,73.8 47,73.8 28.1,61.5 28,59.5 36.6,54.1 37.8,54 56.6,65'],
  F: ['a terra', 'Flat', [16, 64, 24, 53], '34,54.5 27,58 21,58 17,55.5 15.5,51 22,47.5 29,47.5 33,50'],
};
let parkS = '';
const delPark = (w) => Object.keys(S.fatti).filter((k) => mondo(k) === w).sort((a, b) => S.fatti[b] - S.fatti[a]);
function prossimoIn(w) { const l = NODI.filter((n) => mondo(n.ks[0]) === w && !nodoOk(n)).map((n) => n.ks.find((k) => !fatto(k))); return l.filter((k) => !manca(k).length).sort((a, b) => forza(a) - forza(b))[0] || l[0]; }
function parkH() {
  const sp = specS.filter(fatto).length, W = Object.keys(PARK), D = Object.fromEntries(W.map((w) => [w, delPark(w)])), su = PARK[parkS] ? parkS : '', pezzo = (w, c) => `<img class="${c}" src="img/park-${w}.webp" alt="" aria-hidden="true">`;
  return `<section class="manif park"><span class="nastro">Il tuo park</span><div class="scena"><img src="img/park-tutto.webp" alt="Il tuo skatepark nel verde: quarter, rail, ledge, manual pad e flat">${W.filter((w) => !D[w].length && w !== su).map((w) => pezzo(w, 'grigio')).join('')}${su ? pezzo(su, D[su].length ? 'acceso' : 'acceso grigio') : ''}
<svg viewBox="0 0 100 100" preserveAspectRatio="none">${W.map((w) => { const [x, y, a, b] = PARK[w][2]; return `<path class="filo" d="M${x} ${y}L${a} ${b}"/><path class="filo punta" d="M${a} ${b}h.01"/>`; }).join('')}${W.map((w) => PARK[w][3].split('|').map((p, i) => `<polygon points="${p}" data-a="park" data-k="${w}" ${i ? 'aria-hidden="true"' : `role="button" tabindex="0" aria-pressed="${w === su}" aria-label="${D[w].length} trick ${PARK[w][0]}"`}/>`).join('')).join('')}</svg>${W.map((w) => `<b class="numG ${D[w].length ? '' : 'nulla'} ${w === su ? 'su' : ''}" data-a="park" data-k="${w}" aria-hidden="true" style="left:${PARK[w][2][0]}%;top:${PARK[w][2][1]}%;--c:${COL[w]}"><i>${D[w].length}</i>${PARK[w][1]}</b>`).join('')}</div>
${su ? dettagliP(su, D[su]) : `<p class="legP">${Object.keys(S.fatti).length ? 'I numeri sono i trick che hai chiuso su ogni struttura. Toccane una per i dettagli.' : 'Le strutture sono grigie: chiudi un trick e la sua si colora.'}${sp ? ` <a href="#speciali">Più ${sp} ${sp === 1 ? 'speciale' : 'speciali'}, fuori dal park.</a>` : ''}</p>`}</section>`;
}
document.addEventListener('keydown', (e) => { const p = e.target.closest?.('.scena polygon'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); A.park(p.dataset.k); } });
function dettagliP(w, l) {
  const nB = l.filter(badge).length, prova_ = [...S.prova, ...Object.keys(S.vic)].filter((k, i, a) => a.indexOf(k) === i && !fatto(k) && mondo(k) === w).length, duro = [...l].sort((a, b) => forza(b) - forza(a))[0], poi = prossimoIn(w);
  return `<div class="parkD" aria-live="polite" style="--c:${COL[w]}"><h2 class="st">${PARK[w][1]}</h2>${l.length ? `<div class="numP"><span><b class="go">${l.length}</b>${l.length === 1 ? 'chiuso' : 'chiusi'}</span><span><b class="go">${nB}</b>con il badge</span><span><b class="go">${prova_}</b>in prova</span></div><p><strong>Ultimo:</strong> <a href="#t-${l[0]}">${nome(l[0])}</a>, ${quantoFa(S.fatti[l[0]])}</p><p><strong>Il più difficile:</strong> <a href="#t-${duro}">${nome(duro)}</a></p>` : `<p>Qui non hai ancora chiuso niente.${poi ? ` Si parte da <a href="#t-${poi}">${nome(poi).toLowerCase()}</a>.` : ''}</p>`}<div class="riga" style="margin-top:12px"><button class="b c" data-a="parkv" data-k="${w}">Vedi i tuoi</button>${poi ? `<a class="b" href="#t-${poi}">${l.length ? 'Prova il prossimo' : 'Inizia da qui'}</a>` : ''}</div></div>`;
}
// le basi: per chi una tavola non l'ha mai usata. Si spuntano da soli, uno per uno
const BASI = [
  ['piede', 'Il piede davanti', 'Immagina di scivolare su un pavimento liscio con le calze: il piede che metti avanti è quello che va davanti anche sulla tavola. Sinistro è regular, destro è goofy.'],
  ['equi', 'Stai su', 'Appoggia la tavola sull’erba o su un tappeto, così non rotola. Piedi di traverso sopra le viti, ginocchia piegate, sguardo avanti. Resta su mezzo minuto e dondola un po’.'],
  ['spingi', 'Spingi', 'Asfalto liscio e in piano. Il piede davanti sta sulle viti e guarda avanti, l’altro spinge a terra. Poi sali anche con quello e gira i piedi di traverso.'],
  ['gira', 'Curva', 'Sposta il peso sulle punte o sui talloni: la tavola gira da quella parte. Più pieghi le ginocchia, più è facile.'],
  ['frena', 'Frena', 'Peso tutto sul piede davanti. Con l’altro scendi e striscia la suola a terra, piano piano. Imparalo prima di fare qualsiasi discesa.'],
  ['cadi', 'Cadi bene', 'Se perdi l’equilibrio, scendi e corri via. Se cadi, piegati e rotola su un fianco: non mettere le braccia tese davanti. Casco e protezioni, sempre.'],
];
V.basi = () => {
  const n = BASI.filter(([k]) => S.basi[k]).length;
  return { nav: 'home', h: `${ind('home', 'Home')}<div class="riga tra"><h1 class="go" style="margin:6px 0">Le basi</h1><strong class="st" style="flex:none">${n} su ${BASI.length}</strong></div><p>Prima dei trick c’è questo. Spunta quello che ti riesce.</p>${BASI.map(([k, t, d], i) => `<section class="manif basi_ ${S.basi[k] ? 'fatta' : ''}" style="--c:${['#F2762B', '#35BE9B', '#6C97FF', '#F2BD2C', '#FF7D93', '#B98CFF'][i]}"><span class="numB go" aria-hidden="true"><i class="spra"></i><b>${i + 1}</b></span><div><h2 class="st">${t}</h2><p>${d}</p>${k === 'piede' ? `<div class="riga">${[['0', 'Sinistro'], ['1', 'Destro']].map(([q, n_]) => `<button class="b p ${S.goofy === (q === '1') ? 'c' : 'o'}" data-a="piede" data-k="${q}" aria-pressed="${S.goofy === (q === '1')}">${n_}</button>`).join('')}</div>` : ''}<button class="lk" data-a="base" data-k="${k}" aria-pressed="${!!S.basi[k]}">${S.basi[k] ? `${sv(SPUNTA, 20, 4)}Mi riesce` : 'Segna: mi riesce'}</button></div></section>`).join('')}<a class="b" href="#t-r-ollie">${n === BASI.length ? 'Ci sei: impara l’ollie' : 'Vai all’ollie'}</a>` };
};
// i trick da provare adesso, con la foto del tutorial: quelli gia' iniziati, poi quelli alla tua altezza
const copertina = (k) => { const f = filmato(k); return f ? `<img src="video/c/${f[0].slice(6, -4)}.webp" alt="" loading="lazy" ${f[1] ? 'style="transform:scaleX(-1)"' : ''}>` : `<span class="soloI"><i class="spra"></i>${tri(k, icone(k).length > 1 ? 54 : 92)}</span>`; };
const suggeriti = (l, t) => l.length ? `<h2 class="st suggT">${t}</h2><div class="sugg">${l.map((k) => { const v = S.prove[k]?.[0] || 0, st = vicino(k) ? 'Ci sei vicino' : v ? `${v} su 5` : S.prova.includes(k) ? 'Lo provi' : ''; return `<a class="manif suggC" href="#t-${k}" style="--c:${COL[mondo(k)]}"><span class="fotoS">${copertina(k)}${st ? `<b>${st}</b>` : ''}</span><strong class="st">${nome(k)}</strong><small>${mondo(k) === 'S' ? 'Speciale' : MONDI[mondo(k)]}, +${punti(k)} punti</small></a>`; }).join('')}</div>` : '';
const benvenuto = () => `<section class="manif primo_"><span class="nastro">Il tuo primo trick</span><a href="#t-r-ollie" aria-label="Guarda come si fa l’ollie"><video src="video/r-ollie.mp4" poster="img/primo.webp" muted loop playsinline ${matchMedia('(prefers-reduced-motion:reduce)').matches ? '' : 'autoplay'} aria-hidden="true"></video></a><div class="testoK"><h2 class="st">Ollie</h2><p>Salti e la tavola viene su con te. Quasi tutti gli altri trick partono da qui.</p></div><div class="azioni"><a class="b" href="#t-r-ollie">Impara l’ollie</a></div></section>
<div class="bivio"><a class="card" href="#basi"><strong class="st">Parto da zero</strong><span>Come stare su, spingere e frenare</span></a><a class="card" href="#albero"><strong class="st">So già skatare</strong><span>Segna i trick che hai chiuso</span></a></div>`;
V.home = () => {
  const x = conti(), giu = serve(x.lv), su = serve(x.lv + 1), p = Object.keys(S.vic).filter(vicino).sort((a, b) => S.vic[b] - S.vic[a]).concat([...S.prova].reverse())
    .concat(prossimi(4)).filter((k, i, a) => a.indexOf(k) === i).slice(0, x.tot ? 6 : 5).filter((q) => x.tot || q !== 'r-ollie');
  const pc = Math.round((x.pt - giu) / (su - giu) * 100);
  return { h: `<div class="riga tra"><h1 class="go">${esc(S.nome || 'Skate Crew')}</h1><a href="#profilo" class="b c p">Profilo</a></div>${x.tot ? suggeriti(p, 'Da provare adesso') : benvenuto() + suggeriti(p, 'E poi questi')}${invitoSfida()}${invitoSpot()}${invitoMod()}${invitoSett()}
${x.tot ? `<section class="manif eroe" style="--c:#F2762B"><div class="ring"><a class="mezzo" href="#tavola" aria-label="Apri la tavola"><i class="spra"></i>${tavola(96, false)}</a><strong class="chi sx st">${x.tot}<small>trick chiusi</small></strong><div class="livello"><span class="st">Livello</span><b class="go">${x.lv}</b><span class="spruzzo"><i style="width:${pc}%"><u class="spra"></u></i></span><small>Mancano ${su - x.pt} punti al livello ${x.lv + 1}</small></div></div></section>` : ''}
${parkH()}
${invitoCrew()}${videoHome()}` };
};
const CH_ = { F: '#F2762B', R: '#6C97FF', B: '#FF5273', M: '#35BE9B', V: '#B98CFF', L: '#F2BD2C', G: '#5CC8F2', A: '#B98CFF', P: '#FF7DB4' };
const CF = { F: '#C4450C', R: '#2450E0', B: '#B8173F', M: '#0B6E5F', V: '#6A3FB5' };
const filtri = (scuro, id, voci = MONDI, su = filtro) => `<div class="filtri ${voci === MONDI ? 'sei' : ''}" role="group" aria-label="Mostra">${[['T', 'Tutti'], ...Object.entries(voci)].map(([w, t]) => `<button data-a="${id}" data-k="${w}" aria-pressed="${su === w}" style="--c:${w === 'T' ? (scuro ? '#fff' : '#161412') : (scuro ? CH_ : CF)[w]};${scuro ? '--on:#161412;--sf:#1c1b1d' : '--sf:#fff'}">${w === 'T' ? '' : sv(SW[w], 16)}${t}</button>`).join('')}</div>`;
// Street e Rampa: due mondi, stessi pannelli in tutte le pagine dei trick
const rampa_ = () => S.linea === 'V', ramoDi = (k) => NODI[nodoDi(k)]?.w[0] || '';
const FIGURA = { S: '<path d="M0 60H22V48H40V36H58V24H120V60Z"/><path d="M14 40L64 7H112" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M30 29V46M84 7V24" stroke="currentColor" stroke-width="4"/>', V: '<path d="M0 60H120V8H104C102 34 78 53 44 55L0 56Z"/><path d="M96 8H120" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>' };
const pannelli = () => `<div class="mondi" role="group" aria-label="Dove skati">${[['S', 'Street'], ['V', 'Rampa']].map(([k, t]) => { const v = NODI.filter((n) => !!n.v === (k === 'V')), g = (v.find((n) => !nodoOk(n)) || v.at(-1)).g, l = v.filter((n) => n.g === g), f = l.filter(nodoOk).length; return `<button class="m${k}" data-a="linea_" data-k="${k}" aria-pressed="${S.linea === k}"><svg viewBox="0 0 120 60" aria-hidden="true" fill="currentColor">${FIGURA[k]}</svg><strong class="go">${t}</strong><span><em>${GRADINI[g].n}: </em>${f} su ${l.length}</span><i><b style="width:${f / l.length * 100}%"></b></i></button>`; }).join('')}</div>`;
const filtriL = (scuro, id = 'filtro') => rampa_() ? filtri(scuro, id === 'filtro' ? 'filtrov' : id, RAMI, filtroV) : filtri(scuro, id, { F: 'Flat', R: 'Rail', B: 'Box', M: 'Manual' });
const PIEDE = 118; // spazio del cartello sotto ogni gradino
const altoG = (G) => (G.righe + 1) * RH + PIEDE - 40;
const yG = (G, r) => altoG(G) - PIEDE - r * RH + 60;
function percorso(G, w, a, b, fx) { // ramo dentro un gradino, da riga a a riga b
  const e = (t) => t * t * (3 - 2 * t), X = G.X[w], fine = X.length - 1, sp = { F: -13, R: -4.5, B: 4.5, M: 13, G: -13, A: -4.5, L: 4.5, P: 13 }[w], n = Math.max(2, Math.round((b - a) * 12)); let d = '';
  for (let i = 0; i <= n; i++) { const r = a + (b - a) * i / n, q = Math.max(0, Math.min(fine - .001, r)), j = Math.floor(q), f = e(q - j), nodo = (X[j] === 195 ? 1 - f : 0) + (X[j + 1] === 195 ? f : 0); d += (i ? 'L' : 'M') + ((X[j] + (X[j + 1] - X[j]) * f + sp * nodo) * fx).toFixed(1) + ' ' + yG(G, r).toFixed(1); }
  return d;
}
function dipinto(g, w) { // fin dove arriva la vernice
  let r = 0; const mio = NODI.filter((n) => n.g === g && n.w.includes(w)); if (!mio.length) return NODI.some((n) => n.g === g && nodoOk(n)) && NODI.filter((n) => n.g === g).every(nodoOk) ? GRADINI[g].righe + 1 : 0;
  for (const n of mio) { if (!nodoOk(n)) return r; r = n.r; } return GRADINI[g].righe + 1;
}
const contaG = (g) => { const a = NODI.filter((n) => n.g === g); return [a.filter(nodoOk).length, a.length]; };
const primoLinea = () => { const v = rampa_(), a = primo(); if (!!NODI[a].v === v) return a; const i = NODI.findIndex((n) => !!n.v === v && !nodoOk(n)); return i < 0 ? NODI.findIndex((n) => !!n.v === v) : i; };
const primo = () => { const k = prossimi(1)[0], i = nodoDi(k); return i < 0 ? 0 : i; };
// la scheda del trick: si apre toccandolo e se ne va appena scorri
let schedaA = false, yScheda = null, tScheda = 0;
function chiudiScheda() {
  if (!schedaA) return; schedaA = false; yScheda = null; const c = $('.schedaT'); $$('.nodo.scelto').forEach((n) => n.classList.remove('scelto')); if (!c) return;
  c.classList.add('via'); setTimeout(() => { if (!schedaA) c.hidden = true; }, 200);
}
function apriScheda() { // se il trick finisce sotto la scheda, lo riporta in vista
  const c = $('.schedaT'), n = $('.nodo.scelto'); if (!c || !n) return; c.classList.add('su_'); yScheda = null; clearTimeout(tScheda);
  const giu = n.getBoundingClientRect().bottom + 16 - (innerHeight - c.offsetHeight - 84); if (giu > 0) scrollBy({ top: giu, behavior: 'smooth' }); tScheda = setTimeout(() => { yScheda = scrollY; }, giu > 0 ? 500 : 60);
}
addEventListener('scroll', () => { if (schedaA && yScheda !== null && Math.abs(scrollY - yScheda) > 36) chiudiScheda(); }, { passive: true });
V.albero = () => {
  const L = Math.min(480, document.documentElement.clientWidth), fx = L / 390; if (sel === null || !!NODI[sel].v !== rampa_()) sel = primoLinea(); const vv = rampa_(), FI = vv ? filtroV : filtro;
  const pros = prossimi(1)[0], n = NODI[sel];
  const pezzi = GRADINI.map((G, g) => {
    if (!!G.v !== vv) return ''; const RR = vv ? 'PLAG' : 'MBRF';
    const h = altoG(G), top = G.righe + 1, [fa, tot] = contaG(g), op = (w) => FI === 'T' || FI === w ? 1 : .14;
    const gesso = [...RR].map((w) => `<path d="${percorso(G, w, -.75, top + .3, fx)}" stroke="${CH_[w]}" stroke-width="8" opacity="${op(w) * .75}"/>`).join('');
    const vern = [...RR].map((w) => { const q = dipinto(g, w); if (!q) return ''; const d = percorso(G, w, -.75, q + (q === top ? .3 : .02), fx); return [d, w, q]; }).filter(Boolean);
    const colate = (w, q) => { let o = ''; for (let i = 1; i < q; i += 2) { const p = percorso(G, w, i + .35, i + .4, fx).match(/M([\d.-]+) ([\d.-]+)/), l = 24 + (i * 37 + g * 13 + w.charCodeAt(0)) % 46; o += `M${p[1]} ${p[2]}v${l}`; } return o; };
    const nodi = NODI.map((q, i) => q.g !== g ? '' : nodoH(q, i, L, fx, pros)).join('');
    return `<section class="grad" id="g${g + 1}" style="height:${h}px;contain-intrinsic-height:${h}px"><svg class="polv" width="${L}" height="${h}" aria-hidden="true"><g fill="none" stroke-linecap="round">${gesso}${vern.map(([d, w]) => `${[[34, .45], [26, .7], [19, 1]].map(([z, o]) => `<path d="${d}" stroke="${CH_[w]}" stroke-width="${z}" opacity="${op(w) * o}"/>`).join('')}`).join('')}</g></svg><svg class="spra" width="${L}" height="${h}" aria-hidden="true"><g fill="none" stroke-linejoin="round">${vern.map(([d, w, q]) => `<g opacity="${op(w)}"><path d="${d}" stroke="#161517" stroke-width="19"/><path d="${d}" stroke="${PV[w]}" stroke-width="12"/><path d="${colate(w, q)}" stroke="${PV[w]}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</g></svg><div class="targa" style="bottom:14px"><h2 class="go" style="font-size:${G.n.length > 12 ? 36 : 44}px">${G.n}</h2><div style="font-size:14px;font-weight:600">${G.d}: ${fa} su ${tot}</div></div>${nodi}</section>`;
  }).reverse().join('');
  const mn = n.combo || n.v ? manca(n.ks[0]) : [], kk = n.ks[0];
  const due = n.ks.length === 2; if (!due) latoS = 0; const ks_ = n.ks[latoS], lati = `${due ? `<div class="due">${n.ks.map((k, a) => `<button class="scel" data-a="latos" data-k="${a}" aria-pressed="${latoS === a}">${dg(n.v ? 's' : 'g', 'fb'[a], 54)}<span><strong>${a ? 'Backside' : 'Frontside'}</strong><br>${badge(k) ? 'Masterato' : fatto(k) ? 'Chiuso' : vicino(k) ? 'Ci sei vicino' : inProva(k) ? 'Lo provi' : n.v ? (a ? 'schiena al coping' : 'petto al coping') : a ? 'ostacolo dietro' : 'ostacolo davanti'}</span></button>`).join('')}</div>` : ''}${!fatto(ks_) ? stadiH(ks_) : `<div class="riga tra" style="margin-top:10px"><strong class="riga" style="gap:6px">${sv(SPUNTA, 18, 4)}${badge(ks_) ? 'Masterato' : 'Chiuso'}</strong><button class="lk" data-a="spunta" data-k="${ks_}" aria-pressed="true" style="margin:-6px 0">Togli</button></div>${badge(ks_) ? '' : `<p style="font-size:15px;margin:2px 0 8px">${promessa}</p>${caricaH(ks_)}`}`}`;
  return { c: 'grip' + (vv ? ' viola' : ''), nav: 'albero', h: `<header class="cima"><h1 class="vh">Albero dei trick</h1>${pannelli()}<div class="riga" style="gap:5px;margin-top:8px">${filtriL(1)}<a class="cerca" href="#elenco" aria-label="Cerca un trick">${sv('<circle cx="11" cy="11" r="6.500"/><path d="M16 16L21 21"/>', 22, 3)}</a></div><div class="salti" role="group" aria-label="Vai al gradino">${GRADINI.map((G, g) => { if (!!G.v !== vv) return ''; const [a, b] = contaG(g); return `<button data-a="salta" data-k="${g}" class="${a === b ? 'pieno' : ''} ${g === n.g ? 'qui' : ''}"><i style="width:${a / b * 100}%"></i><span>${G.n}</span></button>`; }).join('')}<a href="#speciali"><span>Speciali</span></a><a href="#raccolta"><span>Raccolta</span></a></div></header>
<div class="bosco"><div class="targa cimale"><h2 class="go" style="font-size:36px">${vv ? 'Fino al 1080' : 'Combo senza fine'}</h2>${vv ? '' : '<a href="#crea">Creane una tu</a>'}</div>${pezzi}</div><a class="lk" href="#lati" style="margin-top:8px">Frontside, switch, fakie: che vuol dire?</a><div style="height:20px"></div>
<section class="card sotto schedaT" aria-live="polite" ${schedaA ? '' : 'hidden'}><div class="riga tra" style="align-items:flex-start"><div style="flex:1"><h2 class="st">${n.combo ? nome(kk) : n.t}</h2><div style="font-size:14px;margin-top:3px">${mn.length ? 'Prima chiudi ' + esc(mn.join(' e ').toLowerCase()) : n.w.length === 4 ? 'Si parte tutti da qui' : [...new Set(n.w)].map((w) => MONDI[w] === undefined || n.v ? RAMI[w] : MONDI[w]).join(' + ') + ', difficoltà ' + diff(kk) + ' su 10'}</div></div><a class="lk" style="margin:-8px 0" href="#t-${ks_}">Impara</a><button class="chiudiT" data-a="chiudit" aria-label="Chiudi la scheda">${sv('<path d="M6 6L18 18M18 6L6 18"/>', 20, 3.5)}</button></div>${lati}</section>` };
};
const PV = { F: '#F07024', R: '#4278FF', B: '#E4244E', M: '#26B28E', V: '#A66BFF', L: '#E8AE14', G: '#34B4E8', A: '#A66BFF', P: '#F2599B' };
function nodoH(q, i, L, fx, pros) {
  const ok = nodoOk(q), bd_ = q.ks.some(badge), W = q.combo ? Math.min(166, Math.floor(L / 2) - 6) : 94, px = Math.min(Math.max(q.x * fx, W / 2 + 4), L - W / 2 - 4), c = [...q.w].map((w) => CH_[w]);
  return `<button class="nodo ${q.combo ? 'co' : ''} ${bd_ ? 'oroN' : ''} ${i === sel && schedaA ? 'scelto' : ''} ${q.ks[0] === pros && !(i === sel && schedaA) ? 'pros' : ''}" data-a="nodo" data-k="${i}" aria-label="${esc(q.t + (bd_ ? ', masterato' : ok ? ', chiuso, manca il video' : q.ks.some(vicino) ? ', ci sei vicino' : q.ks.some(inProva) ? ', lo stai provando' : ''))}" style="${q.combo ? `width:${W}px;` : ''}left:${px}px;top:${yG(GRADINI[q.g], q.r) - (q.combo ? 33 : 39)}px;${(q.v ? filtroV : filtro) !== 'T' && !q.w.includes(q.v ? filtroV : filtro) ? 'opacity:.16' : ''}"><span class="q" ${q.combo ? `style="background:linear-gradient(90deg,${c[0]} 50%,${c[1]} 50%)"` : ''}><span class="${bd_ ? 'ma' : ok ? '' : 'sp'}">${q.combo ? tri(q.ks[0], W < 160 ? 46 : 54) : th(q.ic || icone(q.ks[0])[0], 78)}</span>${bd_ ? `<span class="ok oro">${sv(SPUNTA, 15, 4.5)}</span>` : ok ? `<span class="ok">${sv(SPUNTA, 15, 4.5)}</span>` : q.ks.some(vicino) ? `<span class="ok vc">${sv(MIRA, 16, 2.6)}</span>` : q.ks.some(inProva) ? `<span class="ok pr">${sv(GIRO, 15, 2.8)}</span>` : ''}</span><span class="nm" ${q.combo ? 'style="margin-top:4px"' : ''}>${q.t}</span>${q.ks.length === 2 ? q.ks.map((k, a) => `<span class="lato ${fatto(k) ? 'si' : ''}">${a ? 'Backside' : 'Frontside'}</span>`).join('') : ''}</button>`;
}
V.lati = () => ({ c: 'grip', nav: 'albero', h: `${ind('albero', 'Albero')}<div class="riga" style="margin:6px 0 18px"><button class="b ${S.goofy ? 'o' : 'c'}" data-a="piede" data-k="0" aria-pressed="${!S.goofy}">Sono regular</button><button class="b ${S.goofy ? 'c' : 'o'}" data-a="piede" data-k="1" aria-pressed="${S.goofy}">Sono goofy</button></div>${[['g', 'Slide e grind', 'Arrivi con l’ostacolo davanti a te.', 'Arrivi con l’ostacolo dietro la schiena.'], ['s', 'Rotazioni', 'Giri aprendo il petto in avanti.', 'Giri dando la schiena alla direzione.']].map(([t, h, f, b]) => `<h2 class="st" style="margin:0 0 8px">${h}</h2><div class="due" style="margin:0 0 18px">${[['f', 'Frontside', f], ['b', 'Backside', b]].map(([l, n, d]) => `<div style="border-radius:10px;padding:10px 12px 12px;background:${l === 'f' ? '#E9E1CF' : '#4A4641'};color:${l === 'f' ? '#161412' : '#fff'}"><div style="display:flex;justify-content:center">${dg(t, l, 134)}</div><h3 class="st">${n}</h3><p style="font-size:15px;line-height:1.25;margin-top:4px">${d}</p></div>`).join('')}</div>`).join('')}<h2 class="st" style="margin:8px 0 8px">Come sei messo</h2><section class="card">${[['Regular o goofy', 'È la tua posizione: quale piede tieni davanti. Non cambia mai da sola.'], ['Fakie', 'I piedi sono i tuoi, ma vai all’indietro.'], ['Nollie', 'Vai in avanti e fai il pop dal nose.'], ['Switch', 'Come se avessi l’altro piede davanti. Se fai un 180 e chiudi un grind, su quel grind sei in switch.'], ['To fakie', 'Esci da uno slide continuando a girare e riparti in fakie.']].map(([t, x]) => `<p style="margin:8px 0"><strong>${t}.</strong> ${x}</p>`).join('')}</section>` });
V.speciali = () => ({ c: 'grip', nav: 'albero', h: `${ind('albero', 'Albero')}<div class="riga tra" style="align-items:flex-end"><h1 class="go">Speciali</h1><strong>${specS.filter(fatto).length} su ${specS.length}</strong></div><p style="margin:8px 0 4px">Fuori dal percorso, difficili a modo loro. Si provano quando vuoi: non bloccano niente.</p>${SPECIALI.map(([f, o]) => `<h2 class="st" style="margin:20px 0 8px">${f}</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">${Object.entries(o).map(([k, v]) => { const ok = fatto('sp-' + k); return `<a class="nodo" style="position:relative;transform:none;width:auto;text-align:center;text-decoration:none" href="#t-sp-${k}" ${ok ? `aria-label="${v[0]}, chiuso"` : ''}><span class="q"><span class="${badge('sp-' + k) ? 'ma' : ok ? '' : 'sp'}">${th(k, 78)}</span>${badge('sp-' + k) ? `<span class="ok oro">${sv(SPUNTA, 15, 4.5)}</span>` : ok ? `<span class="ok">${sv(SPUNTA, 15, 4.5)}</span>` : ''}</span><span class="nm">${v[0]}</span></a>`; }).join('')}</div>`).join('')}` });
const riparti = (p) => { const su = sopraIn(p.s, p.i, p.g), gira = ['bs180', 'bigspin'].includes(p.o); return gira ? (su === 's' ? ' Con questo giro torni nella tua posizione.' : su === 'r' || su === 'n' ? ' Riparti in fakie.' : ' Riparti in avanti.') : su === 's' && p.s !== 's' ? ' Riparti in switch.' : ''; };
/* ---------- il tutorial: filmato di Blender se c'è, sennò l'animazione in diretta con lo stesso movimento ---------- */
let G = null, giroG = 0; const LEGGIJ = {}, conJs = (u) => LEGGIJ[u] ||= new Promise((ok, no) => { const t = document.createElement('script'); t.src = u; t.onload = ok; t.onerror = () => { LEGGIJ[u] = null; no(new Error('rete')); }; document.head.append(t); });

// nollie e switch hanno filmati loro (girati allo specchio, e mostrati allo specchio): le punte guardano dove si va
const filmato = (k) => FILMATI.includes(k) ? [`video/${k}.mp4`, /^[ns]-/.test(k)] : null;
function passoTesto(k, n, w) { // che cosa si fa in quel momento
  const p = pz(k), sp = spec[k], g = !sp && GESTI[p.i], nose = p.s === 'n', sw = p.s === 's', gira_ = (t) => t.replace(/nose|tail/g, (x) => SCAMBIA[x]), uscita = GESTI[p.o];
  if (n === 'centro' || sp && n === 'aria') return esc(sp[1]);
  if (n === 'rientra') return w.fakie ? 'Scendi in fakie: peso al centro, ginocchia morbide, guarda alle tue spalle.' : 'Scendi in avanti: porta il peso sul piede davanti e piega le ginocchia nella curva.';
  if (n === 'prepara') return RAMPA[k] ? 'Sali deciso e piega le ginocchia. Guarda il coping, non i piedi.' : (sp || p.s === 'r' ? '' : STANCE[p.s][2] + ' ') + (sp ? 'Velocità tranquilla, ginocchia piegate, spalle parallele alla tavola.' : nose ? 'Piede davanti sul nose, dietro vicino al centro. Ginocchia piegate.' : sw ? 'Il piede che di solito sta davanti va sul nose, con la punta verso il nose. L’altro a metà tavola. Ginocchia piegate.' : g[0]);
  if (n === 'stacca') return nose ? 'Schiocca il nose a terra con il piede davanti e salta nello stesso momento.' : sw ? 'Schiocca il nose a terra con la caviglia e salta nello stesso momento.' : 'Schiocca il tail a terra con la caviglia e salta nello stesso momento.';
  if (n === 'aria') return nose && p.i === 'ollie' ? 'Trascina il piede dietro verso il tail: è quello che livella la tavola.' : nose ? alNose(g[1]) : sw ? gira_(g[1]) : g[1];
  if (n === 'sopra') return grd(p.g)[2]; if (n === 'esci') return p.o === 'roll' ? 'Alleggerisci il peso e lascia finire l’ostacolo. Riporta le spalle dritte.' : 'Prepara il pop prima che finisca. ' + (daNose(p) ? 'Poppa dal nose. ' + alNose(uscita[1]) : uscita[1]);
  return 'Riprendila con tutti e due i piedi vicino alle viti e piega le ginocchia per assorbire.';
}
const guardaH = (k) => `<section class="guarda" id="guarda" data-k="${k}"><button class="schermoG" data-a="gferma" aria-label="Ferma o fai ripartire"><i class="ferG" hidden>${PLAY}</i></button><div class="passiG" role="group" aria-label="I momenti del trick"></div><p class="testoG"></p><button class="lentoG" data-a="glento" aria-pressed="false">Rallenta</button></section>`;
async function tutorial() {
  const b = $('#guarda'); if (!b) { G = null; giroG++; return; } const k = b.dataset.k; if (G && G.k === k) { b.replaceWith(G.b); if (G.v && !G.ferma) G.v.play().catch(() => {}); return; }
  const mio = ++giroG, q = G = { k, b, lento: false, ferma: matchMedia('(prefers-reduced-motion:reduce)').matches, passo: -1 }, sc = $('.schermoG', b), f = filmato(k);
  try {
    await conJs('video/moto.js?9'); if (mio !== giroG) return; const w = q.w = MOTO.passi(k); $('.passiG', b).innerHTML = w.fasi.map((x, i) => `<button data-a="gpasso" data-k="${i}">${x.n === 'sopra' ? { r: 'Sul rail', b: 'Sul box', M: 'Sul pad' }[w.s] : PASSI[x.n]}</button>`).join(''); segnaPasso(q, 0);
    const diretta = async () => { await conJs('video/diretta.js?10'); if (mio !== giroG) return; const st = await DIRETTA.mostra(sc, k); if (!st || mio !== giroG) return; q.st = st; st.ferma = q.ferma; st.vel = q.lento ? .4 : 1; };
    if (f) await new Promise((ok, no) => { const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src: f[0] }); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); if (f[1]) v.style.transform = 'scaleX(-1)'; v.onloadeddata = () => { if (mio !== giroG) return ok(); q.v = v; v.playbackRate = q.lento ? .4 : 1; sc.append(v); if (q.ferma) v.currentTime = w.durata * .45; else v.play().catch(() => {}); ok(); }; v.onerror = no; v.load(); }).catch(diretta); else await diretta();
    if (mio !== giroG) return; $('.ferG', b).hidden = !q.ferma; (function gira() { if (mio !== giroG) return; const t = tempoG(q); let i = w.fasi.length - 1; while (i && w.fasi[i].t > t + .02) i--; if (i !== q.passo) segnaPasso(q, i); requestAnimationFrame(gira); })();
  } catch { if (mio === giroG) { sc.classList.add('vuotoG'); sc.innerHTML = '<span>Per vedere l’animazione serve internet, almeno la prima volta.</span>'; } }
}
const tempoG = (q) => q.v ? q.v.currentTime : q.st ? q.st.t : 0;
function segnaPasso(q, i) { q.passo = i; $$('.passiG button', q.b).forEach((x, j) => x.setAttribute('aria-pressed', j === i)); $('.testoG', q.b).innerHTML = passoTesto(q.k, q.w.fasi[i].n, q.w); }
function fermaG(si) { G.ferma = si; if (G.v) { if (si) G.v.pause(); else G.v.play().catch(() => {}); } if (G.st) G.st.ferma = si; $('.ferG', G.b).hidden = !si; }
// chi poppa di nose: nose e tail si scambiano il lavoro, e i piedi anche
const SCAMBIA = { nose: 'tail', tail: 'nose', 'piede davanti': 'piede dietro', 'piede dietro': 'piede davanti', 'Piede davanti': 'Piede dietro', 'Piede dietro': 'Piede davanti', 'caviglia dietro': 'caviglia davanti', 'quello davanti': 'quello dietro', 'quello dietro': 'quello davanti' }, alNose = (t) => t.replace(/([Pp]iede|quello) (davanti|dietro)|caviglia dietro|nose|tail/g, (x) => SCAMBIA[x]), soloCapi = (t) => t.replace(/nose|tail/g, (x) => SCAMBIA[x]), daNose = (p) => !!p.g && (MAN[p.g] ? p.g === 'nmanual' : ['ng', 'nose', 'nb', 'crook', 'over'].includes(p.g.slice(1)));
// gli errori piu' comuni per questo trick, dal pezzo che conta di piu'
function sbagli(k) {
  if (RAMPA[k]) { const L = SBAGLI_V.filter(([q]) => q !== '.' && new RegExp(q).test(k.replace(/^(v|sp)-/, ''))).slice(0, 2).flatMap(([, l]) => l), fl = /kick(?!turn)|heel|varial|bigflip|tre|hard/.exec(k); return [...L.slice(0, fl ? 2 : 3), ...(fl ? SBAGLI[{ kick: 'kick', heel: 'heel', varial: 'varial', bigflip: 'varial', tre: 'tre', hard: 'hard' }[fl[0]]].slice(0, 1) : [])].concat(L.length ? [] : SBAGLI_V.at(-1)[1]); }
  if (spec[k]) return []; const p = pz(k), g = p.g && (MAN[p.g] ? p.g : p.g.slice(1)), E = { ollie: ['ollie'], shove3: ['shove'], fsflip: ['kick', 'giro'], bsflip: ['kick', 'giro'], fsheel: ['heel', 'giro'], bsheel: ['heel', 'giro'], bigspin: ['shove', 'giro'], bigflip: ['varial', 'giro'], fs360: ['fs180', 'giro'], bs360: ['bs180', 'giro'] }[p.i] || [p.i], A = E.flatMap((e, i) => (SBAGLI[e] || []).slice(0, i ? 1 : 3));
  const N = (l, si) => si ? l.map((x) => x.map(alNose)) : l, A_ = p.s === 's' ? A.map((x) => x.map(soloCapi)) : N(A, p.s === 'n');
  if (!g) return A_.slice(0, 3); return [...(SBAGLI[g] || []), ...(p.i === 'ollie' ? [] : A_.slice(0, 1)), ...(p.o !== 'roll' ? N(SBAGLI.uscita, daNose(p)) : [])].slice(0, 4);
}
const sbagliH = (k) => { const l = sbagli(k); return l.length ? `<details class="card piega_ sbagli" ${fatto(k) ? '' : 'open'}><summary><strong class="st">Non ti riesce?</strong></summary>${l.map(([a, b]) => `<p><strong>${a}</strong>${b}</p>`).join('')}</details>` : ''; };
V.trick = (k) => {
  const ok = fatto(k), v = S.prove[k] || [0, 0], sp = spec[k], p = pz(k), t = [];
  if (RAMPA[k]) t.push([icone(k)[0], sp[0], sp[1]]); else if (sp) t.push([p.i, sp[0], sp[1]]); else {
    if (p.s !== 'r') t.push([null, STANCE[p.s][0], STANCE[p.s][2]]);
    if (!p.g || p.i !== 'ollie') t.push([p.i, ENTRATE[p.i][0], ENTRATE[p.i][2]]);
    if (p.g) t.push([p.g, (gira180(p.i, p.g) && sopraIn(p.s, p.i, p.g) === 's' ? 'Switch ' : '') + (gira180(p.i, p.g) && sopraIn(p.s, p.i, p.g) === 's' ? grd(p.g)[0].toLowerCase() : grd(p.g)[0]), (p.i === 'ollie' ? 'Entra in ollie. ' : gira180(p.i, p.g) ? (sopraIn(p.s, p.i, p.g) === 's' ? 'Dopo il giro sei in switch: davanti hai l’altro piede. ' : 'Dopo il giro torni nella tua posizione. ') : '') + grd(p.g)[2]]);
    if (p.g && p.o !== 'roll') t.push([p.o, inFakie(p.g, p.o) ? 'To fakie' : USCITE[p.o][0], inFakie(p.g, p.o) ? 'Le spalle continuano a girare dalla stessa parte e atterri in fakie.' : 'Prepara il pop prima che l’ostacolo finisca. Fallo prima da solo a terra, poi in fondo allo slide.' + riparti(p)]);
    else if (gira180(p.i, p.g) && sopraIn(p.s, p.i, p.g) === 's') t.push([null, 'Riparti', 'Se esci dritto continui in switch.']);
  }
  const m = sp && !RAMPA[k] ? [] : manca(k);
  const prog_ = `<section class="card" style="margin-top:12px">${ok ? `<div class="riga tra"><div><strong>Chiuso il ${data(S.fatti[k])}</strong><div style="font-size:14px">${v[1] ? v[1] + (v[1] === 1 ? ' caduta' : ' cadute') + ' per arrivarci' : 'Questo è tuo'}</div></div><button class="lk" data-a="riapri" data-k="${k}">Togli</button></div><button class="b" data-a="cartolina" data-k="${k}" style="width:100%;margin-top:12px">Crea la cartolina</button>` : `<h2 class="st">Conta le prove</h2><div class="riga tra" style="margin-top:12px"><div class="pal" role="img" aria-label="${v[0]} su 5">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < v[0] ? 'si' : ''}"></i>`).join('')}</div><span style="font-size:14px">${v[0]} su 5, ${v[1]} ${v[1] === 1 ? 'caduta' : 'cadute'}</span></div><div class="riga" style="margin-top:12px"><button class="b c" style="border-color:var(--k)" data-a="cado" data-k="${k}">Caduta</button><button class="b" data-a="provo" data-k="${k}">Riuscito</button></div><p style="font-size:14px;color:var(--gy);margin-top:8px">A 5 riusciti lo chiude da solo.</p>`}</section>`, vid_ = `<section class="card" style="margin-top:12px">${badge(k) ? '<div class="riga tra"><h2 class="st">Masterato</h2><span class="giud">Con il video</span></div><button class="b" data-a="attacca" data-k="b:' + k + '" style="width:100%;margin-top:10px">Attacca l’adesivo alla tavola</button>' : `<h2 class="st">${ok ? 'Ora masteralo' : 'Masteralo'}</h2><p style="font-size:15px;margin:6px 0 0">${ok ? promessa : Object.hasOwn(S.vid, k) ? 'Il video c’è già: chiudi il trick e l’adesivo è tuo.' : 'Chiudi il trick e il simbolo si colora. Carica anche il video: bordo d’oro e adesivo sbloccato.'}</p>`}<div id="video" data-k="${k}"></div><div style="margin-top:10px">${caricaH(k, ok && !badge(k) ? '' : 'c', ok && !badge(k) ? 'Carica il video' : 'Aggiungi un video')}</div><p style="font-size:14px;color:var(--gy);margin-top:8px">Restano su questo telefono, finché non scegli di farne vedere uno alla crew.</p></section>`;
  return { nav: 'albero', h: `<button class="ind" data-a="indietro">${sv(SX)}Indietro</button><section class="manif alta">${ok ? `<span class="nastro">${badge(k) ? 'Masterato' : 'Chiuso'}</span>` : ''}${ringK(k, true, badge(k) ? 'maR' : '')}<div class="testoK"><h1 class="go" style="font-size:${nome(k).length > 24 ? 34 : 46}px">${nome(k)}</h1><p>Difficoltà ${diff(k)} su 10</p></div></section>${guardaH(k)}${ok ? (badge(k) ? '' : vid_) : prog_}${sbagliH(k)}<div style="height:12px"></div>
${RAMPA[k] && m.length && !ok ? `<p style="margin-bottom:12px"><strong>Prima ti conviene chiudere:</strong> ${esc(m.join(' + ').toLowerCase())}.</p>` : ''}${!sp && combo(k) && !ok ? `<div class="riga" style="margin-bottom:12px">${segno(parere(k))}<span style="flex:1;font-size:15px">${parere(k)[1]}</span></div>` : ''}${t.map(([i, n, d]) => `<div class="tip">${i ? th(i, 64) : `<strong class="st" style="text-align:center">${esc(n)}</strong>`}<div><strong>${n}</strong><p style="font-size:15px;line-height:1.35">${d}</p></div></div>`).join('')}
${p.l ? `<div class="tip">${dg('g', p.l, 64)}<div><strong>${p.l === 'f' ? 'Frontside' : 'Backside'}</strong><p style="font-size:15px">${gira180(p.i, p.g) ? (p.l === 'f' ? 'Si conta dopo il giro: l’ostacolo finisce davanti a te, quindi arrivi avendolo alle spalle.' : 'Si conta dopo il giro: l’ostacolo finisce alle spalle, quindi arrivi avendolo davanti.') : p.l === 'f' ? 'Arrivi con l’ostacolo davanti a te.' : 'Arrivi con l’ostacolo dietro la schiena.'}</p></div></div>` : ''}
${ok ? (badge(k) ? prog_ + vid_ : prog_) : `${vid_}<div class="statoF">${stadiH(k)}</div>`}` };
};
const FF = Object.keys(ENTRATE), GG = Object.keys(GRIND).sort((a, b) => GRIND[a][1] - GRIND[b][1]);
function famiglia(id) { // colonne della griglia: [titolo, prova, chiave da aprire]
  const K = Object.keys(S.fatti).filter((k) => !spec[k]).map(pz);
  if (ENTRATE[id]) {
    const c = [['Flat', (p) => !p.g && p.i === id, (s) => `${s}-${id}`], ['Rail', (p) => p.i === id && p.g[0] === 'r' && !MAN[p.g], (s) => `${s}-${id}-r5050-f-roll`], ['Box', (p) => p.i === id && p.g[0] === 'b', (s) => `${s}-${id}-b5050-f-roll`], ['Manual', (p) => p.i === id && !!MAN[p.g], (s) => `${s}-${id}-manual--roll`]];
    if (USCITE[id]) c.push(['Uscita', (p) => p.o === id, (s) => `${s}-ollie-b5050-f-${id}`]); return { w: 'F', t: ENTRATE[id][0], ic: id, c, K };
  }
  if (MAN[id]) return { w: 'M', t: MAN[id][0], ic: id, K, c: [['Semplice', (p) => p.g === id && p.i === 'ollie' && p.o === 'roll', (s) => `${s}-ollie-${id}--roll`], ['Con entrata', (p) => p.g === id && p.i !== 'ollie', (s) => `${s}-kick-${id}--roll`], ['Con uscita', (p) => p.g === id && p.o !== 'roll', (s) => `${s}-ollie-${id}--bs180`]] };
  if (!/^[rb]/.test(id) || !GRIND[id.slice(1)]) return null;
  return { w: id[0].toUpperCase(), t: GRIND[id.slice(1)][0], ic: id, K, c: [['Frontside', (p) => p.g === id && p.l === 'f', (s) => `${s}-ollie-${id}-f-roll`], ['Backside', (p) => p.g === id && p.l === 'b', (s) => `${s}-ollie-${id}-b-roll`], ['Entrata', (p) => p.g === id && p.i !== 'ollie', (s) => `${s}-kick-${id}-f-roll`], ['Uscita', (p) => p.g === id && p.o !== 'roll', (s) => `${s}-ollie-${id}-f-bs180`]] };
}
const contaF = (f) => 'rfns'.split('').reduce((a, s) => a + f.c.filter(([, t]) => f.K.some((p) => p.s === s && t(p))).length, 0);
function lista() {
  const vR = rampa_(), ids = vR ? [] : [...FF, ...GG.map((g) => 'r' + g), ...GG.map((g) => 'b' + g), ...Object.keys(MAN)], q = cerca.trim().toLowerCase();
  const r = ids.map((i) => [i, famiglia(i)]).filter(([, f]) => (filtro === 'T' || f.w === filtro) && (!q || (f.t + ' ' + MONDI[f.w]).toLowerCase().includes(q)));
  const rv = vR ? Object.keys(RAMPA).filter((k) => (filtroV === 'T' || ramoDi(k) === filtroV) && (!q || nome(k).toLowerCase().includes(q))).map((k) => `<a class="voce" style="grid-template-columns:52px 1fr auto" href="#t-${k}">${th(icone(k)[0], 52)}<span><strong>${nome(k)}</strong> <small>${RAMI[ramoDi(k)] || 'Rampa'}</small></span><span>${fatto(k) ? sv(SPUNTA, 22, 4) : ''}</span></a>`).join('') : '';
  return r.length || rv ? r.map(([i, f]) => { const n = contaF(f), t = f.c.length * 4; return `<a class="voce" href="#f-${i}">${th(f.ic, 52)}<span><strong>${f.t}</strong> <small>${MONDI[f.w]}</small></span>${barra(n / t * 100, `var(--${f.w})`)}<span>${n}/${t}</span></a>`; }).join('') + rv : `<p style="padding:24px 0">Nessun trick con questo nome.</p>`;
}
V.elenco = () => ({ nav: 'albero', h: `<div class="riga tra"><h1 class="go">Elenco</h1><a class="b c p" href="#albero">Vedi albero</a></div><div style="margin-top:12px">${pannelli()}</div><label for="cerca" style="font-weight:700;display:block;margin:12px 0 4px">Cerca un trick</label><input id="cerca" type="search" class="campo" value="${esc(cerca)}" placeholder="${rampa_() ? 'disaster, air, blunt' : 'tailslide, flip, manual'}">${filtriL(1)}<div id="lista" style="margin-top:8px">${lista()}</div>` });
V.famiglia = (id) => { const f = famiglia(id); if (!f) return V.elenco(); const n = contaF(f), t = f.c.length * 4;
  return { nav: 'albero', h: `${ind('elenco', 'Elenco')}<div class="riga tra"><div><h1 class="go" style="font-size:50px">${f.t}</h1><p style="margin-top:8px"><strong>${n} varianti su ${t}.</strong> Un trick solo, ${t} modi di chiuderlo.</p></div>${th(f.ic, 118)}</div><div class="gr" style="grid-template-columns:62px repeat(${f.c.length},1fr);margin:20px 0"><span></span>${f.c.map(([h]) => `<span class="tes">${h}</span>`).join('')}${'rfns'.split('').map((s) => `<span>${STANCE[s][0]}</span>` + f.c.map(([h, tt, k]) => { const ok = f.K.some((p) => p.s === s && tt(p)); return `<a href="#t-${k(s)}" class="${ok ? f.w : ''}" aria-label="${STANCE[s][0]}, ${h}${ok ? ': chiuso' : ': da chiudere'}">${ok ? sv(SPUNTA, 22, 4) : ''}</a>`; }).join('')).join('')}</div><p style="font-size:15px">Tocca una casella per aprire il trick. Quelle con entrata o uscita si riempiono con qualsiasi combo di quel tipo.</p>` }; };
let quanto = 'giusta', doveC = 'T', giroC = 0;
let C = { s: 'r', i: 'ollie', g: 'r5050', l: 'f', o: 'bs180' }, passo = 'i', tuttiC = false;
// corpo e tavola girano dalla stessa parte: e' un bigspin, non uno shove-it (e con il kickflip un bigflip: il tre flip to board non esiste). Le combo chiuse con il nome vecchio restano, cambia come si chiamano
function versoS(g, l) { return ['board', 'nose', 'blunt'].includes(g) ? (l === 'f' ? 'bs' : 'fs') : ['lip', 'tail', 'nb'].includes(g) ? (l === 'b' ? 'bs' : 'fs') : ''; }
function entraG(i, g, l, s) { let v = g && !MAN[g] ? versoS(g.slice(1), l) : ''; if (s === 'n' && v) v = v === 'bs' ? 'fs' : 'bs'; /* in nollie lo shove-it gira dall'altra parte */ return v === 'bs' || v && g.slice(1) === 'board' && ['tre', 'shove3'].includes(i) ? { shove: 'bigspin', shove3: 'bigspin', varial: 'bigflip', tre: 'bigflip' }[i] || i : v === 'fs' && i === 'fshove' ? 'bigspin' : i; }
const chiaveC = () => [C.s, C.i, C.g, MAN[C.g] ? '' : C.l, C.o].join('-');
const comboV = () => { const q = pozzo(), m = Math.max(4, q.rampa); return Object.keys(RAMPA).filter((k) => RAMPA[k][5] && !manca(k).length).map((k) => ({ k, f: RAMPA[k][1], fa: fascia(RAMPA[k][1], m) })).filter((c) => c.fa); };
const pezziK = (k) => { if (RAMPA[k]) return RAMPA[k][4].map(nome); const { s, i, g, l, o } = pz(k), v = []; if (s !== 'r') v.push(STANCE[s][0]); if (i !== 'ollie') v.push(ENTRATE[i][0]); v.push((l ? (l === 'f' ? 'Frontside ' : 'Backside ') : '') + (l ? grd(g)[0].toLowerCase() : grd(g)[0])); if (o !== 'roll') v.push(inFakie(g, o) ? 'Uscita in fakie' : USCITE[o][0]); if (gira180(i, g) && sopraIn(s, i, g) === 's') v[v.length - (o === 'roll' ? 1 : 2)] = 'Switch ' + v[v.length - (o === 'roll' ? 1 : 2)].toLowerCase(); return v; };
const sulCosa = (k) => ({ R: 'su rail', B: 'su box', M: 'sul pad', V: 'in rampa' })[mondo(k)];
function parere(k) { // [etichetta, spiegazione, classe]
  if (fatto(k)) return ['Chiusa', 'Questa è già tua.', 'giusta']; if (!combo(k)) return null; const m = manca(k), q = pozzo(), f = fascia(forza(k), q.mano);
  if (m.length) return ['Ancora presto', `Prima impara ${m.join(' e ').toLowerCase()}.`, 'no']; return f ? [FASCE[f][0], { facile: 'Ce l’hai già nelle gambe.', giusta: 'È alla tua altezza.', tosta: 'Un passo oltre quello che fai adesso.' }[f], f] : ['Ancora presto', 'I pezzi li sai, insieme sono tanti. Chiudine prima una più semplice.', 'no'];
}
const segno = (p) => `<span class="giud ${p[2]}">${p[0]}</span>`;
function primaRampa() { // la combo in rampa più vicina, con quello che manca
  const strada = (x, v = new Set()) => { const no = manca(x); for (const p of RAMPA[x]?.[4] || []) if (no.includes(nome(p)) && !v.has(p)) { v.add(p); strada(p, v); } return v; }, k = Object.keys(RAMPA).filter((x) => RAMPA[x][5] && !fatto(x)).map((x) => [x, strada(x).size * 10 + RAMPA[x][1]]).sort((a, b) => a[1] - b[1])[0]?.[0]; if (!k) return ''; const no = manca(k), pp = RAMPA[k][4], dopo = [...strada(k)].sort((a, b) => forza(a) - forza(b))[0];
  return `<section class="card" style="margin-top:12px"><strong style="font-size:15px">La tua prossima combo in rampa</strong><div style="display:flex;justify-content:center;margin:8px 0">${tri(k, 100)}</div><h2 class="st" style="font-size:30px">${nome(k)}</h2><p style="margin:8px 0 6px">Servono questi trick.</p>${pp.map((x) => `<a class="voce" style="grid-template-columns:52px 1fr auto" href="#t-${x}">${th(icone(x)[0], 50)}<strong>${nome(x)}</strong><span>${no.includes(nome(x)) ? 'Impara' : sv(SPUNTA, 24, 4)}</span></a>`).join('')}<a class="b" href="#t-${dopo || k}" style="margin-top:14px">${dopo ? `Parti da ${nome(dopo).toLowerCase()}` : 'Provala'}</a></section>`;
}
function primaCombo() { // chi parte da zero: un traguardo vicino invece di una lista
  const q = quelloCheSai(), F = Object.keys(S.fatti), vie = [['r-ollie-manual--bs180', 'r-ollie', 'r-ollie-manual--roll', 'r-bs180'], ['r-ollie-b5050-f-bs180', 'r-ollie', 'r-ollie-b5050-f-roll', 'r-bs180'], ['r-ollie-r5050-f-bs180', 'r-ollie', 'r-ollie-r5050-f-roll', 'r-bs180']];
  const sa = (k) => { const p = pz(k); return p.g ? F.some((x) => pz(x).g === p.g) : !!q.t.r?.has(p.i) || k === 'r-bs180' && !!q.t.r?.has('bs180out'); }, [k, ...pp] = vie.sort((a, b) => b.slice(1).filter(sa).length - a.slice(1).filter(sa).length)[0], n = pp.filter(sa).length, dopo = pp.find((x) => !sa(x));
  return `<section class="card"><strong style="font-size:15px">La tua prima combo</strong><div style="margin:6px 0 4px">${tri(k, 88)}</div><h2 class="st" style="font-size:32px">${nome(k)}</h2><p style="margin:8px 0 10px">Servono tre trick. Ne sai ${n}.</p>${pp.map((x) => `<a class="voce" style="grid-template-columns:52px 1fr auto" href="#t-${x}">${th(icone(x)[0], 50)}<strong>${nome(x)}</strong><span>${sa(x) ? sv(SPUNTA, 24, 4) : 'Impara'}</span></a>`).join('')}<a class="b" href="#t-${dopo || k}" style="margin-top:14px">${dopo ? `Parti da ${nome(dopo).toLowerCase()}` : 'Provala'}</a></section>`;
}
V.combo = () => {
  const q = pozzo(), vR = rampa_(), aperte = (vR ? comboV() : q.c).filter((c) => !fatto(c.k)), qui = aperte.filter((c) => vR || doveC === 'T' || mondo(c.k) === doveC), n = conti().combo, testa = `<div class="riga tra" style="align-items:flex-end"><h1 class="go">Combo</h1><strong style="margin-bottom:4px">${n} ${n === 1 ? 'chiusa' : 'chiuse'}</strong></div><div style="margin-top:12px">${pannelli()}</div>`;
  const crea = `<a class="b o" href="#crea" style="margin-top:14px">Costruisci la tua</a>`;
  if (!vR && !q.c.length) return { c: 'grip', h: `${testa}<p style="margin:8px 0 14px">Una combo mette insieme trick che sai già.</p>${primaCombo()}${crea}` };
  if (vR && !aperte.length) return { c: 'grip', h: `${testa}${primaRampa() || '<p style="margin-top:16px">Le hai chiuse tutte. Rispetto.</p>'}` };
  const l = qui.filter((c) => (c.fa || fascia(c.f, q.mano)) === quanto), v = scegli(l, 4, giorno(Date.now()) + giroC), k = v[0], ap = vR ? null : apre();
  const bott = `<div class="fasce" role="group" aria-label="Quanto difficile">${Object.entries(FASCE).map(([f, [t, d]]) => `<button data-a="quanto" data-k="${f}" aria-pressed="${quanto === f}"><strong>${t}</strong><span>${d}</span></button>`).join('')}</div>${vR ? '' : `<div class="fasce sottili" role="group" aria-label="Dove">${[['T', 'Ovunque'], ['R', 'Rail'], ['B', 'Box'], ['M', 'Manual']].map(([w, t]) => `<button data-a="dovec" data-k="${w}" aria-pressed="${doveC === w}">${t}</button>`).join('')}</div>`}`;
  const altra = Object.keys(FASCE).find((f) => f !== quanto && qui.some((c) => (c.fa || fascia(c.f, q.mano)) === f));
  return { c: 'grip', h: `${testa}<p style="margin:6px 0 12px">Scelte su quello che hai già chiuso. Più impari, più salgono.</p>${bott}
${k ? `<div aria-live="polite">${manifK(k, { info: `<ul class="sai" aria-label="Trick che sai già">${pezziK(k).map((t) => `<li>${sv(SPUNTA, 15, 4.5)}${t}</li>`).join('')}</ul>`, sotto: `<button class="b c" data-a="altrac">Un’altra</button><button class="b" data-a="provala" data-k="${k}">Provala</button>` })}</div>${v.length > 1 ? `<h2 class="st">Oppure</h2>${v.slice(1).map((x) => rigaK(x, `${cap(sulCosa(x))}, +${punti(x)} punti`)).join('')}` : ''}` : `<section class="card" style="margin-top:12px"><h2 class="st">Qui non ne hai altre</h2><p style="margin-top:8px">${altra ? `Prova quelle della fascia ${FASCE[altra][0].toLowerCase()}, oppure` : 'Per aprirne di nuove'} ${vR ? 'chiudi altri <a href="#albero">trick in rampa</a>' : 'impara un altro trick'}.</p></section>`}
${ap ? `<a class="card apre" href="#t-${ap.k}">${th(icone(ap.k)[0], 64)}<span><strong>Impara ${nome(ap.k).toLowerCase()}</strong><br>Ti apre ${ap.n === 1 ? 'una combo nuova' : ap.n + ' combo nuove'}</span>${sv(DX, 20)}</a>` : ''}${vR ? '' : crea}` };
};
/* costruisci la tua: tre pezzi, prima quelli che sai */
V.crea = () => {
  const q = pozzo(), k = chiaveC(), g = C.g, p = combo(k) ? parere(k) : ['Manca un pezzo', 'Scegli un flip in entrata o in uscita.', 'no'], saI = (i) => i === 'ollie' || !!q.t.r?.has(i), saG = (x) => q.g.has(x + '-' + (MAN[x] ? '' : 'f')) || q.g.has(x + '-b'), saO = (o) => o === 'roll' || inFakie(g, o) || !!q.t.r?.has(o === 'bs180' ? 'bs180out' : o);
  const w = mondo(k), GR = w === 'M' ? Object.keys(MAN) : GG.map((x) => w.toLowerCase() + x), L = { i: [FF, saI, (x) => ENTRATE[x][0], C.i], g: [GR, saG, (x) => grd(x)[0], g], o: [Object.keys(USCITE), saO, (x) => inFakie(g, x) ? 'To fakie' : USCITE[x][0], C.o] }[passo], tutti = [...L[0]].sort((a, b) => L[1](b) - L[1](a)), vis = tuttiC ? tutti : tutti.filter((x) => L[1](x) || x === L[3]), resto = tutti.length - tutti.filter((x) => L[1](x) || x === L[3]).length;
  const scelte_ = (id, v, on) => `<div class="fasce sottili" role="group">${v.map(([a, t]) => `<button data-a="cset" data-d="${id}" data-k="${a}" aria-pressed="${on === a}">${t}</button>`).join('')}</div>`;
  return { c: 'grip', nav: 'combo', h: `${ind('combo', 'Combo')}<h1 class="go" style="margin:6px 0 10px">La tua combo</h1><section class="card" aria-live="polite"><div class="tre">${[['i', 'Entri', C.i, ENTRATE[C.i][0]], ['g', 'Sopra', g, (gira180(C.i, g) && sopraIn(C.s, C.i, g) === 's' ? 'Switch ' : '') + grd(g)[0]], ['o', 'Esci', C.o, inFakie(g, C.o) ? 'To fakie' : USCITE[C.o][0]]].map(([id, t, ic, n]) => `<button data-a="passo" data-k="${id}" aria-pressed="${passo === id}"><small>${t}</small>${th(ic, 72)}<strong>${n}</strong></button>`).join('')}</div><h2 class="st" style="font-size:27px;margin-top:12px">${nome(k)}</h2><div class="riga" style="margin-top:10px;align-items:flex-start">${segno(p)}<span style="font-size:15px;flex:1">${p[1]}</span></div><button class="b" data-a="provala" data-k="${k}" style="width:100%;margin-top:12px">Provala, +${punti(k)} punti</button></section>
<div style="display:grid;gap:6px;margin-top:12px">${scelte_('w', [['r', 'Rail'], ['b', 'Box'], ['M', 'Manual']], w === 'M' ? 'M' : g[0])}${w === 'M' ? '' : scelte_('l', [['f', 'Frontside'], ['b', 'Backside']], C.l)}${scelte_('s', Object.entries(STANCE).map(([a, t]) => [a, t[0]]), C.s)}</div>
<h2 class="st" style="margin:20px 0 8px">${{ i: 'Come entri', g: w === 'M' ? 'Quale manual' : 'Quale grind o slide', o: 'Come esci' }[passo]}</h2><div class="mattoni">${vis.map((x) => `<button data-a="cset" data-d="${passo}" data-k="${x}" aria-pressed="${x === L[3]}" class="${L[1](x) ? '' : 'mai'}">${th(x, 58)}<span>${L[2](x)}</span></button>`).join('')}</div>${resto ? `<button class="lk" data-a="tuttic">${tuttiC ? 'Solo quelli che so' : `Mostra anche i ${resto} che non so ancora`}</button>` : ''}` };
};
function settimana() { // tre sfide a settimana, scelte su quello che sai fare
  const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); const id = giorno(d), s = S.sett, k = s?.ks[0];
  const daRifare = s?.id !== id || !s.presa && (combo(k) ? !fatto(k) && !adatto(k) : !!aCaso()) || s.ks.slice(1).some((q) => !fatto(q) && !spec[q] && !adatto(q) && !S.prova.includes(q));
  if (daRifare) { const nuove = treSfide(); S.sett = { id, vinte: s?.vinte || 0, ks: s?.id === id && s.presa ? [k, ...nuove.slice(1)] : nuove, ...(s?.id === id && s.presa ? { presa: true } : {}) }; if (S.u) salva(); } return S.sett;
}
function treSfide() {
  const P = prossimi(8), c = aCaso() || P.find((k) => !combo(k)) || 'sp-nocomply', tetto = Math.max(3, pozzo().solo + 2);
  const v = Object.keys(S.fatti).filter((k) => /^r-[a-z0-9]+$/.test(k)).flatMap((k) => ['f', 'n', 's'].map((s) => s + k.slice(1))).filter((k) => !fatto(k) && k !== c && forza(k) <= tetto);
  const n = P.find((k) => k !== c), b = v.filter((k) => k !== n); const due = b.length ? caso(b) : P.find((k) => k !== c && k !== n); return [c, due || 'sp-nocomply', n || 'sp-dropin'];
}
V.sfide = () => {
  const s = settimana(), [k, ...al] = s.ks, ok = fatto(k);
  return { h: `<h1 class="go">Sfide</h1>${manifK(k, { nastro: `${combo(k) ? 'Combo' : 'Trick'} della settimana`, info: `<p>${ok ? 'Fatto. Lunedì ne arriva un’altra.' : combo(k) ? 'Fatta con trick che sai. Hai fino a domenica.' : 'Il prossimo per te. Hai fino a domenica.'}</p>`, sotto: ok ? '' : `<button class="b c" data-a="cambia">Cambia</button><a class="b" href="#t-${k}">Provala</a>` })}
<h2 class="st">Anche queste</h2>${al.map((q) => rigaK(q, `+${punti(q)} punti`, fatto(q) ? sv(SPUNTA, 26, 4) : sv(DX, 22))).join('')}<h2 class="st">Gioca</h2><div class="locandine">${[['sessione', 'Sessione', S.ses ? 'In corso' : 'Tre trick per oggi', 'scarabeo', '#35BE9B'], ['dado', 'Dado', 'Un trick a caso', 'otto', '#6C97FF'], ['linea', 'Linea', 'Tutti di fila, senza cadere', 'cobra', '#F2BD2C'], ['skate', 'S.K.A.T.E.', S.sk ? 'In corso' : 'Segnapunti dal vivo', 'mano', '#F2762B']].map(([h, t, d, i, c]) => `<a class="manif locan" href="#${h}" style="--c:${c}"><div class="ring"><div class="mezzo"><i class="spra"></i><span class="inS" style="left:44%">${sk(i, 104)}</span></div><strong class="chi sx st">${t}</strong></div><div class="sottoM"><span>${d}</span></div></a>`).join('')}</div>` };
};
const vince = (g) => { const v = g.g.filter((p) => p.l < 5); return v.length === 1 ? g.g.indexOf(v[0]) : -1; };
V.skate = () => { // solo segnapunti: i trick si fanno dal vivo
  const g = S.sk, top = `${ind('sfide', 'Sfide')}<h1 class="go" style="margin:6px 0 10px">S.K.A.T.E.</h1>`;
  if (!g) return { c: 'grip', nav: 'sfide', h: `${top}<div class="manif" aria-hidden="true"><div class="ring basso">${strisce('SKATE'.split('').map((c, i) => [['#F2762B', '#6C97FF', '#F2BD2C', '#35BE9B', '#FF7D93'][i], `<b class="vs go">${c}</b>`]))}</div><p class="frase">Sbagli? Ti prendi una lettera. A cinque sei fuori.</p></div><p style="margin-bottom:18px">Giocate dal vivo, qui segnate solo le lettere.</p><form id="skate">${amici().length ? `<h2 class="st" style="margin-bottom:8px">Chi c’è?</h2><div class="chiCe">${amici().map((m) => `<button type="button" data-a="chice" data-k="${m.n}" aria-pressed="false">${faccia(m, 30)}<span>${m.n}</span></button>`).join('')}</div>` : ''}<label for="amici" style="font-weight:700">${amici().length ? 'O scrivi i nomi, separati da virgola' : 'Chi gioca con te? Nomi separati da virgola'}</label><input class="campo" id="amici" maxlength="100" placeholder="Teo, Samir" style="margin:6px 0 12px" autocomplete="off"><button class="b fuoco" style="width:100%">Inizia</button></form>` };
  const w = vince(g);
  return { c: 'grip', nav: 'sfide', h: `${top}<p aria-live="polite" style="margin-bottom:14px">${w < 0 ? 'Tocca chi sbaglia: prende una lettera.' : `<strong class="go" style="font-size:44px">Vince ${esc(g.g[w].n)}</strong>`}</p>${g.g.map((p, i) => `<button class="gioc ${p.l > 4 ? 'fuori' : ''}" data-a="lettera" data-k="${i}" ${p.l > 4 || w >= 0 ? 'disabled' : ''} aria-label="${esc(p.n)}, ${p.l} lettere su 5"><strong>${esc(p.n)}${p.l > 4 ? ', fuori' : ''}</strong><span class="let">${'SKATE'.split('').map((c, q) => `<b class="st ${q < p.l ? 'si' : ''}">${c}</b>`).join('')}</span></button>`).join('')}<div class="riga" style="margin-top:14px"><button class="b o" data-a="annulla" ${g.st.length ? '' : 'disabled'}>Annulla</button><button class="b c" data-a="rivincita">${w < 0 ? 'Ricomincia' : 'Rivincita'}</button></div><button class="lk" data-a="skfine" style="margin-top:8px">Cambia giocatori</button>` };
};
let bozza = null; const vuota = () => ({ ...pezzi(S), legno: 0, graf: 0, scritta: '', ...dritta(), foto: 0, tav: [], u: {} });
let pezzoV = 'graf'; const BANCHI = { graf: 'Grafica', legno: 'Legno', scritta: 'Scritta', foto: 'Foto', ruote: 'Ruote', truck: 'Truck', grip: 'Grip' };
function banco(t) { // tutto quello che si può personalizzare
  const lv = conti().lv, bol = (id, i, n, q, st) => `<button data-a="pez" data-d="${id}" data-k="${i}" aria-pressed="${t[id] === i}" ${lv < q ? 'disabled' : ''} aria-label="${n}${lv < q ? `, al livello ${q}` : ''}"><i style="background:${st}"></i><span>${lv < q ? 'Liv. ' + q : n}</span></button>`;
  const riga = (id, h, nudo) => `<h2 class="st">${h}</h2><div class="scelte">${PEZZI[id].map(([n, q, c, c2], i) => bol(id, i, n, q, c2 ? `linear-gradient(90deg,${c} 50%,${c2} 50%)` : c || nudo)).join('')}</div>`;
  const colori = (id) => `<div class="scelte colori">${COLORI.map(([n, c], i) => `<button data-a="pez" data-d="${id}" data-k="${i}" aria-pressed="${t[id] === i}" aria-label="${n}"><i style="background:${c}"></i></button>`).join('')}</div>`;
  return ({ graf: () => `<h2 class="st">Grafica</h2><div class="scelte graf">${GRAFICHE.map(([n, f, come], i) => { const ok = haGraf(i); return `<button data-a="pez" data-d="graf" data-k="${i}" aria-pressed="${t.graf === i}" ${ok ? '' : 'disabled'}><i style="${LEGNI[t.legno][2] ? `background:${LEGNI[t.legno][2]}` : 'background:#ddb98a'}">${f ? `<b style="background:${COLORI[t.col][1]};-webkit-mask-image:url(img/g-${f}.webp);mask-image:url(img/g-${f}.webp)"></b>` : ''}</i><span>${ok ? n : come}</span></button>`; }).join('')}</div>${t.graf ? `<h3>Colore della grafica</h3>${colori('col')}` : ''}`, legno: () => riga('legno', 'Legno', '#ddb98a'), scritta: () => `<h2 class="st"><label for="scritta">Scritta</label></h2><input class="campo" id="scritta" maxlength="14" placeholder="${esc(S.nome.slice(0, 14))}" value="${esc(t.scritta)}" autocomplete="off"><div id="colS" ${t.scritta ? '' : 'hidden'}><p style="margin-top:8px">Trascinala sulla tavola con un dito. Con due dita la ingrandisci e la giri.</p><h3>Carattere</h3><div class="caratt">${CARATTERI.map(([n, p, f], i) => `<button data-a="pez" data-d="fontS" data-k="${i}" aria-pressed="${t.fontS === i}" style="font:${p} ${[20, 20, 15, 17, 18, 20, 12, 20][i]}px ${f.replace(/"/g, "'")}">${n}</button>`).join('')}</div><h3>Colore</h3>${colori('colS')}<h3>Verso</h3><div class="versi">${[[90, 'Per lungo'], [-90, 'Al contrario'], [0, 'Dritta']].map(([g, n]) => `<button data-a="versoS" data-k="${g}" aria-pressed="${t.girS === g}">${n}</button>`).join('')}</div><button class="lk" data-a="aposto" style="margin-top:8px">Rimettila com’era</button></div>`, foto: () => `<h2 class="st">Foto o disegno</h2><p>Copre tutta la tavola. Resta solo su questo telefono.</p><div class="riga" style="flex-wrap:wrap"><label class="b p" style="cursor:pointer">${t.foto ? 'Cambia foto' : 'Scegli una foto'}<input type="file" accept="image/*" id="fototav" class="vh"></label>${t.foto ? '<button class="b p o" data-a="fotovia">Togli</button>' : ''}</div>`, ruote: () => riga('ruote', 'Ruote', 'none'), truck: () => t.ruote ? riga('truck', 'Truck', 'linear-gradient(#f2f4f5,#a9adb1)') : '<h2 class="st">Truck</h2><p>Prima monta le ruote: i truck arrivano insieme.</p>', grip: () => riga('grip', 'Grip', '#222124') }[pezzoV] || (() => ''))();
}
const suBanco = () => ora === 'nuova' ? bozza : S;
const versiS = (t) => { $$('.versi button').forEach((b) => b.setAttribute('aria-pressed', t.girS === +b.dataset.k)); };
let presa = null; // la scritta si sposta con un dito, si ingrandisce e si gira con due
const misuraS = (t, k, v) => { t[k] = Math.min(MISURE[k][2], Math.max(MISURE[k][1], +v.toFixed(3))); };
const appoggio = () => { const P = [...presa.dita.values()], [a, b] = P; return { x: P.reduce((n, p) => n + p[0], 0) / P.length, y: P.reduce((n, p) => n + p[1], 0) / P.length, r: b ? Math.max(24, Math.hypot(a[0] - b[0], a[1] - b[1])) : 0, g: b ? Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI : 0 }; };
const giro180 = (g) => ((g + 180) % 360 + 360) % 360 - 180;
const riprendi = () => { const { t } = presa; Object.assign(presa, { da: appoggio(), l: t.latS, p: t.posS, z: t.dimS * corpoS(t), g: t.girS, u: null, n: 0, via: 0 }); }; // quando un dito entra o esce la scritta non salta
document.addEventListener('pointerdown', (e) => {
  const q = presa ? presa.q : e.target.closest?.('.vetrina.muovi')?.querySelector('.tav'); if (!q || presa?.dita.size > 1 || presa && e.pointerType === 'mouse') return; // il secondo dito vale anche fuori dalla tavola, che è stretta
  presa ||= { q, t: suBanco(), dita: new Map() }; presa.dita.set(e.pointerId, [e.clientX, e.clientY]); riprendi(); try { q.setPointerCapture(e.pointerId); } catch { /* ok */ } e.preventDefault();
});
document.addEventListener('pointermove', (e) => {
  if (!presa?.dita.has(e.pointerId)) return; presa.dita.set(e.pointerId, [e.clientX, e.clientY]); const { t, q, da } = presa, o = appoggio();
  misuraS(t, 'latS', presa.l + (o.x - da.x) / q.clientWidth); misuraS(t, 'posS', presa.p + (o.y - da.y) / q.clientHeight); 
  if (da.r && o.r) {
    presa.n += giro180(o.g - (presa.u ?? da.g)); presa.u = o.g; if (!presa.via && Math.abs(presa.n) > 8) presa.via = 8 * Math.sign(presa.n); // sotto gli 8 gradi stai solo ingrandendo
    if (presa.via) { const g = giro180(presa.g + presa.n - presa.via), d = Math.round(g / 90) * 90; t.girS = giro180(Math.round(Math.abs(g - d) < 5 ? d : g)); versiS(t); } // vicino a dritta o per lungo si aggancia
    misuraS(t, 'dimS', presa.z * o.r / da.r / corpoS(t)); // girandola non cambia grandezza da sola
  } pitture();
});
for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, (e) => { if (!presa?.dita.delete(e.pointerId)) return; if (presa.dita.size) return riprendi(); if (presa.t === S) salva(); presa = null; });
for (const n of ['touchmove', 'gesturestart']) document.addEventListener(n, (e) => { if (presa && e.cancelable) e.preventDefault(); }, { passive: false }); // la pagina resta ferma
document.addEventListener('wheel', (e) => { if (!e.ctrlKey || !e.target.closest?.('.vetrina.muovi')) return; e.preventDefault(); const t = suBanco(); misuraS(t, 'dimS', t.dimS * Math.exp(-e.deltaY / 300)); pitture(); if (t === S) salva(); }, { passive: false }); // sul computer: pizzico sul trackpad
const banco2 = (t, vista) => `<div class="salti pezziB" role="group" aria-label="Che cosa cambi">${Object.entries(BANCHI).map(([k, n]) => `<button data-a="pezzoV" data-k="${k}" class="${pezzoV === k ? 'qui' : ''}" aria-pressed="${pezzoV === k}">${n}</button>`).join('')}</div><div class="banco"><div class="vetrina ${t.scritta ? 'muovi' : ''}">${tavola(108, false, vista)}</div><div>${banco(t)}</div></div>`;
V.garage = () => ({ nav: 'tavola', h: `${ind('tavola', 'La tavola')}<h1 class="go" style="margin:6px 0 4px">Garage</h1><p>Cambi i pezzi, i segni restano. Per ripartire da pulita monta una tavola nuova.</p>${banco2(S, attuale)}` });
V.nuova = () => { bozza ||= vuota(); return { nav: 'tavola', h: `${ind('tavola', 'La tavola')}<h1 class="go" style="margin:6px 0 4px">Tavola nuova</h1><p>Falla come vuoi tu. Quella vecchia finisce sul muro, con i suoi segni e i suoi sticker.</p>${banco2(bozza, () => bozza)}<div style="height:76px"></div><div class="sotto" style="box-shadow:none"><button class="b" data-a="montala" style="width:100%;background:#F2762B;border-color:#F2762B;color:#161412;font-size:18px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Monta questa tavola</button></div>` }; };
/* muro delle tavole */
const inizioT = (m) => m.nata || Math.min(m.fine || Date.now(), ...Object.values(S.fatti)), suQuesta = (m) => Object.keys(S.fatti).filter((k) => S.fatti[k] >= m.nata && S.fatti[k] < (m.fine || Infinity));
const breve = (t) => new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: '2-digit' }), nTrick = (n) => `${n} trick`;
V.muro = () => ({ nav: 'tavola', h: `${ind('tavola', 'La tavola')}<h1 class="go" style="margin:6px 0 4px">Il muro</h1><p>${S.muro.length ? 'Tutte le tavole che hai consumato.' : 'Qui appendi le tavole vecchie, con i loro segni e i loro sticker. La prima arriva quando ne monti una nuova.'}</p><div class="muro">${[...S.muro].reverse().map((m) => `<a href="#m-${m.id}" aria-label="Tavola del ${data(inizioT(m))}">${tavola(84, false, () => m)}<strong>${nTrick(suQuesta(m).length)}</strong><span>${breve(inizioT(m))}</span></a>`).join('')}<a href="#tavola">${tavola(84, false)}<strong>${nTrick(suQuesta(S).length)}</strong><span>Sotto i piedi</span></a></div>` });
V.appesa = (id) => {
  const m = S.muro.find((q) => q.id === +id), F = suQuesta(m), g = F.filter((k) => GRIND[pz(k).g.slice(1)]).length, stk = Object.keys(S.stk).filter((k) => S.stk[k] >= m.nata && S.stk[k] < m.fine), gg = Math.max(1, Math.round((m.fine - inizioT(m)) / 864e5)), W = Math.min(150, Math.floor((Math.min(480, document.documentElement.clientWidth) - 32) * .4)), top3 = [...F].sort((a, b) => punti(b) - punti(a)).slice(0, 3);
  return { nav: 'tavola', h: `${ind('muro', 'Il muro')}<div style="display:grid;grid-template-columns:${W}px 1fr;gap:30px;margin-top:10px;align-items:start"><div style="padding-left:12px;filter:drop-shadow(6px 10px 10px rgba(0,0,0,.35))">${tavola(W, false, () => m)}</div><div style="display:grid;gap:14px"><strong style="font-size:15px">Dal ${breve(inizioT(m))}<br>al ${breve(m.fine)}</strong><div><div class="go">${F.length}</div>trick chiusi</div><div><div class="go">${g}</div>${g === 1 ? 'grind o slide' : 'grind e slide'}</div><div><div class="go">${gg}</div>${gg === 1 ? 'giorno' : 'giorni'}</div></div></div>${top3.length ? `<h2 class="st" style="margin:24px 0 4px">I più difficili</h2>${top3.map((k) => rigaK(k, `+${punti(k)} punti`)).join('')}` : ''}${stk.length ? `<h2 class="st" style="margin:24px 0 8px">Sticker presi con lei</h2><div class="album">${stk.map((k) => `<div style="display:flex;justify-content:center">${sk(k, 76)}</div>`).join('')}</div>` : ''}<button class="b" data-a="primadopo" data-k="${m.id}" style="width:100%;margin-top:22px">Cartolina prima e dopo</button>` };
};
/* ---------- crew ---------- */
// Per ora gli amici sono finti e nascono qui, sempre uguali. Quelli veri arriveranno con il database online.
let am = {}, per = 's', bo = null; const rispetto = new Set();
const lunedi = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; };
function periodo(p) {
  const da = lunedi(); let a = new Date(da); if (p === 's') a.setDate(a.getDate() + 7); else { da.setTime(Date.now()); da.setHours(0, 0, 0, 0); da.setDate(1); a = new Date(da); a.setMonth(a.getMonth() + 1); }
  return { p, id: p + giorno(da), da: +da, a: +a, gg: Math.ceil((a - Date.now()) / 864e5) };
}
const crew = () => S.crew ||= { n: 'La mia crew', presi: [], duelli: [], pari: Math.max(12, Math.round(conti().pt * .97)), ob: { s: { g: null, io: null }, m: { g: null, io: null } } };
const duelli = () => O.u ? O.duelli : crew().duelli, nomeCrew = () => O.crew ? O.crew.nome : crew().n, chi = (id) => amici().find((m) => m.id === id);
const oraDi = () => Math.floor(Date.now() / 36e5);
function amici() {
  if (O.u) return O.amici; if (!PROVA) return []; const h = oraDi(); if (am.h === h) return am.v; const L0 = +lunedi(), adesso = Date.now();
  am = { h, v: FINTI.map((f, fi) => {
    const R = (x) => sorte(f.n + x), sa = new Set(['roll']), dopo = [], L = [];
    const ordine = NODI.filter((n) => n.v ? n.g - 12 <= (f.pari ? (inRampa() ? 3 : -1) : f.v ?? -1) && R('c' + n.ks[0]) < .7 : (n.combo ? n.g - 5 <= f.combo : n.g <= f.g) && (n.g < 1 || R('c' + n.ks[0]) < (f.w.includes(n.w[n.w.length - 1]) ? .95 : .5))).map((n) => ({ n, o: (n.v ? (n.g - 12) * 1.1 : n.combo ? 2.2 + (n.g - 6) * .8 : n.g) + R('o' + n.ks[0]) * .7 })).sort((a, b) => a.o - b.o);
    const metti = (k) => { const p = pz(k); L.push(k); sa.add(p.i); if (p.i === 'fs180') sa.add('bs180'); if (p.g) sa.add(p.g); };
    for (const { n } of ordine) { const k = n.ks[n.ks.length > 1 && R('l' + n.ks[0]) > .6 ? 1 : 0], p = pz(k); if (n.v ? manca(k, L).length : n.combo && ![p.i, p.g, p.o].every((x) => sa.has(x))) dopo.push(k); else metti(k); }
    for (const k of dopo) { const p = pz(k); if (RAMPA[k] ? !manca(k, L).length : [p.i, p.g, p.o].every((x) => sa.has(x))) metti(k); }
    if (f.pari) { let pt = 0, n = 0; while (n < L.length - 1 && (pt += punti(L[n])) <= crew().pari) n++; L.length = Math.max(2, n + 1); }
    const prossimo = L.pop(), F = {}, giorni = new Set(); let i = L.length - 1;
    for (let w = 0; i >= 0 && w < 80; w++) { // dalla settimana di adesso all'indietro
      const da = L0 - w * 6048e5, passati = w ? 7 : Math.min(7, (adesso - da) / 864e5), quanti = w ? Math.max(1, f.r + Math.round(R('q' + w) * 2 - 1)) : f.ora;
      const ts = Array.from({ length: quanti }, (_, j) => { let t = da + Math.floor(R(`g${w}-${j}`) * Math.ceil(passati)) * 864e5 + (14 + R(`h${w}-${j}`) * 7) * 36e5; if (t > adesso) t = Math.max(da + 6e4, adesso - (1 + R('p' + j) * 9) * 36e5); return Math.min(t, adesso); }).sort((a, b) => b - a);
      for (const t of ts) { if (i < 0) break; F[L[i--]] = Math.round(t); giorni.add(giorno(t)); } if (w && R('x' + w) > .4) giorni.add(giorno(da + 5 * 864e5 + 6e7));
    }
    const m = { id: f.n.toLowerCase(), n: f.n, c: f.c, F, giorni, prossimo, ob: f.ob }; Object.assign(m, statoDi(F));
    m.t = { ...okPezzi({}, f.t), tav: f.sk.map((k, j) => ({ k, x: j % 2 ? .7 : .3, y: .55 + j * (2.7 / Math.max(1, f.sk.length - 1)), g: Math.round(R('s' + j) * 40 - 20), z: .4 })), u: usuraDi(F, m.lv) }; return m;
  }) }; return am.v;
}
function statoDi(F) { let pt = 0, co = 0, best = null; for (const k in F) { pt += punti(k); if (combo(k)) { co++; if (!best || punti(k) > punti(best)) best = k; } } return { pt, lv: livello(pt), tot: Object.keys(F).length, combo: co, best }; }
function usuraDi(F, lv) { const g = Object.keys(F).map(gDi), u = {}; for (const z in ZONE) { const n = g.filter((q) => ZONE[z][0].includes(q)).length; u[z] = n ? ZONE[z][1].filter((q) => n + (lv - 1) / 4 >= q).length : 0; } u.ruote = G_RUOTE.filter((q) => g.length >= q).length; return u; }
function io() { const d = new Set(S.diario.map((q) => giorno(q.t))); for (const k in S.fatti) d.add(giorno(S.fatti[k])); for (const k in S.prove) (S.prove[k][2] || []).forEach((q) => d.add(q)); const x = conti(); return { id: 'io', n: 'Tu', c: '#F2762B', F: S.fatti, giorni: d, lv: x.lv, pt: x.pt, tot: x.tot, combo: x.combo, t: attuale() }; }
const tutti = () => [io(), ...amici()];
/* obiettivi: si misurano da soli sui trick chiusi */
const misura = (m, t, da, a) => t === 'giorni' ? [...m.giorni].filter((g) => { const x = +new Date(g + 'T12:00'); return x >= da && x < a; }).length : Object.keys(m.F).reduce((n, k) => m.F[k] >= da && m.F[k] < a ? n + (t === 'punti' ? punti(k) : t === 'combo' ? +(combo(k)) : 1) : n, 0);
const MINIMO = { trick: 2, combo: 1, giorni: 2, punti: 50 };
const ritmo = (m, t, p) => { const q = periodo(p).da, w = [1, 2, 3, 4].map((i) => misura(m, t, q - i * 6048e5, q - (i - 1) * 6048e5)).sort((x, y) => x - y), n = (w[1] + w[2]) / 2; return Math.max(MINIMO[t], n) * (p === 's' ? 1 : 4); }; // la settimana tipo dell'ultimo mese
function taglie(ms, t, p, fatti_ = 0) { // tre misure: facile, giusta, tosta
  const b = ms.reduce((a, m) => a + ritmo(m, t, p), 0), st = t === 'punti' ? (ms.length > 1 ? 50 : 10) : ms.length > 1 && b > 12 ? 5 : 1, max = t === 'giorni' ? (p === 's' ? 7 : 28) * ms.length : Infinity, out = [];
  [.85, 1.2, 1.6].forEach((x, i) => { out.push(Math.min(max - (2 - i) * st, Math.max(Math.ceil(b * x / st) * st, (out[i - 1] || 0) + st, (Math.floor(fatti_ / st) + 1 + i) * st))); }); return out;
}
const PREMI = { s: [20, 40, 70], m: [60, 120, 200] };
const valeOb = (o) => PREMI[o.id[0]][o.q];
function obiettivo(p, chi) { // quello di adesso; a periodo nuovo riparte con lo stesso tipo
  const q = periodo(p), c = chi === 'g' && O.crew ? O.crew : crew(), v = c.ob[p][chi], quanti = chi === 'g' && O.crew ? tutti().length : 0; if (v?.id === q.id && (!v.a || v.a === quanti)) return v; // quello calcolato da solo segue la crew che cresce
   const g = chi === 'g', ms = g ? tutti() : [io()]; let t = v?.t && v.t !== 'k' ? v.t : g ? (p === 's' ? 'trick' : 'combo') : p === 's' ? 'giorni' : 'trick', z = v ? v.q : 1;
  if (chi === 'g' && O.crew) setTimeout(salvaObCrew, 0);
  return c.ob[p][chi] = { id: q.id, t, n: taglie(ms, t, p, ms.reduce((a, m) => a + misura(m, t, q.da, q.a), 0))[z], q: z, ...(quanti ? { a: quanti } : {}) };
}
const fattoOb = (m, o) => { const p = periodo(o.id[0]); return o.t === 'k' ? +(m.F[o.k] !== undefined) : misura(m, o.t, p.da, p.a); };
const testoOb = (o) => o.t === 'k' ? `Chiudi ${nome(o.k).toLowerCase()}` : TIPI[o.t][1](o.n);
function obAmico(m, p) { if (m.vero) { const o = m.ob[p], id = periodo(p).id; return o && o.id === id ? o : { id, t: 'trick', q: 1, n: taglie([m], 'trick', p)[1] }; } const [t, q] = m.ob[p === 's' ? 0 : 1], id = periodo(p).id; return t === 'k' ? { id, t, q: 1, n: 1, k: q ? Object.keys(m.F).sort((a, b) => m.F[b] - m.F[a])[0] : m.prossimo } : { id, t, q, n: taglie([m], t, p)[q] }; }
function obiettiviFatti() { // i tuoi valgono punti veri; quelli di gruppo no, finché gli amici sono finti
  const c = crew(); for (const p of ['s', 'm']) { const o = obiettivo(p, 'io'); if (c.presi.includes(o.id) || fattoOb(io(), o) < o.n) continue; c.presi.push(o.id); S.extra += valeOb(o); setTimeout(avviso, 2700, `Obiettivo centrato: +${valeOb(o)} punti`); }
  if (O.crew && O.amici.length) for (const p of ['s', 'm']) { const o = obiettivo(p, 'g'), id = 'g' + o.id + O.crew.id.slice(0, 8); if (c.presi.includes(id) || quota(o).n < o.n) continue; c.presi.push(id); S.extra += valeOb(o); setTimeout(avviso, 2700, `Obiettivo di crew centrato: +${valeOb(o)} punti`); }
}
const iniz = (m) => esc((m.id === 'io' ? S.nome || 'T' : m.n)[0].toUpperCase());
const faccia = (m, z = 40) => `<span class="faccia" style="--c:${m.c};width:${z}px;height:${z}px;font-size:${Math.round(z * .46)}px" aria-hidden="true">${iniz(m)}</span>`;
const quantoFa = (t) => { const h = Math.floor((Date.now() - t) / 36e5); return h < 1 ? 'poco fa' : h < 24 ? `${h} ${h === 1 ? 'ora' : 'ore'} fa` : h < 48 ? 'ieri' : `${Math.floor(h / 24)} giorni fa`; };
const scade = (q) => q.gg <= 1 ? 'Ultimo giorno' : `Mancano ${q.gg} giorni`;
const STANGHE = ['M12 6L10 38', 'M27 5L26 39', 'M42 7L41 37', 'M57 5L57 39', 'M3 33L68 10'];
// stanghette a gruppi di cinque: accese quelle fatte, spente quelle che mancano
const stanghette = (n, tot = n) => `<span class="segni" role="img" aria-label="${n} su ${tot}">${Array.from({ length: Math.ceil(tot / 5) }, (_, g) => `<svg viewBox="0 0 72 44">${STANGHE.slice(0, tot - g * 5).map((d, i) => `<path d="${d}" ${g * 5 + i < n ? 'class="si"' : ''}/>`).join('')}</svg>`).join('')}</span>`;
const spruzzo = (p) => `<span class="spruzzo"><i style="width:${Math.max(0, Math.min(100, p))}%"><u class="spra"></u></i></span>`;
// il manifesto a strisce diagonali: una per ogni [colore, contenuto, spenta]
const strisce = (l) => l.map(([c, h, no], i) => { const N = l.length, x = (k) => k * 100 / N, a = i ? x(i) + 7.4 : 0, b = i < N - 1 ? x(i + 1) + 6.6 : 100, d = i ? x(i) - 6.6 : 0, e = i < N - 1 ? x(i + 1) - 7.4 : 100; return `<div class="mezzo ${no ? 'spento' : ''}" style="--c:${c};clip-path:polygon(${a}% 0,${b}% 0,${e}% 100%,${d}% 100%)"><i class="spra"></i><span class="inS" style="left:${x(i + .5)}%">${h}</span></div>`; }).join('');
// manifesto di un trick: il disegno sul colore del suo mondo, i punti in grande. Le combo hanno una striscia per pezzo
const COL = { F: '#F2762B', R: '#6C97FF', B: '#FF7D93', M: '#35BE9B', V: '#B98CFF', S: '#F2BD2C' };
const ringK = (k, alto, cl = '') => { const ic = icone(k), c = COL[mondo(k)], altri = ['#F2BD2C', '#F2762B', '#6C97FF', '#35BE9B'].filter((x) => x !== c), W = mondo(k) === 'S' ? 'Speciale' : MONDI[mondo(k)]; return `<div class="ring ${alto ? '' : 'basso'} ${cl}">${ic.length > 1 ? strisce(ic.map((x, i) => [i ? altri[i - 1] : c, th(x, alto ? 104 : 88)])) : strisce([[c, th(ic[0], alto ? 146 : 118)], ['#322f33', `<b class="vs go">+${punti(k)}</b><small class="puntiR">punti</small>`]])}<strong class="chi sx st">${W}</strong>${ic.length > 1 ? `<strong class="chi dx st">+${punti(k)}<small>punti</small></strong>` : ''}</div>`; };
const manifK = (k, { nastro = '', info = '', sotto = '' } = {}) => `<section class="manif">${nastro ? `<span class="nastro">${nastro}</span>` : ''}${ringK(k)}<div class="testoK"><h2 class="st">${nome(k)}</h2>${info}</div>${sotto ? `<div class="azioni">${sotto}</div>` : ''}</section>`;
const rigaK = (k, d, segno_ = sv(DX, 22)) => `<a class="manif rigaK" href="#t-${k}" style="--c:${COL[mondo(k)]}"><span class="figu"><i class="spra"></i>${th(icone(k)[icone(k).length > 1 ? 1 : 0], 62)}</span><span class="cosaH"><strong class="st">${nome(k)}</strong><small>${d}</small></span>${segno_}</a>`;
const mondiH = (x) => `<div class="ring mondiN">${strisce('FRBMV'.split('').map((w) => [COL[w], `<span><b class="go">${x.w[w]}</b>${MONDI[w]}</span>`, !x.w[w]]))}</div>`;
// scheda di uno skater, tu compreso: la tavola da una parte, i numeri dall'altra
const schedaS = (m, n, { nastro = '', sotto = '', dentro_ = '' } = {}) => `<section class="manif scheda" style="--c:${m.c}">${nastro ? `<span class="nastro">${nastro}</span>` : ''}<div class="ring"><div class="mezzo"><i class="spra"></i>${tavola(84, false, () => m.t)}</div><strong class="chi sx st ${n.length > 9 ? 'lungo' : ''}">${n}<small>Livello ${m.lv}</small></strong><div class="numeri">${[[m.tot, 'trick chiusi'], [m.combo, 'combo'], [m.giorni.size, 'giorni in skate']].map(([a, b]) => `<span><b class="go">${a}</b>${b}</span>`).join('')}</div></div>${dentro_}${sotto ? `<div class="azioni">${sotto}</div>` : ''}</section>`;
// la foto di gruppo: ognuno con la sua tavola, grigio chi non ha ancora fatto niente
const gruppo = (v) => { const l = v.slice(0, 8), w = Math.round(Math.min(58, 270 / l.length)); return strisce(l.map(([m, x]) => [m.c, tavola(w, false, () => m.t), !x])); };
const vernice = (v, n) => { const f = v.reduce((a, [, x]) => a + x, 0); return `<div class="vernice" aria-hidden="true">${v.filter(([, x]) => x).map(([m, x]) => `<i style="background-color:${m.c};flex:${x} 0 0"><u class="spra"></u></i>`).join('')}${f < n ? `<i style="flex:${n - f} 0 0"></i>` : ''}</div>`; };
const quota = (o) => { const q = periodo(o.id[0]), v = tutti().map((m) => [m, misura(m, o.t, q.da, q.a)]).sort((a, b) => b[1] - a[1]); return { q, v, n: v.reduce((a, [, x]) => a + x, 0) }; };
// una sfida che aspetta risposta si vede già in Home
function invitoSfida() { if (!O.u) return ''; const d = O.duelli.find((q) => q.stato === 'attesa' && !q.mia && !esito(q) && chi(q.chi)); return d ? `<a class="card invS riga tra" href="#crew" data-a="versosfide"><span><strong class="st">${chi(d.chi).n} ti sfida!</strong><br>${nome(d.mio)}</span>${sv(DX)}</a>` : ''; }
function invitoCrew() { if (!amici().length) return ''; const o = obiettivo('s', 'g'), { v, n, q } = quota(o); return `<a class="manif casa_" href="#crew"><span class="nastro">${scade(q)}</span><div class="ring basso">${gruppo(v)}<span class="vs go">${n}</span><strong class="chi sx st">${esc(nomeCrew())}<small>${n} su ${o.n} ${TIPI[o.t][2]}</small></strong></div>${vernice(v, o.n)}<p class="sfidaC"><strong>Obiettivo della settimana:</strong> ${PATTO[o.t][0](o.n).toLowerCase()} entro domenica.</p>${duelli().filter((d) => !esito(d) && d.stato !== 'attesa' && chi(d.chi)).slice(0, 2).map((d) => `<p class="sfidaC"><strong>Sfida con ${chi(d.chi).n}:</strong> ${nome(d.mio).toLowerCase()}</p>`).join('')}</a>`; }
const perBtn = () => `<div class="fasce sottili" role="group" aria-label="Periodo">${[['s', 'Settimana'], ['m', 'Mese']].map(([k, t]) => `<button data-a="per" data-k="${k}" aria-pressed="${per === k}">${t}</button>`).join('')}</div>`;
const quantoOb = (o, x) => o.t === 'k' ? `<span class="quanto"><b>${x ? 'Chiuso' : 'Ci sta provando'}</b></span>` : `<span class="quanto">${o.n <= 10 ? stanghette(x, o.n) : spruzzo(x / o.n * 100)}<b>${x} su ${o.n}</b></span>`;
const mioOb = () => { const o = obiettivo(per, 'io'), n = Math.min(o.n, fattoOb(io(), o)), ok = n >= o.n; return `<section class="manif mio" style="--c:#F2762B"><span class="nastro">${ok ? `Hai vinto ${valeOb(o)} punti` : `Se ce la fai: +${valeOb(o)} punti`}</span><div class="ring"><div class="mezzo"><i class="spra"></i>${tavola(58, false)}</div><strong class="chi sx st">Tu<small>Livello ${conti().lv}</small></strong><div class="scopo"><span class="st">${testoOb(o)}</span>${o.t === 'k' && !ok ? '' : quantoOb(o, n)}</div>${ok ? '<span class="timbro bene">Centrato</span>' : ''}</div>${ok ? '' : `<div class="azioni"><button class="b c" data-a="cambiaob" data-k="io">Cambia</button>${o.t === 'k' ? `<a class="b fuoco" href="#t-${o.k}">Provalo</a>` : ''}</div>`}</section>`; };
const locandina = ({ m, o, x, ok }) => `<a class="manif locan" href="#s-${m.id}" style="--c:${m.c}"><div class="ring"><div class="mezzo"><i class="spra"></i>${tavola(46, false, () => m.t)}</div><strong class="chi sx st ${m.n.length > 9 ? 'lungo' : ''}">${m.n}<small>Livello ${m.lv}</small></strong>${ok ? '<span class="timbro bene">Fatto</span>' : ''}</div><div class="sottoM"><span class="st">${testoOb(o)}</span>${quantoOb(o, x)}</div></a>`;
const dalAl = (q) => { const f = (t) => new Date(t).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }); return `Da ${f(q.da)} a ${f(q.a - 36e5)}, compresi.`; };
const APERTI = new Set(); const altriB = (id, n) => APERTI.has(id) ? `<button class="lk altriB" data-a="aprialtri" data-k="${id}">Mostra meno</button>` : `<button class="b o altriB" data-a="aprialtri" data-k="${id}">Vedi tutti (${n})</button>`;
function muraleH(g, { q, v, n }, vera) { // l'obiettivo di tutti: la foto di gruppo con il conto in mezzo, poi le regole per esteso
  const ok = n >= g.n, no = g.n - n, pari = no % v.length === 0 ? no / v.length : 0, pochi = g.t !== 'punti' && v[0][1] <= 15, mx = Math.max(1, v[0][1]);
  return `<section class="manif"><span class="nastro">${ok ? 'Missione compiuta' : scade(q)}</span><div class="ring">${gruppo(v)}<span class="vs go ${n > 999 ? 'mille' : ''}">${n}</span><strong class="chi sx st">Fatti finora</strong><strong class="chi dx st">su ${g.n}<small>${TIPI[g.t][2]}</small></strong>${ok ? '<span class="timbro bene">Centrato</span>' : ''}</div>${vernice(v, g.n)}
<div class="patto"><h3 class="st">${PATTO[g.t][0](g.n)}</h3><p class="premioC">Entro ${g.id[0] === 's' ? 'domenica' : 'fine mese'}. Se ce la fate, ${valeOb(g)} punti a testa.</p><details class="regole"><summary>Che cosa conta?</summary><dl><dt>Che cosa conta</dt><dd>${PATTO[g.t][1]}</dd><dt>Quando</dt><dd>${dalAl(q)}</dd><dt>Che cosa vincete</dt><dd>${valeOb(g)} punti a ciascuno, per salire di livello.${vera ? '' : ' Con gli skater finti il premio non si prende.'}</dd></dl></details></div>
<p class="frase">${ok ? 'Ce l’avete fatta. Rispetto a tutti!' : n ? `Siete a ${n}. ${no === 1 ? 'Ne manca 1' : `Ne mancano ${no}`}${pari ? `: ${pari === 1 ? 'uno' : pari} a testa` : ''}.` : 'Siete ancora a zero. Chi inizia?'}</p>
<h3 class="st chiQ">Quanto ha fatto ognuno</h3><ol class="classifica">${v.map(([m, x], i) => i > 2 && m.id !== 'io' && v.length > 4 && !APERTI.has('cl') ? '' : `<li class="${m.id === 'io' ? 'io' : ''} ${x ? '' : 'fermo'}" style="--c:${m.c}"><span class="go">${i + 1}</span><strong class="st">${m.n}</strong>${!x ? '<small>Ancora niente</small>' : pochi ? stanghette(x) : spruzzo(x / mx * 100)}<b class="go">${x}</b></li>`).join('')}</ol>${v.length > 4 ? altriB('cl', v.length) : ''}${ok ? '' : '<div class="azioni"><button class="b" data-a="cambiaob" data-k="g">Cambia l’obiettivo della crew</button></div>'}</section>`;
}
let vistaC = 'ob';
V.crew = () => {
  if (O.u && !O.crew) return senzaCrew(); const c = crew(), vera = !!O.crew, A_ = amici(), T = tutti(), testa = `<div class="riga" style="gap:12px">${sk('teschio', 74)}<div style="flex:1"><h1 class="go" style="font-size:46px;overflow-wrap:anywhere">${esc(nomeCrew())}</h1><span style="font-size:15px">${A_.length ? `${T.length} skater` : 'Solo tu, per ora'}</span></div></div>${spotCrew()}`;
  if (vera && !A_.length) return { c: 'grip', h: `${testa}<div style="height:14px"></div>${invitoH()}<h2 class="st" style="margin:22px 0 8px">I tuoi obiettivi</h2>${perBtn()}<div style="height:12px"></div>${mioOb()}${esciH()}` };
  if (!A_.length) return { c: 'grip', h: `${testa}<p style="margin:14px 0">Con una crew vi date un obiettivo insieme, vi sfidate e segnate i vostri spot.</p>${portaAmici()}<h2 class="st">Il tuo obiettivo</h2>${perBtn()}<div style="height:12px"></div>${mioOb()}` };
  const g = obiettivo(per, 'g');
  const fine = A_.map((m) => { const o = obAmico(m, per), x = Math.min(o.n, fattoOb(m, o)); return { m, o, x, ok: x >= o.n }; }), centrati = fine.filter((f) => f.ok).length + (fattoOb(io(), obiettivo(per, 'io')) >= obiettivo(per, 'io').n);
  const news = A_.flatMap((m) => Object.keys(m.F).map((k) => [m, k, m.F[k]])).sort((a, b) => b[2] - a[2]).slice(0, 6);
  if (duelliFatti()) salva();
  const attesa = novita.crew(), schede = `<div class="fasce sottili schedeC" role="group" aria-label="Che cosa vedi">${[['ob', 'Obiettivi'], ['sfide', 'Sfide'], ['skater', 'Skater']].map(([k, t]) => `<button data-a="crewv" data-k="${k}" aria-pressed="${vistaC === k}"${k === 'sfide' && attesa ? ' aria-label="Sfide, una ti aspetta"' : ''}>${t}${k === 'sfide' && attesa ? '<b class="punto"></b>' : ''}</button>`).join('')}</div>`;
  const corpo = vistaC === 'sfide' ? sfideH() : vistaC === 'skater' ? `<div class="appese">${T.map((m) => `<a href="${m.id === 'io' ? '#tavola' : '#s-' + m.id}" aria-label="${m.n}, livello ${m.lv}">${tavola(62, false, () => m.t)}<strong>${m.n}</strong><span>Livello ${m.lv}</span></a>`).join('')}</div><div class="sfideT"><h2 class="go">Ultimi chiusi</h2></div><p class="motto">Tocca la mano per dare rispetto.</p><ul class="news">${news.map(([m, k, t]) => { const id = m.id + '|' + k, su = O.u ? O.rispetti.some((q) => q.mio && q.a === m.id && q.k === k) : rispetto.has(id); return `<li class="manif" style="--c:${m.c}"><a href="#t-${k}"><span class="figu"><i class="spra"></i>${th(icone(k)[icone(k).length > 1 ? 1 : 0], 72)}</span><span class="cosaH"><span class="nomeH st">${m.n}</span><strong class="st">${nome(k)}</strong><small>${quantoFa(t)}</small></span></a><button data-a="rispetto" data-k="${id}" aria-pressed="${su}" aria-label="Rispetto a ${m.n}">${sk('mano', 44)}</button></li>`; }).join('')}</ul><label for="nomecrew" style="font-weight:700;display:block;margin:22px 0 6px">Nome della crew</label><input id="nomecrew" class="campo" maxlength="18" value="${esc(nomeCrew())}" autocomplete="off">${vera ? `<div style="height:20px"></div>${invitoH()}${esciH()}` : ''}` : `<div class="sfideT"><h2 class="go">Obiettivo della crew</h2></div><p class="motto">Si sommano i risultati di tutti.</p><div style="margin:10px 0 0">${perBtn()}</div>${muraleH(g, quota(g), vera)}
<div class="sfideT"><h2 class="go">Obiettivi personali</h2></div><p class="motto">Ognuno ha il suo. Finora ${centrati === 1 ? 'l’ha raggiunto 1 skater' : `l’hanno raggiunto ${centrati} skater`} su ${T.length}.</p>${mioOb()}<div class="locandine">${(fine.length > 4 && !APERTI.has('lo') ? fine.slice(0, 2) : fine).map(locandina).join('')}</div>${fine.length > 4 ? altriB('lo', fine.length) : ''}`;
  return { c: 'grip', h: `${testa}${vera ? '' : portaAmici()}${schede}${corpo}` };
};
/* sfide a due: vince chi chiude per primo */
const doveE = (k) => { const t = sulCosa(k); return t ? cap(t) + ', ' : 'A terra, '; }, conDove = (k) => { const w = mondo(k); return nome(k) + (w === 'R' || w === 'B' ? `<br>${sulCosa(k)}` : ''); };
let bd = null; const SETTE = 7 * 864e5;
const stessoLivello = (m) => Math.abs(m.lv - conti().lv) <= Math.max(1, Math.round(conti().lv * .12));
function provabili(F) { const q = quelloCheSai(F), h = new Set(F); const ra = inRampa(F); return NODI.filter((n) => !n.ks.some((k) => h.has(k))).map((n) => n.ks[0]).filter((k) => RAMPA[k] ? ra && adatto(k, F) : combo(k) ? forza(k) <= q.mano + 3 && !manca(k, F).length : forza(k) <= Math.max(3, q.solo + 2)).map((k, i) => [k, Math.abs(forza(k) - (RAMPA[k] ? q.rampa + .8 : combo(k) ? q.mano + 1 : q.solo + .5)) + i * .001]).sort((a, b) => a[1] - b[1]).map(([k]) => k); }
const mieiTrick = () => Object.keys(S.fatti), occupati = () => duelli().filter((d) => !esito(d)).map((d) => d.mio);
function mazzo(m) { const o = occupati(), io_ = provabili(mieiTrick()).filter((k) => !o.includes(k)), F = Object.keys(m.F), suoi = provabili(F), h = new Set(suoi); return { stesso: stessoLivello(m) ? io_.filter((k) => h.has(k)).slice(0, 5) : [], miei: io_.slice(0, 5), suoi: suoi.slice(0, 6) }; }
// lo skater finto ci mette qualche giorno, e una volta su quattro non ce la fa
const suoArrivo = (d) => { const x = sorte(d.chi + d.t); return x > .75 ? Infinity : d.t + (1 + x * 7) * 864e5; };
function esito(d) { if (d.id) return d.stato === 'rifiutata' ? 'no' : d.tm && (!d.ts || d.tm <= d.ts) ? 'vinta' : d.ts ? 'persa' : d.stato === 'aperta' && Date.now() > d.fine ? 'pari' : ''; if (d.e) return d.e; const mio = S.fatti[d.mio] >= d.t ? S.fatti[d.mio] : Infinity, suo = suoArrivo(d), fine = d.t + SETTE; if (mio <= Math.min(suo, fine)) return 'vinta'; if (suo <= Math.min(Date.now(), fine)) return 'persa'; return Date.now() > fine ? 'pari' : ''; }
function duelliFatti() { if (O.u) { chiudiDuelli(); return 0; } let n = 0; for (const d of crew().duelli) if (!d.e) { const e = esito(d); if (e) { d.e = e; n++; const f = FINTI.find((q) => q.n.toLowerCase() === d.chi); setTimeout(avviso, 2700, e === 'vinta' ? `Sfida vinta contro ${f.n}!` : e === 'persa' ? `${f.n} ha chiuso per primo` : `Sfida con ${f.n}: nessuno dei due`); } } return n; }
const tacche = (n) => `<svg class="tacche" viewBox="0 0 84 44" role="img" aria-label="${n} su 5">${STANGHE.map((d, i) => `<path d="${d}" ${i < n ? 'class="si"' : ''}/>`).join('')}</svg>`; // come con il gessetto: quattro righe e una di traverso
const IO_ = () => ({ ...io(), n: 'Tu', c: '#F2762B' });
// il manifesto della sfida: le due tavole una contro l'altra, sotto i trick
function manifesto(m, { mio, suo, pm, ps, nastro = '', timbro = '', perde = '', sotto = '' }) {
  const Io = IO_(), lato = (p, c) => `<div class="mezzo ${c} ${perde === c ? 'spento' : ''}" style="--c:${p.c}"><i class="spra"></i>${tavola(58, false, () => p.t)}</div>`;
  const pezzo = (p, k, n, c) => `<div class="${perde === c ? 'spento' : ''}" style="--c:${p.c}">${k ? `${th(icone(k)[icone(k).length > 1 ? 1 : 0], 58)}<span class="qk">${conDove(k)}</span>${n == null ? '' : tacche(n)}` : ''}</div>`;
  return `<section class="manif">${nastro ? `<span class="nastro">${nastro}</span>` : ''}<div class="ring">${lato(Io, 'sx')}${lato(m, 'dx')}<span class="vs go" aria-hidden="true">VS</span><strong class="chi sx st">Tu<small>Livello ${Io.lv}</small></strong><strong class="chi dx st ${m.n.length > 9 ? 'lungo' : ''}">${m.n}<small>Livello ${m.lv}</small></strong>${timbro ? `<span class="timbro ${perde === 'dx' ? 'bene' : ''}">${timbro}</span>` : ''}</div>${mio || suo ? `<div class="trick2">${pezzo(Io, mio, pm, 'sx')}${pezzo(m, suo, ps, 'dx')}</div>` : ''}${sotto ? `<div class="azioni">${sotto}</div>` : ''}</section>`;
}
function duelloH(d) {
  const m = chi(d.chi); if (!m) return ''; const e = esito(d), a = d.id ? 0 : suoArrivo(d), suo = e === 'persa' || d.ts ? 5 : d.id ? Math.min(4, m.pr[d.suo] || 0) : Math.min(4, Math.floor((Date.now() - d.t) / ((a === Infinity ? 9 * 864e5 : a - d.t) / 5))), mio = fatto(d.mio) && S.fatti[d.mio] >= d.t ? 5 : Math.min(5, S.prove[d.mio]?.[0] || 0), gg = Math.max(1, Math.ceil(((d.fine || d.t + SETTE) - Date.now()) / 864e5)), k = { mio: d.mio, suo: d.suo };
  if (d.stato === 'attesa') return manifesto(m, { ...k, nastro: d.mia ? `Tocca a ${m.n} accettare` : `${m.n} ti sfida!`, sotto: d.mia ? '' : `<button class="b c" data-a="risposta" data-k="${d.id}" data-d="">Passo</button><button class="b fuoco" data-a="risposta" data-k="${d.id}" data-d="1">Ci sto</button>` });
  if (e) return manifesto(m, { ...k, pm: mio, ps: suo, timbro: { vinta: 'Vinta', persa: 'Persa', pari: 'Pari' }[e], perde: { vinta: 'dx', persa: 'sx', pari: '' }[e] });
  return manifesto(m, { ...k, pm: mio, ps: suo, nastro: gg === 1 ? 'Ultimo giorno!' : `Ancora ${gg} giorni`, sotto: `<span class="punteggio">${mio > suo ? 'Sei avanti tu' : suo > mio ? `È avanti ${m.n}` : 'Siete pari'}</span><a class="b fuoco" href="#t-${d.mio}">Provalo</a>` });
}
function proposta() { // Samir ti sfida, una volta a settimana
  if (O.u) return null;
  const m = amici().find((q) => q.id === 'samir'), da = periodo('s').da; if (!m || crew().duelli.some((d) => d.chi === 'samir' && (d.t >= da || !d.e))) return null; const z = mazzo(m), pick = (l, x) => l.length ? l[Math.floor(sorte(da + x) * l.length)] : null, st = pick(z.stesso, 'st'), mio = st || pick(z.miei, 'mio'), suo = st || pick(z.suoi, 'suo'); return mio && suo ? { m, mio, suo } : null;
}
function sfideH() {
  const D = duelli().filter((d) => esito(d) !== 'no'), ap = D.filter((d) => !esito(d)), chiusi = D.filter((d) => esito(d)), da = Date.now() - SETTE, v = chiusi.filter((d) => esito(d) === 'vinta').length, p = chiusi.filter((d) => esito(d) === 'persa').length, pr = proposta();
  const vuoto = !ap.length && !pr, rivale = vuoto && (amici().find(stessoLivello) || amici()[0]);
  return `<div class="sfideT"><h2 class="go">Uno contro uno</h2>${chiusi.length ? `<div class="tabellone"><span><b>${v}</b>${v === 1 ? 'vinta' : 'vinte'}</span><span><b>${p}</b>${p === 1 ? 'persa' : 'perse'}</span></div>` : ''}</div><p class="motto">Un trick a testa, 7 giorni di tempo. Vince chi per primo riesce 5 volte nel suo.</p>${ap.map(duelloH).join('')}${pr ? manifesto(pr.m, { mio: pr.mio, suo: pr.suo, nastro: `${pr.m.n} ti sfida!`, sotto: '<button class="b fuoco" data-a="accetta">Ci sto</button>' }) : ''}${rivale ? manifesto(rivale, { nastro: 'Nessuna sfida aperta', sotto: `<button class="b fuoco" data-a="nuovoduello" data-k="${rivale.id}">Sfida ${rivale.n}</button>` }) : ''}${chiusi.filter((d) => d.t + SETTE > da).slice(-2).reverse().map(duelloH).join('')}<a class="b c" href="#duello" data-a="nuovoduello">Scegli chi sfidare</a>`;
}
V.duello = () => {
  const A_ = amici(); if (!A_.length) return V.crew(); if (!bd || !A_.some((m) => m.id === bd.chi)) bd = { chi: (A_.find(stessoLivello) || A_[0]).id };
  const m = A_.find((q) => q.id === bd.chi), z = mazzo(m), pari = stessoLivello(m), gia = duelli().some((d) => d.chi === m.id && !esito(d)); if (!z.stesso.length) bd.modo = 'ognuno'; else bd.modo ||= 'stesso';
  const l = bd.modo === 'stesso' ? z.stesso : z.miei; if (!l.includes(bd.mio)) bd.mio = l[0]; if (bd.modo === 'stesso') bd.suo = bd.mio; else if (!z.suoi.includes(bd.suo)) bd.suo = z.suoi[0];
  const pronta_ = !gia && bd.mio && bd.suo;
  return { c: 'grip', nav: 'crew', h: `${ind('crew', 'Crew')}<h1 class="go" style="margin:6px 0 4px;font-size:48px">Uno contro uno</h1><div class="rivali" role="group" aria-label="Chi sfidi">${A_.map((q) => `<button data-a="dchi" data-k="${q.id}" class="${q.id === m.id ? 'qui' : ''}" aria-pressed="${q.id === m.id}">${tavola(44, false, () => q.t)}<strong>${q.n}</strong><span>Liv. ${q.lv}</span></button>`).join('')}</div>${manifesto(m, { mio: bd.mio, suo: bd.suo, nastro: gia ? 'Sfida già aperta' : pari ? 'Stesso livello' : 'Ognuno alla sua altezza', sotto: pronta_ ? '<button class="b fuoco" data-a="lancia">Lancia la sfida</button>' : '' })}
<p style="margin:14px 0 10px">${pari ? (z.stesso.length ? `Tu e ${m.n} siete allo stesso livello: potete giocarvi lo stesso trick.` : `Siete allo stesso livello, ma adesso non c’è un trick che manca a tutti e due. Uno a testa.`) : `Tu sei al livello ${conti().lv}, ${m.n} al ${m.lv}. Un trick a testa, ognuno alla sua altezza.`}</p>${z.stesso.length ? `<div class="fasce sottili">${[['stesso', 'Stesso trick'], ['ognuno', 'Uno a testa']].map(([k, t]) => `<button data-a="dmodo" data-k="${k}" aria-pressed="${bd.modo === k}">${t}</button>`).join('')}</div>` : ''}
<h2 class="st" style="margin:22px 0 8px">${bd.modo === 'stesso' ? 'Il trick da chiudere' : 'Il tuo trick'}</h2><div class="tipi">${l.map((k) => `<button data-a="dmio" data-k="${k}" aria-pressed="${bd.mio === k}">${th(icone(k)[icone(k).length > 1 ? 1 : 0], 48)}<span><strong>${nome(k)}</strong><br>${doveE(k)}difficoltà ${diff(k)} su 10</span></button>`).join('')}</div>${bd.modo === 'ognuno' && bd.suo && z.suoi.length > 1 ? `<button class="lk" data-a="dsuo">Cambia il trick di ${m.n}</button>` : ''}
<p style="font-size:15px;margin:18px 0 12px">Avete 7 giorni. Vince chi arriva per primo a 5 su 5.${O.u ? ` Si parte quando ${m.n} accetta.` : ' Gli skater finti chiudono da soli dopo qualche giorno.'}</p>${gia ? `<p><strong>Hai già una sfida aperta con ${m.n}.</strong></p>` : pronta_ ? '' : '<p><strong>Non c’è un trick adatto adesso.</strong> Chiudine uno e riprova.</p>'}` };
};
V.skater = (id) => {
  const m = chi(id), K = Object.keys(m.F).sort((a, b) => m.F[b] - m.F[a]), rubo = K.filter((k) => !fatto(k) && adatto(k)).slice(0, 3);
  const riga = (k, d) => rigaK(k, d, fatto(k) ? sv(SPUNTA, 24, 4) : sv(DX, 22));
  return { nav: 'crew', h: `${ind('crew', 'Crew')}<h1 class="go" style="overflow-wrap:anywhere">${m.n}</h1>${schedaS(m, m.n, { dentro_: `<div class="trick2 obS">${['s', 'm'].map((p) => { const o = obAmico(m, p), x = Math.min(o.n, fattoOb(m, o)); return `<div><small>${p === 's' ? 'Questa settimana' : 'Questo mese'}</small><strong class="st">${testoOb(o)}</strong>${quantoOb(o, x)}</div>`; }).join('')}</div>`, sotto: `<button class="b" data-a="nuovoduello" data-k="${m.id}">Sfida ${m.n}</button>` })}${O.crew ? (() => { const l = videoCrew().filter((v) => v.u === m.id); return `<h2 class="st">I video di ${m.n}</h2>${l.length ? filaV(l, true) : `<p>${m.n} non ne ha ancora fatti vedere.</p>`}`; })() : ''}${rubo.length ? `<h2 class="st" style="margin:24px 0 4px">Fatteli insegnare</h2>${rubo.map((k) => riga(k, 'Alla tua altezza')).join('')}` : ''}<h2 class="st" style="margin:24px 0 4px">Ultimi chiusi</h2>${K.slice(0, 5).map((k) => riga(k, quantoFa(m.F[k]))).join('')}${segnalaPersona(m)}${m.vero ? (O.crew?.capo === O.u.id ? `<button class="lk" data-a="espelli" data-k="${m.id}" style="margin-top:16px">Togli dalla crew</button>` : '') : '<p style="font-size:14px;color:var(--gy);margin-top:16px">Skater inventato, solo per la prova.</p>'}` };
};
/* riepilogo della settimana: 0 questa, 1 la scorsa. Lunedì e martedì si guarda quella appena finita */
let qualeS = null; const settDi = (n) => { const d = new Date(+lunedi()), a = new Date(d); d.setDate(d.getDate() - 7 * n); a.setDate(a.getDate() - 7 * n + 7); return { da: +d, a: +a }; }, settOra = () => [1, 2].includes(new Date().getDay()) ? 1 : 0;
const daA = (q) => { const f = (t) => new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }); return `${f(q.da)} – ${f(q.a - 36e5)}`; };
function contaS(n) {
  const q = settDi(n), io_ = io(), M = (m, t) => misura(m, t, q.da, q.a), nuovi = Object.keys(S.fatti).filter((k) => S.fatti[k] >= q.da && S.fatti[k] < q.a).sort((a, b) => forza(b) - forza(a)), vinte = duelli().filter((d) => { const t = d.tm || S.fatti[d.mio] || 0; return t >= q.da && t < q.a && esito(d) === 'vinta'; }).length;
  const crew_ = amici().length ? tutti().map((m) => ({ m, x: M(m, 'trick'), pt: M(m, 'punti') })).sort((a, b) => b.x - a.x || b.pt - a.pt) : [];
  return { q, nuovi, vinte, giorni: M(io_, 'giorni'), punti: M(io_, 'punti'), combo: M(io_, 'combo'), crew: crew_, posto: crew_.findIndex((c) => c.m.id === 'io') + 1 };
}
const plur = (n, a, b) => n === 1 ? a : b;
V.settimana = () => {
  const n = qualeS ?? settOra(), w = contaS(n), t = w.nuovi.length, prima = contaS(n + 1).nuovi.length, d = t - prima, top = w.crew[0], mx = Math.max(1, top?.x || 0), vuota = !t && !w.giorni;
  return { nav: 'home', h: `${ind('home', 'Home')}<h1 class="go" style="margin:6px 0 12px;font-size:50px">La tua settimana</h1><div class="fasce sottili" role="group" aria-label="Quale settimana">${[[1, 'La scorsa'], [0, 'Questa']].map(([k, x]) => `<button data-a="qsett" data-k="${k}" aria-pressed="${n === k}">${x}</button>`).join('')}</div>
<section class="manif eroe sett_" style="--c:#F2762B"><span class="nastro">${daA(w.q)}</span><div class="ring"><a class="mezzo" href="#tavola" aria-label="Apri la tavola"><i class="spra"></i>${tavola(96, false)}</a><div class="livello"><span class="st">${plur(t, 'Trick nuovo', 'Trick nuovi')}</span><b class="go">${t}</b><small>${vuota ? (n ? 'Settimana di riposo' : 'Ancora tutta da fare') : !t && !prima ? 'Conta anche solo esserci' : d > 0 ? `${d} più della settimana prima` : d < 0 ? `${-d} meno della settimana prima` : 'Come la settimana prima'}</small></div></div><div class="numS">${[[w.giorni, plur(w.giorni, 'giorno', 'giorni')], [w.combo, 'combo'], [w.punti, 'punti'], [w.vinte, plur(w.vinte, 'sfida vinta', 'sfide vinte')]].map(([a, b]) => `<span><b class="go">${a}</b>${b}</span>`).join('')}</div>${vuota ? (n ? '' : '<div class="azioni"><a class="b" href="#sessione">Sto skatando</a></div>') : `<div class="azioni"><button class="b" data-a="cartsett" data-k="${n}">Crea la cartolina</button></div>`}</section>
${t ? `<h2 class="st">Chiusi da te</h2>${w.nuovi.slice(0, 5).map((k) => rigaK(k, `+${punti(k)} punti`)).join('')}${t > 5 ? `<a class="lk" href="#raccolta">Tutti nella Raccolta</a>` : ''}` : ''}
${w.crew.length ? `<h2 class="st">La crew</h2><section class="manif">${top.x ? `<p class="frase">${top.m.id === 'io' ? 'Nessuno ha chiuso più di te.' : `Davanti a tutti c’è ${top.m.n}.`}</p>` : '<p class="frase">Nessuno ha ancora chiuso trick nuovi.</p>'}<ol class="classifica">${w.crew.map(({ m, x }, i) => `<li class="${m.id === 'io' ? 'io' : ''} ${x ? '' : 'fermo'}" style="--c:${m.c}"><span class="go">${i + 1}</span><strong class="st">${m.n}</strong>${!x ? '<small>Niente di nuovo</small>' : mx <= 15 ? stanghette(x) : spruzzo(x / mx * 100)}<b class="go">${x}</b></li>`).join('')}</ol></section>` : ''}` };
};
// in Home compare la domenica sera e nei primi due giorni della settimana dopo
const invitoSett = () => { const g = new Date().getDay(); if (g > 2) return ''; const w = contaS(settOra()), t = w.nuovi.length; return t || w.giorni ? `<a class="card riga tra" href="#settimana" style="margin:20px 0;text-decoration:none"><span><strong class="st">${g ? 'La settimana scorsa' : 'La tua settimana'}</strong><br>${t} trick ${plur(t, 'nuovo', 'nuovi')}, ${w.giorni} ${plur(w.giorni, 'giorno', 'giorni')} in skate</span>${sv(DX)}</a>` : ''; };
V.obiettivo = () => {
  if (!bo) { const o = obiettivo(per, 'io'); bo = { chi: 'io', t: o.t, q: o.q, k: o.k }; } const g = bo.chi === 'g', ms = g ? tutti() : [io()], q = periodo(per), P5 = prossimi(5); if (bo.t === 'k' && !P5.includes(bo.k)) bo.k = P5[0];
  const fino = bo.t === 'k' ? 0 : ms.reduce((a, m) => a + misura(m, bo.t, q.da, q.a), 0), tg = bo.t === 'k' ? [1, 1, 1] : taglie(ms, bo.t, per, fino);
  return { c: 'grip', nav: 'crew', h: `${ind('crew', 'Crew')}<h1 class="go" style="margin:6px 0 12px;font-size:48px">${g ? 'Obiettivo della crew' : 'Il tuo obiettivo'}</h1><p style="margin:0 0 12px">${g ? 'Vale per tutta la crew: se lo cambi, cambia per tutti.' : 'Vale solo per te. Quello della crew resta com’è.'}</p>${perBtn()}<h2 class="st" style="margin:22px 0 8px">Che cosa contate</h2><div class="tipi">${Object.entries(TIPI).filter(([t]) => !g || t !== 'k').map(([t, [n, , , d, i]]) => `<button data-a="obt" data-k="${t}" aria-pressed="${bo.t === t}">${th(i, 48)}<span><strong>${n}</strong><br>${d}</span></button>`).join('')}</div>
${bo.t === 'k' ? `<h2 class="st" style="margin:22px 0 8px">Quale trick</h2><div class="tipi">${P5.map((k) => `<button data-a="obk" data-k="${k}" aria-pressed="${bo.k === k}">${th(icone(k)[icone(k).length > 1 ? 1 : 0], 48)}<span><strong>${nome(k)}</strong><br>${MONDI[mondo(k)] || 'Speciale'}</span></button>`).join('')}</div>` : `<h2 class="st" style="margin:22px 0 4px">Quanto</h2><p style="font-size:15px;margin-bottom:8px">Tre misure, calcolate sul ${g ? 'vostro' : 'tuo'} ritmo dell’ultimo mese.${fino ? ` Quest${per === 's' ? 'a settimana' : 'o mese'} ${g ? 'siete' : 'sei'} già a ${fino}.` : ''}</p><div class="fasce">${['Facile', 'Giusto', 'Tosto'].map((n, i) => `<button data-a="obq" data-k="${i}" aria-pressed="${bo.q === i}"><strong style="font-size:26px">${tg[i]}</strong><span>${n}<br>premio ${PREMI[per][i]} punti</span></button>`).join('')}</div>`}<button class="b" data-a="fissa" style="width:100%;margin-top:22px;background:#F2762B;border-color:#F2762B;color:#161412;font-size:18px">Fissa l’obiettivo</button>` };
};
document.addEventListener('change', (e) => { if (e.target.id !== 'nomecrew') return; if (O.crew) { const n = e.target.value.trim().slice(0, 18); if (!n) return vai(); O.crew.nome = n; if (PROVA) return vai(); O.sb.from('crew').update({ nome: n }).eq('id', O.crew.id).then(({ error }) => avviso(error ? 'Nome non salvato' : 'Nome cambiato')); return vai(); } crew().n = e.target.value.trim().slice(0, 18) || 'La mia crew'; salva(); vai(); });

/* sessione di oggi */
function treOggi() {
  const F = Object.keys(S.fatti).filter((k) => !soloSp(k)).sort((a, b) => forza(a) - forza(b)), nuovo = prossimi(1)[0], out = [];
  const facili = F.slice(0, Math.max(3, Math.ceil(F.length / 3))); out.push(facili.length ? caso(facili) : 'r-ollie');
  const meta = [...S.prova.filter((k) => k !== nuovo), ...F.filter((k) => (S.prove[k]?.[0] || 0) < 10)].filter((k) => !out.includes(k)); out.push(meta.length ? caso(meta.slice(0, 12)) : ['r-shove', 'r-fs180', 'r-ollie'].find((k) => !out.includes(k) && k !== nuovo));
  out.push([nuovo, ...prossimi(4)].find((k) => !out.includes(k))); return out;
}
function archivia() { const s = S.ses, v = Object.values(s.l); S.ses = null; if (!v.length && !s.n.length) return false; S.diario.push({ t: s.t, min: Math.round((Date.now() - s.t) / 6e4), ok: v.reduce((a, q) => a + q[0], 0), giu: v.reduce((a, q) => a + q[1], 0), n: s.n, pt: s.n.reduce((a, k) => a + punti(k), 0) }); S.diario = S.diario.slice(-200); return true; }
const RUOLO = ['Per scaldarti', 'Da migliorare', 'Quello nuovo'];
const riepilogo = (d) => `<div class="num" style="margin:10px 0"><div><div class="go">${d.ok}</div>chiusi</div><div><div class="go">${d.giu}</div>cadute</div><div><div class="go">${d.n.length}</div>${d.n.length === 1 ? 'trick nuovo' : 'trick nuovi'}</div></div>${d.n.length ? `<p style="font-size:15px"><strong>Nuovi:</strong> ${d.n.map(nome).join(', ')}</p>` : ''}`;
V.sessione = () => {
  const s = S.ses, top = ind('sfide', 'Sfide');
  if (!s) { const u = S.diario.at(-1), oggi = u && giorno(u.t) === giorno(Date.now());
    return { c: 'grip', nav: 'sfide', h: `${top}<h1 class="go" style="margin:6px 0 10px">Sessione</h1>${oggi ? `<section class="card" style="margin-bottom:16px"><h2 class="st">Oggi hai fatto così</h2>${riepilogo(u)}<button class="b" data-a="cartses" style="width:100%;margin-top:12px">Crea la cartolina</button></section>` : ''}<div class="manif"><span class="nastro">Tre trick per oggi</span><div class="ring basso">${strisce([['#35BE9B', 'roll'], ['#F2BD2C', 'kick'], ['#F2762B', 'tre']].map(([c, i]) => [c, th(i, 96)]))}</div><ol class="passi">${[['Ti scaldi', 'Uno che sai già'], ['Migliori', 'Uno che balla ancora'], ['Rischi', 'Uno nuovo']].map(([t, d]) => `<li><strong class="st">${t}</strong><span>${d}</span></li>`).join('')}</ol></div><p style="margin:12px 0 14px">A fine giornata vedi com’è andata.</p><button class="b fuoco" data-a="sesvia" style="width:100%">Sto skatando</button>${S.diario.length ? `<h2 class="st" style="margin:26px 0 6px">Le ultime sessioni</h2>${S.diario.slice(-12).reverse().map((d) => `<div class="riga tra" style="min-height:48px;border-bottom:1px solid #4a4641"><strong>${data(d.t)}</strong><span style="font-size:15px">${d.ok} chiusi, ${d.giu} ${d.giu === 1 ? 'caduta' : 'cadute'}, ${d.n.length} ${d.n.length === 1 ? 'nuovo' : 'nuovi'}</span></div>`).join('')}` : ''}` }; }
  const tutti = Object.values(s.l), extra = Object.keys(s.l).filter((k) => !s.ks.includes(k));
  return { c: 'grip', nav: 'sfide', h: `${top}<div class="riga tra"><h1 class="go" style="margin:6px 0 10px">Sessione</h1><strong style="text-align:right">${tutti.reduce((a, v) => a + v[0], 0)} chiusi<br>${tutti.reduce((a, v) => a + v[1], 0)} cadute</strong></div>${s.ks.map((k, i) => { const v = s.l[k] || [0, 0]; return `<section class="manif prova_" style="--c:${COL[mondo(k)]}"><span class="nastro">${RUOLO[i]}</span><div class="rigaP"><span class="figu"><i class="spra"></i>${th(icone(k)[icone(k).length > 1 ? 1 : 0], 78)}</span><a class="cosaH" href="#t-${k}"><strong class="st">${nome(k)}</strong><small>${v[0]} chiusi, ${v[1]} ${v[1] === 1 ? 'caduta' : 'cadute'}</small></a><button class="lk" data-a="sescambia" data-k="${i}">Cambia</button></div><div class="azioni"><button class="b c" data-a="cado" data-k="${k}">Caduta</button><button class="b" data-a="provo" data-k="${k}">Chiuso</button></div></section>`; }).join('')}${extra.length ? `<p style="font-size:15px;margin:4px 0 12px">Hai provato anche: ${extra.map(nome).join(', ')}.</p>` : ''}<div class="riga"><a class="b o" href="#dado">Tira il dado</a><button class="b c" data-a="sesfine">Fine sessione</button></div>` };
};
/* dado */
let uscito = null, gira = false, scossa = false;
const DADI = { so: 'Quelli che so', nuovi: 'Da imparare', tutto: 'Tutto' };
function tira() {
  const F = Object.keys(S.fatti).filter((k) => !soloSp(k)), T = NODI.flatMap((n) => n.ks);
  let p = S.dado === 'so' ? F : S.dado === 'nuovi' ? prossimi(12) : T; if (S.dado === 'tutto') p = T.filter((k) => (!RAMPA[k] || inRampa()) && adatto(k));
  if (!p.length) p = ['r-ollie', 'r-shove', 'r-fs180']; const q = p.filter((k) => k !== uscito); return caso(q.length ? q : p);
}
V.dado = () => ({ c: 'grip', nav: 'sfide', h: `${ind('sfide', 'Sfide')}<h1 class="go" style="margin:6px 0 10px">Dado</h1><div class="riga" style="gap:6px">${Object.entries(DADI).map(([k, t]) => `<button class="b p ${S.dado === k ? 'c' : 'o'}" style="flex:1;padding:0 4px" data-a="dadomodo" data-k="${k}" aria-pressed="${S.dado === k}">${t}</button>`).join('')}</div><button class="cubo ${gira ? 'gira' : ''}" data-a="tira" aria-label="Tira il dado">${strisce(uscito && !gira ? [[COL[mondo(uscito)], ''], ['#322f33', '']] : [['#F2762B', ''], ['#6C97FF', ''], ['#35BE9B', '']])}${uscito ? tri(uscito, icone(uscito).length > 1 ? 82 : 168) : sk('otto', 168)}</button><div aria-live="polite" style="text-align:center;min-height:92px">${uscito && !gira ? `<h2 class="st" style="font-size:33px">${nome(uscito)}</h2><p style="margin-top:6px">${MONDI[mondo(uscito)]}, difficoltà ${diff(uscito)} su 10. <a href="#t-${uscito}">Come si fa</a></p>` : `<p style="font-size:18px">${gira ? 'Gira' : 'Tocca il dado: esce il trick da chiudere adesso.'}</p>`}</div>${uscito && !gira ? `<div class="riga"><button class="b o" data-a="dcado">Caduta</button><button class="b c" data-a="dchiudo">Chiuso</button></div>` : ''}${window.DeviceMotionEvent && matchMedia('(pointer:coarse)').matches && !scossa ? '<button class="lk" data-a="scossa" style="width:100%;justify-content:center;margin-top:8px">Tiralo scuotendo il telefono</button>' : ''}${scossa ? '<p style="text-align:center;margin-top:16px">Scuoti il telefono per tirarlo di nuovo.</p>' : ''}` });
/* linea perfetta */
function nuovaLinea(g) {
  const n = Math.min(6, 3 + Math.floor((g - 1) / 3)); let p = Object.keys(S.fatti).filter((k) => !soloSp(k)); for (const k of [...prossimi(8), 'r-ollie', 'r-shove', 'r-fs180', 'r-bs180', 'r-fshove', 'f-ollie', 'n-ollie']) { if (p.length >= n + 2) break; if (!p.includes(k)) p.push(k); }
  p.sort((a, b) => forza(a) - forza(b)); const da = Math.min(Math.max(0, p.length - n - 2), Math.round((p.length - n) * Math.min(1, (g - 1) / 12))), z = p.slice(da, da + n + 4), ks = []; while (ks.length < n) ks.push(...z.splice(Math.floor(Math.random() * z.length), 1)); return { g, ks, i: 0, giu: 0 };
}
V.linea = () => {
  const l = S.lin ||= nuovaLinea(1), fine = l.i >= l.ks.length, pt = l.g * 20;
  return { c: 'grip', nav: 'sfide', h: `${ind('sfide', 'Sfide')}<div class="riga tra" style="align-items:flex-end"><h1 class="go" style="margin:6px 0 10px">Linea</h1><strong style="margin-bottom:12px">Numero ${l.g}</strong></div><p style="margin-bottom:14px">Chiudili tutti di fila. Se cadi, si riparte dal primo.</p><ol class="linea">${l.ks.map((k, i) => `<li class="${i < l.i ? 'fatto' : i === l.i ? 'ora' : ''}">${th(icone(k)[icone(k).length > 1 ? 1 : 0], 56)}<strong>${nome(k)}</strong>${i < l.i ? sv(SPUNTA, 24, 4) : ''}</li>`).join('')}</ol>${fine ? `<h2 class="go" style="font-size:50px;margin:14px 0 4px">Linea perfetta</h2><p style="margin-bottom:12px">+${pt} punti, ${l.giu ? `dopo ${l.giu} ${l.giu === 1 ? 'caduta' : 'cadute'}` : 'al primo colpo'}.</p><button class="b c" data-a="linpros" style="width:100%">Prossima, più difficile</button>` : `<div class="riga" style="margin-top:14px"><button class="b o" data-a="lincado">Caduto</button><button class="b c" data-a="linok">Chiuso</button></div><div class="riga tra"><button class="lk" data-a="lincambia">Cambia trick</button><span style="font-size:15px">vale ${pt} punti</span></div>`}` };
};
V.diario = () => ({ nav: 'home', h: `${ind('profilo', 'Profilo')}<h1 class="go" style="margin:6px 0 10px">Diario video</h1><p style="margin-bottom:14px">Com’eri all’inizio e come sei adesso. I video stanno su questo telefono. La crew vede solo quelli che scegli tu, uno per uno.</p><div id="video"></div>` });
let racV = 'trick', racF = 'miei', racW = 'T';
const scat = (k) => { const b = badge(k), f = fatto(k), i = icone(k), p = spec[k] ? {} : pz(k); return `<a href="#t-${k}" class="scat ${i.length > 1 ? 'tre3' : ''}" aria-label="${nome(k)}${b ? ', masterato' : f ? ', chiuso, manca il video' : ', da chiudere'}"><span class="q"><span class="${b ? 'ma' : f ? '' : 'sp'}">${i.length > 1 ? tri(k, 44) : th(i[0], 66)}</span>${b ? `<span class="ok oro">${sv(SPUNTA, 13, 4.5)}</span>` : f ? `<span class="ok">${sv(SPUNTA, 13, 4.5)}</span>` : vicino(k) ? `<span class="ok vc">${sv(MIRA, 14, 2.6)}</span>` : inProva(k) ? `<span class="ok pr">${sv(GIRO, 13, 2.8)}</span>` : ''}</span><strong>${nome(k)}</strong><small>${b ? breve(S.vid[k]) : f ? 'Carica il video' : vicino(k) ? 'Ci sei vicino' : inProva(k) ? 'Lo provi' : p.g && p.l ? MONDI[mondo(k)] : ''}</small></a>`; };
function tappe() { // i momenti importanti, presi dalle date dei trick
  const F = Object.keys(S.fatti).sort((a, b) => S.fatti[a] - S.fatti[b]), primo_ = (t, f) => { const k = F.find(f); return k ? [t, nome(k), S.fatti[k], k] : null; }, flip = ['kick', 'heel', 'varial', 'tre', 'hard', 'fsflip', 'bsflip', 'bigflip', 'fsheel', 'bsheel'];
  const v = [primo_('Il primo trick', () => true), primo_('Il primo flip', (k) => flip.includes(pz(k).i)), primo_('Il primo grind o slide', (k) => !!GRIND[pz(k).g.slice(1)]), primo_('La prima volta in rampa', (k) => !!RAMPA[k]), primo_('Il primo manual', (k) => !!MAN[pz(k).g]), primo_('La prima combo', (k) => combo(k)), primo_('Il primo in switch', (k) => pz(k).s === 's')];
  for (const n of [10, 25, 50, 100, 150, 200]) if (F.length >= n) v.push([`${n} trick chiusi`, nome(F[n - 1]), S.fatti[F[n - 1]], F[n - 1]]);
  const vv = Object.keys(S.vid).filter(badge).sort((a, b) => S.vid[a] - S.vid[b])[0]; if (vv) v.push(['Il primo badge', nome(vv), S.vid[vv], vv]); return v.filter(Boolean).sort((a, b) => b[2] - a[2]);
}
V.raccolta = () => {
  const x = conti(), nB = Object.keys(S.fatti).filter(badge).length, manca_ = x.tot - nB, nS = Object.keys(S.stk).length, vuole = (k) => (racW === 'T' || mondo(k) === racW) && (racF === 'miei' ? fatto(k) || inProva(k) : (racF === 'badge' ? badge(k) : racF === 'prova' ? inProva(k) : fatto(k) && !badge(k)));
  const testa = `${ind('home', 'Home')}<h1 class="go" style="margin:6px 0 14px">Raccolta</h1><div class="num"><div><div class="go">${nB}</div>badge</div><div><div class="go">${x.tot}</div>trick chiusi</div><div><div class="go">${nS}</div>sticker su 24</div></div>${manca_ ? `<p style="margin:14px 0 0">${manca_ === 1 ? 'Un trick chiuso aspetta' : `${manca_} trick chiusi aspettano`} il video per il bordo d’oro e l’adesivo.</p>` : ''}<div class="fasce sottili" style="margin:16px 0 0" role="group" aria-label="Che cosa vedi">${[['trick', 'Trick'], ['conquiste', 'Conquiste']].map(([k, t]) => `<button data-a="racv" data-k="${k}" aria-pressed="${racV === k}">${t}</button>`).join('')}</div>`;
  if (racV === 'trick') {
    const nei = new Set(NODI.flatMap((n) => n.ks)), gr = GRADINI.map((G, g) => { const t = NODI.filter((n) => n.g === g).flatMap((n) => n.ks); return [G.v ? `Rampa: ${G.n.toLowerCase()}` : G.n, t]; }); gr.push(['Speciali', specS], ['Combo tue', Object.keys(S.fatti).filter((k) => !nei.has(k) && !spec[k])]);
    const blocchi = gr.map(([t, l]) => { const v = l.filter(vuole); return v.length ? `<section class="grup"><div class="riga tra"><h2 class="st">${t}</h2><strong>${v.length}</strong></div><div class="scatole">${v.map(scat).join('')}</div></section>` : ''; }).join('');
    return { c: 'grip', nav: 'home', h: `${testa}<div class="fasce sottili" style="margin-top:8px" role="group" aria-label="Quali trick">${[['miei', 'I tuoi'], ['prova', 'In prova'], ['video', 'Senza video'], ['badge', 'Masterati']].map(([k, t]) => `<button data-a="racf" data-k="${k}" aria-pressed="${racF === k}">${t}</button>`).join('')}</div>${filtri(1, 'racw', MONDI, racW)}${blocchi || `<p style="margin:26px 0">${racF === 'badge' ? 'Qui non hai ancora trick masterati. Chiudine uno, carica il video e compare con il bordo d’oro.' : racF === 'prova' ? 'Apri un trick e segna «Lo provo» o «Ci sono vicino»: lo ritrovi qui.' : racF === 'miei' ? 'Qui finiscono i trick che chiudi e quelli che stai provando. Per ora è vuoto.' : 'Niente in sospeso: ogni trick chiuso qui ha il suo video.'}</p>`}<a class="b o" href="#albero" style="margin-top:26px">${x.tot ? 'Cerca il prossimo nell’albero' : 'Scegli il primo nell’albero'}</a>` };
  }
  const D = duelli().filter((d) => esito(d) === 'vinta').length, G = GRAFICHE.map((g, i) => [g, i]).filter(([g]) => g[2]), st = Object.keys(STICKER).sort((a, b) => (S.stk[b] || 0) - (S.stk[a] || 0)), T = tappe();
  return { c: 'grip', nav: 'home', h: `${testa}<div class="num" style="margin-top:20px"><div><div class="go">${D}</div>sfide vinte</div><div><div class="go">${S.linee}</div>${S.linee === 1 ? 'linea perfetta' : 'linee perfette'}</div><div><div class="go">${S.muro.length}</div>${S.muro.length === 1 ? 'tavola sul muro' : 'tavole sul muro'}</div></div>${T.length ? `<h2 class="st" style="margin:26px 0 6px">Il tuo percorso</h2><ol class="tappe">${T.map(([t, n, q, k]) => `<li><a href="#t-${k}"><span>${breve(q)}</span><strong>${t}</strong><br>${n}</a></li>`).join('')}</ol>` : ''}
<div class="riga tra" style="margin:26px 0 8px"><h2 class="st">Sticker</h2><strong>${nS} su 24</strong></div><div class="scatole">${st.map((k) => `<div class="scat"><span class="q">${sk(k, 72, S.stk[k] ? '' : 'no')}</span><strong>${STICKER[k][0]}</strong><small>${S.stk[k] ? breve(S.stk[k]) : STICKER[k][1]}</small></div>`).join('')}</div>
<div class="riga tra" style="margin:26px 0 8px"><h2 class="st">Grafiche</h2><strong>${G.filter(([, i]) => haGraf(i)).length} su ${G.length}</strong></div><div class="scatole">${G.map(([[n, f, come], i]) => { const ok = haGraf(i); return `<div class="scat"><i class="mini ${ok ? '' : 'spenta'}"><b style="-webkit-mask-image:url(img/g-${f}.webp);mask-image:url(img/g-${f}.webp)"></b></i><strong>${n}</strong><small>${ok ? 'Tua' : come}</small></div>`; }).join('')}</div><a class="b o" href="#diario" style="margin-top:26px">Diario video</a>` };
};
V.tavola = () => {
  const n = Object.keys(S.stk).length, W = Math.min(184, Math.floor((Math.min(480, document.documentElement.clientWidth) - 32) * .47)), s = S.tav[scelto], k = diBadge(mostra) && !badge(diBadge(mostra)) ? 'mano' : mostra, B = diBadge(k), mio = !!B || !!S.stk[k], mieiB = Object.keys(S.vid).filter(badge).sort((a, b) => S.vid[b] - S.vid[a]);
  return { h: `<div class="riga tra"><h1 class="go">La tavola</h1><strong class="st">${n}/24</strong></div><div style="display:grid;grid-template-columns:${W}px 1fr;gap:16px;margin-top:14px;align-items:start"><div style="filter:drop-shadow(6px 10px 10px rgba(0,0,0,.35))">${tavola(W, true)}</div><div style="display:grid;gap:10px">${s ? `<strong class="st">${nomeSk(s.k)}</strong><button class="b" data-a="stk" data-k="gira">Gira</button><button class="b" data-a="stk" data-k="piu">Più grande</button><button class="b" data-a="stk" data-k="meno">Più piccolo</button><button class="b" data-a="stk" data-k="sopra">Porta sopra</button><button class="b c" data-a="stk" data-k="via">Stacca</button><button class="lk" data-a="stk" data-k="ok">Fatto</button>` : `<div style="display:flex;justify-content:center">${B ? skB(k, 150) : sk(k, 150, mio ? '' : 'no')}</div><strong class="st">${nomeSk(k)}</strong>${B ? `<p style="font-size:15px">Masterato il ${data(S.vid[B])}.</p>` : `<p style="font-size:15px">${STICKER[k][1]}${mio ? `. Preso il ${data(S.stk[k])}` : ''}.</p>`}${mio ? `<button class="b" data-a="attacca" data-k="${k}">Attacca</button>` : ''}<p style="font-size:14px;color:var(--gy)">${S.tav.length ? 'Trascina gli sticker sulla tavola. Toccane uno per girarlo o staccarlo.' : 'Attacca il primo sticker.'}</p>`}</div></div>
<div class="officina"><a class="b" href="#garage">Garage</a><a class="b" href="#nuova">Tavola nuova</a><a class="b o" href="#muro">Il muro${S.muro.length ? ` (${S.muro.length})` : ''}</a><button class="b o" data-a="primadopo">Prima e dopo</button></div><h2 class="st" style="margin:24px 0 8px">Sticker</h2><div class="album">${Object.keys(STICKER).map((q) => `<button data-a="mostra" data-k="${q}" aria-pressed="${q === k}" aria-label="${STICKER[q][0]}${S.stk[q] ? '' : ', da prendere'}">${sk(q, 76, S.stk[q] ? '' : 'no')}</button>`).join('')}</div><div class="riga tra" style="margin:26px 0 8px"><h2 class="st">Adesivi dei trick</h2><strong>${mieiB.length}</strong></div>${mieiB.length ? `<div class="album">${mieiB.map((q) => `<button data-a="mostra" data-k="b:${q}" aria-pressed="${k === 'b:' + q}" aria-label="${nome(q)}">${skB('b:' + q, icone(q).length > 1 ? 42 : 72)}</button>`).join('')}</div>` : '<p>Chiudi un trick e carica il video: sblocchi il suo adesivo e lo metti qui.</p>'}` };
};
let vuoiCancellare = false;
// le stanze del profilo, in una griglia
const tasti_ = () => `<nav class="stanze" aria-label="Il resto del profilo">${[['settimana', 'La tua settimana', 'Da condividere'], ['raccolta', 'Raccolta', 'Trick e badge'], ['diario', 'Diario video', 'Prima e dopo'], ...(SITO ? [['accesso', 'Account', O.u ? 'Salvato online' : 'Salva online']] : []), ['impostazioni', 'Impostazioni', 'Nome, telefono'], ...(O.mod ? [['moderazione', 'Moderazione', daGuardare() ? `${daGuardare()} da guardare` : 'Niente di nuovo']] : [])].map(([h, t, d]) => `<a class="card" href="#${h}"><strong class="st">${t}</strong><span>${d}</span></a>`).join('')}</nav>`;
V.profilo = () => {
  const x = conti(), mm = Array.from({ length: 8 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 7 + i); return [d.getFullYear() * 12 + d.getMonth(), 'GFMAMGLASOND'[d.getMonth()], 0]; });
  for (const k in S.fatti) { const d = new Date(S.fatti[k]), m = mm.find((q) => q[0] === d.getFullYear() * 12 + d.getMonth()); if (m) m[2]++; }
  const mx = Math.max(1, ...mm.map((m) => m[2])), sx = Math.max(1, ...Object.values(x.st)), ul = Object.entries(S.stk).sort((a, b) => b[1] - a[1]).slice(0, 4);
  return { nav: 'home', h: `${ind('home', 'Home')}<h1 class="go" style="overflow-wrap:anywhere">${esc(S.nome || 'Skater')}</h1>${schedaS(io(), 'Tu', { dentro_: mondiH(x) })}
${tasti_()}${x.tot ? `<h2 class="st" style="margin:22px 0 8px">Stance</h2>${Object.keys(STANCE).map((s) => `<div class="riga" style="height:30px"><span style="width:70px">${STANCE[s][0]}</span><span style="flex:1">${barra(x.st[s] / sx * 100)}</span><strong style="width:32px;text-align:right">${x.st[s]}</strong></div>`).join('')}
<h2 class="st" style="margin:22px 0 8px">Trick al mese</h2><div class="mesi">${mm.map(([, l, n], i) => `<div>${n || ''}<i style="height:${n / mx * 88 + 2}px;${i === 7 ? 'background:#F2762B' : ''}"></i>${l}</div>`).join('')}</div>
` : ''}${x.best ? `<h2 class="st">Combo migliore</h2>${rigaK(x.best, `${punti(x.best)} punti`)}` : ''}
${ul.length ? `<div class="riga tra" style="margin-top:16px"><h2 class="st">Ultimi sticker</h2><a class="lk" href="#tavola">Tutti</a></div><div class="album">${ul.map(([k]) => `<span style="display:flex;justify-content:center">${sk(k, 80)}</span>`).join('')}</div>` : ''}` };
};
V.impostazioni = () => {
  const fuori = !window.claude?.use && !navigator.standalone && !matchMedia('(display-mode:standalone)').matches;
  return { nav: 'home', h: `${ind('profilo', 'Profilo')}<h1 class="go" style="margin:6px 0 10px;font-size:52px">Impostazioni</h1>${O.mod && !PROVA ? `<section class="card" style="margin-top:12px"><h2 class="st">Modalità di prova</h2><p style="font-size:15px;margin:6px 0 12px">La vedi solo tu. Compila spot, sfide, tavola e trick per vedere come vengono: non si salva niente e gli altri non vedono niente. Quando esci torna tutto com’era.</p><div class="riga" style="flex-wrap:wrap"><button class="b" data-a="provamia">Dai miei progressi</button><button class="b c" data-a="provapiena">Da un profilo pieno</button></div><button class="lk" data-a="entraprova">Con tutti i trick e i badge sbloccati</button></section>` : ''}<section class="card" style="margin-top:12px"><label for="nome2" style="font-weight:700;display:block;margin:12px 0 4px">Nome</label><input id="nome2" class="campo" maxlength="20" value="${esc(S.nome)}" autocomplete="nickname"><div class="riga" style="margin:12px 0"><button class="b ${S.goofy ? 'c' : ''}" style="border-color:var(--k)" data-a="piede" data-k="0" aria-pressed="${!S.goofy}">Regular</button><button class="b ${S.goofy ? '' : 'c'}" style="border-color:var(--k)" data-a="piede" data-k="1" aria-pressed="${S.goofy}">Goofy</button></div>
</section>${fuori ? `<section class="card" style="margin-top:16px"><h2 class="st">Mettila tra le app</h2><p style="margin-top:6px">${/iPhone|iPad/.test(navigator.userAgent) ? 'In Safari tocca Condividi, poi «Aggiungi alla schermata Home».' : 'Apri il menu del browser (i tre puntini) e tocca «Installa app» o «Aggiungi a schermata Home».'}</p></section>` : ''}<details class="card piega_" style="margin-top:16px"><summary><strong class="st">Cambi telefono?</strong></summary><p style="font-size:15px;margin-top:10px">${O.u ? 'Basta entrare con il tuo account sul telefono nuovo: ritrovi tutto. Se preferisci farlo a mano,' : 'Con un account ritrovi tutto da solo. Senza,'} copia i progressi, mandateli e incollali qui sotto.</p><button class="b" data-a="copia" style="width:100%;margin:8px 0">Copia i progressi</button><label for="inc" style="font-size:15px">Incolla qui quelli salvati</label><textarea id="inc" class="campo" rows="2" style="padding:10px 14px;margin:4px 0 8px"></textarea><button class="b c" style="width:100%;border-color:var(--k)" data-a="incolla">Ripristina</button></details><section style="margin-top:16px">
${SITO || PROVA ? '' : '<button class="lk" data-a="entraprova">Prova con tutti i badge</button>'}${vuoiCancellare ? '<p style="margin-top:14px"><strong>Cancello trick, sticker e tavola? Non si torna indietro.</strong></p><div class="riga" style="margin-top:8px"><button class="b c" style="border-color:var(--k)" data-a="cancno">No, tieni</button><button class="b B" style="border-color:var(--B)" data-a="cancsi">Cancella</button></div>' : '<button class="lk" data-a="canc">Cancella tutto</button>'}</section>` };
};

const verso = (e) => { if (!e) return; const s = e.closest('.grad') || e; scrollTo(0, Math.max(0, s.offsetTop + (s === e ? 0 : $('.bosco').offsetTop) + (s === e ? 0 : e.offsetTop) - innerHeight * .36)); };
/* ---------- giro delle pagine ---------- */
let ora = '';
/* ---------- menu: una ruota sotto il pollice, le strisce entrano dal lato ---------- */
const VOCI = { home: ['#D9CFB8', ''], albero: ['#F2762B', 'kickflip'], combo: ['#F2BD2C', 'tre'], sfide: ['#FF7D93', 'otto'], spot: ['#35BE9B', 'piccione'], crew: ['#6C97FF', 'teschio'], tavola: ['#4FD0E0', 'tigre'] };
const novita = { crew: () => O.duelli.some((d) => d.stato === 'attesa' && !d.mia && !esito(d)), spot: () => O.u && ritrovi().some((q) => q.da !== O.u.id && !q.chi.includes(O.u.id)) };
let qui_ = 'home', menuSu = false, menuT = 0;
const RUOTA = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F2762B" stroke="#161412" stroke-width="4"/><path d="M32 7A25 25 0 0 1 54 20M32 57A25 25 0 0 1 10 44" fill="none" stroke="#161412" stroke-width="3" stroke-linecap="round" opacity=".45"/><circle cx="32" cy="32" r="15" fill="#f7f3ea" stroke="#161412" stroke-width="4"/><g fill="#161412"><circle cx="32" cy="32" r="4.500"/><circle cx="32" cy="22.500" r="2.200"/><circle cx="40.200" cy="27.200" r="2.200"/><circle cx="40.200" cy="36.800" r="2.200"/><circle cx="32" cy="41.500" r="2.200"/><circle cx="23.800" cy="36.800" r="2.200"/><circle cx="23.800" cy="27.200" r="2.200"/></g></svg>';
function ruotaMenu() { // il tasto: si aggiorna senza rifarlo, così l'animazione non riparte
  if (!$('.ruotaM', nav)) nav.innerHTML = `<div class="tendina" id="menu" hidden></div><div class="barraM"><a class="svelto"></a><button class="ruotaM" data-a="menu" aria-controls="menu"><b class="punto"></b><span class="scrM"></span><span class="gomma">${RUOTA}</span></button></div>`;
  const inS_ = ora === 'sessione', z = $('.svelto', nav); z.href = inS_ ? '#albero' : '#sessione'; z.innerHTML = `${th(inS_ ? 'kick' : 'roll', 40)}<span>${inS_ ? 'Albero dei trick' : S.ses ? 'Sessione aperta' : 'Sto skatando'}</span>`;
  const b = $('.ruotaM', nav); b.setAttribute('aria-expanded', menuSu); b.setAttribute('aria-label', menuSu ? 'Chiudi il menu' : 'Apri il menu'); $('.scrM', b).textContent = menuSu ? 'Chiudi' : 'Menu'; $('.punto', b).hidden = menuSu || !Object.values(novita).some((f) => f());
}
function apriMenu() {
  const m = $('#menu'), x = conti(), n = tele.length; clearTimeout(menuT); menuSu = true;
  m.innerHTML = `<button class="buio" data-a="menu" tabindex="-1" aria-label="Chiudi il menu"></button><div class="corsia"><a class="testaM" href="#profilo"><strong class="go">${esc(S.nome || 'Skate Crew')}</strong><span>Livello ${x.lv}, profilo e impostazioni</span></a>${NAV.map(([h, t], i) => `<a class="voceM ${h === qui_ ? 'qui' : ''}" href="#${h}" style="--c:${VOCI[h][0]};--i:${i}" ${h === qui_ ? 'aria-current="page"' : ''}><span class="fondoM"><i class="spra"></i></span>${VOCI[h][1] ? sk(VOCI[h][1], 62) : '<img class="logoM" src="img/logo-192.png" alt="" width="54" height="54">'}<strong class="go">${t}</strong>${novita[h]?.() ? '<b class="punto"></b>' : ''}${h === qui_ ? '<span class="nastro">Sei qui</span>' : ''}</a>`).join('')}<div class="passaM" aria-hidden="true">${tavola(66, false)}</div></div>`;
  m.hidden = false; m.className = 'tendina entra'; app.inert = true; document.documentElement.classList.add('fermo_'); nav.classList.add('su'); pitture(); ruotaMenu(); navigator.vibrate?.(12);
  menuT = setTimeout(() => { m.classList.remove('entra'); $('.passaM', m)?.remove(); tele.length = Math.min(tele.length, n); }, 1150);
}
function chiudiMenu(subito) {
  if (!menuSu) return; const m = $('#menu'); clearTimeout(menuT); menuSu = false; app.inert = false; document.documentElement.classList.remove('fermo_'); nav.classList.remove('su'); m.className = 'tendina esce'; ruotaMenu();
  menuT = setTimeout(() => { m.hidden = true; m.innerHTML = ''; }, 240); if (!subito) $('.ruotaM', nav).focus({ preventScroll: true });
}
nav.addEventListener('click', (e) => { if (e.target.closest('a')) chiudiMenu(true); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuSu) chiudiMenu(); });
const AVV_BREVE = '<p class="avvertenza">Metti casco e protezioni: skati sotto la tua responsabilità. <button class="lk" data-a="avvtutta">Leggi tutto</button></p>', AVV_PIENA = ['trick', 'basi', 'inizio', 'sessione', 'nuovospot'];
const AVVERTENZA = '<p class="avvertenza">Lo skate può fare male. Metti casco e protezioni, prova solo quello che è alla tua portata e occhio a chi ti sta intorno e al traffico. I consigli dell’app non sostituiscono un istruttore: skati sotto la tua responsabilità. Se sei minorenne, parlane prima con un adulto.</p>';
function dove() { let h = decodeURIComponent(location.hash.slice(1)); if (h.startsWith('i-')) { try { localStorage.setItem(CH + '-invito', h.slice(2, 12)); } catch { /* niente */ } h = O.u ? 'crew' : 'accesso'; } if (!S.nome && !['accesso', 'privacy', 'nuovapw'].includes(h)) return ['inizio']; if (h.startsWith('t-') && valida(h.slice(2))) return ['trick', h.slice(2)]; if (h.startsWith('f-')) return ['famiglia', h.slice(2)]; if (h.startsWith('s-')) return amici().some((m) => m.id === h.slice(2)) ? ['skater', h.slice(2)] : ['crew']; if (h.startsWith('p-')) return unoSpot(h.slice(2)) ? ['posto', h.slice(2)] : ['spot']; if (h.startsWith('m-')) return S.muro.some((m) => m.id === +h.slice(2)) ? ['appesa', h.slice(2)] : ['muro']; return [Object.hasOwn(V, h) && !['trick', 'famiglia', 'inizio', 'appesa', 'skater', 'posto'].includes(h) ? h : 'home']; }
function vai() {
  const [v, a] = dove(), id = v + (a || ''), nuova = id !== ora, y = scrollY; if (nuova && v !== 'tavola') scelto = -1; if (nuova) schedaA = false; else if (yScheda !== null) yScheda = y;
  const lat = $('.salti,.rivali')?.scrollLeft, p = (ora = id, tele = [], V[v](a)); app.className = p.c || 'grip'; app.innerHTML = barraProva() + p.h + (p.h.includes('class="sotto"') ? '' : (AVV_PIENA.includes(v) ? AVVERTENZA : AVV_BREVE) + (['inizio', 'problema', 'accesso', 'nuovapw'].includes(v) ? '' : '<button class="lk daqui" data-a="daqui">Qualcosa non va? Segnalalo</button>')); pitture(); fotoSpot(); fotoVideo(); mieiV(); tutorial(); if (/^grip/.test(p.c || 'grip')) { const g = GRIP[S.grip][2]; app.style.background = g ? `linear-gradient(rgba(12,11,13,.5),rgba(12,11,13,.5)),url(img/grip.webp) 0 0/256px,${g}` : ''; app.style.backgroundBlendMode = g ? 'normal,screen,normal' : ''; } else { app.style.background = app.style.backgroundBlendMode = ''; } video();
  const sl = $('.salti,.rivali'); if (sl) { if (!nuova) sl.scrollLeft = lat; const q = $('.qui', sl); if (q && (q.offsetLeft < sl.scrollLeft || q.offsetLeft + q.offsetWidth > sl.scrollLeft + sl.clientWidth)) sl.scrollLeft = q.offsetLeft - 60; }
  nav.hidden = !!p.senza; const on = p.nav || v; qui_ = on; if (nuova) chiudiMenu(true); ruotaMenu();
  if (!nuova) scrollTo(0, y); else if (v === 'albero') verso($(`.nodo[data-k="${sel}"]`)); else scrollTo(0, 0);
}
/* ---------- video sul telefono ---------- */
let dbv; const urls = [];
const apri = () => dbv ||= new Promise((ok, no) => { const q = indexedDB.open('cemento-video', 2); q.onupgradeneeded = () => { const d = q.result; if (!d.objectStoreNames.contains('v')) d.createObjectStore('v', { keyPath: 'id', autoIncrement: true }).createIndex('k', 'k'); if (!d.objectStoreNames.contains('f')) d.createObjectStore('f', { keyPath: 'id' }); }; q.onsuccess = () => { q.result.onversionchange = () => { q.result.close(); dbv = null; }; ok(q.result); }; q.onerror = () => { dbv = null; no(q.error); }; });
const conV = async (modo, f, dove_ = 'v') => { const d = await apri(); return new Promise((ok, no) => { const t = d.transaction(dove_, modo), q = f(t.objectStore(dove_)); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || q.error); }); };
// foto sulla tavola: ritagliata e rimpicciolita prima di salvarla
async function nuovaFoto(f) {
  const u = URL.createObjectURL(f); try {
    const i = await new Promise((ok, no) => { const q = new Image(); q.onload = () => ok(q); q.onerror = no; q.src = u; }), W = 514, H = Math.round(W * RAP), [c, x] = tela0(W, H), gira_ = i.naturalWidth > i.naturalHeight, a = gira_ ? i.naturalHeight : i.naturalWidth, b = gira_ ? i.naturalWidth : i.naturalHeight, k = Math.max(W / a, H / b);
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.translate(W / 2, H / 2); if (gira_) x.rotate(Math.PI / 2); x.drawImage(i, -i.naturalWidth * k / 2, -i.naturalHeight * k / 2, i.naturalWidth * k, i.naturalHeight * k);
    const bl = await new Promise((ok, no) => c.toBlob((q) => q ? ok(q) : no(), 'image/jpeg', .88)), id = Date.now(); await conV('readwrite', (s) => s.put({ id, b: bl }), 'f'); return id;
  } finally { URL.revokeObjectURL(u); }
}
async function pulisciFoto() { if (PROVA) return; try { const usate = new Set([S.foto, bozza?.foto, ...S.muro.map((m) => m.foto)]); for (const k of await conV('readonly', (s) => s.getAllKeys(), 'f')) if (!usate.has(k)) await conV('readwrite', (s) => s.delete(k), 'f'); } catch { /* resta lì */ } }
document.addEventListener('change', async (e) => { if (e.target.id !== 'fototav') return; const f = e.target.files[0], t = suBanco(); e.target.value = ''; if (!f) return; avviso('Preparo la foto'); try { t.foto = await nuovaFoto(f); if (t === S) salva(); vai(); avviso('Foto sulla tavola'); } catch { avviso('Non riesco a usare questa foto'); } });
document.addEventListener('input', (e) => { if (e.target.id !== 'scritta') return; const t = suBanco(); t.scritta = e.target.value.slice(0, 14); $('#colS').hidden = !t.scritta; $('.vetrina').classList.toggle('muovi', !!t.scritta); if (t === S) salva(); pitture(); });
let giroV = 0;
async function video() {
  const b = $('#video'); urls.splice(0).forEach((u) => URL.revokeObjectURL(u)); if (!b) return; const mio = ++giroV, k = b.dataset.k; let l;
  try { l = await conV('readonly', (s) => k ? s.index('k').getAll(k) : s.getAll()); } catch { b.innerHTML = '<p style="font-size:15px">Qui il telefono non permette di salvare video.</p>'; return; }
  if (mio !== giroV || !b.isConnected) return; l = l.filter((v) => valida(v.k)).sort((x, y) => k ? x.t - y.t : y.t - x.t);
  const su_ = k && mioOnline(k);
  b.innerHTML = (su_ ? `<div class="riga tra suV"><strong>La crew vede un tuo video di questo trick</strong><button class="lk" data-a="guarda" data-k="${su_.id}">Guardalo</button></div>` : '') + (l.length ? l.map((v) => { const u = URL.createObjectURL(v.b); urls.push(u); return `<figure class="vid">${k ? '' : `<a href="#t-${v.k}" class="st" style="display:block;padding:8px 0;text-decoration:none">${nome(v.k)}</a>`}<video src="${u}#t=0.1" controls playsinline preload="metadata"></video><figcaption class="riga tra"><strong>${new Date(v.t).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}</strong><button class="lk" data-a="vidvia" data-k="${v.id}">Elimina</button></figcaption>${crewV(v)}</figure>`; }).join('') : k ? '' : `<div class="manif"><span class="nastro">Prima e dopo</span><div class="ring basso">${strisce([['#6d6870', sv(CAM, 58, 1.8)], ['#F2762B', sv(CAM, 58, 1.8)]])}<span class="vs go">VS</span><strong class="chi sx st">Il primo giorno</strong><strong class="chi dx st">Adesso</strong></div></div><p style="margin:18px 0 12px">Ancora nessun video. Filmati adesso: tra un mese ti fa ridere.</p><a class="b" href="#${Object.keys(S.fatti).length ? 'raccolta' : 'albero'}">Scegli un trick</a>`);
}
document.addEventListener('change', async (e) => { if (e.target.id !== 'carica') return; const f = e.target.files[0], k = e.target.dataset.k; e.target.value = ''; if (!f) return; if (f.type && !f.type.startsWith('video/')) return avviso('Questo non è un video'); if (PROVA) { S.vid[k] = Date.now(); vai(); return avviso('Masterato, solo per prova: il video non si salva'); } if (f.size > 300e6) return avviso('Troppo pesante: taglialo sotto i 300 MB'); avviso('Salvo il video');
  try { navigator.storage?.persist?.().catch(() => {}); await conV('readwrite', (s) => s.add({ k, t: f.lastModified || Date.now(), b: f })); } catch { avviso('Non ci sta: libera spazio sul telefono'); return video(); }
  const nuovo = !Object.hasOwn(S.vid, k); if (nuovo) { S.vid[k] = Date.now(); salva(); } if (nuovo && fatto(k)) { badgeSpot(k); vai(); festaBadge(k); } else { avviso(fatto(k) ? 'Video salvato' : 'Video salvato: chiudi il trick e l’adesivo è tuo'); video(); } });
/* ---------- video che la crew può vedere ---------- */
// online va solo quello che uno sceglie: i primi 15 secondi, alleggeriti e senza audio. Rifacendolo sparisce anche la posizione nascosta nel file
const DURATA = 15, fileV = (v) => `${v.u}/${v.id}.${v.ext}`, jpgV = (v) => `${v.u}/${v.id}.jpg`;
const videoCrew = () => O.crew ? O.video.filter((v) => v.crew === O.crew.id && (v.u === O.u.id || chi(v.u))) : [], mioOnline = (k) => videoCrew().find((v) => v.u === O.u.id && v.k === k);
async function caricaVideo() {
  const { data: l, error } = await O.sb.from('video').select('*').order('creato', { ascending: false }).limit(200); colpa(error);
  O.video = l.filter((x) => x.pronto && valida(x.trick)).map((x) => ({ id: x.id, u: x.utente, crew: x.crew_id, k: x.trick, ext: x.estensione, nasc: x.nascosto, t: +new Date(x.creato) }));
}
const viaFile = async (l) => { if (l.length) try { await O.sb.storage.from('video').remove(l.flatMap((v) => [fileV(v), jpgV(v)])); } catch { /* resta lì, ma non lo vede nessuno */ } };
async function fotoVideo() { // le copertine stanno in una cartella chiusa: si aprono con un link che scade
  const l = $$('img[data-vf]'); if (!l.length || !O.sb) return; const v = [...new Set(l.map((i) => i.dataset.vf))].filter((p) => !(O.url['v/' + p]?.t > Date.now()));
  if (v.length) try { const { data } = await O.sb.storage.from('video').createSignedUrls(v, 1800); (data || []).forEach((d) => { if (d.signedUrl) O.url['v/' + d.path] = { u: d.signedUrl, t: Date.now() + 15e5 }; }); } catch { /* senza rete */ }
  l.forEach((i) => { const u = O.url['v/' + i.dataset.vf]?.u; if (u && i.isConnected) i.src = u; });
}
const PLAY = '<span class="playV"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 4L20 12L7 20Z" fill="currentColor"/></svg></span>';
const cassettaH = (dove_, k, n, sotto, id) => `<button class="manif cassV" data-a="guarda" data-k="${id}" aria-label="Guarda ${nome(k)}${n ? ' di ' + n : ''}" style="--c:${COL[mondo(k)]}"><span class="ring">${dove_}${PLAY}${n ? `<strong class="chi sx st">${n}</strong>` : ''}</span><span class="sottoV"><strong class="st">${nome(k)}</strong><small>${sotto}</small></span></button>`;
const filaV = (l, chiNo) => `<div class="filaV">${l.map((v) => cassettaH(`<img data-vf="${jpgV(v)}" alt="">`, v.k, chiNo ? '' : v.u === O.u.id ? 'Tu' : chi(v.u).n, v.nasc ? 'Nascosto: segnalato' : quantoFa(v.t), v.id)).join('')}</div>`;
const videoHome = () => { const l = videoCrew(); return `${O.crew ? `<h2 class="st">Video della crew</h2>${l.length ? filaV(l.slice(0, 20)) : '<section class="card"><strong class="st">Ancora nessun video</strong><p style="margin:6px 0 12px">Apri un trick che hai chiuso, carica il video e tocca «Fallo vedere alla crew».</p><a class="b" href="#raccolta">Scegli un trick</a></section>'}` : ''}<div id="mieiV" hidden></div>`; };
let localiV = [], giroM = 0;
async function mieiV() { // in home: gli ultimi video che stanno su questo telefono
  localiV.forEach((v) => URL.revokeObjectURL(v.u)); localiV = []; const b = $('#mieiV'); if (!b) return; const mio = ++giroM; let l; try { l = await conV('readonly', (s) => s.getAll()); } catch { return; }
  if (mio !== giroM || !b.isConnected) return; l = l.filter((v) => valida(v.k)).sort((x, y) => y.t - x.t).slice(0, 8); if (!l.length) return; localiV = l.map((v) => ({ id: 'l' + v.id, k: v.k, t: v.t, u: URL.createObjectURL(v.b) }));
  b.innerHTML = `<div class="riga tra" style="margin:30px 0 12px"><h2 class="st">I tuoi video</h2><a class="lk" href="#diario">Tutti</a></div><div class="filaV">${localiV.map((v) => cassettaH(`<video src="${v.u}#t=0.1" muted playsinline preload="metadata"></video>`, v.k, '', quantoFa(v.t), v.id)).join('')}</div>`; b.hidden = false;
}
// lo schermo per guardarli
const cinema = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'cinema', hidden: true })); cinema.setAttribute('role', 'dialog'); cinema.setAttribute('aria-modal', 'true'); cinema.setAttribute('aria-label', 'Video'); let daDove = null;
async function guarda(id) {
  const loc = localiV.find((v) => v.id === id), v = loc || O.video.find((x) => x.id === id) || (O.modV || []).find((x) => x.id === id), delMod = !loc && !O.video.some((x) => x.id === id); if (!v) return; const mio = !loc && v.u === O.u.id; daDove = document.activeElement;
  cinema.innerHTML = `<div class="cimaC"><span><strong class="st">${nome(v.k)}</strong><small>${loc ? 'Su questo telefono' : delMod ? `Di ${v.n}, segnalato` : `${mio ? 'Tuo' : chi(v.u)?.n || ''}, ${quantoFa(v.t)}`}</small></span><button class="chiudiT" data-a="chiudic" aria-label="Chiudi il video">${sv('<path d="M6 6L18 18M18 6L6 18"/>', 24, 3.5)}</button></div><div class="schermoC"><p>Arriva…</p></div><div class="piediC"><a class="b" href="#t-${v.k}">Vai al trick</a>${loc || delMod ? '' : mio ? `<button class="b c" data-a="toglic" data-k="${v.id}">Togli dalla crew</button>` : `<button class="b c" data-a="segnalav" data-k="${v.id}">Segnala</button>`}</div>`;
  cinema.hidden = false; app.inert = nav.inert = true; document.documentElement.classList.add('fermo_'); $('.chiudiT', cinema).focus(); let u = loc?.u || (O.url['v/' + fileV(v)]?.t > Date.now() ? O.url['v/' + fileV(v)].u : '');
  if (!u) try { const { data, error } = await O.sb.storage.from('video').createSignedUrl(fileV(v), 1800); colpa(error); u = data.signedUrl; O.url['v/' + fileV(v)] = { u, t: Date.now() + 15e5 }; } catch (e) { const p = $('.schermoC p', cinema); if (p) p.textContent = perche(e); return; }
  const b = $('.schermoC', cinema); if (cinema.hidden || !b || $('.cimaC .st', cinema).textContent !== nome(v.k)) return; const q = Object.assign(document.createElement('video'), { controls: true, playsInline: true, loop: true, muted: !loc, src: u }); q.onerror = () => { b.innerHTML = '<p>Questo telefono non riesce ad aprirlo.</p>'; }; b.replaceChildren(q); q.play().catch(() => {});
}
function chiudiCinema() { if (cinema.hidden) return; cinema.hidden = true; cinema.innerHTML = ''; app.inert = nav.inert = false; document.documentElement.classList.remove('fermo_'); if (daDove?.isConnected) daDove.focus({ preventScroll: true }); }
addEventListener('hashchange', chiudiCinema); cinema.addEventListener('click', (e) => { if (e.target.closest('a')) chiudiCinema(); }); document.addEventListener('keydown', (e) => { if (e.key === 'Escape') chiudiCinema(); });
// rifà il video più leggero: lo riproduce su una tela e lo registra. Dura quanto il video.
// [formato, bit al secondo per 960×540]: con il profilo alto bastano meno della metà dei bit a pari qualità; quelli vecchi ne vogliono di più
const FORMATI = [['video/mp4;codecs=avc1.640028', 1.05e6], ['video/mp4;codecs=avc1.4D401F', 1.2e6], ['video/mp4', 1.3e6], ['video/mp4;codecs=avc1.42E01E', 1.6e6], ['video/webm;codecs=vp9', 1e6], ['video/webm', 1.6e6]];
async function alleggerisci(file, dico) {
  const [tipo, bit] = typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream ? [] : FORMATI.find(([t]) => MediaRecorder.isTypeSupported(t)) || []; if (!tipo) throw new Error('vecchio');
  const u = URL.createObjectURL(file), v = Object.assign(document.createElement('video'), { muted: true, playsInline: true, preload: 'auto', src: u }); v.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'; document.body.append(v);
  try {
    await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error('formato')); setTimeout(() => no(new Error('formato')), 15000); });
    const k = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight)), pari = (n) => Math.max(2, Math.round(n * k / 2) * 2), [c, x] = tela0(pari(v.videoWidth), pari(v.videoHeight)), fine = Number.isFinite(v.duration) ? Math.min(DURATA, v.duration) : DURATA, pezzi_ = []; let jpg = null, scatto = false;
    x.imageSmoothingQuality = 'high'; x.drawImage(v, 0, 0, c.width, c.height); const rec = new MediaRecorder(c.captureStream(30), { mimeType: tipo, videoBitrateMode: 'variable', videoBitsPerSecond: Math.max(5e5, Math.round(bit * c.width * c.height / 518400)) }); rec.ondataavailable = (e) => { if (e.data.size) pezzi_.push(e.data); };
    const finito = new Promise((ok, no) => { rec.onstop = ok; rec.onerror = () => no(new Error('formato')); }), foto_ = () => { scatto = true; const q = Math.min(1, 560 / Math.max(c.width, c.height)), [d, y] = tela0(Math.round(c.width * q), Math.round(c.height * q)); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, d.width, d.height); d.toBlob((b) => { jpg = b; }, 'image/jpeg', .74); }; /* la copertina si vede piccola */ rec.start(500); v.play().catch(() => {});
    await new Promise((ok, no) => { let ultimo = performance.now(), t0 = -1; const giro = () => { if (document.hidden) return no(new Error('sospeso')); if (v.paused && !v.ended && v.currentTime < fine) v.play().catch(() => {}); // certi browser lo mettono in pausa da soli
      if (v.currentTime !== t0) { t0 = v.currentTime; ultimo = performance.now(); } else if (performance.now() - ultimo > 8000) return no(new Error('formato')); x.drawImage(v, 0, 0, c.width, c.height); if (!scatto && v.currentTime >= fine * .45) foto_(); dico?.(Math.min(99, Math.round(v.currentTime / fine * 100))); if (v.ended || v.currentTime >= fine) return ok(); let via = false; const poi = () => { if (!via) { via = true; giro(); } }; requestAnimationFrame(poi); setTimeout(poi, 80); }; giro(); });
    if (!scatto) foto_(); rec.stop(); await finito; for (let i = 0; !jpg && i < 40; i++) await new Promise((ok) => setTimeout(ok, 50)); const b = new Blob(pezzi_, { type: tipo.split(';')[0] }); if (!b.size || !jpg) throw new Error('formato'); if (b.size > 118e5) throw new Error('pesante'); return { b, jpg, ext: tipo.includes('mp4') ? 'mp4' : 'webm' };
  } finally { v.pause(); v.remove(); URL.revokeObjectURL(u); }
}
const PERCHEV = { vecchio: 'Questo telefono non riesce a prepararlo: aggiornalo e riprova', formato: 'Non riesco a leggere questo video', pesante: 'Troppo pesante anche alleggerito: prova con un video più corto', sospeso: 'Interrotto: tieni aperta l’app mentre lo preparo' };
let mandoV = false;
async function mandaVideo(id) {
  if (mandoV) return avviso('Ne sto già mandando uno'); const b = $(`[data-a="mandav"][data-k="${id}"]`), dico = (t) => { if (b?.isConnected) b.textContent = t; }; mandoV = true; if (b) b.disabled = true; let riga = null;
  try {
    const f = await conV('readonly', (s) => s.get(+id)); if (!f) throw new Error('formato'); const p = await alleggerisci(f.b, (n) => dico(`Lo preparo: ${n}%`)); dico('Lo mando'); const vecchi = O.video.filter((v) => v.u === O.u.id && v.k === f.k);
    for (const v of vecchi) { await viaFile([v]); colpa((await O.sb.from('video').delete().eq('id', v.id)).error); }
    const nuovo = { id: crypto.randomUUID(), u: O.u.id, k: f.k, ext: p.ext }; colpa((await O.sb.from('video').insert({ id: nuovo.id, utente: nuovo.u, crew_id: O.crew.id, trick: f.k, estensione: p.ext })).error); riga = nuovo; const su = O.sb.storage.from('video');
    for (const [n, q, t] of [[fileV(nuovo), p.b, p.b.type], [jpgV(nuovo), p.jpg, 'image/jpeg']]) colpa((await su.upload(n, q, { contentType: t })).error);
    colpa((await O.sb.from('video').update({ pronto: true }).eq('id', nuovo.id)).error); riga = null; await caricaVideo(); chiediV = 0; vai(); avviso('La crew lo vede');
  } catch (e) { if (riga) { await viaFile([riga]); try { await O.sb.from('video').delete().eq('id', riga.id); } catch { /* resta non pronto: non lo vede nessuno */ } } avviso(PERCHEV[e?.message] || perche(e)); if (b?.isConnected) { b.disabled = false; b.textContent = 'Riprova'; } }
  mandoV = false;
}
async function togliVideo(v) { if (PROVA) { O.video = O.video.filter((x) => x.id !== v.id); vai(); return avviso('Tolto, solo per prova'); } try { await viaFile([v]); colpa((await O.sb.from('video').delete().eq('id', v.id)).error); await caricaVideo(); if (O.video.some((x) => x.id === v.id)) throw new Error('rimasto'); chiudiCinema(); vai(); avviso('La crew non lo vede più'); } catch (e) { avviso(perche(e)); } }
let chiediV = 0; // il video per cui sto chiedendo conferma
const crewV = (v) => { if (!O.crew || PROVA || !fatto(v.k)) return ''; const su = mioOnline(v.k); return chiediV === v.id ? `<div class="chiediV"><p>Lo vedrà solo la tua crew. Mando i primi ${DURATA} secondi, alleggeriti e senza audio. Se si riconosce qualcun altro, chiedigli prima se va bene.</p><div class="riga"><button class="b c" data-a="nonv">Lascia stare</button><button class="b" data-a="mandav" data-k="${v.id}">Mandalo</button></div></div>` : `<button class="b c" style="width:100%" data-a="condv" data-k="${v.id}">${su ? 'Metti questo al posto di quello che vede la crew' : 'Fallo vedere alla crew'}</button>`; };
// chi aveva già caricato video prima dei badge li ritrova sbloccati
async function recuperaVideo() { if (PROVA) return; try { const l = await conV('readonly', (s) => s.getAll()); let n = 0; for (const v of l) if (valida(v.k) && !Object.hasOwn(S.vid, v.k)) { S.vid[v.k] = v.t || Date.now(); n++; } if (n) { salva(); vai(); } } catch { /* niente video qui */ } }
/* ---------- cartolina ---------- */
let foto = null;
async function disegna(c) { // {icone, titolo, sopra, righe}
  const t = c.due || attuale(), [gr, tt] = await Promise.all(['grip.webp', 'th.webp'].map(carica)); await Promise.all(immagini(t).map(carica));
  await Promise.all(['800 100px "Grenze Gotisch"', '900 60px Archivo'].map((f) => document.fonts.load(f).catch(() => {})));
  const W = 1080, H = 1920, cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = cv.getContext('2d'), GO = '"Grenze Gotisch",Georgia,serif', AR = 'Archivo,Arial,sans-serif';
  const sfuma = (def, w, h) => { const m = def.match(/#[0-9a-f]{6}/g) || ['#161517'], g = x.createLinearGradient(0, 0, def.includes('115deg') || def.includes('100deg') ? w : 0, h); m.forEach((q, i) => { if (/repeating|50%,/.test(def)) { g.addColorStop(i / m.length, q); g.addColorStop((i + 1) / m.length, q); } else g.addColorStop(m.length > 1 ? i / (m.length - 1) : 0, q); }); return g; };
  x.fillStyle = '#161517'; x.fillRect(0, 0, W, H); if (GRIP[S.grip][2]) { x.fillStyle = sfuma(GRIP[S.grip][2], W, H); x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(12,11,13,.5)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'screen'; }
  x.fillStyle = x.createPattern(gr, 'repeat'); x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
  // quattro strisce di vernice, come i rami dell'albero
  x.lineWidth = 26; ['F', 'R', 'B', 'M'].forEach((w, i) => { x.strokeStyle = PV[w]; x.beginPath(); x.moveTo(-40, 1290 + i * 44); x.bezierCurveTo(300, 1290 + i * 44, 420, 1690 + i * 44, 1140, 1560 + i * 44); x.stroke(); });
  const appendi = (q, bw, cx, cy, a) => { const d = dipinta(q, bw, 'tutto'); x.save(); x.translate(cx, cy); x.rotate(a); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50; x.shadowOffsetX = -20; x.shadowOffsetY = 26; x.drawImage(d, -d.width / 2, -d.height / 2); x.restore(); };
  if (c.due) { // prima e dopo
    appendi({ ...t, u: {}, tav: [] }, 330, 285, 1010, -.05); appendi(t, 330, 795, 1010, .05); x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = `800 128px ${GO}`; x.fillText('Prima e dopo', 68, 220); x.font = `700 44px ${AR}`; x.fillText(c.sopra, 72, 292); x.textAlign = 'right'; x.font = `800 96px ${GO}`; x.fillText(c.righe[0], 1008, 1800); x.font = `600 38px ${AR}`; x.fillText(c.righe[1], 1008, 1852); x.textAlign = 'left';
    x.font = `800 96px ${GO}`; x.fillText('Skate Crew', 68, 1852); x.font = `600 38px ${AR}`; x.fillText(S.nome.slice(0, 20), 74, 1756); return new Promise((ok, no) => cv.toBlob((b) => b ? ok(b) : no(), 'image/jpeg', .92));
  }
  appendi(t, 378, 842, 1090, .17);
  x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = `700 44px ${AR}`; x.fillText(c.sopra, 72, 190);
  let z = 128; const spezza = () => { x.font = `800 ${z}px ${GO}`; const r = ['']; for (const p of c.titolo.split(' ')) { const n = (r.at(-1) + ' ' + p).trim(); if (x.measureText(n).width > 640 && r.at(-1)) r.push(p); else r[r.length - 1] = n; } return r; }; let rr = spezza(); while ((rr.length > 4 || rr.some((q) => x.measureText(q).width > 660)) && z > 60) { z -= 6; rr = spezza(); }
  rr.forEach((q, i) => x.fillText(q, 68, 190 + z + i * z * .92)); let yy = 190 + z + rr.length * z * .92;
  const n = c.icone.length, iz = n > 1 ? 218 : 430; c.icone.forEach((k, i) => { const q = ICONE.indexOf(k), l = tt.width / 8; x.drawImage(tt, q % 8 * l, (q >> 3) * l, l, l, 56 + i * iz * .92, yy - 20, iz, iz); }); yy += iz + 60;
  c.righe.forEach(([a, b]) => { x.font = `800 92px ${GO}`; x.fillText(a, 72, yy + 50); const w = x.measureText(a).width; x.font = `600 40px ${AR}`; x.fillText(b, 72 + w + 20, yy + 46); yy += 104; });
  x.font = `800 96px ${GO}`; x.fillText('Skate Crew', 68, 1836); x.font = `600 38px ${AR}`; x.fillText(S.nome.slice(0, 20), 74, 1740);
  return new Promise((ok, no) => cv.toBlob((b) => b ? ok(b) : no(), 'image/jpeg', .92));
}
async function cartolina(c) {
  avviso('Preparo la cartolina'); let b; try { b = await disegna(c); } catch { return avviso('Non riesco a crearla, riprova'); }
  if (foto) URL.revokeObjectURL(foto.u); foto = { u: URL.createObjectURL(b), f: new File([b], 'skate-crew.jpg', { type: 'image/jpeg' }) }; let può = false; try { può = !!navigator.canShare?.({ files: [foto.f] }); } catch { /* no */ }
  const p = $('#premio'); p.classList.add('cart'); $('#avviso').hidden = true; p.innerHTML = `<img src="${foto.u}" alt="Cartolina: ${esc(c.titolo)}"><p style="text-align:center">${può ? 'Pronta per le storie.' : 'Tieni premuta l’immagine per salvarla.'}</p><div class="riga">${può ? '<button class="b c" data-a="manda">Condividi</button>' : ''}<button class="b" data-a="dopo">Chiudi</button></div>`; p.hidden = false; $('.b', p).focus();
}
const A = {
  pez: (k, d) => { const t = suBanco(), l = PEZZI[d.d]; if (d.d === 'graf' ? !haGraf(+k) : l !== COLORI && l !== CARATTERI && l[k][1] > conti().lv) return; t[d.d] = +k; if (t === S) salva(); vai(); },
  versoS: (k) => { const t = suBanco(); t.girS = +k; if (t === S) salva(); vai(); }, aposto: () => { const t = suBanco(); Object.assign(t, dritta()); if (t === S) salva(); vai(); },
  fotovia: () => { const t = suBanco(); t.foto = 0; if (t === S) salva(); vai(); pulisciFoto(); },
  montala: () => {
    const ora_ = Date.now(), usata = S.tav.length || suQuesta(S).length || S.usi.tot; if (usata) S.muro.push({ id: ora_, nata: S.nata, fine: ora_, ...pezzi(S), tav: S.tav, u: usura() });
    okPezzi(S, bozza); S.tav = []; S.usi = {}; S.nata = ora_; S.lvn = conti().lv; bozza = null; scelto = -1; salva(); pulisciFoto(); location.hash = 'tavola'; avviso(usata ? 'Montata! La vecchia è sul muro' : 'Montata!');
  },
  primadopo: (k) => { const m = k ? S.muro.find((q) => q.id === +k) : null, t = m || attuale(), n = suQuesta(m || S).length; cartolina({ due: t, titolo: 'Prima e dopo', sopra: `Dal ${breve(inizioT(m || S))}${m ? ` al ${breve(m.fine)}` : ' a oggi'}`, righe: [String(n), n === 1 ? 'trick chiuso' : 'trick chiusi'] }); },
  sesvia: () => { S.ses = { t: Date.now(), ks: treOggi(), l: {}, n: [] }; salva(); vai(); scrollTo(0, 0); },
  sescambia: (k) => { const s = S.ses, i = +k; for (let q = 0; q < 30; q++) { const n = i === 2 ? caso(prossimi(8)) : treOggi()[i]; if (!s.ks.includes(n)) { s.ks[i] = n; break; } } salva(); vai(); },
  sesfine: () => { if (!archivia()) avviso('Sessione chiusa senza prove'); controlla(); salva(); vai(); scrollTo(0, 0); },
  cartses: () => { const d = S.diario.at(-1); cartolina({ icone: (d.n.length ? d.n : ['r-ollie']).slice(0, 3).map((k) => icone(k)[icone(k).length > 1 ? 1 : 0]), titolo: d.n.length === 1 ? nome(d.n[0]) : d.n.length ? d.n.length + ' trick nuovi' : 'Sessione finita', sopra: 'Sessione del ' + data(d.t), righe: [[d.ok, d.ok === 1 ? 'chiuso' : 'chiusi'], [d.giu, d.giu === 1 ? 'caduta' : 'cadute'], [conti().lv, 'livello']].map((q) => q.map(String)) }); },
  cartolina: (k) => { const x = conti(), c = S.prove[k]?.[1] || 0; cartolina({ icone: icone(k), titolo: nome(k), sopra: 'Chiuso il ' + data(S.fatti[k]), righe: [[String(x.lv), 'livello'], [String(x.tot), 'trick chiusi'], ...(c ? [[String(c), c === 1 ? 'caduta per arrivarci' : 'cadute per arrivarci']] : [])] }); },
  manda: async () => { try { await navigator.share({ files: [foto.f] }); } catch (e) { if (e.name !== 'AbortError') avviso('Tieni premuta l’immagine per salvarla'); } },
  vidvia: async (k, d, b) => { if (PROVA) return avviso('Sei in prova: i tuoi video veri non si toccano'); if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Sicuro? Tocca ancora'; return; } try { await conV('readwrite', (s) => s.delete(+k)); } catch { avviso('Non riesco a eliminarlo'); } video(); },
  dadomodo: (k) => { S.dado = k; uscito = null; salva(); vai(); },
  tira: () => { if (gira) return; const fine = tira(), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; if (calmo) { uscito = fine; vai(); return; } gira = true; let n = 0; const t = setInterval(() => { uscito = ++n > 7 ? fine : tira(); if (n > 7) { clearInterval(t); gira = false; navigator.vibrate?.(40); } if (ora === 'dado') vai(); }, 90); },
  dcado: () => A.cado(uscito), dchiudo: () => { A.provo(uscito); if ($('#premio').hidden) avviso('Chiuso! Tira ancora'); },
  scossa: async () => { try { if (DeviceMotionEvent.requestPermission && await DeviceMotionEvent.requestPermission() !== 'granted') return avviso('Permesso negato: tocca il dado'); } catch { return avviso('Qui non funziona: tocca il dado'); } scossa = true; let ult = 0; addEventListener('devicemotion', (e) => { const a = e.accelerationIncludingGravity; if (!a || ora !== 'dado' || Date.now() - ult < 1500) return; if (Math.hypot(a.x, a.y, a.z) > 24) { ult = Date.now(); A.tira(); } }); vai(); },
  linok: () => { S.lin ||= nuovaLinea(1); const l = S.lin; segna(l.ks[l.i], 0); if (S.prove[l.ks[l.i]][0] >= 5 && !fatto(l.ks[l.i])) chiudi(l.ks[l.i], true); l.i++; if (l.i >= l.ks.length) { S.extra += l.g * 20; S.linee++; } controlla(); salva(); vai(); },
  lincado: () => { S.lin ||= nuovaLinea(1); const l = S.lin; segna(l.ks[l.i], 1); l.i = 0; l.giu++; controlla(); salva(); vai(); },
  lincambia: () => { S.lin = nuovaLinea(S.lin?.g || 1); salva(); vai(); }, linpros: () => { S.lin = nuovaLinea(S.lin.g + 1); salva(); vai(); scrollTo(0, 0); },
  piede: (k) => { S.goofy = k === '1'; const n = $('#nome')?.value; if (S.nome) salva(); vai(); if (n) $('#nome').value = n; },
  racv: (k) => { racV = k; vai(); }, racf: (k) => { racF = k; vai(); }, racw: (k) => { racW = k; vai(); },
  filtrov: (k) => { filtroV = k; vai(); }, linea_: (k) => { if (S.linea === k && location.hash === '#albero') return; S.linea = k; schedaA = false; salva(); latoS = 0; giroC = 0; if (['combo', 'raccolta', 'elenco'].includes(dove()[0])) return vai(); sel = null; if (location.hash === '#albero') { vai(); verso($(`.nodo[data-k="${sel}"]`)); } else location.hash = 'albero'; },
  filtro: (k) => { filtro = k; vai(); }, chiudit: () => chiudiScheda(), nodo: (k) => { if (schedaA && sel === +k) return chiudiScheda(); schedaA = true; sel = +k; latoS = Math.max(0, NODI[sel].ks.findIndex((x) => !fatto(x))); vai(); apriScheda(); }, latos: (k) => { latoS = +k; vai(); },
  stadio: (k, d) => { const era = vicino(k) ? 'vicino' : inProva(k) ? 'provo' : ''; delete S.vic[k]; S.prova = S.prova.filter((x) => x !== k); if (era !== d.d) { S.prova.push(k); if (d.d === 'vicino') S.vic[k] = Date.now(); } salva(); vai(); },
  salta: (k) => { schedaA = false; const i = NODI.findIndex((n) => n.g === +k && !nodoOk(n)); sel = i < 0 ? NODI.findIndex((n) => n.g === +k) : i; vai(); verso($(`.nodo[data-k="${sel}"]`)); },
  park: (k) => { parkS = parkS === k ? '' : k; vai(); $(`.scena polygon[data-k="${k}"]`)?.focus({ preventScroll: true }); }, parkv: (k) => { S.linea = k === 'V' ? 'V' : 'S'; racW = k; racV = 'trick'; racF = 'miei'; salva(); location.hash = 'raccolta'; },
  menu: () => { if (menuSu) chiudiMenu(); else apriMenu(); },
  spunta: (k) => { if (fatto(k)) riapri(k); else { oggiSkato(k); chiudi(k); if (dove()[0] === 'trick') scrollTo(0, 0); } vai(); },
  riapri: (k) => { riapri(k); vai(); }, indietro: () => { if (passi > 0) history.back(); else location.hash = 'albero'; },
  cado: (k) => { segna(k, 1); controlla(); salva(); vai(); },
  provo: (k) => { const v = segna(k, 0); if (v[0] >= 5 && !fatto(k)) chiudi(k); else { controlla(); salva(); } vai(); },
  per: (k) => { per = k; vai(); },
  qsett: (k) => { qualeS = +k; vai(); }, cartsett: (k) => { const w = contaS(+k), t = w.nuovi.length; cartolina({ icone: (t ? w.nuovi : ['r-ollie']).slice(0, 3).map((q) => icone(q)[icone(q).length > 1 ? 1 : 0]), titolo: t ? `${t} trick ${plur(t, 'nuovo', 'nuovi')}` : 'In skate anche questa settimana', sopra: `Settimana ${daA(w.q)}`, righe: [[w.giorni, plur(w.giorni, 'giorno in skate', 'giorni in skate')], [w.punti, 'punti'], ...(w.vinte ? [[w.vinte, plur(w.vinte, 'sfida vinta', 'sfide vinte')]] : []), ...(w.crew.length && t ? [[`${w.posto}°`, 'nella crew']] : [])].map((q) => q.map(String)) }); },
  aprialtri: (k) => { if (!APERTI.delete(k)) APERTI.add(k); vai(); }, crewv: (k) => { vistaC = k; vai(); }, versosfide: () => { vistaC = 'sfide'; location.hash = 'crew'; }, base: (k) => { if (S.basi[k]) delete S.basi[k]; else S.basi[k] = Date.now(); salva(); vai(); },
  nuovoduello: (k) => { bd = k ? { chi: k } : null; location.hash = 'duello'; }, dchi: (k) => { bd = { chi: k }; vai(); }, dmodo: (k) => { bd.modo = k; vai(); }, dmio: (k) => { bd.mio = k; vai(); },
  dsuo: () => { const l = mazzo(amici().find((m) => m.id === bd.chi)).suoi; bd.suo = l[(l.indexOf(bd.suo) + 1) % l.length]; vai(); },
  lancia: () => { if (O.u) return lanciaVera(); crew().duelli.push({ t: Date.now(), chi: bd.chi, mio: bd.mio, suo: bd.suo }); if (!S.prova.includes(bd.mio)) S.prova.push(bd.mio); bd = null; vistaC = 'sfide'; salva(); location.hash = 'crew'; avviso('Sfida lanciata'); },
  accetta: () => { const p = proposta(); if (!p) return; crew().duelli.push({ t: Date.now(), chi: p.m.id, mio: p.mio, suo: p.suo }); if (!S.prova.includes(p.mio)) S.prova.push(p.mio); salva(); vai(); avviso('Sfida accettata'); },
  rispetto: (k) => { if (O.u) return daiRispetto(k); if (!rispetto.delete(k)) rispetto.add(k); vai(); },
  cambiaob: (k) => { const o = obiettivo(per, k); bo = { chi: k, t: o.t, q: o.q, k: o.k }; location.hash = 'obiettivo'; },
  obt: (k) => { bo.t = k; vai(); }, obk: (k) => { bo.k = k; vai(); }, obq: (k) => { bo.q = +k; vai(); },
  fissa: () => { const g = bo.chi === 'g', ms = g ? tutti() : [io()], q = periodo(per), t = bo.t; if (!g && crew().presi.includes(q.id)) { avviso('Questo l’hai già centrato'); location.hash = 'crew'; return; } const cas = g && O.crew ? O.crew : crew(); cas.ob[per][bo.chi] = t === 'k' ? { id: q.id, t, q: 1, n: 1, k: bo.k } : { id: q.id, t, q: bo.q, n: taglie(ms, t, per, ms.reduce((a, m) => a + misura(m, t, q.da, q.a), 0))[bo.q] }; bo = null; salva(); if (g && O.crew) salvaObCrew(); location.hash = 'crew'; avviso('Obiettivo fissato'); },
  quanto: (k) => { quanto = k; vai(); }, dovec: (k) => { doveC = k; vai(); }, altrac: () => { giroC++; vai(); },
  passo: (k) => { passo = k; vai(); }, tuttic: () => { tuttiC = !tuttiC; vai(); },
  cset: (k, d) => { if (d.d === 'w') { C.g = k === 'M' ? 'manual' : MAN[C.g] ? k + '5050' : k + C.g.slice(1); } else C[d.d] = k; const v = entraG(C.i, C.g, C.l, C.s); if (v !== C.i) { avviso(`Con questo slide il corpo gira insieme alla tavola: si chiama ${ENTRATE[v][0].toLowerCase()}`); C.i = v; } vai(); },
  provala: (k) => { if (!fatto(k) && !S.prova.includes(k)) { S.prova.push(k); salva(); } location.hash = 't-' + k; },
  cambia: () => { S.sett.ks = treSfide(); salva(); vai(); },
  lettera: (k) => { const g = S.sk; if (vince(g) >= 0 || g.g[k].l > 4) return; g.g[k].l++; g.st.push(+k); const w = vince(g); if (w >= 0) { S.giocate++; if (!w) S.vinte++; controlla(); } salva(); vai(); },
  annulla: () => { const g = S.sk, w = vince(g), i = g.st.pop(); if (i === undefined) return; if (w >= 0) { S.giocate--; if (!w) S.vinte--; } g.g[i].l--; salva(); vai(); },
  rivincita: () => { S.sk.g.forEach((p) => { p.l = 0; }); S.sk.st = []; salva(); vai(); },
  skfine: () => { S.sk = null; salva(); vai(); },
  mostra: (k) => { mostra = k; scelto = -1; vai(); scrollTo({ top: 0, behavior: 'smooth' }); },
  attacca: (k) => { attacca(k); mostra = k; $('#premio').hidden = true; if (location.hash === '#tavola') vai(); else location.hash = 'tavola'; premio(); },
  dopo: () => { $('#premio').hidden = true; premio(); },
  stk: (k) => { const s = S.tav[scelto]; if (!s) return; if (k === 'gira') s.g = (s.g + 15) % 360; if (k === 'piu') s.z = Math.min(.9, s.z + .06); if (k === 'meno') s.z = Math.max(.18, s.z - .06); if (k === 'sopra') { S.tav.splice(scelto, 1); S.tav.push(s); scelto = S.tav.length - 1; } if (k === 'via') { S.tav.splice(scelto, 1); scelto = -1; } if (k === 'ok') scelto = -1; salva(); vai(); },
  copia: async () => { const t = JSON.stringify(S); try { await navigator.clipboard.writeText(t); avviso('Copiato: mandalo a te stesso'); } catch { const i = $('#inc'); i.value = t; i.select(); avviso('Copia il testo selezionato'); } },
  incolla: () => { let x; try { x = JSON.parse($('#inc').value); } catch { x = null; } if (!x || !x.fatti || !x.nome) return avviso('Questo testo non contiene progressi'); S = pulisci(x); salva(); sel = null; vai(); avviso('Progressi ripristinati'); },
  canc: () => { vuoiCancellare = true; vai(); }, cancno: () => { vuoiCancellare = false; vai(); },
  cancsi: () => { vuoiCancellare = false; const g = S.goofy; S = NUOVO(); S.goofy = g; sel = null; salva(); location.hash = 'home'; vai(); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) { e.preventDefault(); A[b.dataset.a](b.dataset.k, b.dataset, b); } });
document.addEventListener('submit', (e) => { e.preventDefault();
  if (e.target.id === 'via') { const n = $('#nome').value.trim(); if (!n) { avviso('Scrivi il tuo nome'); return $('#nome').focus(); } S.nome = n; salva(); location.hash = 'home'; vai(); }
  if (e.target.id === 'skate') { const a = $('#amici').value.split(',').map((n) => n.trim().slice(0, 14)).filter(Boolean).slice(0, 7); if (!a.length) { avviso('Serve almeno un amico'); return $('#amici').focus(); } S.sk = { g: [S.nome, ...a].map((n) => ({ n, l: 0 })), st: [] }; salva(); vai(); } });
document.addEventListener('input', (e) => { if (e.target.id === 'cerca') { cerca = e.target.value; $('#lista').innerHTML = lista(); } });
document.addEventListener('change', (e) => { if (e.target.id === 'nome2') { const n = e.target.value.trim(); if (n) { S.nome = n; salva(); avviso('Nome cambiato'); } } });
// trascinare gli sticker
let tr = null;
app.addEventListener('pointerdown', (e) => { const t = e.target.closest('#tav'); if (!t) return; const b = e.target.closest('[data-i]'), i = b ? +b.dataset.i : -1; if (i < 0) { if (scelto >= 0) { scelto = -1; vai(); } return; } e.preventDefault(); const r = t.getBoundingClientRect(), s = S.tav[i]; tr = { i, r, b, dx: s.x * r.width - (e.clientX - r.left), dy: s.y * r.width - (e.clientY - r.top) }; try { t.setPointerCapture(e.pointerId); } catch { /* ok */ } });
app.addEventListener('pointermove', (e) => { if (!tr) return; const s = S.tav[tr.i], w = tr.r.width, z = s.z * w; s.x = Math.min(1, Math.max(0, (e.clientX - tr.r.left + tr.dx) / w)); s.y = Math.min(RAP - .05, Math.max(.05, (e.clientY - tr.r.top + tr.dy) / w)); tr.b.style.left = s.x * w - z / 2 + 'px'; tr.b.style.top = s.y * w - z / 2 + 'px'; const c = tr.i === scelto && $('#tav .cornice'); if (c) { c.style.left = tr.b.style.left; c.style.top = tr.b.style.top; } });
const molla = () => { if (!tr) return; scelto = tr.i; tr = null; salva(); vai(); };
app.addEventListener('pointerup', molla); app.addEventListener('pointercancel', molla);
app.addEventListener('keydown', (e) => { const b = e.target.closest('#tav [data-i]'); if (!b) return; const i = +b.dataset.i, d = { ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.04], ArrowDown: [0, .04], Enter: [0, 0], ' ': [0, 0] }[e.key]; if (!d) return; e.preventDefault(); S.tav[i].x += d[0]; S.tav[i].y += d[1]; scelto = i; salva(); vai(); $(`#tav [data-i="${i}"]`)?.focus(); });
let passi = -1; addEventListener('hashchange', () => { passi++; vuoiCancellare = false; vai(); });
let larg = innerWidth; addEventListener('resize', () => { if (innerWidth !== larg) { larg = innerWidth; vai(); } });

/* ---------- account e crew online (solo sul sito) ---------- */
// La chiave qui sotto è fatta per stare nell'app: da sola non apre niente, i permessi li decide il database (cartella supabase).
const LEGGE = { sb: null }; const VERDE = '#6C97FF #FF7D93 #35BE9B #F2BD2C #B78BFF #C9C2B4 #4FD0E0 #FF9F6B #9BE07A #F29BE0'.split(' ');
const etichetta = () => { try { return JSON.parse(localStorage.getItem(CH + '-online')) || null; } catch { return null; } }, segnaOnline = () => { try { localStorage.setItem(CH + '-online', JSON.stringify({ id: O.u.id, u: S.u })); } catch { /* niente */ } };
const inCasa = () => { try { localStorage.setItem(CH, JSON.stringify(S)); } catch { /* niente */ } };
function libreria() { return LEGGE.sb ||= new Promise((ok, no) => { const t = document.createElement('script'); t.src = 'supabase.js'; t.onload = () => { O.sb = supabase.createClient(ONLINE.url, ONLINE.chiave, { auth: { storageKey: CH + '-accesso', detectSessionInUrl: false } }); ok(O.sb); }; t.onerror = () => { LEGGE.sb = null; no(new Error('rete')); }; document.head.append(t); }); }
async function avvia() { // all'apertura: se c'è già un accesso, riprende da lì
  if (!SITO) return; let c; try { c = localStorage.getItem(CH + '-accesso'); } catch { /* niente */ } if (!c) return;
  try { const sb = await libreria(), { data: { session } } = await sb.auth.getSession(); if (session) await dentro(session.user); } catch { O.stato = 'Senza rete: salvo sul telefono'; }
}
async function dentro(u) { if (PROVA) return; O.u = { id: u.id, email: u.email, meta: u.user_metadata || {} }; await allinea(); await ruolo(); await caricaCrew(); sel = null; vai(); }
const colpa = (e) => { if (e) throw e; };
async function allinea() {
  if (PROVA) return;
  const { data: r, error } = await O.sb.from('progressi').select('stato,aggiornato').eq('id', O.u.id).maybeSingle(); colpa(error);
  if (PROVA) return; const t = etichetta(), altri = t && t.id !== O.u.id; // su questo telefono c'erano i progressi di un'altra persona: non si mescolano
  if (!r) {
    if (altri || !S.nome) { const n = altri ? NUOVO() : S; n.nome = String(O.u.meta.nome || 'Skater').slice(0, 20); S = n; } S.u ||= Date.now(); inCasa(); const ora_ = new Date().toISOString();
    colpa((await O.sb.from('progressi').insert({ id: O.u.id, stato: S, almeno14: O.u.meta.almeno14 === true, aggiornato: ora_ })).error); O.vers = ora_; segnaOnline(); await esponi(); return;
  }
  O.vers = r.aggiornato; const x = pulisci(r.stato), n = altri ? x : unisci(x, S, t ? t.u : 0); if (!n.nome) n.nome = S.nome || String(O.u.meta.nome || 'Skater').slice(0, 20); S = n; inCasa(); if (S.u !== x.u) await invia(); else { segnaOnline(); await esponi(); } O.stato = 'Tutto salvato';
}
async function invia() {
  if (!O.u || PROVA) return; if (O.giro) { O.ancora = true; return; } O.giro = true;
  try { const c = JSON.parse(JSON.stringify(S)), v = new Date().toISOString(), { data: d, error } = await O.sb.from('progressi').update({ stato: c, aggiornato: v }).eq('id', O.u.id).eq('aggiornato', O.vers).select('aggiornato'); colpa(error);
    if (!d.length) { O.giro = false; await allinea(); vai(); return; } // cambiato da un altro telefono
    O.vers = d[0].aggiornato; try { localStorage.setItem(CH + '-online', JSON.stringify({ id: O.u.id, u: c.u })); } catch { /* niente */ } await esponi(); O.stato = 'Tutto salvato';
  } catch { O.stato = 'Senza rete: salvo sul telefono'; }
  O.giro = false; if (O.ancora) { O.ancora = false; invia(); }
}
function vetrina() { const m = io(), pr = {}; for (const k of S.prova.slice(-30)) if (S.prove[k]?.[0]) pr[k] = Math.min(5, S.prove[k][0]); return { F: S.fatti, giorni: [...m.giorni].sort().slice(-70), vid: Object.keys(S.vid), t: { ...pezzi(S), foto: 0, tav: S.tav.slice(-40), u: m.t.u }, ob: { s: obiettivo('s', 'io'), m: obiettivo('m', 'io') }, pr }; }
async function esponi() { colpa((await O.sb.from('profili').upsert({ id: O.u.id, nome: S.nome.trim().slice(0, 20) || 'Skater', vetrina: vetrina(), aggiornato: new Date().toISOString() })).error); }
function daVetrina(p, i) { // quello che arriva dagli altri si controlla tutto
  const v = p.vetrina && typeof p.vetrina === 'object' ? p.vetrina : {}, z = pulisci({ fatti: v.F && typeof v.F === 'object' ? v.F : {}, tav: v.t?.tav, crew: { ob: { s: { io: v.ob?.s }, m: { io: v.ob?.m } } } }), F = z.fatti, u = {}, pr = {}; for (const k in GRADI) u[k] = Math.min(GRADI[k], Math.max(0, Math.floor(+v.t?.u?.[k]) || 0));
  for (const k in v.pr || {}) if (valida(k)) pr[k] = Math.min(5, Math.floor(+v.pr[k]) || 0); const st = statoDi(F);
  return { id: p.id, vero: true, n: esc(String(p.nome).slice(0, 20)), c: VERDE[i % VERDE.length], F, giorni: new Set((Array.isArray(v.giorni) ? v.giorni : []).filter((g) => /^\d{4}-\d\d-\d\d$/.test(g))), pr, ob: { s: z.crew.ob.s.io, m: z.crew.ob.m.io }, ...st, t: { ...okPezzi({}, v.t && typeof v.t === 'object' ? v.t : {}), foto: 0, tav: okTav(v.t?.tav), u } };
}
async function caricaCrew() {
  if (!O.u) return; const { data: M, error } = await O.sb.from('membri').select('utente,crew_id,entrato').order('entrato'); colpa(error); const io_ = M.find((m) => m.utente === O.u.id); if (!io_) { O.crew = null; O.video = []; await caricaVideo().catch(() => {}); await ruolo(); O.amici = []; O.duelli = []; O.rispetti = []; O.spot = []; O.chiusi = []; O.ritrovi = []; return; }
  const [c, p, d, q] = await Promise.all([O.sb.from('crew').select('id,nome,codice,capo,obiettivi').single(), O.sb.from('profili').select('id,nome,vetrina').in('id', M.map((m) => m.utente)), O.sb.from('sfide').select('*').order('creata', { ascending: false }).limit(60), O.sb.from('rispetti').select('da,a,trick').order('quando', { ascending: false }).limit(300)]); for (const x of [c, p, d, q]) colpa(x.error);
  const ob = pulisci({ crew: { ob: c.data.obiettivi } }).crew.ob; O.crew = { id: c.data.id, nome: c.data.nome, codice: String(c.data.codice).replace(/[^A-Za-z0-9]/g, ''), capo: c.data.capo, ob: { s: { g: ob.s.g }, m: { g: ob.m.g } } };
  O.amici = M.filter((m) => m.utente !== O.u.id).map((m, i) => { const r = p.data.find((x) => x.id === m.utente); return r && daVetrina(r, i); }).filter(Boolean);
  O.duelli = d.data.filter((x) => valida(x.trick_da) && valida(x.trick_a) && !(x.stato === 'attesa' && Date.now() - new Date(x.creata) > SETTE)).map((x) => { const mia = x.da === O.u.id, T = (v) => v ? +new Date(v) : 0; return { id: x.id, mia, chi: mia ? x.a : x.da, stato: x.stato, fine: T(x.fine), t: x.fine ? T(x.fine) - SETTE : T(x.creata), mio: mia ? x.trick_da : x.trick_a, suo: mia ? x.trick_a : x.trick_da, tm: T(mia ? x.chiuso_da : x.chiuso_a), ts: T(mia ? x.chiuso_a : x.chiuso_da) }; }).reverse();
  O.rispetti = q.data.map((x) => ({ mio: x.da === O.u.id, a: x.a, k: x.trick })); await caricaSpot(); await caricaVideo(); chiudiDuelli(); const e0 = S.extra; obiettiviFatti(); if (S.extra !== e0) salva();
}
async function chiudiDuelli() { if (PROVA) return; // un trick di una sfida è chiuso: lo dice al server, che segna l'ora
  let n = 0; for (const d of O.duelli) if (d.stato === 'aperta' && !d.tm && !d.ts && !d.inv && S.fatti[d.mio] >= d.t && Date.now() < d.fine) { d.inv = true; const { error } = await O.sb.rpc('chiudi_sfida', { quale: d.id }); if (error) d.inv = false; else n++; }
  if (n) { await aggiorna(); const u = O.duelli.filter((d) => d.tm).sort((a, b) => b.tm - a.tm)[0]; if (u && esito(u) === 'vinta' && chi(u.chi)) avviso('Sfida vinta!'); }
}
const salvaObCrew = () => { if (O.crew && !PROVA) O.sb.from('crew').update({ obiettivi: O.crew.ob }).eq('id', O.crew.id).then(() => {}, () => {}); };
async function aggiorna() { if (!O.u || O.agg || PROVA) return; O.agg = true; try { await caricaCrew(); const v = dove()[0]; if (['crew', 'skater', 'home', 'spot', 'posto'].includes(v) && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) && $('#premio').hidden && cinema.hidden) vai(); } catch { /* riprova dopo */ } O.agg = false; }
setInterval(() => { if (O.u && !document.hidden && ['crew', 'skater', 'spot', 'posto'].includes(dove()[0])) aggiorna(); }, 45000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && O.u) aggiorna(); }); addEventListener('online', () => { if (O.u) invia(); else avvia(); });
const ERRORI = { troppi_problemi: 'Ne hai già mandati tanti oggi: riprova domani', troppe_righe: 'Hai raggiunto il massimo per questo account', sospeso: 'Il tuo account è sospeso: per ora non puoi stare in una crew', troppe_segnalazioni: 'Hai già mandato tante segnalazioni oggi: riprova domani', prima_i_file: 'I file non si sono cancellati: riprova', same_password: 'È la stessa di prima: scegline un’altra', otp_expired: 'Il link è scaduto: chiedine un altro', session_not_found: 'Il link è scaduto: chiedine un altro', reauthentication_needed: 'Esci, rientra e riprova', troppi_video: 'Hai già 12 video che la crew vede: togline uno', troppi_spot: 'Troppi spot per oggi', troppi_ritrovi: 'Hai già tre ritrovi aperti', codice_sbagliato: 'Nessuna crew con questo codice', gia_in_crew: 'Sei già in una crew', crew_piena: 'Questa crew è piena: massimo 20', gia_aperta: 'Avete già una sfida aperta', non_puoi: 'Non si può fare', invalid_credentials: 'Email o password sbagliata', user_already_exists: 'Con questa email c’è già un account: entra', email_exists: 'Con questa email c’è già un account: entra', weak_password: 'Password troppo semplice', email_address_invalid: 'Questa email non è valida', email_not_confirmed: 'Prima conferma l’email che ti è arrivata', over_email_send_rate_limit: 'Troppe richieste: riprova tra un’ora', over_request_rate_limit: 'Troppi tentativi: aspetta un po’', email_address_not_authorized: 'Le iscrizioni non sono ancora aperte' };
const perche = (e) => ERRORI[e?.code] || ERRORI[e?.message] || (navigator.onLine === false || /fetch|rete|network/i.test(e?.message || '') ? 'Serve internet per farlo' : 'Non ha funzionato, riprova');
async function chiedi(f, bene) { if (PROVA) { avviso('Sei in prova: esci per farlo davvero'); return false; } try { const { error } = await f(); colpa(error); await caricaCrew(); if (bene) avviso(bene); vai(); return true; } catch (e) { avviso(perche(e)); return false; } }
const portaAmici = () => SITO ? `<a class="card riga tra" href="#accesso" style="margin:6px 0 16px;text-decoration:none"><span><strong class="st">Porta i tuoi amici</strong><br><span style="font-size:15px">Crea un account e invitali con un codice</span></span>${sv(DX)}</a>` : '';
const invitoH = () => `<section class="manif"><span class="nastro">Manca qualcuno?</span><div class="ring basso">${strisce(tutti().slice(0, 3).map((m) => [m.c, tavola(50, false, () => m.t)]).concat([['#6d6870', '']]))}<span class="vs go">+1</span></div><p class="frase">Dagli questo codice, o manda il link.</p><div class="codice">${O.crew.codice.replace(/(.{4})/, '$1 ')}</div><div class="azioni"><button class="b fuoco" data-a="invita">Manda l’invito</button></div></section>`;
let esco = false; const esciH = () => esco ? `<p style="margin-top:18px"><strong>Esci da ${esc(O.crew.nome)}? Le sfide aperte si chiudono.</strong></p><div class="riga" style="margin-top:8px"><button class="b c" data-a="escino">Resto</button><button class="b o" data-a="escisi">Esci</button></div>` : '<button class="lk" data-a="esci" style="margin-top:10px">Esci dalla crew</button>';
const invitoIn = () => { try { return (localStorage.getItem(CH + '-invito') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8).toUpperCase(); } catch { return ''; } };
const senzaCrew = () => O.sospeso ? { h: '<h1 class="go" style="margin-bottom:12px">Crew</h1><section class="card"><h2 class="st">Il tuo account è sospeso</h2><p style="margin-top:8px">Un moderatore ha controllato delle segnalazioni e per ora non puoi stare in una crew. Trick, badge e tavole restano tuoi e l’app da soli funziona come prima.</p></section>' } : ({ c: 'grip', h: `<h1 class="go" style="margin-bottom:12px">Crew</h1><form id="entracrew" class="card"><h2 class="st">Hai un codice?</h2><label for="codice" style="font-size:15px;display:block;margin:6px 0">Te lo dà chi è già nella crew.</label><input class="campo" id="codice" maxlength="12" value="${esc(invitoIn())}" autocomplete="off" autocapitalize="characters" required><button class="b" style="width:100%;margin-top:10px">Entra</button></form><form id="creacrew" class="card" style="margin-top:12px"><h2 class="st"><label for="nuovacrew">Crea la tua</label></h2><input class="campo" id="nuovacrew" maxlength="18" placeholder="Nome della crew" autocomplete="off" required style="margin-top:8px"><button class="b" style="width:100%;margin-top:10px">Crea la crew</button></form><h2 class="st" style="margin:24px 0 8px">I tuoi obiettivi</h2>${perBtn()}<div style="height:12px"></div>${mioOb()}` });
let entro = false, cancello = false, dimentico = false, cambio = false;
/* password dimenticata: arriva un link per email, che riapre l'app con le chiavi nell'indirizzo */
function daEmail() { // le chiavi si tolgono subito dall'indirizzo, così non restano nella cronologia
  const q = new URLSearchParams(location.hash.slice(1)); if (!q.get('access_token') && !q.get('error_code')) return null; history.replaceState(null, '', location.pathname + location.search + '#accesso'); entro = true; return { a: q.get('access_token'), r: q.get('refresh_token'), tipo: q.get('type'), err: q.get('error_code') };
}
async function tornaDaEmail(q) {
  if (q.err) { dimentico = true; vai(); return avviso(ERRORI[q.err] || 'Il link non è più valido: chiedine un altro'); }
  if (q.tipo !== 'recovery') return avviso('Email confermata: adesso entra'); // chi conferma entra da sé, con la sua password
  try { const sb = await libreria(), { data, error } = await sb.auth.setSession({ access_token: q.a, refresh_token: q.r }); colpa(error); O.rec = data.user; location.hash = 'nuovapw'; vai(); } catch (e) { dimentico = true; vai(); avviso(perche(e)); }
}
const campoPw = (id, t, nuova = true) => `<label for="${id}" style="font-weight:700">${t}</label><input class="campo" id="${id}" type="password" ${nuova ? 'minlength="8" autocomplete="new-password"' : 'autocomplete="current-password"'} required style="margin:4px 0 12px">`;
V.nuovapw = () => ({ nav: 'home', senza: !S.nome, h: `${ind('accesso', 'Account')}<h1 class="go" style="margin:6px 0 12px;font-size:48px">Nuova password</h1>${O.rec ? `<form id="nuovapw" class="card"><p style="margin-bottom:12px">Per l’account <strong>${esc(O.rec.email || '')}</strong>. Se non è il tuo, chiudi questa pagina.</p>${campoPw('pwn', 'Scegline una nuova')}<p style="font-size:14px;color:var(--gy);margin-bottom:12px">Almeno 8 caratteri. Non usarne una che hai già altrove. Sugli altri telefoni dovrai rientrare.</p><button class="b" style="width:100%">Salva ed entra</button></form>` : '<p>Per cambiarla apri il link che ti è arrivato per email, oppure chiedine uno nuovo da «Entra».</p>'}` });
V.accesso = () => {
  if (!SITO) return { nav: 'home', h: `${ind('profilo', 'Profilo')}<p style="margin-top:12px">Gli account funzionano sul sito dell’app. Qui i progressi si salvano già nel tuo spazio Claude.</p>` };
  if (O.u) return { nav: 'home', h: `${ind('profilo', 'Profilo')}<h1 class="go" style="margin:6px 0 12px">Account</h1><section class="card"><strong>${esc(O.u.email || '')}</strong><p style="margin:6px 0 14px">${esc(O.stato || 'Tutto salvato')}. Se entri da un altro telefono con questa email ritrovi trick, badge e tavole. I video restano su questo telefono.</p><a class="b" href="#crew">Vai alla crew</a><button class="b c" data-a="esciaccount" style="width:100%;margin-top:8px;border-color:var(--k)">Esci dall’account</button></section>${cambio ? `<form id="cambiapw" class="card" style="margin-top:14px">${campoPw('pwv', 'Password di adesso', false)}${campoPw('pwn', 'Password nuova, almeno 8 caratteri')}<div class="riga"><button type="button" class="b c" data-a="cambiono">Lascia stare</button><button class="b">Cambiala</button></div></form>` : '<button class="lk" data-a="cambiasi" style="margin-top:8px">Cambia password</button>'}<p style="margin-top:14px"><a href="#privacy">Come usiamo i tuoi dati</a></p>${cancello ? '<p style="margin-top:18px"><strong>Cancello l’account e tutto quello che è online? Non si torna indietro.</strong> I progressi su questo telefono restano.</p><div class="riga" style="margin-top:8px"><button class="b c" style="border-color:var(--k)" data-a="delno">No, tieni</button><button class="b B" style="border-color:var(--B)" data-a="delsi">Cancella</button></div>' : '<button class="lk" data-a="del">Cancella l’account</button>'}` };
  if (dimentico) return { nav: 'home', senza: !S.nome, h: `<button class="ind" data-a="ricordo">${sv(SX)}Entra</button><h1 class="go" style="margin:6px 0 12px;font-size:46px">Password dimenticata</h1><form id="recupera" class="card"><p style="margin-bottom:12px">Scrivi l’email dell’account: ti mando un link per sceglierne una nuova.</p><label for="emailr" style="font-weight:700">Email</label><input class="campo" id="emailr" type="email" autocapitalize="none" autocomplete="email" inputmode="email" required style="margin:4px 0 12px"><button class="b" id="vairec" style="width:100%">Manda il link</button></form><p style="font-size:15px;margin-top:14px">Trick, badge e tavole non si perdono: cambia solo la password.</p>` };
  return { c: 'grip', nav: 'home', senza: !S.nome, h: `${ind(S.nome ? 'profilo' : 'inizio', S.nome ? 'Profilo' : 'Indietro')}<h1 class="go" style="margin:6px 0 12px">Account</h1>${invitoIn() ? '<p style="margin-bottom:12px"><strong>Ti hanno invitato in una crew.</strong> Crea l’account e ci sei.</p>' : ''}<div class="fasce sottili">${[[0, 'Crea account'], [1, 'Entra']].map(([k, t]) => `<button data-a="modoacc" data-k="${k}" aria-pressed="${entro === !!k}">${t}</button>`).join('')}</div><form id="accesso" class="card" style="margin-top:12px">${entro || S.nome ? '' : '<label for="nomeacc" style="font-weight:700">Come ti chiami?</label><input class="campo" id="nomeacc" maxlength="20" autocomplete="nickname" required style="margin:4px 0 12px">'}<label for="email" style="font-weight:700">Email</label><input class="campo" id="email" type="email" autocapitalize="none" spellcheck="false" autocomplete="email" inputmode="email" required style="margin:4px 0 12px"><label for="pw" style="font-weight:700">Password</label><input class="campo" id="pw" type="password" ${entro ? '' : 'minlength="8"'} autocomplete="${entro ? 'current-password' : 'new-password'}" required style="margin:4px 0 4px">${entro ? '' : '<p style="font-size:14px;color:var(--gy)">Almeno 8 caratteri. Non usarne una che hai già altrove.</p><label class="spunta"><input type="checkbox" id="eta" required><span>Ho almeno 14 anni e ho letto <a href="#privacy">come usate i miei dati</a>.</span></label>'}<button class="b" id="vaiacc" style="width:100%;margin-top:14px">${entro ? 'Entra' : 'Crea account'}</button>${entro ? '<button type="button" class="lk" data-a="dimentico" style="margin-top:6px">Password dimenticata?</button>' : ''}</form><p style="font-size:15px;margin-top:14px">${entro ? 'I progressi che hai già su questo telefono si uniscono a quelli online.' : 'Quello che hai già segnato su questo telefono viene con te.'} Puoi usare l’app anche senza account.</p>` };
};
/* segnala un problema: lo legge solo chi cura l'app */
let ultErr = '', versione = ''; const pb = { da: '', t: '' };
addEventListener('error', (e) => { if (e.message) ultErr = `${e.message} ${(e.filename || '').split('/').pop()}:${e.lineno || ''}`.slice(0, 300); }); addEventListener('unhandledrejection', (e) => { ultErr = String(e.reason?.message || e.reason || '').slice(0, 300); });
try { caches.keys().then((k) => { versione = Math.max(0, ...k.map((x) => +(x.match(/^cemento-(\d+)$/)?.[1] || 0))) || ''; }).catch(() => {}); } catch { /* niente */ }
function telefonoD() {
  const u = navigator.userAgent, os = (u.match(/iPhone OS [\d_]+|Android [\d.]+|Windows NT [\d.]+|Mac OS X [\d_.]+/) || ['Altro'])[0].replace(/_/g, '.'), mod = (u.match(/Android [^;]*; ([^;)]+)/) || [])[1], br = /CriOS|Chrome\//.test(u) ? (/SamsungBrowser/.test(u) ? 'Samsung Internet' : /Edg/.test(u) ? 'Edge' : 'Chrome') : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Safari/.test(u) ? 'Safari' : 'altro browser';
  return [os, mod && mod.trim() !== 'K' ? mod.trim() : '', br, `schermo ${innerWidth}×${innerHeight}`, navigator.standalone || matchMedia('(display-mode:standalone)').matches ? 'dalla schermata Home' : '', versione && `versione ${versione}`].filter(Boolean).join(', ').slice(0, 200);
}
V.problema = () => ({ nav: 'home', h: `<button class="ind" data-a="indietro">${sv(SX)}Indietro</button><h1 class="go" style="margin:6px 0 10px;font-size:50px">Segnala un problema</h1><p>Qualcosa non funziona, è sbagliato o si capisce male? Scrivilo qui.</p><form id="problemaF" class="card" style="margin-top:18px"><label for="testoP" style="display:block;font-weight:700;margin-bottom:6px">Che cosa succede?</label><textarea class="campo" id="testoP" rows="5" minlength="3" maxlength="600" required placeholder="Che cosa stavi facendo, e che cosa ti aspettavi" style="padding:12px 14px">${esc(pb.t)}</textarea><p style="font-size:15px;margin:12px 0">Insieme partono la pagina in cui eri${pb.da ? ` (${esc(pb.da)})` : ''} e il tipo di telefono: ${esc(telefonoD())}.${O.u ? ' Chi cura l’app vede anche il tuo soprannome.' : ''}</p><button class="b fuoco" style="width:100%">${O.u ? 'Manda' : 'Condividi il messaggio'}</button>${O.u ? '' : `<p style="font-size:15px;margin-top:12px">Senza account non può arrivarci da sola: mandala a chi ti ha dato l’app. ${SITO ? '<a href="#accesso">Con un account</a> arriva direttamente.' : ''}</p>`}</form>` });
document.addEventListener('input', (e) => { if (e.target.id === 'testoP') pb.t = e.target.value; });
async function mandaProblema(f) {
  const testo = pb.t.trim(), b = $('button', f); if (testo.length < 3) return avviso('Scrivi che cosa succede'); if (b.disabled) return; const riga = { testo: testo.slice(0, 600), pagina: pb.da.slice(0, 60), telefono: telefonoD(), errore: ultErr };
  if (!O.u) { const t = `Skate Crew, problema: ${riga.testo}\nPagina: ${riga.pagina || 'non so'}\nTelefono: ${riga.telefono}${riga.errore ? `\nErrore: ${riga.errore}` : ''}`; try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); avviso('Copiato: incollalo in un messaggio'); } } catch (e) { if (e.name !== 'AbortError') avviso('Non riesco a condividerlo'); } return; }
  b.disabled = true; try { if (PROVA) (O.problemi ||= []).unshift({ id: 'q' + Date.now(), nome: S.nome, ...riga, quando: new Date().toISOString() }); else colpa((await O.sb.from('problemi').insert({ utente: O.u.id, ...riga })).error); pb.t = ''; ultErr = ''; avviso(PROVA ? 'Mandato, solo per prova' : 'Mandato, grazie!'); if (passi > 0) history.back(); else location.hash = 'home'; } catch (e) { avviso(perche(e)); if (b.isConnected) b.disabled = false; }
}
const problemiH = () => `<h2 class="st">Problemi dell’app</h2>${(O.problemi || []).map((q) => `<section class="card modC"><strong class="st">${esc(q.nome || 'Senza nome')}</strong><blockquote style="white-space:pre-wrap">${esc(q.testo)}</blockquote><p>${q.pagina ? `Pagina: ${esc(q.pagina)}<br>` : ''}${esc(q.telefono || '')}</p>${q.errore ? `<p><code>${esc(q.errore)}</code></p>` : ''}<small>Mandato ${quantoFa(+new Date(q.quando))}</small><div class="riga"><button class="b c" data-a="modprob" data-k="${esc(q.id)}">Risolto</button></div></section>`).join('') || '<p>Nessun problema aperto.</p>'}`;
V.privacy = () => ({ nav: 'home', senza: !S.nome, h: `${ind('accesso', 'Account')}<h1 class="go" style="margin:6px 0 12px;font-size:46px">I tuoi dati</h1><div class="testo"><h2 class="st">Cosa salviamo</h2><p>Se crei un account: email, soprannome, trick, badge, sticker, tavole, obiettivi, sfide e giorni in cui hai skatato. Senza account resta tutto sul telefono.</p><h2 class="st">Chi li vede</h2><p>La tua crew vede soprannome, trick, tavola, obiettivi e giorni in skate. L’email non la vede nessuno della crew. Chi non è nella tua crew non vede niente, tranne un moderatore se qualcosa viene segnalato.</p><h2 class="st">Segnalazioni</h2><p>Puoi segnalare persone, video e spot della tua crew. Il moderatore vede solo quello che è stato segnalato, il motivo e quello che hai scritto, non chi sei. Può togliere un video o uno spot, o sospendere un account dalle crew.</p><h2 class="st">Problemi dell’app</h2><p>Se ci segnali un problema riceviamo quello che scrivi, il tuo soprannome, la pagina in cui eri, il tipo di telefono e l’eventuale errore tecnico. Lo legge solo chi cura l’app.</p><h2 class="st">Video e foto</h2><p>I video e la foto sulla tavola restano sul tuo telefono. Va online solo quello che scegli tu: le foto degli spot e i video che fai vedere alla crew. Di quei video mandiamo al massimo 15 secondi, senza audio e senza la posizione. Li vede solo la crew in cui li hai messi: se la lasci non li vede più, e nemmeno quella nuova. Puoi toglierli quando vuoi, e chiunque nella crew può segnalarli.</p><h2 class="st">Spot</h2><p>Gli spot li vede solo la tua crew. La posizione si legge solo quando tocchi il tasto, e i ritrovi si cancellano da soli.</p><h2 class="st">Dove stanno</h2><p>Su Supabase, in Irlanda. Niente pubblicità e niente vendita dei dati.</p><h2 class="st">Età</h2><p>Per creare un account servono almeno 14 anni.</p><h2 class="st">Cancellare tutto</h2><p>Da Profilo, Account, «Cancella l’account». Sparisce subito dal database; le copie di sicurezza si svuotano da sole nel tempo.</p></div>` });
document.addEventListener('submit', async (e) => {
  const id = e.target.id; if (id === 'entracrew') { if (await chiedi(() => O.sb.rpc('entra_crew', { codice_crew: $('#codice').value }), 'Sei nella crew')) { try { localStorage.removeItem(CH + '-invito'); } catch { /* niente */ } } }
  if (id === 'creacrew') { const n = $('#nuovacrew').value.trim(); if (n) chiedi(() => O.sb.rpc('crea_crew', { nome_crew: n }), 'Crew creata'); }
  if (id === 'recupera') {
    const b = $('#vairec'), em = $('#emailr').value.trim(); if (b.disabled) return; b.disabled = true; b.textContent = 'Un attimo';
    try { const sb = await libreria(), { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname }); colpa(error); $('#recupera').innerHTML = '<h2 class="st">Controlla la posta</h2><p style="margin-top:8px">Se con questa email c’è un account, fra poco arriva il link. Guarda anche nello spam. Se non arriva entro qualche minuto, riprova.</p>'; } catch (x) { avviso(perche(x)); if (b.isConnected) { b.disabled = false; b.textContent = 'Riprova'; } }
    return;
  }
  if (id === 'nuovapw' || id === 'cambiapw') {
    const b = $('.b:not(.c)', e.target); if (b.disabled) return; if (PROVA) return avviso('Sei in prova'); b.disabled = true;
    try {
      const sb = await libreria(), nuova = $('#pwn').value; if (id === 'cambiapw') colpa((await sb.auth.signInWithPassword({ email: O.u.email, password: $('#pwv').value })).error); const { data, error } = await sb.auth.updateUser({ password: nuova }); colpa(error); try { await sb.auth.signOut({ scope: 'others' }); } catch { /* gli altri telefoni escono da soli più tardi */ }
      cambio = dimentico = false; if (id === 'nuovapw') { O.rec = null; await dentro(data.user); location.hash = 'crew'; } vai(); avviso('Password cambiata');
    } catch (x) { avviso(x?.code === 'invalid_credentials' ? 'La password di adesso non è giusta' : perche(x)); if (b.isConnected) b.disabled = false; }
    return;
  }
  if (id === 'segnalap') return mandaSegnalazione(e.target); if (id === 'problemaF') return mandaProblema(e.target);
  if (id !== 'accesso') return; const b = $('#vaiacc'), email = $('#email').value.trim(), password = $('#pw').value; if (entro && !email.includes('@')) return avviso('Email o password sbagliata'); const n = ($('#nomeacc')?.value.trim() || S.nome || '').slice(0, 20); if (b.disabled) return; b.disabled = true; const testo = b.textContent; b.textContent = 'Un attimo';
  try {
    const sb = await libreria(), { data, error } = entro ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password, options: { data: { nome: n, almeno14: $('#eta').checked } } }); colpa(error);
    if (!data.session) { entro = true; vai(); avviso('Conferma l’email che ti ho mandato, poi entra'); return; }
    await dentro(data.user); avviso(entro ? 'Bentornato' : 'Account creato'); location.hash = 'crew'; vai();
  } catch (x) { if (O.u && !O.vers) O.u = null; avviso(perche(x)); if (b.isConnected) { b.disabled = false; b.textContent = testo; } }
});
function daiRispetto(k) { if (PROVA) return avviso('Sei in prova'); const [a, t] = k.split('|'), q = O.rispetti.find((x) => x.mio && x.a === a && x.k === t); if (q) O.rispetti.splice(O.rispetti.indexOf(q), 1); else O.rispetti.push({ mio: true, a, k: t }); vai(); const f = O.sb.from('rispetti'); (q ? f.delete().match({ da: O.u.id, a, trick: t }) : f.insert({ a, trick: t, da: O.u.id })).then(({ error }) => { if (error) avviso(perche(error)); }); }
async function lanciaVera() { const { chi: c, mio, suo } = bd; if (await chiedi(() => O.sb.rpc('lancia_sfida', { contro: c, mio, suo }), 'Sfida lanciata')) { bd = null; vistaC = 'sfide'; location.hash = 'crew'; } }
const nomiSk = () => $('#amici').value.split(',').map((x) => x.trim()).filter(Boolean), segnaSk = () => { const l = nomiSk().map((x) => x.toLowerCase()); $$('.chiCe button').forEach((b) => b.setAttribute('aria-pressed', l.includes(b.dataset.k.toLowerCase()))); };
document.addEventListener('input', (e) => { if (e.target.id === 'amici') segnaSk(); });
/* ---------- segnalare qualcuno, e la pagina del moderatore ---------- */
const MOTIVI = { molesto: 'Mi dà fastidio o insiste', offensivo: 'Insulta, o ha un nome offensivo', finto: 'Finge di essere un altro', piccolo: 'Ha meno di 14 anni', altro: 'Altro', persone: 'Si vedono persone che non vogliono', pericoloso: 'È pericoloso', sbagliato: 'Non esiste più o è sbagliato', privato: 'È un posto privato' };
let segnP = '', segnS = '', modT = 0;
const segnalaPersona = (m) => !O.crew ? '' : segnP !== m.id ? `<button class="lk" data-a="segnp" data-k="${m.id}" style="margin-top:10px">Segnala ${m.n}</button>` : `<form id="segnalap" data-k="${m.id}" class="card" style="margin-top:20px"><h2 class="st">Segnala ${m.n}</h2><p style="margin:6px 0 4px">La legge un moderatore. ${m.n} non saprà che sei stato tu.</p>${['molesto', 'offensivo', 'finto', 'piccolo', 'altro'].map((k) => `<label class="spunta"><input type="radio" name="motivop" value="${k}" required><span>${MOTIVI[k]}</span></label>`).join('')}<label for="notap" style="display:block;font-weight:700;margin:14px 0 4px">Vuoi aggiungere qualcosa?</label><textarea class="campo" id="notap" maxlength="300" rows="2" style="padding:10px 14px"></textarea><p style="font-size:15px;margin:12px 0">Se ti senti in pericolo non aspettare: parlane subito con un adulto di cui ti fidi.</p><div class="riga"><button type="button" class="b c" data-a="segnno">Lascia stare</button><button class="b">Manda</button></div></form>`;
async function mandaSegnalazione(f) {
  const k = f.dataset.k, b = $('.b:not(.c)', f), motivo = f.motivop.value, nota = $('#notap').value.trim(); if (b.disabled) return; b.disabled = true;
  if (!PROVA) { const { error } = await O.sb.from('segnalazioni_persone').insert({ segnalato: k, utente: O.u.id, motivo, nota }); if (error) { b.disabled = false; return avviso(error.code === '23505' ? 'L’hai già segnalato' : perche(error)); } try { await caricaVideo(); } catch { /* al prossimo giro */ } } else O.video = O.video.filter((v) => v.u !== k);
  segnP = ''; vai(); avviso('Segnalato: lo guarda un moderatore');
}
const segnalaSpot = (id, sp) => !O.crew || sp.autore === O.u.id ? '' : segnS !== id ? `<button class="lk" data-a="segns" data-k="${id}">Segnala questo spot</button>` : `<section class="card" style="margin-top:16px"><h2 class="st">Che cosa non va?</h2><div style="display:grid;gap:8px;margin-top:10px">${['persone', 'privato', 'sbagliato', 'offensivo'].map((m) => `<button class="b c" data-a="motivos" data-k="${id}" data-d="${m}">${MOTIVI[m]}</button>`).join('')}</div><button class="lk" data-a="segnno">Lascia stare</button></section>`;
async function ruolo() { if (PROVA || !O.u) return; try { const { data, error } = await O.sb.rpc('chi_sono'); colpa(error); O.mod = !!data.mod; O.sospeso = !!data.sospeso; if (O.mod) await caricaMod(); } catch { /* resta com'era */ } }
async function caricaMod() { modT = Date.now(); const { data, error } = await O.sb.rpc('mod_segnalazioni'); colpa(error); const uuid = (x) => /^[0-9a-f-]{36}$/.test(x), L = (k) => (Array.isArray(data?.[k]) ? data[k] : []).filter((x) => uuid(x.id) && (!x.utente || uuid(x.utente))).map((x) => ({ ...x, chiuse: Math.floor(+x.chiuse) || 0, motivi: Array.isArray(x.motivi) ? x.motivi : [], prima: x.prima || 0 })); O.modD = { video: L('video'), persone: L('persone'), spot: L('spot'), sospesi: L('sospesi') }; const q = await O.sb.rpc('mod_problemi'); if (!q.error) O.problemi = (Array.isArray(q.data) ? q.data : []).filter((x) => uuid(x.id) && typeof x.testo === 'string'); }
const daGuardare = () => O.modD ? (O.problemi || []).length + O.modD.video.length + O.modD.persone.length + O.modD.spot.length : 0;
const invitoMod = () => O.mod && daGuardare() ? `<a class="card riga tra" href="#moderazione" style="margin-top:20px;text-decoration:none"><span><strong class="st">Moderazione</strong><br>${daGuardare()} ${daGuardare() === 1 ? 'segnalazione' : 'segnalazioni'} da guardare</span>${sv(DX)}</a>` : '';
V.moderazione = () => {
  if (!O.mod) return { nav: 'home', h: `${ind('home', 'Home')}<h1 class="go">Moderazione</h1><p style="margin-top:12px">Questa pagina è solo per i moderatori.</p>` };
  if (!PROVA && Date.now() - modT > 15000) caricaMod().then(() => { if (dove()[0] === 'moderazione' && cinema.hidden) vai(); }).catch((e) => avviso(perche(e))); const D = O.modD || { video: [], persone: [], spot: [], sospesi: [] };
  const mot = (l) => `<ul class="motiviM">${Object.entries(l.reduce((a, m) => (a[m] = (a[m] || 0) + 1, a), {})).map(([m, n]) => `<li>${n > 1 ? `<b>${n}</b> ` : ''}${MOTIVI[m] || 'Altro'}</li>`).join('')}</ul>`, quando = (t) => `<small>Segnalato ${quantoFa(+new Date(t))}</small>`, no = '<p>Niente da guardare.</p>', tasto = (tipo, id, az, t, c = 'c') => `<button class="b ${c}" data-a="modfa" data-k="${id}" data-d="${tipo}" data-z="${az}">${t}</button>`;
  O.modV = D.video.map((v) => ({ id: v.id, u: v.utente, k: valida(v.trick) ? v.trick : 'r-ollie', ext: v.ext === 'webm' ? 'webm' : 'mp4', t: +new Date(v.prima), n: esc(v.nome || 'Skater') }));
  return { nav: 'home', h: `${ind('profilo', 'Profilo')}<h1 class="go" style="margin:6px 0 8px;font-size:50px">Moderazione</h1>${problemiH()}<h2 class="st">Persone</h2><p>Di persone, video e spot vedi solo quello che è stato segnalato, non chi l’ha fatto. E loro non vedono che cosa decidi.</p>${D.persone.map((p) => `<section class="card modC"><strong class="st">${esc(p.nome || 'Senza nome')}</strong><p>${p.crew ? `Crew ${esc(p.crew)}` : 'Senza crew'}${p.chiuse ? `. Segnalato già ${p.chiuse} ${p.chiuse === 1 ? 'volta' : 'volte'}` : ''}</p>${mot(p.motivi)}${(p.note || []).map((n) => `<blockquote>${esc(n)}</blockquote>`).join('')}${quando(p.prima)}<div class="riga">${tasto('persona', p.id, 'archivia', 'Va bene così')}${tasto('persona', p.id, 'sospendi', 'Sospendi', 'B')}</div></section>`).join('') || no}
<h2 class="st">Video</h2>${O.modV.map((v, i) => `<section class="card modC"><div class="riga" style="align-items:flex-start"><button class="modP" data-a="guarda" data-k="${v.id}" aria-label="Guarda il video"><img data-vf="${jpgV(v)}" alt="">${PLAY}</button><div style="flex:1"><strong class="st">${nome(v.k)}</strong><p>Di ${v.n}${D.video[i].nascosto ? '. Nascosto da solo dopo più segnalazioni' : ''}</p>${mot(D.video[i].motivi)}${quando(D.video[i].prima)}</div></div><div class="riga">${tasto('video', v.id, 'archivia', 'Va bene così')}${tasto('video', v.id, 'togli', 'Togli il video', 'B')}</div>${`<button class="lk" data-a="modfa" data-k="${v.u}" data-d="persona" data-z="sospendi">Sospendi ${v.n}</button>`}</section>`).join('') || no}
<h2 class="st">Spot</h2>${D.spot.map((q) => { const foto = (q.foto || []).filter((p) => /^[\w/.-]+$/.test(p)); return `<section class="card modC"><strong class="st">${esc(q.nome)}</strong>${q.note ? `<blockquote>${esc(q.note)}</blockquote>` : ''}${foto.length ? `<div class="modF">${foto.map((p) => `<img data-foto="${p}" alt="Foto dello spot">`).join('')}</div>` : ''}${mot(q.motivi)}${quando(q.prima)}<div class="riga">${tasto('spot', q.id, 'archivia', 'Va bene così')}${tasto('spot', q.id, 'togli', 'Elimina lo spot', 'B')}</div></section>`; }).join('') || no}
${D.sospesi.length ? `<h2 class="st">Account sospesi</h2>${D.sospesi.map((p) => `<section class="card modC"><strong class="st">${esc(p.nome || 'Senza nome')}</strong><p>Sospeso ${quantoFa(+new Date(p.da))}. Non può entrare in nessuna crew.</p><div class="riga">${tasto('persona', p.id, 'riattiva', 'Riattiva')}</div></section>`).join('')}` : ''}` };
};
async function decidiMod(k, tipo, az, b) {
  if (az !== 'archivia' && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = { sospendi: 'Sicuro? Esce dalla crew', togli: 'Sicuro? Non torna più', riattiva: 'Sicuro? Tocca ancora' }[az]; return; } if (b.disabled) return; b.disabled = true; const D = O.modD, bene = { archivia: 'Archiviata', togli: 'Tolto', sospendi: 'Sospeso', riattiva: 'Riattivato' }[az];
  if (PROVA) { const p = [...D.persone, ...D.sospesi].find((x) => x.id === k); if (tipo !== 'persona') D[tipo] = D[tipo].filter((x) => x.id !== k); else { D.persone = D.persone.filter((x) => x.id !== k); D.sospesi = D.sospesi.filter((x) => x.id !== k); if (az === 'sospendi') D.sospesi.unshift({ id: k, nome: p?.nome || D.video.find((v) => v.utente === k)?.nome, da: new Date().toISOString() }); } vai(); return avviso(bene); }
  try { if (az === 'togli') { if (tipo === 'video') await viaFile(O.modV.filter((v) => v.id === k)); else await viaFoto(D.spot.find((q) => q.id === k)?.foto || []); } colpa((await O.sb.rpc('mod_decidi', { tipo, quale: k, azione: az })).error); await caricaMod(); vai(); avviso(bene); } catch (e) { avviso(perche(e)); if (b.isConnected) b.disabled = false; }
}
const viaDaMe = (k) => { O.video = O.video.filter((v) => v.id !== k); chiudiCinema(); vai(); avviso('Segnalato: non lo vedi più'); };
Object.assign(A, {
  gferma: () => { if (G && (G.v || G.st)) fermaG(!G.ferma); }, glento: () => { if (!G) return; G.lento = !G.lento; if (G.v) G.v.playbackRate = G.lento ? .4 : 1; if (G.st) G.st.vel = G.lento ? .4 : 1; $('.lentoG', G.b).setAttribute('aria-pressed', G.lento); if (G.ferma) fermaG(false); },
  gpasso: (i) => { if (!G?.w) return; if (!G.v && !G.st) return segnaPasso(G, +i); const f = G.w.fasi, a = f[+i].t, z = f[+i + 1]?.t ?? G.w.durata, t = f[+i].n === 'prepara' ? .25 : a + (z - a) * .5; fermaG(true); if (G.v) G.v.currentTime = t; else { G.st.t = t; G.st.disegna(); } segnaPasso(G, +i); }, // si ferma su quel momento
  avvtutta: (k, d, b) => { b.closest('.avvertenza').outerHTML = AVVERTENZA; }, pezzoV: (k) => { pezzoV = k; vai(); },
  daqui: () => { const d = dove(); pb.da = d.filter(Boolean).join(' ').slice(0, 60); location.hash = 'problema'; }, modprob: async (k, d, b) => { if (b.disabled) return; b.disabled = true; try { if (!PROVA) colpa((await O.sb.rpc('mod_problema_chiudi', { quale: k })).error); O.problemi = O.problemi.filter((x) => x.id !== k); vai(); avviso('Segnato come risolto'); } catch (e) { avviso(perche(e)); if (b.isConnected) b.disabled = false; } },
  dimentico: () => { dimentico = true; vai(); }, ricordo: () => { dimentico = false; entro = true; vai(); }, cambiasi: () => { cambio = true; vai(); }, cambiono: () => { cambio = false; vai(); },
  segnp: (k) => { segnP = k; vai(); $('#segnalap')?.scrollIntoView({ block: 'center' }); }, segns: (k) => { segnS = k; vai(); }, segnno: () => { segnP = segnS = ''; vai(); },
  motivos: async (k, d) => { if (!PROVA) { const { error } = await O.sb.from('segnalazioni').insert({ spot_id: k, utente: O.u.id, motivo: d.d }); if (error) return avviso(error.code === '23505' ? 'L’hai già segnalato' : perche(error)); } segnS = ''; vai(); avviso('Segnalato: lo guarda un moderatore'); },
  modfa: (k, d, b) => decidiMod(k, d.d, d.z, b),
  guarda: (k) => guarda(k), chiudic: () => chiudiCinema(), condv: (k) => { chiediV = +k; video(); }, nonv: () => { chiediV = 0; video(); }, mandav: (k) => mandaVideo(k), toglic: (k) => togliVideo(O.video.find((v) => v.id === k)),
  segnalav: (k) => { $('.piediC', cinema).innerHTML = `<div class="motiviC"><strong>Che cosa non va?</strong>${[['persone', 'Ci sono persone che non vogliono'], ['pericoloso', 'È pericoloso'], ['offensivo', 'È offensivo'], ['altro', 'Altro']].map(([m, t]) => `<button class="b c" data-a="motivov" data-k="${k}" data-d="${m}">${t}</button>`).join('')}</div>`; },
  motivov: async (k, d) => { if (PROVA) return viaDaMe(k); const { error } = await O.sb.from('segnalazioni_video').insert({ video_id: k, utente: O.u.id, motivo: d.d }); if (error) return avviso(perche(error)); viaDaMe(k); },
  chice: (k) => { const l = nomiSk(), i = l.findIndex((x) => x.toLowerCase() === k.toLowerCase()); if (i < 0) l.push(k); else l.splice(i, 1); const t = l.join(', '); if (t.length > 100) return avviso('Siete già in tanti'); $('#amici').value = t; segnaSk(); },
  modoacc: (k) => { entro = k === '1'; vai(); }, esciaccount: async () => { if (PROVA) return A.fineprova(); await invia(); try { await O.sb.auth.signOut({ scope: 'local' }); } catch { /* esce lo stesso */ } Object.assign(O, { u: null, crew: null, amici: [], duelli: [], rispetti: [], spot: [], chiusi: [], ritrovi: [], video: [], mod: false, modD: null, sospeso: false, vers: null }); vai(); avviso('Sei uscito. I progressi restano qui'); },
  del: () => { cancello = true; vai(); }, delno: () => { cancello = false; vai(); }, delsi: async () => { cancello = false; if (PROVA) return avviso('Sei in prova'); await viaFile(O.video.filter((v) => v.u === O.u.id)); await viaFoto(O.spot.flatMap((x) => x.foto).filter((p) => p.split('/')[1]?.startsWith(O.u.id))); const { error } = await O.sb.rpc('elimina_account'); if (error) return avviso(perche(error)); try { await O.sb.auth.signOut({ scope: 'local' }); localStorage.removeItem(CH + '-online'); } catch { /* niente */ } Object.assign(O, { u: null, crew: null, amici: [], duelli: [], rispetti: [], spot: [], chiusi: [], ritrovi: [], video: [], mod: false, modD: null, sospeso: false, vers: null }); vai(); avviso('Account cancellato'); },
  esci: () => { esco = true; vai(); }, escino: () => { esco = false; vai(); }, escisi: async () => { esco = false; if (!O.amici.length) await viaFoto(O.spot.flatMap((x) => x.foto)); chiedi(() => O.sb.rpc('esci_crew'), 'Sei fuori dalla crew'); },
  espelli: async (k, d, b) => { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Sicuro? Tocca ancora. Il codice della crew cambierà'; return; } if (await chiedi(() => O.sb.rpc('togli_membro', { chi: k }), 'Non è più nella crew')) location.hash = 'crew'; },
  risposta: (k, d) => { const x = O.duelli.find((q) => q.id === k), si = d.d === '1'; chiedi(() => O.sb.rpc('rispondi_sfida', { quale: k, va_bene: si }), si ? 'Sfida accettata' : 'Sfida rifiutata').then((ok) => { if (ok && si && x && !fatto(x.mio) && !S.prova.includes(x.mio)) { S.prova.push(x.mio); salva(); } }); },
  invita: async () => { if (PROVA) return avviso('Questa crew è finta: il codice non funziona'); const url = location.origin + location.pathname + '#i-' + O.crew.codice, text = `Entra nella mia crew ${O.crew.nome} su Skate Crew. Codice: ${O.crew.codice}`; try { if (navigator.share) await navigator.share({ title: 'Skate Crew', text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); avviso('Invito copiato'); } } catch (e) { if (e?.name !== 'AbortError') avviso(`Codice: ${O.crew.codice}`); } },
});

function entraProva() { // una copia in memoria, tutto chiuso e con il badge
  clearTimeout(timer); clearTimeout(O.t); PROVA = true; O.sb = {}; // staccato dal database: qualunque cosa si tocchi, non parte niente
  const n = pulisci(JSON.parse(JSON.stringify(S))), K = [...new Set([...NODI.flatMap((x) => x.ks), ...Object.keys(spec)])], t0 = Date.now(); n.nome ||= 'Prova'; K.forEach((k, i) => { n.fatti[k] ||= t0 - (K.length - i) * 36e5 * 9; n.vid[k] = t0 - (K.length - i) * 6e4; }); FOGLIO.forEach((k) => { n.stk[k] ||= t0; });
  Object.assign(n, { prova: [], vic: {}, legno: 2, graf: 0, scritta: '', ruote: 1, truck: 6, nata: t0 + 1, usi: {}, ses: null, sett: null }); n.tav = ['r-tre', 'r-ollie-btail-f-roll', 'r-hard', 'r-ollie-rcrook-f-roll', 'r-kick-btail-b-roll', 'r-ollie-manual--roll', 'r-bigspin', 'r-ollie-bblunt-f-roll'].map((k, i) => ({ k: 'b:' + k, x: i === 4 ? .5 : i % 2 ? .7 : .3, y: .42 + i * .41, g: (i * 41) % 36 - 18, z: i === 4 ? .5 : .38 }));
  S = n; S.lvn = conti().lv; coda.length = 0; $('#premio').hidden = true; sel = null; location.hash = 'tavola'; vai();
}
const barraProva = () => PROVA ? `<div class="provab"><span>${PROVA === 'finto' ? '<strong>Modalità di prova:</strong> compila quello che vuoi, non si salva' : '<strong>Prova:</strong> tutto sbloccato, non salva niente'}</span><button data-a="fineprova">Esci</button></div>` : '';
/* ---------- spot ---------- */
const altezza = (t, h) => t === 'piano' ? '' : t === 'gradini' ? ['da 2 o 3', 'da 4 a 6', 'da 7 in su'][h - 1] : ['basso', 'medio', 'alto'][h - 1];
const nomeOst = ([t, h]) => (OSTACOLI[t][0] + ' ' + altezza(t, h)).trim(), FONDO = ['Liscio', 'Così così', 'Ruvido'], CACCIA = ['Mai', 'A volte', 'Spesso'];
const daRiga = (x) => ({ id: x.id, nome: esc(x.nome), zona: esc(x.zona || ''), note: esc(x.note || ''), lat: x.lat, lon: x.lon, ost: (x.ostacoli || []).map((o) => o.split(':')).filter(([t]) => OSTACOLI[t]).map(([t, h]) => [t, Math.min(3, Math.max(1, +h || 1))]), fondo: x.fondo, luce: x.luce, cac: x.cacciano, foto: (x.foto || []).filter((p) => /^[\w/.-]+$/.test(p)), autore: x.autore, casa: !!O.crew && x.crew_id === O.crew.id });
const spots = () => O.crew ? O.spot : []; // senza crew niente spot
const unoSpot = (id) => spots().find((x) => x.id === id);
const mondiDi = (sp) => new Set(sp.ost.map(([t]) => OSTACOLI[t][1]).flatMap((w) => w === 'G' ? ['F'] : [w]));
const record = (sp) => O.chiusi.filter((c) => c.s === sp.id).map((c) => ({ ...c, m: c.u === O.u.id ? io() : chi(c.u) })).filter((c) => c.m); // chi ha chiuso cosa qui
const ritrovi = () => O.crew ? O.ritrovi.filter((q) => q.f > Date.now()) : [];
function adattiA(sp) { // incrocia quello che c'è allo spot con quello che sai fare
  const miei = provabili(mieiTrick()), so = Object.keys(S.fatti).filter((k) => !spec[k]), gia = new Set(), out = [];
  for (const [t, h] of sp.ost) {
    const w = OSTACOLI[t][1]; let l, testo;
    if (w === 'G') { const v = so.filter((k) => !pz(k).g && pz(k).s === 'r').sort((a, b) => forza(b) - forza(a)); l = h === 3 ? v.slice(-2).reverse() : h === 2 ? v.slice(Math.floor(v.length / 2)) : v; testo = 'Lo sai già: portalo qui'; }
    else if (w === 'V') { l = NODI.filter((n) => n.v && !nodoOk(n)).map((n) => n.ks[0]).filter((k) => adatto(k)).sort((a, b) => forza(b) - forza(a)); if (h === 3) l = Object.keys(S.fatti).filter((k) => RAMPA[k]).sort((a, b) => forza(b) - forza(a)); testo = h === 3 ? 'È alto: usane uno che sai già' : 'Alla tua altezza'; }
    else if (h === 3) { l = so.filter((k) => mondo(k) === w).sort((a, b) => forza(a) - forza(b)); testo = 'È alto: usane uno che sai già'; }
    else { l = miei.filter((k) => mondo(k) === w); if (h === 2) l = [...l].sort((a, b) => forza(a) - forza(b)); testo = 'Alla tua altezza'; }
    l = l.filter((k) => !gia.has(k)).slice(0, 2); l.forEach((k) => { gia.add(k); out.push({ k, o: nomeOst([t, h]), testo }); });
  }
  return out;
}
const lontano = (sp) => { if (!O.pos || sp.lat == null) return null; const R = Math.PI / 180, a = Math.sin((sp.lat - O.pos[0]) * R / 2) ** 2 + Math.cos(sp.lat * R) * Math.cos(O.pos[0] * R) * Math.sin((sp.lon - O.pos[1]) * R / 2) ** 2; return 12742 * Math.asin(Math.sqrt(a)); };
const km = (d) => d < 1 ? `${Math.max(50, Math.round(d * 20) * 50)} m` : `${d < 10 ? d.toFixed(1).replace('.', ',') : Math.round(d)} km`;
const ora_ = (t) => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }), oggi_ = (t) => giorno(t) === giorno(Date.now()) ? 'oggi' : 'domani';
const icOst = (t, z = 22) => sv(OSTACOLI[t][2], z, 2.6);
const spotCrew = () => { const l = spots(), q = ritrovi()[0], sp = q && unoSpot(q.s); return O.crew ? `<a class="card riga" href="#spot" style="margin:14px 0 4px;text-decoration:none">${l.length ? fotoH(sp || l[0], 56) : ''}<span style="flex:1"><strong class="st" style="font-size:22px">I vostri spot</strong><br><span style="font-size:15px">${sp ? `${sp.nome}: ${Date.now() >= q.q ? 'siete lì adesso' : `${oggi_(q.q)} alle ${ora_(q.q)}`}` : l.length ? `${l.length} ${l.length === 1 ? 'salvato' : 'salvati'}` : 'Aggiungi il primo'}</span></span>${sv(DX)}</a>` : ''; };
const imgH = (sp, c = '', p = sp.foto[0]) => p ? `<img class="${c}" data-foto="${p}" alt="">` : `<span class="${c} vuota">${icOst(sp.ost[0]?.[0] || 'piano', 44)}</span>`;
const fotoH = (sp, z) => `<span class="fsp" style="width:${z}px;height:${z}px">${imgH(sp)}</span>`;
function ritrovoH(q) {
  const sp = unoSpot(q.s); if (!sp) return ''; const io_ = O.u ? O.u.id : 'io', chiE = (id) => id === io_ ? 'Tu' : chi(id)?.n, chiama = q.da === io_, vengo = q.chi.includes(io_), gente = q.chi.map(chiE).filter(Boolean);
  return `<section class="card ritrovo"><span class="nastro">${Date.now() >= q.q ? 'Adesso' : `${cap(oggi_(q.q))} alle ${ora_(q.q)}`}</span><div class="riga"><div style="flex:1"><h2 class="st" style="margin:3px 0"><a href="#p-${sp.id}">${sp.nome}</a></h2><span style="font-size:15px">${chiama ? 'Hai chiamato tu' : `Chiama ${chiE(q.da) || 'la crew'}`}${gente.length ? `. ${gente.length === 1 ? 'Viene' : 'Vengono'} ${gente.join(', ')}` : ''}</span></div>${fotoH(sp, 64)}</div><button class="b ${vengo || chiama ? 'c' : ''}" style="border-color:var(--k);width:100%;margin-top:10px" data-a="${chiama ? 'ritrovovia' : 'vengo'}" data-k="${q.id}">${chiama ? 'Annulla' : vengo ? 'Non vengo più' : 'Ci sono'}</button></section>`;
}
const invitoSpot = () => { const q = ritrovi()[0], sp = q && unoSpot(q.s); return sp ? `<a class="card riga tra invS" href="#p-${sp.id}"><span><strong class="st">${sp.nome}</strong><br>${Date.now() >= q.q ? 'La crew è lì adesso' : `La crew ci va ${oggi_(q.q)} alle ${ora_(q.q)}`}</span>${sv(DX)}</a>` : ''; };
let rq = false, sq = false, viaS = false, bs = null;
V.spot = () => {
  if (!O.crew) return { c: 'grip', h: `<h1 class="go">Spot</h1><section class="card" style="margin-top:12px"><h2 class="st">Gli spot sono della crew</h2><p style="margin:6px 0 ${O.u || SITO ? 12 : 0}px">Li vede e li aggiunge solo chi ne fa parte. Puoi anche crearne una tua e partire da solo.</p>${O.u ? '<a class="b" href="#crew" style="width:100%">Entra in una crew o creala</a>' : SITO ? '<a class="b" href="#accesso" style="width:100%">Crea un account o entra</a>' : ''}</section>` };
  const l = O.pos ? [...spots()].sort((a, b) => (lontano(a) ?? 9e9) - (lontano(b) ?? 9e9)) : spots();
  const carta = (sp) => { const d = lontano(sp), n = adattiA(sp).filter((x) => !fatto(x.k)).length; return `<li><a href="#p-${sp.id}">${imgH(sp, 'cop')}<span class="sopra"><strong class="st">${sp.nome}</strong><span>${[d === null ? '' : km(d), sp.zona].filter(Boolean).join(', ')}</span></span></a><div class="riga tra"><span class="osts">${sp.ost.slice(0, 6).map(([t]) => icOst(t, 22)).join('')}</span><span>${n ? `${n} da provare` : ''}</span></div></li>`; };
  return { c: 'grip', h: `<div class="riga tra"><h1 class="go">Spot</h1><button class="b c p" data-a="nuovospot">Aggiungi</button></div>
${ritrovi().map(ritrovoH).join('')}<ul class="posti">${l.map(carta).join('')}</ul>${l.length ? '' : '<p style="margin:18px 0">Ancora nessuno spot. Metti il primo: lo vede solo la tua crew.</p>'}
${!O.pos && l.some((x) => x.lat != null) ? '<button class="b o" data-a="vicini" style="width:100%;margin-top:14px">Ordina dal più vicino</button>' : ''}` };
};
let tuttiR = false;
V.posto = (id) => {
  const sp = unoSpot(id), R = record(sp), mieiQui = new Set(R.filter((c) => c.u === (O.u ? O.u.id : 'io')).map((c) => c.k)), w = mondiDi(sp), d = lontano(sp), Q_ = ritrovi().filter((q) => q.s === id), posso = O.crew && sp.casa, mioS = posso && (sp.autore === O.u.id || O.crew.capo === O.u.id);
  const giro = adattiA(sp), ad = [...giro.filter((x, i) => giro.findIndex((y) => y.o === x.o) === i), ...giro.filter((x, i) => giro.findIndex((y) => y.o === x.o) !== i)].slice(0, 4), righe = [...new Set(R.map((c) => c.k))].sort((a, b) => punti(b) - punti(a)), mostro = tuttiR ? righe : righe.slice(0, 5);
  const h0 = new Date().getHours(), ore = [15, 17, 18, 19, 20, 21].filter((x) => x > h0).slice(0, 3), scelgo = sq && Object.keys(S.fatti).filter((k) => (w.has(mondo(k)) || mondo(k) === 'F') && !mieiQui.has(k)).sort((a, b) => S.fatti[b] - S.fatti[a]).slice(0, 40), vai_ = sp.lat == null ? '' : `<a class="b c" target="_blank" rel="noopener" href="${/iPhone|iPad|Mac/.test(navigator.userAgent) ? `https://maps.apple.com/?ll=${sp.lat},${sp.lon}&q=Spot` : `https://www.google.com/maps/search/?api=1&query=${sp.lat},${sp.lon}`}" style="border-color:var(--k)">Portami lì</a>`, chiamo = O.crew && !Q_.length && !rq ? '<button class="b" data-a="apriq" style="background:#F2762B;border-color:#F2762B;color:#161412">Oggi siamo qui</button>' : '';
  const ic = (k) => th(icone(k)[icone(k).length > 1 ? 1 : 0], 50), riga = (x) => rigaK(x.k, `${x.o}. ${x.testo}`);
  return { nav: 'spot', h: `<header class="testata">${imgH(sp, 'cop')}<a class="ind" href="#spot">${sv(SX)}Spot</a><div class="sopra"><h1 class="go">${sp.nome}</h1><span>${[d === null ? '' : `A ${km(d)}`, sp.zona].filter(Boolean).join(', ')}</span></div></header>
${sp.foto.length > 1 ? `<div class="gal altre">${sp.foto.slice(1).map((p) => `<img data-foto="${p}" alt="Un’altra foto di ${sp.nome}">`).join('')}</div>` : ''}${vai_ || chiamo ? `<div class="riga" style="margin-top:14px">${chiamo}${vai_}</div>` : ''}${Q_.map(ritrovoH).join('')}${rq ? `<section class="card" style="margin-top:14px"><h2 class="st">Quando ci siete?</h2><div class="fasce sottili chiari" style="margin:10px 0">${[['0', 'Adesso'], ...ore.map((x) => [String(x), `Alle ${x}`])].map(([k, t]) => `<button data-a="chiama" data-k="${k}">${t}</button>`).join('')}</div><label for="oraq" style="font-size:15px">Oppure scegli l’ora</label><div class="riga" style="margin-top:4px"><input class="campo" id="oraq" type="time" style="flex:1"><button class="b" data-a="chiama" data-k="x">Avvisa</button></div><p style="font-size:14px;color:var(--gy);margin-top:8px">Lo vede solo la crew. Sparisce da solo dopo 4 ore.</p></section>` : ''}
<h2 class="st" style="margin:24px 0 0">Cosa c’è</h2><ul class="cosa">${sp.ost.map((o) => `<li>${icOst(o[0], 26)}${nomeOst(o)}</li>`).join('')}</ul><dl class="fatti"><div><dt>Asfalto</dt><dd>${sp.fondo ? FONDO[sp.fondo - 1] : 'Non si sa'}</dd></div><div><dt>Luce la sera</dt><dd>${sp.luce == null ? 'Non si sa' : sp.luce ? 'Sì' : 'No'}</dd></div><div><dt>Ti cacciano</dt><dd>${sp.cac == null ? 'Non si sa' : CACCIA[sp.cac]}</dd></div></dl>${sp.note ? `<p style="margin:12px 0 0">${sp.note}</p>` : ''}
${ad.length ? `<h2 class="st" style="margin:28px 0 4px">Cosa provare qui</h2>${ad.map(riga).join('')}` : ''}
<h2 class="st" style="margin:28px 0 4px">I migliori chiusi qui</h2>${mostro.map((k) => { const v = R.filter((c) => c.k === k).sort((a, b) => a.t - b.t); return `<div class="voce rec" style="grid-template-columns:52px 1fr"><a href="#t-${k}" aria-label="${nome(k)}">${ic(k)}</a><span><strong>${nome(k)}</strong><span class="chiq">${v.map((c) => `<span>${faccia(c.m, 24)}${c.m.n}${c.v ? `<i class="ok3" title="Badge con il video">${sv(SPUNTA, 11, 5)}</i>` : ''}</span>`).join('')}</span></span></div>`; }).join('') || '<p style="margin-top:6px">Ancora nessuno. Il primo trick potrebbe essere il tuo.</p>'}${righe.length > 5 ? `<button class="lk" data-a="tuttir">${tuttiR ? 'Solo i migliori' : `Vedi tutti e ${righe.length}`}</button>` : ''}
${O.crew ? (sq ? `<section class="card" style="margin-top:14px"><h2 class="st" style="margin-bottom:8px">Quale hai chiuso qui?</h2>${scelgo.length ? `<div class="tipi chiari">${scelgo.map((k) => `<button data-a="qui" data-k="${k}">${th(icone(k)[icone(k).length > 1 ? 1 : 0], 44)}<span><strong>${nome(k)}</strong><br>${MONDI[mondo(k)] || 'Speciale'}${badge(k) ? ', con badge' : ''}</span></button>`).join('')}</div>` : '<p>Prima segna il trick come chiuso, poi torna qui.</p>'}<button class="lk" data-a="noqui">Lascia stare</button></section>` : '<button class="b" data-a="siqui" style="width:100%;margin-top:14px">Ho chiuso un trick qui</button>') : ''}
<div class="riga" style="margin-top:14px;flex-wrap:wrap">${posso ? `<button class="lk" data-a="modspot" data-k="${id}">Modifica lo spot</button>` : ''}${mioS ? `<button class="lk" data-a="viaspot" data-k="${id}">${viaS ? 'Sicuro? Tocca ancora: spariscono anche i trick' : 'Elimina'}</button>` : ''}</div>${segnalaSpot(id, sp)}${sp.cred ? `<p style="font-size:14px;color:var(--gy);margin-top:18px">Il posto è vero, trick e ritrovi sono inventati. <a href="${sp.cred[2]}" target="_blank" rel="noopener">Foto</a> di ${esc(sp.cred[0])}, <a href="${sp.cred[3]}" target="_blank" rel="noopener">${sp.cred[1]}</a>, ritagliata.</p>` : ''}` };
};
V.nuovospot = () => {
  if (!O.crew) return V.spot(); bs ||= { nome: '', zona: '', note: '', ost: {}, ff: [] }; const tre = (id, v) => `<div class="fasce sottili" role="group">${v.map(([k, t]) => `<button type="button" data-a="bset" data-d="${id}" data-k="${k}" aria-pressed="${String(bs[id]) === k}">${t}</button>`).join('')}</div>`, tot = tutteF().length;
  return { c: 'grip', nav: 'spot', h: `${ind('spot', 'Spot')}<h1 class="go" style="margin:6px 0 12px;font-size:48px">${bs.id ? 'Modifica spot' : 'Nuovo spot'}</h1><label for="sn" style="font-weight:700">Nome</label><input class="campo bsi" id="sn" data-c="nome" maxlength="40" value="${esc(bs.nome)}" autocomplete="off" style="margin:4px 0 12px"><label for="sz" style="font-weight:700">Dove</label><input class="campo bsi" id="sz" data-c="zona" maxlength="80" placeholder="Via o quartiere" value="${esc(bs.zona)}" autocomplete="off" style="margin:4px 0 8px"><button class="b o" data-a="quisono" style="width:100%">${bs.lat != null ? 'Posizione presa. Aggiornala' : 'Sono allo spot: prendi la posizione'}</button>
<h2 class="st" style="margin:24px 0 4px">Cosa c’è</h2><p style="font-size:15px;margin-bottom:8px">Tocca più volte per cambiare altezza.</p><div class="mattoni">${Object.entries(OSTACOLI).map(([t, [n]]) => `<button data-a="bost" data-k="${t}" aria-pressed="${!!bs.ost[t]}">${icOst(t, 40)}<span>${n}</span><small>${bs.ost[t] ? altezza(t, bs.ost[t]) || 'c’è' : ''}</small></button>`).join('')}</div>
<h2 class="st" style="margin:24px 0 8px">Asfalto</h2>${tre('fondo', FONDO.map((t, i) => [String(i + 1), t]))}<h2 class="st" style="margin:20px 0 8px">Luce la sera</h2>${tre('luce', [['true', 'Sì'], ['false', 'No']])}<h2 class="st" style="margin:20px 0 8px">Ti cacciano</h2>${tre('cac', CACCIA.map((t, i) => [String(i), t]))}
<h2 class="st" style="margin:24px 0 4px">Foto</h2><p style="font-size:15px;margin-bottom:8px">La prima è la copertina. Inquadra lo spot, non le persone. Massimo tre.</p><div class="gal piccola">${tutteF().map((f, i) => `<span>${f.p ? `<img data-foto="${f.p}" alt="">` : `<img src="${f.u}" alt="">`}<button data-a="nofoto" data-k="${i}" aria-label="Togli la foto">${sv('<path d="M6 6L18 18M18 6L6 18"/>', 18, 3)}</button>${i ? `<button class="copri" data-a="copri" data-k="${i}">Usa come copertina</button>` : '<strong class="copri">Copertina</strong>'}</span>`).join('')}</div>${tot < 3 ? '<label class="b o" style="width:100%;cursor:pointer;margin-top:8px">Aggiungi una foto<input type="file" accept="image/*" id="fotospot" class="vh"></label>' : ''}
<label for="so" style="font-weight:700;display:block;margin-top:20px">Da sapere</label><textarea class="campo bsi" id="so" data-c="note" maxlength="200" rows="2" placeholder="Cera sul box, meglio la mattina" style="padding:10px 14px;margin:4px 0 16px">${esc(bs.note)}</textarea><button class="b" id="salvaspot" data-a="salvaspot" style="width:100%;background:#F2762B;border-color:#F2762B;color:#161412;font-size:18px">${bs.id ? 'Salva' : 'Aggiungi lo spot'}</button><p style="font-size:15px;margin-top:10px">Lo vede solo la tua crew.</p>` };
};
const tutteF = () => bs.ff; // {p} già online, {b,u} appena scelta
document.addEventListener('input', (e) => { if (e.target.classList.contains('bsi') && bs) bs[e.target.dataset.c] = e.target.value; });
async function fotoSpot() { // le foto stanno in una cartella chiusa: si aprono con un link che scade
  const l = $$('img[data-foto]'); if (!l.length || !O.sb) return; const v = [...new Set(l.map((i) => i.dataset.foto))].filter((p) => !(O.url[p]?.t > Date.now()));
  if (v.length) try { const { data } = await O.sb.storage.from('spot').createSignedUrls(v, 3600); (data || []).forEach((d) => { if (d.signedUrl) O.url[d.path] = { u: d.signedUrl, t: Date.now() + 3e6 }; }); } catch { /* senza rete */ }
  l.forEach((i) => { const u = O.url[i.dataset.foto]?.u; if (u && i.isConnected) i.src = u; });
}
async function rimpicciolisci(f) { // ridisegnata: più leggera e senza i dati nascosti, posizione compresa
  const u = URL.createObjectURL(f); try { const i = await new Promise((ok, no) => { const q = new Image(); q.onload = () => ok(q); q.onerror = no; q.src = u; }); for (const [m, q] of [[1280, .8], [1000, .7], [800, .6]]) { const k = Math.min(1, m / Math.max(i.naturalWidth, i.naturalHeight)), [c, x] = tela0(Math.round(i.naturalWidth * k), Math.round(i.naturalHeight * k)); x.drawImage(i, 0, 0, c.width, c.height); const b = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', q)); if (b && b.size < 950000) return b; } throw new Error('grande'); } finally { URL.revokeObjectURL(u); }
}
document.addEventListener('change', async (e) => { if (e.target.id !== 'fotospot' || !bs) return; const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const b = await rimpicciolisci(f); bs.ff.push({ b, u: URL.createObjectURL(b) }); vai(); } catch { avviso('Non riesco a usare questa foto'); } });
const viaFoto = async (l) => { if (l.length) try { await O.sb.storage.from('spot').remove(l); } catch { /* resta lì */ } };
async function caricaSpot() {
  const [a, b, c, d] = await Promise.all([O.sb.from('spot').select('*').eq('crew_id', O.crew.id).order('creato', { ascending: false }), O.sb.from('spot_chiusi').select('*').order('quando', { ascending: false }).limit(1000), O.sb.from('ritrovi').select('*').order('quando'), O.sb.from('ritrovi_chi').select('*')]); for (const x of [a, b, c, d]) colpa(x.error);
  O.spot = a.data.map(daRiga); O.chiusi = b.data.filter((x) => valida(x.trick)).map((x) => ({ s: x.spot_id, u: x.utente, k: x.trick, v: x.video, t: +new Date(x.quando) })); O.ritrovi = c.data.map((x) => ({ id: x.id, s: x.spot_id, da: x.da, q: +new Date(x.quando), f: +new Date(x.fino), chi: d.data.filter((y) => y.ritrovo_id === x.id).map((y) => y.utente) }));
}
const posizione = () => new Promise((ok, no) => { if (!navigator.geolocation) return no(); navigator.geolocation.getCurrentPosition((p) => ok([+p.coords.latitude.toFixed(5), +p.coords.longitude.toFixed(5)]), no, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }); });
function badgeSpot(k) { if (O.u && !PROVA && O.chiusi.some((c) => c.u === O.u.id && c.k === k && !c.v)) O.sb.from('spot_chiusi').update({ video: true }).eq('utente', O.u.id).eq('trick', k).then(() => aggiorna(), () => {}); }
function rigaSpot() { // controlla il modulo e prepara lo spot
  const n = bs.nome.trim(); if (!n) { avviso('Dai un nome allo spot'); $('#sn').focus(); return null; } if (!Object.values(bs.ost).some(Boolean)) { avviso('Scegli almeno una cosa che c’è'); return null; } if (!bs.ff.length) { avviso('Metti la foto di copertina'); return null; }
  return { nome: n, zona: bs.zona.trim(), note: bs.note.trim(), lat: bs.lat ?? null, lon: bs.lon ?? null, ostacoli: Object.entries(bs.ost).filter(([, h]) => h).map(([t, h]) => `${t}:${h}`), fondo: bs.fondo ? +bs.fondo : null, luce: bs.luce == null ? null : String(bs.luce) === 'true', cacciano: bs.cac == null ? null : +bs.cac };
}
const oraRitrovo = (k) => { let t = Date.now(); if (k === 'x') { const v = $('#oraq').value; if (!v) return 0; const [h, m] = v.split(':'); t = new Date().setHours(+h, +m, 0, 0); if (t < Date.now() - 6e5) t += 864e5; } else if (k !== '0') t = new Date().setHours(+k, 0, 0, 0); return t; };
async function salvaSpot() {
  if (PROVA) return avviso('Sei in prova: esci per farlo davvero');
  const b = $('#salvaspot'); if (b.disabled) return; const riga = rigaSpot(); if (!riga) return; b.disabled = true; b.textContent = 'Salvo';
  try {
    let id = bs.id; if (id) colpa((await O.sb.from('spot').update(riga).eq('id', id)).error); else { const { data: d, error } = await O.sb.from('spot').insert({ ...riga, crew_id: O.crew.id, autore: O.u.id }).select('id').single(); colpa(error); id = bs.id = d.id; }
    let perse = 0; for (const f of bs.ff) { if (f.p) continue; const p = `${id}/${O.u.id}-${crypto.randomUUID().slice(0, 8)}.jpg`, { error } = await O.sb.storage.from('spot').upload(p, f.b, { contentType: 'image/jpeg' }); if (error) perse++; else f.p = p; } colpa((await O.sb.from('spot').update({ foto: bs.ff.map((f) => f.p).filter(Boolean) }).eq('id', id)).error); await viaFoto(bs.tolte || []);
    bs = null; await caricaCrew(); location.hash = 'p-' + id; avviso(perse ? 'Spot salvato, ma una foto non è partita' : 'Spot salvato');
  } catch (e) { avviso(perche(e)); if (b.isConnected) { b.disabled = false; b.textContent = 'Riprova'; } }
}
addEventListener('hashchange', () => { rq = sq = viaS = tuttiR = cambio = false; segnP = segnS = ''; }, true);
Object.assign(A, {
  entraprova: async () => { if (!SITO) return entraProva(); if (O.mod && await quieto()) entraProva(); }, provamia: async () => { if (await quieto()) entraFinto(true); }, provapiena: async () => { if (await quieto()) entraFinto(false); }, fineprova: () => { history.replaceState(null, '', location.pathname + location.search + '#home'); location.reload(); },
  vicini: async () => { avviso('Cerco dove sei'); try { O.pos = await posizione(); vai(); } catch { avviso('Non riesco a leggere la posizione'); } },
  nuovospot: () => { bs = null; location.hash = 'nuovospot'; }, modspot: (k) => { const x = unoSpot(k), t = document.createElement('textarea'), pul = (v) => { t.innerHTML = v; return t.value; }; bs = { id: k, nome: pul(x.nome), zona: pul(x.zona), note: pul(x.note), lat: x.lat, lon: x.lon, ost: Object.fromEntries(x.ost), fondo: x.fondo, luce: x.luce, cac: x.cac, ff: x.foto.map((p) => ({ p })) }; location.hash = 'nuovospot'; },
  quisono: async () => { avviso('Prendo la posizione'); try { [bs.lat, bs.lon] = await posizione(); vai(); avviso('Posizione presa'); } catch { avviso('Non riesco a leggere la posizione: controlla i permessi'); } },
  bost: (k) => { const m = k === 'piano' ? 1 : 3; bs.ost[k] = ((bs.ost[k] || 0) + 1) % (m + 1); vai(); }, bset: (k, d) => { bs[d.d] = String(bs[d.d]) === k ? null : k; vai(); },
  copri: (k) => { bs.ff.unshift(...bs.ff.splice(+k, 1)); vai(); }, tuttir: () => { tuttiR = !tuttiR; vai(); },
  nofoto: (k) => { const [f] = bs.ff.splice(+k, 1); if (f.p) (bs.tolte ||= []).push(f.p); vai(); }, salvaspot: salvaSpot,
  apriq: () => { rq = true; vai(); }, chiama: async (k) => { const sp = dove()[1], t = oraRitrovo(k); if (!t) return avviso('Scegli l’ora'); rq = false; await chiedi(() => O.sb.from('ritrovi').insert({ crew_id: O.crew.id, spot_id: sp, da: O.u.id, quando: new Date(t).toISOString(), fino: new Date(t + 4 * 36e5).toISOString() }), 'La crew lo vede'); },
  vengo: (k) => { const su = O.ritrovi.find((q) => q.id === k)?.chi.includes(O.u.id); chiedi(() => su ? O.sb.from('ritrovi_chi').delete().match({ ritrovo_id: k, utente: O.u.id }) : O.sb.from('ritrovi_chi').insert({ ritrovo_id: k, utente: O.u.id }), su ? 'Tolto' : 'Ci sei'); }, ritrovovia: (k) => chiedi(() => O.sb.from('ritrovi').delete().eq('id', k), 'Annullato'),
  siqui: () => { sq = true; vai(); }, noqui: () => { sq = false; vai(); }, qui: (k) => { const sp = dove()[1]; sq = false; chiedi(() => O.sb.from('spot_chiusi').insert({ spot_id: sp, utente: O.u.id, trick: k, video: badge(k) }), badge(k) ? 'Record segnato, con badge' : 'Record segnato. Con il video ha anche il badge'); },
  viaspot: async (k) => { if (!viaS) { viaS = true; return vai(); } const f = unoSpot(k).foto; if (await chiedi(async () => { await viaFoto(f); return O.sb.from('spot').delete().eq('id', k); }, 'Spot eliminato')) location.hash = 'spot'; },
});

/* profilo finto: una crew piena da guardare. Vive solo in memoria e non parla mai con il database */
// prima di staccarsi dal database si finisce di salvare quello vero
async function quieto() { if (PROVA) return false; clearTimeout(O.t); if (O.u) await invia(); for (let i = 0; i < 60 && (O.giro || O.agg); i++) await new Promise((ok) => setTimeout(ok, 100)); if (O.giro || O.agg) { avviso('Sto ancora salvando: riprova fra poco'); return false; } return true; }
/* MODALITA' DI PROVA: solo per chi modera, dal Profilo. Una copia in memoria con una crew inventata: si compila tutto, non si salva e non parte niente.
   mia = si comincia dai propri progressi; altrimenti da un profilo gia' pieno */
function entraFinto(mia) {
  if (!O.mod || PROVA) return; const io_ = JSON.parse(JSON.stringify(S));
  clearTimeout(timer); clearTimeout(O.t); PROVA = 'finto'; coda.length = 0; $('#premio').hidden = true; S = NUOVO(); am = {}; O.u = O.crew = null; const sam = amici().find((m) => m.id === 'samir'), t0 = Date.now(), ore = 36e5;
  Object.assign(S, { nome: 'Skater', nata: t0, fatti: { ...sam.F }, tav: sam.t.tav, legno: 5, graf: 3, col: 0, ruote: 2, truck: 1 }); sam.t.tav.forEach((x) => { S.stk[x.k] = t0; }); Object.keys(S.fatti).forEach((k, i) => { if (i % 3) S.vid[k] = S.fatti[k]; });
  if (mia) S = pulisci(io_); S.crew = null; am = {}; S.lvn = conti().lv; const A_ = amici().map((m) => ({ ...m, pr: {} })), miei = Object.keys(S.fatti), due = ['samir', 'marta'].map((id) => A_.find((m) => m.id === id)), libero = provabili(miei);
  const chiusi = SPOT_FINTI.flatMap((sp) => { const w = mondiDi(sp), qui = (F) => Object.keys(F).filter((k) => w.has(mondo(k))); return [...A_.flatMap((m) => qui(m.F).filter((k) => sorte(sp.id + m.id + k) > .8).slice(-4).map((k) => ({ s: sp.id, u: m.id, k, v: sorte('v' + m.id + k) > .4, t: m.F[k] }))), ...qui(S.fatti).slice(-2).map((k) => ({ s: sp.id, u: 'io', k, v: badge(k), t: S.fatti[k] }))]; });
  Object.assign(O, { u: { id: 'io', email: 'Modalità di prova', meta: {} }, stato: 'Qui non si salva niente', sb: {}, amici: A_, rispetti: [], chiusi, crew: { id: 'finta', nome: 'Ginocchia Rotte', codice: 'FINTA000', capo: 'io', ob: { s: { g: null }, m: { g: null } } } });
  O.spot = SPOT_FINTI.map((x, i) => ({ ...x, foto: [...x.foto], casa: true, autore: i % 2 ? 'teo' : 'io' })); O.spot.forEach((x) => x.foto.forEach((p) => { O.url[p] = { u: p, t: Infinity }; }));
  const h18 = new Date().setHours(18, 0, 0, 0), q = h18; O.ritrovi = [{ id: 'r1', s: O.spot[0].id, da: 'teo', q, f: Math.max(q, t0) + 4 * ore, chi: ['samir', 'nina'] }];
  O.duelli = due.map((m, i) => { const suo = provabili(Object.keys(m.F))[0], mio = libero[i]; if (!mio || !suo) return {}; if (!i) return { id: 'd0', mia: false, chi: m.id, stato: 'attesa', fine: 0, t: t0 - 5 * ore, mio, suo, tm: 0, ts: 0 }; S.prova.push(mio); S.prove[mio] = [2, 1, [giorno(t0)]]; m.pr[suo] = 3; return { id: 'd1', mia: true, chi: m.id, stato: 'aperta', fine: t0 + 4 * 24 * ore, t: t0 - 3 * 24 * ore, mio, suo, tm: 0, ts: 0 }; }).filter((d) => d.mio && d.suo);
  O.video = [['teo', 1, 0], ['giulia', 2, 1], ['io', 3, 0], ['samir', 2, 0], ['dario', 1, 1], ['teo', 3, 2]].map(([u, f, n], i) => { const F_ = u === 'io' ? S.fatti : A_.find((m) => m.id === u).F, k = Object.keys(F_).sort((a, b) => F_[b] - F_[a])[n]; if (!k) return null; const v = { id: 'vf' + i, u, crew: 'finta', k, ext: 'mp4', t: F_[k] }; O.url['v/' + fileV(v)] = { u: `demo/video-${f}.mp4`, t: Infinity }; O.url['v/' + jpgV(v)] = { u: `demo/video-${f}.jpg`, t: Infinity }; return v; }).filter(Boolean).sort((a, b) => b.t - a.t);
  const vS = O.video.find((v) => v.u === 'dario'), or = (h) => new Date(t0 - h * ore).toISOString(); O.mod = true; O.problemi = [{ id: 'q1', nome: 'Teo', testo: 'Nel kickflip il video si ferma dopo un secondo', pagina: 'trick r-kick', telefono: 'Android 14, Pixel 7, Chrome, schermo 412×915', errore: '', quando: or(3) }]; O.modD = { persone: [{ id: 'p1', nome: 'xX_Bullo_Xx', crew: 'Altra Crew', motivi: ['molesto', 'molesto', 'offensivo'], note: ['Scrive nomi di spot con insulti'], prima: or(20), chiuse: 1 }], video: [{ id: vS.id, utente: 'dario', nome: 'Dario', trick: vS.k, ext: 'mp4', nascosto: true, motivi: ['persone', 'pericoloso'], prima: or(5) }], spot: [{ id: 's1', nome: 'Cortile privato', note: 'Si scavalca il cancello', foto: [O.spot[2].foto[0]], motivi: ['privato'], prima: or(40) }], sospesi: [] };
  Object.assign(A, { // le azioni che di solito passano dal database, qui cambiano solo quello che vedi
    chiama: (k) => { const s = dove()[1], t = oraRitrovo(k); if (!t) return avviso('Scegli l’ora'); rq = false; O.ritrovi.push({ id: 'r' + Date.now(), s, da: 'io', q: t, f: t + 4 * ore, chi: [] }); vai(); avviso('La crew lo vede'); },
    vengo: (k) => { const r = O.ritrovi.find((x) => x.id === k), su = r.chi.includes('io'); r.chi = su ? r.chi.filter((x) => x !== 'io') : [...r.chi, 'io']; vai(); avviso(su ? 'Tolto' : 'Ci sei'); },
    ritrovovia: (k) => { O.ritrovi = O.ritrovi.filter((x) => x.id !== k); vai(); avviso('Annullato'); },
    qui: (k) => { sq = false; O.chiusi.push({ s: dove()[1], u: 'io', k, v: badge(k), t: Date.now() }); vai(); avviso('Record segnato'); },
    viaspot: (k) => { if (!viaS) { viaS = true; return vai(); } O.spot = O.spot.filter((x) => x.id !== k); O.ritrovi = O.ritrovi.filter((x) => x.s !== k); location.hash = 'spot'; avviso('Spot eliminato'); },
    salvaspot: () => { const r = rigaSpot(); if (!r) return; const foto = bs.ff.map((f, i) => { if (f.p) return f.p; const p = `nuova-${Date.now()}-${i}`; O.url[p] = { u: f.u, t: Infinity }; return p; }), id = bs.id || 'nuovo' + Date.now(), x = { ...daRiga({ ...r, id, foto, autore: 'io', crew_id: 'finta' }) }, i = O.spot.findIndex((y) => y.id === id); if (i < 0) O.spot.unshift(x); else O.spot[i] = { ...x, autore: O.spot[i].autore, cred: foto[0] === O.spot[i].foto[0] ? O.spot[i].cred : undefined }; bs = null; location.hash = 'p-' + id; avviso('Spot salvato'); },
    risposta: (k, d) => { const x = O.duelli.find((y) => y.id === k); if (d.d) Object.assign(x, { stato: 'aperta', t: Date.now(), fine: Date.now() + SETTE }); else x.stato = 'rifiutata'; vai(); avviso(d.d ? 'Sfida accettata' : 'Sfida rifiutata'); },
    lancia: () => { O.duelli.push({ id: 'd' + Date.now(), mia: true, chi: bd.chi, stato: 'attesa', fine: 0, t: Date.now(), mio: bd.mio, suo: bd.suo, tm: 0, ts: 0 }); bd = null; location.hash = 'crew'; avviso('Sfida lanciata'); },
    rispetto: (k) => { const [a, t] = k.split('|'), i = O.rispetti.findIndex((x) => x.a === a && x.k === t); if (i < 0) O.rispetti.push({ mio: true, a, k: t }); else O.rispetti.splice(i, 1); vai(); },
  });
  sel = null; location.hash = mia ? 'home' : 'crew'; vai(); scrollTo(0, 0);
}

if (SITO && top !== self) document.documentElement.hidden = true; // dentro la cornice di un altro sito non si mostra: qualcuno potrebbe farti toccare tasti che non vedi
S = pulisci(leggi()); if (S.ses && Date.now() - S.ses.t > 18 * 36e5) { archivia(); salva(); } passi = 0; const ritorno_ = daEmail(); vai(); collega(); recuperaVideo(); if (ritorno_) tornaDaEmail(ritorno_); else avvia();
// si aggiorna da sola: quando arriva una versione nuova ricarica subito se non hai ancora toccato niente, altrimenti al primo cambio di pagina
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && top === self) {
  const sw = navigator.serviceWorker, avevo = !!sw.controller; let toccato = false, nuova = false;
  const ricarica = () => { if (nuova && !PROVA && !bs) { nuova = false; location.reload(); } };
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { toccato = true; }, { capture: true, once: true });
  sw.addEventListener('controllerchange', () => { if (!avevo) return; nuova = true; if (!toccato) ricarica(); }); addEventListener('hashchange', ricarica);
  sw.register('sw.js', { updateViaCache: 'none' }).then((r) => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {});
}
}
