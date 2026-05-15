import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';

type Category = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  accent: string;
};

const categories: Category[] = [
  {
    eyebrow: 'Tradição',
    title: 'Árabes',
    description:
      'Oud, âmbar, açafrão e especiarias. A perfumaria do Oriente Médio que respeita o tempo da composição — Lattafa, Afnan, Khadlaj, Armaf.',
    href: '/colecoes/arabes',
    accent: 'from-iris-deep/15 to-transparent',
  },
  {
    eyebrow: 'Designer',
    title: 'Importados',
    description:
      'As grandes casas europeias. Dior, Chanel, YSL, Maison Margiela, Tom Ford — com procedência rastreada e lacre fotografado.',
    href: '/colecoes/importados',
    accent: 'from-iris/20 to-transparent',
  },
  {
    eyebrow: 'Autoral',
    title: 'Nicho',
    description:
      'Casas independentes, produção limitada, autoria assinada. Amouage, Parfums de Marly, Roja, MFK, Creed, Initio.',
    href: '/colecoes/nicho',
    accent: 'from-obsidian/8 to-transparent',
  },
];

export function Categories() {
  return (
    <section id="tradicoes" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-iris-deep">A curadoria</p>
          <h2 className="mt-4 font-display font-light text-obsidian text-fluid-section">
            Três tradições,<br />uma <span className="italic text-iris-deep">curadoria</span>.
          </h2>
          <p className="mt-6 max-w-xl text-balance leading-relaxed text-obsidian/70">
            Cada origem traz seu vocabulário olfativo. Reunimos as três sob o mesmo padrão de
            autenticidade — e separamos por afinidade, não por hierarquia.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {categories.map((cat, idx) => (
            <Reveal key={cat.title} delay={idx * 120}>
              <Link
                href={cat.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-iris-deep/12 bg-cream-50/50 p-8 transition-all hover:-translate-y-1 hover:border-iris-deep/30 hover:shadow-[0_24px_48px_-24px_rgba(71,3,129,0.25)]"
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-12 -top-12 h-48 w-48 bg-gradient-to-br ${cat.accent} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`}
                />

                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 opacity-[0.06] transition-opacity group-hover:opacity-[0.12]"
                >
                  <Image src="/logo.png" alt="" fill sizes="128px" className="object-contain" />
                </div>

                <div className="relative z-10 flex flex-1 flex-col">
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-iris-deep">
                    {cat.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-light text-obsidian">
                    {cat.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-obsidian/70">
                    {cat.description}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-iris-deep transition-all group-hover:gap-3">
                    Conhecer
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-3 w-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
