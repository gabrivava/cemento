// Cemento: trick, albero, sticker. Tutti i contenuti dell'app stanno qui.
// Chiave di un trick: stance-entrata  oppure  stance-entrata-ostacolo-lato-uscita
// es. "r-kick" = kickflip regular, "r-kick-btail-b-roll" = kickflip backside tailslide su box
const ICONE = 'roll ollie shove r5050 b5050 manual fs180 rboard bnose nmanual bs180 r50 b50 rfeeble btail kick rlip bng heel rsmith bcrook varial rcrook blip shove3 tre fsflip rover bblunt bsmith bsflip rnose hard rblunt bnb bigspin nocomply boneless fastplant handplant imposs casper primo onefoot vheel inward double laser dropin rock axle qblunt bover bfeeble bboard rng rtail rnb fmanual smanual snmanual fshove fsheel bsheel fs360 bs360 bigflip'.split(' ');
const FOGLIO = 'teschio occhio cobra tigre mano squalo tv fungo otto piccione polpo kickflip tre falena astro ariete cuore diamante ramen scarabeo lumaca sole switch gatto'.split(' ');

const MONDI = { F: 'Flat', R: 'Rail', B: 'Box', M: 'Manual' };
const STANCE = {
  r: ['Regular', 0, ''],
  f: ['Fakie', 1.5, 'Vai all’indietro con i piedi nella tua posizione normale.'],
  n: ['Nollie', 3, 'Vai in avanti, ma il pop lo dai dal nose con il piede davanti.'],
  s: ['Switch', 4, 'Piedi invertiti: tutto a specchio rispetto al solito.'],
};
// nome, difficoltà, come si fa
const ENTRATE = {
  ollie: ['Ollie', 1, 'Piede dietro sul tail, davanti a metà tavola. Schiocca, trascina il piede avanti, poi livella in aria.'],
  shove: ['Shove-it', 2, 'Il piede dietro spazza il tail verso la tua schiena. La tavola gira piatta di 180, tu resti dritto.'],
  fshove: ['Frontside shove-it', 2, 'Il piede dietro spinge il tail in avanti, dal lato della pancia. La tavola gira piatta davanti a te.'],
  fs180: ['Frontside 180', 2, 'Ollie aprendo il petto verso dove vai. Prima girano le spalle, poi i piedi. Atterri in fakie.'],
  bs180: ['Backside 180', 2, 'Ollie dando la schiena a dove vai. Carica le spalle prima del pop: atterri quasi alla cieca, in fakie.'],
  kick: ['Kickflip', 3, 'Ollie, poi il piede davanti scivola in diagonale ed esce dal bordo dei talloni, vicino al nose.'],
  heel: ['Heelflip', 3, 'Come il kickflip, ma il piede davanti esce dal lato delle punte: l’ultimo a toccare è il tallone.'],
  varial: ['Varial flip', 4, 'Shove-it e kickflip nello stesso colpo. Spazza poco e frusta leggero, sennò scappa.'],
  shove3: ['360 shove-it', 6, 'Come lo shove-it, ma con il piede dietro più sul bordo e più spinta. Salta alto e aspettala.'],
  tre: ['Tre flip', 6, 'Piede dietro nell’angolo del tail. Fa quasi tutto la spazzata, quello davanti accompagna il giro.'],
  fsflip: ['Frontside flip', 4.5, 'Frontside 180 con un kickflip dentro. Gira le spalle, dai il flip e riprendila mentre giri.'],
  bsflip: ['Backside flip', 5, 'Backside 180 con un kickflip dentro. Il flip parte subito, il corpo lo insegue.'],
  fsheel: ['Frontside heelflip', 5, 'Frontside 180 con un heelflip dentro. Il petto si apre, il tallone tira: vanno dalla stessa parte.'],
  bsheel: ['Backside heelflip', 6, 'Backside 180 con un heelflip dentro. Il tallone esce dalle punte mentre giri di schiena.'],
  hard: ['Hardflip', 6, 'Shove-it frontside più kickflip: la tavola passa quasi in piedi tra le gambe. Tienile larghe.'],
  bigspin: ['Bigspin', 4.5, '360 shove-it mentre il corpo gira di 180 dalla stessa parte. Spalle in anticipo.'],
  bigflip: ['Bigspin flip', 7, 'Bigspin con un kickflip dentro. Prima serve un tre flip sicuro, poi aggiungi il 180 del corpo.'],
  fs360: ['Frontside 360', 7, 'Il frontside 180 portato fino in fondo. Carica tanto le spalle e guarda oltre quella davanti.'],
  bs360: ['Backside 360', 7, 'Il backside 180 portato fino in fondo. Testa e spalle tirano, i piedi restano sulle viti.'],
};
const GRIND = {
  5050: ['50-50', 2, 'Tutti e due i truck sull’ostacolo. Spalle parallele, peso al centro.'],
  50: ['5-0', 3, 'Solo il truck dietro. Peso sulla gamba dietro e nose alto, senza strisciare il tail.'],
  ng: ['Nosegrind', 4, 'Solo il truck davanti. Spalla davanti sopra il nose, gamba dietro morbida.'],
  crook: ['Crooked', 4, 'Truck davanti sul bordo e nose schiacciato di traverso. La coda resta dal lato da cui arrivi.'],
  over: ['Overcrook', 5, 'Come il crooked, ma la coda passa oltre l’ostacolo.'],
  smith: ['Smith', 5, 'Truck dietro sul bordo, quello davanti scende sotto il livello dal lato da cui arrivi.'],
  feeble: ['Feeble', 4, 'Truck dietro sul bordo, quello davanti passa oltre l’ostacolo.'],
  board: ['Boardslide', 2, 'Il truck davanti passa sopra. Scivoli di traverso sul centro della tavola, peso in mezzo.'],
  lip: ['Lipslide', 4, 'Qui è il truck dietro a passare sopra. Poi scivoli sul centro della tavola.'],
  nose: ['Noseslide', 3, 'Ruota di 90 e appoggia solo il nose. Peso sul piede davanti.'],
  tail: ['Tailslide', 4, 'Ruota di 90 e appoggia solo il tail. Peso sul piede dietro, spalle già pronte a uscire.'],
  blunt: ['Bluntslide', 6, 'Il truck dietro passa sopra e scivoli sul tail con le ruote sull’ostacolo. Serve un ollie alto.'],
  nb: ['Noseblunt', 7, 'Il truck davanti passa sopra e scivoli sul nose. Peso tutto davanti, non frenare.'],
};
// quanto pesa ogni grind su rail (r) e su box (b): non è lo stesso trick. Sul rail si parte dal boardslide, sul box dal 50-50
const PESO = {
  rboard: 2, r5050: 2.5, rlip: 3.5, r50: 4, rfeeble: 4.3, rnose: 4.6, rsmith: 5, rcrook: 5.2, rng: 5.4, rtail: 5.6, rover: 6, rblunt: 6.6, rnb: 7.5,
  b5050: 2, bboard: 2.4, bnose: 2.8, b50: 3.2, btail: 4, bng: 4.2, bcrook: 4.4, blip: 4.5, bsmith: 5, bfeeble: 5.2, bover: 5.6, bblunt: 6, bnb: 7,
};
// trick a terra in cui la posizione conta meno o più del solito: la half cab si impara molto prima di un flip
const PRECISI = { 'f-ollie': 1.4, 'f-shove': 2.2, 'f-bs180': 2.4, 'f-fs180': 2.6, 'n-ollie': 2.6, 'n-shove': 3, 'n-fs180': 3.4, 's-ollie': 3.5, 'f-kick': 3.6, 'f-bsflip': 5, 'n-kick': 5, 's-kick': 6 };
const MAN = {
  manual: ['Manual', 2, 'Solo ruote dietro. Ginocchia morbide, peso appena dietro il truck, guarda la fine del pad.'],
  nmanual: ['Nose manual', 3, 'Solo ruote davanti. Spalla davanti sopra il truck, correggi con la caviglia.'],
};
const USCITE = {
  roll: ['Esci dritto', 0], bs180: ['180 out', 2], shove: ['Shove-it out', 3], fshove: ['Frontside shove-it out', 3], kick: ['Kickflip out', 4], heel: ['Heelflip out', 4],
  varial: ['Varial flip out', 5], shove3: ['360 shove-it out', 6], bigspin: ['Bigspin out', 5], hard: ['Hardflip out', 7], tre: ['Tre flip out', 7],
};
// NOMI. Se entri girando di 180 (corpo compreso), sull'ostacolo non sei più nella tua posizione: da regular o nollie ci arrivi in switch,
// da fakie o switch torni nella tua. Frontside e backside si contano dopo il giro. Goofy non c'entra: è solo quale piede tieni davanti.
const GIRA180 = ['fs180', 'bs180', 'fsflip', 'bsflip', 'fsheel', 'bsheel', 'bigspin', 'bigflip'], SLIDE_ = ['board', 'lip', 'nose', 'tail', 'blunt', 'nb'];
const eSlide = (g) => !!g && SLIDE_.includes(g.slice(1)) && !MAN[g];
const gira180 = (i, g) => !!g && GIRA180.includes(i) && !eSlide(g); // negli slide il corpo gira di 90: niente switch
const sopraIn = (s, i, g) => gira180(i, g) ? { r: 's', n: 's', f: 'r', s: 'r' }[s] : s; // come stai sull'ostacolo
const inFakie = (g, o) => o === 'bs180' && eSlide(g); // dagli slide si esce "to fakie", non "180 out"
const pesoCombo = (s, i, g, o) => STANCE[s][1] + (i === 'ollie' ? 0 : ENTRATE[i][1]) + (PESO[g] || MAN[g][1]) + (gira180(i, g) && sopraIn(s, i, g) === 's' ? 1.5 : 0) + (inFakie(g, o) ? 1 : USCITE[o][1]);
const SPECIALI = [
  ['A terra', { nocomply: ['No comply', 'Il piede davanti scende a terra, quello dietro spazza il tail e la tavola ti torna sotto.'], boneless: ['Boneless', 'Prendi la tavola con la mano, piede davanti a terra, salta e rimettila sotto.'], fastplant: ['Fastplant', 'Stacca con un ollie, prendi la tavola e spingi a terra con il piede dietro.'], handplant: ['Handplant', 'Una mano sul coping, l’altra tiene la tavola: sei in verticale. Prima impara a cadere.'] }],
  ['Old school', { imposs: ['Impossible', 'La tavola si avvolge attorno al piede dietro, in verticale. Il piede davanti si toglie di mezzo.'], casper: ['Casper', 'Tavola capovolta in equilibrio sul tail: un piede sotto, l’altro sopra.'], primo: ['Primo', 'In piedi sulla tavola messa di taglio, sulle ruote. Peso preciso al centro.'], onefoot: ['One foot manual', 'Manual, poi stacchi il piede davanti. Prima tienilo lungo con due piedi.'] }],
  ['Flip rari', { vheel: ['Varial heel', 'Shove-it frontside più heelflip.'], inward: ['Inward heel', 'Shove-it backside più heelflip: il tallone tira dentro, la tavola gira verso di te.'], double: ['Double flip', 'Kickflip con due giri. Frusta più secca e salto più alto.'], laser: ['Laser flip', '360 shove-it frontside più heelflip. È il gemello cattivo del tre flip.'] }],
  ['Rampa', { dropin: ['Drop in', 'Tail sul coping, piede davanti sulle viti. Butta giù il peso tutto insieme: chi esita cade.'], rock: ['Rock to fakie', 'Truck davanti oltre il coping, tavola appoggiata, poi torni giù in fakie sollevandolo.'], axle: ['Axle stall', 'Ti fermi con tutti e due i truck sul coping, poi rientri.'], qblunt: ['Blunt to fakie', 'Ruote dietro sopra il coping, tail contro la rampa. Rientri in fakie con un piccolo ollie.'] }],
];
// nomi che gli skater usano davvero
const SOPRANNOMI = { 'n-ollie': 'Nollie', 'f-bs180': 'Half cab', 'f-bsflip': 'Half cab flip', 'f-bs360': 'Full cab', 'f-fs180': 'Frontside half cab', 'f-fsflip': 'Frontside half cab flip', 'f-fs360': 'Frontside full cab' };

