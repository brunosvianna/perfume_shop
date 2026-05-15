import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Formas de Pagamento',
  description: 'Pix, cartão de crédito com parcelamento e outras formas aceitas.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Formas de Pagamento"
      description="Em breve detalhamos cada meio aceito — Pix com aprovação instantânea, cartão de crédito com parcelamento, e as condições de cada um."
    />
  );
}
