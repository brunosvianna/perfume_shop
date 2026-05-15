import type { Metadata } from 'next';
import { UnderConstruction } from '@/components/UnderConstruction';

export const metadata: Metadata = {
  title: 'Autenticidade & Procedência',
  description:
    'Como garantimos a autenticidade de cada frasco: lacre original, batch code documentado, NF e fornecedor rastreável.',
};

export default function Page() {
  return (
    <UnderConstruction
      title="Autenticidade & Procedência"
      description="Como garantimos cada frasco: foto do lacre original, batch code visível, nota fiscal de origem e fornecedor rastreável. Em breve, com guia de como verificar você mesmo."
    />
  );
}
