export type Photo = {
  src: string
  alt: string
  /**
   * Classe object-position, usata solo dalle sezioni a ritaglio fisso (le
   * schede con didascalia): decide quale parte della foto sopravvive al crop.
   */
  focus?: string
}

// Fresh serve static/ dalla radice: le foto stanno in static/images.
const img = (file: string) => `/images/${file}`

export const hero = {
  image: img('hero-stage-CTG4be-j.jpg'),
  imageAlt: 'Palcoscenico teatrale illuminato da un occhio di bue dorato',
  logo: img('logo-th.png'),
  logoAlt: 'Logo Teatro Homecoming Lab',
}

export const labs = [
  {
    src: img('lab-kids.jpg'),
    // 1920x1280 dentro uno slot 4/5: il crop parte dall'alto verso i volti.
    focus: 'object-[center_35%]',
    alt: 'Laboratorio Teatro Kids',
    title: 'Teatro Kids',
    age: 'Dai 3 ai 12 anni',
    body:
      'Il gioco diventa scena. Corpo, voce e immaginazione per muovere i primi passi sul palco, senza timidezza.',
  },
  {
    src: img('lab-teen.jpg'),
    // Verticale 0.63: ancorando in alto restano volto e busto.
    focus: 'object-top',
    alt: 'Laboratorio Teatro Teen',
    title: 'Teatro Teen',
    age: 'Dai 13 ai 18 anni',
    body:
      "Un percorso sull'identità: tecnica attoriale, improvvisazione e testo per trovare la propria voce.",
  },
  {
    src: img('lab-adulti.jpg'),
    // Orizzontale 1.50 in slot 4/5: taglio spostato verso i volti.
    focus: 'object-[center_35%]',
    alt: 'Laboratorio Adulti & Over',
    title: 'Adulti & Over',
    age: 'Fino ai 70 anni',
    body:
      'Il palcoscenico non ha età. Ricerca espressiva, ensemble e messa in scena per chi vuole tornare a giocare sul serio.',
  },
]

export const honoraryMembers = [
  {
    src: img('soci-93.jpg'),
    alt: 'Consegna della targa di socio onorario a Gianluca Iacono',
    name: 'Gianluca Iacono',
    role: 'Socio onorario',
    body:
      'Attore e doppiatore, tra le voci più riconoscibili del panorama italiano. Un incontro che ha lasciato il segno nella nostra comunità teatrale.',
  },
  {
    src: img('soci-94.jpg'),
    focus: 'object-top',
    alt: 'Consegna della targa di socio onorario a Carlotta Proietti',
    name: 'Carlotta Proietti',
    role: 'Socia onoraria',
    body:
      'Attrice e regista, portatrice di una tradizione teatrale di famiglia che continua a ispirare i nostri allievi.',
  },
]

export const honoraryPhotos: Photo[] = [
  {
    src: img('soci-92.jpg'),
    alt: 'Gianluca Iacono con i fondatori del Teatro Homecoming Lab',
  },
  {
    src: img('soci-95.jpg'),
    alt: 'Carlotta Proietti durante un incontro sul palco',
  },
]

export const pixelDiSeppiaPhotos: Photo[] = [
  {
    src: img('pixel-seppia-chitarra.jpg'),
    alt: 'Pixel di Seppia 2025 - un attore suona la chitarra acustica sotto le luci viola',
  },
  {
    src: img('pixel-seppia-diretta.jpg'),
    alt:
      'Pixel di Seppia 2025 - la scena della diretta social, tra microfono e laptop, sotto le luci blu',
  },
]

export const cocoPhotos: Photo[] = [
  'coco-34',
  'coco-35',
  'coco-36',
  'coco-37',
  'coco-38',
  'coco-39',
  'coco-40',
  'coco-41',
  'coco-42',
  'coco-43',
].map((name, index) => ({
  src: img(`${name}.jpg`),
  alt: `COCO 2026 - foto ${index + 1}`,
}))

export const showmanPhotos: Photo[] = [
  'showman-3606',
  'showman-3608',
  'showman-3609',
  'showman-886',
].map((name, index) => ({
  src: img(`${name}.jpg`),
  alt: `The Greatest Showman 2025 - foto ${index + 1}`,
}))

export const cavalleriaPhotos: Photo[] = [
  'cavalleria-1',
  'cavalleria-2',
  'cavalleria-3',
].map((name, index) => ({
  src: img(`${name}.jpg`),
  alt: `Cavalleria Rusticana 2024 - foto ${index + 1}`,
}))

