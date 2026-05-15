import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes Masculinos',
  description: 'Perfumes masculinos importados, nicho e árabes em frasco inteiro.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes Masculinos"
      description="Seleção com perfis amadeirados, oriental-especiados, fougère e couro — para o homem que sabe o que escolhe."
    />
  );
}
