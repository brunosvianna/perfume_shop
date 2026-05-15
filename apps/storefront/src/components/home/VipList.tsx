import Image from 'next/image';
import { NewsletterForm } from '@/components/NewsletterForm';
import { Reveal } from '@/components/Reveal';

const benefits = [
  'Acesso 48h antes do lançamento público',
  'Lista de espera de drops com edição limitada',
  'Amostra de cortesia na primeira compra',
  'Convites para experiências olfativas presenciais',
];

export function VipList() {
  return (
    <section className="relative overflow-hidden bg-iris-deep py-24 text-cream sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-[600px] w-[600px] -translate-y-1/2 opacity-[0.12] motion-safe:animate-breathe"
      >
        <Image src="/logo.png" alt="" fill sizes="600px" className="object-contain" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-iris">
              Lista VIP · Pré-lançamento
            </p>
            <h2 className="mt-6 font-display font-light text-cream text-fluid-section">
              Entre antes de <span className="italic text-iris">todo mundo</span>.
            </h2>
            <p className="mt-6 max-w-md text-balance leading-relaxed text-cream/75">
              Estamos preparando a abertura. Quem entra na lista VIP recebe o catálogo inicial
              antes do lançamento público — com condições e edições reservadas.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="mt-1.5 inline-block h-px w-6 flex-shrink-0 bg-iris"
                  />
                  <span className="leading-relaxed text-cream/85">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <NewsletterForm variant="footer" />
            </div>

            <p className="mt-6 text-xs text-cream/55">
              Sem spam. Você pode sair quando quiser. Trabalhamos sob as regras da LGPD.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
