import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Como tratamos seus dados pessoais, conforme a LGPD.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Política de Privacidade"
      description="Em breve com a política completa de tratamento de dados conforme a LGPD (Lei 13.709/2018) — finalidades, base legal, retenção, compartilhamento, direitos do titular e canais."
    />
  );
}
