import { Reveal } from '@/components/Reveal';

const pillars = [
  {
    number: '01',
    title: 'Autenticidade documentada',
    description:
      'Cada lote vem com foto do lacre, batch code visível, e nota fiscal de origem. Você verifica antes de comprar e depois de receber.',
  },
  {
    number: '02',
    title: 'Curadoria editorial',
    description:
      'Não vendemos tudo. Selecionamos por composição, longevidade e história — e contamos a história de cada casa, perfumista e família olfativa.',
  },
  {
    number: '03',
    title: 'Experiência de presente',
    description:
      'Embalagem feita com a deferência que um perfume merece. Cartão escrito à mão, opção de presente, amostra de cortesia.',
  },
  {
    number: '04',
    title: 'Clube de membros',
    description:
      'Pontos por compra, acesso antecipado a drops limitados, amostras exclusivas e níveis com benefícios crescentes.',
  },
];

export function Pillars() {
  return (
    <section className="relative bg-obsidian py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-iris">Nosso ofício</p>
          <h2 className="mt-4 font-display font-light text-cream text-fluid-section">
            Quatro <span className="italic text-iris">princípios</span>,<br />sem atalhos.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 100}>
              <article className="flex gap-6">
                <span className="font-display text-3xl font-light text-iris/80">
                  {pillar.number}
                </span>
                <div className="flex-1 border-l border-cream/15 pl-6">
                  <h3 className="font-display text-2xl font-light text-cream">{pillar.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/70">{pillar.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
