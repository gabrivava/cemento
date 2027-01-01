# Skate Crew

Prima si chiamava Cemento: nel codice restano con quel nome la cartella, le chiavi salvate sui telefoni e la cache, che non vanno rinominate o si perdono i progressi.

App per tracciare i propri trick e skatare con la crew: albero dei trick con i filmati, combo, sticker e tavola, sessioni, dado e S.K.A.T.E., sfide, obiettivi, la sfida dell'anno con la penitenza, spot e crew vicine.

Sono solo file statici, senza niente da compilare. Per vederla in locale: `python3 -m http.server`, poi apri `http://localhost:8000`.

- `dati.js`: trick, albero, sticker, pezzi del garage
- `app.js`: schermate, salvataggio, crew
- `app.css`: stile
- `font/`: caratteri per la scritta sulla tavola, ognuno con la sua licenza
- `supabase.js`: libreria di Supabase 2.121.0 (licenza MIT), caricata solo per gli account
- `supabase/migrations`: tabelle e permessi del database
- `sw.js`: uso senza rete. Cambia il numero in `V` a ogni aggiornamento, altrimenti i telefoni tengono la versione vecchia.

I progressi restano sul telefono; con un account si salvano anche online. I video restano sul telefono, tranne quelli che uno sceglie di far vedere alla crew (15 secondi, senza audio, in una cartella chiusa di Supabase).

Collega il progetto con `ONLINE` in `dati.js`: la chiave è quella pubblica, i permessi li decide il database.

## Il park in Home

Le immagini `img/park-*.webp` nascono da un modello 3D: `strumenti/park` contiene la scena (three.js, misure in metri) e gli script per rifarle. Servono solo a chi le vuole cambiare: l'app usa le immagini già pronte.

## Modalità di prova

Solo per chi modera, da Profilo, Impostazioni: apre una copia in memoria, con una crew inventata, dove si può compilare tutto. Non salva e non manda niente. Non esiste più nessun accesso con nome e password finti.

## Foto degli spot del profilo finto

Da Wikimedia Commons. Le versioni ritagliate restano sotto la stessa licenza dell'originale.

- `img/spot-1.webp`: [Maloof Skatepark 2.jpg](https://commons.wikimedia.org/wiki/File:Maloof_Skatepark_2.jpg) di Hiersgarr, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), ritagliata
- `img/spot-2.webp`: [Azzano San Paolo skatepark.jpg](https://commons.wikimedia.org/wiki/File:Azzano_San_Paolo_skatepark.jpg) di Luigi Chiesa, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0), ritagliata
- `img/spot-3.webp`: [Skate park de Massy.jpg](https://commons.wikimedia.org/wiki/File:Skate_park_de_Massy.jpg) di Marianne Casamance, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), ritagliata
- `img/spot-4.webp`: [Dresden, Lingnerallee, Skatepark, 17.6.2.40-060705.jpg](https://commons.wikimedia.org/wiki/File:Dresden,_Lingnerallee,_Skatepark,_17.6.2.40-060705.jpg) di Albrecht Voß, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), ritagliata
- `img/spot-5.webp`: [Hafenpark-2016-Skatepark-Ffm-260.jpg](https://commons.wikimedia.org/wiki/File:Hafenpark-2016-Skatepark-Ffm-260.jpg) di Simsalabimbam, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), ritagliata
- `img/spot-6.webp`: [Bielefeld Kesselbrink Skatepark.jpg](https://commons.wikimedia.org/wiki/File:Bielefeld_Kesselbrink_Skatepark.jpg) di Zefram, [CC BY 2.0 de](https://creativecommons.org/licenses/by/2.0/de/deed.en), ritagliata

## Moderatore

Lo diventa solo chi si aggiunge a mano, dal pannello di Supabase (SQL Editor), dopo essersi creato un account nell'app:

    insert into privato.moderatori (utente) select id from auth.users where email = 'EMAIL';

Nell'app compare allora la pagina Moderazione, in Profilo. Vede solo persone, video e spot segnalati. Ogni decisione resta in `privato.registro_mod`.

## Tutorial dei trick

Ogni trick ha un'animazione. Il movimento lo calcola `video/moto.js`, in metri, a partire dalla chiave del trick: vale per tutti, comprese le combo. Le posizioni dei grind non sono scritte a mano: un risolutore appoggia la tavola vera sull'ostacolo finche' i punti giusti si toccano, i truck sterzano attorno al perno (45 gradi) e i voli seguono la gravita'.
- **In diretta** (`video/diretta.js`, sorgente in `strumenti/video/diretta.js`): three.js con i modelli e i fondali fatti in Blender.
- **Filmati** (`video/*.mp4`): gli stessi movimenti girati con Blender Cycles, per i trick base e la rampa. `FILMATI` in `dati.js` dice quali ci sono.

Per rifarli: `tex.py` (superfici), `nuovo/esporta_viva.py` e `nuovo/denim.py` (modelli e jeans dell'animazione in diretta), `coda.py` (gira i filmati), `pubblica.py` (li mette nell'app). Nollie e switch hanno filmati loro (`n-*`, `s-*`, girati e mostrati allo specchio). Le combo si controllano con `nuovo/esame.js`: truck, pop e versi giusti, quindi nella scena non ci sono scritte.