export const hookPhotos: Photo[] = [
  {
    src: img('hook-1.jpg'),
    alt: 'Hook 2026 - due fatine in scena sotto le luci di scena',
  },
  {
    src: img('hook-2.jpg'),
    alt: 'Hook 2026 - scena con il regista e due giovani attori davanti al sipario rosso',
  },
  {
    src: img('hook-3.jpg'),
    alt: 'Hook 2026 - abbraccio finale tra due attori sul palco',
  },
  {
    src: img('hook-4.jpg'),
    alt: 'Hook 2026 - giovane attore in costume verde',
  },
  {
    src: img('hook-5.jpg'),
    alt: 'Hook 2026 - il coro dei pirati applaude sotto le luci blu',
  },
]

export const cinisiPhotos: Photo[] = [
  {
    src: img('cinisi-2.jpg'),
    alt: 'Consegna degli attestati sul palco della sede di Cinisi',
  },
  {
    src: img('cinisi-4.jpg'),
    alt: 'Giovane allieva in scena durante lo spettacolo a Cinisi',
  },
  {
    src: img('cinisi-1.jpg'),
    alt: 'Il gruppo adulti del laboratorio di Cinisi in scena',
  },
  {
    src: img('cinisi-3.jpg'),
    alt: 'Foto finale con i ragazzi e i docenti sul palco di Cinisi',
  },
]

export const vitranoPhotos = {
  portrait: {
    src: img('vitrano-1.jpg'),
    alt: 'Annandrea Vitrano in sala prove con un allievo del Teatro Homecoming Lab',
  },
  side: [
    {
      src: img('vitrano-2.jpg'),
      alt: 'Annandrea Vitrano con il gruppo teen del Teatro Homecoming Lab',
    },
    {
      src: img('vitrano-3.jpg'),
      alt: 'Annandrea Vitrano con il gruppo adulti del Teatro Homecoming Lab',
    },
  ],
}

export const musicPhotos: Photo[] = [
  {
    src: img('musica-1.jpg'),
    alt: 'Allieve e allievi durante il laboratorio musicale: voce e basso elettrico',
  },
  {
    src: img('musica-2.jpg'),
    alt: 'Allievo con chitarra acustica durante il laboratorio musicale',
  },
]

export const musicEnsemble = {
  src: img('musica-3.jpg'),
  alt: "L'ensemble musicale del Teatro Homecoming Lab durante un concerto",
}

export const venues = [
  { label: 'Sede 01', city: 'Partinico', address: 'Via Crispi 52' },
  { label: 'Sede 02', city: 'Cinisi', address: 'Corso Umberto 202/A' },
]

export const staffLeads = [
  {
    src: img('staff-mimmo-stroppiana.jpg'),
    focus: 'object-top',
    alt: 'Mimmo Stroppiana, direttore del Teatro Homecoming Lab',
    name: 'Mimmo Stroppiana',
    role: 'Direttore LAB',
    body: 'Docente di recitazione e scrittura creativa.',
  },
  {
    src: img('staff-marta-alioto.jpg'),
    // 633x1306, molto verticale: senza ancoraggio in alto si perde il volto.
    focus: 'object-top',
    alt: 'Marta Alioto, vice direttrice del Teatro Homecoming Lab',
    name: 'Marta Alioto',
    role: 'Vice direttrice LAB',
    body: 'Docente kids & teen.',
  },
]

export const staff = [
  { name: 'Roberta Stroppiana', role: 'Docente danza musical' },
  { name: 'Alessia Sansone', role: 'Docente canto musical' },
  { name: 'Alessandro Salvia', role: 'Docente canto e strumento' },
  { name: 'Walter Greco', role: 'Docente cinema' },
  { name: 'Mario Rocca', role: 'Segreteria' },
]

export const contacts = [
  { label: 'Teatro', phones: ['320 282 5712', '327 812 8713'] },
  { label: 'Musical', phones: ['320 225 6587'] },
  { label: 'Canto', phones: ['324 988 2069'] },
]

export const email = 'teatrohomecoming@gmail.com'

/*
 * Gruppi per il lightbox: le frecce scorrono le foto della stessa sezione,
 * quindi ogni gruppo raccoglie tutte le immagini che compaiono lì.
 */
const bare = ({ src, alt, focus }: Photo): Photo => ({ src, alt, focus })

export const labPhotos: Photo[] = labs.map(bare)
export const honoraryGallery: Photo[] = [...honoraryMembers.map(bare), ...honoraryPhotos]
export const vitranoGallery: Photo[] = [vitranoPhotos.portrait, ...vitranoPhotos.side]
export const musicGallery: Photo[] = [...musicPhotos, musicEnsemble]
export const staffPhotos: Photo[] = staffLeads.map(bare)

/** Voci del menu: `id` è l'ancora della sezione corrispondente. */
export const navLinks = [
  { id: 'laboratori', label: 'Laboratori' },
  { id: 'soci', label: 'Soci Onorari' },
  { id: 'produzioni', label: 'Spettacoli' },
  { id: 'musica', label: 'Musica' },
  { id: 'sedi', label: 'Sedi' },
  { id: 'staff', label: 'Staff' },
  { id: 'contatti', label: 'Contatti' },
]
