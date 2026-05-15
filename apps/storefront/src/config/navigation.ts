export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: 'Perfumes',
    href: '/perfumes',
    children: [
      { label: 'Masculinos', href: '/perfumes/masculinos' },
      { label: 'Femininos', href: '/perfumes/femininos' },
      { label: 'Unissex', href: '/perfumes/unissex' },
    ],
  },
  {
    label: 'Coleções',
    href: '/colecoes',
    children: [
      { label: 'Árabes', href: '/colecoes/arabes' },
      { label: 'Importados', href: '/colecoes/importados' },
      { label: 'Nicho', href: '/colecoes/nicho' },
    ],
  },
  { label: 'Autenticidade', href: '/autenticidade' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
];

export const footerNav = {
  institucional: [
    { label: 'Sobre a Maison', href: '/sobre' },
    { label: 'Autenticidade & Procedência', href: '/autenticidade' },
    { label: 'Formas de Pagamento', href: '/formas-de-pagamento' },
    { label: 'Trocas e Devoluções', href: '/trocas-e-devolucoes' },
    { label: 'Contato', href: '/contato' },
  ],
  legal: [
    { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
    { label: 'Política de Cookies', href: '/politica-de-cookies' },
    { label: 'Termos de Uso', href: '/termos-de-uso' },
    { label: 'LGPD — Direitos do Titular', href: '/lgpd' },
  ],
};
