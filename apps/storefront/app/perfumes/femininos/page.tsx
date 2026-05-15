import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes Femininos',
  description: 'Perfumes femininos importados, nicho e árabes em frasco inteiro.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes Femininos"
      description="Florais, chypres, gourmands e orientais cuidadosamente curados para cada momento."
    />
  );
}
