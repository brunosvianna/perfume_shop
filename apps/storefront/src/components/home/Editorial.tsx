import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';

export function Editorial() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-[0.08]"
      >
        <Image src="/logo.png" alt="" fill sizes="520px" className="object-contain" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-iris-deep">Editorial</p>
        </Reveal>
        <Reveal delay={120}>
          <blockquote className="mt-10 font-display text-3xl font-light italic leading-tight text-obsidian sm:text-5xl">
            <span className="text-iris-deep">“</span>
            Um perfume não é o que vemos no frasco — é o tempo que ele atravessa com quem o usa.
            <span className="text-iris-deep">”</span>
          </blockquote>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-12 max-w-2xl text-balance leading-relaxed text-obsidian/70 mx-auto">
            Frasco inteiro é compromisso. É escolher viver com aquela composição por meses,
            descobrir como ela muda no inverno, em pele recém-saída do banho, ao fim de um jantar
            longo. É por isso que selecionamos pouco, e contamos muito sobre o que selecionamos.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <Link
            href="/sobre"
            className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-iris-deep transition-all hover:gap-3"
          >
            Nossa filosofia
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
        </Reveal>
      </div>
    </section>
  );
}
