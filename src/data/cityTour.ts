import type { ArtisanProduct, CircuitStop } from './types';

/**
 * Editorial metadata for the official Casco Histórico walking & cultural circuit.
 */
export const CITY_TOUR_META = {
  title: 'City Tour Orán — Recorrido por el Casco Histórico',
  subtitle: 'Seis postas entre patrimonio fundacional, cultura audiovisual y naturaleza de Yungas',
  credit: 'Realizado junto a la Tecnicatura en Turismo',
  summary:
    'Un itinerario pensado para descubrir a pie el corazón fundacional de 1794, revivir la jura de la Independencia de 1816 y culminar rodeado de selva, aves y sabores regionales en El Cedral.',
} as const;

/**
 * All 6 numbered stops of the official City Tour Orán brochure.
 */
export const CITY_TOUR_STOPS: CircuitStop[] = [
  {
    order: 1,
    slug: 'iglesia-catedral',
    name: 'Iglesia Catedral',
    shortName: 'Catedral',
    subtitle: 'Símbolo de fe e identidad oranense',
    description:
      'Inaugurada el 31 de agosto de 1977 frente a la plaza principal, la Iglesia Catedral de San Ramón Nonato es uno de los grandes referentes espirituales y arquitectónicos de la ciudad. En su interior conserva una antigua campana vinculada a los primeros tiempos de la fundación.',
    highlights: [
      'Inaugurada el 31 de agosto de 1977',
      'Conserva una campana histórica de los orígenes de Orán',
      'Epicentro de las fiestas patronales de San Ramón Nonato',
    ],
    image: '/images/oran/iglesia-catedral.webp',
    imageAlt: 'Fachada de la Iglesia Catedral de San Ramón Nonato en el Casco Histórico de Orán',
    hasLandmarkPhoto: true,
    iconType: 'cathedral',
    yearTag: '1977',
    locationNote: 'Frente a Plaza General Pizarro, Casco Histórico',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Catedral+San+Ramon+Nonato+Oran+Salta',
  },
  {
    order: 2,
    slug: 'plaza-general-pizarro',
    name: 'Plaza General Pizarro',
    shortName: 'Plaza Pizarro',
    subtitle: 'Corazón histórico, cívico y social',
    description:
      'Nació junto con la fundación de la ciudad el 31 de agosto de 1794 como antigua Plaza Mayor o Plaza de Armas. Hoy sigue siendo el gran punto de encuentro de los oranenses, con su tradicional glorieta, fuente central y abundante arboleda coronada por lapachos en flor.',
    highlights: [
      'Traza original de 1794 como Plaza Mayor o Plaza de Armas',
      'Tradicional glorieta y fuente rodeadas de vegetación subtropical',
      'Escenario emblemático de los lapachos en primavera',
    ],
    image: '/images/oran/plaza-pizarro.webp',
    imageAlt: 'Plaza General Pizarro con su arboleda y senderos en el centro de Orán',
    hasLandmarkPhoto: true,
    iconType: 'plaza',
    yearTag: '1794',
    locationNote: 'Centro cívico de San Ramón de la Nueva Orán',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Plaza+General+Pizarro+Oran+Salta',
  },
  {
    order: 3,
    slug: 'monumento-al-fundador',
    name: 'Monumento al Fundador',
    shortName: 'Monumento',
    subtitle: 'Memoria de Ramón García de León y Pizarro',
    description:
      'Homenaje a Ramón García de León y Pizarro, fundador de San Ramón de la Nueva Orán el 31 de agosto de 1794. Constituye un punto clave de interpretación histórica y memoria fundacional en el corazón de la plaza, evocando el origen de la última ciudad colonial de Argentina.',
    highlights: [
      'Tributo a Ramón García de León y Pizarro',
      'Hito interpretativo sobre la fundación del 31 de agosto de 1794',
      'Ubicado en el eje ceremonial de Plaza General Pizarro',
    ],
    image: '/images/oran/monumento-fundador.webp',
    imageAlt: 'Monumento al fundador Ramón García de León y Pizarro en Plaza General Pizarro, Orán',
    hasLandmarkPhoto: true,
    iconType: 'monument',
    yearTag: '1794',
    locationNote: 'Interior de Plaza General Pizarro',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Plaza+General+Pizarro+Oran+Salta',
  },
  {
    order: 4,
    slug: 'antiguo-cabildo-de-oran',
    name: 'Antiguo Cabildo de Orán',
    shortName: 'Antiguo Cabildo',
    subtitle: 'Escenario de la Jura de la Independencia',
    description:
      'Fundado en 1795, fue un espacio fundamental para la vida política, administrativa y cívica de la naciente ciudad. Allí, el 15 de agosto de 1816, los vecinos de Orán se reunieron para jurar la Independencia, dejando una huella imborrable en la historia patria.',
    highlights: [
      'Institución cívica fundada en 1795',
      'Sede de la Jura de la Independencia el 15 de agosto de 1816',
      'Testimonio clave del pasado colonial del norte salteño',
    ],
    image: '/images/oran/antiguo-cabildo.webp',
    imageAlt: 'Antiguo Cabildo de San Ramón de la Nueva Orán, testimonio de la Jura de 1816',
    hasLandmarkPhoto: true,
    iconType: 'cabildo',
    yearTag: '1795 · 1816',
    locationNote: 'Entorno histórico de Plaza General Pizarro',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Casco+Historico+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    order: 5,
    slug: 'casa-de-la-cultura',
    name: 'Casa de la Cultura',
    shortName: 'Casa de la Cultura',
    subtitle: 'Vanguardia audiovisual e identidad del Norte',
    description:
      'Multiespacio cultural que reúne talleres artísticos, anfiteatro, salas de exposición y biblioteca con Punto Digital. Se destaca especialmente por su moderno Espacio INCAA con proyección de Cine en 3D y estrenos en simultáneo, acercando el arte y el cine nacional a toda la región.',
    highlights: [
      'Espacio INCAA con proyección de Cine en 3D y estrenos en simultáneo',
      'Talleres artísticos, anfiteatro y salas de exposición',
      'Biblioteca pública equipada con Punto Digital',
    ],
    image: '/images/oran/casa-cultura.webp',
    imageAlt: 'Casa de la Cultura y Espacio INCAA 3D de San Ramón de la Nueva Orán',
    hasLandmarkPhoto: true,
    iconType: 'culture',
    yearTag: 'Espacio INCAA 3D',
    locationNote: 'Casco céntrico de Orán',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Casa+de+la+Cultura+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    order: 6,
    slug: 'el-cedral-naturaleza-y-sabores',
    name: 'El Cedral — Naturaleza y Sabores',
    shortName: 'El Cedral',
    subtitle: 'Pausa de Yungas, avistaje y Paseo de Artesanos',
    description:
      'Ubicado al final de calle Dorrego, ofrece una pausa en pleno entorno natural de Yungas para disfrutar de un lunch regional, vivir una introducción al avistaje de aves —en el departamento con más de 479 especies registradas en eBird— y recorrer el Paseo de Artesanos y Productores locales.',
    highlights: [
      'Entorno natural de Yungas al final de calle Dorrego',
      'Introducción al avistaje de aves (+479 especies en eBird)',
      'Lunch regional y Paseo de Artesanos y Productores locales',
    ],
    image: '/images/oran/el-cedral-arroyo.webp',
    imageAlt: 'Arroyo cristalino rodeado de selva de Yungas en El Cedral, Orán',
    hasLandmarkPhoto: true,
    iconType: 'nature',
    yearTag: 'Naturaleza & Sabores',
    locationNote: 'Al final de calle Dorrego, Orán',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+Dorrego+El+Cedral+Oran+Salta',
  },
];

