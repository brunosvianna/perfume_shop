'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'mdp.cookie-consent.v1';

type Consent = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  date: string;
};

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [configMode, setConfigMode] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  function save(consent: Omit<Consent, 'date'>) {
    const payload: Consent = { ...consent, date: new Date().toISOString() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore — banner reappears next session
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-iris-deep/15 bg-cream/95 shadow-[0_-8px_24px_-12px_rgba(15,15,15,0.15)] backdrop-blur"
    >
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        {!configMode ? (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-3xl text-sm text-obsidian/80">
              Usamos cookies para operar o site, entender uso e personalizar conteúdo. Você pode
              aceitar todos, recusar não essenciais ou configurar. Detalhes na{' '}
              <Link
                href="/politica-de-cookies"
                className="text-iris-deep underline underline-offset-2"
              >
                Política de Cookies
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setConfigMode(true)}
                className="rounded-sm border border-iris-deep/30 px-4 py-2 text-sm text-iris-deep hover:bg-iris-deep/5"
              >
                Configurar
              </button>
              <button
                type="button"
                onClick={() => save({ essential: true, analytics: false, marketing: false })}
                className="rounded-sm border border-iris-deep/30 px-4 py-2 text-sm text-iris-deep hover:bg-iris-deep/5"
              >
                Recusar opcionais
              </button>
              <button
                type="button"
                onClick={() => save({ essential: true, analytics: true, marketing: true })}
                className="rounded-sm bg-iris-deep px-4 py-2 text-sm font-medium text-cream hover:bg-iris-deep/90"
              >
                Aceitar todos
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="font-display text-xl text-obsidian">Configuração de cookies</h2>
            <ul className="space-y-3 text-sm text-obsidian/80">
              <li className="flex items-start gap-3">
                <input type="checkbox" checked disabled className="mt-1" />
                <span>
                  <strong className="font-medium">Essenciais</strong> — necessários para o site
                  funcionar (sessão, carrinho, segurança). Sempre ativos.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <input
                  id="cookie-analytics"
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 accent-iris-deep"
                />
                <label htmlFor="cookie-analytics">
                  <strong className="font-medium">Análise</strong> — métricas anônimas de uso
                  (páginas mais visitadas, performance).
                </label>
              </li>
              <li className="flex items-start gap-3">
                <input
                  id="cookie-marketing"
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 accent-iris-deep"
                />
                <label htmlFor="cookie-marketing">
                  <strong className="font-medium">Marketing</strong> — personalização e
                  remarketing em parceiros (Meta, Google).
                </label>
              </li>
            </ul>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfigMode(false)}
                className="rounded-sm border border-iris-deep/30 px-4 py-2 text-sm text-iris-deep hover:bg-iris-deep/5"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={() => save({ essential: true, analytics, marketing })}
                className="rounded-sm bg-iris-deep px-4 py-2 text-sm font-medium text-cream hover:bg-iris-deep/90"
              >
                Salvar preferências
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
