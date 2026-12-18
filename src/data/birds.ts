import type {
  AicaSite,
  BirdCategory,
  BirdFamilyStat,
  BirdSpecies,
  BirdwatchingMetrics,
  EcoregionBand,
} from './types';

/**
 * Verified ornitological metrics for Departamento Orán from the official
 * "Orán, Paraíso de las Aves" brochure and eBird regional portal.
 */
export const BIRDWATCHING_METRICS: BirdwatchingMetrics = {
  nationalRank: 1,
  registeredSpecies: 479,
  projectedSpecies: 520,
  localAicasCount: 7,
  nearbyAicasCount: 10,
  unescoYear: 2002,
  ebirdUrl: 'https://ebird.org/region/AR-A-OR',
  ebirdGeneralUrl: 'https://ebird.org/',
};

/**
 * Featured birdwatching showcase photography in public/images/oran/.
 */
export const BIRDWATCHING_SHOWCASE_IMAGE = '/images/oran/bandurria-aves.webp';

/**
 * Human-readable Spanish labels for birdwatching filter categories.
 */
export const BIRD_CATEGORY_LABELS: Record<BirdCategory, string> = {
  yunguenas: 'Yungueñas y Endémicas',
  chaquenas: 'Chaqueñas y el Tucán',
  migratorias: 'Migratorias Boreales',
};

/**
 * Altitudinal Yungas belts (West) and Chaco sub-biomes (East) that explain
 * Orán's extraordinary avian diversity within the UNESCO Yungas Biosphere Reserve.
 */
export const ECOREGION_BANDS: EcoregionBand[] = [
  {
    id: 'selva-pedemontana',
    name: 'Selva Pedemontana',
    zone: 'yungas',
    altitudeLabel: 'Piso basal · Oeste',
    description:
      'Selva cálida de transición al pie de las sierras, con árboles de gran porte, lapachos, cedros y alta presencia de loros, tucanes y rapaces.',
  },
  {
    id: 'selva-montana',
    name: 'Selva Montana',
    zone: 'yungas',
    altitudeLabel: 'Laderas húmedas · Oeste',
    description:
      'Corazón nuboso de las Yungas, rico en epífitas, helechos y cursos de agua rápidos donde habitan el Pato de Torrente, surucuás y bailarines.',
  },
  {
    id: 'bosque-montano',
    name: 'Bosque Montano',
    zone: 'yungas',
    altitudeLabel: 'Bosques de altura · Oeste',
    description:
      'Bosques frescos de pino del cerro, aliso y queñoa que albergan especies especialistas de montaña y aves endémicas de las Yungas australes.',
  },
  {
    id: 'pastizales-de-neblina',
    name: 'Pastizales de Neblina',
    zone: 'yungas',
    altitudeLabel: 'Cumbres serranas · Oeste',
    description:
      'Ambientes abiertos de alta montaña envueltos en neblinas frecuentes, transición natural hacia las sierras altas y la puna.',
  },
  {
    id: 'subbiomas-chaquenos',
    name: 'Sub-biomas Chaqueños',
    zone: 'chaco',
    altitudeLabel: 'Chaco Árido y Semiárido · Este',
    description:
      'Bosques secos, quebrachales y abras del este departamental que aportan especies chaqueñas emblemáticas como la Martineta Chaqueña y el Hornerito Copetón.',
  },
];

/**
 * All 7 local AICAS (Áreas Importantes para la Conservación de las Aves)
 * inside Departamento Orán.
 */
