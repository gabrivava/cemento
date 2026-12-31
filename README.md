# Cemento

App per imparare i trick di skate: albero dei trick, combo, sticker, sessioni, dado e S.K.A.T.E.

Sono solo file statici, senza niente da compilare. Per vederla in locale: `python3 -m http.server`, poi apri `http://localhost:8000`.

- `dati.js`: trick, albero, sticker, pezzi del garage
- `app.js`: schermate, salvataggio, crew (per ora con skater finti)
- `app.css`: stile
- `supabase.js`: libreria di Supabase 2.121.0 (licenza MIT), caricata solo per gli account
- `supabase/migrations`: tabelle e permessi del database
- `sw.js`: uso senza rete. Cambia il numero in `V` a ogni aggiornamento, altrimenti i telefoni tengono la versione vecchia.

I progressi restano sul telefono; con un account si salvano anche online. Video e foto non lasciano mai il telefono.

Collega il progetto con `ONLINE` in `dati.js`: la chiave è quella pubblica, i permessi li decide il database.
