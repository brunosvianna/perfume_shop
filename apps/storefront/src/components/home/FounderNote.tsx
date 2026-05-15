import Link from 'next/link';
import { Reveal } from '@/components/Reveal';

export function FounderNote() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-iris-deep">Carta do fundador</p>
            <p className="mt-6 font-display text-2xl font-light leading-tight text-obsidian">
              Por que abrimos uma <span className="italic text-iris-deep">segunda casa</span>.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="space-y-5 leading-relaxed text-obsidian/80">
              <p>
                A Maison des Decants nasceu para tornar a perfumaria fina acessível — alguns
                mililitros, baixo compromisso, a chance de experimentar antes de adotar.
              </p>
              <p>
                Mas há um momento em que o decant não basta. Quando você já sabe o que ama, quer o
                frasco. Não pelo objeto — pelo gesto de ter a composição inteira em casa, ver como
                ela amadurece com o tempo, abrir para os ocasionais, presentear.
              </p>
              <p>
                A Maison des Parfums é esse próximo capítulo. Mesma exigência de procedência, mesma
                paixão por curadoria — agora em frasco inteiro, com o cuidado de quem entende que
                um perfume bem escolhido vira parte de quem o usa.
              </p>
              <p>
                <span className="font-display text-xl italic text-iris-deep">Bruno Viana</span>
                <br />
                <span className="text-sm text-obsidian/60">Fundador</span>
              </p>
              <div className="pt-2">
                <Link
                  href="/sobre"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-iris-deep transition-all hover:gap-3"
                >
                  Conheça a história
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
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