export const AICA_SITES: AicaSite[] = [
  {
    id: 'abra-grande',
    name: 'Abra Grande',
    ecoregion: 'Yungas',
    description:
      'Corredor boscoso de Yungas clave para aves frugívoras, rapaces de selva y conectividad con el norte salteño.',
  },
  {
    id: 'chaguaral',
    name: 'Chaguaral',
    ecoregion: 'Chaco Árido',
    description:
      'Ambiente chaqueño de monte seco y chaguarales con gran representación de especies especialistas de bosques xerófilos.',
  },
  {
    id: 'lomas-de-olmedo',
    name: 'Lomas de Olmedo',
    ecoregion: 'Chaco Árido',
    description:
      'Relieves suaves y bosques chaqueños del este, hábitat estratégico para tinámidos, carpinteros y aves de pastizal seco.',
  },
  {
    id: 'laguna-de-pintascayo',
    name: 'Parque Provincial Laguna de Pintascayo',
    ecoregion: 'Yungas',
    description:
      'Área natural protegida emblemática de selva de Yungas y laguna de montaña, refugio de aves acuáticas, rapaces y fauna mayor.',
  },
  {
    id: 'rio-santa-maria',
    name: 'Río Santa María',
    ecoregion: 'Yungas',
    description:
      'Cuenca fluvial serrana rodeada de selva húmeda, sitio destacado para el avistaje de aves de ribera y selva pedemontana.',
  },
  {
    id: 'valle-morado',
    name: 'Valle Morado',
    ecoregion: 'Yungas',
    description:
      'Quebrada selvática de enorme valor ecológico con gradientes de humedad ideales para especies endémicas de Yungas.',
  },
  {
    id: 'sierra-de-zenta',
    name: 'Sierra de Zenta',
    ecoregion: 'Puna y Yungas',
    description:
      'Cordón montañoso que conecta los pastizales de neblina con la Puna, ampliando el elenco de aves altoandinas y serranas.',
  },
];

/**
 * All 12 representative avian families recorded in Orán, sorted descending by species count.
 */
export const BIRD_FAMILY_STATS: BirdFamilyStat[] = [
  { id: 'aguilas-y-aguiluchos', familyNameEs: 'Águilas y Aguiluchos', speciesCount: 31 },
  { id: 'playeros', familyNameEs: 'Playeros', speciesCount: 21 },
  { id: 'garzas-y-bandurrias', familyNameEs: 'Garzas y Bandurrias', speciesCount: 16 },
  { id: 'patos', familyNameEs: 'Patos', speciesCount: 15 },
  { id: 'carpinteros', familyNameEs: 'Carpinteros', speciesCount: 15 },
  { id: 'golondrinas', familyNameEs: 'Golondrinas', speciesCount: 14 },
  { id: 'tordos-y-boyeros', familyNameEs: 'Tordos y Boyeros', speciesCount: 14 },
  { id: 'lechuzas', familyNameEs: 'Lechuzas', speciesCount: 13 },
  { id: 'picaflores', familyNameEs: 'Picaflores', speciesCount: 12 },
  { id: 'loros', familyNameEs: 'Loros', speciesCount: 12 },
  { id: 'halcones', familyNameEs: 'Halcones', speciesCount: 11 },
  { id: 'atajacaminos', familyNameEs: 'Atajacaminos', speciesCount: 10 },
];

/**
 * Complete catalog of 24 featured bird species from the official Orán birdwatching brochure,
 * with verified Spanish, scientific Latin, and English names.
 */
