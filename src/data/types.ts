/**
 * Domain types for the official tourism portal of
 * Gerencia de Turismo — Municipalidad de San Ramón de la Nueva Orán.
 *
 * Separating typed data contracts from Astro UI components allows the tourism
 * office to add new circuits, bird species, accommodations, restaurants,
 * cultural events, or gallery items without modifying layout code.
 */

export interface OfficialContact {
  organization: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  officialPortal: string;
  instagram: string;
  tiktok: string;
  facebook: string;
  mapsUrl: string;
  officeHours: string;
}

export interface CityHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface CityPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  tag: string;
}

export interface HistoryMilestone {
  year: string;
  dateLabel: string;
  title: string;
  description: string;
}

export interface CityIdentityProfile {
  officialName: string;
  foundationDate: string;
  founder: string;
  colonialDistinction: string;
  distanceFromSalta: string;
  accessRoute: string;
  approximatePopulation: string;
  patronSaint: string;
  patronFestivity: string;
  summary: string;
}

export type CircuitStopIcon =
  | 'cathedral'
  | 'plaza'
  | 'monument'
  | 'cabildo'
  | 'culture'
  | 'nature';

export interface CircuitStop {
  order: number;
  slug: string;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  hasLandmarkPhoto: boolean;
  iconType?: CircuitStopIcon;
  yearTag?: string;
  locationNote?: string;
  mapsUrl?: string;
}

export interface ArtisanProduct {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface CityTourExperiencePhoto {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  featured?: boolean;
}

export type BirdCategory = 'yunguenas' | 'chaquenas' | 'migratorias';

export interface BirdSpecies {
  id: string;
  commonNameEs: string;
  scientificName: string;
  commonNameEn: string;
  category: BirdCategory;
  image: string;
  habitatNote: string;
  featuredHighlight?: boolean;
}

export interface BirdFamilyStat {
  id: string;
  familyNameEs: string;
  speciesCount: number;
}

export interface AicaSite {
  id: string;
  name: string;
  ecoregion: string;
  description: string;
}

export interface EcoregionBand {
  id: string;
  name: string;
  zone: 'yungas' | 'chaco';
  altitudeLabel: string;
  description: string;
}

export interface BirdwatchingMetrics {
  nationalRank: number;
  registeredSpecies: number;
  projectedSpecies: number;
  localAicasCount: number;
  nearbyAicasCount: number;
  unescoYear: number;
  ebirdUrl: string;
  ebirdGeneralUrl: string;
}

export type DirectoryCategory =
  | 'noche'
  | 'cultura'
  | 'gastronomia'
  | 'alojamientos'
  | 'aventura';

export interface DirectoryItem {
  id: string;
  name: string;
  category: DirectoryCategory;
  subcategory: string;
  description: string;
  address?: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  mapsUrl?: string;
  featured?: boolean;
}

export interface OfficialPortalBridgeCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  accentTheme: 'sapphire' | 'amber' | 'violet' | 'emerald';
  secondaryLinks?: Array<{ label: string; href: string }>;
}

export interface CulturalEvent {
  id: string;
  name: string;
  seasonLabel: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export type GalleryAspect = 'landscape' | 'portrait' | 'wide' | 'square';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: GalleryAspect;
}
