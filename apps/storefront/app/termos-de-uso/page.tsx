import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Regras de uso do site Maison des Parfums.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Termos de Uso"
      description="Em breve com os termos completos de uso do site, condições de compra, propriedade intelectual, foro e contato — em conformidade com CDC e Marco Civil."
    />
  );
}
