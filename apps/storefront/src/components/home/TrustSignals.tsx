const signals = [
  { label: 'Lacre original verificado' },
  { label: 'Batch code documentado' },
  { label: 'Nota fiscal de origem' },
  { label: 'Envio para todo o Brasil' },
];

export function TrustSignals() {
  return (
    <section
      aria-label="Garantias"
      className="border-y border-iris-deep/10 bg-cream-50/60 py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.22em] text-obsidian/65 sm:text-[0.7rem]">
          {signals.map((signal, idx) => (
            <li key={signal.label} className="flex items-center gap-8">
              <span>{signal.label}</span>
              {idx < signals.length - 1 && (
                <span aria-hidden className="hidden h-1 w-1 rounded-full bg-iris-deep/40 sm:inline-block" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
