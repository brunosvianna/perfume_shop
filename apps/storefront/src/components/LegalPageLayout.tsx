import Link from 'next/link';

export type LegalSection = {
  id: string;
  title: string;
  body: React.ReactNode;
};

export function LegalPageLayout({
  title,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  lastUpdated: string;
  intro?: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <article className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <header className="border-b border-iris-deep/15 pb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-iris-deep">Documento legal</p>
        <h1 className="mt-3 font-display text-4xl font-light text-obsidian sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-obsidian/60">Última atualização: {lastUpdated}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-obsidian/50">Conteúdo</p>
          <nav aria-label="Sumário">
            <ol className="space-y-2 text-sm">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block text-obsidian/70 hover:text-iris-deep"
                  >
                    <span className="text-iris-deep">{String(idx + 1).padStart(2, '0')}.</span>{' '}
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-8 rounded-sm border border-iris-deep/15 bg-iris/5 p-4 text-xs text-obsidian/70">
            <p className="font-medium text-iris-deep">Precisa de ajuda?</p>
            <p className="mt-1">
              Dúvidas sobre este documento? Escreva para{' '}
              <Link
                href="/contato"
                className="font-medium text-iris-deep underline underline-offset-2"
              >
                /contato
              </Link>
              .
            </p>
          </div>
        </aside>

        <div className="prose prose-stone max-w-none">
          {intro && <div className="text-obsidian/80">{intro}</div>}
          {sections.map((section, idx) => (
            <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-medium text-obsidian">
                <span className="mr-2 text-iris-deep">{String(idx + 1).padStart(2, '0')}.</span>
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-obsidian/80">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