// ALBERO. Si legge dal basso. Prima i gradini dei trick, poi quelli delle combo.
// Nei gradini dei trick ogni colonna è un mondo; "x" = un trick solo, "r5050" = grind con i due lati.
const GRADINI = [
  { n: 'Principiante', d: 'Ollie, 180, shove-it e half cab', tronco: ['r-ollie', 'r-shove', 'f-ollie', 'r-fs180', 'r-bs180', 'r-fshove', 'f-bs180'] },
  { n: 'Base', d: 'I primi grind e i manual', F: ['f-shove', 'n-ollie', 'f-fs180', 'n-shove'], R: ['board', '5050'], B: ['5050', 'board', 'nose'], M: ['r-manual', 'r-nmanual'] },
  { n: 'Intermedio', d: 'Arrivano i flip', F: ['r-kick', 'r-heel', 'n-fs180', 's-ollie', 'f-kick', 'r-varial'], R: ['lip', '50', 'feeble'], B: ['50', 'tail', 'ng'], M: ['f-manual', 'f-nmanual'] },
  { n: 'Avanzato', d: 'Flip che girano, grind cattivi', F: ['r-fsflip', 'r-bigspin', 'r-bsflip', 'f-bsflip', 'n-kick', 'r-fsheel', 'r-tre'], R: ['nose', 'smith', 'crook', 'ng'], B: ['crook', 'lip', 'smith', 'feeble'], M: ['n-manual', 's-manual'] },
  { n: 'Esperto', d: 'Switch, nollie e giri doppi', F: ['r-shove3', 's-kick', 'r-hard', 'n-heel', 'r-bsheel'], R: ['tail', 'over', 'blunt'], B: ['over', 'blunt'], M: ['n-nmanual'] },
  { n: 'Pro', d: 'Trick che si contano sulle dita', F: ['s-heel', 'r-fs360', 'r-bs360', 'r-bigflip', 's-tre'], R: ['nb'], B: ['nb'], M: ['s-nmanual'] },
  { n: 'Prime combo', d: 'Entri in ollie, esci girando', c: `ollie b5050 f bs180, ollie r5050 b bs180, ollie manual  bs180, ollie bnose f shove, ollie r50 b bs180, ollie b50 f shove, ollie rboard f bs180, ollie btail b bs180, ollie nmanual  bs180, ollie bng b bs180, ollie manual  shove, ollie rfeeble f bs180, ollie bcrook f shove, ollie rsmith b bs180, fs180 b5050 f roll, ollie rlip b bs180, ollie btail f fshove, ollie nmanual  shove, bs180 bng b roll, ollie rnose f fshove` },
  { n: 'Flip dentro', d: 'Flippi e ci atterri sopra', c: `kick manual  roll, kick b5050 f roll, kick rboard f roll, heel manual  roll, kick bnose b roll, kick r5050 b roll, heel b5050 f roll, varial manual  roll, kick btail b roll, kick rlip b roll, kick nmanual  roll, kick b50 b roll, heel rboard b roll, heel bnose f roll, kick r50 f roll, heel btail f roll, tre manual  roll, kick bng f roll, kick rfeeble f roll, kick bcrook f roll, heel nmanual  roll, kick bsmith f roll, heel rlip f roll, varial b5050 f roll` },
  { n: 'Flip fuori', d: 'Finisci lo slide e flippi giù', c: `ollie manual  kick, ollie b5050 f kick, ollie r5050 f kick, ollie bnose f kick, ollie manual  heel, ollie btail b kick, ollie r50 f kick, ollie b50 f heel, ollie nmanual  kick, ollie bnose b heel, ollie rboard f bigspin, ollie bng b kick, ollie manual  varial, ollie bcrook f kick, ollie rcrook f kick, ollie btail f heel, ollie nmanual  heel, ollie bsmith f kick, ollie manual  tre, ollie bnose f bigspin, ollie rfeeble f kick, ollie btail b bigspin, ollie nmanual  tre, ollie b5050 b tre` },
  { n: 'Dentro e fuori', d: 'Due flip nella stessa combo', c: `kick manual  kick, kick btail b bs180, kick r5050 b bs180, kick bnose f shove, heel manual  shove, kick b5050 f kick, kick rfeeble f bs180, heel btail f shove, kick nmanual  kick, kick bcrook f shove, kick rboard f bigspin, varial manual  bs180, kick bng b kick, heel manual  heel, kick rlip b bigspin, heel bnose f kick, tre manual  shove, kick bsmith f kick, kick r50 f kick, tre b5050 f shove, tre nmanual  shove, kick btail b bigspin` },
  { n: 'Al contrario', d: 'Le stesse cose in nollie, fakie e switch', c: `n-ollie bnose f roll, n-ollie manual  shove, s-ollie b5050 f roll, s-ollie rboard f roll, f-ollie bnose b roll, n-kick manual  roll, n-ollie rboard b roll, n-ollie bcrook f roll, f-kick nmanual  roll, s-ollie btail b roll, s-ollie r5050 b roll, s-kick b5050 f roll, s-kick manual  roll, n-heel bnose b roll, s-kick rboard f roll, n-kick btail f roll, n-kick nmanual  roll, s-kick btail b roll, n-kick rlip b roll, f-kick b50 b roll, s-heel manual  roll, s-tre manual  roll` },
  { n: 'Leggenda', d: 'Roba da video part', c: `tre bnose f roll, bigspin rboard f roll, hard manual  roll, tre b50 f roll, tre rlip b roll, tre btail b roll, fsflip manual  kick, kick rover f roll, tre bcrook f roll, bsflip bng b roll, kick rblunt b roll, kick bblunt b kick, tre manual  tre, hard b5050 f kick, s-kick btail b kick, tre rboard f bigspin, n-tre nmanual  kick, s-tre bnose f roll, tre rblunt b shove, tre bnb b bigspin, n-hard nmanual  tre, tre bblunt f tre` },
];
const RH = 138, NODI = [];
const ORDINI = ['FRBM', 'FRBM', 'RFMB', 'BMFR', 'MBRF', 'RFBM'], POSTI = [52, 148, 242, 338];
GRADINI.forEach((G, g) => {
  const X = G.X = { F: [195], R: [195], B: [195], M: [195] }; // dove passa ogni ramo, riga per riga
  const metti = (r, w, x, ks, t, extra) => NODI.push({ g, r, w, x, ks, t, ...extra });
  const coppia = (a, sx) => { for (const w in X) X[w].push(a.includes(w) === sx ? 100 : 290); };
  if (G.tronco) {
    const T = G.tronco; metti(1, 'FRBM', 195, [T[0]], ENTRATE.ollie[0]); for (const w in X) X[w].push(195);
    for (let i = 1; i < T.length; i += 2) { const r = (i + 3) / 2, a = ['FB', 'FM', 'FR'][(r - 2) % 3]; coppia(a, r % 2 === 0); [T[i], T[i + 1]].forEach((k, q) => metti(r, 'F', q ? 290 : 100, [k])); }
  } else if (G.c) {
    const L = G.c.split(',').map((q) => { let [i, o, l, u] = q.trim().replace(/ {2}/, ' - ').split(' '); if (l === '-') l = ''; if (!i.includes('-')) i = 'r-' + i; return [i, o, l, u].join('-'); });
    const peso = (k) => { const [s, i, o, , u] = k.split('-'); return pesoCombo(s, i, o, u); }; L.sort((a, b) => peso(a) - peso(b)); // dalla più facile
    const m = (k) => { const o = k.split('-')[2]; return MAN[o] ? 'M' : o[0].toUpperCase(); };
    for (let r = 1; L.length; r++) {
      const a = L.shift(), j = Math.max(0, L.findIndex((k) => m(k) !== m(a))), b = L.splice(j, 1)[0], sx = (r + (r >> 2)) % 2 === 0;
      coppia('F' + m(a), sx); metti(r, 'F' + m(a), sx ? 100 : 290, [a], '', { combo: true }); if (b) metti(r, 'F' + m(b), sx ? 290 : 100, [b], '', { combo: true });
    }
  } else {
    const n = Math.max(...'FRBM'.split('').map((w) => G[w].length));
    'FRBM'.split('').forEach((w) => { const x = POSTI[ORDINI[g].indexOf(w)]; for (let i = 0; i < n; i++) X[w].push(x);
      G[w].forEach((k, i) => { const r = 1 + Math.round(i * (n - 1) / Math.max(1, G[w].length - 1)), lo = w.toLowerCase();
        if (w === 'F') metti(r, w, x, [k]); else if (w === 'M') { const [s, q] = k.split('-'); metti(r, w, x, [`${s}-ollie-${q}--roll`], '', { ic: ({ f: { manual: 'fmanual' }, s: { manual: 'smanual', nmanual: 'snmanual' } }[s] || {})[q] || q }); }
        else metti(r, w, x, ['f', 'b'].map((l) => `r-ollie-${lo}${k}-${l}-roll`), GRIND[k][0]); }); });
  }
  G.righe = X.F.length - 1; for (const w in X) X[w].push(195);
});
NODI.sort((a, b) => a.g - b.g || a.r - b.r);

