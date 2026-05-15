import Image from 'next/image';

export function Hero() {
  return (
    <section
      aria-label="Maison des Parfums"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-6 py-16 sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[640px] w-[640px] opacity-[0.18] motion-safe:animate-breathe sm:-right-20 sm:h-[820px] sm:w-[820px] lg:right-[-8%]"
      >
        <Image
          src="/logo.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 820px, 640px"
          className="object-contain"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-[460px] w-[460px] opacity-[0.08] motion-safe:animate-pulse-slow lg:left-[-6%]"
      >
        <Image src="/logo.png" alt="" fill sizes="460px" className="object-contain" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center motion-safe:animate-fade-in">
        <p className="flex items-center justify-center gap-3 text-[0.65rem] uppercase tracking-[0.5em] text-iris-deep">
          <span className="h-px w-8 bg-iris-deep/40" />
          Pré-lançamento · 2026
          <span className="h-px w-8 bg-iris-deep/40" />
        </p>

        <h1 className="mt-8 font-display font-light text-obsidian text-fluid-hero">
          Maison <span className="italic text-iris-deep">des</span> Parfums
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-balance text-lg leading-relaxed text-obsidian/75 sm:text-xl">
          Uma casa para a perfumaria que pede tempo, atenção e história. Importados, nicho e árabes
          — em frasco inteiro, com procedência documentada.
        </p>

        <div className="mt-12 flex flex-col items-center gap-3 motion-safe:animate-fade-in-up motion-safe:[animation-delay:300ms]">
          <a
            href="#tradicoes"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-obsidian/70 transition-colors hover:text-iris-deep"
          >
            <span>Descobrir a curadoria</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
