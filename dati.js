// Skate Crew: trick, albero, sticker. Tutti i contenuti dell'app stanno qui.
// Chiave di un trick: stance-entrata  oppure  stance-entrata-ostacolo-lato-uscita
// es. "r-kick" = kickflip regular, "r-kick-btail-b-roll" = kickflip backside tailslide su box
const ICONE = 'roll ollie shove r5050 b5050 manual fs180 rboard bnose nmanual bs180 r50 b50 rfeeble btail kick rlip bng heel rsmith bcrook varial rcrook blip shove3 tre fsflip rover bblunt bsmith bsflip rnose hard rblunt bnb bigspin nocomply boneless fastplant handplant imposs casper primo onefoot vheel inward double laser dropin rock axle qblunt bover bfeeble bboard rng rtail rnb fmanual smanual snmanual fshove fsheel bsheel fs360 bs360 bigflip vpump vkickb vkickf vtail vnose vfrock vrnr v5050 v50 vfeeble vsmith vlip vng vnb vdis vair vbat vinv vplant vpivot vegg v540 v720 v900 vjudo vslash vstale vtape vcab'.split(' ');
const FOGLIO = 'teschio occhio cobra tigre mano squalo tv fungo otto piccione polpo kickflip tre falena astro ariete cuore diamante ramen scarabeo lumaca sole switch gatto'.split(' ');

const MONDI = { F: 'Flat', R: 'Rail', B: 'Box', M: 'Manual', V: 'Rampa' };
const RAMI = { L: 'Coping', G: 'Grind', A: 'Aria', P: 'Plant' }; // i quattro rami della rampa
const STANCE = {
  r: ['Regular', 0, ''],
  f: ['Fakie', 1.5, 'Vai all’indietro con i piedi nella tua posizione normale.'],
  n: ['Nollie', 3, 'Vai in avanti, ma il pop lo dai dal nose con il piede davanti.'],
  s: ['Switch', 4, 'Resti nella tua posizione, ma vai verso il tail: a poppare è il nose, che adesso sta dietro.'],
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
  bigflip: ['Bigflip', 7, 'Bigspin con un kickflip dentro. Prima serve un tre flip sicuro, poi aggiungi il 180 del corpo.'],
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
  ['A terra', { nocomply: ['No comply', 'Il piede davanti scende a terra, quello dietro spazza il tail e la tavola ti torna sotto.'], boneless: ['Boneless', 'Prendi la tavola con la mano, piede davanti a terra, salta e rimettila sotto.'], fastplant: ['Fastplant', 'Stacca con un ollie, prendi la tavola e spingi a terra con il piede dietro.'],  }],
  ['Old school', { imposs: ['Impossible', 'La tavola si avvolge attorno al piede dietro, in verticale. Il piede davanti si toglie di mezzo.'], casper: ['Casper', 'Tavola capovolta in equilibrio sul tail: un piede sotto, l’altro sopra.'], primo: ['Primo', 'In piedi sulla tavola messa di taglio, sulle ruote. Peso preciso al centro.'], onefoot: ['One foot manual', 'Manual, poi stacchi il piede davanti. Prima tienilo lungo con due piedi.'] }],
  ['Flip rari', { vheel: ['Varial heel', 'Shove-it frontside più heelflip.'], inward: ['Inward heel', 'Shove-it backside più heelflip: il tallone tira dentro, la tavola gira verso di te.'], double: ['Double flip', 'Kickflip con due giri. Frusta più secca e salto più alto.'], laser: ['Laser flip', '360 shove-it frontside più heelflip. È il gemello cattivo del tre flip.'] }],
];
// nomi che gli skater usano davvero
const SOPRANNOMI = { 'n-ollie': 'Nollie', 'f-bs180': 'Half cab', 'f-bsflip': 'Half cab flip', 'f-bs360': 'Full cab', 'f-fs180': 'Frontside half cab', 'f-fsflip': 'Frontside half cab flip', 'f-fs360': 'Frontside full cab' };

