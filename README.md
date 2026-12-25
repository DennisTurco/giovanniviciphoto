# giovanniviciphoto.it — sito demo

Sito vetrina/portfolio per Giovanni Vici, fotografo appassionato di aviazione e motori.
Demo statica: si apre direttamente `index.html` nel browser (nessuna build).

## Pagine
- `index.html` — Home: banner, anteprima foto in evidenza (10-20), breve chi sono, invito a collaborare
- `gallery.html` — Gallery con filtro per categoria (anche da link: `gallery.html#militare`) e foto a schermo intero con zoom
- `chi-sono.html` — Chi sono + attrezzatura
- `collabora.html` — Form interattivo (tipo di richiesta, nome e cognome, email, messaggio, invia)

Header (menu + social) e footer (logo, email, "Collabora con me", social) sono uguali su tutte le pagine e generati da `assets/js/main.js`.

## Contenuti
Tutti i contenuti modificabili (categorie, foto, foto in evidenza, testi chi sono, attrezzatura, email, social)
stanno in `assets/js/data.js`, con la stessa struttura che dovrà fornire il CRM.

Foto: `assets/img/full/` (2400px, lightbox) e `assets/img/thumb/` (900px, griglie), in WebP, ricavate dagli originali.

## Da confermare col cliente (segnaposto)
- Il testo del chi sono e l'attrezzatura (con le foto in `assets/img/attrezzatura/`) sono del cliente (25/12)
- Email `info@giovanniviciphoto.it` e link reali di Instagram, Facebook, YouTube
- Categorie: le foto fornite sono solo di aviazione, quindi ho usato Elicotteri, Air show, Militare, Aviazione civile
  (le categorie del documento — Velivoli, Veicoli, Paesaggi, Macro — si aggiungono appena ci sono le foto)
- Il form non invia davvero: simula l'invio. Va collegato al CRM o a un servizio email
- "Collabora: vedere sito già esistente": il link al sito esistente non era nei materiali
- Ritratto del fotografo per la pagina Chi sono (ora c'è una sua foto)

## Palette
`#000000` nero · `#58534b` grigio pietra · `#c8e1e8` azzurro cielo · `#2f9cba` blu petrolio · `#ffffff` bianco.
Font: Bodoni Moda (titoli, richiama il logo) e Inter (testi), da Google Fonts.
