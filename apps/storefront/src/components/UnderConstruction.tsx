import Link from 'next/link';

export function UnderConstruction({
  title,
  description,
  backHref = '/',
  backLabel = 'Voltar à home',
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-iris-deep">Em construção</p>
      <h1 className="mt-6 font-display text-4xl font-light text-obsidian sm:text-5xl">{title}</h1>
      {description && (
        <p className="mt-6 max-w-xl text-balance text-obsidian/70">{description}</p>
      )}
      <div className="mt-10 h-px w-20 bg-iris" />
      <Link
        href={backHref}
        className="mt-10 text-sm uppercase tracking-[0.3em] text-iris-deep underline-offset-4 hover:underline"
      >
        {backLabel}
      </Link>
    </section>
  );
}
