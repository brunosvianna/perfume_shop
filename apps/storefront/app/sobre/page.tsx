import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'A história, o propósito e o método da Maison des Parfums.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Sobre a Maison"
      description="A história, o propósito e o método. Em breve com nossa filosofia de curadoria, padrões de procedência e o time por trás da operação."
    />
  );
}
