import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com a Maison des Parfums.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Contato"
      description="Em breve com formulário de contato, WhatsApp comercial, atendimento humano e canal específico para verificação de autenticidade."
    />
  );
}
