import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Quais cookies usamos, para quê, e como você pode controlar.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Política de Cookies"
      description="Em breve com a lista completa de cookies essenciais, de análise e de marketing — finalidade, fornecedor, tempo de retenção e como gerenciar consentimento."
    />
  );
}
