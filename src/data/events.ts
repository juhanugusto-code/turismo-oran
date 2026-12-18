import type { CulturalEvent } from './types';

/**
 * Signature annual cultural events and festivities of San Ramón de la Nueva Orán.
 */
export const CULTURAL_EVENTS: CulturalEvent[] = [
  {
    id: 'corsos-color-carnaval',
    name: 'Corsos Color / Carnaval de Orán',
    seasonLabel: 'Verano · Febrero y Marzo',
    category: 'Fiesta popular',
    description:
      'Uno de los carnavales más vibrantes del norte argentino, donde comparsas artísticas, conjuntos autóctonos, carrozas y percusión llenan de color y ritmo las noches de verano.',
    highlights: [
      'Comparsas, caporales, tinkus y agrupaciones autóctonas',
      'Despliegue de vestuarios artesanales y música en vivo',
      'Convocatoria regional que reúne a familias y visitantes',
    ],
    image: '/images/oran/corsos-color-nuevo.webp',
    imageAlt: 'Despliegue de comparsas y trajes en los Corsos Color de Orán',
    featured: true,
  },
  {
    id: 'arete-guasu-ava-guarani',
    name: 'Arete Guasu & Cultura Ava Guaraní',
    seasonLabel: 'Tradición ancestral · Tiempo de cosecha',
    category: 'Patrimonio originario',
    description:
      'La "Fiesta Grande" del pueblo Ava Guaraní celebra la cosecha, el encuentro comunitario y la memoria de los ancestros al ritmo del Pim Pim, las máscaras talladas y la danza circular.',
    highlights: [
      'Danza ceremonial del Pim Pim con percusión tradicional',
      'Máscaras talladas en madera y simbolismo ancestral',
      'Expresión viva de la identidad pluricultural del departamento Orán',
    ],
    image: '/images/oran/arete-guasu.webp',
    imageAlt: 'Celebración ancestral del Arete Guasu y cultura Ava Guaraní en Orán',
    featured: true,
  },
  {
    id: 'festi-mango-oran',
    name: 'Festi Mango Orán',
    seasonLabel: 'Temporada estival · Sabores tropicales',
    category: 'Gastronomía y música',
    description:
      'Encuentro festivo que celebra el fruto emblema del verano oranense con gastronomía creativa, feria de emprendedores, productores locales y espectáculos musicales al aire libre.',
    highlights: [
      'Degustaciones, jugos y recetas regionales a base de mango',
      'Feria de productores, artesanos y emprendedores locales',
      'Escenario abierto con artistas y danzas del norte',
    ],
    image: '/images/oran/festi-mango.webp',
    imageAlt: 'Festi Mango Orán, celebración de sabores tropicales y música del norte',
  },
  {
    id: 'folclorisimo',
    name: 'Folclorísimo',
    seasonLabel: '35 años de música y danza',
    category: 'Festival folclórico',
    description:
      'Con más de tres décadas de trayectoria, Folclorísimo es uno de los grandes escenarios de la música popular, el canto y la danza tradicional en el norte salteño.',
    highlights: [
      '35 años celebrando la música y la danza folclórica',
      'Referentes consagrados y nuevos talentos de la región',
      'Atmósfera peñera y hospitalidad oranense',
    ],
    image: '/images/oran/folclorisimo.webp',
    imageAlt: 'Escenario y danza tradicional en el festival Folclorísimo de Orán',
  },
  {
    id: 'fiesta-patronal-san-ramon-nonato',
    name: 'Fiesta Patronal de San Ramón Nonato y Aniversario Fundacional',
    seasonLabel: '31 de agosto · Fecha fundacional',
    category: 'Patrimonio y fe',
    description:
      'Cada 31 de agosto Orán conmemora simultáneamente su fundación en 1794 y la festividad de su santo patrono, San Ramón Nonato, con procesiones, actos cívicos, desfiles y propuestas culturales.',
    highlights: [
      'Conmemoración de la fundación del 31 de agosto de 1794',
      'Celebraciones religiosas en la Iglesia Catedral y Plaza General Pizarro',
      'Actos oficiales, desfiles y espectáculos abiertos a la comunidad',
    ],
    image: '/images/oran/fiesta-patronal.webp',
    imageAlt: 'Fiesta Patronal de San Ramón Nonato y aniversario fundacional de Orán',
    featured: true,
  },
];