/**
 * Showcase photography for the Paseo de Artesanos y Productores section.
 */
export const ARTISAN_SHOWCASE_IMAGE = '/images/oran/artesanias-madera.webp';

/**
 * Verified regional products from El Cedral and Paseo de Artesanos y Productores.
 */
export const ARTISAN_PRODUCTS: ArtisanProduct[] = [
  {
    id: 'miel-de-cana',
    name: 'Miel de caña',
    category: 'Dulces tradicionales',
    description: 'Elaboración artesanal de caña de azúcar, emblema de la tradición productiva del norte salteño.',
  },
  {
    id: 'miel-de-abeja',
    name: 'Miel de abeja',
    category: 'Producción apícola',
    description: 'Miel pura de monte y flores de las Yungas, cosechada por productores locales.',
  },
  {
    id: 'rosas-naturales',
    name: 'Rosas naturales',
    category: 'Floricultura local',
    description: 'Flores frescas cultivadas en quintas locales que perfuman el paseo artesanal.',
  },
  {
    id: 'frutas-recien-cosechadas',
    name: 'Frutas recién cosechadas',
    category: 'Fruticultura tropical',
    description: 'Cítricos y frutas subtropicales de estación traídas directamente desde las fincas oranenses.',
  },
  {
    id: 'mermeladas-artesanales',
    name: 'Mermeladas artesanales',
    category: 'Conservas regionales',
    description: 'Preparadas en pequeños lotes con pomelo, mandarina, naranja y quinoto de la región.',
  },
  {
    id: 'caramelos-de-cana',
    name: 'Caramelos de caña',
    category: 'Confitería regional',
    description: 'Clásicos dulces artesanales de caña con sabor auténtico de la tierra azucarera.',
  },
  {
    id: 'alfajores-regionales',
    name: 'Alfajores regionales',
    category: 'Repostería del Norte',
    description: 'Recetas caseras con rellenos regionales ideales para acompañar el café o llevar de recuerdo.',
  },
  {
    id: 'chancaca-tradicional',
    name: 'Chancaca tradicional',
    category: 'Patrimonio dulce',
    description: 'Bloque sólido de jugo de caña cocido a fuego lento, presente en la mesa criolla del norte.',
  },
];