// STICKER: nome, come si prende, regola (x = conteggi calcolati da soli)
const STICKER = {
  mano: ['Rispetto', 'Chiudi il primo trick', (x) => x.tot >= 1],
  scarabeo: ['Scarabeo', 'Chiudi kickflip, heelflip e varial flip', (x) => ['r-kick', 'r-heel', 'r-varial'].every(x.ha)],
  switch: ['Mondo al contrario', 'Primo trick in switch', (x) => x.st.s >= 1],
  occhio: ['Occhio volante', 'Primo trick in nollie', (x) => x.st.n >= 1],
  squalo: ['Squalo di bowl', 'Chiudi drop in e rock to fakie', (x) => x.ha('sp-dropin') && x.ha('sp-rock')],
  tre: ['Tre flip', 'Chiudi il tre flip', (x) => x.ha('r-tre')],
  piccione: ['Boss del parchetto', 'Chiudi una combo della settimana', (x) => x.sett >= 1],
  cobra: ['Cobra', 'Chiudi 10 grind e slide diversi', (x) => x.grind >= 10],
  lumaca: ['Con calma', 'Segna 50 cadute e continua', (x) => x.cadute >= 50],
  fungo: ['Bosco storto', 'Chiudi 4 trick speciali', (x) => x.sp >= 4],
  kickflip: ['Kickflip', 'Kickflip in tutte e quattro le stance', (x) => 'rfns'.split('').every((s) => x.ha(s + '-kick'))],
  cuore: ['Cuore di cemento', 'Vinci 5 partite a S.K.A.T.E.', (x) => x.vinte >= 5],
  gatto: ['Terzo occhio', 'Gioca 10 partite a S.K.A.T.E.', (x) => x.giocate >= 10],
  sole: ['Alba in piazza', 'Chiudi un trick prima delle 8', (x) => x.alba >= 1],
  tv: ['Fuori onda', 'Chiudi un trick dopo mezzanotte', (x) => x.fonda >= 1],
  falena: ['Falena', 'Chiudi 10 trick dopo le 21', (x) => x.notte >= 10],
  otto: ['Otto maledetto', 'Chiudi 8 combo in un giorno', (x) => x.comboDi >= 8],
  polpo: ['Otto braccia', 'Chiudi combo con 8 uscite diverse', (x) => x.uscite >= 8],
  tigre: ['Tigre', 'Arriva al livello 20', (x) => x.lv >= 20],
  teschio: ['Teschio in fiamme', 'Chiudi 25 combo', (x) => x.combo >= 25],
  ramen: ['Dopo sessione', 'Skata in 30 giorni diversi', (x) => x.giorni >= 30],
  ariete: ['Ariete', 'Arriva al livello 30', (x) => x.lv >= 30],
  diamante: ['Puro diamante', 'Chiudi 50 trick in switch', (x) => x.st.s >= 50],
  astro: ['Fuori orbita', 'Skata in 100 giorni diversi', (x) => x.giorni >= 100],
};

