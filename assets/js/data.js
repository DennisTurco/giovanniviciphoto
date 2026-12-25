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

  chiSonoBreve:
    "Fotografo freelance specializzato in aviazione. Inseguo elicotteri, aerei di linea e pattuglie acrobatiche tra aeroporti, basi e air show, cercando l'istante in cui la meccanica diventa movimento.",

  chiSono: [
    "Mi chiamo Giovanni Vici e fotografo il mondo del volo. Ho iniziato a bordo pista con una reflex e un teleobiettivo preso in prestito, e da allora non ho più smesso di guardare il cielo.",
    "Lavoro su air show, eventi aeronautici, basi elicotteristiche e spotting aeroportuale. Collaboro con organizzatori di eventi, operatori di volo, riviste di settore e privati che vogliono immagini curate dei propri velivoli.",
    "Ogni scatto nasce da preparazione e pazienza: studio della luce, delle traiettorie e dei tempi di posa giusti per congelare il movimento senza fermare le pale. Il risultato è un'immagine che racconta il volo, non solo il mezzo."
  ],

  // Attrezzatura (aggiornabile dal CRM)
  attrezzatura: [
    { gruppo: "Corpi macchina", voci: ["Canon EOS R5", "Canon EOS R7"] },
    { gruppo: "Obiettivi", voci: ["Canon RF 100-500mm f/4.5-7.1 L IS USM", "Canon RF 24-105mm f/4 L IS USM", "Canon EF 70-200mm f/2.8 L IS III USM"] },
    { gruppo: "Accessori", voci: ["Moltiplicatore RF 1.4x", "Monopiede Manfrotto", "Filtri polarizzatori circolari"] },
    { gruppo: "Post-produzione", voci: ["Adobe Lightroom Classic", "Adobe Photoshop"] }
  ]
};
