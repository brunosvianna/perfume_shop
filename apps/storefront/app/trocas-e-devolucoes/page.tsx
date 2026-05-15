import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Trocas e Devoluções',
  description: 'Política de trocas, devoluções e arrependimento conforme o Código de Defesa do Consumidor.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Trocas e Devoluções"
      description="Em breve com a política completa conforme o CDC (Art. 49 — direito de arrependimento), prazos, condições do produto e procedimento passo a passo."
    />
  );
}