// RAMPA. chiave: [nome, difficoltà, come si fa, icone, cosa serve prima, combo, consumo]. Frontside: petto verso il coping. Backside: schiena al coping.
const RAMPA = {
  'v-pump': ['Pompare', 1, 'Piega le ginocchia prima della curva e spingi mentre sali e scendi. Prendi velocità senza mai spingere a terra.', ['vpump'], []],
  'v-kickturn-b': ['Backside kickturn', 1.3, 'Sali, alza appena il nose e gira di 180 dando la schiena al coping. Peso sul truck dietro.', ['vkickb'], ['v-pump']],
  'v-kickturn-f': ['Frontside kickturn', 1.7, 'Come il backside, ma giri aprendo il petto verso il coping. Guarda subito in basso.', ['vkickf'], ['v-pump']],
  'sp-dropin': ['Drop in', 2, 'Tail sul coping, piede davanti sulle viti. Butta giù il peso tutto insieme: chi esita cade.', ['dropin'], ['v-pump']],
  'v-tail': ['Tail stall', 2.2, 'Sali in fakie, schiaccia il tail sul coping e fermati. Poi scendi come in un drop in.', ['vtail'], ['sp-dropin']],
  'sp-rock': ['Rock to fakie', 2.2, 'Truck davanti oltre il coping, tavola appoggiata, poi torni giù in fakie sollevandolo.', ['rock'], ['v-pump']],
  'sp-axle': ['Axle stall', 2.8, 'Ti fermi con tutti e due i truck sul coping, poi rientri girando le spalle verso la rampa.', ['axle'], ['v-kickturn-b', 'sp-dropin'], 0, '5050'],
  'v-nose': ['Nose stall', 2.8, 'Sali dritto e appoggia il nose sul coping, peso sul piede davanti. Rientri in fakie.', ['vnose'], ['sp-rock']],
  'v-pivot': ['Pivot', 3, 'Gira di 180 e fermati sul coping solo con il truck dietro. Poi rientri in avanti.', ['vpivot'], ['v-kickturn-b']],
  'v-rnr-b': ['Backside rock and roll', 3.2, 'Come il rock to fakie, ma rientri con un kickturn backside invece che in fakie.', ['vrnr'], ['sp-rock', 'v-kickturn-b'], 0, 'board'],
  'v-fakierock': ['Half cab rock', 3.4, 'Sali in fakie, giri di 180 e metti il truck davanti oltre il coping. Poi torni giù in fakie. Lo chiamano anche fakie rock.', ['vfrock'], ['v-rnr-b']],
  'v-slash-f': ['Frontside slash grind', 2.8, 'Curva larga sul coping con il petto verso l’alto: il truck dietro morde e passa via.', ['vslash'], ['v-kickturn-f'], 0, '50'],
  'v-slash-b': ['Backside slash grind', 3, 'Curva larga dando la schiena al coping: il truck dietro lo morde per un attimo e rientri.', ['vslash'], ['v-kickturn-b'], 0, '50'],
  'v-feeblefakie': ['Feeble to fakie', 3, 'Truck dietro sul coping, quello davanti oltre, tavola di traverso. Poi torni giù in fakie.', ['vfeeble'], ['sp-rock'], 0, 'feeble'],
  'v-5050-f': ['Frontside 50-50', 3.6, 'Entra in diagonale con il petto al coping, tutti e due i truck sopra, e lascia scorrere.', ['v5050'], ['sp-axle'], 0, '5050'],
  'v-5050-b': ['Backside 50-50', 3.4, 'Entra in diagonale con la schiena al coping. È un axle stall che scorre.', ['v5050'], ['sp-axle'], 0, '5050'],
  'v-ollietofakie': ['Ollie to fakie', 2.8, 'Sali dritto, ollie prima del coping e atterri in fakie sulla curva. Non sporgerti indietro.', ['vair'], ['r-ollie', 'v-pump']],
  'v-fakieollie': ['Fakie ollie', 3.2, 'Sali in fakie, pop dal tail quando la spinta finisce, e atterri in avanti.', ['vtape'], ['v-ollietofakie']],
  'v-boneless': ['Boneless', 3.6, 'Tavola in mano, piede davanti sulla piattaforma o sulla curva, salta e rientra con i piedi sopra.', ['boneless'], ['sp-dropin']],
  'sp-qblunt': ['Blunt to fakie', 4.2, 'Ruote dietro sopra il coping, tail contro la rampa. Rientri in fakie con un piccolo ollie.', ['qblunt'], ['sp-rock', 'v-ollietofakie'], 0, 'blunt'],
  'v-disaster-b': ['Backside disaster', 4.4, 'Ollie backside 180 e atterri con il centro della tavola sul coping, truck dietro oltre. Alza il nose per rientrare.', ['vdis'], ['v-rnr-b', 'v-ollietofakie'], 0, 'board'],
  'v-rnr-f': ['Frontside rock and roll', 4.8, 'Rock, poi rientri girando con il petto al coping: il truck deve ripassarlo senza agganciarsi. Molto più duro del backside.', ['vrnr'], ['v-rnr-b', 'v-kickturn-f'], 0, 'board'],
  'v-50-f': ['Frontside 5-0', 4.4, 'Grind sul solo truck dietro, petto al coping. Nose alto, spalle parallele.', ['v50'], ['v-5050-f'], 0, '50'],
  'v-50-b': ['Backside 5-0', 4.2, 'Grind sul solo truck dietro, schiena al coping. Peso sulla gamba dietro.', ['v50'], ['v-5050-b'], 0, '50'],
  'v-smith-f': ['Frontside smith', 5, 'Truck dietro sul coping, quello davanti scende sotto dalla parte della rampa. Gamba davanti distesa.', ['vsmith'], ['v-50-f'], 0, 'smith'],
  'v-smith-b': ['Backside smith', 5.8, 'Come il frontside ma dando la schiena al coping: il truck davanti punta in basso, spinto dalle dita.', ['vsmith'], ['v-50-b'], 0, 'smith'],
  'v-feeble-b': ['Backside feeble', 4.6, 'Truck dietro che scorre sul coping, quello davanti oltre, sulla piattaforma.', ['vfeeble'], ['v-feeblefakie', 'v-5050-b'], 0, 'feeble'],
  'v-ollie-f': ['Frontside ollie', 4.2, 'Stacchi sul bordo e giri di 180 senza mani, petto verso il coping. Le spalle partono prima.', ['vbat'], ['v-ollietofakie', 'v-kickturn-f']],
  'v-ollie-b': ['Backside ollie', 4.4, 'Come il frontside, ma giri di schiena: per un attimo non vedi dove atterri.', ['vbat'], ['v-ollietofakie', 'v-kickturn-b']],
  'v-air-f': ['Frontside air', 4.4, 'Giri con il petto al coping e afferri il lato delle punte con la mano dietro. Uno dei primi air da imparare.', ['ollie'], ['v-kickturn-f', 'sp-dropin']],
  'v-air-b': ['Backside air', 4.8, 'Giri con la schiena al coping e afferri il lato dei talloni con la mano davanti.', ['ollie'], ['v-kickturn-b', 'sp-dropin']],
  'v-texas': ['Texas plant', 4.8, 'Sali frontside, afferra il tail, piede dietro sul coping e gamba davanti distesa. Poi rientri.', ['fastplant'], ['v-boneless']],
  'v-sweeper': ['Sweeper', 5, 'Mano sul nose, piede dietro sul coping e la tavola fa un arco davanti a te. La riporti sotto e scendi.', ['vplant'], ['v-boneless', 'v-tail']],
  'v-disaster-f': ['Frontside disaster', 5.4, 'Ollie frontside 180 e atterri con il centro della tavola sul coping. Vedi dove atterri, ma rientrare è più duro.', ['vdis'], ['v-disaster-b', 'v-ollie-f'], 0, 'board'],
  'v-nosepick': ['Nosepick', 5.4, 'Truck davanti sul coping, afferri il nose e salti indietro nella rampa con la tavola in mano.', ['vnose'], ['v-nose', 'sp-axle']],
  'v-noseblunt': ['Nose blunt', 7.7, 'Ollie frontside girando di 180 e ti fermi con il nose contro la rampa e il truck davanti sopra il coping. Rientri in avanti con un piccolo nollie, o aiutandoti con la mano.', ['vnb'], ['v-nosepick', 'sp-qblunt'], 0, 'nb'],
  'v-lipslide-f': ['Frontside lipslide', 5.8, 'Il truck dietro passa oltre il coping e scorri sul centro della tavola.', ['vlip'], ['v-disaster-f'], 0, 'lip'],
  'v-lipslide-b': ['Backside lipslide', 5.4, 'Un disaster che scorre: truck dietro oltre, centro della tavola sul coping.', ['vlip'], ['v-disaster-b'], 0, 'lip'],
  'v-nosegrind-f': ['Frontside nosegrind', 6.1, 'Solo il truck davanti sul coping, petto verso l’alto. Tail alto e spalle ferme.', ['vng'], ['v-5050-f', 'v-nose'], 0, 'ng'],
  'v-nosegrind-b': ['Backside nosegrind', 6.5, 'Solo il truck davanti sul coping, schiena verso l’alto. Poi giri per rientrare.', ['vng'], ['v-5050-b', 'v-nose'], 0, 'ng'],
  'v-tailslide-f': ['Frontside tailslide', 6.1, 'Tail sul coping e scorri. Spingi con il piede dietro, spalle aperte.', ['vtail'], ['v-tail', 'v-ollie-f'], 0, 'tail'],
  'v-tailslide-b': ['Backside tailslide', 6.9, 'Tail sul coping dando la schiena alla piattaforma. Serve velocità e ollie sicuro.', ['vtail'], ['v-tail', 'v-ollie-b'], 0, 'tail'],
  'v-kickfakie': ['Kickflip to fakie', 5, 'Sali dritto, kickflip prima del coping e atterri in fakie sulla curva.', ['kick'], ['v-ollietofakie', 'r-kick']],
  'v-indy': ['Indy air', 5.4, 'Giri backside e afferri il lato delle punte, in mezzo ai piedi, con la mano dietro.', ['handplant'], ['v-air-b']],
  'v-mute': ['Mute air', 5.8, 'Giri backside e afferri il lato delle punte con la mano davanti, vicino al piede davanti.', ['casper'], ['v-air-b']],
  'v-lien': ['Lien air', 6.1, 'Giri frontside e afferri il lato dei talloni con la mano davanti.', ['laser'], ['v-air-f']],
  'v-method': ['Method air', 6.1, 'Backside air con le ginocchia piegate e la tavola tirata su dietro la schiena.', ['inward'], ['v-air-b']],
  'v-stale': ['Stalefish', 6.9, 'Giri frontside e la mano dietro passa dietro le gambe per prendere il lato dei talloni.', ['vstale'], ['v-air-f']],
  'sp-handplant': ['Invert', 7.3, 'Una mano sul coping, l’altra tiene la tavola: sei in verticale a testa in giù. Prima impara a cadere.', ['vinv'], ['v-texas', 'v-air-b']],
  'v-shovefakie': ['Shove-it to fakie', 3.8, 'Sali dritto e, quando la spinta finisce, spazzi la tavola di 180 piatta. Atterri in fakie sulla curva.', ['shove'], ['v-ollietofakie', 'r-shove']],
  'v-nocomply': ['No comply to tail', 3.9, 'Il piede davanti scende sulla piattaforma, il tail schiocca sul coping e la tavola torna sotto: ti fermi in tail stall.', ['nocomply'], ['v-tail'], 0, 'tail'],
  'v-halfcab-b': ['Backside half cab', 4, 'Sali in fakie e giri di 180 in ollie dando la schiena al coping. Atterri in fakie.', ['bs180'], ['v-fakieollie', 'f-bs180']],
  'v-halfcab-f': ['Frontside half cab', 4.3, 'Sali in fakie e giri di 180 in ollie con il petto verso il coping. Atterri in fakie.', ['fs180'], ['v-fakieollie', 'f-fs180']],
  'v-feeble-f': ['Frontside feeble', 5, 'Petto al coping, truck dietro che scorre e quello davanti oltre, sulla piattaforma.', ['vfeeble'], ['v-feeblefakie', 'v-5050-f'], 0, 'feeble'],
  'v-fastplant': ['Fastplant', 5.2, 'Ollie, afferri la tavola in indy, tocchi la piattaforma con il piede dietro e ti rilanci nella rampa.', ['fastplant'], ['v-boneless', 'v-ollie-b']],
  'v-crook-f': ['Frontside crooked grind', 6.4, 'Nosegrind con la tavola di traverso: truck davanti e lato del nose sul coping, petto verso l’alto.', ['bcrook'], ['v-nosegrind-f'], 0, 'crook'],
  'v-crook-b': ['Backside crooked grind', 6.8, 'Come il frontside, dando la schiena al coping. Tutto il peso sul piede davanti.', ['bcrook'], ['v-nosegrind-b'], 0, 'crook'],
  'v-tailgrab': ['Tail grab', 5.6, 'Air con la mano dietro che afferra il tail. Ginocchia al petto, spalle ferme.', ['vtail'], ['v-air-b']],
  'v-nosegrab': ['Nose grab', 5.6, 'Air con la mano davanti che afferra il nose.', ['vnose'], ['v-air-b']],
  'v-crailair': ['Crail air', 6.4, 'Frontside air con la mano dietro che va a prendere il nose.', ['btail'], ['v-air-f', 'v-nosegrab']],
  'v-roast': ['Roast beef', 7.1, 'La mano dietro passa in mezzo alle gambe e afferra il lato dei talloni.', ['imposs'], ['v-air-f', 'v-indy']],
  // flip e giri senza mani, sopra la curva
  'v-heelfakie': ['Heelflip to fakie', 5.5, 'Sali dritto, heelflip prima del coping e atterri in fakie sulla curva.', ['heel'], ['v-ollietofakie', 'r-heel']],
  'v-varialfakie': ['Varial flip to fakie', 6.2, 'Shove-it e kickflip insieme mentre sali. Atterri in fakie: tieni le spalle ferme.', ['varial'], ['v-kickfakie', 'v-shovefakie', 'r-varial']],
  'v-bigspin': ['Bigspin', 6.6, 'La tavola fa 360 e tu 180 nello stesso verso. Avendo girato, atterri in avanti.', ['bigspin'], ['v-shovefakie', 'v-ollie-b', 'r-bigspin']],
  'v-fsflip': ['Frontside flip', 7.2, 'Frontside ollie con un kickflip dentro. Vedi dove atterri: è il più facile dei due.', ['fsflip'], ['v-kickfakie', 'v-ollie-f']],
  'v-bsflip': ['Backside flip', 7.5, 'Backside ollie con un kickflip dentro. La riprendi alla cieca, quasi alla fine del giro.', ['bsflip'], ['v-kickfakie', 'v-ollie-b']],
  'v-hardfakie': ['Hardflip to fakie', 8.1, 'Hardflip salendo: la tavola passa in mezzo alle gambe. Atterri in fakie.', ['hard'], ['v-varialfakie', 'r-hard']],
  'v-trefakie': ['Tre flip to fakie', 8.7, 'Tre flip intero prima del coping, poi atterri in fakie sulla curva.', ['tre'], ['v-varialfakie', 'r-tre']],
  // combo sul coping
  'v-axle-revert': ['Axle stall, revert', 4, 'Rientri dall’axle stall e, sulla curva, fai scivolare le ruote di altri 180.', ['axle', 'vpivot'], ['sp-axle', 'v-kickturn-b'], 1, '5050'],
  'v-5050-tail': ['Backside 50-50 to tail', 4.4, 'Fai scorrere il 50-50 e chiudi appoggiando il tail sul coping.', ['v5050', 'vtail'], ['v-5050-b', 'v-tail'], 1, '5050'],
  'v-5050-revert': ['Frontside 50-50, revert', 4.8, 'Rientri dal grind e continui a girare fino a finire in fakie.', ['v5050', 'vpivot'], ['v-5050-f', 'v-axle-revert'], 1, '5050'],
  'v-disaster-revert': ['Backside disaster, revert', 5.8, 'Rientri dal disaster e lasci scivolare le ruote di altri 180.', ['vdis', 'vpivot'], ['v-disaster-b', 'v-axle-revert'], 1, 'board'],
  'v-halfcab-disaster': ['Half cab to disaster', 5.8, 'Sali in fakie, half cab e atterri con il centro della tavola sul coping.', ['bs180', 'vdis'], ['v-disaster-b', 'f-bs180', 'v-fakierock'], 1, 'board'],
  'v-boneless-disaster': ['Boneless to disaster', 6.1, 'Boneless girando di 180 e atterri con il centro della tavola sul coping.', ['boneless', 'vdis'], ['v-boneless', 'v-disaster-b'], 1, 'board'],
  'v-halfcab-blunt': ['Half cab to blunt', 6.9, 'Sali in fakie, half cab e ti fermi in blunt. Poi rientri in fakie.', ['bs180', 'qblunt'], ['sp-qblunt', 'f-bs180'], 1, 'blunt'],
  'v-smith-revert': ['Frontside smith, revert', 6.9, 'Tieni il truck davanti basso fino alla fine, rientri e giri ancora di 180.', ['vsmith', 'vpivot'], ['v-smith-f', 'v-5050-revert'], 1, 'smith'],
  'v-lien-tail': ['Lien to tail', 7.3, 'Lien air e atterri con il tail sul coping, poi lasci la presa e scendi.', ['laser', 'vtail'], ['v-lien', 'v-tail'], 1, 'tail'],
  'v-nosegrind-revert': ['Backside nosegrind, revert', 8, 'Rientri dal nosegrind e fai scivolare le ruote di altri 180.', ['vng', 'vpivot'], ['v-nosegrind-b', 'v-axle-revert'], 1, 'ng'],
  'v-boneless-tail': ['Boneless to tail', 4.8, 'Boneless girando di 180 e ti fermi in tail stall.', ['boneless', 'vtail'], ['v-boneless', 'v-tail'], 1, 'tail'],
  'v-boneless-axle': ['Boneless to axle stall', 5.2, 'Boneless girando di 90 e atterri con tutti e due i truck sul coping.', ['boneless', 'axle'], ['v-boneless', 'sp-axle'], 1, '5050'],
  'v-5050-50': ['Frontside 50-50 to 5-0', 5.4, 'Parti in 50-50, poi alzi il truck davanti e continui a scorrere solo su quello dietro.', ['v5050', 'v50'], ['v-5050-f', 'v-50-f'], 1, '5050'],
  'v-air-disaster': ['Backside air to disaster', 6.4, 'Backside air basso: lasci la presa e atterri con il centro della tavola sul coping.', ['ollie', 'vdis'], ['v-air-b', 'v-disaster-b'], 1, 'board'],
  'v-air-tail': ['Backside air to tail', 6.2, 'Backside air e atterri con il tail sul coping, poi scendi.', ['ollie', 'vtail'], ['v-air-b', 'v-tail'], 1, 'tail'],
  'v-sweeper-disaster': ['Sweeper to disaster', 6.6, 'Sweeper, ma invece di scendere ti fermi in disaster.', ['vplant', 'vdis'], ['v-sweeper', 'v-disaster-b'], 1, 'board'],
  'v-indy-disaster': ['Indy to disaster', 7.1, 'Indy air e atterri in disaster, lasciando la presa all’ultimo.', ['handplant', 'vdis'], ['v-indy', 'v-air-disaster'], 1, 'board'],
  'v-fastplant-disaster': ['Fastplant to disaster', 7, 'Fastplant e atterri con il centro della tavola sul coping.', ['fastplant', 'vdis'], ['v-fastplant', 'v-disaster-b'], 1, 'board'],
  'v-smith-tail': ['Frontside smith to tail', 7.4, 'Alla fine dello smith raddrizzi e chiudi in tail stall.', ['vsmith', 'vtail'], ['v-smith-f', 'v-5050-tail'], 1, 'smith'],
  'v-invert-tuck': ['Tuck-knee invert', 7.9, 'Un invert con le ginocchia raccolte e la tavola tirata verso la schiena.', ['vinv', 'inward'], ['sp-handplant', 'v-method'], 1],
  'v-invert-fakie': ['Invert to fakie', 8.6, 'Dalla verticale scendi senza girare e atterri in fakie.', ['vinv', 'vair'], ['sp-handplant', 'v-ollietofakie'], 1],
  'v-invert-onefoot': ['One-footed invert', 10.2, 'In verticale stacchi il piede dietro e lo distendi, poi lo rimetti prima di scendere.', ['vinv', 'vjudo'], ['sp-handplant', 'v-judo'], 1],
  // flip sul coping
  'v-kick-rock': ['Kickflip to rock', 6.9, 'Kickflip salendo e atterri in rock, truck davanti oltre il coping. Poi giù in fakie.', ['kick', 'rock'], ['v-kickfakie', 'sp-rock'], 1, 'board'],
  'v-blunt-shove': ['Blunt, shove-it to fakie', 7.3, 'Dal blunt fai girare la tavola di 180 piatta e atterri in fakie.', ['qblunt', 'shove'], ['sp-qblunt', 'r-shove'], 1, 'blunt'],
  'v-5050-shove': ['Frontside 50-50, shove-it out', 7.3, 'Alla fine del grind spazzi la tavola di 180 e la riprendi sulla curva.', ['v5050', 'shove'], ['v-5050-f', 'r-shove'], 1, '5050'],
  'v-kick-axle': ['Kickflip to axle stall', 8.4, 'Kickflip di 90 e atterri con tutti e due i truck sul coping.', ['kick', 'axle'], ['v-kickfakie', 'sp-axle'], 1, '5050'],
  'v-tailslide-shove': ['Backside tailslide, shove-it out', 8.8, 'Scorri sul tail, poi lo spingi e la tavola gira di 180 mentre rientri.', ['vtail', 'shove'], ['v-tailslide-b', 'r-shove'], 1, 'tail'],
  'v-blunt-kick': ['Blunt, kickflip to fakie', 9.2, 'Dal blunt pop, kickflip e atterri in fakie sotto il coping. Il pop deve portarti dentro la rampa.', ['qblunt', 'kick'], ['sp-qblunt', 'v-kickfakie'], 1, 'blunt'],
  'v-kick-disaster': ['Kickflip to backside disaster', 9.6, 'Backside flip e atterri con il centro della tavola sul coping.', ['kick', 'vdis'], ['v-disaster-b', 'v-kickfakie'], 1, 'board'],
  'v-blunt-heel': ['Blunt, heelflip to fakie', 9.9, 'Come con il kickflip, ma il piede davanti esce dalle punte.', ['qblunt', 'heel'], ['sp-qblunt', 'r-heel', 'v-kickfakie'], 1, 'blunt'],
  'v-bigspin-disaster': ['Bigspin to disaster', 10.7, 'La tavola fa 360, tu 180, e atterri con il centro sul coping.', ['bigspin', 'vdis'], ['v-disaster-b', 'r-bigspin'], 1, 'board'],
  'v-kick-blunt': ['Kickflip to blunt', 11.5, 'Kickflip salendo e atterri già in blunt. Serve altezza.', ['kick', 'qblunt'], ['sp-qblunt', 'v-kick-rock'], 1, 'blunt'],
  'v-kick-indy': ['Kickflip indy', 11.8, 'Kickflip in aria e lo prendi con la mano dietro sul lato delle punte.', ['kick', 'handplant'], ['v-indy', 'v-kickfakie'], 1],
  'v-blunt-tre': ['Blunt, tre flip to fakie', 13.7, 'Dal blunt spazzi un tre flip intero e lo riprendi sulla curva.', ['qblunt', 'tre'], ['v-blunt-kick', 'r-tre'], 1, 'blunt'],
  // flip e giri con la presa
  'v-bodyjar': ['Body jar', 9.4, 'Nose grab in backside air e, scendendo, fai schiantare il tail sul coping. Rumore obbligatorio.', ['ollie', 'vtail'], ['v-nosegrab', 'v-air-tail'], 1, 'tail'],
  'v-indy-360': ['Indy 360', 10.4, 'Backside 360 tenendo la presa indy fino in fondo. Atterri in fakie.', ['handplant', 'bs360'], ['v-indy', 'v-360-b'], 1],
  'v-cab-indy': ['Cab indy', 10.8, 'Caballerial con la presa indy.', ['vcab', 'handplant'], ['v-cab', 'v-indy'], 1],
  'v-stale-360': ['Frontside 360 stalefish', 11, 'Frontside 360 con la mano dietro le gambe, presa stalefish.', ['vstale', 'fs360'], ['v-stale', 'v-360-f'], 1],
  'v-kick-melon': ['Kickflip melon', 12.2, 'Kickflip in aria e lo prendi con la mano davanti sul lato dei talloni.', ['kick', 'ollie'], ['v-kick-indy', 'v-air-b'], 1],
  'v-heel-indy': ['Heelflip indy', 12.4, 'Heelflip in aria e lo prendi con la mano dietro sul lato delle punte.', ['heel', 'handplant'], ['v-kick-indy', 'v-heelfakie'], 1],
  'v-varial-indy': ['Varial flip indy', 13.1, 'Varial flip in aria e presa indy appena la tavola ha finito di girare.', ['varial', 'handplant'], ['v-kick-indy', 'v-varialfakie'], 1],
  'v-540-tailgrab': ['540 tail grab', 14.5, 'Un giro e mezzo backside tenendo il tail.', ['v540', 'vtail'], ['v-540', 'v-tailgrab'], 1],
  'v-540-stale': ['540 stalefish', 14.9, 'Un giro e mezzo con la presa stalefish.', ['v540', 'vstale'], ['v-540', 'v-stale'], 1],
  'v-tre-indy': ['Tre flip indy', 15.2, 'Tre flip in aria e lo prendi in indy. Serve tanta altezza.', ['tre', 'handplant'], ['v-varial-indy', 'v-trefakie'], 1],
  'v-540-varial': ['Varial 540', 15.9, 'Un 540 in cui la mano gira anche la tavola di 180.', ['fshove', 'v540'], ['v-540', 'v-bsvarial'], 1],
  'v-540-kick': ['Kickflip McTwist', 17.4, 'Kickflip appena stacchi, lo prendi in mute e chiudi il McTwist.', ['kick', 'v540'], ['v-540', 'v-kick-melon'], 1],
  'v-720-varial': ['Varial 720', 19.5, 'Due giri tuoi e mezzo della tavola, girata con la mano.', ['fshove', 'v720'], ['v-720', 'v-540-varial'], 1],
  // vert
  'v-crail': ['Crailslide', 8.4, 'Frontside tailslide con la mano dietro che afferra il nose.', ['vtail'], ['v-tailslide-f', 'v-air-f'], 0, 'tail'],
  'v-bluntslide-b': ['Backside bluntslide', 9.6, 'Dal blunt fai scorrere la tavola lungo il coping, poi rientri con un piccolo ollie.', ['vslash'], ['sp-qblunt', 'v-lipslide-b'], 0, 'blunt'],
  'v-bluntslide-f': ['Frontside bluntslide', 9.9, 'Petto al coping, tail contro la rampa e scorri sulle ruote dietro. Rientri con un piccolo ollie.', ['vslash'], ['v-bluntslide-b', 'v-lipslide-f'], 0, 'blunt'],
  'v-nbslide-f': ['Frontside noseblunt slide', 12, 'Ti infili in nose blunt e scorri, con il petto verso il coping.', ['vnb'], ['v-noseblunt', 'v-nosegrind-f'], 0, 'nb'],
  'v-nbslide-b': ['Backside noseblunt slide', 12.8, 'Il più cattivo degli slide sul coping: nose contro la rampa, schiena verso l’alto e via.', ['vnb'], ['v-nbslide-f', 'v-nosegrind-b'], 0, 'nb'],
  'v-judo': ['Judo air', 8.4, 'Backside air, stacchi il piede davanti e lo lanci in avanti.', ['vjudo'], ['v-air-b']],
  'v-airwalk': ['Airwalk', 9.2, 'Mano sul nose, tutti e due i piedi via dalla tavola: uno avanti e uno indietro.', ['vair'], ['v-judo']],
  'v-cab': ['Caballerial', 9.6, 'Sali in fakie, giri di 360 in ollie, senza mani, e atterri in avanti. L’ha inventato Steve Caballero.', ['vcab'], ['v-fakieollie', 'v-ollie-b']],
  'v-madonna': ['Madonna', 10.3, 'Lien to tail con il piede davanti tolto e calciato dietro la tavola.', ['v720'], ['v-lien-tail', 'v-judo'], 0, 'tail'],
  'v-japan': ['Japan air', 7.7, 'Presa mute con le ginocchia piegate in giù e la tavola tirata dietro la schiena.', ['onefoot'], ['v-mute', 'v-method']],
  'v-benihana': ['Benihana', 8.7, 'Tail grab staccando il piede dietro, che calcia verso il basso. Poi lo rimetti prima di atterrare.', ['vheel'], ['v-tailgrab', 'v-judo']],
  'v-bsvarial': ['Backside varial', 9, 'In aria prendi la tavola con la mano dietro, la giri di 180 e te la rimetti sotto i piedi.', ['fshove'], ['v-indy', 'v-shovefakie']],
  'v-360-f': ['Frontside 360', 9.2, 'Un giro intero con la presa, petto verso il coping. Sali in avanti e atterri in fakie.', ['fs360'], ['v-air-f', 'v-ollie-f']],
  'v-360-b': ['Backside 360', 9.7, 'Un giro intero con la presa, partendo di schiena. Atterri in fakie senza vedere fino all’ultimo.', ['bs360'], ['v-mute', 'v-ollie-b']],
  'v-saranwrap': ['Saran wrap', 10.1, 'Tieni il nose e il piede davanti fa il giro intorno alla mano e alla tavola prima di tornare al suo posto.', ['double'], ['v-airwalk', 'v-nosegrab']],
  'v-fscab': ['Frontside cab', 10.4, 'Il caballerial dall’altra parte: sali in fakie e giri di 360 con il petto avanti.', ['vtape'], ['v-cab', 'v-halfcab-f']],
  'v-fs540': ['Frontside 540', 14, 'Un giro e mezzo con il petto avanti. Rispetto al McTwist resti più dritto.', ['bigflip'], ['v-360-f', 'v-lien']],
  'v-rodeo': ['Rodeo 540', 15.4, 'Un giro e mezzo frontside fuori asse, con la testa che passa sotto la tavola.', ['v540'], ['v-fs540', 'v-540']],
  'v-540': ['McTwist', 13.5, 'Un giro e mezzo backside con la presa mute, a testa in giù a metà giro.', ['v540'], ['v-mute', 'v-cab']],
  'v-720': ['720', 18.3, 'Due giri completi in aria: parti in avanti e atterri in fakie.', ['v720'], ['v-540']],
  'v-900': ['900', 20, 'Due giri e mezzo. Il primo a chiuderlo in gara è stato Tony Hawk, nel 1999.', ['v900'], ['v-720']],
  'v-1080': ['1080', 21, 'Tre giri completi. Il primo a chiuderlo è stato Tom Schaar nel 2012 su una megarampa; in halfpipe ci è arrivato Gui Khury nel 2020, a 11 anni.', ['v900'], ['v-900']],
  'v-invert-f': ['Frontside invert', 9.6, 'Verticale sul coping entrando con il petto verso l’alto.', ['vinv'], ['sp-handplant', 'v-air-f']],
  'v-eggplant': ['Eggplant', 9.6, 'Invert con la mano davanti a terra e la presa indy con quella dietro.', ['vegg'], ['sp-handplant', 'v-indy']],
  'v-andrecht': ['Andrecht', 9.9, 'Invert con la presa sul lato dei talloni, come in un backside air.', ['vplant'], ['sp-handplant']],
  'v-hohoplant': ['Ho-ho plant', 10.7, 'Verticale con tutte e due le mani sul coping: la tavola resta sui piedi senza che nessuno la tenga.', ['handplant'], ['sp-handplant', 'v-invert-f']],
  'v-elguerial': ['Elguerial', 11.6, 'Sali in fakie e fai un invert girando di 360. L’ha inventato Eddie Elguera.', ['primo'], ['sp-handplant', 'v-cab']],
  'v-miller': ['Miller flip', 12.2, 'Frontside invert che continua fino a 360: scendi in fakie.', ['v540'], ['v-invert-f']],
};

