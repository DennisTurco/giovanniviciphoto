/*
 * Contenuti del sito.
 * In questa demo i dati stanno qui; nella versione finale arriveranno dal CRM
 * con la stessa struttura (categorie, foto, attrezzatura, contatti).
 */
window.SITE = {
  nome: "Giovanni Vici",
  sottotitolo: "Fotografo di aviazione",
  email: "info@giovanniviciphoto.it",

  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/"
  },

  // Categorie della galleria: si aggiungono, rinominano e riordinano dal CRM
  categorie: [
    { id: "elicotteri", nome: "Elicotteri" },
    { id: "air-show", nome: "Air show" },
    { id: "militare", nome: "Militare" },
    { id: "aviazione-civile", nome: "Aviazione civile" }
  ],

  // Foto: "inEvidenza" = mostrata nell'anteprima della homepage (10-20 foto)
  foto: [
    { file: "elicottero-montagna", titolo: "Dauphin tra le montagne", categoria: "elicotteri", inEvidenza: true },
    { file: "airshow-elicottero-acrobatico", titolo: "Acrobazia in verticale", categoria: "air-show", inEvidenza: true },
    { file: "linea-ita-airways", titolo: "ITA Airways in rullaggio", categoria: "aviazione-civile", inEvidenza: true },
    { file: "militare-mangusta", titolo: "A129 Mangusta", categoria: "militare", inEvidenza: true },
    { file: "elicottero-dauphin-blu", titolo: "Dauphin blu a terra", categoria: "elicotteri", inEvidenza: true },
    { file: "airshow-pattuglia", titolo: "Pattuglia in formazione", categoria: "air-show", inEvidenza: true },
    { file: "elicottero-riprese-aeree", titolo: "Riprese aeree", categoria: "elicotteri", inEvidenza: true },
    { file: "linea-helvetic", titolo: "Helvetic Airways", categoria: "aviazione-civile", inEvidenza: true },
    { file: "militare-nh90", titolo: "NH90 in volo", categoria: "militare", inEvidenza: true },
    { file: "elicottero-aw109-atterraggio", titolo: "AW109 in atterraggio", categoria: "elicotteri", inEvidenza: true }
  ],

  // Testi del cliente (25/12/2026), con ritocchi minimi di punteggiatura
  chiSonoBreve:
    "Fotografo amatoriale, ma non solo: ho una forte passione per il mondo aeronautico e per quello dei motori. Scatto dal 2014 e condivido le mie foto sui social.",

  chiSono: [
    "Fotografo amatoriale, ma non solo: ho anche una forte passione per il mondo aeronautico e per quello dei motori!",
    "Tutto è nato nel 2014, quando ho iniziato a scattare qualche semplice foto durante un viaggio a Londra. In questi anni ho deciso di condividere i miei scatti con tutti, aprendo i miei profili social."
  ],

  // Attrezzatura (aggiornabile dal CRM). "img" = file in assets/img/attrezzatura/
  attrezzatura: [
    { gruppo: "Fotocamere", voci: [
      { nome: "Canon EOS 6D", tipo: "Reflex", img: "fotocamera-reflex.avif" },
      { nome: "GoPro", tipo: "Action cam", img: "action-camera.avif" },
      { nome: "DJI Mini 3 Pro", tipo: "Drone", img: "drone-dji-mini-pro-3.avif" },
      { nome: "iPhone 17", tipo: "Smartphone", img: "telefono-iphone-17.avif" }
    ] },
    { gruppo: "Obiettivi", voci: [
      { nome: "Canon EF 28-135mm IS", tipo: "Zoom standard", img: "lente-per-reflex.avif" },
      { nome: "Canon EF 100-400mm L IS", tipo: "Teleobiettivo", img: "lente-per-reflex2.avif" }
    ] },
    { gruppo: "Treppiedi", voci: [
      { nome: "Treppiede professionale", tipo: "Pesante", img: "treppiede-professionale-pesante.avif" },
      { nome: "Treppiede Hama", tipo: "Leggero", img: "treppiede-leggero-hama.avif" },
      { nome: "Treppiede flessibile", tipo: "Leggero", img: "treppiede-leggero-flessibile.avif" }
    ] },
    { gruppo: "Accessori", voci: [
      { nome: "Flash Cullmann", tipo: "Flash per reflex", img: "flash-per-reflex.avif" },
      { nome: "Microfono RØDE", tipo: "Microfono per reflex", img: "microfono-per-reflex.avif" },
      { nome: "iPad Air 13\"", tipo: "Tablet", img: "ipad-air-13.avif" }
    ] }
  ]
};
