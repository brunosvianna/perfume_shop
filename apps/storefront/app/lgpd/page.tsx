import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'LGPD — Direitos do Titular',
  description: 'Seus direitos sobre seus dados pessoais conforme a LGPD.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="LGPD — Direitos do Titular"
      description="Em breve com instruções para exercer seus direitos previstos no Art. 18 da LGPD: acesso, correção, anonimização, portabilidade, eliminação e revogação de consentimento."
    />
  );
}
