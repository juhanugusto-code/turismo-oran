import type {
  DirectoryCategory,
  DirectoryItem,
  OfficialPortalBridgeCard,
} from './types';

// Flip ENABLE_LOCAL_COMMERCIAL_CARDS to true to re-enable self-hosted commercial cards for noche, gastronomia, and alojamientos.
export const ENABLE_LOCAL_COMMERCIAL_CARDS = false;

/**
 * Verified official municipal directory portals on oran.gob.ar (HTTP 200).
 */
export const OFFICIAL_MUNICIPAL_PORTALS: OfficialPortalBridgeCard[] = [
  {
    id: 'portal-hospedajes',
    accentTheme: 'sapphire',
    badge: 'Padrón Oficial Municipal',
    title: 'Hoteles y Alojamientos',
    subtitle: 'Dónde dormir en Orán',
    description:
      'Consultá la guía oficial actualizada de hoteles, aparts y departamentos temporarios habilitados en la ciudad.',
    href: 'https://oran.gob.ar/hospedaje/',
    ctaLabel: 'Ver alojamientos en oran.gob.ar',
    image: '/images/oran/portal-hoteles-altoverde.webp',
  },
  {
    id: 'portal-gastronomia',
    accentTheme: 'amber',
    badge: 'Padrón Oficial Municipal',
    title: 'Gastronomía y Sabores',
    subtitle: 'Peñas, restaurantes y cafés',
    description:
      'Accedé al listado oficial de peñas folclóricas, restaurantes, cafeterías y sabores regionales de Orán.',
    href: 'https://oran.gob.ar/gastronomia/',
    ctaLabel: 'Ver gastronomía en oran.gob.ar',
    image: '/images/oran/gastro-pena-grande.webp',
  },
  {
    id: 'portal-noche',
    accentTheme: 'violet',
    badge: 'Guía Nocturna Oficial',
    title: 'Viví la Noche en Orán',
    subtitle: 'Bares, resto-bares y boliches',
    description:
      'Descubrí las propuestas nocturnas, música en vivo, resto-bares y espacios para salir en el portal municipal.',
    href: 'https://oran.gob.ar/turismo/',
    ctaLabel: 'Explorar noche en oran.gob.ar',
    image: '/images/oran/portal-noche-voodoo.webp',
  },
  {
    id: 'portal-servicios',
    accentTheme: 'emerald',
    badge: 'Servicios al Viajero',
    title: 'Transporte, Quinchos y Más',
    subtitle: 'Movilidad y espacios recreativos',
    description:
      'Información oficial sobre empresas de transporte, movilidad urbana, alquiler de quinchos y salones.',
    href: 'https://oran.gob.ar/transporte/',
    ctaLabel: 'Ver transporte en oran.gob.ar',
    image: '/images/oran/portal-quinchos-manglar.webp',
    secondaryLinks: [
      { label: 'Quinchos y Salones', href: 'https://oran.gob.ar/quinchos/' },
      { label: 'Portal General Turismo', href: 'https://oran.gob.ar/turismo/' },
    ],
  },
];

/**
 * Spanish category labels for the scalable tourism directory tabs.
 */
export const DIRECTORY_CATEGORY_LABELS: Record<DirectoryCategory, string> = {
  noche: 'Viví la Noche',
  cultura: 'Cultura y Patrimonio',
  gastronomia: 'Gastronomía',
  alojamientos: 'Alojamientos',
  aventura: 'Aventura y Naturaleza',
};

/**
 * Scalable directory of verified Orán tourism services, cultural venues,
 * and outdoor nature experiences.
 */
