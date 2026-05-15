import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Coleções',
  description: 'Coleções por origem — árabes, importados e nicho.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Coleções"
      description="Nossa curadoria dividida por origem e tradição: árabes, importados e casas de nicho."
    />
  );
}
