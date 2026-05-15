import Image from 'next/image';
import Link from 'next/link';
import { footerNav } from '@/config/navigation';
import { NewsletterForm } from './NewsletterForm';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-iris-deep/15 bg-iris-deep text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/logo.png" alt="" width={56} height={56} className="h-14 w-14" />
              <span className="font-display text-2xl font-light">
                Maison <span className="italic text-iris">des</span> Parfums
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-cream/70">
              Curadoria de perfumaria importada, nicho e árabe em frasco inteiro. Procedência
              verificada, autenticidade documentada, experiência de quem ama o ofício.
            </p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.25em] text-cream/80">
                Lista VIP de pré-lançamento
              </p>
              <p className="mt-2 text-sm text-cream/70">
                Acesso antecipado, drops limitados e amostras exclusivas. Sem spam.
              </p>
              <div className="mt-4 max-w-md">
                <NewsletterForm variant="footer" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg">Institucional</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {footerNav.institucional.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg">Privacidade & Termos</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {footerNav.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Maison des Parfums. Todos os direitos reservados.</p>
          <p>CNPJ em processo de abertura · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
