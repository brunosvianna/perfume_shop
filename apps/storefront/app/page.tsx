export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-gold-500">Em construção</p>
      <h1 className="mt-6 font-display text-5xl text-ink-900 sm:text-6xl">Maison des Parfums</h1>
      <p className="mt-6 max-w-xl text-balance text-ink-600">
        Em breve: uma curadoria de perfumaria importada, nicho e árabe em frasco inteiro — com
        procedência verificada, conteúdo educacional e experiência feita para quem ama o ofício.
      </p>
      <div className="mt-12 h-px w-24 bg-gold-500/60" />
      <p className="mt-12 text-xs uppercase tracking-[0.3em] text-ink-400">
        Lançamento previsto · 2026
      </p>
    </main>
  );
}
