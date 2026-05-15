import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes Importados',
  description: 'Perfumaria designer/importada: Dior, Chanel, YSL, Maison Margiela, Tom Ford e mais.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes Importados"
      description="As grandes casas designer internacionais: Dior, Chanel, YSL, Maison Margiela, Tom Ford, Carolina Herrera e outras. Procedência verificada, lacre original."
    />
  );
}
