export type OlfactoryFamily =
  | 'floral'
  | 'oriental'
  | 'amadeirado'
  | 'chypre'
  | 'fougere'
  | 'citrico'
  | 'aromatico'
  | 'gourmand'
  | 'aquatico'
  | 'couro';

export type Sillage = 'intima' | 'moderada' | 'forte' | 'enorme';
export type Longevity = 'curta' | 'moderada' | 'longa' | 'eterna';
export type Concentration = 'EDC' | 'EDT' | 'EDP' | 'Parfum' | 'Extrait' | 'Attar' | 'Oil';

export interface PerfumeNote {
  id: string;
  name: string;
  slug: string;
}

export interface Perfume {
  id: string;
  slug: string;
  name: string;
  house: string;
  perfumer?: string;
  year?: number;
  family: OlfactoryFamily;
  notesTop: PerfumeNote[];
  notesHeart: PerfumeNote[];
  notesBase: PerfumeNote[];
  sillage: Sillage;
  longevity: Longevity;
  gender: 'masculino' | 'feminino' | 'unissex';
  countryOfOrigin: string;
  isLimitedEdition: boolean;
}
