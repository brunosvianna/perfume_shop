import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes',
  description: 'Curadoria de perfumaria importada, nicho e árabe.',
};

export default function PerfumesPage() {
  return (
    <UnderConstruction
      title="Perfumes"
      description="Toda a curadoria, dividida por gênero. Em breve com filtros por família olfativa, notas e ocasião."
    />
  );
}