// GARAGE: cosa si sblocca salendo di livello. [nome, livello, colori]
const LEGNI = [['Acero', 1, ''], ['Vinaccia', 3, '#8a2038'], ['Notte', 5, '#27407e'], ['Bosco', 8, '#24684c'], ['Fumo', 11, '#3a3838'], ['Viola', 14, '#5d3390'], ['Tramonto', 18, 'linear-gradient(#e8562a,#d42a62 55%,#4b2a86)'], ['Righe', 23, 'repeating-linear-gradient(#d8452a 0 26px,#f2b53a 26px 52px,#2a7f86 52px 78px)'], ['Tigrata', 28, 'repeating-linear-gradient(162deg,#f08a24 0 22px,#2a201a 22px 31px)'], ['Cromo', 35, 'linear-gradient(100deg,#8d959e,#f4f7fa 30%,#9aa3ad 48%,#e9eef2 66%,#79828c)']];
const GRIP = [['Nera', 1, ''], ['Vinaccia', 4, '#7c2038'], ['Notte', 7, '#24407c'], ['Bosco', 10, '#1f5c42'], ['Viola', 13, '#512c80'], ['Spaccata', 17, 'linear-gradient(115deg,#7c2038 50%,#24407c 50%)'], ['Brace', 26, 'linear-gradient(#3a1512,#8a3312)']];
const RUOTE = [['Solo legno', 1, ''], ['Bianche', 2, '#f7f3ea'], ['Rosse', 6, '#cf2744'], ['Verdi', 9, '#2ba077'], ['Blu', 12, '#2f63e2'], ['Arancio', 16, '#f07a22'], ['Nere', 21, '#2e2c2f'], ['Oro', 30, '#dfae38']];
const TRUCK = [['Alluminio', 1, ''], ['Neri', 4, '#29282b'], ['Bianchi', 9, '#f3f0ea'], ['Rossi', 13, '#c4283f'], ['Blu', 17, '#2c56cc'], ['Bicolore', 22, '#29282b', '#dba62f'], ['Oro', 29, '#dba62f']]; // [nome, livello, colore, colore del corpo se diverso]
const COLORI = [['Bianco', '#f4f0e6'], ['Nero', '#1c1b1d'], ['Rosso', '#cf2744'], ['Arancio', '#f07a22'], ['Giallo', '#f2bd2c'], ['Verde', '#1f9c6c'], ['Azzurro', '#4fb3e6'], ['Blu', '#2747c4'], ['Viola', '#7a3fc0'], ['Rosa', '#f27aa8']];
// grafiche della tavola: [nome, file, come si guadagna, controllo]. Le prime sono libere.
const GRAFICHE = [
  ['Nessuna', ''], ['Strisce', 'strisce'], ['Scacchi', 'scacchi'], ['Onde', 'onde'],
  ['Colata', 'colata', 'Chiudi 5 manual', (x) => x.w.M >= 5], ['Fulmine', 'fulmine', 'Chiudi 25 trick', (x) => x.tot >= 25], ['Fiamme', 'fiamme', 'Chiudi 10 trick su rail', (x) => x.w.R >= 10],
  ['Ragnatela', 'ragnatela', 'Cadi 50 volte', (x) => x.cadute >= 50], ['Raggi', 'raggi', '10 trick in switch, nollie o fakie', (x) => x.st.s + x.st.n + x.st.f >= 10], ['Filo spinato', 'filo', 'Chiudi 10 combo', (x) => x.combo >= 10],
  ['Leopardo', 'leopardo', 'Arriva al livello 20', (x) => x.lv >= 20], ['Spruzzi', 'spruzzi', 'Distruggi una tavola', (x, rotta) => rotta()],
];
// CREW: tipi di obiettivo [nome, frase, unità, spiegazione, icona]
const TIPI = {
  trick: ['Trick', (n) => `Chiudi ${n} trick`, 'trick', 'Conta ogni trick nuovo', 'kick'],
  combo: ['Combo', (n) => `Chiudi ${n} combo`, 'combo', 'Solo quelle nuove', 'rcrook'],
  giorni: ['Giorni', (n) => `Skata ${n} ${n === 1 ? 'giorno' : 'giorni'}`, 'giorni in skate', 'Vale anche se cadi soltanto', 'roll'],
  punti: ['Punti', (n) => `Fai ${n} punti`, 'punti', 'I trick difficili pesano di più', 'tre'],
  k: ['Un trick preciso', () => '', '', 'Ne scegli uno e lo chiudi', 'ollie'],
};
// skater finti per provare la crew. g = fin dove arriva, combo = gradini di combo, w = dove preferisce, r = trick a settimana, ora = questa settimana, ob = obiettivi [settimana, mese]
const FINTI = [
  { n: 'Teo', c: '#6C97FF', g: 4, combo: 3, w: 'RF', r: 4, ora: 5, ob: [['trick', 1], ['combo', 1]], t: { legno: 2, graf: 6, col: 4, ruote: 1, truck: 1 }, sk: ['cobra', 'otto', 'astro'] },
  { n: 'Giulia', c: '#FF7D93', g: 4, combo: 4, w: 'BM', r: 4, ora: 4, ob: [['combo', 0], ['punti', 1]], t: { legno: 1, graf: 7, col: 0, ruote: 3, truck: 5, scritta: 'Giulia', colS: 4 }, sk: ['occhio', 'cuore'] },
  { n: 'Samir', c: '#35BE9B', g: 3, combo: 2, w: 'F', r: 3, ora: 3, ob: [['k', 1], ['trick', 1]], t: { legno: 3, graf: 5, col: 4, ruote: 2, truck: 2 }, sk: ['tigre', 'mano', 'tv'] },
  { n: 'Nina', c: '#F2BD2C', g: 1, combo: 0, w: 'F', r: 1, ora: 2, ob: [['giorni', 1], ['k', 0]], t: { legno: 0, graf: 3, col: 9, ruote: 1 }, sk: ['fungo'] },
  { n: 'Marta', c: '#B78BFF', g: 2, combo: 1, w: 'MB', r: 2, ora: 1, ob: [['k', 0], ['giorni', 1]], t: { legno: 5, graf: 8, col: 9, ruote: 4, truck: 1 }, sk: ['polpo', 'falena'] },
  { n: 'Dario', c: '#C9C2B4', g: 5, combo: 6, w: 'RB', r: 4, ora: 3, ob: [['punti', 0], ['combo', 2]], t: { legno: 4, graf: 9, col: 0, ruote: 2, truck: 6 }, sk: ['teschio', 'ariete', 'squalo', 'diamante'] },
  { n: 'Zoe', c: '#4FD0E0', pari: true, g: 5, combo: 6, w: 'FRBM', r: 2, ora: 1, ob: [['trick', 1], ['trick', 0]], t: { legno: 0, graf: 2, col: 6, ruote: 1 }, sk: ['gatto'] }, // sempre alla tua altezza
];
// Database online. La chiave è pubblica per natura: chi può leggere o scrivere cosa è deciso dalle regole in supabase/.
const ONLINE = { url: 'https://wdvrttbclnwilgmrqdpn.supabase.co', aperto: true, chiave: 'sb_publishable_5YLGFYquMgTaak3RdduYSw_qmaDpENv' };
// SPOT: cosa ci si può trovare [nome, mondo dei trick, disegno]. G = si salta
const OSTACOLI = {
  box: ['Box', 'B', '<path d="M3 9H21V18H3Z" fill="currentColor"/>'], rail: ['Rail', 'R', '<path d="M2 9H22M6 9V18M18 9V18"/>'], pad: ['Manual pad', 'M', '<path d="M2 18V14H22V18Z" fill="currentColor"/>'],
  gradini: ['Gradini', 'G', '<path d="M3 5H8V10H13V15H18V20H22"/>'], gap: ['Gap', 'G', '<path d="M2 10H8V20M22 10H16V20M8 6C10 3 14 3 16 6"/>'], bank: ['Bank', 'F', '<path d="M2 19H22L22 7Z"/>'], piano: ['Piano liscio', 'F', '<path d="M2 17H22M7 12H17"/>'],
};
// spot di prova: posti veri e foto libere da Wikimedia Commons; trick, ritrovi e gente sono inventati
const SPOT_FINTI = [
  { id: 'finto1', nome: "Maloof Skatepark", zona: "Washington", note: "Manual pad larghi e bassi, buoni per iniziare.", lat: null, lon: null, ost: [['pad', 1], ['box', 1], ['bank', 2]], fondo: 1, luce: null, cac: null, cop: 'img/spot-1.webp', cred: ["Hiersgarr", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Maloof_Skatepark_2.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto2', nome: "Azzano San Paolo", zona: "Bergamo", note: "", lat: null, lon: null, ost: [['bank', 2], ['box', 1], ['piano', 1]], fondo: 1, luce: null, cac: null, cop: 'img/spot-2.webp', cred: ["Luigi Chiesa", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Azzano_San_Paolo_skatepark.jpg", "https://creativecommons.org/licenses/by/3.0"] },
  { id: 'finto3', nome: "Skatepark di Massy", zona: "Vicino a Parigi", note: "Rail bassi lungo tutto il bordo.", lat: null, lon: null, ost: [['rail', 1], ['box', 1], ['bank', 1]], fondo: 1, luce: null, cac: null, cop: 'img/spot-3.webp', cred: ["Marianne Casamance", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Skate_park_de_Massy.jpg", "https://creativecommons.org/licenses/by-sa/3.0"] },
  { id: 'finto4', nome: "Lingnerallee", zona: "Dresda", note: "", lat: null, lon: null, ost: [['box', 1], ['bank', 1], ['rail', 2], ['piano', 1]], fondo: 1, luce: null, cac: null, cop: 'img/spot-4.webp', cred: ["Albrecht Voß", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Dresden,_Lingnerallee,_Skatepark,_17.6.2.40-060705.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto5', nome: "Hafenpark", zona: "Francoforte", note: "Tutto curve e dossi, sul fiume.", lat: null, lon: null, ost: [['bank', 2], ['piano', 1]], fondo: 1, luce: null, cac: null, cop: 'img/spot-5.webp', cred: ["Simsalabimbam", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hafenpark-2016-Skatepark-Ffm-260.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto6', nome: "Kesselbrink", zona: "Bielefeld", note: "", lat: null, lon: null, ost: [['bank', 1], ['box', 2], ['gradini', 1]], fondo: 1, luce: null, cac: null, cop: 'img/spot-6.webp', cred: ["Zefram", "CC BY 2.0 de", "https://commons.wikimedia.org/wiki/File:Bielefeld_Kesselbrink_Skatepark.jpg", "https://creativecommons.org/licenses/by/2.0/de/deed.en"] },
];