export const DIRECTORY_ITEMS: DirectoryItem[] = [
  // Gastronomía
  {
    id: 'la-pena-grande',
    name: 'La Peña Grande',
    category: 'gastronomia',
    subcategory: 'Peña & Tradición',
    description:
      'Clásico punto de encuentro para disfrutar sabores tradicionales del norte salteño en un ambiente cálido y festivo.',
    image: '/images/oran/gastro-pena-grande.webp',
    imageAlt: 'La Peña Grande en San Ramón de la Nueva Orán, cocina regional y tradición',
    tags: ['Cocina regional', 'Ambiente familiar', 'Tradición'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=La+Pena+Grande+San+Ramon+de+la+Nueva+Oran+Salta',
    featured: true,
  },
  {
    id: 'mira-como-te-como',
    name: 'Mirá Como Te Como',
    category: 'gastronomia',
    subcategory: 'Café & Confitería',
    description:
      'Propuesta gastronómica céntrica en la esquina de España y Pizarro, ideal para almuerzos y cenas durante la estadía en Orán.',
    address: 'España y Pizarro, Orán',
    image: '/images/oran/gastro-mira-como-te-como.webp',
    imageAlt: 'Mirá Como Te Como en España y Pizarro, gastronomía céntrica en Orán',
    tags: ['Céntrico', 'Almuerzos y cenas', 'Sabores locales'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Espana+y+Pizarro+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    id: 'j-lomitos',
    name: 'J Lomitos',
    category: 'gastronomia',
    subcategory: 'Fast Food & Café',
    description:
      'Referente local para una cena relajada en el centro oranense, reconocido por sus lomitos y atención ágil.',
    address: 'Cnel. Egües 270, Orán',
    image: '/images/oran/gastro-j-lomitos.webp',
    imageAlt: 'J Lomitos en Cnel. Egües 270, sandwichería y gastronomía casual en Orán',
    tags: ['Gastronomía casual', 'Noche', 'Centro'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Coronel+Egues+270+San+Ramon+de+la+Nueva+Oran+Salta',
  },

  // Alojamientos
  {
    id: 'victoria-apart',
    name: 'Victoria Apart',
    category: 'alojamientos',
    subcategory: 'Apart Hotel',
    description:
      'Alojamiento confortable pensado para viajeros, familias y estadías prolongadas que buscan comodidad y buena ubicación.',
    tags: ['Apart', 'Familias', 'Estadías cómodas'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Victoria+Apart+San+Ramon+de+la+Nueva+Oran+Salta',
    featured: true,
  },
  {
    id: 'hotel-centro',
    name: 'Hotel Centro',
    category: 'alojamientos',
    subcategory: 'Hotel urbano',
    description:
      'Ubicado en pleno centro de Orán, con acceso directo a los principales atractivos del Casco Histórico y servicios comerciales.',
    address: 'Carlos Pellegrini 332, Orán',
    tags: ['Casco céntrico', 'Acceso a pie', 'Viajeros'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Carlos+Pellegrini+332+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    id: 'hotel-san-martin',
    name: 'Hotel San Martín',
    category: 'alojamientos',
    subcategory: 'Hotel tradicional',
    description:
      'Opción tradicional sobre calle San Martín, práctica para quienes recorren el norte salteño o visitan Orán por turismo y trabajo.',
    address: 'San Martín 270, Orán',
    tags: ['Céntrico', 'Tradicional', 'Conectividad'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Martin+270+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    id: 'hotel-san-ramon',
    name: 'Hotel San Ramón',
    category: 'alojamientos',
    subcategory: 'Hotel urbano',
    description:
      'Hospedaje céntrico sobre calle San Martín, a pocos minutos de Plaza General Pizarro y la oferta gastronómica local.',
    address: 'San Martín 340, Orán',
    tags: ['Céntrico', 'Cerca de Plaza Pizarro'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Martin+340+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    id: 'paseo-2',
    name: 'Paseo 2',
    category: 'alojamientos',
    subcategory: 'Alojamiento céntrico',
    description:
      'Alternativa práctica sobre calle Güemes para descansar con cercanía a la actividad comercial y cultural de la ciudad.',
    address: 'Güemes 105, Orán',
    tags: ['Céntrico', 'Descanso'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Guemes+105+San+Ramon+de+la+Nueva+Oran+Salta',
  },
  {
    id: 'departamentos-amoblados',
    name: 'Departamentos Amoblados',
    category: 'alojamientos',
    subcategory: 'Departamentos temporarios',
    description:
      'Espacios equipados sobre calle Eduardo Arias, ideales para grupos, observadores de aves o familias que prefieren autonomía.',
    address: 'Eduardo Arias 945, Orán',
    tags: ['Equipados', 'Autonomía', 'Grupos'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Eduardo+Arias+945+San+Ramon+de+la+Nueva+Oran+Salta',
  },

  // Cultura y Patrimonio
  {
    id: 'casa-de-la-cultura-incaa',
    name: 'Casa de la Cultura / Espacio INCAA 3D',
    category: 'cultura',
    subcategory: 'Centro cultural y cine',
    description:
      'Multiespacio referente del norte con cine en 3D, estrenos en simultáneo, talleres artísticos, exposiciones, anfiteatro y Punto Digital.',
    image: '/images/oran/casa-cultura.webp',
    imageAlt: 'Fachada de la Casa de la Cultura y Espacio INCAA 3D en San Ramón de la Nueva Orán',
    tags: ['Espacio INCAA 3D', 'Talleres', 'Anfiteatro'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Casa+de+la+Cultura+San+Ramon+de+la+Nueva+Oran+Salta',
    featured: true,
  },
  {
    id: 'museo-regional-ex-estacion',
    name: 'Museo Regional / Ex Estación Orán',
    category: 'cultura',
    subcategory: 'Patrimonio e historia',
    description:
      'Espacio de memoria ferroviaria e identidad histórica donde se preservan testimonios del desarrollo productivo y cultural de Orán.',
    image: '/images/oran/museo-estacion-oran.webp',
    imageAlt: 'Edificio histórico del Museo Regional y Ex Estación de Orán',
    tags: ['Patrimonio', 'Memoria ferroviaria', 'Visitas'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ex+Estacion+de+Ferrocarril+Oran+Salta',
  },

  // Viví la Noche
  {
    id: 'blum-oran',
    name: 'Blum Orán',
    category: 'noche',
    subcategory: 'Vida nocturna',
    description:
      'Espacio de encuentro nocturno con música y propuestas para disfrutar la energía joven de los fines de semana en la ciudad.',
    tags: ['Música', 'Fines de semana', 'Noche'],
  },
  {
    id: 'la-tropi',
    name: 'La Tropi',
    category: 'noche',
    subcategory: 'Música y entretenimiento',
    description:
      'Clásico de la noche oranense donde se reúnen ritmos tropicales, bailes y encuentros con amigos.',
    tags: ['Ritmos tropicales', 'Noche oranense'],
  },
  {
    id: 'voodoo-resto-bar',
    name: 'Voodoo Resto Bar',
    category: 'noche',
    subcategory: 'Resto bar',
    description:
      'Propuesta nocturna que combina gastronomía, tragos y buena música para cerrar el día después de recorrer la ciudad.',
    tags: ['Resto bar', 'Tragos', 'Encuentro'],
  },

  // Aventura y Naturaleza
  {
    id: 'canotaje-kayak-yungas',
    name: 'Canotaje y Kayak en Ríos de las Yungas',
    category: 'aventura',
    subcategory: 'Turismo activo fluvial',
    description:
      'Travesías en kayak y canoa por los ríos de montaña del departamento, combinando adrenalina suave con vistas panorámicas de la selva.',
    image: '/images/oran/kayak-rio-oran.webp',
    imageAlt: 'Navegación en kayak por los ríos de las Yungas en Orán',
    tags: ['Kayak', 'Ríos de montaña', 'Yungas'],
    featured: true,
  },
  {
    id: 'enduro-senderos-selva',
    name: 'Enduro y Senderos de Selva',
    category: 'aventura',
    subcategory: 'Aventura off-road',
    description:
      'Circuitos de enduro y travesías por caminos de tierra, barrancas y senderos selváticos ideales para amantes de la aventura.',
    image: '/images/oran/enduro-polvo-dorado.webp',
    imageAlt: 'Recorrido de enduro entre polvo dorado y vegetación del norte en Orán',
    tags: ['Enduro', 'Senderos', 'Aventura'],
  },
  {
    id: 'avistaje-el-cedral',
    name: 'Avistaje en El Cedral',
    category: 'aventura',
    subcategory: 'Ecoturismo y aves',
    description:
      'Puerta accesible al mundo de las aves de Orán al final de calle Dorrego, con arroyos cristalinos, flora autóctona y productos regionales.',
    image: '/images/oran/el-cedral-arroyo.webp',
    imageAlt: 'Arroyo y selva verde en El Cedral, puerta al avistaje de aves en Orán',
    tags: ['Avistaje de aves', 'Naturaleza cercana', 'Arroyo'],
  },
  {
    id: 'tierra-del-yaguarete',
    name: 'Tierra del Yaguareté — Reserva de Biósfera',
    category: 'aventura',
    subcategory: 'Conservación UNESCO',
    description:
      'Orán integra la Reserva de Biósfera de las Yungas declarada por la UNESCO en 2002, territorio emblemático del yaguareté y la selva nublada.',
    image: '/images/oran/yaguarete-yungas.webp',
    imageAlt: 'Yaguareté en la selva de Yungas, símbolo de conservación del norte salteño',
    tags: ['Biósfera UNESCO 2002', 'Fauna nativa', 'Yungas'],
  },
];
