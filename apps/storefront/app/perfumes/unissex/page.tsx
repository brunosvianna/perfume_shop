import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes Unissex',
  description: 'Perfumes unissex — comuns em casas de nicho e em fragrâncias árabes.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes Unissex"
      description="Composições construídas para serem usadas por todos — comuns em nicho e em árabes mais contemporâneos."
    />
  );
}