// ALBERO. Si legge dal basso. Prima i gradini dei trick, poi quelli delle combo.
// Nei gradini dei trick ogni colonna è un mondo; "x" = un trick solo, "r5050" = grind con i due lati.
// COMBO IN RAMPA a pezzi, come nello street: "ingresso coping uscita". Nome, difficoltà, spiegazione e requisiti nascono da qui.
// coping: [trick di base, icona, ramo, consumo, come ci arrivi, quanto giri, difficoltà flippandoci dentro, flippando fuori]
const COPING = {
  rock: ['sp-rock', 'rock', 'L', 'board', 'atterri in rock, truck davanti oltre il coping', '', 6.9, 0],
  axle: ['sp-axle', 'axle', 'L', '5050', 'atterri con tutti e due i truck sul coping', ', girando di 90,', 8.4, 8.3],
  tail: ['v-tail', 'vtail', 'L', 'tail', 'atterri con il tail sul coping', ', girando di 180,', 8.2, 0],
  nose: ['v-nose', 'vnose', 'L', '', 'atterri in nose stall', '', 7.7, 0],
  blunt: ['sp-qblunt', 'qblunt', 'L', 'blunt', 'atterri già in blunt', '', 11.5, 9.2],
  nb: ['v-noseblunt', 'vnb', 'L', 'nb', 'atterri in nose blunt', ', girando di 180,', 12.7, 11.2],
  disaster: ['v-disaster-b', 'vdis', 'L', 'board', 'atterri con il centro della tavola sul coping', ', girando di 180,', 9.6, 0],
  disasterf: ['v-disaster-f', 'vdis', 'L', 'board', 'atterri in frontside disaster', ', girando di 180,', 10.1, 0],
  5050: ['v-5050-f', 'v5050', 'G', '5050', 'atterri in frontside 50-50 e lasci scorrere', ', girando di 90,', 9, 9.2],
  '5050b': ['v-5050-b', 'v5050', 'G', '5050', 'atterri in backside 50-50 e lasci scorrere', ', girando di 90,', 8.9, 9],
  50: ['v-50-f', 'v50', 'G', '50', 'atterri in frontside 5-0, nose alto', ', girando di 90,', 9.7, 9.6],
  feeble: ['v-feeble-b', 'vfeeble', 'G', 'feeble', 'atterri in backside feeble', ', girando di 90,', 9.9, 10],
  smith: ['v-smith-f', 'vsmith', 'G', 'smith', 'atterri in frontside smith, truck davanti basso', ', girando di 90,', 10.3, 10.4],
  lipslide: ['v-lipslide-b', 'vlip', 'G', 'lip', 'atterri in backside lipslide e scorri', ', girando di 180,', 10.4, 10.1],
  nosegrindf: ['v-nosegrind-f', 'vng', 'G', 'ng', 'atterri in frontside nosegrind', ', girando di 90,', 10.9, 10.3],
  nosegrind: ['v-nosegrind-b', 'vng', 'G', 'ng', 'atterri in backside nosegrind', ', girando di 90,', 11.2, 10.6],
  tailslidef: ['v-tailslide-f', 'vtail', 'G', 'tail', 'atterri in frontside tailslide', ', girando di 90,', 10.6, 10.5],
  tailslide: ['v-tailslide-b', 'vtail', 'G', 'tail', 'atterri in backside tailslide', ', girando di 90,', 11.2, 10.7],
  // questi servono solo per i revert
  'air-f': ['v-air-f', 'ollie', 'A', '', '', '', 0, 0], 'air-b': ['v-air-b', 'ollie', 'A', '', '', '', 0, 0], 'ollie-f': ['v-ollie-f', 'vbat', 'A', '', '', '', 0, 0], 'ollie-b': ['v-ollie-b', 'vbat', 'A', '', '', '', 0, 0], indy: ['v-indy', 'handplant', 'A', '', '', '', 0, 0],
};
// ingresso: [nome, icona, quanto cambia rispetto a un kickflip, cosa serve, come si fa]
const DENTRO = {
  halfcab: ['Half cab', 'bs180', -3.6, 'v-halfcab-b', 'Sali in fakie, half cab'], shove: ['Shove-it', 'shove', -1.9, 'v-shovefakie', 'Shove-it mentre sali'], kick: ['Kickflip', 'kick', 0, 'v-kickfakie', 'Kickflip mentre sali'], heel: ['Heelflip', 'heel', .5, 'v-heelfakie', 'Heelflip mentre sali'],
  varial: ['Varial flip', 'varial', 1, 'v-varialfakie', 'Varial flip mentre sali'], bigspin: ['Bigspin', 'bigspin', 1.1, 'v-bigspin', 'Bigspin, tavola 360 e tu 180'], bigflip: ['Bigflip', 'bigflip', 2.5, 'v-varialfakie', 'Bigspin con un kickflip dentro, tavola 360 e tu 180'], tre: ['Tre flip', 'tre', 3, 'v-trefakie', 'Tre flip mentre sali'],
};
const FUORI = {
  revert: ['revert', 'vpivot', 0, 'v-axle-revert', 'Rientri e fai scivolare le ruote di altri 180'], shove: ['shove-it', 'shove', -1.9, 'v-shovefakie', 'Per uscire spazzi la tavola di 180 e la riprendi sulla curva'], kick: ['kickflip', 'kick', 0, 'v-kickfakie', 'Per uscire kickflip, e lo riprendi sotto il coping'], heel: ['heelflip', 'heel', .7, 'v-heelfakie', 'Per uscire heelflip: il piede esce dalle punte'],
  varial: ['varial flip', 'varial', 1.4, 'v-varialfakie', 'Per uscire varial flip'], bigspin: ['bigspin', 'bigspin', 1.6, 'v-bigspin', 'Per uscire bigspin: la tavola fa 360, tu 180'], tre: ['tre flip', 'tre', 4.5, 'v-trefakie', 'Per uscire un tre flip intero'],
};
function comboRampa(q) { // "kick blunt -", "- blunt kick", "kick blunt kick": se manca, la crea
  const [i, c, o] = q.split(' '), k = 'v-' + [i, c, o].filter((x) => x !== '-').join('-'), [base, ic, ramo, usa, arrivo, giro, dIn, dOut] = COPING[c], E = DENTRO[i], U = FUORI[o]; if (RAMPA[k]) return [ramo, k];
  const nb = RAMPA[base], n = nb[0], corto = (E ? n.toLowerCase().replace('rock to fakie', 'rock').replace('blunt to fakie', 'blunt') : n.replace('Blunt to fakie', 'Blunt')), rev = nb[1] * 1.1 + .9, a = E ? dIn + E[2] : 0, b = U ? (o === 'revert' ? rev : dOut + U[2]) : 0;
  const d = E && U ? (o === 'revert' ? a + 1 : Math.max(a, b) + Math.min(a, b) * .22) : a || b, coda = !U ? '' : o === 'revert' ? ', revert' : `, ${U[0]} ${c === 'blunt' && o !== 'bigspin' ? 'to fakie' : 'out'}`;
  const pari = (x, y) => RAMPA[x] ? [x] : y, serve = E && U ? [...pari(`v-${i}-${c}`, [base, E[3]]), ...pari(`v-${c}-${o}`, [base, U[3]])] : [base, o === 'revert' && nb[1] < 2.5 ? 'v-kickturn-b' : (E || U)[3]];
  const testo = [E && `${/90/.test(giro) ? E[4].replace('360 e tu 180', '270 e tu 90') : E[4]}${['halfcab', 'bigspin', 'bigflip'].includes(i) ? '' : giro} e ${arrivo}.`, U && `${U[4]}.`, !U && (c === 'rock' || c === 'blunt' || c === 'nose' ? 'Poi giù in fakie.' : 'Poi rientri in avanti.')].filter(Boolean).join(' ');
  RAMPA[k] = [(E ? `${E[0]} to ${corto}` : corto) + coda, Math.round(d * 10) / 10, U && !E && o !== 'revert' ? `Parti da ${n.toLowerCase()}. ${testo}` : testo, [E?.[1], ic, U?.[1]].filter(Boolean), [...new Set(serve)], 1, usa]; return [ramo, k];
}
const GRADINI = [
  { n: 'Principiante', d: 'Ollie, 180, shove-it e half cab', tronco: ['r-ollie', 'r-shove', 'f-ollie', 'r-fs180', 'r-bs180', 'r-fshove', 'f-bs180'] },
  { n: 'Base', d: 'I primi grind e i manual', F: ['f-shove', 'n-ollie', 'f-fs180', 'n-shove'], R: ['board', '5050'], B: ['5050', 'board', 'nose'], M: ['r-manual', 'r-nmanual'] },
  { n: 'Intermedio', d: 'Arrivano i flip', F: ['r-kick', 'r-heel', 'n-fs180', 's-ollie', 'f-kick', 'r-varial'], R: ['lip', '50', 'feeble'], B: ['50', 'tail', 'ng'], M: ['f-manual', 'r-ollie-manual--bs180', 'f-nmanual', 'r-ollie-nmanual--bs180'] },
  { n: 'Avanzato', d: 'Flip che girano, grind cattivi', F: ['r-fsflip', 'r-bigspin', 'r-bsflip', 'f-bsflip', 'n-kick', 'r-fsheel', 'r-tre'], R: ['nose', 'smith', 'crook', 'ng'], B: ['crook', 'lip', 'smith', 'feeble'], M: ['r-shove-manual--roll', 'r-fshove-manual--roll', 'n-manual', 'r-fs180-manual--roll', 's-manual'] },
  { n: 'Esperto', d: 'Switch, nollie e giri doppi', F: ['r-shove3', 's-kick', 'r-hard', 'n-heel', 'r-bsheel'], R: ['tail', 'over', 'blunt'], B: ['over', 'blunt'], M: ['r-shove-nmanual--roll', 'r-bs180-manual--roll', 'n-nmanual'] },
  { n: 'Pro', d: 'Trick che si contano sulle dita', F: ['s-heel', 'r-fs360', 'r-bs360', 'r-bigflip', 's-tre'], R: ['nb'], B: ['nb'], M: ['f-shove-manual--roll', 'f-bs180-manual--roll', 's-nmanual'] },
  { n: 'Prime combo', d: 'Entri facile, esci girando', f: 'f-fshove f-heel n-bs180 n-fshove f-varial f-fsflip f-bigspin', c: `ollie b5050 f bs180, ollie r5050 b bs180, ollie bnose f shove, ollie r50 b bs180, ollie b50 f shove, ollie rboard f bs180, ollie btail b bs180, ollie bng b bs180, ollie manual  shove, ollie rfeeble f bs180, ollie bcrook f shove, ollie rsmith b bs180, fs180 b5050 f roll, ollie rlip b bs180, ollie btail f fshove, ollie nmanual  shove, bs180 bng b roll, ollie rnose f fshove, ollie r5050 f bs180, ollie rboard b bs180, ollie rng b bs180, ollie r5050 f shove, fs180 r5050 f roll, ollie b5050 f shove, ollie bnose b bs180, ollie bsmith f bs180, ollie manual  fshove, ollie nmanual  fshove, fs180 nmanual  roll, bs180 nmanual  roll, fshove nmanual  roll, shove manual  bs180, shove manual  shove, fshove manual  bs180, shove nmanual  bs180, fs180 manual  bs180` },
  { n: 'Flip dentro', d: 'Flippi e ci atterri sopra', f: 's-bs180 s-fs180 s-fshove s-shove f-fsheel n-varial f-bsheel', c: `kick manual  roll, kick b5050 f roll, kick rboard f roll, heel manual  roll, kick bnose b roll, kick r5050 b roll, heel b5050 f roll, varial manual  roll, kick btail b roll, kick rlip b roll, kick nmanual  roll, kick b50 b roll, heel rboard b roll, heel bnose f roll, kick r50 f roll, heel btail f roll, tre manual  roll, kick bng f roll, kick rfeeble f roll, kick bcrook f roll, heel nmanual  roll, kick bsmith f roll, heel rlip f roll, varial b5050 f roll, heel r5050 f roll, varial rboard f roll, kick rsmith f roll, kick rcrook f roll, kick rnose f roll, heel bcrook f roll, varial nmanual  roll, tre nmanual  roll, fsflip manual  roll, bsflip manual  roll, shove3 manual  roll, bigspin manual  roll` },
  { n: 'Flip fuori', d: 'Finisci lo slide e flippi giù', f: 'f-shove3 f-hard f-tre n-bigspin n-fsflip n-bsflip n-fsheel', c: `ollie manual  kick, ollie b5050 f kick, ollie r5050 f kick, ollie bnose f kick, ollie manual  heel, ollie btail b kick, ollie r50 f kick, ollie b50 f heel, ollie nmanual  kick, ollie bnose b heel, ollie rboard f bigspin, ollie bng b kick, ollie manual  varial, ollie bcrook f kick, ollie rcrook f kick, ollie btail f heel, ollie nmanual  heel, ollie bsmith f kick, ollie manual  tre, ollie bnose f bigspin, ollie rfeeble f kick, ollie btail b bigspin, ollie nmanual  tre, ollie b5050 b tre, ollie rboard f kick, ollie r5050 b heel, ollie rsmith f kick, ollie rnose f kick, ollie rlip b bigspin, ollie rtail b kick, ollie r5050 f varial, ollie nmanual  varial, ollie manual  shove3, ollie manual  bigspin, ollie nmanual  bigspin, ollie manual  hard` },
  { n: 'Dentro e fuori', d: 'Due flip nella stessa combo', f: 's-varial f-bigflip f-bs360 f-fs360 s-bigspin s-fsflip n-bsheel', c: `kick manual  kick, kick btail b bs180, kick r5050 b bs180, kick bnose f shove, heel manual  shove, kick b5050 f kick, kick rfeeble f bs180, heel btail f shove, kick nmanual  kick, kick bcrook f shove, kick rboard f bigspin, varial manual  bs180, kick bng b kick, heel manual  heel, kick rlip b bigspin, heel bnose f kick, tre manual  shove, kick bsmith f kick, kick r50 f kick, tre b5050 f shove, tre nmanual  shove, kick btail b bigspin, kick rboard f bs180, heel r5050 f bs180, kick r5050 f kick, heel rboard b bs180, kick rsmith f bs180, kick rcrook f kick, kick rfeeble f kick, kick b5050 b tre, kick bnose b kick, kick manual  bs180, kick manual  shove, kick nmanual  shove, kick manual  heel, tre manual  bs180` },
  { n: 'Al contrario', d: 'Le stesse cose in nollie, fakie e switch', f: 'n-shove3 n-hard n-tre s-bsflip s-fsheel n-bs360 n-fs360', c: `n-ollie bnose f roll, n-ollie manual  shove, s-ollie b5050 f roll, s-ollie rboard f roll, f-ollie bnose b roll, n-kick manual  roll, n-ollie rboard b roll, n-ollie bcrook f roll, f-kick nmanual  roll, s-ollie btail b roll, s-ollie r5050 b roll, s-kick b5050 f roll, s-kick manual  roll, n-heel bnose b roll, s-kick rboard f roll, n-kick btail f roll, n-kick nmanual  roll, s-kick btail b roll, n-kick rlip b roll, f-kick b50 b roll, s-heel manual  roll, s-tre manual  roll, n-ollie r5050 f roll, f-ollie rboard b roll, s-ollie rlip b roll, n-ollie rcrook f roll, n-kick rboard f roll, s-kick r5050 f roll, n-heel rboard b roll, n-ollie btail b roll, s-ollie bnose f roll, f-kick manual  roll, f-ollie manual  shove, f-ollie manual  kick, s-ollie manual  kick, f-bs180 nmanual  roll` },
  { n: 'Leggenda', d: 'Roba da video part', f: 'n-bigflip s-bsheel s-hard s-shove3 s-bigflip s-bs360 s-fs360', c: `bigflip bnose f roll, bigspin rboard f roll, hard manual  roll, tre b50 f roll, bigflip rlip b roll, bigflip btail b roll, fsflip manual  kick, kick rover f roll, tre bcrook f roll, bsflip bng b roll, kick rblunt b roll, kick bblunt b kick, tre manual  tre, hard b5050 f kick, s-kick btail b kick, bigflip rboard f bigspin, n-tre nmanual  kick, s-bigflip bnose f roll, tre rblunt b shove, bigflip bnb b bigspin, n-hard nmanual  tre, bigflip bblunt f tre, tre r5050 f roll, tre rboard f roll, hard r5050 f roll, tre rlip b roll, kick rnb b roll, kick rsmith f kick, tre btail b roll, kick manual  tre, shove nmanual  tre, tre manual  kick, tre nmanual  kick, bigflip manual  roll, hard manual  kick, s-kick manual  kick` },
  // seconda linea: la rampa. Rami: L coping, G grind e slide, A aria, P plant. Un array = lo stesso trick nei due lati
  { v: 1, n: 'Prime curve', d: 'Pompare, drop in e primi stall', tronco: ['v-pump', 'v-kickturn-b', 'v-kickturn-f', 'sp-dropin', 'v-tail', 'sp-rock', 'sp-axle'] },
  { v: 1, n: 'Sul coping', d: 'Rock and roll e primi grind', ord: 'GLAP', L: ['v-nose', 'v-pivot', 'v-rnr-b', 'v-fakierock'], G: ['v-slash', 'v-feeblefakie', 'v-5050'], A: ['v-ollietofakie', 'v-fakieollie', 'v-shovefakie'], P: ['v-boneless', 'v-nocomply'] },
  { v: 1, n: 'Si gira', d: 'Blunt, disaster e primi air', ord: 'LGPA', L: ['sp-qblunt', 'v-disaster-b', 'v-rnr-f'], G: ['v-50', 'v-feeble', 'v-smith'], A: ['v-halfcab', 'v-ollie', 'v-air'], P: ['v-texas', 'v-sweeper', 'v-fastplant'] },
  { v: 1, n: 'Si vola', d: 'Grab, slide sul coping e invert', ord: 'GLAP', L: ['v-disaster-f', 'v-nosepick', 'v-noseblunt'], G: ['v-lipslide', 'v-nosegrind', 'v-tailslide', 'v-crook'], A: ['v-indy', 'v-tailgrab', 'v-nosegrab', 'v-mute', 'v-lien', 'v-method', 'v-crailair', 'v-stale', 'v-roast'], P: ['sp-handplant'] },
  { v: 1, n: 'Prime combo', d: 'Revert e due trick nella stessa salita', cv: `- rock revert, - tail revert, - axle revert, G:5050-tail, - 5050 revert, P:boneless-tail, P:boneless-axle, halfcab axle -, G:5050-50, - ollie-f revert, - air-f revert, - 50 revert, - ollie-b revert, halfcab disaster -, - disaster revert, - feeble revert, P:boneless-disaster, - air-b revert, A:air-tail, A:air-disaster, halfcab smith -, P:sweeper-disaster, - lipslide revert, - indy revert, halfcab blunt -, - smith revert, P:fastplant-disaster, A:indy-disaster, A:lien-tail, G:smith-tail, - tailslidef revert, - nosegrind revert` },
  { v: 1, n: 'Primi flip', d: 'Flip in curva e shove-it sul coping', cv: `A:kickfakie, shove rock -, A:heelfakie, A:varialfakie, bigspin tail -, - axle shove, bigspin axle -, A:bigspin, kick rock -, shove 5050 -, A:fsflip, - 5050 shove, - blunt shove, heel rock -, A:bsflip, - 50 shove, kick nose -, varial rock -, A:hardfakie, - feeble shove, - lipslide shove, A:trefakie, - smith shove` },
  { v: 1, n: 'Flip dentro', d: 'Flippi e atterri sul coping', cv: `kick tail -, kick axle -, kick 5050b -, heel axle -, kick 5050 -, bigflip axle -, heel 5050b -, kick disaster -, kick 50 -, tre rock -, kick feeble -, kick disasterf -, heel disaster -, kick smith -, kick lipslide -, bigflip disaster -, kick tailslidef -, bigspin disaster -, heel 50 -, kick nosegrindf -, kick tailslide -, kick blunt -, tre 5050 -, heel blunt -, kick nb -, tre blunt -` },
  { v: 1, n: 'Flip fuori', d: 'Finisci sul coping e flippi giù', cv: `- axle kick, - nosegrindf shove, - tailslide shove, - 5050b kick, - axle heel, - 5050 kick, - blunt kick, - nb shove, - 50 kick, - blunt heel, - 5050 heel, - feeble kick, - lipslide kick, - nosegrindf kick, - smith kick, - blunt varial, - 5050 varial, - tailslidef kick, - tailslide kick, - blunt bigspin, - smith heel, - nb kick, - lipslide bigspin, - nb heel, - tailslide bigspin, - blunt tre, - 5050 tre, - nb tre` },
  { v: 1, n: 'Dentro e fuori', d: 'Due flip nella stessa salita', cv: `halfcab disaster revert, kick rock revert, halfcab blunt shove, shove 5050 shove, kick axle revert, halfcab blunt kick, kick axle shove, bigspin axle kick, kick 5050 shove, kick disaster revert, kick 5050 revert, bigflip disaster revert, kick smith revert, bigspin disaster revert, kick 5050b kick, kick lipslide shove, kick smith shove, kick feeble kick, bigflip axle revert, kick tailslide shove, kick blunt shove, heel 5050b kick, kick smith kick, kick blunt kick, heel blunt heel, kick tailslide kick, tre 5050 kick, kick nb kick, tre blunt kick, tre blunt tre` },
  { v: 1, n: 'Vert', d: 'Grab difficili, verticali e giri interi', ord: 'LGAP', L: ['v-madonna'], G: ['v-crail', 'v-bluntslide', 'v-nbslide'], A: ['v-japan', 'v-benihana', 'v-judo', 'v-bsvarial', 'v-airwalk', 'v-360', 'v-cab', 'v-saranwrap', 'v-fscab'], P: ['v-invert-tuck', 'v-invert-fakie', 'v-invert-f', 'v-eggplant', 'v-andrecht', 'v-hohoplant', 'v-elguerial', 'v-miller'] },
  { v: 1, n: 'Leggende', d: 'Flip, prese e giri doppi', cv: `L:bodyjar, P:invert-onefoot, A:indy-360, A:cab-indy, A:stale-360, A:kick-indy, A:kick-melon, A:heel-indy, A:varial-indy, A:540, A:fs540, A:540-tailgrab, A:540-stale, A:tre-indy, A:rodeo, A:540-varial, A:540-kick, A:720, A:720-varial, A:900, A:1080` },
];
const RH = 138, NODI = []; // RH = spazio tra una riga e l'altra; le combo ne usano di più (G.rh)
const ORDINI = ['FRBM', 'FRBM', 'RFMB', 'BMFR', 'MBRF', 'RFBM'], POSTI = [52, 148, 242, 338];
GRADINI.forEach((G, g) => {
  const RR = G.v ? 'LGAP' : 'FRBM', tr_ = (s) => G.v ? [...s].map((c) => RR['FRBM'.indexOf(c)]).join('') : s, X = G.X = Object.fromEntries([...RR].map((w) => [w, [195]])); // dove passa ogni ramo, riga per riga
  const metti = (r, w, x, ks, t, extra) => NODI.push({ g, r, w, x, ks, t, ...(G.v ? { v: 1 } : {}), ...extra });
  const coppia = (a, sx) => { for (const w in X) X[w].push(a.includes(w) === sx ? 100 : 290); };
  // combo: una linea dritta per struttura, dalla più facile. Se una struttura qui non ha combo, la sua linea non c'è
  const corsie = (L) => { const R = [...RR].filter((w) => L.some((q) => q[0] === w)), D = { 4: 96, 3: 124, 2: 170 }[R.length] || 0, di = (w) => L.filter((q) => q[0] === w), n = Math.max(...R.map((w) => di(w).length)); G.rh = 164; G.corsia = Math.min(D, 124); G.senza = [...RR].filter((w) => !R.includes(w));
    for (const w in X) { const q = R.indexOf(w), x = q < 0 ? 195 : 195 + (q - (R.length - 1) / 2) * D; for (let i = 0; i < n; i++) X[w].push(x); di(w).forEach(([, k, co], i, l) => metti(1 + Math.round(i * (n - 1) / Math.max(1, l.length - 1)), w, x, [k], '', co ? { combo: true } : {})); } };
  if (G.tronco) {
    const T = G.tronco; metti(1, RR, 195, [T[0]], G.v ? '' : ENTRATE.ollie[0]); for (const w in X) X[w].push(195);
    for (let i = 1; i < T.length; i += 2) { const r = (i + 3) / 2, a = tr_(['FB', 'FM', 'FR'][(r - 2) % 3]); coppia(a, r % 2 === 0); [T[i], T[i + 1]].forEach((k, q) => metti(r, G.v ? a[0] : 'F', q ? 290 : 100, [k])); }
  } else if (G.cv) { // rampa: "ramo:chiave" se è scritta a mano, "ingresso coping uscita" se nasce dai pezzi. In fila per difficoltà, ognuna sulla linea del suo ramo
    const L = G.cv.split(', ').map((q) => { if (q.includes(':')) { const [w, k] = q.split(':'); return [w, 'v-' + k]; } return comboRampa(q); }); L.sort((a, b) => RAMPA[a[1]][1] - RAMPA[b[1]][1]);
    corsie(L.map(([w, k]) => [w, k, !!RAMPA[k][5]]));
  } else if (G.c) {
    const L = G.c.split(',').map((q) => { let [i, o, l, u] = q.trim().replace(/ {2}/, ' - ').split(' '); if (l === '-') l = ''; if (!i.includes('-')) i = 'r-' + i; return [i, o, l, u].join('-'); });
    const peso = (k) => { const [s, i, o, , u] = k.split('-'); return pesoCombo(s, i, o, u); }; L.sort((a, b) => peso(a) - peso(b)); // dalla più facile
    const m = (k) => { const o = k.split('-')[2]; return MAN[o] ? 'M' : o[0].toUpperCase(); };
    corsie([...G.f.split(' ').map((k) => ['F', k, false]), ...L.map((k) => [m(k), k, true])]);
  } else {
    const n = Math.max(...[...RR].map((w) => G[w].length));
    [...RR].forEach((w) => { const x = POSTI[G.v ? G.ord.indexOf(w) : ORDINI[g].indexOf(w)]; for (let i = 0; i < n; i++) X[w].push(x);
      G[w].forEach((k, i) => { const r = 1 + Math.round(i * (n - 1) / Math.max(1, G[w].length - 1)), lo = w.toLowerCase();
        if (G.v) metti(r, w, x, RAMPA[k] ? [k] : [k + '-f', k + '-b'], RAMPA[k] ? '' : RAMPA[k + '-f'][0].replace('Frontside ', '').replace(/^./, (c) => c.toUpperCase()));
        else if (w === 'F') metti(r, w, x, [k]); else if (w === 'M' && k.includes('--')) metti(r, w, x, [k], '', { combo: true }); else if (w === 'M') { const [s, q] = k.split('-'); metti(r, w, x, [`${s}-ollie-${q}--roll`], '', { ic: ({ f: { manual: 'fmanual' }, s: { manual: 'smanual', nmanual: 'snmanual' } }[s] || {})[q] || q }); }
        else metti(r, w, x, ['f', 'b'].map((l) => `r-ollie-${lo}${k}-${l}-roll`), GRIND[k][0]); }); });
  }
  G.righe = X[RR[0]].length - 1; for (const w in X) X[w].push(195);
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
// caratteri della scritta: [nome, peso, famiglia, spessore del bordo]. Quelli in font/ si scaricano solo quando servono
const CARATTERI = [['Gotico', '800', '"Grenze Gotisch",Georgia,serif', .13], ['Blocco', '900 extra-condensed', 'Archivo,"Arial Narrow",sans-serif', .13], ['Pennarello', '400', '"Permanent Marker",cursive', .12], ['Spray', '400', '"Rubik Spray Paint",sans-serif', .05], ['Colata', '400', '"Rubik Wet Paint",sans-serif', .1], ['Fumetto', '400', 'Bangers,sans-serif', .13], ['Arcade', '400', '"Press Start 2P",monospace', .16], ['Firma', '400', '"Kaushan Script",cursive', .12]];
// grafiche della tavola: [nome, file, come si guadagna, controllo]. Le prime sono libere.
const GRAFICHE = [
  ['Nessuna', ''], ['Strisce', 'strisce'], ['Scacchi', 'scacchi'], ['Onde', 'onde'],
  ['Colata', 'colata', 'Chiudi 5 manual', (x) => x.w.M >= 5], ['Fulmine', 'fulmine', 'Chiudi 25 trick', (x) => x.tot >= 25], ['Fiamme', 'fiamme', 'Chiudi 10 trick su rail', (x) => x.w.R >= 10],
  ['Ragnatela', 'ragnatela', 'Cadi 50 volte', (x) => x.cadute >= 50], ['Raggi', 'raggi', '10 trick in switch, nollie o fakie', (x) => x.st.s + x.st.n + x.st.f >= 10], ['Filo spinato', 'filo', 'Chiudi 10 combo', (x) => x.combo >= 10],
  ['Leopardo', 'leopardo', 'Arriva al livello 20', (x) => x.lv >= 20], ['Spruzzi', 'spruzzi', 'Distruggi una tavola', (x, rotta) => rotta()],
];
// CREW: tipi di obiettivo [nome, frase, unità, spiegazione, icona]
const TIPI = {
  trick: ['Trick', (n) => `Chiudi ${n} trick ${n === 1 ? 'nuovo' : 'nuovi'}`, 'trick nuovi', 'Ogni trick chiuso per la prima volta', 'kick'],
  combo: ['Combo', (n) => `Chiudi ${n} combo ${n === 1 ? 'nuova' : 'nuove'}`, 'combo nuove', 'Solo combo mai chiuse prima', 'rcrook'],
  giorni: ['Giorni', (n) => `Skata ${n} ${n === 1 ? 'giorno' : 'giorni'}`, 'giorni in skate', 'Ogni giorno in cui skati, anche se cadi e basta', 'roll'],
  punti: ['Punti', (n) => `Fai ${n} punti`, 'punti', 'Li danno i trick nuovi: più sono difficili, più ne danno', 'tre'],
  k: ['Un trick preciso', () => '', '', 'Ne scegli uno e lo chiudi', 'ollie'],
};
// skater finti per provare la crew. g = fin dove arriva, combo = gradini di combo, w = dove preferisce, r = trick a settimana, ora = questa settimana, ob = obiettivi [settimana, mese]
const FINTI = [
  { n: 'Teo', v: 1, c: '#6C97FF', g: 4, combo: 3, w: 'RF', r: 4, ora: 5, ob: [['trick', 1], ['combo', 1]], t: { legno: 2, graf: 6, col: 4, ruote: 1, truck: 1 }, sk: ['cobra', 'otto', 'astro'] },
  { n: 'Giulia', v: 2, c: '#FF7D93', g: 4, combo: 4, w: 'BM', r: 4, ora: 4, ob: [['combo', 0], ['punti', 1]], t: { legno: 1, graf: 7, col: 0, ruote: 3, truck: 5, scritta: 'Giulia', colS: 4 }, sk: ['occhio', 'cuore'] },
  { n: 'Samir', c: '#35BE9B', g: 3, combo: 2, w: 'F', r: 3, ora: 3, ob: [['k', 1], ['trick', 1]], t: { legno: 3, graf: 5, col: 4, ruote: 2, truck: 2 }, sk: ['tigre', 'mano', 'tv'] },
  { n: 'Nina', v: 0, c: '#F2BD2C', g: 1, combo: 0, w: 'F', r: 1, ora: 2, ob: [['giorni', 1], ['k', 0]], t: { legno: 0, graf: 3, col: 9, ruote: 1 }, sk: ['fungo'] },
  { n: 'Marta', v: 4, c: '#B78BFF', g: 2, combo: 1, w: 'MB', r: 2, ora: 1, ob: [['k', 0], ['giorni', 1]], t: { legno: 5, graf: 8, col: 9, ruote: 4, truck: 1 }, sk: ['polpo', 'falena'] },
  { n: 'Dario', v: 6, c: '#C9C2B4', g: 5, combo: 6, w: 'RB', r: 4, ora: 3, ob: [['punti', 0], ['combo', 2]], t: { legno: 4, graf: 9, col: 0, ruote: 2, truck: 6 }, sk: ['teschio', 'ariete', 'squalo', 'diamante'] },
  { n: 'Zoe', c: '#4FD0E0', pari: true, g: 5, combo: 6, w: 'FRBM', r: 2, ora: 1, ob: [['trick', 1], ['trick', 0]], t: { legno: 0, graf: 2, col: 6, ruote: 1 }, sk: ['gatto'] }, // sempre alla tua altezza
];
// Database online. La chiave è pubblica per natura: chi può leggere o scrivere cosa è deciso dalle regole in supabase/.
const ONLINE = { url: 'https://wdvrttbclnwilgmrqdpn.supabase.co', aperto: true, chiave: 'sb_publishable_5YLGFYquMgTaak3RdduYSw_qmaDpENv' };
// SPOT: cosa ci si può trovare [nome, mondo dei trick, disegno]. G = si salta
const OSTACOLI = {
  box: ['Box', 'B', '<path d="M3 9H21V18H3Z" fill="currentColor"/>'], rail: ['Rail', 'R', '<path d="M2 9H22M6 9V18M18 9V18"/>'], pad: ['Manual pad', 'M', '<path d="M2 18V14H22V18Z" fill="currentColor"/>'],
  gradini: ['Gradini', 'G', '<path d="M3 5H8V10H13V15H18V20H22"/>'], gap: ['Gap', 'G', '<path d="M2 10H8V20M22 10H16V20M8 6C10 3 14 3 16 6"/>'], bank: ['Bank', 'F', '<path d="M2 19H22L22 7Z"/>'], quarter: ['Quarter', 'V', '<path d="M3 19H21V5C20 13 13 18 3 19Z" fill="currentColor"/>'], bowl: ['Bowl', 'V', '<path d="M2 7C3 16 8 19 12 19S21 16 22 7M2 7H22"/>'], piano: ['Piano liscio', 'F', '<path d="M2 17H22M7 12H17"/>'],
};
// Spot inventati della modalita' di prova (solo per chi modera, dal Profilo)
// i suoi spot: posti veri e foto libere da Wikimedia Commons; trick, ritrovi e gente sono inventati
const SPOT_FINTI = [
  { id: 'finto2', nome: "Azzano San Paolo", zona: "Bergamo", note: "", lat: 45.6579, lon: 9.67022, ost: [['quarter', 2], ['box', 1], ['bank', 1]], fondo: 1, luce: null, cac: null, foto: ['img/spot-2.webp'], cred: ["Luigi Chiesa", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Azzano_San_Paolo_skatepark.jpg", "https://creativecommons.org/licenses/by/3.0"] },
  { id: 'finto1', nome: "Maloof Skatepark", zona: "Washington", note: "Manual pad larghi e bassi, buoni per iniziare.", lat: null, lon: null, ost: [['pad', 1], ['box', 1], ['quarter', 1]], fondo: 1, luce: null, cac: null, foto: ['img/spot-1.webp'], cred: ["Hiersgarr", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Maloof_Skatepark_2.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto3', nome: "Skatepark di Massy", zona: "Vicino a Parigi", note: "Rail bassi lungo tutto il bordo.", lat: null, lon: null, ost: [['rail', 1], ['box', 1], ['quarter', 1]], fondo: 1, luce: null, cac: null, foto: ['img/spot-3.webp'], cred: ["Marianne Casamance", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Skate_park_de_Massy.jpg", "https://creativecommons.org/licenses/by-sa/3.0"] },
  { id: 'finto4', nome: "Lingnerallee", zona: "Dresda", note: "", lat: null, lon: null, ost: [['box', 1], ['bank', 1], ['rail', 2], ['piano', 1]], fondo: 1, luce: null, cac: null, foto: ['img/spot-4.webp'], cred: ["Albrecht Voß", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Dresden,_Lingnerallee,_Skatepark,_17.6.2.40-060705.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto5', nome: "Hafenpark", zona: "Francoforte", note: "Tutto curve e dossi, sul fiume.", lat: null, lon: null, ost: [['bowl', 2], ['bank', 1], ['piano', 1]], fondo: 1, luce: null, cac: null, foto: ['img/spot-5.webp'], cred: ["Simsalabimbam", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hafenpark-2016-Skatepark-Ffm-260.jpg", "https://creativecommons.org/licenses/by-sa/4.0"] },
  { id: 'finto6', nome: "Kesselbrink", zona: "Bielefeld", note: "", lat: null, lon: null, ost: [['quarter', 2], ['bank', 1], ['box', 2]], fondo: 1, luce: null, cac: null, foto: ['img/spot-6.webp'], cred: ["Zefram", "CC BY 2.0 de", "https://commons.wikimedia.org/wiki/File:Bielefeld_Kesselbrink_Skatepark.jpg", "https://creativecommons.org/licenses/by/2.0/de/deed.en"] },
];
// l'obiettivo di crew spiegato per intero: [che cosa fare, che cosa conta]
const PATTO = {
  trick: [(n) => `Chiudete ${n} trick nuovi tutti insieme`, 'Ogni trick che uno di voi chiude per la prima volta, combo comprese. Rifarne uno già chiuso non conta.'],
  combo: [(n) => `Chiudete ${n} combo nuove tutti insieme`, 'Ogni combo che uno di voi chiude per la prima volta. I trick singoli non contano.'],
  giorni: [(n) => `Skatate ${n} giorni in totale`, 'Ogni giorno in cui uno di voi skata vale 1, anche se cade e basta. Se lo stesso giorno skatate in tre, vale 3.'],
  punti: [(n) => `Fate ${n} punti tutti insieme`, 'I punti di ogni trick che uno di voi chiude per la prima volta: più è difficile, più ne dà.'],
};

// TUTORIAL. Per ogni entrata: dove metti i piedi prima, che cosa fanno in aria
const GESTI = {
  ollie: ['Piede dietro sulla punta del tail, davanti a metà tavola. Ginocchia piegate.', 'Trascina il piede davanti verso il nose, poi spingilo avanti: è quello che livella la tavola.'],
  shove: ['Piede dietro sul tail, con le punte un po’ fuori. Davanti appena dietro le viti.', 'Il piede dietro spazza verso la schiena. Tieni le spalle ferme e i piedi sopra la tavola che gira.'],
  fshove: ['Piede dietro nell’angolo del tail, dal lato dei talloni. Davanti leggero, dietro le viti.', 'Spingi il tail in avanti, davanti a te. La tavola gira piatta e la segui con lo sguardo.'],
  fs180: ['Come per l’ollie, ma le spalle sono già un po’ caricate all’indietro.', 'Apri le spalle verso dove vai: i fianchi e la tavola le seguono.'],
  bs180: ['Come per l’ollie, con le spalle caricate dalla parte del petto.', 'Gira la schiena verso dove vai e guarda oltre la spalla davanti.'],
  kick: ['Piede dietro sul tail. Davanti dietro le viti, girato in diagonale, con il tallone appena fuori.', 'Il piede davanti esce in diagonale dal lato dei talloni. Tieni i piedi alti e aspetta di rivedere il grip.'],
  heel: ['Piede dietro sul tail. Davanti dietro le viti, con le punte appena fuori dal bordo.', 'Il tallone esce dal lato delle punte. Resta sopra la tavola: tende a scapparti davanti.'],
  varial: ['Piede dietro nell’angolo del tail. Davanti come per il kickflip.', 'Spazzata e frustata insieme, tutte e due leggere. La tavola gira e si ribalta sotto di te.'],
  shove3: ['Piede dietro ben agganciato nell’angolo del tail. Davanti leggero, vicino al centro.', 'Una spazzata lunga e decisa, poi alza i piedi. La tavola fa il giro intero: aspettala.'],
  tre: ['Piede dietro nell’angolo del tail, con le punte che spuntano. Davanti dietro le viti, poco girato.', 'Il piede dietro scava e tira, quello davanti accompagna appena. Guarda il grip che torna e blocca.'],
  fsflip: ['Piedi da kickflip, spalle caricate all’indietro.', 'Apri le spalle, poi frusta. La tavola si ribalta mentre giri: riprendila oltre la metà del giro.'],
  bsflip: ['Piedi da kickflip, spalle caricate dalla parte del petto.', 'Frusta subito e gira di schiena. La tavola gira con te: chiudila con il piede dietro.'],
  fsheel: ['Piedi da heelflip, spalle caricate all’indietro.', 'Apri il petto e tira con il tallone: corpo e tavola vanno dalla stessa parte.'],
  bsheel: ['Piedi da heelflip, spalle caricate dalla parte del petto.', 'Gira di schiena e lascia uscire il tallone. Tieni il peso sopra la tavola.'],
  hard: ['Piede dietro nell’angolo dal lato dei talloni. Davanti più indietro del kickflip.', 'La tavola si alza quasi in verticale. Apri le gambe e lasciala passare in mezzo.'],
  bigspin: ['Piedi da 360 shove-it, spalle già caricate.', 'Spazza forte e gira anche tu di 180. La tavola fa il doppio del tuo giro.'],
  bigflip: ['Piedi da tre flip, spalle già caricate.', 'Tre flip sotto i piedi mentre il corpo gira di 180. Non inseguirla: aspettala sopra.'],
  fs360: ['Come il frontside 180, ma carica le spalle fino in fondo.', 'Le spalle tirano tutto il giro. Resta raccolto e cerca subito il punto dove atterri.'],
  bs360: ['Come il backside 180, ma carica le spalle fino in fondo.', 'Testa e spalle guidano. I piedi restano sulle viti fino in fondo.'],
};
const PASSI = { prepara: 'Prepara', stacca: 'Stacca', aria: 'In aria', sopra: 'Sopra', esci: 'Esci', atterra: 'Atterra', centro: 'Il trick', rientra: 'Rientra' };
// i trick che hanno il filmato di Blender in video/<chiave>.mp4. Gli altri si animano in diretta. Lo scrive strumenti/video/pubblica.py
const FILMATI = 'f-bigflip f-bigspin f-bs180 f-bs360 f-bsflip f-bsheel f-fs180 f-fs360 f-fsflip f-fsheel f-fshove f-hard f-heel f-kick f-ollie f-shove f-shove3 f-tre f-varial n-bigflip n-bigspin n-bs180 n-bs360 n-bsflip n-bsheel n-fs180 n-fs360 n-fsflip n-fsheel n-fshove n-hard n-heel n-kick n-ollie n-shove n-shove3 n-tre n-varial r-bigflip r-bigspin r-bs180 r-bs360 r-bsflip r-bsheel r-fs180 r-fs360 r-fsflip r-fsheel r-fshove r-hard r-heel r-kick r-ollie r-ollie-b50-b-roll r-ollie-b50-f-roll r-ollie-b5050-b-roll r-ollie-b5050-f-roll r-ollie-bblunt-b-roll r-ollie-bblunt-f-roll r-ollie-bboard-b-roll r-ollie-bboard-f-roll r-ollie-bcrook-b-roll r-ollie-bcrook-f-roll r-ollie-bfeeble-b-roll r-ollie-bfeeble-f-roll r-ollie-blip-b-roll r-ollie-blip-f-roll r-ollie-bnb-b-roll r-ollie-bnb-f-roll r-ollie-bng-b-roll r-ollie-bng-f-roll r-ollie-bnose-b-roll r-ollie-bnose-f-roll r-ollie-bover-b-roll r-ollie-bover-f-roll r-ollie-bsmith-b-roll r-ollie-bsmith-f-roll r-ollie-btail-b-roll r-ollie-btail-f-roll r-ollie-manual--roll r-ollie-nmanual--roll r-ollie-r50-b-roll r-ollie-r50-f-roll r-ollie-r5050-b-roll r-ollie-r5050-f-roll r-ollie-rblunt-b-roll r-ollie-rblunt-f-roll r-ollie-rboard-b-roll r-ollie-rboard-f-roll r-ollie-rcrook-b-roll r-ollie-rcrook-f-roll r-ollie-rfeeble-b-roll r-ollie-rfeeble-f-roll r-ollie-rlip-b-roll r-ollie-rlip-f-roll r-ollie-rnb-b-roll r-ollie-rnb-f-roll r-ollie-rng-b-roll r-ollie-rng-f-roll r-ollie-rnose-b-roll r-ollie-rnose-f-roll r-ollie-rover-b-roll r-ollie-rover-f-roll r-ollie-rsmith-b-roll r-ollie-rsmith-f-roll r-ollie-rtail-b-roll r-ollie-rtail-f-roll r-shove r-shove3 r-tre r-tre-manual--kick r-varial s-bigflip s-bigspin s-bs180 s-bs360 s-bsflip s-bsheel s-fs180 s-fs360 s-fsflip s-fsheel s-fshove s-hard s-heel s-kick s-ollie s-shove s-shove3 s-tre s-varial sp-axle sp-boneless sp-casper sp-double sp-dropin sp-fastplant sp-handplant sp-imposs sp-inward sp-laser sp-nocomply sp-onefoot sp-primo sp-qblunt sp-rock sp-vheel v-1080 v-360-b v-360-f v-50-b v-50-f v-50-kick v-50-revert v-50-shove v-5050-50 v-5050-b v-5050-f v-5050-heel v-5050-kick v-5050-revert v-5050-shove v-5050-tail v-5050-tre v-5050-varial v-5050b-kick v-540 v-540-kick v-540-stale v-540-tailgrab v-540-varial v-720 v-720-varial v-900 v-air-b v-air-b-revert v-air-disaster v-air-f v-air-f-revert v-air-tail v-airwalk v-andrecht v-axle-heel v-axle-kick v-axle-revert v-axle-shove v-benihana v-bigflip-axle v-bigflip-axle-revert v-bigflip-disaster v-bigflip-disaster-revert v-bigspin v-bigspin-axle v-bigspin-axle-kick v-bigspin-disaster v-bigspin-disaster-revert v-bigspin-tail v-blunt-bigspin v-blunt-heel v-blunt-kick v-blunt-shove v-blunt-tre v-blunt-varial v-bluntslide-b v-bluntslide-f v-bodyjar v-boneless v-boneless-axle v-boneless-disaster v-boneless-tail v-bsflip v-bsvarial v-cab v-cab-indy v-crail v-crailair v-crook-b v-crook-f v-disaster-b v-disaster-f v-disaster-revert v-eggplant v-elguerial v-fakieollie v-fakierock v-fastplant v-fastplant-disaster v-feeble-b v-feeble-f v-feeble-kick v-feeble-revert v-feeble-shove v-feeblefakie v-fs540 v-fscab v-fsflip v-halfcab-axle v-halfcab-b v-halfcab-blunt v-halfcab-blunt-kick v-halfcab-blunt-shove v-halfcab-disaster v-halfcab-disaster-revert v-halfcab-f v-halfcab-smith v-hardfakie v-heel-50 v-heel-5050b v-heel-5050b-kick v-heel-axle v-heel-blunt v-heel-blunt-heel v-heel-disaster v-heel-indy v-heel-rock v-heelfakie v-hohoplant v-indy v-indy-360 v-indy-disaster v-indy-revert v-invert-f v-invert-fakie v-invert-onefoot v-invert-tuck v-japan v-judo v-kick-50 v-kick-5050 v-kick-5050-revert v-kick-5050-shove v-kick-5050b v-kick-5050b-kick v-kick-axle v-kick-axle-revert v-kick-axle-shove v-kick-blunt v-kick-blunt-kick v-kick-blunt-shove v-kick-disaster v-kick-disaster-revert v-kick-disasterf v-kick-feeble v-kick-feeble-kick v-kick-indy v-kick-lipslide v-kick-lipslide-shove v-kick-melon v-kick-nb v-kick-nb-kick v-kick-nose v-kick-nosegrindf v-kick-rock v-kick-rock-revert v-kick-smith v-kick-smith-kick v-kick-smith-revert v-kick-smith-shove v-kick-tail v-kick-tailslide v-kick-tailslide-kick v-kick-tailslide-shove v-kick-tailslidef v-kickfakie v-kickturn-b v-kickturn-f v-lien v-lien-tail v-lipslide-b v-lipslide-bigspin v-lipslide-f v-lipslide-kick v-lipslide-revert v-lipslide-shove v-madonna v-method v-miller v-mute v-nb-heel v-nb-kick v-nb-shove v-nb-tre v-nbslide-b v-nbslide-f v-nocomply v-nose v-noseblunt v-nosegrab v-nosegrind-b v-nosegrind-f v-nosegrind-revert v-nosegrindf-kick v-nosegrindf-shove v-nosepick v-ollie-b v-ollie-b-revert v-ollie-f v-ollie-f-revert v-ollietofakie v-pivot v-pump v-rnr-b v-rnr-f v-roast v-rock-revert v-rodeo v-saranwrap v-shove-5050 v-shove-5050-shove v-shove-rock v-shovefakie v-slash-b v-slash-f v-smith-b v-smith-f v-smith-heel v-smith-kick v-smith-revert v-smith-shove v-smith-tail v-stale v-stale-360 v-sweeper v-sweeper-disaster v-tail v-tail-revert v-tailgrab v-tailslide-b v-tailslide-bigspin v-tailslide-f v-tailslide-kick v-tailslide-shove v-tailslidef-kick v-tailslidef-revert v-texas v-tre-5050 v-tre-5050-kick v-tre-blunt v-tre-blunt-kick v-tre-blunt-tre v-tre-indy v-tre-rock v-trefakie v-varial-indy v-varial-rock v-varialfakie'.split(' ');

// non ti riesce? gli errori piu' comuni: [che cosa succede, che cosa provare]. Per pezzo: entrata, posizione, uscita. Si correggono qui
const SBAGLI = {
  ollie: [['La tavola non si stacca da terra', 'Schiocca con la caviglia, un colpo secco del tail, e salta un attimo prima.'], ['Il tail resta basso', 'Il piede davanti sale ma non spinge: portalo fino al nose e poi mandalo avanti, così la tavola torna in piano.'], ['La tavola ti scappa avanti', 'Hai le spalle indietro: tienile sopra la tavola e salta dritto in su.']],
  shove: [['La tavola finisce lontano', 'Basta un colpetto: raschia il tail di lato e resta sopra la tavola mentre gira.'], ['Gira solo a metà', 'Il giro nasce dalla caviglia dietro: raschia all’indietro, non spingere in basso.'], ['Atterri con un piede solo', 'Stai scappando di lato. Tieni le spalle ferme, in linea con la tavola.']],
  fshove: [['La tavola non gira', 'Il piede dietro spinge il tail in avanti, dal lato delle dita. Spostalo un po’ verso il bordo.'], ['Ti scappa davanti', 'Spingi meno e salta un filo in avanti, insieme a lei.'], ['Atterri con un piede solo', 'Alza tutte e due le ginocchia e guarda le viti finché torna sotto.']],
  fs180: [['Giri solo a metà', 'Carica le spalle prima dello schiocco e falle girare per prime: le gambe seguono.'], ['La tavola resta indietro', 'Prima l’ollie, poi il giro: se giri troppo presto la trascini.'], ['Cadi quando atterri', 'Arrivi in fakie: peso al centro e ginocchia piegate.']],
  bs180: [['Giri solo a metà', 'Apri le spalle prima dello schiocco e guarda oltre la spalla davanti.'], ['La tavola resta indietro', 'Tieni il piede davanti attaccato: è lui che la porta in giro.'], ['Cadi all’indietro', 'Atterri con le spalle dritte in su: tienile sopra la tavola.']],
  kick: [['La tavola gira ma scappa di lato', 'Il flick va in avanti e in fuori, dal nose. Se calci in basso la tavola scappa.'], ['Fa solo mezzo giro', 'Frusti troppo presto: trascina il piede fino al nose, poi esci dal bordo dei talloni con la punta.'], ['Atterri con un piede solo', 'Di solito è paura. Tieni le ginocchia alte sopra la tavola e provalo da fermo, sull’erba.']],
  heel: [['Fa solo mezzo giro', 'È il tallone che esce dal bordo delle dita, in avanti e in fuori.'], ['La tavola finisce davanti a te', 'Ti pieghi all’indietro: spalle sopra la tavola e calcio corto.'], ['Atterri con un piede solo', 'Dopo il calcio richiama subito il piede davanti sopra le viti.']],
  varial: [['Gira ma non fa il flip', 'Lo scoop copre il flick: raschia più piano e frusta come nel kickflip.'], ['Arriva di traverso', 'Manca un po’ di scoop: il piede dietro deve raschiare di lato fino in fondo.']],
  tre: [['Non finisce il giro', 'È quasi tutto scoop: dita del piede dietro sul bordo del tail e colpo secco all’indietro.'], ['Il flip è troppo veloce', 'Davanti basta una sfiorata: con uno scoop forte la tavola gira già da sola.'], ['Atterra dietro di te', 'Salta un po’ all’indietro: la tavola gira dietro i talloni.']],
  hard: [['Ti sbatte sugli stinchi', 'Apri le gambe nel salto: la tavola deve passarci in mezzo.'], ['Non fa il flip', 'Il piede davanti calcia quasi dritto in avanti, non di lato.']],
  giro: [['La tavola gira e tu no', 'Le spalle partono insieme allo schiocco, non dopo.'], ['Atterri accanto alla tavola', 'Ruota attorno a lei: guarda le viti, non per terra.']],
  '5050': [['Ti blocchi appena appoggi', 'Cera sul bordo, un po’ più di velocità e peso al centro.'], ['Scivoli giù', 'Arriva quasi parallelo e appoggia i due truck insieme.']],
  50: [['Ricadi in 50-50', 'Peso sul piede dietro, sopra il truck, e braccia larghe.'], ['Il tail striscia', 'Hai troppo peso dietro: il truck fa perno, il tail resta staccato.']],
  ng: [['Cadi in avanti', 'Il peso va sul truck davanti, non sulla punta: tieni i fianchi appena indietro.'], ['Il nose tocca', 'Piega di più la gamba davanti e tieni il nose alto.']],
  crook: [['Scivoli in noseslide', 'Appoggia il truck, non la punta, e arriva più dritto.'], ['Ti pianti', 'Tieni il peso sul piede davanti e lascia la coda leggera.']],
  over: [['Non scavalchi l’ostacolo', 'Entra più alto e spingi la coda dall’altra parte.'], ['Ti pianti', 'Peso sul truck davanti e un po’ più di velocità.']],
  smith: [['La tavola torna in 50-50', 'Spingi giù la punta del piede davanti, peso sul truck dietro.'], ['Ti pianti', 'Il truck davanti deve stare sotto il bordo senza toccarlo: apri un po’ l’angolo.']],
  feeble: [['Il truck davanti non scavalca', 'Entra con un angolo più aperto e un po’ più alto.'], ['Cadi oltre il rail', 'Peso sul truck dietro e spalle in linea con il rail.']],
  board: [['Scivoli all’indietro', 'Peso al centro o un filo avanti: se ti siedi indietro la tavola parte.'], ['Ti pianti', 'La tavola deve essere piatta: ginocchia piegate e niente peso su un bordo solo.']],
  lip: [['La coda non passa sopra', 'Serve più altezza: ollie pieno, poi gira i fianchi.'], ['Cadi all’indietro', 'Guarda la fine dell’ostacolo e tieni le spalle sopra la tavola.']],
  nose: [['Si blocca subito', 'Appoggia il nose e non le ruote, con il peso sul piede davanti.'], ['Scivoli giù', 'Tieni il truck contro il bordo: fa da guida.']],
  tail: [['Non arrivi con il tail', 'Gira i fianchi prima e mira al tail, non al centro.'], ['Si blocca subito', 'Peso sul piede dietro e gamba davanti leggera.']],
  blunt: [['Scivoli giù', 'Le ruote devono stare sopra il bordo: entra più alto e schiaccia il tail.'], ['Non riesci a uscire', 'Un piccolo pop dal tail e porta il peso via dall’ostacolo.']],
  nb: [['Scivoli giù', 'Le ruote davanti devono stare sopra: entra alto e schiaccia il nose.'], ['Non riesci a uscire', 'Pop dal nose e porta via i fianchi, non solo i piedi.']],
  manual: [['Il tail tocca terra', 'Il bilico si fa con i fianchi: piega le ginocchia e apri le braccia.'], ['Ricadi in avanti', 'Alza meno il nose ma prima, e guarda lontano, non i piedi.']],
  nmanual: [['Il nose tocca terra', 'Peso sopra il truck davanti, non sulla punta.'], ['Ricadi indietro', 'Porta la spalla davanti un po’ più avanti.']],
  uscita: [['Non riesci a uscire con il trick', 'Preparalo prima che l’ostacolo finisca e schiaccia bene il tail.']],
};
// la rampa: si guarda che cosa c'e' nel nome
const SBAGLI_V = [
  ['dropin', [['Cadi all’indietro', 'Pesta il piede davanti con decisione e butta le spalle in avanti: l’esitazione fa cadere.'], ['Ti fermi a metà', 'Non tirare indietro il peso: accompagna la curva fino in fondo.']]],
  ['pump', [['Perdi velocità', 'Piegati prima della curva e allungati mentre la percorri, sia in salita sia in discesa.']]],
  ['kickturn', [['Cadi mentre giri', 'Alza appena le ruote davanti e gira le spalle prima della tavola.'], ['Giri troppo tardi', 'Gira quando stai per fermarti, non dopo.']]],
  ['disaster', [['Resti appeso', 'Atterra con il centro della tavola e premi sul nose per rientrare.'], ['Le ruote dietro si impigliano', 'Peso avanti e sollevale appena mentre rientri.']]],
  ['nb|noseblunt', [['Non arrivi sopra', 'Entra con più velocità e porta il peso sul nose.']]],
  ['blunt', [['Cadi in rampa', 'Fermati con il tail contro la curva e le ruote sul coping, spalle sopra la tavola.'], ['Non rientri', 'Un colpetto sul tail, tira su le ruote e porta il peso verso la rampa.']]],
  ['rock|rnr', [['Resti appeso con le ruote davanti', 'Per rientrare schiaccia un po’ il tail, così il truck davanti scavalca il coping.'], ['Cadi all’indietro', 'Peso sul piede dietro solo quando rientri.']]],
  ['tailslide|lipslide|crail', [['Ti blocchi', 'Più velocità e cera sul coping; arriva già girato.']]],
  ['tail|nose$|nosepick', [['Non resti fermo', 'Porta il peso sopra il coping e tieni il piede sul bordo della tavola.'], ['Rientri male', 'Come un drop in: pesta e butta le spalle avanti.']]],
  ['axle|pivot', [['Il truck non sale', 'Arriva con un filo di velocità in più e gira i fianchi verso il coping.'], ['Ti impigli rientrando', 'Schiaccia il tail e alza le ruote davanti prima di scendere.']]],
  ['smith|feeble', [['Il truck davanti si pianta', 'Tieni il peso su quello dietro e la punta appena oltre il bordo.']]],
  ['5050|50|grind|slash|crook', [['Non aggancia il coping', 'Sali con un po’ di angolo e spingi quando i truck arrivano sul bordo.'], ['Scivoli via', 'Tieni le spalle sopra la tavola, non indietro.']]],
  ['invert|plant|eggplant|andrecht|elguerial|miller', [['La mano scivola o cede', 'Braccio dritto e spalla sopra la mano.'], ['Non arrivi a testa in giù', 'Più velocità, e calcia i fianchi sopra la mano, non davanti.']]],
  ['boneless|fastplant|texas|sweeper|nocomply', [['Perdi la tavola', 'Tienila ferma con la mano finché i piedi non sono di nuovo sopra.']]],
  ['540|720|900|1080|360|cab|rodeo', [['Non finisci il giro', 'Testa e spalle partono dal coping: guarda subito dove vuoi arrivare.'], ['Atterri sul piatto', 'Stacca verso l’alto, non verso il centro della rampa.']]],
  ['air|indy|mute|lien|method|stale|grab|japan|judo|roast|benihana|bodyjar|madonna|saran', [['Non arrivi ad afferrare', 'Porta le ginocchia al petto: la tavola va alla mano, non il contrario.'], ['Atterri sul coping', 'Stacca un attimo dopo, quando le ruote sono già sul bordo.']]],
  ['ollie', [['La tavola si stacca dai piedi', 'In rampa basta poco pop: segui la curva e tieni le ginocchia piegate.']]],
  ['.', [['Arrivi lento', 'Pompa di più nella curva: con poca velocità non riesce.']]],
];