export const FEATURED_BIRDS: BirdSpecies[] = [
  // Yungueñas y Endémicas (17)
  {
    id: 'aguila-poma',
    commonNameEs: 'Águila Poma',
    scientificName: 'Spizaetus isidori',
    commonNameEn: 'Black-and-chestnut Eagle',
    category: 'yunguenas',
    image: '/images/oran/birds/aguila-poma.webp',
    habitatNote: 'Rapaz emblemática de la selva montana y quebradas bien conservadas de las Yungas.',
    featuredHighlight: true,
  },
  {
    id: 'bailarin-yungueno',
    commonNameEs: 'Bailarín Yungueño',
    scientificName: 'Chiroxiphia boliviana',
    commonNameEn: 'Yungas Manakin',
    category: 'yunguenas',
    image: '/images/oran/birds/bailarin-yungueno.webp',
    habitatNote: 'Habitante del sotobosque húmedo de Yungas, célebre por sus despliegues de cortejo.',
    featuredHighlight: true,
  },
  {
    id: 'chiripepe-cabeza-parda',
    commonNameEs: 'Chiripepé Cabeza Parda',
    scientificName: 'Pyrrhura molinae',
    commonNameEn: 'Green-cheeked Parakeet',
    category: 'yunguenas',
    image: '/images/oran/birds/chiripepe-cabeza-parda.webp',
    habitatNote: 'Bandadas bulliciosas que recorren el dosel de la selva pedemontana y montana.',
  },
  {
    id: 'maracana-cuello-dorado',
    commonNameEs: 'Maracaná Cuello Dorado',
    scientificName: 'Primolius auricollis',
    commonNameEn: 'Yellow-collared Macaw',
    category: 'yunguenas',
    image: '/images/oran/birds/maracana-cuello-dorado.webp',
    habitatNote: 'Guacamayo mediano de llamativo collar dorado, observable en bordes de selva y valles.',
  },
  {
    id: 'aguila-viuda',
    commonNameEs: 'Águila Viuda',
    scientificName: 'Spizaetus melanoleucus',
    commonNameEn: 'Black-and-white Hawk-Eagle',
    category: 'yunguenas',
    image: '/images/oran/birds/aguila-viuda.webp',
    habitatNote: 'Elegante águila blanca y negra que planea sobre bosques pedemontanos y ríos selváticos.',
  },
  {
    id: 'yeruti-yunguena',
    commonNameEs: 'Yerutí Yungueña',
    scientificName: 'Leptotila megalura',
    commonNameEn: 'Large-tailed Dove',
    category: 'yunguenas',
    image: '/images/oran/birds/yeruti-yunguena.webp',
    habitatNote: 'Paloma especialista de las selvas serranas y bosques montanos húmedos del noroeste.',
  },
  {
    id: 'pava-de-monte-yunguena',
    commonNameEs: 'Pava de Monte Yungueña',
    scientificName: 'Penelope bridgesi',
    commonNameEn: 'Dusky-legged Guan',
    category: 'yunguenas',
    image: '/images/oran/birds/pava-de-monte-yunguena.webp',
    habitatNote: 'Ave frugívora clave en la dispersión de semillas dentro de la selva de Yungas.',
  },
  {
    id: 'yapu',
    commonNameEs: 'Yapú',
    scientificName: 'Psarocolius decumanus',
    commonNameEn: 'Crested Oropendola',
    category: 'yunguenas',
    image: '/images/oran/birds/yapu.webp',
    habitatNote: 'Reconocible por sus colonias de nidos colgantes tejidos en lo alto de los árboles selváticos.',
  },
  {
    id: 'milano-pico-garfio',
    commonNameEs: 'Milano Pico Garfio',
    scientificName: 'Chondrohierax uncinatus',
    commonNameEn: 'Hook-billed Kite',
    category: 'yunguenas',
    image: '/images/oran/birds/milano-pico-garfio.webp',
    habitatNote: 'Rapaz de bosques húmedos y galerías fluviales, especializada en capturar caracoles arbóreos.',
  },
  {
    id: 'pato-de-torrente',
    commonNameEs: 'Pato de Torrente',
    scientificName: 'Merganetta armata',
    commonNameEn: 'Torrent Duck',
    category: 'yunguenas',
    image: '/images/oran/birds/pato-de-torrente.webp',
    habitatNote: 'Experto nadador de ríos de montaña cristalinos y rápidos correntosos de las sierras.',
    featuredHighlight: true,
  },
  {
    id: 'surucua-aurora',
    commonNameEs: 'Surucuá Aurora',
    scientificName: 'Trogon curucui',
    commonNameEn: 'Blue-crowned Trogon',
    category: 'yunguenas',
    image: '/images/oran/birds/surucua-aurora.webp',
    habitatNote: 'Ave de plumaje iridiscente y vientre rojo intenso que habita estratos medios de la selva.',
    featuredHighlight: true,
  },
  {
    id: 'frutero-yungueno',
    commonNameEs: 'Frutero Yungueño',
    scientificName: 'Chlorospingus flavopectus',
    commonNameEn: 'Common Chlorospingus',
    category: 'yunguenas',
    image: '/images/oran/birds/frutero-yungueno.webp',
    habitatNote: 'Frecuente en bandadas mixtas que recorren la selva montana y el bosque de neblina.',
  },
  {
    id: 'carpintero-dorado-gris',
    commonNameEs: 'Carpintero Dorado Gris',
    scientificName: 'Colaptes rubiginosus',
    commonNameEn: 'Golden-olive Woodpecker',
    category: 'yunguenas',
    image: '/images/oran/birds/carpintero-dorado-gris.webp',
    habitatNote: 'Carpintero característico de los estratos medios y altos de las selvas serranas.',
  },
  {
    id: 'burgo',
    commonNameEs: 'Burgo',
    scientificName: 'Momotus momota',
    commonNameEn: 'Amazonian Motmot',
    category: 'yunguenas',
    image: '/images/oran/birds/burgo.webp',
    habitatNote: 'Inconfundible por su cola en forma de raqueta y su canto grave en barrancas selváticas.',
  },
  {
    id: 'jote-real',
    commonNameEs: 'Jote Real',
    scientificName: 'Sarcoramphus papa',
    commonNameEn: 'King Vulture',
    category: 'yunguenas',
    image: '/images/oran/birds/jote-real.webp',
    habitatNote: 'Majestuoso planeador de alas blancas y cabeza multicolor sobre valles y selvas extensas.',
    featuredHighlight: true,
  },
  {
    id: 'halcon-negro-chico',
    commonNameEs: 'Halcón Negro Chico',
    scientificName: 'Falco rufigularis',
    commonNameEn: 'Bat Falcon',
    category: 'yunguenas',
    image: '/images/oran/birds/halcon-negro-chico.webp',
    habitatNote: 'Ágil cazador crepuscular de bordes de selva, ríos abiertos y claros de Yungas.',
  },
  {
    id: 'picaflor-enano',
    commonNameEs: 'Picaflor Enano',
    scientificName: 'Microstilbon burmeisteri',
    commonNameEn: 'Slender-tailed Woodstar',
    category: 'yunguenas',
    image: '/images/oran/birds/picaflor-enano.webp',
    habitatNote: 'Uno de los colibríes más pequeños de Sudamérica, joya buscada por observadores en las Yungas.',
  },

  // Chaqueñas y el Tucán (4)
  {
    id: 'tucan-grande',
    commonNameEs: 'Tucán Grande',
    scientificName: 'Ramphastos toco',
    commonNameEn: 'Toco Toucan',
    category: 'chaquenas',
    image: '/images/oran/birds/tucan-grande.webp',
    habitatNote: 'Ícono inconfundible de la región, visible incluso en las arboledas y plazas de Orán.',
    featuredHighlight: true,
  },
  {
    id: 'hornerito-copeton',
    commonNameEs: 'Hornerito Copetón',
    scientificName: 'Furnarius cristatus',
    commonNameEn: 'Crested Hornero',
    category: 'chaquenas',
    image: '/images/oran/birds/hornerito-copeton.webp',
    habitatNote: 'Pequeño constructor de nidos de barro típico del Chaco seco y bosques de transición.',
  },
  {
    id: 'martineta-chaquena',
    commonNameEs: 'Martineta Chaqueña',
    scientificName: 'Eudromia formosa',
    commonNameEn: 'Quebracho Crested-Tinamou',
    category: 'chaquenas',
    image: '/images/oran/birds/martineta-chaquena.webp',
    habitatNote: 'Especie emblemática de los quebrachales y abras del Chaco Árido en el este oranense.',
  },
  {
    id: 'nacunda',
    commonNameEs: 'Ñacundá',
    scientificName: 'Chordeiles nacunda',
    commonNameEn: 'Nacunda Nighthawk',
    category: 'chaquenas',
    image: '/images/oran/birds/nacunda.webp',
    habitatNote: 'Atajacaminos de gran porte que sobrevuela campos abiertos y ríos al atardecer.',
  },

  // Migratorias Boreales (3)
  {
    id: 'mosqueta-boreal',
    commonNameEs: 'Mosqueta Boreal',
    scientificName: 'Empidonax alnorum',
    commonNameEn: 'Alder Flycatcher',
    category: 'migratorias',
    image: '/images/oran/birds/mosqueta-boreal.webp',
    habitatNote: 'Visitante estival procedente de Norteamérica que descansa en vegetación ribereña y arbustales.',
  },
  {
    id: 'zorzalito-boreal',
    commonNameEs: 'Zorzalito Boreal',
    scientificName: 'Catharus ustulatus',
    commonNameEn: "Swainson's Thrush",
    category: 'migratorias',
    image: '/images/oran/birds/zorzalito-boreal.webp',
    habitatNote: 'Migrador de larga distancia que elige los bosques húmedos de Yungas durante el verano austral.',
    featuredHighlight: true,
  },
  {
    id: 'playero-zancudo',
    commonNameEs: 'Playero Zancudo',
    scientificName: 'Calidris himantopus',
    commonNameEn: 'Stilt Sandpiper',
    category: 'migratorias',
    image: '/images/oran/birds/playero-zancudo.webp',
    habitatNote: 'Ave playera migratoria ártica presente en lagunas, bañados y playas fluviales de la región.',
  },
];
