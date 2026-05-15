import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes Árabes',
  description: 'Perfumaria árabe — Lattafa, Afnan, Khadlaj, Armaf e outras casas tradicionais.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes Árabes"
      description="Tradição olfativa do Oriente Médio — oud, âmbar, açafrão, especiarias e atomizadores attar. Casas como Lattafa, Afnan, Khadlaj e Armaf."
    />
  );
}
