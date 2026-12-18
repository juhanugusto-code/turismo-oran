import type {
  CityHighlight,
  CityIdentityProfile,
  CityPillar,
  HistoryMilestone,
  OfficialContact,
} from './types';

/**
 * Verified official contact details for Gerencia de Turismo de Orán.
 */
export const OFFICIAL_CONTACT: OfficialContact = {
  organization: 'Gerencia de Turismo — Municipalidad de San Ramón de la Nueva Orán',
  address: 'Hipólito Yrigoyen N. 141, San Ramón de la Nueva Orán, Salta',
  phoneDisplay: '3878-358491',
  phoneHref: 'tel:+543878358491',
  whatsappHref:
    'https://wa.me/5493878358491?text=Hola%2C%20quisiera%20recibir%20informaci%C3%B3n%20tur%C3%ADstica%20sobre%20Or%C3%A1n.',
  email: 'turismo@oran.gob.ar',
  officialPortal: 'https://oran.gob.ar/turismo/',
  instagram: 'https://www.instagram.com/turismooran/',
  tiktok: 'https://www.tiktok.com/@turismooran',
  facebook: 'https://www.facebook.com/gerenciadeturismooran',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hipolito+Yrigoyen+141+San+Ramon+de+la+Nueva+Oran+Salta',
  officeHours: 'Atención turística e información oficial en el centro de la ciudad.',
};

/**
 * Optimized institutional brand logos in public/images/oran/.
 */
export const BRAND_LOGOS = {
  gerencia: '/images/oran/logo-gerencia-turismo.webp',
  municipalidad: '/images/oran/logo-municipalidad.webp',
} as const;

/**
 * Primary hero showcase photography in public/images/oran/.
 */
export const HERO_MEDIA = {
  primary: '/images/oran/hero-fondo-oran.webp',
  primaryAlt:
    'Collage oficial de San Ramón de la Nueva Orán: Catedral, Tucán Grande, folclore, avistaje de aves, Corsos Color, canotaje, enduro y cultura Pim Pim',
  secondary: '/images/oran/hero-pimpim-culture.webp',
  secondaryAlt: 'Expresión cultural del Pim Pim y tradición viva de Orán',
} as const;

/**
 * Official editorial tagline of the destination.
 */
export const CITY_QUOTE =
  'Orán no solo se visita, se descubre, se disfruta y se recuerda.';

/**
 * High-impact destination figures displayed in the hero and overview sections.
 */
export const HERO_HIGHLIGHTS: CityHighlight[] = [
  {
    value: '1794',
    label: 'Fundación colonial',
    detail: 'Última ciudad fundada por los españoles en el actual territorio argentino',
  },
  {
    value: '#1',
    label: 'En aves de Argentina (479 sp.)',
    detail: 'Departamento líder en registros de eBird y puerta a la Biósfera de Yungas',
  },
  {
    value: '6',
    label: 'Postas del City Tour',
    detail: 'Recorrido patrimonial por el Casco Histórico hasta El Cedral',
  },
  {
    value: '7',
    label: 'AICAS en el departamento',
    detail: 'Áreas Importantes para la Conservación de las Aves y 10 en cercanías',
  },
];

/**
 * Core historical and geographic profile of San Ramón de la Nueva Orán.
 */
export const CITY_IDENTITY: CityIdentityProfile = {
  officialName: 'San Ramón de la Nueva Orán',
  foundationDate: '31 de agosto de 1794',
  founder: 'Ramón García de León y Pizarro',
  colonialDistinction:
    'Reconocida como la última ciudad fundada por los españoles en el actual territorio argentino durante el período colonial.',
  distanceFromSalta: '280 km al norte de la ciudad de Salta',
  accessRoute: 'Ruta Nacional 50 (desde Ruta Nacional 34)',
  approximatePopulation: 'Aproximadamente 100.000 habitantes',
  patronSaint: 'San Ramón Nonato',
  patronFestivity: '31 de agosto, coincidiendo con el aniversario fundacional',
  summary:
    'Uno de los principales centros urbanos del norte salteño, donde el legado colonial, la identidad cultural del norte y la exuberancia de la selva de Yungas conviven en un mismo destino.',
};

/**
 * Chronological milestones highlighting Orán's colonial and civic heritage.
 */
export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '1794',
    dateLabel: '31 de agosto de 1794',
    title: 'Fundación de San Ramón de la Nueva Orán',
    description:
      'Ramón García de León y Pizarro funda la ciudad, reconocida como la última fundación española en el actual territorio argentino durante el período colonial.',
  },
  {
    year: '1795',
    dateLabel: '1795',
    title: 'Creación del Antiguo Cabildo',
    description:
      'Se establece el Antiguo Cabildo de Orán, epicentro institucional y cívico de la vida comunitaria en la frontera norte.',
  },
  {
    year: '1816',
    dateLabel: '15 de agosto de 1816',
    title: 'Jura de la Independencia en Orán',
    description:
      'Los vecinos de Orán, reunidos en el Antiguo Cabildo, juran solemnemente la Independencia nacional declarada en Tucumán.',
  },
  {
    year: 'Hoy',
    dateLabel: 'Cada 31 de agosto',
    title: 'Identidad viva del Norte Salteño',
    description:
      'Con alrededor de 100.000 habitantes y a 280 km de Salta por Ruta Nacional 50, Orán celebra cada 31 de agosto su aniversario junto a su santo patrono, San Ramón Nonato.',
  },
];

/**
 * Four editorial pillars defining Orán's tourism identity.
 */
export const CITY_PILLARS: CityPillar[] = [
  {
    id: 'naturaleza',
    title: 'Naturaleza',
    subtitle: 'Selva de Yungas y ríos de montaña',
    description:
      'Paisajes verdes de Yungas, ríos de montaña, flora autóctona y la mayor riqueza ornitológica del país, con 479 especies de aves registradas.',
    image: '/images/oran/hero-yungas-river.webp',
    imageAlt: 'Paisaje verde de Yungas y curso de agua en Orán, Salta',
    tag: 'Biósfera UNESCO',
  },
  {
    id: 'historia',
    title: 'Historia',
    subtitle: 'Legado colonial de 1794',
    description:
      'Un patrimonio vivo que conserva las huellas de la última ciudad colonial fundada en Argentina y la memoria de su jura de la Independencia en 1816.',
    image: '/images/oran/museo-estacion-oran.webp',
    imageAlt: 'Patrimonio histórico y cultural de la ex estación de Orán',
    tag: 'Patrimonio 1794',
  },
  {
    id: 'cultura',
    title: 'Cultura',
    subtitle: 'Raíces vivas y fiesta popular',
    description:
      'Tradiciones vivas, herencia Ava Guaraní (Arete Guasu y Pim Pim), Corsos Color y expresiones artísticas que definen la identidad oranense.',
    image: '/images/oran/hero-pimpim-culture.webp',
    imageAlt: 'Celebración cultural del Pim Pim y raíces del norte en Orán',
    tag: 'Identidad Viva',
  },
  {
    id: 'el-lapacho',
    title: 'El Lapacho',
    subtitle: 'Símbolo natural en flor',
    description:
      'Uno de los símbolos naturales que tiñe de rosa intenso las calles y plazas de Orán, anunciando con esplendor la llegada de la primavera.',
    image: '/images/oran/plaza-catedral-lapachos.webp',
    imageAlt: 'Lapachos en flor frente a la Plaza General Pizarro y la Catedral de Orán',
    tag: 'Flor del Norte',
  },
];
