import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Perfumes de Nicho',
  description: 'Casas de nicho: Parfums de Marly, Amouage, Roja, MFK, Creed, Initio e outras.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Perfumes de Nicho"
      description="Casas independentes com produção limitada e composições autorais — Parfums de Marly, Amouage, Roja Dove, Maison Francis Kurkdjian, Creed, Initio. Edições raras e drops sazonais."
    />
  );
}
